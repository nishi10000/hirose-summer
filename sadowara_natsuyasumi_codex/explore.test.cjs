// Black-box interaction sweep. No replacement game code or saved fixtures.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const url=require('node:url').pathToFileURL(require('node:path').resolve('sadowara_natsuyasumi_standalone.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
 try {
 const errors=[];
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
 p.setDefaultTimeout(5500);
 p.on('pageerror',e=>errors.push(e.message));
 const tap=s=>p.locator(s).first().tap();
 await p.goto(url);await tap('#btn-start-game');
 await tap('#btn-map');await tap('#map-mode');
 const places=await p.locator('.map-node').evaluateAll(nodes=>nodes.map(n=>n.dataset.loc));
 assert.equal(new Set(places).size,23);
 await tap('#modal-close');
 let checks=0;
 for(const id of places){
   await tap('#btn-map');await tap('#map-mode');await tap('[data-loc="'+id+'"]');
   const acts=p.locator('.action-spot');
   for(let i=0;i<await acts.count();i++){
     const act=acts.nth(i), title=await act.innerText();
     const before=await p.textContent('#toast');
     await act.tap();
     try{
       await p.waitForFunction(old=>document.querySelector('#dialogue-box.show,#minigame-overlay.show')||
         (document.querySelector('#toast.show') && document.querySelector('#toast').textContent!==old),before);
       if(await p.isVisible('#dialogue-box.show')){
         assert.ok(await p.innerText('#dlg-text'));
         await tap('#dlg-choices button');
       }
       if(await p.isVisible('#minigame-overlay.show')){
         assert.ok(await p.innerText('.mg-head'));
         await tap('.mg-head button');
       }
       if(await p.isVisible('#modal-backdrop.show')) await tap('#modal-close');
       checks++;
     }catch(e){errors.push(id+' '+title+' '+e.message.slice(0,80));console.log(errors.at(-1))}
   }
 }
 console.log('Visited',places.length,'actions',checks,errors);
 assert.equal(checks,39);assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})()
