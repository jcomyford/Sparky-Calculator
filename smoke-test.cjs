const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const fakeRoot = {innerHTML:'',addEventListener(){}};
const sandbox = {document:{getElementById(){return fakeRoot}},console};
vm.runInNewContext(script.replace(/render\(\);\s*\}\)\(\);\s*$/, 'render(); globalThis.testData={D,states,saddleSteps,saddleSequence,diagram,bendFit,fitCard,show,applyBendSize}; })();'), sandbox);
const {D,states,saddleSteps,saddleSequence,diagram,bendFit,fitCard,show,applyBendSize}=sandbox.testData;
assert.equal(D.length,15);
for (const d of D) {
  const result=d[4](states[d[0]]);
  assert.ok(result.l && result.v && !String(result.v).includes('NaN'),d[0]);
  console.log('PASS',d[1],result.v);
}
const bend=D.find(d=>d[0]==='bend');
for (const [kind,count] of [['s3',3],['s4',4]]) {
  const r=bend[4]({...states.bend,kind});
  assert.equal(r.diagram.marks.length,count);
  assert.ok(r.diagram.marks.every((x,i,a)=>Number.isFinite(x)&&(i===0||x>a[i-1])));
  console.log('PASS',kind,r.diagram.marks.join(', '));
}
const handlers={};
const tileArea={innerHTML:''};
const navRoot={innerHTML:'',addEventListener(type,fn){handlers[type]=fn},querySelector(s){if(s==='#tiles')return tileArea;if(s==='#results')return {innerHTML:''};if(s==='[data-field="minGap"]'||s==='[data-save]')return null;throw Error('Unexpected DOM selector '+s)}};
const navBox={document:{getElementById(){return navRoot}},console};
vm.runInNewContext(script,navBox);
assert.equal((navRoot.innerHTML.match(/class="tool-tile"/g)||[]).length,15);
assert.equal((navRoot.innerHTML.match(/class="tool-group"/g)||[]).length,4);
handlers.input({target:{id:'ss',value:'voltage'}});
assert.equal((tileArea.innerHTML.match(/class="tool-tile"/g)||[]).length,1);
assert.ok(tileArea.innerHTML.includes('Voltage'));
handlers.input({target:{id:'ss',value:''}});
for(const tool of D){
  handlers.click({target:{closest(){return {dataset:{go:tool[0]}}}}});
  assert.ok(navRoot.innerHTML.includes('Return to Home'),tool[0]);
  handlers.click({target:{closest(){return {dataset:{go:'home'}}}}});
  assert.equal((navRoot.innerHTML.match(/class="tool-tile"/g)||[]).length,15);
}
console.log('PASS organized homepage, search, all 15 navigation routes and return home');


// Independent expected six-slot phase pattern, for all supported integer positions.
const colors=D.find(d=>d[0]==='colors');
const phasePattern=['Black','Black','Red','Red','Blue','Blue'];
const highPattern=['Brown','Brown','Orange','Orange','Yellow','Yellow'];
for(let n=1;n<=999;n++){
 const r=colors[4]({circuit:String(n)});
 assert.equal(r.v,phasePattern[(n-1)%6]+' / '+highPattern[(n-1)%6],n);
 assert.equal(r.wires[0].system,'120/208 V');
 assert.equal(r.wires[1].system,'277/480 V');
}
for(const circuit of ['','0','-1','1.5','1000','Infinity','foo']){
 assert.throws(()=>colors[4]({circuit}));
}
handlers.input({target:{id:'ss',value:'wire color'}});
assert.ok(tileArea.innerHTML.includes('Wire Color Chart'));
handlers.input({target:{id:'ss',value:''}});
handlers.click({target:{closest(){return {dataset:{go:'colors'}}}}});
assert.ok(navRoot.innerHTML.includes('Circuit color chart · 1–42'));
for(const c of ['Black','Red','Blue','Brown','Orange','Yellow'])assert.ok(navRoot.innerHTML.includes(c));
assert.ok(navRoot.innerHTML.includes('never rely on color alone'));
assert.ok(navRoot.innerHTML.includes('1, 2, 7, 8'));
assert.ok(navRoot.innerHTML.includes('3, 4, 9, 10'));
assert.ok(navRoot.innerHTML.includes('5, 6, 11, 12'));
assert.equal((navRoot.innerHTML.match(/data-field=/g)||[]).length,1);
const button=(name)=>({target:{closest(){return {dataset:{},hasAttribute(x){return x===name}}}}});
handlers.click(button('data-calc'));
assert.match(navRoot.innerHTML,/class="wire-dot wire-black"/);
assert.match(navRoot.innerHTML,/class="wire-dot wire-brown"/);
assert.ok(navRoot.innerHTML.includes('Circuit 1 · Phase A'));
handlers.click(button('data-reset'));
assert.ok(navRoot.innerHTML.includes('data-field="circuit"'));
console.log('PASS 999 circuit positions (both voltage patterns), invalid-input boundaries, two-color chart, search, calculate and reset');


// Saddle text instructions: mark position vs bending order, chosen angles and
// hand-bender orientation guidance, without images or changing arithmetic.
for(const side of ['Left','Right']){
 for(const center of ['45','60']){
  const r=bend[4]({...states.bend,kind:'s3',side,center});
  const steps=saddleSteps(r.diagram);
  assert.equal(steps.map(x=>x.mark).join(','),'2,1,3');
  assert.equal(steps.map(x=>x.angle).join(','),[Number(center),Number(center)/2,Number(center)/2].join(','));
  assert.match(steps[0].symbol,/center saddle/);
  assert.equal(steps[1].symbol,'Arrow');assert.equal(steps[2].symbol,'Arrow');
  assert.match(steps[2].action,/end-for-end/);
  assert.ok(saddleSequence(r.diagram).includes('measuring end ('+side+')'));
  assert.match(diagram(r.diagram),/Bending sequence/);
 }
 for(const angle of ['22.5','30','45','60']){
  const r=bend[4]({...states.bend,kind:'s4',side,angle});
  const steps=saddleSteps(r.diagram);
  assert.equal(steps.map(x=>x.mark).join(','),'1,2,3,4');
  assert.ok(steps.every(x=>x.angle===Number(angle)&&x.symbol==='Arrow'));
  assert.equal(steps[0].part,'Offset 1 · Rise');assert.equal(steps[2].part,'Offset 2 · Return');
  assert.match(saddleSequence(r.diagram),/Offset 2 · Return/);
 }
}
const three=bend[4]({...states.bend,kind:'s3',center:'45'});
assert.equal(three.diagram.marks.join(','),'10.125,25.125,40.125');
const four=bend[4]({...states.bend,kind:'s4',angle:'30'});
assert.equal(four.diagram.marks.join(','),'13.5,25.5,37.5,49.5');
for(const kind of ['offset','stub'])assert.equal(saddleSequence(bend[4]({...states.bend,kind}).diagram),'');
assert.match(saddleSequence(three.diagram),/M2 · 45° center saddle notch · 45°/);
assert.match(saddleSequence(three.diagram),/M1 · Arrow · 22.5°/);
assert.match(saddleSequence(three.diagram),/M3 · Arrow · 22.5°/);
assert.ok(!saddleSequence(three.diagram).includes('<img'));
assert.ok(!saddleSequence(four.diagram).includes('<img'));
console.log('PASS saddle text steps: both measuring ends, 45°/60° three-bend, all four-bend angles, existing mark values, no bender images');

const baseFit={...states.bend,kind:'s3',center:'60',rise:'2',end:'24',emt:'3/4',radius:'5.125',minGap:''};
const example=bend[4](baseFit);
assert.equal(example.fit.gap,4);
assert.ok(Math.abs(example.fit.minRise-1.3732396112105034)<0.00001);
assert.equal(example.fit.state,'unverified');
assert.equal(example.fit.geometryFail,false);
assert.match(show(example),/TOOL CLEARANCE NOT VERIFIED/);
assert.match(show(example),/Bending sequence/);
const gapFail=bend[4]({...baseFit,minGap:'5'});
assert.equal(gapFail.fit.spacingFail,true);
assert.equal(gapFail.fit.blocked,true);
assert.match(show(gapFail),/MARKS TOO CLOSE/);
assert.ok(!show(gapFail).includes('Bending sequence'));
const radiusFail=bend[4]({...baseFit,rise:'1'});
assert.equal(radiusFail.fit.geometryFail,true);
assert.equal(radiusFail.fit.blocked,true);
assert.match(show(radiusFail),/NOT POSSIBLE/);
assert.ok(!show(radiusFail).includes('Bending sequence'));
assert.equal(bend[4]({...baseFit,minGap:'3.5'}).fit.state,'checked');
assert.equal(bend[4]({...baseFit,minGap:'4'}).fit.state,'unverified');
assert.equal(bend[4]({...baseFit,radius:'8'}).fit.geometryFail,true);
assert.equal(bend[4]({...baseFit,center:'45',rise:'1'}).fit.geometryFail,false);
for(const kind of ['offset','s4']){
 assert.equal(bend[4]({...baseFit,kind,angle:'30',rise:'1'}).fit.geometryFail,true);
 assert.equal(bend[4]({...baseFit,kind,angle:'30',rise:'3'}).fit.geometryFail,false);
}
for(const radius of ['',0,-1,'foo','Infinity'])assert.throws(()=>bend[4]({...baseFit,radius}));
for(const minGap of ['0','-1','foo','Infinity'])assert.throws(()=>bend[4]({...baseFit,minGap}));
assert.equal(bend[4]({...baseFit,kind:'stub'}).fit,undefined);
console.log('PASS feasibility: exact 2-inch 3/4 EMT case, theoretical minimum, unknown/checked/blocked tool limits, alternate angles and radii, offsets/four-bend, malformed inputs and blocked-step suppression');

// Size selection controls the actual take-up/radius across all bend types.
const cases=[['1/2',5,4.1875],['3/4',6,5.125],['1',8,6.5],['1-1/4',11,9.625]];
for(const [size,take,radius] of cases){
 const p={...states.bend,minGap:'5',take:'99',radius:'99'};
 applyBendSize(p,size);
 assert.equal(Number(p.take),take);assert.equal(Number(p.radius),radius);
 assert.equal(p.minGap,'');
 const stub=bend[4]({...p,kind:'stub',end:'24'});
 assert.equal(stub.diagram.marks[0],24-take);
 assert.equal(stub.m.find(([k])=>k==='Take-up')[1],take+' in');
 const custom=bend[4]({...p,kind:'stub',end:'24',take:String(take+0.25)});
 assert.equal(custom.diagram.marks[0],24-take-0.25);
 const offset=bend[4]({...p,kind:'offset',rise:'6'});
 assert.equal(offset.fit.radius,radius);
}
assert.throws(()=>applyBendSize({...states.bend},'2'));
assert.throws(()=>bend[4]({...states.bend,kind:'stub',end:'4',take:'5'}));
handlers.click({target:{closest(){return {dataset:{go:'bend'}}}}});
assert.ok(navRoot.innerHTML.indexOf('data-field="emt"')<navRoot.innerHTML.indexOf('data-field="kind"'));
handlers.input({target:{dataset:{field:'kind'},value:'stub',tagName:'SELECT'}});
for(const [size,take] of cases){
 handlers.input({target:{dataset:{field:'emt'},value:size,tagName:'SELECT'}});
 assert.match(navRoot.innerHTML,new RegExp('data-field="take"[^>]*value="'+take+'"'));
 assert.ok(navRoot.innerHTML.includes('data-field="emt"'));
}
handlers.input({target:{dataset:{field:'kind'},value:'offset',tagName:'SELECT'}});
assert.match(navRoot.innerHTML,/data-field="radius"[^>]*value="9.625"/);
console.log('PASS all four EMT sizes: correct radius and automatic 90° reference take-up, custom override, stub/offset UI and size switching');
