import test from "node:test";
import assert from "node:assert/strict";
import {simulateSwarm,mockWorker} from "../core/swarm.mjs";
import {simulateCouncil} from "../core/council.mjs";
test("swarm preserves simulation status",async()=>{const r=await simulateSwarm([{id:"a",agent:"engineer"}],mockWorker);assert.equal(r[0].status,"simulated");assert.equal(r[0].verified,false);});
test("failed workers are recorded",async()=>{const r=await simulateSwarm([{id:"a"}],async()=>{throw Error("test");});assert.equal(r[0].status,"failed");});
test("council uses no APIs",async()=>{const r=await simulateCouncil("test");assert.equal(r.apiCalls,0);assert.equal(r.responses.length,5);});
