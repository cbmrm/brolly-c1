// Abre todas las pantallas y todos los ejercicios: ninguna puede fallar ni salirse del ancho del iPhone
const {chromium,devices}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({...devices['iPhone 14'],serviceWorkers:'block'})).newPage(),e=[];let at='';p.on('pageerror',x=>e.push(at+' '+x.message));p.on('console',m=>m.type()==='error'&&e.push(at+' '+m.text().slice(0,200)));
await p.goto(process.env.URL||'http://localhost:8123/');await p.waitForSelector('.next');
const rs=await p.evaluate(async()=>{const S=await import('./js/sets.js'),{PARTS}=await import('./js/core.js'),{DB}=await import('./js/core.js'),{KINDS}=await import('./content/bank.js');
 for(const m of['m1','m2'])for(const k of['rue','wri','lis','spe'])DB.s.seen[m+'-'+k]=1;
 const r=['hoy','practicar','simulacro','repaso','progreso','perfil','guias','prueba','practicar/rue','practicar/wri','practicar/lis','practicar/spe',...Object.keys(KINDS).map(k=>'banco/'+k),...S.GUIDES.map(g=>'guia/'+g.id)];
 for(const k of Object.keys(PARTS)){r.push('practicar/'+k);const w=PARTS[k].p;if(w==='spe')for(const t of S.talks())r.push('hablar/'+t.id+'/'+k);else for(const s of w==='wri'?S.tasksOf(k):S.setsOf(k))r.push((w==='wri'?'escribir/':'ejercicio/')+s.id)}return r});
for(const h of rs){at=h;await p.evaluate(h=>location.hash='#/'+h,h);await p.waitForTimeout(70);const t=await p.evaluate(()=>[document.querySelector('main').innerText,document.documentElement.scrollWidth-innerWidth]);if(/Algo ha fallado/.test(t[0])||t[0].length<20)e.push(h+' no se abre');if(/undefined|NaN|\[object/.test(t[0]))e.push(h+' texto raro');if(t[1]>0)e.push(h+' se sale '+t[1])}
assert.equal(e.length,0,e.join('\n'));console.log(rs.length+' pantallas. TODO BIEN');await b.close()})().catch(x=>{console.log('FALLO',x.message.slice(0,1500));process.exit(1)});
