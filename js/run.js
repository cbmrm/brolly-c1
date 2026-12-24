// Partida guardada de cada ejercicio, para no perder nada si se cierra la página
import {DB} from './core.js';
export const Run={get(id){try{return JSON.parse(DB.get('run-'+id)||'null')}catch{return null}},set(id,v){return DB.set('run-'+id,v?JSON.stringify(v):'')}};
export const step=k=>{const t=DB.s.today;if(!t)return false;const i=t.st.findIndex((x,j)=>x[0]===k&&!t.ok.includes(j));if(i<0)return false;t.ok.push(i);if(k==='parte')DB.s.hist=[...(DB.s.hist||[]),[t.d,t.st[i][1]]].slice(-80);DB.save();return true};
// Botón para seguir con la sesión del día, si queda algo
export const more=()=>{const t=DB.s.today;return DB.s.diag&&t&&t.ok.length&&t.ok.length<t.st.length?'<button class="p" data-a="sesion">Seguir con la sesión de hoy</button>':t&&t.ok.length===t.st.length?'<button class="p" data-go="hoy">Sesión terminada: volver a Hoy</button>':'<button class="p" data-go="hoy">Volver a Hoy</button>'};
