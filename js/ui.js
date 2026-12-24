// Piezas pequeñas de pantalla que usan todas las secciones
import {ico,I} from './art.js';
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const wait=ms=>new Promise(r=>setTimeout(r,ms));
let tT=0;export function toast(t,ms=3200){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tT);tT=setTimeout(()=>e.hidden=true,ms)}
export const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
export const wc=t=>(String(t||'').match(/[A-Za-z0-9À-ÿ]+(?:['’.,-][A-Za-z0-9À-ÿ]+)*/g)||[]).length;
export const back=(to,t,arg='')=>`<button class="back" data-go="${to}" data-arg="${arg}">${ico(I.back)}<span>${t}</span></button>`;
// Ventana de confirmación propia: los avisos del navegador bloquean la página
export function ask(title,text,yes,no='Cancelar'){return new Promise(ok=>{const d=document.createElement('dialog');d.innerHTML=`<div class="st"><h2>${title}</h2><p>${text}</p><div class="row"><button class="p" value="1">${yes}</button><button value="">${no}</button></div></div>`;document.body.append(d);d.onclick=e=>{const b=e.target.closest('button');if(b){d.close(b.value)}};d.onclose=()=>{ok(d.returnValue==='1');d.remove()};d.showModal()})}
export const say=(t)=>`<button class="s" data-a="say" data-t="${esc(t)}">${ico(I.sound)}Escuchar</button>`;
