// A separate temporary profile with an August 20 save from before the secrets update.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
 try{
 const p=await b.newPage({viewport:{width:1100,height:760},hasTouch:true,reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('sadowara_natsuyasumi_standalone.html')).href);
 const tap=s=>p.locator(s).first().tap();
 await tap('#btn-start-game');
 await p.addInitScript(()=>{
   const key='hirose.august.v1',d=JSON.parse(localStorage.getItem(key));
   delete d.secrets;delete d.trail;delete d.postWait;
   d.timeMinutes=965;d.day=20;d.diary=[18,19].map(day=>({day,title:'test',place:'station',body:'test',route:['station'],memory:{title:'test',place:'station',text:'test'}}));
   localStorage.setItem(key,JSON.stringify(d));
 });
 await p.reload();await tap('#btn-start-game');
 const go=async id=>{await tap('#btn-map');await tap('#map-mode');await tap('[data-loc="'+id+'"]')};
 await go('kujirakan');await tap('.action-spot');await tap('.dlg-btn');
 await tap('#invitation');await tap('.branch');await tap('#stage-action');await tap('.dlg-btn');await tap('#stage-action');await tap('.continue-story');
 await go('beach_shore');
 const r=await p.locator('#gameCanvas').boundingBox();
 await p.touchscreen.tap(r.x+.57*r.width,r.y+.23*r.height);
 await tap('#btn-rest');await tap('.dlg-btn');await tap('.sparkler');await tap('#modal-close');
 await go('bamboo');
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('hirose.august.v1')).secrets?.cat,null,{timeout:35000});
 const keys=await p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('hirose.august.v1')).secrets).sort());
 assert.deepEqual(keys,['cat','duet','friends','lamp','shooting']);assert.deepEqual(errors,[]);console.log('5 time / story secrets OK');
 }finally{await b.close()}
})()
