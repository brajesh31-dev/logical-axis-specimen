import {test} from "node:test";
import assert from "node:assert/strict";
import {model,presets} from "../site/model.mjs";
// Independent table of physical padding order [top,right,bottom,left] in logical indices.
const mapping={
  "horizontal-tb/ltr":[2,1,3,0],"horizontal-tb/rtl":[2,0,3,1],
  "vertical-rl/ltr":[0,2,1,3],"vertical-rl/rtl":[1,2,0,3],
  "vertical-lr/ltr":[0,3,1,2],"vertical-lr/rtl":[1,3,0,2]
};
test("all 108 logical box configurations",()=>{
  let cases=0;
  for(const mode of ["horizontal-tb","vertical-rl","vertical-lr"])for(const dir of ["ltr","rtl"])
    for(const i of [184,216,248])for(const b of [120,148,176])for(const p of [1,2]){
      const r=model({mode,dir,i,b,p}),order=mapping[mode+"/"+dir];
      const names=["top","right","bottom","left"],logical=[12,24,16,28].map(v=>v*p);
      const pad=order.map(k=>logical[k]),[t,right,bottom,left]=pad;
      const [w,h]=mode==="horizontal-tb"?[i,b]:[b,i];
      assert.deepEqual(names.map(k=>r.padding[k]),pad);
      assert.deepEqual(r.edges,[0,1,2,3].map(k=>names[order.indexOf(k)]));
      assert.equal(r.width,w);assert.equal(r.height,h);
      assert.deepEqual(r.content,{x:left,y:t,w:w-left-right,h:h-t-bottom});
      const [mw,mh]=mode==="horizontal-tb"?[20,10]:[10,20];
      const offsets=order.map(k=>[8,null,14,null][k]);
      const x=offsets[3]===null?w-mw-offsets[1]:offsets[3];
      const y=offsets[0]===null?h-mh-offsets[2]:offsets[0];
      assert.deepEqual(r.marker,{x,y,w:mw,h:mh});cases++;
    }
  assert.equal(cases,108);
});
test("fixed preset and invalid state",()=>{
  const r=model(presets.horizontal);
  assert.deepEqual(r.content,{x:12,y:16,w:180,h:104});
  assert.deepEqual(r.marker,{x:8,y:14,w:20,h:10});
  assert.equal(model({...presets.horizontal,mode:"sideways-lr"}),null);
  assert.equal(model({...presets.horizontal,p:0}),null);
  assert.equal(model({...presets.horizontal,i:Infinity}),null);
});
