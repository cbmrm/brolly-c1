// Sonido: audios grabados, voz del dispositivo y micrófono. Nada de lo que grabas se guarda.
import {wait} from './ui.js';
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
export const IOS=ios;
export function wav(pcm,r=16000){const b=new Uint8Array(44+pcm.length*2),d=new DataView(b.buffer),t=(o,s)=>{for(let i=0;i<s.length;i++)b[o+i]=s.charCodeAt(i)};
 t(0,'RIFF');d.setUint32(4,36+pcm.length*2,true);t(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,r,true);d.setUint32(28,r*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);t(36,'data');d.setUint32(40,pcm.length*2,true);for(let i=0;i<pcm.length;i++)d.setInt16(44+i*2,pcm[i],true);return b}
export const b64=b=>{let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode.apply(null,b.subarray(i,i+32768));return btoa(s)};
const canal=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch{}};
export const Snd={el:null,free:false,tok:0,urls:new Map(),end:null,mic:0,
 // En iPhone el primer sonido tiene que salir de un toque; después el mismo elemento puede sonar solo
 unlock(){if(!this.el){this.el=new Audio();this.el.setAttribute('playsinline','');this.el.preload='auto'}if(this.free)return;this.free=true;try{this.el.src=URL.createObjectURL(new Blob([wav(new Int16Array(240))],{type:'audio/wav'}));this.el.play()?.catch(()=>{this.free=false})}catch{this.free=false}},
 async url(f){if(this.urls.has(f))return this.urls.get(f);const r=await fetch('audio/'+f+'.mp3');if(!r.ok)throw{code:'audio'};const u=URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:'audio/mpeg'}));this.urls.set(f,u);if(this.urls.size>14){const[k,v]=this.urls.entries().next().value;this.urls.delete(k);URL.revokeObjectURL(v)}return u},
 ready(f){this.url(f).catch(()=>{})},
 stop(){this.tok++;try{speechSynthesis.cancel()}catch{}try{this.el?.pause()}catch{}const e=this.end;this.end=null;e?.(false)},
 get busy(){return !!this.end},
 pause(){this.el?.pause()},resume(){return this.el?.play()?.catch(()=>{})},
 // Devuelve true si ha sonado hasta el final y false si se ha parado
 async src(u,{rate=1,tick,at=0}={}){this.stop();const t=this.tok;canal('playback');if(ios&&Date.now()-this.mic<1500)await wait(250);if(t!==this.tok)return false;if(!this.el)this.unlock();const el=this.el;
  return new Promise((ok,no)=>{const fin=(v,e)=>{if(this.end!==me)return;this.end=null;el.onended=el.onerror=el.ontimeupdate=null;e?no(e):ok(v)};const me=v=>{el.onended=el.onerror=el.ontimeupdate=null;ok(v)};this.end=me;
   el.onended=()=>fin(true);el.onerror=()=>fin(false,{code:'audio'});el.ontimeupdate=()=>tick?.(el.currentTime,el.duration||0);el.src=u;if(at)el.currentTime=at;el.playbackRate=el.defaultPlaybackRate=rate;el.play().catch(e=>{if(e.name!=='AbortError')fin(false,{code:e.name==='NotAllowedError'?'toca':'audio'})})})},
 async file(f,o){const t=++this.tok;const u=await this.url(f);if(t!==this.tok)return false;return this.src(u,o)},
 voice(){const l=speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang)),w=v=>(/en[-_]GB/i.test(v.lang)?4:0)+(/premium|enhanced|natural|neural/i.test(v.name)?3:0)+(/daniel|serena|kate|google uk/i.test(v.name)?2:0)-(/eddy|flo|grand|reed|rocko|sandy|shelley|albert|bad news|bells|boing|bubbles|cellos|jester|organ|trinoids|whisper|zarvox/i.test(v.name)?9:0);return l.sort((a,b)=>w(b)-w(a))[0]},
 // Voz del dispositivo, para lo que no está grabado
 say(t,rate=.96){this.stop();const k=this.tok;return new Promise(async ok=>{if(!('speechSynthesis'in window)){ok(false);return}canal('playback');if(ios&&Date.now()-this.mic<1500)await wait(250);if(k!==this.tok){ok(false);return}
  const u=new SpeechSynthesisUtterance(t),v=this.voice();u.lang='en-GB';if(v){u.voice=v;u.lang=v.lang}u.rate=rate;const me=x=>{clearTimeout(w);if(this.end===me)this.end=null;ok(x)},w=setTimeout(()=>me(false),5000+t.length*140);this.end=me;this.u=u;u.onend=()=>me(true);u.onerror=()=>me(false);speechSynthesis.speak(u)})}};
/* Micrófono: graba en 16 kHz mono. onLevel(0..1) */
export const Rec={ctx:null,cur:null,
 get can(){return !!navigator.mediaDevices?.getUserMedia&&!!(window.AudioContext||window.webkitAudioContext)},
 wake(){try{this.ctx=this.ctx||new(window.AudioContext||window.webkitAudioContext)();this.ctx.resume?.()}catch{}},
 async start({onLevel,max=130,onMax}={}){this.cancel();Snd.stop();canal('play-and-record');this.wake();let st;
  try{st=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){throw{code:/NotAllowed|Security/.test(e?.name)?'mic_no':e?.name==='NotFoundError'?'mic_none':'mic'}}
  try{await Promise.race([this.ctx.resume(),wait(1200)])}catch{}
  // Safari a veces deja parado el canal tras reproducir algo: se abre otro
  if(this.ctx.state!=='running'){try{this.ctx.close()}catch{}this.ctx=new(window.AudioContext||window.webkitAudioContext)();try{await Promise.race([this.ctx.resume(),wait(1200)])}catch{}}
  const ctx=this.ctx,src=ctx.createMediaStreamSource(st),sp=ctx.createScriptProcessor(4096,1,1),buf=[];let n=0,loud=0;
  const c={ctx,buf,end:()=>{sp.onaudioprocess=null;try{sp.disconnect();src.disconnect()}catch{}st.getTracks().forEach(t=>t.stop());Snd.mic=Date.now();this.cur=null;canal('playback')},get n(){return n},get loud(){return loud}};this.cur=c;
  sp.onaudioprocess=e=>{const x=e.inputBuffer.getChannelData(0);buf.push(new Float32Array(x));n+=x.length;let s=0;for(let i=0;i<x.length;i++)s+=x[i]*x[i];const r=Math.sqrt(s/x.length);if(r>.01)loud+=x.length/ctx.sampleRate;onLevel?.(Math.min(1,r*9));if(n>max*ctx.sampleRate)onMax?.()};
  src.connect(sp);sp.connect(ctx.destination)},
 stop(){const c=this.cur;if(!c)return null;const r=c.ctx.sampleRate,n=c.n,loud=c.loud;c.end();const all=new Float32Array(n);let p=0;for(const x of c.buf){all.set(x,p);p+=x.length}
  const f=r/16000,m=Math.floor(n/f),out=new Int16Array(m);let mx=.02;for(let i=0;i<n;i++)mx=Math.max(mx,Math.abs(all[i]));const g=Math.min(8,.9/mx);for(let i=0;i<m;i++){const a=i*f|0,e=Math.max(a+1,Math.min(n,(i+1)*f|0));let v=0;for(let j=a;j<e;j++)v+=all[j];out[i]=Math.max(-1,Math.min(1,v/(e-a)*g))*32767}
  return{pcm:out,sec:n/r,loud}},
 cancel(){this.cur?.end()}};
