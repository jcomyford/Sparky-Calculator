const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const fakeRoot = {innerHTML:'',addEventListener(){}};
const sandbox = {document:{getElementById(){return fakeRoot}},console};
vm.runInNewContext(script.replace(/render\(\);\s*\}\)\(\);\s*$/, 'render(); globalThis.testData={D,states}; })();'), sandbox);
const {D,states}=sandbox.testData;
assert.equal(D.length,14);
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
assert.equal((navRoot.innerHTML.match(/class="tool-tile"/g)||[]).length,14);
assert.equal((navRoot.innerHTML.match(/class="tool-group"/g)||[]).length,4);
handlers.input({target:{id:'ss',value:'voltage'}});
assert.equal((tileArea.innerHTML.match(/class="tool-tile"/g)||[]).length,1);
assert.ok(tileArea.innerHTML.includes('Voltage'));
handlers.input({target:{id:'ss',value:''}});
for(const tool of D){
  handlers.click({target:{closest(){return {dataset:{go:tool[0]}}}}});
  assert.ok(navRoot.innerHTML.includes('Return to Home'),tool[0]);
  handlers.click({target:{closest(){return {dataset:{go:'home'}}}}});
  assert.equal((navRoot.innerHTML.match(/class="tool-tile"/g)||[]).length,14);
}
console.log('PASS organized homepage, search, all 14 navigation routes and return home');
