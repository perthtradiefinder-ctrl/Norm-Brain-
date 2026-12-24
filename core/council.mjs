export const roles=["GPT","Claude","Grok","DeepSeek","Gemini"];
export async function simulateCouncil(prompt){
if(typeof prompt!=="string"||!prompt.trim())throw Error("Prompt required");
return {mode:"simulation",responses:roles.map(model=>({model,text:"Mock response; no model called"})),chairman:"No live synthesis performed",verified:false,apiCalls:0};
}
