const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/logical-axis-specimen/";
const known=new Set(fs.readdirSync(root,{recursive:true}).filter(p=>fs.statSync(path.join(root,p)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":u.pathname.startsWith(prefix)?
    u.pathname.slice(prefix.length):"";
  const ok=known.has(file);if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function journey(browser,url,width,motion){
  const ctx=await browser.newContext({viewport:{width,height:850},
    hasTouch:width<=390,reducedMotion:motion});
  const page=await ctx.newPage(),errors=[],outside=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",route=>{
    const req=route.request();
    if(req.url().startsWith(url)&&req.method()==="GET")return route.continue();
    outside.push(req.url());return route.abort();
  });
  const l=id=>page.locator("#"+id),eq=async(id,v)=>assert.equal(await l(id).textContent(),v);
  async function fit(){assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)}
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);await fit();
    for(const image of await page.locator("main img").all()){
      await image.evaluate(e=>e.decode());assert.ok(await image.evaluate(e=>e.naturalWidth>0));
    }
  }
  const maps={
    "horizontal-tb/ltr":[2,1,3,0],"horizontal-tb/rtl":[2,0,3,1],
    "vertical-rl/ltr":[0,2,1,3],"vertical-rl/rtl":[1,2,0,3],
    "vertical-lr/ltr":[0,3,1,2],"vertical-lr/rtl":[1,3,0,2]
  };
  async function verify(mode,dir,i,b,p){
    const order=maps[mode+"/"+dir],logical=[12,24,16,28].map(x=>x*p);
    const pad=order.map(k=>logical[k]),[top,right,bottom,left]=pad;
    const [w,h]=mode==="horizontal-tb"?[i,b]:[b,i],cw=w-left-right,ch=h-top-bottom;
    const [mw,mh]=mode==="horizontal-tb"?[20,10]:[10,20],offsets=order.map(k=>[8,null,14,null][k]);
    const mx=offsets[3]===null?w-mw-offsets[1]:offsets[3];
    const my=offsets[0]===null?h-mh-offsets[2]:offsets[0];
    await page.waitForFunction(({mode,dir,w,h})=>{
      const e=document.getElementById("box"),c=getComputedStyle(e),r=e.getBoundingClientRect();
      return c.writingMode===mode&&c.direction===dir&&r.width===w&&r.height===h&&
        document.getElementById("match")?.textContent==="Native geometry matches";
    },{mode,dir,w,h});
    const actual=await l("box").evaluate(e=>{
      const c=getComputedStyle(e),r=e.getBoundingClientRect();
      const pos=id=>{const q=document.getElementById(id).getBoundingClientRect();
        return [q.x-r.x,q.y-r.y,q.width,q.height]};
      return {size:[r.width,r.height],padding:[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft],
        content:pos("content"),marker:pos("marker")};
    });
    assert.deepEqual(actual.size,[w,h]);assert.deepEqual(actual.padding,pad.map(x=>x+"px"));
    assert.deepEqual(actual.content,[left,top,cw,ch]);assert.deepEqual(actual.marker,[mx,my,mw,mh]);
    await eq("expected",w+" × "+h);await eq("actual",w+" × "+h);
    await eq("physical",pad.join(", "));await eq("actual-marker",[mx,my,mw,mh].join(", "));
    await eq("actual-content",[left,top,cw,ch].join(", "));await fit();
  }
  await page.goto(url+"bench.html");await verify("horizontal-tb","ltr",216,148,1);
  await l("dir").focus();await page.keyboard.press("End");
  await eq("status","Draft not applied");await verify("horizontal-tb","ltr",216,148,1);
  if(width<=390)await l("apply").tap();else await l("apply").click();
  await verify("horizontal-tb","rtl",216,148,1);
  for(const mode of ["vertical-rl","vertical-lr"]){
    await l("mode").selectOption(mode);await l("apply").click();await verify(mode,"rtl",216,148,1);
    await l("dir").selectOption("ltr");await l("apply").click();await verify(mode,"ltr",216,148,1);
    await l("dir").selectOption("rtl");await l("apply").click();await verify(mode,"rtl",216,148,1);
  }
  await l("i").selectOption("248");await l("b").selectOption("176");await l("p").selectOption("2");
  await l("apply").click();await verify("vertical-lr","rtl",248,176,2);
  await l("undo").click();await verify("vertical-lr","rtl",216,148,1);
  await l("reset").click();await verify("horizontal-tb","ltr",216,148,1);
  await page.goto(url+"work.html");await page.locator('a[href="bench.html?study=opposite"]').click();
  await page.waitForURL(url+"bench.html?study=opposite");await verify("vertical-lr","rtl",184,120,2);
  assert.equal((await page.goto(url+"missing")).status(),404);await fit();
  assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,
    args:["--no-sandbox"]});
  try{const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])for(const motion of ["reduce","no-preference"])
      await journey(browser,url,width,motion);
    console.log("Eight native logical axis journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
