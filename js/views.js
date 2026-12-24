// Practicar, ejercicio, banco, repaso y prueba inicial
import {brolly,ico,I} from './art.js';import {$,$$,esc,back,toast,mmss} from './ui.js';import {DB,PARTS,PAPERS,LET,byPart,grade,gradeItem,gradeKwt,key,code,priority,day} from './core.js';
import {SETS,locked,setsOf,tasksOf,talks,lastAtt,BANK,GUIDES,cardOf,route} from './sets.js';import {KINDS} from '../content/bank.js';import DIAG from '../content/diagnostic.js';import TIPS from '../content/tips.js';
import {view,bind,count,expl,kwt} from './ex.js';import {Run,step,more} from './run.js';import {Snd} from './audio.js';import {msg} from './ai.js';
const pc=(g,m)=>Math.round(100*g/m);
export const tips=p=>`<details class="box"><summary>Cómo se hace esta parte</summary><ul style="margin:0;padding-left:20px;display:grid;gap:7px">${TIPS[p].map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>`;
const mood=v=>v>=75?'jubel':v>=45?'froh':'denkt';

/* ---- Practicar ---- */
export function practicar(m,arg){const bp=byPart();
 if(PARTS[arg])return parte(m,arg);
 const ps=PAPERS[arg]?[arg]:Object.keys(PAPERS);
 m.innerHTML=`<div class="w st g">${PAPERS[arg]?back('practicar','Todas las pruebas'):`<div class="st"><h1>Practicar</h1><p>Las 18 partes del examen, abiertas. Entra en la que quieras.</p><button data-go="guias" style="justify-self:start">${ico(I.book)}Guías cortas de gramática y vocabulario</button></div>`}
 ${ps.map(p=>`<section class="st"><div><h2>${PAPERS[p].t}</h2><p class="dim">${PAPERS[p].es}</p></div><div class="list">${Object.entries(PARTS).filter(([,P])=>P.p===p).map(([k,P],i)=>`<button class="item" data-go="practicar" data-arg="${k}"><span class="nr k${i%4}">${code(k)}</span><span>${P.t}<small>${P.es}</small></span><span class="tag">${bp[k].pc!=null?bp[k].pc+' %':bp[k].n?'Hecha':P.min+' min'}</span></button>`).join('')}</div></section>`).join('')}
 ${PAPERS[arg]?'':`<section class="st"><h2>Vocabulario y gramática</h2><div class="list">${Object.entries(KINDS).map(([k,[t]],i)=>`<button class="item" data-go="banco" data-arg="${k}"><span class="nr k${i%4}">${BANK.filter(b=>b.k===k).length}</span><span>${t}<small>En tandas de diez</small></span></button>`).join('')}</div></section>`}</div>`}
function parte(m,p){const P=PARTS[p],l=P.p==='wri'?tasksOf(p):P.p==='spe'?talks():setsOf(p),go=P.p==='wri'?'escribir':P.p==='spe'?'hablar':'ejercicio',sfx=P.p==='spe'?'/'+p:'';
 const cerr=P.p==='wri'||P.p==='spe'||l.length<2;
 m.innerHTML=`<div class="w nar st">${back('practicar',PAPERS[P.p].s,P.p)}<div><p class="dim">${PAPERS[P.p].t}, parte ${P.n}</p><h1>${P.t}</h1></div><p>${P.es}. ${P.q?`${P.q} preguntas, ${P.m===1?'un punto':'dos puntos'} cada una.`:''}</p>${tips(p)}
 <div class="list">${l.map((s,i)=>{const a=lastAtt(s.id+sfx),h=DB.s.att.filter(x=>x.set===s.id+sfx).pop(),r=Run.get(s.id);return`<button class="item" data-go="${go}" data-arg="${s.id+sfx}"><span class="nr k${i%4}">${i+1}</span><span>${esc(s.title||P.t)}<small>${a?`Último resultado: ${String(a.got).replace('.',',')} de ${a.max}`:r&&!r.done&&P.p!=='spe'&&(r.t||r.ans)?'A medias':h?'Hecha el '+day(h.ts).split('-').reverse().slice(0,2).join('/'):P.p==='wri'?({essay:'Essay',email:'Email',letter:'Letter',proposal:'Proposal',report:'Report',review:'Review'})[s.type]:'Sin hacer'}</small></span>${ico(I.next)}</button>`}).join('')}</div>
 ${locked(p)?'<p class="dim">Al terminar cada simulacro completo se añade aquí su ejercicio de esta parte.</p>':''}
 ${P.p==='rue'&&P.n<5?`<button data-go="banco" data-arg="${{r1:'co',r2:'gr',r3:'wf',r4:'kw'}[p]}">${ico(I.cards)}Practicar con frases sueltas</button>`:''}</div>`}

/* ---- Reproductor de Listening para practicar ---- */
export const player=(set,done)=>e=>`<div class="player" data-e="${e}"><button class="p pl" data-a="pl" data-e="${e}" aria-label="Escuchar o pausar">${ico(I.play)}</button><div><b class="lab">Escuchar</b><div class="prog"><i></i></div><div class="row"><button class="s" data-a="bk" data-e="${e}">−10 s</button><span class="dim">${done?'Puedes oírlo con la transcripción':'En el examen se oye dos veces'}</span></div></div></div>`;
function listen(m,set,onPlay){let cur=-1,playing=false;const el=e=>$(`.player[data-e="${e}"]`,m),ui=(e,on)=>{const b=$('.pl',el(e));if(b)b.innerHTML=ico(on?I.pause:I.play);const l=$('.lab',el(e));if(l)l.textContent=on?'Sonando…':'Escuchar'};
 set.audio?.forEach(a=>Snd.ready(a.file));
 m.addEventListener('click',async ev=>{const b=ev.target.closest('[data-a=pl],[data-a=bk]');if(!b)return;const e=+b.dataset.e;Snd.unlock();
  if(b.dataset.a==='bk'){if(cur===e&&Snd.busy)Snd.el.currentTime=Math.max(0,Snd.el.currentTime-10);return}
  if(cur===e&&Snd.busy){playing=!playing;playing?Snd.resume():Snd.pause();ui(e,playing);return}
  if(cur>=0&&el(cur))ui(cur,false);cur=e;playing=true;ui(e,true);
  try{const ok=await Snd.file(set.audio[e].file,{tick:(t,d)=>{const p=$('.prog i',el(e));if(p&&d)p.style.width=100*t/d+'%'}});if(ok)onPlay?.(e)}catch(x){toast(msg(x))}
  if(cur===e){playing=false;if(el(e))ui(e,false);cur=-1}})}

/* ---- Ejercicio ---- */
export function ejercicio(m,id){const set=SETS[id];if(!set)return void(location.hash='#/practicar');const P=PARTS[set.part];let run=Run.get(id)||{ans:{}};
 const draw=()=>{const d=!!run.done,g=d?grade(set,run.ans):null,v=d?pc(g.got,g.max):0;
  m.innerHTML=`<div class="w st">${back('practicar',`Parte ${P.n}`,set.part)}${d?`<div class="score">${brolly(mood(v),v>=75?'tea':'book')}<div><b class="z">${g.got} de ${g.max}</b><p style="margin:6px 0 0">${v>=75?'Muy bien. Mira igualmente las explicaciones.':v>=45?'Vas por buen camino. Lee por qué en cada fallo.':'Esta parte cuesta. Léelo con calma y repítela otro día.'}</p>${/^r[1-4]$/.test(set.part)&&g.items.some(x=>!x.ok)?'<p class="dim" style="margin:4px 0 0">Tus fallos vuelven mañana en el repaso.</p>':''}</div></div>`:`<div><p class="dim">${PAPERS[P.p].t}, parte ${P.n}</p><h1>${P.t}</h1><p style="margin:.4em 0 0">${P.es}.</p></div>${tips(set.part)}`}
  <div id="ex" class="st">${view(set,run.ans,{done:d,player:P.p==='lis'?player(set,d):undefined})}</div>
  <div class="fest">${d?`<button data-a="otra">${ico(I.again)}Repetir</button>${more()}`:`<button class="p gross" data-a="fin"></button>`}</div></div>`;
  if(!d){lab();bind($('#ex',m),set,run.ans,()=>{Run.set(id,run);lab()})}else bind($('#ex',m),set,{},()=>{})};
 const lab=()=>{const n=count(set,run.ans);const b=$('[data-a=fin]',m);if(b)b.textContent=n?`Corregir (${n} de ${set.items.length})`:'Corregir'};
 listen(m,set);
 const act=e=>{const a=e.target.closest('[data-a]')?.dataset.a;
  if(a==='fin'){const n=count(set,run.ans);if(!n){toast('Contesta al menos una pregunta');return}if(n<set.items.length&&!run.avis){run.avis=1;toast(`Te faltan ${set.items.length-n}. Toca otra vez para corregir así.`);return}
   Snd.stop();run.done=Date.now();const g=grade(set,run.ans);misses(set,g);DB.addAtt({part:set.part,set:id,got:g.got,max:g.max});Run.set(id,run);if(DB.s.today?.st.some(x=>x[0]==='parte'&&x[1]===set.part))step('parte');draw();scrollTo(0,0)}
  if(a==='otra'){Snd.stop();run={ans:{}};Run.set(id,null);draw();scrollTo(0,0)}};
 m.addEventListener('click',act);draw();return()=>Snd.stop()}
export function misses(set,g){if(/^r[1-4]$/.test(set.part))g.items.forEach((x,i)=>{if(!x.ok)DB.miss(set.id+':'+i)})}

/* ---- Tarjetas: banco y repaso comparten el mismo motor ---- */
const mix=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};
function cards(m,list,{title,to,arg='',onEnd,onAns,endText,again,more:otra=()=>'Otros diez'}){let n=0,ok=0,cur,done=false;const wrong=[];
 const next=()=>{if(n>=list.length)return end();cur={...list[n]};if(cur.o){const r=cur.o[cur.a];cur.o=mix(cur.o);cur.a=cur.o.indexOf(r)}done=false;draw()};
 const draw=(val,r)=>{const c=cur;m.innerHTML=`<div class="w nar st">${back(to,title,arg)}<div class="prog" style="background:var(--line)" role="progressbar" aria-valuenow="${n}" aria-valuemax="${list.length}" aria-label="Avance"><i style="width:${100*n/list.length}%"></i></div>
  <div class="karte"><p class="dim" style="margin:0">${esc(c.from||'')} ${n+1} de ${list.length}</p>${c.key?`<div style="text-align:left;width:100%" class="txt">${kwt(c,0,val,done,r)}</div>`:`<p class="big" lang="en" style="margin:0">${esc(c.q).replace(/_{3,}/g,done?`<u class="${r.ok?'good':'bad'}">${esc(key(c))}</u>`:'<span aria-label="hueco">_____</span>')}</p>${c.stem?`<span class="stem" style="font-size:18px">${c.stem}</span>`:''}${c.o?'':`<input class="gi${done?r.ok?' ja':' nein':''}" style="width:100%;min-height:52px" type="text" value="${esc(val||'')}" ${done?'readonly':''} aria-label="Tu respuesta" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" lang="en">`}`}</div>
  ${c.o?`<div class="ops ${c.o.every(x=>x.length<16)?'c4':''}">${c.o.map((o,j)=>`<button class="op${done?j===c.a?' ja':j===val?' nein':'':''}" data-v="${j}" aria-pressed="${j===val}" ${done?'disabled':''}><span lang="en">${esc(o)}</span></button>`).join('')}</div>`:''}
  ${done?expl({...c,x:[c.es,c.x].filter(Boolean).join('. ').replace('..','.')},r,val):''}${done&&c.g&&!r.ok&&to!=='guias'?`<button class="s" data-go="guia" data-arg="${c.g}" style="justify-self:start">Ver la guía de este tema</button>`:''}
  <div class="fest">${done?`<button class="p gross" data-a="sig">${n+1<list.length?'Siguiente':'Terminar'}</button>`:c.o?'':'<button class="p gross" data-a="comp">Comprobar</button>'}</div></div>`;
  if(done)$('[data-a=sig]',m)?.focus({preventScroll:true});else if(matchMedia('(hover:hover)').matches)$('.gi',m)?.focus()};
 const answer=v=>{const r=cur.key?(g=>({ok:g.got===2,got:g.got,max:2,why:g.why}))(gradeKwt(cur,v)):gradeItem({items:[cur]},0,v);done=true;if(r.ok)ok++;else wrong.push(cur);onAns(cur.id,r.ok);draw(v,r)};
 const end=()=>{onEnd(ok,list.length);const v=pc(ok,list.length);m.innerHTML=`<div class="w nar st">${back(to,title,arg)}<div class="score">${brolly(mood(v),'tea')}<div><b class="z">${ok} de ${list.length}</b><p style="margin:6px 0 0">${endText(ok)}</p></div></div>${wrong.length?`<h2>Para recordar</h2><div class="list">${wrong.map(c=>`<div class="fb"><b lang="en">${esc(key(c))}</b><span>${esc(c.es||c.x||'')}</span></div>`).join('')}</div>`:''}<div class="row">${again&&otra()?`<button data-a="mas">${ico(I.again)}${otra()}</button>`:''}${more()}</div></div>`;scrollTo(0,0)};
 m.addEventListener('click',e=>{const o=e.target.closest('.op');if(o&&!done)return answer(+o.dataset.v);const a=e.target.closest('[data-a]')?.dataset.a;if(a==='comp'){const v=$('.gi',m).value;if(!v.trim())return toast('Escribe tu respuesta');answer(v)}if(a==='sig'){n++;next();scrollTo(0,0)}if(a==='mas')again()});
 m.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.gi')&&!done){e.preventDefault();$('[data-a=comp]',m).click()}});
 next()}
export function banco(m,arg){const k=KINDS[arg]?arg:'';const seen=DB.s.seen;
 // Primero lo que no ha salido; después, lo más antiguo
 const pool=mix(BANK.filter(b=>(!k||b.k===k)&&!DB.s.rev[b.id])).sort((a,b)=>(seen[a.id]||0)-(seen[b.id]||0));let l=pool.slice(0,10);
 if(l.length<10)l=l.concat(mix(BANK.filter(b=>(!k||b.k===k)&&!l.includes(b))).slice(0,10-l.length));
 cards(m,mix(l).map(b=>({...b,from:KINDS[b.k][0]+','})),{title:k?KINDS[k][0]:'Vocabulario y gramática',to:k?'practicar':'hoy',onAns:(id,ok)=>{DB.s.seen[id]=Date.now();if(DB.s.rev[id])DB.card(id,ok);else if(!ok)DB.miss(id);DB.save()},onEnd:()=>step('banco'),endText:n=>n===l.length?'¡Todas bien!':'Los fallos vuelven mañana en el repaso.',again:()=>dispatchEvent(new HashChangeEvent('hashchange'))})}
export function repaso(m){const quedan=()=>DB.due().map(cardOf).filter(Boolean).length;const ids=DB.due(),all=Object.keys(DB.s.rev),l=ids.map(cardOf).filter(Boolean);const TOPE=DB.s.prof.min<20?8:12,ronda=l.slice(0,TOPE);
 if(!l.length){if(DB.s.today)step('repaso');const nx=Object.values(DB.s.rev).map(c=>c.due).sort()[0];m.innerHTML=`<div class="w nar st"><h1>Repaso</h1><div class="say">${brolly(all.length?'schlaf':'froh','tea')}<div><b>${all.length?'Hoy no toca ninguna':'Aún no hay nada que repasar'}</b><span>${all.length?`Tienes ${all.length} ${all.length===1?'tarjeta guardada':'tarjetas guardadas'}. ${nx?'La próxima vuelve el '+nx.split('-').reverse().slice(0,2).join('/')+'.':''}`:'Cuando falles algo de vocabulario o gramática, aparecerá aquí al día siguiente.'}</span></div></div><p>Cada acierto aleja la tarjeta: 1, 4, 12 y 30 días. Después desaparece. Si la fallas, vuelve al día siguiente.</p><div class="row">${more()}<button data-go="banco">Diez frases de vocabulario y gramática</button></div></div>`;return}
 document.body.classList.add('foco');cards(m,ronda,{title:'Salir del repaso',to:'hoy',onAns:(id,ok)=>DB.card(id,ok),onEnd:()=>step('repaso'),endText:()=>quedan()?`Por hoy basta. Quedan ${quedan()} para otro día, o puedes seguir ahora.`:'Repaso de hoy terminado.',more:()=>quedan()?'Seguir repasando':'',again:()=>dispatchEvent(new HashChangeEvent('hashchange'))})}

/* ---- Guías cortas ---- */
export function guias(m){const v=DB.s.guides||{};m.innerHTML=`<div class="w nar st">${back('practicar','Practicar')}<h1>Guías cortas</h1><p>Un tema en cinco minutos: la idea, ejemplos y unas frases para probar.</p><div class="list">${GUIDES.map((g,i)=>`<button class="item" data-go="guia" data-arg="${g.id}"><span class="nr k${i%4}">${v[g.id]?ico(I.ok,3):i+1}</span><span>${g.t}<small>${v[g.id]?'Vista el '+v[g.id].split('-').reverse().slice(0,2).join('/'):esc(g.es)}</small></span>${ico(I.next)}</button>`).join('')}</div></div>`}
export function guia(m,arg){const g=GUIDES.find(x=>x.id===arg);if(!g)return void(location.hash='#/guias');
 m.innerHTML=`<div class="w nar st g">${back('guias','Guías')}<h1>${g.t}</h1>${g.d.map(([t,x,e])=>`<section class="st"><h2>${esc(t)}</h2><p>${esc(x)}</p>${e.map(([a,b])=>`<div class="ejm"><b lang="${/=/.test(a)?'es':'en'}">${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</section>`).join('')}<div class="box"><b>Ojo</b><span>${esc(g.ojo)}</span></div><div class="fest"><button class="p gross" data-a="prac">Practicar con ${g.items.length} frases</button></div></div>`;
 m.addEventListener('click',e=>{if(!e.target.closest('[data-a=prac]'))return;const n=m.cloneNode(false);m.replaceWith(n);scrollTo(0,0);cards(n,mix(g.items).map(b=>({...b,from:g.t+','})),{title:'Guías',to:'guias',onAns:(id,ok)=>{DB.s.seen[id]=Date.now();if(DB.s.rev[id])DB.card(id,ok);else if(!ok)DB.miss(id);DB.save()},onEnd:()=>{DB.s.guides={...DB.s.guides,[g.id]:day()};DB.save();step('guia')},endText:n=>n===g.items.length?'¡Tema entendido!':'Los fallos vuelven mañana en el repaso.'})})}

/* ---- Prueba inicial ---- */
const SELF=[['wri','¿Cómo te ves escribiendo en inglés?'],['spe','¿Y hablando?']],OPS=[['Me cuesta bastante',30],['Me defiendo',55],['Voy con soltura',75]];
export function prueba(m,arg){if(arg==='resultado'&&DB.s.diag)return resultado(m);
 const L=SETS['d-l1'],items=[...DIAG.items.map(it=>({it})),...L.items.map((it,i)=>({it,l:i})),...SELF.map(([k,q])=>({self:k,q}))],run=Run.get('diag')||{n:-1,ans:{}};
 const save=()=>Run.set('diag',run);
 const draw=()=>{const c=items[run.n];
  if(run.n<0){m.innerHTML=`<div class="w nar st">${back('hoy','Volver')}<h1>Prueba inicial</h1><div class="say">${brolly('froh','pencil')}<div><b>Unos 15 minutos</b><span>${DIAG.items.length+L.items.length} preguntas de vocabulario, gramática, lectura y escucha. Al final te digo por dónde empezar.</span></div></div><p>Si no sabes una, sáltala. Adivinar solo empeora el plan. Verás las respuestas al terminar.</p><p class="dim">Es una muestra pequeña y casera. Orienta tu práctica, pero no certifica un nivel.</p><button class="p gross" data-a="sig">Empezar</button></div>`;return}
  if(!c)return fin();
  const v=run.ans[run.n];
  m.innerHTML=`<div class="w nar st"><div class="row" style="justify-content:space-between"><button class="back" data-a="ant">${ico(I.back)}<span>Atrás</span></button><span class="dim">${run.n+1} de ${items.length}</span></div><div class="prog" style="background:var(--line)"><i style="width:${100*run.n/items.length}%"></i></div>
  ${c.self?`<h2>${c.q}</h2><p class="dim">Esto no se puede medir en una prueba tan corta, así que me fío de ti.</p><div class="ops">${OPS.map(([t,x])=>`<button class="op" data-v="${x}" aria-pressed="${v===x}">${t}</button>`).join('')}</div>`:`
  ${c.it.r?`<div class="sheet txt" lang="en">${DIAG.reading.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')}</div>`:''}${c.l!==undefined?`<p lang="en">${esc(L.audio[0].intro)}</p>${player(L)(0)}`:''}
  <div class="${c.it.key?'txt':''}">${c.it.key?`<p class="dim">Completa la segunda frase para que signifique lo mismo. Usa la palabra dada, sin cambiarla, y de 3 a 6 palabras.</p>${kwt(c.it,0,v)}`:`<h2 lang="en" style="line-height:1.3;font-weight:700">${esc(c.it.q).replace(/_{3,}/,'_____')}</h2>${c.it.stem?`<p class="stem" style="font-size:18px">${c.it.stem}</p><p class="dim">Transforma la palabra para que encaje.</p>`:''}`}</div>
  ${c.it.o?`<div class="ops">${c.it.o.map((o,j)=>`<button class="op" data-v="${j}" aria-pressed="${v===j}"><b>${LET[j]}</b><span lang="en">${esc(o)}</span></button>`).join('')}</div>`:c.it.key?'':`<input class="gi" style="width:100%;min-height:52px" type="text" value="${esc(v||'')}" aria-label="Tu respuesta" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en">`}`}
  <div class="fest"><button class="p gross" data-a="sig">${v===undefined&&!c.self?'No lo sé':'Siguiente'}</button></div></div>`};
 const fin=()=>{const sk={},pp={rue:[0,0],lis:[0,0]};let got=0,max=0;items.forEach((c,i)=>{if(c.self)return;const r=gradeItem(c.l!==undefined?L:{items:[c.it]},c.l??0,run.ans[i]),k=c.it.sk||'Escucha',p=c.l!==undefined?'lis':'rue';(sk[k]=sk[k]||[0,0])[0]+=r.got;sk[k][1]+=r.max;pp[p][0]+=r.got;pp[p][1]+=r.max;got+=r.got;max+=r.max});
  const f=o=>Object.fromEntries(Object.entries(o).map(([k,[a,b]])=>[k,pc(a,b)]));
  DB.s.diag={ts:Date.now(),got,max,sk:f(sk),pp:f(pp),self:Object.fromEntries(items.map((c,i)=>c.self?[c.self,run.ans[i]??55]:0).filter(Boolean)),ans:run.ans};DB.s.today=null;DB.save();Run.set('diag',null);location.hash='#/prueba/resultado'};
 listen(m,L);
 m.addEventListener('click',e=>{const o=e.target.closest('.op');if(o){run.ans[run.n]=+o.dataset.v;$$('.op',m).forEach(x=>x.setAttribute('aria-pressed',x===o));$('[data-a=sig]',m).textContent='Siguiente';save();return}
  const a=e.target.closest('[data-a]')?.dataset.a;if(a==='sig'){if(items[run.n]?.self&&run.ans[run.n]===undefined)return toast('Elige una de las tres');Snd.stop();run.n++;save();draw();scrollTo(0,0)}if(a==='ant'){Snd.stop();run.n--;save();draw();scrollTo(0,0)}});
 m.addEventListener('input',e=>{if(!e.target.matches('.gi'))return;const v=e.target.value;if(v.trim())run.ans[run.n]=v;else delete run.ans[run.n];$('[data-a=sig]',m).textContent=v.trim()?'Siguiente':'No lo sé';save()});
 m.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.gi')){e.preventDefault();$('[data-a=sig]',m).click()}});
 draw();return()=>Snd.stop()}
export const plan=()=>`<ol class="list" style="padding:0;margin:0;list-style:none">${priority().slice(0,5).map((p,i)=>`<li><button class="item" data-go="practicar" data-arg="${p}"><span class="nr k${i%4}">${code(p)}</span><span>${PARTS[p].t}<small>${PARTS[p].k}</small></span>${ico(I.next)}</button></li>`).join('')}</ol>`;
function resultado(m){const d=DB.s.diag,l=Object.entries(d.sk).sort((a,b)=>a[1]-b[1]),L=SETS['d-l1'],all=[...DIAG.items.map(it=>[{items:[it]},0]),...L.items.map((_,i)=>[L,i])];
 m.innerHTML=`<div class="w nar st g">${back('hoy','Hoy')}<div class="score">${brolly('jubel','tea')}<div><p class="dim" style="margin:0">Prueba inicial</p><b class="z">${d.got} de ${d.max}</b><p style="margin:6px 0 0">Lo que más te conviene trabajar: <b>${l[0][0].toLowerCase()}</b>${l[1]?` y <b>${l[1][0].toLowerCase()}</b>`:''}.</p></div></div>
 <section class="st"><h2>Por áreas</h2>${l.map(([k,v])=>`<div class="pbar"><span>${k}</span><span>${v} %</span><i><i style="width:${v}%"></i></i></div>`).join('')}<p class="dim">Son muy pocas preguntas por área. Tómalo como una pista para empezar, no como tu nivel.</p></section>
 <section class="st"><h2>Tu plan</h2><p>Cada día: repasas tus fallos, haces una parte del examen y cierras con diez frases o una guía corta. Las cuatro pruebas se van turnando, y estas partes son las que más te conviene trabajar.</p>${plan()}<p>Cuando hayas visto casi todas, haz el simulacro completo. Una prueba por día está bien.</p><button class="p gross" data-go="hoy">Ir a la sesión de hoy</button></section>
 <details><summary>Ver respuestas y explicaciones</summary><div class="st">${all.map(([s,i],n)=>{const it=s.items[i],r=gradeItem(s,i,d.ans[n]),v=d.ans[n];return`<div class="q"><b lang="en">${n+1}. ${esc(it.q||`${it.lead} (${it.key}) ${it.pre} … ${it.post}`)}</b><span class="dim">Tu respuesta: <span lang="en">${esc(v===undefined?'ninguna':it.o?it.o[v]:v)}</span></span>${expl(it,r,v)}</div>`}).join('')}</div></details></div>`}
