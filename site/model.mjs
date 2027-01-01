export const presets={
  horizontal:{mode:"horizontal-tb",dir:"ltr",i:216,b:148,p:1},
  reverse:{mode:"horizontal-tb",dir:"rtl",i:248,b:176,p:2},
  upright:{mode:"vertical-rl",dir:"ltr",i:216,b:148,p:1},
  opposite:{mode:"vertical-lr",dir:"rtl",i:184,b:120,p:2}
};
export function model(s){
  if(!["horizontal-tb","vertical-rl","vertical-lr"].includes(s.mode)||!["ltr","rtl"].includes(s.dir)||
    ![184,216,248].includes(s.i)||![120,148,176].includes(s.b)||![1,2].includes(s.p))return null;
  const horizontal=s.mode==="horizontal-tb",rtl=s.dir==="rtl";
  const inline=horizontal?(rtl?["right","left"]:["left","right"]):
    (rtl?["bottom","top"]:["top","bottom"]);
  const block=horizontal?["top","bottom"]:s.mode==="vertical-rl"?["right","left"]:["left","right"];
  const edges=[...inline,...block],padding={};
  edges.forEach((side,k)=>padding[side]=[12,24,16,28][k]*s.p);
  const width=horizontal?s.i:s.b,height=horizontal?s.b:s.i;
  const mw=horizontal?20:10,mh=horizontal?10:20;
  const inset={[inline[0]]:8,[block[0]]:14};
  const marker={x:inset.left??width-inset.right-mw,y:inset.top??height-inset.bottom-mh,w:mw,h:mh};
  const content={x:padding.left,y:padding.top,w:width-padding.left-padding.right,
    h:height-padding.top-padding.bottom};
  return {edges,padding,width,height,marker,content};
}
