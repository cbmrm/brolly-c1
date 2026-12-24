import {brolly,scene,hero,ico,I} from './art.js';
import {DB,PARTS,PAPERS,plus,byPart,streak,nextPart,day} from './core.js';
import {esc} from './ui.js';import {draft,guide,GUIDES} from './sets.js';
export const NAV=[['hoy','Hoy',I.home],['practicar','Practicar',I.book],['simulacro','Simulacro',I.clock],['repaso','Repaso',I.cards],['progreso','Progreso',I.bars]];
// La sesión del día: se decide una vez y no cambia hasta mañana
export function today(){
 const s=DB.s,d=day(),min=s.prof.min||20;if(s.today?.d===d&&s.today.min===min)return s.today;
 const corto=min<20,D=draft(),p=nextPart(s,D?.part),P=PARTS[p],due=DB.due().length,tope=corto?8:12;
 // Con 10 minutos, las partes largas ocupan la sesión entera
 const st=corto&&P.min>9?[['parte',p,10]]:[['repaso',tope,corto?2:5],['parte',p,corto?6:10]];
 // Tercer paso: si el repaso se acumula, más repaso; si no, una guía cada tres días o frases nuevas
 if(st.length>1){const G=guide(),u=Object.values(s.guides||{}).sort().pop();st.push(!corto&&G&&s.att.length&&(!u||u<=plus(d,-3))?['guia',G.id,5]:due>tope*2?['repaso',tope,corto?2:5]:['banco','',corto?2:5])}
 s.today={d,min,st,ok:s.today?.d===d?s.today.ok:[]};DB.save();return s.today}
export const label=([k,v],j=0)=>{const n=DB.due().length,c=+v||12;return k==='parte'?[`${PAPERS[PARTS[v].p].s}, parte ${PARTS[v].n}`,PARTS[v].p==='wri'?(draft()?.part===v?'Sigues con el texto que dejaste a medias':'Un trozo hoy, y otro día lo sigues'):PARTS[v].t]:k==='repaso'?[j?'Un poco más de repaso':'Repaso',j?'Hay bastante pendiente: hoy, sin frases nuevas':n?`${Math.min(n,c)} ${Math.min(n,c)===1?'tarjeta':'tarjetas'} de tus fallos`:'Hoy no toca ninguna']:k==='guia'?['Guía: '+GUIDES.find(g=>g.id===v)?.t.toLowerCase(),'Una explicación corta y cinco frases']:['Vocabulario y gramática','Diez frases rápidas']};
export function home(){
 const s=DB.s,t=today(),i=t.st.findIndex((_,j)=>!t.ok.includes(j)),n=streak(s.days),bp=byPart(),fin=i<0;
 const card=!s.diag?`<div class="next"><div><h1>Empezamos por ver tu nivel</h1></div><p>Una prueba corta, de unos 15 minutos. Con ella sabré qué partes te conviene practicar primero.</p><button class="p gross" data-go="prueba">¡Vamos!</button><button class="s" data-go="practicar">Prefiero practicar por mi cuenta</button></div>`
 :`<div class="next"><div><p class="dim">${n>1?n+' días seguidos':'Tu sesión de hoy'} · ${t.min} minutos</p><h1>${fin?'¡Sesión terminada!':t.ok.length?'Seguimos donde estabas':t.st.length>1?'Hoy, tres pasos':'Hoy, un solo paso'}</h1></div>
 <ol class="steps">${t.st.map((x,j)=>{const[a,b]=label(x,j),ok=t.ok.includes(j);return`<li class="${ok?'ja':j===i?'jetzt':''}"><i>${ok?ico(I.ok,3):j+1}</i><span><b>${a}</b><small>${esc(b)} · ${x[2]} min</small></span></li>`}).join('')}</ol>
 ${fin?`<button class="p gross" data-go="practicar">Quiero practicar más</button>`:`<button class="p gross" data-a="sesion">${t.ok.length?'Seguir':'¡Vamos!'}</button>`}</div>`;
 const pap=p=>{const l=Object.keys(PARTS).filter(k=>PARTS[k].p===p),h=l.filter(k=>bp[k].n).length;return[h,l.length]};
 // Un solo aviso a la vez: copia de seguridad o simulacro
 const nd=Object.keys(s.days).length,vistas=Object.values(bp).filter(x=>x.n).length,um=Math.max(0,...(s.mocks||[]).map(x=>x.ts)),av=nd>=7&&Date.now()-(s.bak||0)>21*864e5?['Guarda una copia','Llevas '+nd+' días de práctica y solo están en este navegador.','perfil','Ir a la copia','copia']:s.diag&&vistas>=14&&Date.now()-um>28*864e5?[um?'¿Otro simulacro?':'Ya puedes probar un simulacro','Has visto '+vistas+' de las 18 partes. El corto dura unos 45 minutos y se puede parar.','simulacro','Ver simulacros','']:null;
 return `<section class="hero"><div>${hero(fin&&s.diag?'jubel':'froh',s.diag?'tea':'book')}${card}</div></section>
${av?`<div class="w"><div class="box aviso"><b>${av[0]}</b><span>${av[1]}</span><button class="s" data-go="${av[2]}" data-arg="${av[4]}" style="justify-self:start">${av[3]}</button></div></div>`:''}<section class="band"><div class="w"><div class="row" style="justify-content:space-between"><h2>Las cuatro pruebas</h2></div></div><div class="pfad">${Object.entries(PAPERS).map(([k,P])=>{const[h,m]=pap(k);return`<button data-go="practicar" data-arg="${k}"><span class="pk">${scene(P.g)}</span><span><small>${h} de ${m} partes vistas</small>${P.s}</span></button>`}).join('')}<button class="jetzt" data-go="simulacro"><span class="pk">${scene('mock')}</span><span><small>Con cronómetro</small>Simulacro completo</span></button></div></section>
<div class="w st"><div><h2>Practicar a tu aire</h2><p>Está todo abierto. Elige lo que te apetezca.</p></div>
<div class="signs">${[['wordf','Word formation','banco','wf','Familias de palabras'],['phrasal','Phrasal verbs','banco','pv','En frases, con su significado'],['colloc','Collocations','banco','co','Palabras que van juntas'],['kwt','Key word transformations','banco','kw','La misma idea, otra estructura'],['grammar','Gramática de C1','banco','gr','Inversión, condicionales y más'],['diag','Guías cortas','guias','','Doce temas, explicados y con práctica'],['speaking','Speaking en voz alta','practicar','spe','Con examinador y compañero'],['short','Simulacro corto','simulacro','','Una muestra de cada tipo'],['review','Repasar fallos','repaso','','Vuelven hasta que salen']].map(([g,a,go,arg,b])=>`<button class="sign" data-go="${go}" data-arg="${arg}">${scene(g)}<span>${a}<small>${b}</small></span></button>`).join('')}</div>
<p class="dim">Tu progreso solo se guarda en este navegador. Haz una copia de vez en cuando desde tu perfil.</p></div>`}
