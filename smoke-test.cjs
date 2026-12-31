const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const fakeRoot = {innerHTML:'',addEventListener(){}};
const sandbox = {document:{getElementById(){return fakeRoot}},console};
vm.runInNewContext(script.replace(/render\(\);\s*\}\)\(\);\s*$/, 'render(); globalThis.testData={D,states}; })();'), sandbox);
const {D,states}=sandbox.testData;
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
const navRoot={innerHTML:'',addEventListener(type,fn){handlers[type]=fn},querySelector(s){assert.equal(s,'#tiles');return tileArea}};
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
