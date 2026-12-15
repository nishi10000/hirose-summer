const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
 p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>{errors.push(e);console.error(e.message)});
 const src=require('fs').readFileSync('sadowara_natsuyasumi_standalone.html','utf8');
 await p.setContent(src.replace('let match = null;', 'let match = null;window.departure={fx,cam,trainDistance,travelTo};'));
 await p.tap('#btn-start-game');
 const read=()=>p.evaluate(()=>[departure.fx.trainAge,departure.cam.x,departure.trainDistance()]);
 const wait=fn=>p.waitForFunction(fn,null,{timeout:19000});
 await wait(()=>departure.fx.trainActive&&departure.cam.x<1);
 if(process.env.TRAIN_PREVIEW)await p.screenshot({path:'/tmp/departure.png'});
 await p.tap('#btn-diary');
 const paused=await read();await p.waitForTimeout(400);assert.deepEqual(await read(),paused);
 await p.tap('#modal-close');
 await wait(()=>departure.trainDistance()>75);
 await wait(()=>!departure.fx.trainActive&&departure.cam.x>200);
 assert.ok(await p.evaluate(()=>departure.fx.trainWait>30&&departure.fx.trainWait<=70));
 await p.locator('.action-spot').first().tap();
 await p.getByText('特急「にちりん」を見送る',{exact:true}).tap();
 await wait(()=>departure.fx.trainActive&&departure.cam.x<1);
 await p.keyboard.down('ArrowLeft');await wait(()=>!departure.fx.followTrain);await p.keyboard.up('ArrowLeft');
 await p.evaluate(()=>departure.travelTo('school'));
 assert.equal(await p.evaluate(()=>departure.fx.trainActive),false);
 assert.deepEqual(errors,[]);console.log('Station departure OK');
 }finally{await b.close()}
})();
