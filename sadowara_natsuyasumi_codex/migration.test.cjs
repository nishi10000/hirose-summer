const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
 p.setDefaultTimeout(4500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const tap=s=>p.locator(s).first().tap();
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('sadowara_natsuyasumi_standalone.html')).href);
 await tap('#btn-start-game');
 await p.addInitScript(()=>{
   const key='hirose.august.v1',d=JSON.parse(localStorage.getItem(key));
   Object.assign(d,{day:4,branch:0,locationId:'shop',visited:['station','shop','coop'],route:['station','shop'],secrets:{shop:3},money:330,
     diary:[{day:3,title:'旧日記',place:'shop',route:['station','shop'],body:'たかさき商店',memory:{title:'思い出',place:'shop',text:'以前の記録'}}]});
   localStorage.setItem(key,JSON.stringify(d));
 });
 await p.reload();await tap('#btn-start-game');
 assert.match(await p.innerText('#hud-loc'),/コープ/);
 await tap('#btn-map');await tap('#map-mode');assert.equal(await p.locator('.map-node').count(),23);
 assert.equal(await p.locator('[data-loc="shop"]').count(),0);
 await tap('#modal-close');
 await p.locator('.action-spot').filter({hasText:'ラムネ'}).tap();await tap('.dlg-btn');
 assert.match(await p.innerText('#hud-money'),/230円/);
 await tap('#btn-diary');assert.match(await p.innerText('#modal-body'),/以前の記録/);
 assert.doesNotMatch(await p.innerText('#modal-body'),/商店/);
 await tap('#back-cover');await tap('[data-fold="7"]');
 assert.match(await p.innerText('#paper-note'),/コープ/);
 await tap('#modal-close');await tap('#invitation');await tap('.branch');
 assert.match(await p.innerText('#hud-loc'),/久峰/);
 assert.deepEqual(errors,[]);console.log('Migration OK');
 }finally{await b.close()}
})()
