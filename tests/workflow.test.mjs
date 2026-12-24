import test from "node:test";
import assert from "node:assert/strict";
import {createMission,simulate,ready} from "../core/workflow.mjs";
test("only audit is initially ready",()=>assert.deepEqual(ready(createMission()).map(t=>t.id),["audit"]));
test("simulation never claims verified execution",()=>assert.ok(simulate().every(t=>t.status==="simulated")));
test("verified audit unlocks build",()=>{const t=createMission();t[0].status="verified";assert.deepEqual(ready(t).map(x=>x.id),["build"]);});
