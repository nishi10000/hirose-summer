const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
 try{
 const p=await b.newPage({viewport:{width:375,height:812},hasTouch:true,reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7500);
 const url=require('node:url').pathToFileURL(require('node:path').resolve('sadowara_natsuyasumi_standalone.html')).href;
 const tap=s=>p.locator(s).first().tap();
 const time=()=>p.innerText('#hud-time');

 await p.goto(url);await tap('#btn-start-game');
 p.on('pageerror',e=>console.error(e.message));
 const data=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('hirose.august.v1')));
 const tools=()=>tap('#summer-tools');
 await p.waitForTimeout(250);
 await p.touchscreen.tap(301,512);
 assert.equal(await p.innerText('#dlg-speaker'),'ケンタ');
 await p.locator('.dlg-btn').last().tap();
 await tap('#shutter');assert.equal((await data()).summer.film.length,1);
 const before=await time();await tools();await tap('#bike');
 await tools();await tap('#fort');assert.ok([6,7,8].includes(Number((await time()).slice(-2))-Number(before.slice(-2))));
 await tap('#invite-friends');await tap('.dlg-btn');
 await tools();await tap('#room');await tap('[data-task="1"]');
 assert.ok(await p.isDisabled('[data-task="1"]'));
 await tap('#modal-close');await p.reload();await tap('#btn-start-game');
 assert.equal(await p.innerText('#shutter span'),'26');
 assert.equal((await data()).summer.tasks.length,1);
 await p.addInitScript(()=>{
 const key='hirose.august.v1',d=JSON.parse(localStorage.getItem(key)),day=+sessionStorage.getItem('day');
 if(!day)return;
 Object.assign(d,{day,timeMinutes:440,locationId:'station',collection:['postcard_summer']});
 localStorage.setItem(key,JSON.stringify(d));sessionStorage.removeItem('day');
 });
 async function at(day){await p.evaluate(day=>sessionStorage.setItem('day',day),day);await p.reload();await tap('#btn-start-game')}
 await at(26);await tools();await tap('#shelter');assert.match(await p.innerText('#hud-period'),/虹/);
 await tools();await tap('#fort');await tap('[data-item="postcard_summer"]');assert.equal(await p.locator('.shelf button').count(),1);
 await at(31);
 await p.evaluate(()=>{for(let i=0;i<27;i++)document.getElementById('shutter').click()});
 assert.equal((await data()).summer.film.length,27);
 await tap('#btn-rest');await tap('.dlg-btn');await tap('#end-roll');await tap('#next-shot');
 assert.match(await p.locator('.screen img').getAttribute('src'),/^data:image\/jpeg/);
 await tap('#modal-close');await p.reload();await tap('#btn-start-game');await tools();await tap('#replay');
 const d=await data();assert.equal(d.day,1);assert.equal(d.summer.album.length,27);assert.equal(d.summer.film.length,0);
 assert.deepEqual(errors,[]);console.log('PASS summer',d.summer.ending);
 }finally{await b.close()}
})();
