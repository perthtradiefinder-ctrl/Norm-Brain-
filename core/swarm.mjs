export const agents=Object.freeze({
manager:"Plan and delegate",architect:"Design specialist roles",engineer:"Implement approved changes",inspector:"Verify evidence independently",research:"Research approved sources",marketing:"Draft campaigns",sales:"Draft compliant outreach",onboarding:"Learn contractor pricing",finance:"Track costs",support:"Resolve customer issues"
});
export async function simulateSwarm(tasks,worker,concurrency=3){
if(!Number.isInteger(concurrency)||concurrency<1||concurrency>5)throw Error("Concurrency must be 1–5");
const results=[];
for(let i=0;i<tasks.length;i+=concurrency){
const batch=tasks.slice(i,i+concurrency);
results.push(...await Promise.all(batch.map(async task=>{
try{return {id:task.id,status:"simulated",output:await worker(task),verified:false};}
catch(e){return {id:task.id,status:"failed",error:String(e),verified:false};}
})));
}
return results;
}
export const mockWorker=async task=>({agent:task.agent,summary:"Simulation only: "+task.id});
