// Datos guardados, corrección y repaso. Sin nada de pantalla, para poder probarlo aparte.
export const K='brolly-c1-'; // Todo lo que se guarda en este navegador empieza así
export const PARTS={
 r1:{p:'rue',n:1,t:'Multiple-choice cloze',es:'Elegir la palabra que encaja en cada hueco',q:8,m:1,min:9,k:'Vocabulario'},
 r2:{p:'rue',n:2,t:'Open cloze',es:'Escribir una sola palabra en cada hueco',q:8,m:1,min:9,k:'Gramática'},
 r3:{p:'rue',n:3,t:'Word formation',es:'Transformar la palabra dada para que encaje',q:8,m:1,min:9,k:'Familias de palabras'},
 r4:{p:'rue',n:4,t:'Key word transformations',es:'Decir lo mismo con una palabra obligatoria',q:6,m:2,min:12,k:'Gramática y vocabulario'},
 r5:{p:'rue',n:5,t:'Multiple choice',es:'Texto largo con preguntas de cuatro opciones',q:6,m:2,min:14,k:'Comprensión detallada'},
 r6:{p:'rue',n:6,t:'Cross-text multiple matching',es:'Comparar las opiniones de cuatro textos',q:4,m:2,min:12,k:'Comparar opiniones'},
 r7:{p:'rue',n:7,t:'Gapped text',es:'Devolver seis párrafos a su sitio',q:6,m:2,min:14,k:'Estructura del texto'},
 r8:{p:'rue',n:8,t:'Multiple matching',es:'Buscar información concreta en varios textos',q:10,m:1,min:11,k:'Búsqueda de información'},
 l1:{p:'lis',n:1,t:'Multiple choice',es:'Tres conversaciones cortas, dos preguntas cada una',q:6,m:1,min:8,k:'Idea general y actitud'},
 l2:{p:'lis',n:2,t:'Sentence completion',es:'Una charla: completar frases con lo que oyes',q:8,m:1,min:9,k:'Datos concretos'},
 l3:{p:'lis',n:3,t:'Multiple choice',es:'Una entrevista con preguntas de cuatro opciones',q:6,m:1,min:11,k:'Opinión y actitud'},
 l4:{p:'lis',n:4,t:'Multiple matching',es:'Cinco personas y dos tareas a la vez',q:10,m:1,min:9,k:'Idea principal'},
 w1:{p:'wri',n:1,t:'Essay',es:'Texto obligatorio, de 220 a 260 palabras',m:20,min:45,k:'Argumentar'},
 w2:{p:'wri',n:2,t:'Letter, email, proposal, report o review',es:'Eliges uno de tres, de 220 a 260 palabras',m:20,min:45,k:'Adaptarse al lector'},
 s1:{p:'spe',n:1,t:'Interview',es:'Preguntas breves sobre ti (2 minutos)',min:4,k:'Hablar de ti'},
 s2:{p:'spe',n:2,t:'Long turn',es:'Comparar dos fotos durante un minuto',min:5,k:'Comparar y especular'},
 s3:{p:'spe',n:3,t:'Collaborative task',es:'Debatir ideas con tu compañero y decidir',min:6,k:'Interactuar'},
 s4:{p:'spe',n:4,t:'Discussion',es:'Opinar sobre temas ligados a la parte 3',min:7,k:'Defender opiniones'}};
export const PAPERS={rue:{t:'Reading and Use of English',s:'Reading & Use of English',es:'8 partes, 56 preguntas, 90 minutos',g:'reading'},wri:{t:'Writing',s:'Writing',es:'2 textos, 90 minutos',g:'writing'},lis:{t:'Listening',s:'Listening',es:'4 partes, 30 preguntas, unos 40 minutos',g:'listening'},spe:{t:'Speaking',s:'Speaking',es:'4 partes, 15 minutos por pareja',g:'speaking'}};
export const code=p=>({rue:'R',lis:'L',wri:'W',spe:'S'})[PARTS[p].p]+PARTS[p].n;

/* ---- Corrección ---- */
export const norm=s=>String(s??'').toLowerCase().replace(/[‘’`´]/g,"'").replace(/[“”"]/g,'').replace(/[.,;:!?]+$/g,'').replace(/\s+/g,' ').trim();
// Contracciones: se comparan todas las lecturas posibles
export function expand(s){
 let l=[norm(s).replace(/\bcan't\b/g,'can not').replace(/\bcannot\b/g,'can not').replace(/\bwon't\b/g,'will not').replace(/\bshan't\b/g,'shall not').replace(/n't\b/g,' not').replace(/'ve\b/g,' have').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/\bi'm\b/g,'i am')];
 const cada=(re,alt)=>{l=l.flatMap(x=>re.test(x)?alt.map(a=>x.replace(re,a)):[x])};
 for(let i=0;i<3;i++){cada(/'d\b/,[' had',' would']);cada(/\b(it|he|she|that|there|who|what)'s\b/,['$1 is','$1 has'])}
 return l}
// Una contracción cuenta como dos palabras, igual que en el examen
export const words=s=>expand(s)[0].split(' ').filter(Boolean).reduce((n,w)=>n+(/'d$|'s$/.test(w)&&/^(it|he|she|that|there|who|i|you|we|they)'/.test(w)?2:1),0);
export function gradeKwt(it,val){
 const v=norm(val);if(!v)return{got:0,why:'vacía'};
 const n=words(v),key=it.key.toLowerCase(),all=expand(v);
 const [h1,h2]=it.a.map(l=>l.map(x=>expand(x)[0]));
 const full=all.some(x=>h1.some(a=>h2.some(b=>x===a+' '+b)));
 if(!v.replace(/n't\b/g,' not').split(/[\s']+/).includes(key))return{got:0,why:'Falta la palabra '+it.key+', que no se puede cambiar.'};
 if(n<3||n>6)return{got:0,why:`Has usado ${n} palabras y deben ser de 3 a 6. Una contracción cuenta como dos.`};
 if(full)return{got:2};
 const a=all.some(x=>h1.some(y=>x===y||x.startsWith(y+' '))),b=all.some(x=>h2.some(y=>x===y||x.endsWith(' '+y)));
 return a||b?{got:1,why:'Una de las dos mitades está bien.'}:{got:0}}
export const LET='ABCDEFGH';
export function gradeItem(set,i,val){
 const it=set.items[i],max=PARTS[set.part]?.m||it.m||1,ty=it.key?'kwt':it.o?'mc':Array.isArray(it.a)?'text':'let';
 if(ty==='kwt'){const g=gradeKwt(it,val);return{ok:g.got===2,got:g.got,max:2,why:g.why}}
 const ok=ty==='mc'?val===it.a:ty==='text'?it.a.some(a=>norm(a)===norm(val).replace(/^(the|a|an) /,m=>it.a.some(z=>norm(z).startsWith(m))?m:set.part==='l2'?'':m)):val===it.a;
 return{ok,got:ok?max:0,max}}
export function grade(set,ans={}){const items=set.items.map((_,i)=>gradeItem(set,i,ans[i]));return{items,got:items.reduce((s,x)=>s+x.got,0),max:items.reduce((s,x)=>s+x.max,0)}}
export const key=it=>it.key?it.show:it.o?it.o[it.a]:Array.isArray(it.a)?it.a[0]:it.a;
// Frase suelta con el hueco, para el repaso
export function snippet(set,i){
 const it=set.items[i];if(!set.text||set.part>'r3')return null;
 const p=set.text.split('\n\n').find(x=>x.includes(`{${i}}`)),fr=p.match(/[^.!?]+[.!?]+['’]?\s*/g)||[p];
 return(fr.find(x=>x.includes(`{${i}}`))||p).trim().replace(/\{(\d+)\}/g,(m,n)=>+n===i?'{}':key(set.items[n]))}

/* ---- Fechas y repaso espaciado ---- */
export const day=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
export const plus=(d,n)=>{const[a,b,c]=d.split('-').map(Number);return day(new Date(a,b-1,c+n,12).getTime())};
export const GAPS=[1,4,12,30];
export function schedule(card,ok,today=day()){const b=ok?(card?.b??-1)+1:0;return b>=GAPS.length?null:{b,due:plus(today,GAPS[b]),n:(card?.n||0)+1,f:(card?.f||0)+(ok?0:1)}}

/* ---- Almacén ---- */
const VACIO=()=>({v:1,prof:{min:20,date:'',name:''},att:[],rev:{},days:{},diag:null,seen:{},texts:[],talks:[],today:null,hist:[],guides:{},learned:0,bak:0});
const LS=()=>globalThis.localStorage;
export const DB={s:VACIO(),err:false,
 load(){try{const t=LS().getItem(K+'state');if(t){const j=JSON.parse(t);this.s={...VACIO(),...j,prof:{...VACIO().prof,...j.prof}}}}catch(e){try{const t=LS().getItem(K+'state');if(t)LS().setItem(K+'state-broken',t)}catch{}this.err=true}},
 save(){try{LS().setItem(K+'state',JSON.stringify(this.s));this.err=false;return true}catch{this.err=true;return false}},
 get(k){try{return LS().getItem(K+k)||''}catch{return''}},
 set(k,v){try{v?LS().setItem(K+k,v):LS().removeItem(K+k);return true}catch{return false}},
 // Lo que tarda cada actividad cuenta para el día
 time(ms){const d=day();this.s.days[d]=(this.s.days[d]||0)+Math.min(Math.max(0,ms),9e6);this.save()},
 addAtt(a){this.s.att.push({...a,ts:Date.now()});if(this.s.att.length>600)this.s.att.splice(0,this.s.att.length-600);this.save()},
 card(id,ok){const c=schedule(this.s.rev[id],ok);if(c)this.s.rev[id]=c;else{delete this.s.rev[id];this.s.learned=(this.s.learned||0)+1}this.save()},
 miss(id){if(!this.s.rev[id])this.s.rev[id]={b:0,due:plus(day(),1),n:0,f:1};else this.s.rev[id]={...this.s.rev[id],b:0,due:plus(day(),1),f:(this.s.rev[id].f||0)+1}},
 due(d=day()){return Object.entries(this.s.rev).filter(([,c])=>c.due<=d).sort((a,b)=>a[1].due<b[1].due?-1:1).map(x=>x[0])},
 // La clave de Gemini nunca sale en la copia
 dump(){return JSON.stringify({app:'brolly-c1',v:1,at:new Date().toISOString(),state:this.s})},
 restore(t){const j=JSON.parse(t);if(j?.app!=='brolly-c1'||!j.state||!Array.isArray(j.state.att))throw new Error('formato');const n=VACIO();this.s={...n,...j.state,prof:{...n.prof,...j.state.prof}};return this.save()}};
// Solo cuenta la primera vez de cada ejercicio: repetir uno conocido infla la nota. En Writing y Speaking, todas.
export const firsts=(att,p)=>{const v=new Set();return att.filter(a=>a.part===p&&a.max).filter(a=>/^[ws]/.test(p)||!v.has(a.set)&&v.add(a.set))};
// Resultado por parte: media de los últimos tres ejercicios nuevos, en porcentaje
export function byPart(s=DB.s){const r={};for(const p in PARTS){const l=firsts(s.att,p).slice(-3);r[p]={n:s.att.filter(a=>a.part===p).length,pc:l.length?Math.round(100*l.reduce((x,a)=>x+a.got,0)/l.reduce((x,a)=>x+a.max,0)):null}}return r}
export function streak(days,today=day()){let n=0,d=days[today]?today:plus(today,-1);while(days[d]){n++;d=plus(d,-1)}return n}
// Orden de trabajo: primero lo flojo y lo que aún no se ha tocado
export function priority(s=DB.s){const b=byPart(s),self=s.diag?.self||{};return Object.keys(PARTS).map(p=>{const P=PARTS[p];let v=b[p].pc??(P.p==='wri'?(self.wri??50):P.p==='spe'?(self.spe??50):s.diag?.sk?.[P.k]??s.diag?.pp?.[P.p]??55);v+=b[p].n*6;const last=s.att.filter(a=>a.part===p).pop();if(last&&Date.now()-last.ts<3*864e5)v+=25;return[p,v]}).sort((a,b)=>a[1]-b[1]).map(x=>x[0])}

// Evolución: los tres primeros ejercicios de un grupo de partes frente a los tres últimos, si hay al menos seis
export function trend(ps,s=DB.s){const l=ps.flatMap(p=>firsts(s.att,p)).sort((a,b)=>a.ts-b.ts);if(l.length<6)return null;const f=x=>Math.round(100*x.reduce((n,a)=>n+a.got,0)/x.reduce((n,a)=>n+a.max,0));return[f(l.slice(0,3)),f(l.slice(-3))]}

/* ---- Plan ---- */
// Cinco familias, cada una con los días que pueden pasar sin tocarla. Lo flojo vuelve antes, pero nada se queda fuera.
export const FAM={uoe:[['r1','r2','r3','r4'],3],rea:[['r5','r6','r7','r8'],6],lis:[['l1','l2','l3','l4'],5],spe:[['s1','s2','s3','s4'],5],wri:[['w1','w2'],8]};
const dias=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
// draft: parte (w1 o w2) con un texto a medias; se sigue en días alternos
export function nextPart(s=DB.s,draft='',hoy=day()){
 const b=byPart(s),self=s.diag?.self||{},est=p=>{const P=PARTS[p];return b[p].pc??(P.p==='wri'?self.wri:P.p==='spe'?self.spe:s.diag?.sk?.[P.k]??s.diag?.pp?.[P.p])??55};
 const ult=p=>[...s.att.filter(a=>a.part===p).map(a=>day(a.ts)),...(s.hist||[]).filter(h=>h[1]===p).map(h=>h[0])].sort().pop()||'';
 const F=Object.entries(FAM).map(([k,[ps,cada]])=>({k,ps,cada,v:ps.reduce((n,p)=>n+est(p),0)/ps.length,u:ps.map(ult).sort().pop()})),med=F.reduce((n,f)=>n+f.v,0)/F.length;
 for(const f of F){const cada=f.k==='wri'&&draft?2:f.cada*Math.max(.75,Math.min(1.3,1+(f.v-med)/100));f.e=f.u?dias(f.u,hoy)/cada:1.6+(100-f.v)/1000}
 const f=F.sort((a,b)=>b.e-a.e)[0];if(f.k==='wri'&&draft)return draft;
 // Dentro de la familia: lo que no se ha visto, luego lo menos hecho y más flojo
 return f.ps.map(p=>[p,(b[p].n?0:-100)+b[p].n*8+est(p)*.4+(ult(p)&&dias(ult(p),hoy)<3?40:0)]).sort((a,b)=>a[1]-b[1])[0][0]}
