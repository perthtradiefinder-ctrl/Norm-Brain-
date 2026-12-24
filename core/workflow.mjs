export const stages = [
["audit","Manager"],["build","Engineer"],["test","Inspector"],["deploy","Deployment"],["research","Research"],["advertise","Marketing"],["outreach","Sales"],["signup","Registration"],["onboard","Onboarding"],["billing","Finance"],["operate","Support"]
];
export function createMission(){return stages.map(([id,agent],i)=>({id,agent,status:"pending",dependsOn:i?[stages[i-1][0]]:[]}));}
export function simulate(){return createMission().map(task=>({...task,status:"simulated",evidence:"Mock result only; no external action performed"}));}
export function ready(tasks){return tasks.filter(t=>t.status==="pending"&&t.dependsOn.every(id=>tasks.some(d=>d.id===id&&d.status==="verified")));}
