const assert=require('node:assert/strict');
const fs=require('node:fs');
const nxc=fs.readFileSync('nxt/MotorCheck.nxc','utf8');
const js=fs.readFileSync('docs/index.html','utf8').split('<script>')[1].split('</script>')[0];
assert.ok(js.includes(nxc.split('// Wheels')[0].trim().replace('int stalled','function stalled').replaceAll('int ','')));
const els={},keys=Array.from({length:5},()=>({style:{},classList:{toggle(){}},setPointerCapture(){}}));
const document={querySelectorAll:()=>keys,querySelector:id=>els[id]??={style:{},value:id==='#version'?'0.3.1':id==='#limit'?15:50,getContext:()=>new Proxy({},{get:()=>()=>{}})}};
Function('document','window','requestAnimationFrame','assert',js+`
let t=0;
function run(n){while(n--)frame(t+=20)}
assert.equal(stalled(399,399),0);
assert.equal(stalled(0,0),0);
for(const mask of [1,2,3]){
 for(const i of [0,1,3,4]){
 reset();obstacle=false;y=150;$('#arm').onclick();keys[i].onpointerdown({isPrimary:true});
 if(mask&1)$('#mb').onclick();
 if(mask&2)$('#mc').onclick();
 run(19);assert.equal(trip,0);run(1);assert.equal(trip,mask);
 assert.ok(!armed&&drive===null);assert.match($('#B').textContent,/ 0 %/);assert.match($('#C').textContent,/ 0 %/);
 $('#arm').onclick();assert.ok(!armed);$('#repair').onclick();run(1);assert.ok(!armed);
 }
 $('#discover').onclick();if(mask&1)$('#mb').onclick();if(mask&2)$('#mc').onclick();
 run(100);assert.equal(trip,mask);assert.ok(!scan);$('#repair').onclick();
}
// Fail after both encoders have already moved in the same interval.
for(const mask of [1,2,3]){
 reset();obstacle=false;y=160;$('#arm').onclick();keys[0].onpointerdown({isPrimary:true});
 run(9);assert.equal(trip,0);disconnected=mask;
 run(19);assert.equal(trip,0);run(1);assert.equal(trip,mask);
 const stopped=y;run(20);assert.equal(y,stopped);
 $('#repair').onclick();run(2);assert.equal(y,stopped);assert.ok(!armed);
}
reset();run(50);assert.equal(trip,0);
$('#test').onclick();run(150);assert.ok(blocked()&&armed&&!trip);
$('#discover').onclick();for(let i=0;i<3000&&scan;i++)run(1);assert.ok(found&&!trip);
`)(document,{},()=>{},assert);
console.log('Motor tests OK');
