// Speaking en voz alta: examinador grabado, compañero y comentarios solo al final
import {brolly,ico,I} from './art.js';import {$,$$,esc,back,toast,mmss,wait} from './ui.js';import {DB,PARTS} from './core.js';import {TALK,open} from './sets.js';import {FR,CRITS} from '../content/speaking.js';import {pic,PICS} from './pics.js';import {step,more} from './run.js';import {Snd,Rec,wav} from './audio.js';import {AI,msg,transcribe,partner,speakingPrompt} from './ai.js';import {tips} from './views.js';import {errs,li,co,noted} from './write.js';import {Ex,EX} from './exam.js';
const KS=['grammar','lexis','discourse','pronunciation','interaction'],num=v=>v===null||v===undefined||!Number.isFinite(+v)?null:Math.max(0,Math.min(5,+v));
// Sin clave, el compañero usa estas frases preparadas
const ALEX=[x=>`Yes, I see what you mean. And what about ${x}? Do you think that matters as much?`,x=>`I’m not so sure, actually. I’d say that ${x} makes a bigger difference. Don’t you agree?`,x=>`That’s a good point. We haven’t mentioned ${x} yet. What’s your view on that?`];
function script(s,p){const all=p==='all',L=[],id='x-'+s.id;
 if(all)L.push({f:'x-hi',t:'Good morning. I’m going to be your examiner today. First of all, we’d like to know something about you.'});
 if(all||p==='s1')s.s1.slice(0,all?4:6).forEach((t,i)=>L.push({part:'s1',f:`${id}-s1-${i}`,t,a:30}));
 if(all)L.push({f:'x-s2',t:'In this part of the test, I’m going to give each of you three pictures. I’d like you to talk about two of them on your own for about a minute, and also to answer a question briefly about your partner’s pictures.'});
 if(all||p==='s2')L.push({part:'s2',f:id+'-s2',t:s.s2.ask,a:60,pics:s.s2.pics,q:s.s2.q},{part:'s2',f:id+'-s2b',t:s.s2.pask,a:30,pics:s.s2.ppics,lab:'Las fotos de tu compañero'});
 if(all||p==='s3')L.push({part:'s3',f:id+'-s3',t:s.s3.ask,a:120,talk:1,ideas:s.s3.ideas,q:[s.s3.q],pre:15},{part:'s3',f:id+'-s3b',t:s.s3.dec,a:60,talk:1,dec:1,ideas:s.s3.ideas,q:[s.s3.q]});
 if(all)L.push({f:'x-s4',t:'Now let’s talk a little more about this topic.'});
 if(all||p==='s4')s.s4.forEach((t,i)=>L.push({part:'s4',f:`${id}-s4-${i}`,t,a:45}));
 if(all)L.push({f:'x-bye',t:'Thank you. That is the end of the test.'});return L}
export function hablar(m,arg){const[id,p='all']=arg.split('/'),s=TALK[id],ex=Ex.get(),mock=p==='all'&&!!ex&&EX[ex.kind]?.papers.spe?.talk===id&&ex.papers.spe?.st!=='done';
 if(!s||!(open(id,'s1')||mock))return void(location.hash='#/practicar/spe');
 const all=p==='all',L=script(s,p),P=PARTS[p];let i=0,tok=0,turns=[],noMic=false,urls=[],raf=0,busy=null,stopTurn=null,showT=false,paused=false;
 const intro=()=>{noMic=false;document.body.classList.remove('foco');m.innerHTML=`<div class="w nar st">${mock?back('simulacro','Simulacro'):back('practicar',all?'Speaking':`Speaking, parte ${P.n}`,all?'spe':p)}<h1>${all?'Speaking completo':P.t}</h1>
 <div class="say">${brolly('froh','mic')}<div><b>Contesta en voz alta</b><span>La examinadora pregunta y yo escucho. Nadie te corrige hasta el final.</span></div></div>${all?'':tips(p)}
 ${all?'':`<details class="box"><summary>Frases útiles</summary>${FR[p].map(([a,b])=>`<div><b lang="en">${esc(a)}</b><br><span class="dim">${esc(b)}</span></div>`).join('')}</details>`}
 <button class="p gross" data-a="go">${ico(I.mic)}Empezar</button>
 <p class="dim">${AI.on?'Con tu clave, tus grabaciones se envían a Google para transcribirlas y comentarlas. Alex, tu compañero, responde a lo que digas.':'Sin clave de Gemini también funciona: te grabas, te escuchas y te evalúas con una guía. Alex, tu compañero, usa frases preparadas.'} Las grabaciones no se guardan: desaparecen al salir.</p>
 <button data-a="nomic" style="justify-self:start">No puedo usar el micrófono</button>
 ${all?'':`<button class="s" data-go="hablar" data-arg="${id}/all" style="justify-self:start">Hacer las cuatro partes seguidas</button>`}</div>`};
 const side=c=>`${c.pics?`${c.lab?`<p class="dim" style="margin:0">${c.lab}</p>`:''}<div class="fotos">${c.pics.map(k=>`<figure class="foto" style="margin:0">${pic(k)}</figure>`).join('')}</div>`:''}${c.q&&!c.ideas?`<div class="box" lang="en">${c.q.map(q=>`<b>${esc(q)}</b>`).join('')}</div>`:''}${c.ideas?`<div class="mapa" lang="en" style="grid-template-columns:1fr 1fr">${`<div>${esc(c.dec?'Decide together':c.q[0])}</div>`}${c.ideas.map(x=>`<div>${esc(x)}</div>`).join('')}</div>`:''}`;
 const draw=(c,st,o={})=>{document.body.classList.add('foco');const u=st==='u';m.innerHTML=`<div class="w nar st"><div class="bar"><button class="s" data-a="salir">Salir</button><span class="t cnt">${o.time?mmss(o.time):''}</span><span class="dim" style="margin-left:auto">${c.part?'Parte '+PARTS[c.part].n:''}</span></div>
  <div class="say">${brolly(o.who==='p'?'jubel':u?'froh':'denkt',o.who==='p'?'tea':'',st==='x'?'talk a':'a')}<div aria-live="polite"><b>${o.who==='p'?'Alex, tu compañero':u?'Te toca':st==='w'?'Un momento…':'Examinadora'}</b>${u?`<span>${noMic?'Habla en voz alta. Yo llevo el tiempo.':'Grabando. Toca cuando acabes.'}</span>`:o.t&&(showT||o.who==='p')?`<span lang="en">${esc(o.t)}</span>`:`<span>${st==='pre'?'Lee las ideas. Empezamos enseguida.':st==='w'?'Alex está pensando.':'Escucha.'}</span>`}</div></div>
  ${side(c)}<div class="fest hab">${u?`<button class="mic on" data-a="listo" aria-label="He terminado de hablar">${ico(I.stop)}</button><b>Toca al terminar</b>`:st==='x'&&!o.who?`<div class="row"><button class="s" data-a="rep">${ico(I.again)}Repetir</button>${mock?'':`<button class="s" data-a="txt">${showT?'Ocultar texto':'Ver texto'}</button>`}</div>`:st==='pre'?'<button data-a="ya">Ya estoy</button>':''}</div></div>`};
 // Un turno del alumno: graba hasta que toca el botón o se acaba el tiempo
 const speak=async(c,max,q)=>{const k=tok;draw(c,'u',{time:max*1e3});const t0=Date.now();let rec=false;
  if(!noMic)try{await Rec.start({max:max+3,onLevel:v=>$('.mic',m)?.style.setProperty('--p',v.toFixed(2)),onMax:()=>stopTurn?.()});rec=true}catch(e){noMic=true;toast(msg(e)+' Sigo sin grabar.',5000);if(k!==tok)return null;draw(c,'u',{time:max*1e3})}
  if(k!==tok){Rec.cancel();return null}
  const t1=Date.now();await new Promise(ok=>{const iv=setInterval(()=>{const l=max*1e3-(Date.now()-t1);const e=$('.cnt',m);if(e){e.textContent=mmss(l);e.classList.toggle('kn',l<8e3)}if(l<=0)end()},200),end=()=>{clearInterval(iv);stopTurn=null;ok()};stopTurn=end});
  if(k!==tok){Rec.cancel();return null}
  const r=rec?Rec.stop():null,tn={who:'u',part:c.part,q,sec:(Date.now()-t1)/1e3};
  if(r&&r.sec>.6){tn.pcm=r.pcm;tn.loud=r.loud;const u=URL.createObjectURL(new Blob([wav(r.pcm)],{type:'audio/wav'}));urls.push(u);tn.url=u}
  turns.push(tn);return tn};
 const tr=tn=>{if(AI.on&&tn?.pcm&&tn.loud>.4)tn.p=transcribe(tn.pcm,tn.q).then(t=>{tn.t=t},e=>{tn.err=e})};
 const lineP=async(c,t)=>{turns.push({who:'p',part:c.part,t});draw(c,'x',{who:'p',t});if(!await Snd.say(t))await wait(Math.min(6000,1200+t.length*45))};
 // Partes en pareja: se alternan los turnos hasta agotar el tiempo
 const pair=async c=>{const k=tok;let left=c.a,n=0;const rest=[...c.ideas];
  while(left>8&&n<6){const q=n?turns.filter(t=>t.who==='p').pop()?.t:c.t,tn=await speak(c,Math.min(left,AI.on?45:35),q);if(!tn||k!==tok)return;left-=tn.sec;n++;if(left<=8||c.dec&&!AI.on&&n>2)break;
   let say='';if(AI.on&&tn.pcm&&tn.loud>.4){draw(c,'w');try{const h=turns.filter(t=>t.part==='s3'&&t!==tn).map(t=>`${t.who==='u'?'Learner':'Alex'}: ${t.t||'…'}`).join('\n'),r=await partner(tn.pcm,`Question: ${s.s3.q} Prompts: ${c.ideas.join(', ')}. ${c.dec?'You are now deciding together: '+s.s3.dec:'Discuss; do not decide yet.'}`,h);tn.t=String(r.heard||'');say=String(r.reply||'')}catch(e){tn.err=e;tr(tn);toast(msg(e))}if(k!==tok)return}
   if(!say){tr(tn);rest.shift();say=c.dec?(n===1?`I’d probably choose ${c.ideas[2]}, but I could be persuaded. Why do you prefer your choice?`:'All right, you’ve convinced me. Shall we go for that one, then?'):rest[0]?ALEX[(n-1)%3](rest[0]):'That’s an interesting way of putting it. Could you give me an example?'}
   await lineP(c,say);if(k!==tok)return}};
 const play=async()=>{const k=++tok;for(;i<L.length;i++){const c=L[i];if(c.part!==L[i-1]?.part||!c.part)showT=showT&&!mock;draw(c,'x',{t:c.t});
   try{const r=await Snd.file(c.f);if(k!==tok)return;if(!r)return}catch(e){if(k!==tok)return;toast(msg(e));showT=true;draw(c,'x',{t:c.t});await Snd.say(c.t);if(k!==tok)return;await wait(1500);if(k!==tok)return}
   if(!c.a){await wait(300);if(k!==tok)return;continue}
   turns.push({who:'x',part:c.part,t:c.t});
   if(c.pre){draw(c,'pre',{time:c.pre*1e3});await new Promise(ok=>{const t0=Date.now(),iv=setInterval(()=>{const l=c.pre*1e3-(Date.now()-t0);const e=$('.cnt',m);if(e)e.textContent=mmss(l);if(l<=0)end()},200),end=()=>{clearInterval(iv);stopTurn=null;ok()};stopTurn=end});if(k!==tok)return}
   if(c.talk)await pair(c);else{tr(await speak(c,c.a,c.t));
    // En la discusión, Alex interviene un par de veces si hay clave
    if(k===tok&&AI.on&&c.part==='s4'&&/-s4-[13]$/.test(c.f)){const tn=turns[turns.length-1];if(tn.p){draw(c,'w');await Promise.race([tn.p,wait(20000)]);if(k!==tok)return;try{const t=await AI.ask(`You are Alex, a candidate in a C1 speaking test. The examiner asked: "${c.t}". Your partner said: "${tn.t||''}". React in 1 or 2 short natural British English sentences, partly disagreeing or adding something, and end by asking for their view. Never correct or teach. Answer only with what Alex says.`,{fast:1,ms:20000});if(k!==tok)return;await lineP(c,t);if(k!==tok)return;tr(await speak(c,30,t))}catch{}}}}
   if(k!==tok)return}
  end()};
 const gloss=k=>s.ej.n[k]?.length?`<p style="margin-top:12px"><b>Para quedarte con ello</b></p>${s.ej.n[k].map(([a,b])=>`<div class="nota"><b lang="en">${esc(a)}</b><br>${esc(b)}</div>`).join('')}`:'',qa=(q,a)=>`<div><b lang="en">${esc(q)}</b><p class="txt" lang="en" style="margin:4px 0 14px">${esc(a)}</p></div>`,dial=l=>l.map(([w,t])=>`<div class="turn ${w==='A'?'u':'alex'}" style="margin-bottom:10px"><small>${w==='A'?'Tú':'Alex'}</small><span lang="en">${esc(t)}</span></div>`).join('');
 const ejemplo=q=>{const E=s.ej;return`<details class="box"><summary>Parte ${PARTS[q].n}, ${PARTS[q].t}</summary>${q==='s1'?s.s1.slice(0,all?4:6).map((t,j)=>qa(t,E.s1[j])).join('')+gloss('s1'):q==='s2'?`<button data-mod="1">${ico(I.sound)}Escuchar el modelo</button><p class="dim">Fotos 1 y 2. Voz sintética.</p>${noted(s.s2.model,E.d)}<h3>Sobre las fotos de tu compañero</h3><p class="txt" lang="en">${esc(E.s2b)}</p>${gloss('s2b')}`:q==='s3'?`<div class="st">${dial(E.s3)}</div><h3>La decisión</h3><div class="st">${dial(E.s3b)}</div>${gloss('s3')}`:s.s4.map((t,j)=>qa(t,E.s4[j])).join('')+gloss('s4')}</details>`};
 const parts=()=>[...new Set(turns.filter(t=>t.who==='u').map(t=>t.part))];
 let fb=null,self=[];
 const end=()=>{tok++;Rec.cancel();document.body.classList.remove('foco');const u=turns.filter(t=>t.who==='u');if(!u.length)return intro();
  if(!end.log){end.log=1;(all?parts():[p]).forEach(q=>DB.addAtt({part:q,set:id+'/'+q}));if(mock)Ex.done('spe');if(DB.s.today?.st.some(x=>x[0]==='parte'&&PARTS[x[1]]?.p==='spe'&&parts().includes(x[1])))step('parte')}
  report();if(AI.on&&u.some(t=>t.pcm&&t.loud>.4)&&!fb)feedback()};
 const feedback=async()=>{if(busy)return;const k=tok;busy=new AbortController();$('#ai',m).innerHTML=`<div class="say">${brolly('denkt','cup')}<div><b>Preparando los comentarios…</b><span>Mientras, puedes escucharte abajo.</span></div></div>`;
  try{await Promise.race([Promise.all(turns.map(t=>t.p)),wait(60000)]);const u=turns.filter(t=>t.pcm&&t.loud>.4),bad=u.find(t=>t.err&&!t.t);if(bad&&!u.some(t=>t.t))throw bad.err;
   const big=[...u].sort((a,b)=>b.loud-a.loud).slice(0,3).map(t=>t.pcm),f=await AI.ask(speakingPrompt(turns,big),{json:1,signal:busy.signal,ms:120000});if(!f.scores)throw{code:'busy'};fb=f;
   const v=KS.map(x=>num(f.scores[x])).filter(x=>x!==null);if(v.length){const got=v.reduce((a,b)=>a+b,0),max=v.length*5;parts().forEach(q=>{const a=DB.s.att.filter(a=>a.set===id+'/'+q).pop();if(a){a.got=got;a.max=max}});DB.s.talks=[...DB.s.talks,{ts:Date.now(),id:id+'/'+p,got,max}].slice(-60);DB.save()}
   if(k===tok&&m.isConnected)report()}catch(e){if(e?.code!=='cancel'&&m.isConnected&&$('#ai',m))$('#ai',m).innerHTML=`<div class="box"><b>No han llegado los comentarios</b><span>${msg(e)}</span><button data-a="fb" style="justify-self:start">Volver a intentar</button></div>`}busy=null};
 const report=()=>{const f=fb,sc=f&&KS.map(x=>num(f.scores[x]));let n=0;m.innerHTML=`<div class="w nar st g">${mock?back('simulacro','Simulacro'):back('practicar','Speaking','spe')}<h1>Así ha ido</h1>
  <div id="ai">${f?`<section class="st"><p class="dim">Notas orientativas de una IA, de 0 a 5 por criterio. Puede equivocarse, sobre todo con la pronunciación. No son una nota oficial.</p><div class="crit">${CRITS.map(([,t],i)=>`<div><b>${co(sc[i])}</b>${t}</div>`).join('')}${num(f.scores.global)!==null?`<div><b>${co(num(f.scores.global))}</b>Impresión global</div>`:''}</div>${CRITS.map(([,t],i)=>f.why?.[KS[i]]?`<p style="margin:0"><b>${t}.</b> ${esc(f.why[KS[i]])}</p>`:'').join('')}
   ${f.good?.length?`<h3>Lo que ya haces bien</h3>${li(f.good)}`:''}${f.next?.length?`<h3>Lo que más te ayudaría</h3>${li(f.next)}`:''}${errs(f.errors)?`<h3>Para corregir</h3>${errs(f.errors)}`:''}${f.phrases?.length?`<h3>Expresiones que te habrían servido</h3>${li(f.phrases)}`:''}</section>`:AI.on?'':`<div class="box"><b>Escúchate y evalúate</b><span>Con una clave de Gemini tendrás además la transcripción y comentarios por criterio.</span><button data-go="perfil" data-arg="gemini" style="justify-self:start">Poner mi clave</button></div>`}</div>
  <section class="st"><h2>Tus respuestas</h2>${turns.map((t,j)=>`<div class="turn ${t.who==='p'?'alex':t.who}"><small>${t.who==='u'?`Tú, ${Math.round(t.sec)} s`:t.who==='p'?'Alex':'Examinadora'}</small>${t.who==='u'?`${t.t?`<span lang="en">${esc(t.t)}</span><br>`:''}${t.url?`<button class="s" data-u="${j}">${ico(I.sound)}Escucharme</button>`:t.t?'':'<span class="dim">Sin grabación</span>'}`:`<span lang="en">${esc(t.t)}</span>`}</div>`).join('')}</section>
  <section class="st"><h2>Revísate</h2><p class="dim">Los criterios oficiales, en forma de preguntas. Escúchate y marca lo que cumplas.</p><div class="list">${[['He usado estructuras variadas, no solo frases cortas'],['He sido preciso con las palabras y no he repetido siempre las mismas'],['He hablado seguido, con ideas ordenadas y sin quedarme corto'],['Se me entiende todo a la primera'],['He respondido a lo que decía la otra persona']].map(([t],j)=>`<button class="op" data-self="${j}" aria-pressed="${!!self[j]}">${t}</button>`).join('')}</div></section>
  <section class="st"><h2>Respuestas de ejemplo</h2><p class="dim">Escritas para esta app. No hay que decir lo mismo: fíjate en cómo se desarrolla cada idea.</p>${parts().map(ejemplo).join('')}</section>
  <div class="row"><button data-a="otra">${ico(I.again)}Repetir</button>${more()}</div></div>`};
 m.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.u){Snd.unlock();if(Snd.busy)return Snd.stop();Snd.src(turns[+b.dataset.u].url).catch(()=>{});return}
  if(b.dataset.mod){Snd.unlock();if(Snd.busy)return Snd.stop();Snd.file(`x-${s.id}-mod`).catch(x=>toast(msg(x)));return}
  if(b.dataset.self){self[+b.dataset.self]=!self[+b.dataset.self];b.setAttribute('aria-pressed',self[+b.dataset.self]);return}
  switch(b.dataset.a){
  case'nomic':noMic=true;case'go':Snd.unlock();if(!noMic&&Rec.can)Rec.wake();else noMic=true;i=0;turns=[];fb=null;end.log=0;
   // El permiso se pide ahora, con el toque, y no a mitad de examen
   if(!noMic){b.disabled=true;try{await Rec.start({});Rec.cancel()}catch(x){noMic=true;toast(msg(x)+' Sigo sin grabar.',5000)}}
   play();break;
  case'listo':case'ya':stopTurn?.();break;
  case'rep':tok++;Snd.stop();play();break;
  case'txt':showT=!showT;{const sp=$('.say span',m);if(sp){sp.textContent=showT?L[i].t:'Escucha.';b.textContent=showT?'Ocultar texto':'Ver texto'}}break;
  case'salir':tok++;stopTurn?.();Rec.cancel();Snd.stop();if(turns.some(t=>t.who==='u'))end();else intro();break;
  case'fb':feedback();break;
  case'otra':turns=[];fb=null;self=[];intro();scrollTo(0,0)}});
 // Si se sale de la página a mitad, el turno se corta para no grabar de fondo
 const vis=()=>{if(document.hidden&&Rec.cur)stopTurn?.()};document.addEventListener('visibilitychange',vis);
 intro();return()=>{tok++;stopTurn?.();busy?.abort();Rec.cancel();Snd.stop();document.removeEventListener('visibilitychange',vis);urls.forEach(u=>URL.revokeObjectURL(u))}}
