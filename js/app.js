// Arranque y navegación. Cada pantalla recibe el <main> vacío y puede devolver una función de limpieza.
import {ico,I} from './art.js';import {DB} from './core.js';import {$,$$,toast} from './ui.js';import {NAV,home,today} from './home.js';
import {practicar,ejercicio,banco,repaso,prueba,guias,guia} from './views.js';import {PARTS} from './core.js';import {Run,step} from './run.js';import {simulacro,examen,resultado} from './exam.js';import {escribir} from './write.js';import {hablar} from './talk.js';import {progreso,perfil} from './profile.js';import {route} from './sets.js';import {Snd} from './audio.js';
DB.load();const th=DB.get('theme');if(th)document.documentElement.dataset.theme=th;
$('#nav').innerHTML=NAV.map(([k,t,i])=>`<button data-go="${k}">${ico(i)}<span>${t}</span></button>`).join('');$('#prof').innerHTML=ico(I.user);
const V={hoy:m=>{m.innerHTML=home()},practicar,ejercicio,banco,repaso,prueba,guias,guia,simulacro,examen,resultado,escribir,hablar,progreso,perfil},FOCO=['ejercicio','banco','guia','prueba','escribir'],
 TAB={ejercicio:'practicar',banco:'practicar',guias:'practicar',guia:'practicar',escribir:'practicar',hablar:'practicar',prueba:'hoy',examen:'simulacro',resultado:'simulacro'},WORK=[...FOCO,'repaso','examen','hablar','resultado'];
let clean=null,cur='',pos={};
const go=(v,a='')=>{const h='#/'+v+(a?'/'+a:'');if(location.hash===h)render();else location.hash=h};
function render(){const[,v='hoy',...r]=location.hash.split('/'),a=decodeURIComponent(r.join('/')),f=V[v]?v:'hoy',id=f+'/'+a;pos[cur]=scrollY;try{clean?.()}catch{}clean=null;Snd.stop();$('#toast').hidden=true;
 const old=$('#m'),m=old.cloneNode(false);old.replaceWith(m);document.body.classList.toggle('foco',FOCO.includes(f)&&a!=='resultado');
 try{clean=V[f](m,a)||null}catch(e){console.error(e);m.innerHTML='<div class="w st"><h1>Algo ha fallado</h1><p>Tu progreso sigue guardado.</p><button class="p" data-go="hoy">Volver a Hoy</button></div>'}
 $$('#nav button').forEach(b=>b.dataset.go===(TAB[f]||f)?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 $('#prof').toggleAttribute('aria-current',false);if(f==='perfil')$('#prof').setAttribute('aria-current','page');
 const same=cur===id;cur=id;view=f;if(!same)scrollTo(0,['hoy','practicar','progreso'].includes(f)?pos[id]||0:0);if(DB.err)toast('Este navegador no deja guardar tu progreso. ¿Estás en modo privado?',6000)}
let view='hoy';
// La sesión del día: abre el siguiente paso pendiente
function sesion(){const t=today(),i=t.st.findIndex((_,j)=>!t.ok.includes(j));if(i<0)return go('hoy');const[k,p]=t.st[i];
 if(k==='repaso'){if(DB.due().length)return go('repaso');step('repaso');return sesion()}
 if(k==='guia')return go('guia',p);if(k!=='parte')return go('banco');
 // Si toca repetir algo ya corregido, se abre en blanco. Los textos no se borran: queda la versión anterior.
 const[v,a]=route(p),r=v==='hablar'?null:Run.get(a);if(r?.done){Run.set(a,PARTS[p].p==='wri'?{t:'',old:r.t}:null);setTimeout(()=>toast('Ya hiciste este ejercicio hace un tiempo. Vamos a repetirlo.',5000),300)}
 go(v,a)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)return go(b.dataset.go,b.dataset.arg||'');if(e.target.closest('[data-a=sesion]'))sesion()});
addEventListener('hashchange',render);
// Tiempo de práctica: cuenta solo con la app a la vista y si ha habido movimiento en los últimos tres minutos
let last=Date.now(),t0=Date.now();['pointerdown','keydown','scroll'].forEach(x=>addEventListener(x,()=>last=Date.now(),{passive:true,capture:true}));
setInterval(()=>{const n=Date.now(),d=n-t0;t0=n;if(!document.hidden&&WORK.includes(view)&&d<3e4&&(n-last<18e4||Snd.busy))DB.time(d)},15000);
render();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.().catch?.(()=>{});
