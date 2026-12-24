const fs = require('node:fs');
const assert = require('node:assert/strict');
const nxc = fs.readFileSync('nxt/G1.nxc','utf8');
const core = nxc.split('// Bench only.')[0].trim().replace('int decide','function decide').replaceAll('int ','');
const script = fs.readFileSync('docs/nxt.html','utf8').split('<script>')[1].split('</script>')[0];
assert.equal(script.split('const el=')[0].trim(),core);
const decide = Function(core+';return decide')();
for (const state of [0,1,2,3]){
 for (const [ground,cm] of [[0,45],[1,0],[1,255]])assert.equal(decide(state,ground,cm,0,0,0,0,1),0);
}
for (const [state,cm,color,ticks,turn,tries,arm,result] of [
[0,45,0,0,0,0,0,0],[0,45,0,0,0,0,1,1],[1,20,0,1,0,0,0,2],
[2,18,1,2,0,0,0,4],[2,18,2,2,0,0,0,3],[2,18,-1,2,0,0,0,0],
[3,18,0,3,120,1,0,0],[3,9,0,3,1,1,0,0],[1,30,0,60,0,1,0,0],
[2,18,0,30,0,1,0,0],[3,18,0,20,0,1,0,0],[0,50,0,0,0,8,1,5]
])assert.equal(decide(state,1,cm,color,ticks,turn,tries,arm),result);
console.log('24 cases OK. Browser and NXC decision rules match.');
