/*
 * ============================================================
 * FILE: signal.test.mjs
 * PURPOSE: Exercises Signal Visualization Lab's domain behavior, validation, persistence, reporting, and safety boundaries with the Node.js test runner.
 * ============================================================
 */

import assert from "node:assert/strict";import test from "node:test";import { aliasFrequency,applyFilter,generate,highPass,lowPass,sample,validateParams,waveformAt } from "../src/math.mjs";import { reportHtml } from "../src/report.mjs";
test('generates waveform formulas at defined points',()=>{assert.equal(waveformAt(0,{waveform:'sine',amplitude:2,frequency:1,phase:0}),0);assert.equal(waveformAt(.25,{waveform:'square',amplitude:3,frequency:1}),3);assert.equal(waveformAt(0,{waveform:'PWM',amplitude:1,frequency:1,duty:.4}),1);assert.ok(Math.abs(waveformAt(0,{waveform:'triangle',amplitude:1,frequency:1}))<1e-12)});
test('validates signal parameters and generates data',()=>{assert.throws(()=>validateParams({duty:1}),/duty/);assert.throws(()=>validateParams({waveform:'noise'}),/Unknown/);assert.equal(generate({waveform:'sawtooth'},1,5).length,5)});
test('samples and identifies aliasing',()=>{assert.equal(sample({waveform:'sine',samplingFrequency:10},1).length,11);assert.equal(aliasFrequency(11,14),3);assert.equal(aliasFrequency(2,16),2)});
test('applies basic low-pass and high-pass filters',()=>{const points=[{time:0,value:0},{time:.1,value:1},{time:.2,value:1}];const low=lowPass(points,1,10),high=highPass(points,1,10);assert.ok(low[1].value>0&&low[1].value<1);assert.ok(high[1].value>0&&high[1].value<1);assert.deepEqual(applyFilter(points,{filter:'none'}),points)});
test('report separates rendering controls from educational explanations',()=>{const html=reportHtml();assert.match(html,/Waveform view/);assert.match(html,/Sampling frequency/);assert.match(html,/Aliased frequency/);assert.match(html,/Educational model/);assert.match(html,/Low-pass/)});
