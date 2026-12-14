import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

const screenTex=()=>tex(640,480,(g,w,h)=>{
  g.fillStyle='#0b1c3a';g.fillRect(0,0,w,h);
  g.fillStyle='#ffd23f';for(let i=0;i<70;i++)g.fillRect((rnd()*80|0)*8,(rnd()*30|0)*8,8,8);
  g.fillStyle='#ff5c39';g.beginPath();g.arc(470,190,70,0,7);g.fill();
  g.fillStyle='#1fbf8f';for(let x=0;x<w;x+=16){const y=300+Math.round(Math.sin(x/70)*3)*16;g.fillRect(x,y,16,h-y)}
  g.fillStyle='#fff';[[0,1,1,1,0],[1,1,1,1,1],[1,0,1,0,1],[1,1,1,1,1],[0,1,0,1,0]].forEach((r,j)=>r.forEach((v,i)=>v&&g.fillRect(150+i*24,210+j*24,24,24)));
  g.font='bold 54px monospace';g.fillText('RETROBOY',40,80);g.font='30px monospace';g.fillText('PRESS START',40,440);
});

const pcbTex=()=>tex(1024,1600,(g,w,h)=>{
  g.fillStyle='#0c6b45';g.fillRect(0,0,w,h);g.strokeStyle='#4fd39a';g.lineWidth=5;
  for(let i=0;i<140;i++){let x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){const d=40+rnd()*150;if(k%2)x+=d*(rnd()>.5?1:-1);else y+=d*(rnd()>.5?1:-1);g.lineTo(x,y);y+=30;x+=30;g.lineTo(x,y)}g.stroke();g.fillStyle='#e8c872';g.beginPath();g.arc(x,y,9,0,7);g.fill()}
  g.fillStyle='#eafff3';g.font='bold 46px monospace';g.fillText('BYTECRAFT  RB-01',80,1530);g.fillText('SULLY',760,90);
});

export function makeDevice(o){
  const P=(c,x={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:.3,clearcoat:1,clearcoatRoughness:.12,...x});
  const shell=P(o.shell,{transparent:true,opacity:o.opacity??.42,roughness:.12,depthWrite:false});
  if(o.front===undefined){o.front=shell.clone();o.front.opacity=o.frontOpacity??shell.opacity*.55}
  const metal=P('#d9dde2',{metalness:1,roughness:.28}),gold=P('#e8c25a',{metalness:1,roughness:.3}),black=P('#111216',{roughness:.45}),btn=P(o.button,{roughness:.22});
  const box=(w,h,d,r,m,x=0,y=0,z=0,p)=>{const b=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,6,r),m);b.position.set(x,y,z);p.add(b);return b};
  const cyl=(r,d,m,x,y,z,p)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d,48),m);c.rotation.x=Math.PI/2;c.position.set(x,y,z);p.add(c);return c};
  const L={back:new THREE.Group(),battery:new THREE.Group(),board:new THREE.Group(),screen:new THREE.Group(),controls:new THREE.Group(),front:new THREE.Group()};
  const D=new THREE.Group();Object.values(L).forEach(g=>D.add(g));
  box(3.4,5.4,.42,.2,shell,0,0,-.27,L.back);
  box(2.1,1.7,.24,.1,metal,0,-1.35,-.24,L.battery);
  box(1.7,.5,.02,.01,P('#ff5c39'),0,-1.35,-.11,L.battery);
  box(3.1,5.05,.07,.03,P('#ffffff',{map:pcbTex(),roughness:.5}),0,0,-.04,L.board);
  box(1.15,.9,.16,.04,metal,-.55,-.2,.06,L.board); box(.7,.7,.14,.03,black,.75,-.35,.05,L.board);
  for(let i=0;i<26;i++)box(.1+rnd()*.22,.08+rnd()*.14,.09,.015,rnd()>.4?black:gold,-1.3+rnd()*2.6,-2.3+rnd()*2.1,.03,L.board);
  for(let i=0;i<14;i++)box(.09,.26,.05,.01,gold,-.9+i*.14,-2.45,.02,L.board);
  box(2.86,2.3,.14,.08,black,0,1.3,.14,L.screen);
  const s=new THREE.Mesh(new THREE.PlaneGeometry(2.46,1.84),new THREE.MeshBasicMaterial({map:screenTex(),toneMapped:false}));s.position.set(0,1.32,.222);L.screen.add(s);
  box(1.05,.34,.2,.07,btn,-.85,-1,.34,L.controls);box(.34,1.05,.2,.07,btn,-.85,-1,.34,L.controls);
  cyl(.3,.22,btn,.62,-1.25,.34,L.controls);cyl(.3,.22,btn,1.18,-.78,.34,L.controls);
  for(const x of[-.3,.3])box(.44,.13,.1,.05,black,x,-2.12,.3,L.controls).rotation.z=.4;
  box(3.4,5.4,.4,.19,o.front??shell,0,0,.14,L.front);
  for(let i=0;i<4;i++)box(.07,.6,.03,.012,black,.75+i*.18,-2.15,.345,L.front).rotation.z=-.5;
  for(const x of[-1.48,1.48])for(const y of[-2.45,2.45])cyl(.09,.05,metal,x,y,.36,L.front);
  L.back.children[0].renderOrder=1;L.front.children[0].renderOrder=2;
  return {D,L};
}

export function stage(canvas,{fov=28,dist=15,exposure=1}={}){
  const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});
  r.setPixelRatio(2);r.setSize(1440,900,false);r.toneMapping=THREE.NeutralToneMapping;r.toneMappingExposure=exposure;
  const S=new THREE.Scene();const pm=new THREE.PMREMGenerator(r);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
  const k=new THREE.DirectionalLight('#fff',2.2);k.position.set(-6,7,9);S.add(k);
  const rim=new THREE.DirectionalLight('#ffd9c2',3);rim.position.set(8,-2,-4);S.add(rim);
  const C=new THREE.PerspectiveCamera(fov,1.6,.1,100);C.position.z=dist;
  return {S,C,draw:()=>r.render(S,C)};
}
