import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { spawn } from "node:child_process";
import puppeteer from "puppeteer";

const root = process.cwd();
const temp = "/tmp/hero-cube-render";
const frames = path.join(temp, "frames");
fs.rmSync(temp, { recursive: true, force: true });
fs.mkdirSync(frames, { recursive: true });

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
html,body{margin:0;width:512px;height:512px;overflow:hidden;background:transparent}
canvas{display:block;width:512px;height:512px}
</style></head><body><script type="module">
import * as THREE from "/node_modules/three/build/three.module.js";
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36,1,.1,100);
camera.position.set(6.2,5.1,7.1); camera.lookAt(0,0,0);
const renderer = new THREE.WebGLRenderer({alpha:true,antialias:false,preserveDrawingBuffer:true,powerPreference:"default"});
renderer.setPixelRatio(1); renderer.setSize(512,512,false);
renderer.setClearColor("#020a12",0);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;
document.body.appendChild(renderer.domElement);
scene.add(new THREE.AmbientLight(0xffffff,1.15));
const directional=new THREE.DirectionalLight("#d8faff",3.2); directional.position.set(5,7,6); scene.add(directional);
const p1=new THREE.PointLight("#18c9f2",32,12); p1.position.set(-4,1,3); scene.add(p1);
const p2=new THREE.PointLight("#087eae",24,10); p2.position.set(3,-3,-4); scene.add(p2);
const root=new THREE.Group(); scene.add(root);
const SPACING=1.035;
const SCRAMBLE=[
 {axis:"x",layer:1,direction:1},{axis:"y",layer:-1,direction:-1},
 {axis:"z",layer:1,direction:1},{axis:"x",layer:0,direction:-1},
 {axis:"y",layer:1,direction:1},{axis:"z",layer:-1,direction:-1},
 {axis:"x",layer:-1,direction:1},{axis:"y",layer:0,direction:-1}
];
const sequence=[...SCRAMBLE,...[...SCRAMBLE].reverse().map(m=>({...m,direction:-m.direction}))];
const axisVector={x:new THREE.Vector3(1,0,0),y:new THREE.Vector3(0,1,0),z:new THREE.Vector3(0,0,1)};
const dark=new THREE.MeshPhysicalMaterial({color:"#061521",metalness:.72,roughness:.24,clearcoat:1,clearcoatRoughness:.12,emissive:"#062c3a",emissiveIntensity:.58});
function sticker(color){return new THREE.MeshPhysicalMaterial({color,metalness:.34,roughness:.2,clearcoat:1,clearcoatRoughness:.08,emissive:color,emissiveIntensity:.72});}
function materials(x,y,z){return [
 x===1?sticker("#48e5f2"):dark,x===-1?sticker("#159dbd"):dark,
 y===1?sticker("#a0f6ff"):dark,y===-1?sticker("#087f9f"):dark,
 z===1?sticker("#35cce5"):dark,z===-1?sticker("#0b6688"):dark
];}
const geometry=new THREE.BoxGeometry(.94,.94,.94);
const base=[];
for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
 const mesh=new THREE.Mesh(geometry,materials(x,y,z));
 root.add(mesh);
 base.push({mesh,grid:new THREE.Vector3(x,y,z),pos:new THREE.Vector3(x*SPACING,y*SPACING,z*SPACING),ori:new THREE.Quaternion()});
}
function rotationMatrix(move,angle){return new THREE.Matrix4().makeRotationAxis(axisVector[move.axis],angle);}
window.renderFrame=(time)=>{
 const duration=.32;
 const completed=Math.min(Math.floor(time/duration),sequence.length);
 const active=completed<sequence.length?sequence[completed]:null;
 const progress=active?Math.min((time-completed*duration)/duration,1):0;
 const eased=1-Math.pow(1-progress,3);
 const groupRotation=new THREE.Euler(-.28+Math.sin(time*.22)*.025,time*.2,0);
 const globalQ=new THREE.Quaternion().setFromEuler(groupRotation);
 const lift=Math.sin(time*.8)*.07;
 const rendered=base.map(piece=>({grid:piece.grid.clone(),pos:piece.pos.clone(),ori:piece.ori.clone()}));
 for(let n=0;n<completed;n++){
  const move=sequence[n], R=rotationMatrix(move,move.direction*Math.PI/2);
  for(const p of rendered) if(Math.round(p.grid[move.axis])===move.layer){
   p.pos.applyMatrix4(R);
   p.ori.premultiply(new THREE.Quaternion().setFromRotationMatrix(R));
   p.grid.copy(p.pos).divideScalar(SPACING).round();
  }
 }
 const partial=active?rotationMatrix(active,(Math.PI/2)*active.direction*eased):new THREE.Matrix4();
 const partialQ=active?new THREE.Quaternion().setFromRotationMatrix(partial):new THREE.Quaternion();
 for(let i=0;i<base.length;i++){
  const p=rendered[i];
  if(active && Math.round(p.grid[active.axis])===active.layer){
   p.pos.applyMatrix4(partial);
   p.ori.premultiply(partialQ);
  }
  const worldPos=p.pos.clone().applyQuaternion(globalQ); worldPos.y+=lift;
  const worldQ=globalQ.clone().multiply(p.ori);
  base[i].mesh.position.copy(worldPos); base[i].mesh.quaternion.copy(worldQ);
 }
 renderer.render(scene,camera);
};
window.renderFrame(0); window.ready=true;
</script></body></html>`;

const server = http.createServer((req,res)=>{
 const url = new URL(req.url,"http://127.0.0.1:4173");
 const file = path.resolve(root,"."+decodeURIComponent(url.pathname));
 if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(file,(err,data)=>{
  if(err){res.writeHead(404).end(String(err));return;}
  const ext=path.extname(file);
  res.setHeader("Content-Type",ext===".js"?"text/javascript":ext===".html"?"text/html":"application/octet-stream");
  res.end(data);
 });
});
await new Promise(resolve=>server.listen(4173,"127.0.0.1",resolve));
let browser;
try {
 fs.writeFileSync(path.join(root,".hero-cube-render.html"),html);
 browser=await puppeteer.launch({headless:true,args:["--no-sandbox","--disable-setuid-sandbox","--enable-webgl","--ignore-gpu-blocklist","--use-gl=angle","--use-angle=swiftshader","--disable-dev-shm-usage"]});
 const page=await browser.newPage({viewport:{width:512,height:512},deviceScaleFactor:1});
 page.on("console",msg=>{if(msg.type()==="error")console.error("browser:",msg.text());});
 await page.goto("http://127.0.0.1:4173/.hero-cube-render.html",{waitUntil:"networkidle0"});
 await page.waitForFunction("window.ready===true");
 const fps=24,total=sequence.length*.32+1.4,count=Math.ceil(total*fps);
 for(let i=0;i<count;i++){
  await page.evaluate(t=>window.renderFrame(t),i/fps);
  await page.screenshot({path:path.join(frames,String(i).padStart(4,"0")+".png"),omitBackground:true});
 }
 console.log("Rendered",count,"frames");
 const output="/tmp/hero-cube.webm";
 await new Promise((resolve,reject)=>{
  const ff=spawn("ffmpeg",["-y","-loglevel","error","-framerate",String(fps),"-i",path.join(frames,"%04d.png"),"-c:v","libvpx-vp9","-pix_fmt","yuva420p","-b:v","0","-crf","30","-auto-alt-ref","0","-an",output],{stdio:"inherit"});
  ff.on("exit",code=>code===0?resolve():reject(new Error("ffmpeg exited "+code)));
 });
 fs.mkdirSync(path.join(root,"public/videos"),{recursive:true});
 fs.copyFileSync(output,path.join(root,"public/videos/hero-cube.webm"));
 console.log("Saved public/videos/hero-cube.webm");
} finally {
 if(browser) await browser.close();
 server.close();
 fs.rmSync(path.join(root,".hero-cube-render.html"),{force:true});
}
