// Simplified particle heart animation.
// This is inspired by the style requested but is not an exact TikTok recreation.

const canvas=document.getElementById("canvas");
const ctx=canvas.getContext("2d");

function resize(){
canvas.width=innerWidth;
canvas.height=innerHeight;
}
addEventListener("resize",resize);
resize();

function heart(t){
return{
x:16*Math.sin(t)**3,
y:-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))
};
}

const particles=[];
const total=5000;
for(let i=0;i<total;i++){
 const a=Math.random()*Math.PI*2;
 const h=heart(a);
 particles.push({
 x:(Math.random()-0.5)*canvas.width*2,
 y:(Math.random()-0.5)*canvas.height*2,
 tx:h.x*18,
 ty:h.y*18,
 r:Math.random()*1.8+0.6,
 d:Math.random()*220
 });
}

let f=0;
function loop(){
f++;
ctx.fillStyle="rgba(0,0,0,.18)";
ctx.fillRect(0,0,canvas.width,canvas.height);
ctx.save();
ctx.translate(canvas.width/2,canvas.height/2);
const b=f>260?1+Math.sin(f*.09)*.04:1;
ctx.scale(b,b);
for(const p of particles){
 if(f>p.d){
  p.x+=(p.tx-p.x)*0.028;
  p.y+=(p.ty-p.y)*0.028;
 }
 ctx.beginPath();
 ctx.fillStyle="rgba(255,105,180,.85)";
 ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
 ctx.fill();
 if(Math.random()<0.002){
  ctx.beginPath();
  ctx.fillStyle="white";
  ctx.arc(p.x+(Math.random()-0.5)*8,p.y+(Math.random()-0.5)*8,1.2,0,Math.PI*2);
  ctx.fill();
 }
}
ctx.restore();
requestAnimationFrame(loop);
}
loop();

function petal(){
const p=document.createElement("div");
p.className="petal";
const s=10+Math.random()*16;
p.style.width=s+"px";
p.style.height=s+"px";
p.style.left=Math.random()*innerWidth+"px";
p.style.animationDuration=(6+Math.random()*6)+"s";
document.body.appendChild(p);
setTimeout(()=>p.remove(),12000);
}
setInterval(petal,180);
