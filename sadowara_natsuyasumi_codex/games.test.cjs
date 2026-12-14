const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--disable-gpu']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
 p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>{errors.push(e);console.error(e.message)});
 const src=require('fs').readFileSync('sadowara_natsuyasumi_standalone.html','utf8');
 // Drive the existing playfield with a deterministic animation clock.
 await p.setContent(src.replace('let match = null;',`let match = null;
 window.testGames={state,species:FISH_DB,travelTo,startBugCatching,startRadioTaiso,startFishingMinigame,startBugSumo,
 get m(){return match},step(n){for(let i=0;i<n&&!match.done;i++){match.t+=.01;match.draw(.01)}}};`).replaceAll('g.frame=requestAnimationFrame(tick)','g.frame=0'));
 await p.click('#btn-start-game');await p.keyboard.press('Space');
 const run=fn=>p.evaluate(fn);
 const back=()=>p.getByText('町に戻る',{exact:true}).click();
 await run(()=>{testGames.travelTo('ooida');
 // One prior record per species exercises the repeat-catch secret for any roll.
 testGames.state.caughtFish.push(...testGames.species.map(f=>({id:f.id,sizeCm:1,name:f.name,day:1})));testGames.startFishingMinigame();testGames.step(10)});
 await p.tap('.mg-controls button');
 await p.getByText('もう一度').click();
 await run(()=>{for(let i=0;i<400&&!document.querySelector('.mg-status').textContent.includes('今だ');i++)testGames.step(1)});
 await p.keyboard.down('Space');
 assert.equal(await run(()=>testGames.m.held),true);
 await run(()=>testGames.step(45));await p.keyboard.up('Space');
 await run(()=>{for(let i=0;i<150&&!testGames.m.done;i++){
 const msg=document.querySelector('.mg-status').textContent;
 if(msg.includes('離して')||msg.includes('走る')) testGames.m.held=false;
 else if(msg.includes('巻いて')) testGames.m.held=true;
 testGames.step(10);
 }});
 console.log(await p.innerText('.mg-status'));
 assert.equal(await run(()=>testGames.state.caughtFish.length-testGames.species.length),1);
 await back();
 await p.setViewportSize({width:740,height:360});
 await run(()=>{testGames.travelTo('danchi');testGames.startBugSumo();testGames.step(10)});
 await p.screenshot({path:'/tmp/sumo-check.png'});
 for(let i=0;i<4&&!await run(()=>testGames.m.done);i++){
 const msg=await p.innerText('.mg-status');
 await p.tap('.mg-controls button:nth-child('+(msg.includes('押す')?2:msg.includes('かわす')?3:1)+')');
 await run(()=>testGames.step(90));
 }
 assert.equal(await run(()=>testGames.state.bugSumoWins),1);await back();
 await run(()=>{testGames.travelTo('school');testGames.startRadioTaiso();testGames.step(1100)});
 await p.getByText('もう一度').click();
 let last=0;
 for(const i of [0,1,2,3,5,6,7,8,10,11,12,13]){
 const time=190+i*62;
 await p.evaluate(n=>testGames.step(n),time-last);last=time;await p.keyboard.press('Space');
 }
 await run(()=>testGames.step(50));
 assert.deepEqual(await run(()=>testGames.state.radioStamps),[1]);await back();
 await run(()=>{testGames.startBugCatching({bugId:'kabuto'});testGames.step(1501)});
 await p.getByText('もう一度').click();
 for(const n of [69,65,62]){await p.evaluate(n=>testGames.step(n),n);await p.tap('.mg-box canvas')}
 assert.equal(await run(()=>testGames.state.caughtBugs.length),1);
 await back();assert.deepEqual(await run(()=>Object.keys(testGames.state.secrets).sort()),['fish','net','radio','sumo']);assert.deepEqual(errors,[]);console.log('4 games OK');
 }finally{await b.close()}
})()
