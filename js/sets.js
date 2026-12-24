// Índice de todo el contenido y qué está disponible para practicar
import RP from '../content/reading-practice.js';import RM from '../content/reading-mock.js';import LI from '../content/listening.js';import WR from '../content/writing.js';import SP from '../content/speaking.js';
import RP2 from '../content/reading-2.js';import RM2 from '../content/reading-mock-2.js';import LI2 from '../content/listening-2.js';import WR2,{MORE} from '../content/writing-2.js';import SP2,{EJ} from '../content/speaking-2.js';
import BANK from '../content/bank.js';
import {DB,PARTS,snippet} from './core.js';
export const SETS=Object.fromEntries([...RP,...RP2,...RM,...RM2,...LI,...LI2].filter(s=>PARTS[s.part]).map(s=>[s.id,s]));
export const TASKS=Object.fromEntries([...WR,...WR2].map(t=>[t.id,{...t,...MORE[t.id]}])),TALK=Object.fromEntries([...SP,...SP2].map(t=>[t.id,{...t,ej:EJ[t.id]}])),B=Object.fromEntries(BANK.map(b=>[b.id,b]));
export {BANK};
// Los ejercicios de un simulacro (m1, m2…) no se enseñan hasta que se ha hecho esa prueba
export const open=(id,p)=>{const k=id.match(/^m\d/)?.[0];return!k||!!DB.s.seen?.[k+'-'+PARTS[p].p]};
export const locked=p=>[SETS,TASKS].some(O=>Object.values(O).some(s=>s.part===p&&!open(s.id,p)));
export const setsOf=p=>Object.values(SETS).filter(s=>s.part===p&&!s.id.startsWith('d')&&open(s.id,p));
export const tasksOf=p=>Object.values(TASKS).filter(s=>s.part===p&&open(s.id,p));
export const talks=()=>Object.values(TALK).filter(s=>open(s.id,'s1'));
const last=id=>DB.s.att.filter(a=>a.set===id).pop()?.ts||0;
export const pick=p=>[...(PARTS[p].p==='wri'?tasksOf(p):setsOf(p))].sort((a,b)=>last(a.id)-last(b.id))[0];
export const lastAtt=id=>DB.s.att.filter(a=>a.set===id&&a.max).pop();
export const route=p=>PARTS[p].p==='wri'?['escribir',pick(p).id]:PARTS[p].p==='spe'?['hablar',talks().sort((a,b)=>last(a.id+p)-last(b.id+p))[0].id+'/'+p]:['ejercicio',pick(p).id];
// Convierte el código de una tarjeta de repaso en una pregunta
export function cardOf(id){if(id.startsWith('b:'))return B[id]?{...B[id],from:'Vocabulario y gramática'}:null;
 const[s,i]=id.split(':'),set=SETS[s],it=set?.items[+i];if(!it)return null;const P=PARTS[set.part];return{...it,id,q:it.key?'':snippet(set,+i)?.replace('{}','___'),from:`Use of English, parte ${P.n}`}}
