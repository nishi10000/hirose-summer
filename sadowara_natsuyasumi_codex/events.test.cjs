const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(3500);
 const errors=[];p.on('pageerror',e=>{errors.push(e);console.error(e.message)});
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('sadowara_natsuyasumi_standalone.html')).href);
 const tap=s=>p.locator(s).first().tap();
 await tap('#btn-start-game');
 for(let i=1;i<=31;i++){
 if(i===4)await p.setViewportSize({width:1100,height:760});
 await tap('#invitation');
 if(i===1) await p.screenshot({path:'../preview/event.png'});
 assert.equal(await p.locator('.branch').count(),2);
 await p.locator('.branch').nth((i-1)%2).tap();
 if(i===1){await p.reload();await tap('#btn-start-game');}
 await tap('#stage-action');
 if([12,16,20,30].includes(i)){await tap('.dlg-btn');await tap('#stage-action')}
 if([2,5,10,18,21,23,28].includes(i)){
 if(i===2) await p.screenshot({path:'../preview/search.png'});
 for(let j=0;j<6 && await p.isVisible('.seek');j++)await tap('.seek button:enabled');
 }
 if(i===20)assert.ok(await p.isVisible('.sparkler'));
 await tap('.continue-story');assert.ok(!await p.isVisible('#stage-action'));
 if(i===1){await p.reload();await tap('#btn-start-game');await tap('#invitation');await tap('.continue-story')}
 await tap('#btn-rest');await tap('.dlg-btn');
 assert.equal(await p.locator('.story-note').count(),i);
 if(i===31)assert.match(await p.innerText('.summer-summary'),/31 \/ 31/);
 await tap('#modal-close');
 if(i%5===0)console.log(i);
 }
 assert.match(await p.innerText('#invitation'),/今日の手紙/);assert.deepEqual(errors,[]);console.log('August OK');
 }finally{await b.close()}
})()
