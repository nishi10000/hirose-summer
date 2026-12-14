// Spoilers. Use the shipped UI and only read the fold positions as test coordinates.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const file=path.resolve('sadowara_natsuyasumi_standalone.html');
const points=[...fs.readFileSync(file,'utf8').matchAll(/^    \['([\w]+)',(\d+),(\d+),'/gm)];
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
 try{
 const p=await b.newPage({viewport:{width:1200,height:800},hasTouch:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 await p.goto(require('node:url').pathToFileURL(file).href);
 const tap=s=>p.locator(s).first().tap();
 const go=async id=>{await tap('#btn-map');await tap('#map-mode');await tap('[data-loc="'+id+'"]')};
 const book=async()=>{await tap('#btn-diary');await tap('#back-cover')};
 const close=()=>tap('#modal-close');
 await tap('#btn-start-game');
 assert.equal(points.length,24);
 const rect=await p.locator('#gameCanvas').boundingBox();
 const touch=(x,y)=>p.touchscreen.tap(rect.x+rect.width*x/192,rect.y+rect.height*y/108);
 await touch(150,58);
 for(let i=0;i<3;i++)await tap('.date-cal');
 for(const [,id,x,y] of points){
   if(id!=='station')await go(id==='bottle'?'coop':id);
   await touch(+x,+y);
   const text=await p.textContent('#toast');
   assert.ok(text.includes('紙ひこうき'),id+': '+text);
   if(id==='pipes')for(const key of ['c','j','Space'])await p.keyboard.press(key);
   if(id==='hisamine_slope')await p.keyboard.press('j');
   if(id==='beach_shore'){await p.keyboard.press('c');for(let i=0;i<5;i++)await touch(100,27)}
 }
 await go('station');
 for(let i=0;i<3;i++)await p.keyboard.press('j');
 await book();
 assert.equal(await p.locator('[data-fold]:enabled').count(),24);
 assert.ok(await p.isVisible('#last-ticket'));
 for(const i of [0,2,3,2,0])await tap('[data-note="'+i+'"]');
 assert.match(await p.innerText('#score'),/返事/);
 await close();await p.reload();await tap('#btn-start-game');
 await p.setViewportSize({width:390,height:844});await book();
 await tap('[data-fold="0"]');
 assert.match(await p.innerText('#paper-note'),/時刻表/);
 assert.equal(await p.locator('.secret-row').count(),7);
 await p.screenshot({path:'/tmp/book-hirose.png'});
 await close();
 for(const id of ['school','coop','danchi','postoffice'])await go(id);
 await tap('.action-spot');await tap('.dlg-btn');
 for(let i=0;i<2;i++){await tap('#btn-rest');await tap('.dlg-btn');await close()}
 await go('postoffice');await book();
 assert.equal(await p.locator('.secret-row').count(),9);
 assert.deepEqual(errors,[]);console.log('24 folds + 9 secrets OK');
 }finally{await b.close()}
})()
