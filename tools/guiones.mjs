// Busca los audios que faltan y escribe sus guiones para tools/audio.py. También pone al día js/files.js.
// Uso: node tools/guiones.mjs <guiones.json>   → escribe los que faltan
//      node tools/guiones.mjs --lista          → actualiza js/files.js con lo que hay en audio/
import fs from 'node:fs';
import L1 from '../content/listening.js';import L2 from '../content/listening-2.js';import {TALK} from '../js/sets.js';
const A=new URL('../audio/',import.meta.url),hay=new Set(fs.readdirSync(A).filter(f=>f.endsWith('.mp3')).map(f=>f.slice(0,-4)));
if(process.argv[2]==='--lista'){fs.writeFileSync(new URL('../js/files.js',import.meta.url),'// Lista de audios para descargar\nexport const FILES='+JSON.stringify([...hay].sort())+';\n');console.log(hay.size+' audios en la lista');process.exit()}
if(!process.argv[2]){console.error('Falta el nombre del archivo de salida');process.exit(1)}
const uno=(file,t,v='k:bf_alice')=>({file,voz:{E:v},s:[['E',t]]}),X=[];
for(const s of [...L1,...L2])for(const a of s.audio)X.push({file:a.file,voz:a.voz,...(a.say?{say:1}:{}),s:a.s});
for(const s of Object.values(TALK)){const i='x-'+s.id;
 s.s1.forEach((t,n)=>X.push(uno(`${i}-s1-${n}`,t)));s.s4.forEach((t,n)=>X.push(uno(`${i}-s4-${n}`,t)));
 X.push(uno(i+'-s2',s.s2.ask),uno(i+'-s2b',s.s2.pask),uno(i+'-s3',s.s3.ask),uno(i+'-s3b',s.s3.dec),uno(i+'-mod',s.s2.model,'k:bf_emma'))}
const f=X.filter(x=>!hay.has(x.file)),mal=f.filter(x=>!x.voz||x.s.some(([w])=>!x.voz[w]));
if(mal.length){console.error('Sin voz asignada: '+mal.map(x=>x.file).join(', '));process.exit(1)}
fs.writeFileSync(process.argv[2],JSON.stringify(f));console.log(f.length?'Faltan: '+f.map(x=>x.file).join(', '):'No falta ningún audio');
