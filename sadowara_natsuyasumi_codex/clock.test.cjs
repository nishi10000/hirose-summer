const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
 try{
 const p=await b.newPage({viewport:{width:375,height:812},hasTouch:true,reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7500);
 const url=require('node:url').pathToFileURL(require('node:path').resolve('sadowara_natsuyasumi_standalone.html')).href;
 const tap=s=>p.locator(s).first().tap();
 const time=()=>p.innerText('#hud-time');
 const go=async id=>{await tap('#btn-map');await tap('#map-mode');await tap('[data-loc="'+id+'"]')};
 await p.goto(url);await tap('#btn-start-game');
 const begin=Date.now();await p.waitForFunction(()=>document.querySelector('#hud-time').textContent==='08:02');
 const delta=Date.now()-begin;
 assert.ok(delta>1800 && delta<3500,'clock rate '+delta);
 await tap('#btn-map');await tap('#map-mode');const t=await time();await p.waitForTimeout(1450);assert.equal(await time(),t);await tap('#modal-close');
 // Seed only at page load, in the isolated test profile.
 const at=async(min,day=6)=>{
 await p.evaluate(([min,day])=>sessionStorage.setItem('clock',JSON.stringify({min,day})),[min,day]);
 await p.reload();await tap('#btn-start-game');
 };
 await p.addInitScript(()=>{
 const key='hirose.august.v1',d=JSON.parse(localStorage.getItem(key)),fixture=JSON.parse(sessionStorage.getItem('clock'));
 if(!fixture)return;
 d.day=fixture.day;d.timeMinutes=fixture.min;d.locationId='station';d.x=.48;d.y=.84;d.diary=[];d.eveningPrompted=false;
 localStorage.setItem(key,JSON.stringify(d));sessionStorage.removeItem('clock');
 });
 await at(1009);await go('danchi');assert.match(await p.innerText('#quick-spots'),/児童館の帰り道/);
 await at(1069);await go('danchi');await p.getByText('ケンタの置き手紙',{exact:true}).tap();
 await p.waitForSelector('#dialogue-box.show');assert.doesNotMatch(await p.innerText('#dlg-choices'),/勝負する/);
 await tap('.dlg-btn');
 await at(1109);await p.waitForFunction(()=>document.querySelector('#hud-period').textContent.includes('帰宅まで'));
 assert.match(await p.innerText('#toast'),/夕焼けチャイム/);
 await at(1140);await go('ooida');await p.getByText('大炊田の用水路で釣りをする',{exact:true}).tap();
 await p.waitForSelector('#minigame-overlay.show');await tap('.mg-controls button');
 await tap('.mg-controls button');await p.waitForFunction(()=>document.querySelector('.mg-status').textContent.includes('逃')||document.querySelector('.mg-status').textContent.includes('エサ'));
 await p.waitForSelector('.mg-controls button');assert.equal(await time(),'19:30');assert.ok(!await p.isVisible('.homecoming'));
 await tap('.mg-controls button');await p.waitForSelector('.homecoming');assert.equal(await time(),'07:15');
 await tap('#modal-close');await p.reload();await tap('#btn-start-game');assert.match(await p.innerText('#hud-date'),/8\/7/);
 await at(1169,31);await p.waitForSelector('.homecoming');assert.equal(await p.locator('.diary-entry').count(),1);
 assert.ok(await p.isVisible('.summer-summary'));assert.match(await p.innerText('#hud-date'),/8\/1\(/);
 assert.deepEqual(errors,[]);console.log('Clock OK',delta);
 }finally{await b.close()}
})()
