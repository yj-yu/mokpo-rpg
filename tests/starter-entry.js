// Real input regression: keyboard E and mobile action button on the actual map.
const assert=require("node:assert/strict");
// Some campuses spawn outside the first story radius. Approach that actual
// objective using the same test positioning as the starter door below.
function approachFreshGate(){
 const K=window.__g,P=K.player,S=K.role.state;
 if(S.role!=="fresh")throw Error("Fresh role not selected");
 if(S.step===1)return {alreadyArrived:true};
 const t=K.role.target(),gate=K.spots?.gate;
 if(S.step!==0||!gate||!t||t.x!==gate.c[0]||t.z!==gate.c[1]||!(t.r>0))throw Error("Fresh gate objective unavailable");
 const distance=Math.hypot(P.pos.x-t.x,P.pos.z-t.z);
 if(distance<t.r)return {distance,moved:false};
 // Pick an unblocked point strictly within the actual gate radius, outside
 // other landmark radii, so their stories cannot mask the first gate card.
 const candidates=[[t.x,t.z]];
 for(let d=4;d<t.r;d+=4)for(let i=0;i<16;i++){
  const a=i*Math.PI/8;candidates.push([t.x+d*Math.cos(a),t.z+d*Math.sin(a)]);
 }
 for(const [x,z] of candidates){
  if(Object.values(K.spots).some(s=>s!==gate&&Math.hypot(x-s.c[0],z-s.c[1])<(s.r||18)))continue;
  if(P.blocked(x,z)||K.vehicles.occupiedAt(x,z))continue;
  const y=K.walkHeightAt(x,z);if(!Number.isFinite(y))continue;
  P.pos.set(x,y,z);
  return {distance,moved:true,arrivalDistance:Math.hypot(x-t.x,z-t.z)};
 }
 throw Error("No safe approach to fresh gate objective");
}
module.exports=async({browser,base,out})=>{
 const story=require("../content/roles.json").roles.find(r=>r.id==="fresh")?.steps[0];
 assert(story?.spot==="gate"&&story.t&&story.say,"Fresh gate story data missing");
 const failures=[];
 for(const mobile of [false,true]){
  const page=await browser.newPage(mobile?{viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1100,height:720}});
  const errors=[],consoleErrors=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")consoleErrors.push(m.text());});
  let stage="boot";
  try{
   await page.goto(base+"index.html?gfx=low&server=off&weather=off");
   await page.waitForFunction(()=>window.__g?.vehicles?.starter&&window.__g?.player&&window.__g?.role&&!document.getElementById("hud").hidden,null,{timeout:120000});
   // Select the fresh role, approach its real first objective if necessary,
   // then wait for the actual story and acknowledge it through its UI.
   stage="role selection";
   await page.evaluate(()=>window.__g.role.setRole("fresh"));
   stage="approach fresh gate";
   const gateApproach=await page.evaluate(approachFreshGate);
   console.log("fresh gate approach",mobile?"mobile":"desktop",JSON.stringify(gateApproach));
   stage="onboarding story acknowledgement";
   await page.waitForFunction((story)=>{
    const K=window.__g,card=document.getElementById("card"),expected=window.I18N.data(story);
    return K?.entered&&K.role.state.role==="fresh"&&K.role.state.step===1&&
     !card.hidden&&card.querySelector("h2")?.textContent===expected.t&&
     card.querySelector(".fact")?.textContent===expected.say;
   },story,{timeout:60000});
   const continueButton=page.locator("#card #c-close");
   if(mobile)await continueButton.tap({timeout:10000});else await continueButton.click({timeout:10000});
   await page.waitForFunction(()=>window.__g.role.state.step===1&&document.getElementById("card").hidden&&!document.querySelector("dialog[open]"),null,{timeout:30000});
   stage="action button visibility";
   if(mobile)await page.locator("#b-act").waitFor({state:"visible",timeout:5000});
   stage="starter approach and entry";
   const info=await page.evaluate(()=>{
    const K=window.__g,V=K.vehicles,P=K.player,v=V.starter,st=window.SCHOOL.start;
    if(!document.getElementById("card").hidden||document.querySelector("dialog[open]"))throw Error("Unexpected modal before boarding");
    document.activeElement?.blur();
    window.starterActs=0;window.starterKeys=0;window.starterTaps=0;K.on("act",()=>window.starterActs++);window.addEventListener("keydown",e=>{if(e.code==="KeyE")window.starterKeys++;},true);
    document.getElementById("b-act").addEventListener("click",()=>window.starterTaps++,true);
    window.starterSnapshot=()=>{const V=K.vehicles;return{active:V.active===v,phase:V.transition?.phase,speed:v.speed,impact:!!v.impact,exit:V.exitStatus,keys:window.starterKeys,taps:window.starterTaps,acts:window.starterActs,cardHidden:document.getElementById("card").hidden,cardTitle:document.getElementById("card").hidden?null:document.querySelector("#card h2")?.textContent,dialogs:[...document.querySelectorAll("dialog[open]")].map(d=>d.id),focus:document.activeElement?.tagName,focusId:document.activeElement?.id,jumping:P.jumping,down:K.combat.down,recovering:K.combat.recovering,prompt:V.prompt(),shuttle:K.shuttleJob.prompt(),blocked:P.blocked(P.pos.x,P.pos.z),occupied:V.occupiedAt(P.pos.x,P.pos.z),toast:document.getElementById("toasts")?.textContent};};
    const hooks=K.frameHooks.splice(0);let now=performance.now();
    window.stepStarter=n=>{for(let i=0;i<n;i++){now+=1000/30;for(const h of hooks)h(1/30,now,1/30);}K.renderer.render(K.scene,K.camera);};
    const side=v.mesh.userData.doorSide,along=v.mesh.userData.handleZ-.12,off=side*(v.spec.width/2+.72);
    const x=v.x+Math.cos(v.yaw)*off+Math.sin(v.yaw)*along,z=v.z-Math.sin(v.yaw)*off+Math.cos(v.yaw)*along;
    P.pos.set(x,K.walkHeightAt(x,z),z);
    return {starter:v.starter===true,empty:!v.driver,parked:v.mode==="parked",distance:Math.hypot(v.x-st[0],v.z-st[1]),blocked:P.blocked(x,z),prompt:V.prompt()};
   });
   console.log("starter",mobile?"mobile":"desktop",JSON.stringify(info));
   assert(info.starter&&info.empty&&info.parked&&!info.blocked&&info.distance<=150,JSON.stringify(info));
   assert(info.prompt,"Starter door is not interactable");
   if(mobile)await page.locator("#b-act").tap({timeout:10000});else await page.keyboard.press("e");
   const input=await page.evaluate(()=>{const K=window.__g;return{acts:window.starterActs,keys:window.starterKeys,entry:K.vehicles.entryStatus,net:K.net.online,down:K.combat.down,recovering:K.combat.recovering,phase:K.vehicles.transition?.phase,starterNear:K.vehicles.starterNearby(),shuttlePrompt:K.shuttleJob.prompt(),cardHidden:document.getElementById("card").hidden,cardTitle:document.getElementById("card").hidden?null:document.querySelector("#card h2")?.textContent,dialogs:[...document.querySelectorAll("dialog[open]")].map(d=>d.id),hint:document.getElementById("hint")?.textContent,toast:document.getElementById("toasts")?.textContent};});
   console.log("starter input",JSON.stringify(input));
   await page.evaluate(()=>stepStarter(180));
   const entered=await page.evaluate(()=>{const V=window.__g.vehicles;return {active:V.active===V.starter,phase:V.transition?.phase,prompt:V.prompt()};});
   assert(entered.active,"E/action did not enter starter: "+JSON.stringify({input,entered,errors,consoleErrors:consoleErrors.slice(0,12)}));
   await page.evaluate(()=>{window.__g.vehicles.active.speed=0;});
   stage="stationary safe exit";
   const beforeExit=await page.evaluate(()=>starterSnapshot());
   console.log("starter before exit",mobile?"mobile":"desktop",JSON.stringify(beforeExit));
   assert(beforeExit.cardHidden&&!beforeExit.dialogs.length,"Unexpected modal during ride: "+JSON.stringify(beforeExit));
   if(mobile)await page.locator("#b-act").tap({timeout:10000});else await page.keyboard.press("e");
   const exitInput=await page.evaluate(()=>starterSnapshot());
   console.log("starter exit input",mobile?"mobile":"desktop",JSON.stringify(exitInput));
   await page.evaluate(()=>stepStarter(100));
   const afterExit=await page.evaluate(()=>starterSnapshot());
   console.log("starter after exit",mobile?"mobile":"desktop",JSON.stringify(afterExit));
   assert(mobile?exitInput.taps>beforeExit.taps:exitInput.keys>beforeExit.keys,"Exit input not delivered");
   assert(!afterExit.active&&!afterExit.phase&&!afterExit.blocked&&!afterExit.occupied,"E/action did not reach a safe exit: "+JSON.stringify({beforeExit,exitInput,afterExit,errors,consoleErrors:consoleErrors.slice(0,12)}));
   assert.deepEqual(errors,[]);
   await page.screenshot({path:out+"/starter-"+(mobile?"mobile":"desktop")+".png"});
  }catch(e){
   const state=await page.evaluate(async()=>{const K=window.__g,card=document.getElementById("card"),act=document.getElementById("b-act"),hud=document.getElementById("hud");return {entered:!!K?.entered,role:K?.role?.state?.role,step:K?.role?.state?.step,cardHidden:card?.hidden,cardTitle:card?.hidden?null:card?.querySelector("h2")?.textContent,dialogs:[...document.querySelectorAll("dialog[open]")].map(d=>({id:d.id,title:d.querySelector("h2")?.textContent})),hudHidden:hud?.hidden,actionDisplay:act?getComputedStyle(act).display:null,actionVisibility:act?getComputedStyle(act).visibility:null,focusId:document.activeElement?.id,loading:!!document.getElementById("loading"),webdriver:navigator.webdriver,down:K?.combat?.down};}).catch(e=>({diagnosticError:String(e)}));
   console.error("starter failure state",mobile?"mobile":"desktop",JSON.stringify({stage,state,errors,consoleErrors:consoleErrors.slice(-12)}));
   await page.screenshot({path:out+"/starter-failure-"+(mobile?"mobile":"desktop")+".png"}).catch(()=>{});
   failures.push((mobile?"mobile":"desktop")+": "+stage+": "+(e.stack||String(e)));
  }finally{await page.close();}
 }
 assert.deepEqual(failures,[],"Independent keyboard/touch cases failed");
};
