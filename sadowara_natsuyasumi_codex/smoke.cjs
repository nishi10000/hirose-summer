const {chromium}=require('playwright-core'), assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];
 p.on('pageerror',e=>{errors.push(e);console.error(e.message)});
 p.setDefaultTimeout(2500);
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('sadowara_natsuyasumi_standalone.html')).href);
 const click=s=>p.click(s);
 await p.screenshot({path:'/tmp/sado.png'});
 await click('#btn-start-game');
 await click('#btn-map');await click('#map-mode');
 const nodes=p.locator('.map-node');
 assert.equal(await nodes.count(),23);
 for(let i=1;i<=23;i++){await nodes.nth(i%23).click();if(i<23){await click('#btn-map');await click('#map-mode')}}
 await p.reload();await click('#btn-start-game');
 await click('#btn-map');await click('#map-mode');assert.equal(await nodes.locator('img').count(),23);
 await click('#modal-close');
 await p.setViewportSize({width:1280,height:800});
 for(let i=1;i<=31;i++){
 await click('#btn-rest');await p.getByText('帰って絵日記を書く',{exact:true}).click();
 assert.equal(await p.locator('.diary-entry').count(),i);
 if(i<31)await click('#modal-close');
 }
 assert.match(await p.innerText('#modal-body'),/23\/23/);
 await p.reload();await click('#btn-start-game');await click('#btn-diary');
 assert.equal(await p.locator('.diary-entry').count(),31);
 assert.deepEqual(errors,[]);console.log('OK');
 }finally{await b.close()}
})()
