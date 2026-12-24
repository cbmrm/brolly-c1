// Writing: escribir, revisar por criterios y corregir con Gemini
import {brolly,ico,I} from './art.js';import {$,$$,esc,back,toast,wc} from './ui.js';import {DB,day} from './core.js';import {TASKS,open} from './sets.js';import {TYPES,HELP,CRIT} from '../content/writing.js';import {BETTER} from '../content/writing-2.js';import {md} from './ex.js';import {Run,step,more} from './run.js';import {AI,msg,writingPrompt,writingJson} from './ai.js';
const KEYS=['content','communicative','organisation','language'],num=v=>Number.isFinite(+v)&&v!==null?Math.max(0,Math.min(5,+v)):null,arr=x=>Array.isArray(x)?x:[];
// Coma decimal, como en español
export const co=v=>v===null||v===undefined?'–':String(v).replace('.',',');
export const errs=l=>arr(l).filter(e=>e?.original).slice(0,8).map(e=>`<div class="fb"><span lang="en"><del>${esc(e.original)}</del> <ins>${esc(e.better)}</ins></span><span>${esc(e.why)}</span></div>`).join('');
export const li=l=>`<ul style="margin:0;padding-left:20px;display:grid;gap:6px">${arr(l).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
// Texto modelo con las expresiones marcadas y su comentario debajo
export const noted=(t,l=[])=>{let h=esc(t);l.forEach(([q],i)=>{h=h.replace(esc(q),()=>`<mark>${esc(q)}<sup>${i+1}</sup></mark>`)});return`<div class="txt" lang="en">${h.split('\n\n').map(p=>`<p>${p.replace(/\n/g,'<br>')}</p>`).join('')}</div>${l.length?`<h3>Por qué funciona</h3><ol class="notas">${l.map(([q,x])=>`<li><b lang="en">${esc(q)}</b><br>${esc(x)}</li>`).join('')}</ol>`:''}`};
export const mejor=k=>BETTER[k]?`<details class="box"><summary>De B2 a C1: la misma idea, mejor dicha</summary>${BETTER[k].map(([a,b,x])=>`<div class="cambio"><span lang="en" class="dim">${esc(a)}</span><b lang="en">${esc(b)}</b><span>${esc(x)}</span></div>`).join('')}</details>`:'';
export function escribir(m,id){const T=TASKS[id];if(!T||!open(id,T.part))return void(location.hash='#/practicar/wri');const H=HELP[T.type]||HELP.email;let r=Run.get(id)||{t:''},busy=null;
 const save=()=>Run.set(id,r);
 const task=`<div class="sheet st"><h2>${TYPES[T.type]}</h2><div lang="en">${md(T.task)}</div></div>`;
 // Al repetir una tarea se conserva el texto anterior para compararlo
 const ant=()=>r.old?`<details class="box"><summary>Tu versión anterior</summary><div class="txt" lang="en">${esc(r.old).split(/\n+/).map(p=>`<p>${p}</p>`).join('')}</div></details>`:'';
 const draw=()=>{const n=wc(r.t),d=r.done;
  m.innerHTML=`<div class="w st">${back('practicar',`Writing, parte ${T.part[1]}`,T.part)}<h1 lang="en">${esc(T.title)}</h1>
  ${d?done(n):`<div class="half" data-t="x"><div class="st">${task}<details class="box"><summary>Cómo organizarlo</summary><ol style="margin:0;padding-left:20px">${H.plan.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details><details class="box"><summary>Frases útiles</summary>${H.fr.map(([a,b])=>`<div><b lang="en">${esc(a)}</b><br><span class="dim">${esc(b)}</span></div>`).join('')}</details>${mejor(T.type)}<details class="box"><summary>Cuidado con esto</summary>${li(H.ojo)}</details></div>
  <div class="st"><textarea rows="18" lang="en" aria-label="Tu texto" placeholder="Write here…">${esc(r.t)}</textarea><p class="dim cnt" style="margin:0"></p></div></div>
  <div class="fest">${DB.s.today?.st.some((x,i)=>x[1]===T.part&&!DB.s.today.ok.includes(i))?'<button data-a="hoy">Listo por hoy</button>':''}<button class="p" data-a="fin">He terminado</button></div>`}</div>`;
  const ta=$('textarea',m);if(ta){const c=()=>{const n=wc(ta.value);$('.cnt',m).textContent=`${n} palabras. Se piden de 220 a 260. Se guarda solo.`};c();ta.oninput=()=>{r.t=ta.value;save();c()}}};
 const done=n=>{const f=r.fb;return`<div class="say">${brolly(f?'jubel':'froh','pencil')}<div><b>${n} palabras</b><span>${n<220?`Faltan ${220-n} para el mínimo. En un texto corto suele quedar algo sin desarrollar.`:n>260?`Te pasas por ${n-260}. Recorta lo que no responda a la tarea.`:'La longitud es la que piden.'}</span></div></div>
  ${f?fb(f):''}
  <div id="ai" class="st">${f?'':AI.on?`<button class="p gross" data-a="ai">Corregir con Gemini</button><p class="dim">Tu texto se envía a Google con tu clave.</p>`:`<div class="box"><h3>Corregir con IA</h3><p style="margin:0">Con una clave de Gemini te lo corrijo aquí. Sin ella, puedes copiar el encargo y pegarlo en la IA que uses.</p><div class="row"><button class="p" data-a="copia">Copiar encargo para otra IA</button><button data-go="perfil" data-arg="gemini">Poner mi clave</button></div></div>`}</div>
  <section class="st"><h2>Revísalo tú</h2><p class="dim">Son los cuatro criterios oficiales, cada uno de 0 a 5. Según Cambridge, un 3 o más indica, en general, al menos un nivel C1 en ese criterio.</p>${CRIT.map(([k,t,q],i)=>`<div class="fb"><b>${t} <span class="dim" lang="en">(${k})</span></b><span>${q}</span><div class="seg" data-c="${i}">${[1,2,3,4,5].map(v=>`<button class="s" data-v="${v}" aria-pressed="${r.self?.[i]===v}" aria-label="${v} de 5">${v}</button>`).join('')}</div></div>`).join('')}</section>
  ${T.model?`<details class="box"><summary>Ver un texto modelo comentado</summary>${noted(T.model,T.notes)}<p class="dim">Escrito para esta app. Es un buen texto, no el único posible.</p></details>`:''}${mejor(T.type)}
  ${ant()}<details class="box"><summary>Tu texto y la tarea</summary>${task}<div class="txt" lang="en">${esc(r.t).split(/\n+/).map(p=>`<p>${p}</p>`).join('')}</div></details>
  <div class="row"><button data-a="edit">Seguir editando</button><button data-a="nuevo">${ico(I.again)}Empezar de cero</button>${more()}</div>`};
 const fb=f=>{const s=KEYS.map(k=>num(f.scores?.[k])),t=s.reduce((a,b)=>a+(b||0),0);return`<section class="st"><div class="row" style="justify-content:space-between"><h2>Corrección</h2><b>${co(t)} de 20</b></div><p class="dim">Nota orientativa de una IA, que puede equivocarse. No es una nota oficial.</p><div class="crit">${CRIT.map(([,t2],i)=>`<div><b>${co(s[i])}</b>${t2}</div>`).join('')}</div>
  ${CRIT.map(([,t2],i)=>f.why?.[KEYS[i]]?`<p style="margin:0"><b>${t2}.</b> ${esc(f.why[KEYS[i]])}</p>`:'').join('')}
  ${arr(f.good).length?`<h3>Lo que ya haces bien</h3>${li(f.good)}`:''}${arr(f.next).length?`<h3>Lo que más nota te daría</h3>${li(f.next)}`:''}${errs(f.errors)?`<h3>Fallos principales</h3>${errs(f.errors)}`:''}
  ${f.improved?`<details class="box"><summary>Tu texto, mejorado</summary><div class="txt" lang="en">${esc(f.improved).split(/\n+/).map(p=>`<p>${p}</p>`).join('')}</div></details>`:''}</section>`};
 const hoy=()=>{if(DB.s.today?.st.some(x=>x[0]==='parte'&&x[1]===T.part))step('parte')};
 m.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.parentNode.dataset.c!==undefined){r.self=r.self||[];r.self[+b.parentNode.dataset.c]=+b.dataset.v;save();$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  switch(b.dataset.a){
  case'hoy':r.ch=(r.ch||0)+1;save();hoy();toast('Guardado. Mañana sigues donde lo dejas.');location.hash='#/hoy';break;
  case'fin':if(wc(r.t)<30)return toast('Escribe un poco más antes de terminar');r.done=Date.now();save();hoy();if(!r.log){r.log=1;save();DB.addAtt({part:T.part,set:id})}draw();scrollTo(0,0);break;
  case'edit':r.done=0;delete r.fb;save();draw();scrollTo(0,0);break;
  case'nuevo':r={t:'',old:wc(r.t)>=30?r.t:r.old};save();draw();scrollTo(0,0);break;
  case'copia':try{await navigator.clipboard.writeText(writingPrompt({...T,type:TYPES[T.type]},r.t)+'\n\nGive: a score 0-5 for each criterion with a short reason, the main errors with corrections, the three improvements that matter most, and an improved version of 220-260 words.');toast('Copiado. Pégalo en tu IA.')}catch{toast('No he podido copiar. Prueba otra vez.')}break;
  case'ai':{if(busy)return;busy=new AbortController();$('#ai',m).innerHTML=`<div class="say">${brolly('denkt','pencil')}<div><b>Leyendo tu texto…</b><span>Suele tardar menos de un minuto.</span></div></div>`;
   try{const f=await AI.ask(writingPrompt({...T,type:TYPES[T.type]},r.t)+writingJson,{json:1,signal:busy.signal,ms:90000});if(!f.scores)throw{code:'busy'};r.fb=f;save();const got=KEYS.reduce((a,k)=>a+(num(f.scores[k])||0),0);DB.s.texts=[...DB.s.texts,{ts:Date.now(),id,got}].slice(-60);DB.addAtt({part:T.part,set:id,got,max:20});if(m.isConnected){draw();scrollTo(0,0)}}
   catch(x){if(x.code!=='cancel'&&m.isConnected){draw();toast(msg(x),5000)}}busy=null}}});
 draw();return()=>busy?.abort()}
