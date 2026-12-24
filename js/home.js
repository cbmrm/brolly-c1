import {brolly,scene,hero,ico,I} from './art.js';
import {DB,PARTS,PAPERS,byPart,streak,priority,day,code} from './core.js';
import {esc} from './ui.js';
export const NAV=[['hoy','Hoy',I.home],['practicar','Practicar',I.book],['simulacro','Simulacro',I.clock],['repaso','Repaso',I.cards],['progreso','Progreso',I.bars]];
// La sesión del día: se decide una vez y no cambia hasta mañana
export function today(){
 const s=DB.s,d=day(),min=s.prof.min||20;if(s.today?.d===d&&s.today.min===min)return s.today;
 // Un texto no cabe en un día: se propone como mucho uno por semana y se escribe a trozos
 const w=s.att.some(a=>PARTS[a.part]?.p==='wri'&&Date.now()-a.ts<7*864e5)||s.att.length<4,pr=priority(s).filter(p=>PARTS[p].p==='wri'?min>=20&&!w:PARTS[p].min<=(min>=20?15:9));
 const st=[['repaso','Repasar tus fallos',min>=20?5:3],['parte',pr[0]||'r2',min>=20?10:5],['banco','Diez de vocabulario y gramática',min>=20?5:2]];
 s.today={d,min,st,ok:s.today?.d===d?s.today.ok:[]};DB.save();return s.today}
export const label=([k,v])=>k==='parte'?[`${PAPERS[PARTS[v].p].s}, parte ${PARTS[v].n}`,PARTS[v].p==='wri'?'Un trozo hoy, el resto mañana':PARTS[v].t]:k==='repaso'?['Repaso',DB.due().length?`${DB.due().length} tarjetas te esperan`:'Hoy no toca ninguna']:['Vocabulario y gramática','Diez frases rápidas'];
export function home(){
 const s=DB.s,t=today(),i=t.st.findIndex((_,j)=>!t.ok.includes(j)),n=streak(s.days),bp=byPart(),fin=i<0;
 const card=!s.diag?`<div class="next"><div><h1>Empezamos por ver tu nivel</h1></div><p>Una prueba corta, de unos 15 minutos. Con ella sabré qué partes te conviene practicar primero.</p><button class="p gross" data-go="prueba">¡Vamos!</button><button class="s" data-go="practicar">Prefiero practicar por mi cuenta</button></div>`
 :`<div class="next"><div><p class="dim">${n>1?n+' días seguidos':'Tu sesión de hoy'} · ${t.min} minutos</p><h1>${fin?'¡Sesión terminada!':t.ok.length?'Seguimos donde estabas':'Hoy, tres pasos'}</h1></div>
 <ol class="steps">${t.st.map((x,j)=>{const[a,b]=label(x),ok=t.ok.includes(j);return`<li class="${ok?'ja':j===i?'jetzt':''}"><i>${ok?ico(I.ok,3):j+1}</i><span><b>${a}</b><small>${esc(b)} · ${x[2]} min</small></span></li>`}).join('')}</ol>
 ${fin?`<button class="p gross" data-go="practicar">Quiero practicar más</button>`:`<button class="p gross" data-a="sesion">${t.ok.length?'Seguir':'¡Vamos!'}</button>`}</div>`;
 const pap=p=>{const l=Object.keys(PARTS).filter(k=>PARTS[k].p===p),h=l.filter(k=>bp[k].n).length;return[h,l.length]};
 return `<section class="hero"><div>${hero(fin&&s.diag?'jubel':'froh',s.diag?'tea':'book')}${card}</div></section>
<section class="band"><div class="w"><div class="row" style="justify-content:space-between"><h2>Las cuatro pruebas</h2></div></div><div class="pfad">${Object.entries(PAPERS).map(([k,P])=>{const[h,m]=pap(k);return`<button data-go="practicar" data-arg="${k}"><span class="pk">${scene(P.g)}</span><span><small>${h} de ${m} partes vistas</small>${P.s}</span></button>`}).join('')}<button class="jetzt" data-go="simulacro"><span class="pk">${scene('mock')}</span><span><small>Con cronómetro</small>Simulacro completo</span></button></div></section>
<div class="w st"><div><h2>Practicar a tu aire</h2><p>Está todo abierto. Elige lo que te apetezca.</p></div>
<div class="signs">${[['wordf','Word formation','banco','wf','Familias de palabras'],['phrasal','Phrasal verbs','banco','pv','En frases, con su significado'],['colloc','Collocations','banco','co','Palabras que van juntas'],['kwt','Key word transformations','banco','kw','La misma idea, otra estructura'],['grammar','Gramática de C1','banco','gr','Inversión, condicionales y más'],['speaking','Speaking en voz alta','practicar','spe','Con examinador y compañero'],['short','Simulacro corto','simulacro','','Una muestra de cada tipo'],['review','Repasar fallos','repaso','','Vuelven hasta que salen']].map(([g,a,go,arg,b])=>`<button class="sign" data-go="${go}" data-arg="${arg}">${scene(g)}<span>${a}<small>${b}</small></span></button>`).join('')}</div>
<p class="dim">Tu progreso solo se guarda en este navegador. Haz una copia de vez en cuando desde tu perfil.</p></div>`}
