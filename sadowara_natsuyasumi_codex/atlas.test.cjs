const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.setDefaultTimeout(3500);
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('sadowara_natsuyasumi_standalone.html')).href);
 const tap=s=>p.locator(s).first().tap();
 const shot=async name=>{await p.waitForTimeout(450);await p.screenshot({path:'/tmp/atlas-'+name+'.png'})};
 await tap('#btn-start-game');await tap('#btn-map');await shot('mobile');
 for(let n=0;n<5 && !await p.isVisible('[data-pin="school"]');n++)await tap('[data-pin~="school"]');
 await tap('[data-pin="school"]');await shot('school');
 await tap('.arrival button');assert.match(await p.innerText('#hud-loc'),/広瀬小学校/);
 await tap('#btn-map');await tap('#locate');await tap('#overview');
 const locations=await p.locator('.map-node').evaluateAll(all=>all.map(n=>n.dataset.loc));
 for(const id of locations){
   await tap('#overview');
   for(let j=0;j<5&&!await p.isVisible('[data-pin="'+id+'"]');j++)await tap('[data-pin~="'+id+'"]');
   await tap('[data-pin="'+id+'"]');
   const label=await p.innerText('.arrival strong');
   assert.ok((await p.locator('[data-loc="'+id+'"] strong').textContent()).includes(label),id);
 }
 console.log('23 pins OK');await tap('#overview');
 await p.setViewportSize({width:1280,height:820});await shot('pc');
 await p.setViewportSize({width:740,height:360});await shot('wide');
 await tap('#map-mode');await tap('[data-loc="station"]');assert.match(await p.innerText('#hud-loc'),/佐土原駅/);
 assert.deepEqual(errors,[]);console.log('Atlas OK')
 }finally{await b.close()}
})()
