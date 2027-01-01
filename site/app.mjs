import {model,presets} from "./model.mjs";
const $=id=>document.getElementById(id),box=$("box"),content=$("content"),marker=$("marker");
const keys=["mode","dir","i","b","p"],initial=presets.horizontal;
let applied={...initial},history=[];
const label=r=>[r.x,r.y,r.w,r.h].map(n=>n.toFixed(0)).join(", ");
function measured(){
  const root=box.getBoundingClientRect(),c=content.getBoundingClientRect(),m=marker.getBoundingClientRect();
  const pos=r=>({x:r.x-root.x,y:r.y-root.y,w:r.width,h:r.height});
  const css=getComputedStyle(box);
  const pads=["top","right","bottom","left"].map(k=>parseFloat(css["padding"+k[0].toUpperCase()+k.slice(1)]));
  $("actual").textContent=root.width+" × "+root.height;
  $("physical").textContent=pads.join(", ");
  $("actual-content").textContent=label(pos(c));$("actual-marker").textContent=label(pos(m));
  const expected=model(applied),near=(a,b)=>Math.abs(a-b)<0.5;
  const keys=["x","y","w","h"];
  const ok=near(root.width,expected.width)&&near(root.height,expected.height)&&
    keys.every(k=>near(pos(c)[k],expected.content[k])&&near(pos(m)[k],expected.marker[k]))&&
    ["top","right","bottom","left"].every((k,i)=>near(pads[i],expected.padding[k]));
  $("match").textContent=ok?"Native geometry matches":"Check native geometry";
}
function render(){
  const s=applied,expected=model(s);
  box.style.writingMode=s.mode;box.style.direction=s.dir;
  box.style.inlineSize=s.i+"px";box.style.blockSize=s.b+"px";
  ["paddingInlineStart","paddingInlineEnd","paddingBlockStart","paddingBlockEnd"].forEach((k,i)=>{
    box.style[k]=[12,24,16,28][i]*s.p+"px";
  });
  $("edges").textContent=expected.edges.join(", ");
  $("expected").textContent=expected.width+" × "+expected.height;
  $("expected-content").textContent=label(expected.content);
  $("expected-marker").textContent=label(expected.marker);
  $("undo").disabled=!history.length;measured();
}
function sync(){
  for(const k of keys)$(k).value=applied[k];
  $("status").textContent="Applied geometry";render();
}
for(const k of keys)$(k).addEventListener("input",()=>$("status").textContent="Draft not applied");
$("apply").addEventListener("click",()=>{
  const next={mode:$("mode").value,dir:$("dir").value,i:Number($("i").value),
    b:Number($("b").value),p:Number($("p").value)};
  if(!model(next))return;
  if(JSON.stringify(next)!==JSON.stringify(applied)){history.push(applied);
    if(history.length>20)history.shift();applied=next}
  sync();
});
$("undo").addEventListener("click",()=>{if(history.length){applied=history.pop();sync()}});
$("reset").addEventListener("click",()=>{history=[];applied={...initial};sync()});
const study=new URLSearchParams(location.search).get("study");
if(Object.hasOwn(presets,study))applied={...presets[study]};
sync();
