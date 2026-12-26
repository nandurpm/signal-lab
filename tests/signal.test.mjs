import assert from "node:assert/strict";import test from "node:test";import { aliasFrequency,applyFilter,generate,highPass,lowPass,sample,validateParams,waveformAt } from "../src/math.mjs";import { reportHtml } from "../src/report.mjs";
test('generates waveform formulas at defined points',()=>{assert.equal(waveformAt(0,{waveform:'sine',amplitude:2,frequency:1,phase:0}),0);assert.equal(waveformAt(.25,{waveform:'square',amplitude:3,frequency:1}),3);assert.equal(waveformAt(0,{waveform:'PWM',amplitude:1,frequency:1,duty:.4}),1);assert.ok(Math.abs(waveformAt(0,{waveform:'triangle',amplitude:1,frequency:1}))<1e-12)});
test('validates signal parameters and generates data',()=>{assert.throws(()=>validateParams({duty:1}),/duty/);assert.throws(()=>validateParams({waveform:'noise'}),/Unknown/);assert.equal(generate({waveform:'sawtooth'},1,5).length,5)});
test('samples and identifies aliasing',()=>{assert.equal(sample({waveform:'sine',samplingFrequency:10},1).length,11);assert.equal(aliasFrequency(11,14),3);assert.equal(aliasFrequency(2,16),2)});
test('applies basic low-pass and high-pass filters',()=>{const points=[{time:0,value:0},{time:.1,value:1},{time:.2,value:1}];const low=lowPass(points,1,10),high=highPass(points,1,10);assert.ok(low[1].value>0&&low[1].value<1);assert.ok(high[1].value>0&&high[1].value<1);assert.deepEqual(applyFilter(points,{filter:'none'}),points)});
test('report separates rendering controls from educational explanations',()=>{const html=reportHtml();assert.match(html,/Waveform view/);assert.match(html,/Sampling frequency/);assert.match(html,/Aliased frequency/);assert.match(html,/Educational model/);assert.match(html,/Low-pass/)});

test('rejects invalid or excessive numerical sample requests',()=>{
  for(const duration of [NaN,Infinity,0,-1]){
    assert.throws(()=>generate({},duration,4),/duration/);
    assert.throws(()=>sample({},duration),/duration/);
  }
  assert.throws(()=>generate({},1,100002),/count/);
  assert.throws(()=>sample({samplingFrequency:100000},2),/sample count/);
  const points=[{time:0,value:1}];
  assert.throws(()=>lowPass(points,NaN,10),/positive/);
  assert.throws(()=>highPass(points,1,Infinity),/positive/);
});
test('CLI sample uses actual sample frequency and count',async()=>{
  const {execFileSync}=await import('node:child_process');
  const {fileURLToPath}=await import('node:url');
  const result=JSON.parse(execFileSync(process.execPath,[fileURLToPath(new URL('../src/cli.mjs',import.meta.url)),'sample','--sampling-frequency','4'],{encoding:'utf8'}));
  assert.equal(result.points.length,5);
  assert.equal(result.points[1].time,.25);
});
test('browser validates before redraw and describes bounded display',async()=>{
  assert.throws(()=>reportHtml({samplingFrequency:0}),/samplingFrequency/);
  const html=reportHtml();
  assert.match(html,/Previous valid plot retained/);
  assert.match(html,/first 1600 samples/);
  const {Script}=await import('node:vm');
  const script=html.match(/<script>\(function\(\)[\s\S]*?<\/script>/)[0].slice(8,-9);
  assert.doesNotThrow(()=>new Script(script));
});
test('host only renders synthetic numerical example and exact report paths',async()=>{
  const {isReportRoute}=await import('../src/report-route.mjs');
  const {readFile}=await import('node:fs/promises');
  assert.equal(isReportRoute('GET','/signal-lab.html'),true);
  assert.equal(isReportRoute('GET','/private.html'),false);
  assert.equal(isReportRoute('POST','/'),false);
  const source=await readFile(new URL('../src/render.mjs',import.meta.url),'utf8');
  assert.doesNotMatch(source,/readdir|readFile|createReadStream|findHtml/);
});
