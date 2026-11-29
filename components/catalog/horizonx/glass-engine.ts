// @ts-nocheck
// GOAT UI liquid glass engine (own code) - TS port, byte-faithful to the Drive glass4-engine.js.
export interface GlassShape {
  sdf:(px:number,py:number)=>number;
  x0:number;y0:number;x1:number;y1:number;
  et?:number; rimPow?:number; refrRim?:number; refrBase?:number; kR?:number; kB?:number;
  tint?:[number,number,number]; tintMix?:number; frost?:number; frostMix?:number;
  fresPow?:number; fresK?:number; n3K?:number;
  sp1L?:[number,number,number]; sp1Pow?:number; sp1K?:number;
  sp2L?:[number,number,number]; sp2Pow?:number; sp2K?:number;
  rimT?:number; rimB?:number; rimR?:number; rimL?:number; rimW?:number;
  brGlow?:number; brGX?:number; brGY?:number; brGR?:number;
  menK?:number; menD0?:number; menD1?:number; glossK?:number; bezelK?:number; innerGlowK?:number;
  shadowK?:number; shadowDX?:number; shadowDY?:number; shadowBlur?:number;
}
export class GlassSurface {
  W:number; H:number;
  sc:HTMLCanvasElement; s:CanvasRenderingContext2D;
  constructor(w:number,h:number){
    this.W=w; this.H=h;
    this.sc=document.createElement('canvas'); this.sc.width=w; this.sc.height=h;
    this.s=this.sc.getContext('2d')!;
    Spring.version++; // a new surface means the visible canvas was just resized/cleared: wake painters
  }
  resize(w:number,h:number){ this.W=w; this.H=h; this.sc.width=w; this.sc.height=h; }
  blurred(img:HTMLCanvasElement,down:number){
    const {W,H}=this;
    const b=document.createElement('canvas'); b.width=Math.max(2,Math.round(W/down)); b.height=Math.max(2,Math.round(H/down));
    const bc=b.getContext('2d')!; bc.drawImage(img,0,0,b.width,b.height);
    const o=document.createElement('canvas'); o.width=W; o.height=H;
    const oc=o.getContext('2d')!; oc.imageSmoothingEnabled=true; oc.drawImage(b,0,0,W,H);
    return oc.getImageData(0,0,W,H);
  }
  glass4(shape:GlassShape){
    const {W,H,s,sc}=this;
    const {sdf,x0,y0,x1,y1, et=6, rimPow=2.1, refrRim=34, refrBase=6, kR=1.04,kB=0.96,
      tint=[20,20,24], tintMix=0.35, frost=8, frostMix=0.6,
      fresPow=2.6, fresK=0.42, n3K=1.35,
      sp1L=[-0.45,-0.75,0.55], sp1Pow=42, sp1K=0.95, sp2L=[0.55,0.68,0.48], sp2Pow=28, sp2K=0.65,
      rimT=66, rimB=41, rimR=9, rimL=-31, rimW=1.1, brGlow=0, brGX=0, brGY=0, brGR=10,
      menK=-8, menD0=1.2, menD1=4.5, glossK=0, bezelK=0.85, innerGlowK=0.13,
      shadowK=0, shadowDX=0, shadowDY=0, shadowBlur=10}=shape;
    const sharp=s.getImageData(0,0,W,H), blur=this.blurred(sc,frost);
    const out=s.getImageData(0,0,W,H);
    const S=sharp.data, B=blur.data, O=out.data;
    if(shadowK>0){
      const sm=shadowBlur+12;
      for(let py=Math.floor(Math.max(0,y0-sm));py<=Math.min(H-1,Math.ceil(y1+sm));py++)for(let px=Math.floor(Math.max(0,x0-sm));px<=Math.min(W-1,Math.ceil(x1+sm));px++){
        const d=sdf(px-shadowDX,py-shadowDY);
        if(d>=shadowBlur) continue;
        const m=Math.max(0,1-Math.max(0,d)/shadowBlur)*shadowK*(d<0?0.4:1);
        const idx=(py*W+px)*4;
        O[idx]=S[idx]*(1-m); O[idx+1]=S[idx+1]*(1-m); O[idx+2]=S[idx+2]*(1-m);
      }
      s.putImageData(out,0,0);
      const sh2=s.getImageData(0,0,W,H); S.set(sh2.data);
      const bl2=this.blurred(sc,frost); B.set(bl2.data);
    }
    const L1=Math.hypot(...sp1L), l1=[sp1L[0]/L1,sp1L[1]/L1,sp1L[2]/L1];
    const L2=Math.hypot(...sp2L), l2=[sp2L[0]/L2,sp2L[1]/L2,sp2L[2]/L2];
    const sam=(data:Uint8ClampedArray,sx:number,sy:number,ch:number)=>{
      const x0=Math.max(0,Math.min(W-2,Math.floor(sx))), y0=Math.max(0,Math.min(H-2,Math.floor(sy)));
      const fx=Math.min(1,Math.max(0,sx-x0)), fy=Math.min(1,Math.max(0,sy-y0));
      const i00=(y0*W+x0)*4+ch, i10=i00+4, i01=i00+W*4, i11=i01+4;
      return (data[i00]*(1-fx)+data[i10]*fx)*(1-fy)+(data[i01]*(1-fx)+data[i11]*fx)*fy;
    };
    for(let py=Math.floor(Math.max(0,y0));py<=Math.min(H-1,Math.ceil(y1));py++)for(let px=Math.floor(Math.max(0,x0));px<=Math.min(W-1,Math.ceil(x1));px++){
      const d=sdf(px+0.5,py+0.5);
      if(d>=2.2) continue;
      const idx=(py*W+px)*4;
      const depth=Math.max(0,-d);
      const gx=(sdf(px+1.5,py+0.5)-sdf(px-1.5,py+0.5))*0.5;
      const gy=(sdf(px+0.5,py+1.5)-sdf(px+0.5,py-1.5))*0.5;
      const gl=Math.hypot(gx,gy)||1;
      const nx=gx/gl, ny=gy/gl;
      const edgeFactor=Math.min(1,Math.max(0,depth/et));
      const rimSlope=Math.pow(1-edgeFactor,rimPow);
      const n2x=nx*rimSlope, n2y=ny*rimSlope;
      const baseRefract=refrRim*rimSlope+refrBase*(1-edgeFactor);
      const sr=sam(S,px-n2x*baseRefract*kR,py-n2y*baseRefract*kR,0);
      const sg=sam(S,px-n2x*baseRefract,py-n2y*baseRefract,1);
      const sb2=sam(S,px-n2x*baseRefract*kB,py-n2y*baseRefract*kB,2);
      const fr=sam(B,px-n2x*baseRefract,py-n2y*baseRefract,0), fg=sam(B,px-n2x*baseRefract,py-n2y*baseRefract,1), fb=sam(B,px-n2x*baseRefract,py-n2y*baseRefract,2);
      const fm=frostMix*Math.min(1,Math.max(0,(depth-2)/6));
      let rr_=sr*(1-fm)+fr*fm, gg=sg*(1-fm)+fg*fm, bb=sb2*(1-fm)+fb*fm;
      rr_=rr_*(1-tintMix)+tint[0]*tintMix; gg=gg*(1-tintMix)+tint[1]*tintMix; bb=bb*(1-tintMix)+tint[2]*tintMix;
      const men=Math.exp(-Math.pow((depth-(menD0+menD1)/2)/((menD1-menD0)/2),2))*(0.35+0.65*Math.abs(ny));
      rr_+=menK*men; gg+=menK*men; bb+=menK*men;
      const n3x=n2x*n3K, n3y=n2y*n3K;
      const n3z=Math.sqrt(Math.max(0.02,1-n3x*n3x-n3y*n3y));
      const nl=Math.hypot(n3x,n3y,n3z);
      const Nx=n3x/nl, Ny=n3y/nl, Nz=n3z/nl;
      const fres=Math.pow(1-Nz,fresPow)*fresK;
      rr_+=255*fres; gg+=255*fres; bb+=255*fres;
      const h1x=l1[0], h1y=l1[1], h1z=l1[2]+1, h1l=Math.hypot(h1x,h1y,h1z);
      const d1=(Nx*h1x+Ny*h1y+Nz*h1z)/h1l;
      const s1=Math.pow(Math.max(0,d1),sp1Pow)*sp1K*(0.15+0.85*Math.abs(nx));
      const h2x=l2[0], h2y=l2[1], h2z=l2[2]+1, h2l=Math.hypot(h2x,h2y,h2z);
      const d2=(Nx*h2x+Ny*h2y+Nz*h2z)/h2l;
      const s2=Math.pow(Math.max(0,d2),sp2Pow)*sp2K*(0.15+0.85*Math.abs(nx));
      rr_+=255*(s1+s2); gg+=255*(s1+s2); bb+=255*(s1+s2);
      const rimDir=rimT*(1-Math.min(1,Math.abs(nx)*1.4))*Math.max(0,-ny)+rimB*Math.max(0,ny)+rimL*Math.max(0,-nx)+rimR*Math.max(0,nx);
      const brg=brGlow>0?brGlow*255*Math.exp(-(Math.pow(px-brGX,2)+Math.pow(py-brGY,2))/(brGR*brGR)):0;
      const rimBand=Math.exp(-Math.pow((d+0.5)/rimW,2))*(d<0.4?1:0);
      // Law 3: crisp 1px outer razor bezel (stronger top-left) + soft inner meniscus reflection (3-6px inset)
      const bezel=Math.exp(-Math.pow((d+0.35)/0.65,2))*bezelK*(0.55+0.45*Math.max(0,-ny))*(0.85+0.15*Math.max(0,-nx));
      const innerGlow=Math.exp(-Math.pow((depth-4)/2.2,2))*innerGlowK*(0.45+0.55*Math.max(0,-ny));
      if(glossK>0){ const gl2=glossK*Math.max(0,-ny)*Math.exp(-Math.max(0,depth-2)/et); rr_+=255*gl2*0.2; gg+=255*gl2*0.2; bb+=255*gl2*0.2; }
      const cov=Math.min(1,Math.max(0,(0.2-d)/1.2));
      const rimAdd=rimDir*rimBand+brg+255*bezel+255*innerGlow;
      rr_=S[idx]*(1-cov)+rr_*cov+rimAdd;
      gg=S[idx+1]*(1-cov)+gg*cov+rimAdd;
      bb=S[idx+2]*(1-cov)+bb*cov+rimAdd;
      O[idx]=Math.min(255,Math.max(0,rr_)); O[idx+1]=Math.min(255,Math.max(0,gg)); O[idx+2]=Math.min(255,Math.max(0,bb));
    }
    s.putImageData(out,0,0);
  }
}
export function sdfRR(cx:number,cy:number,hw:number,hh:number,r:number){
  return function(px:number,py:number){
    const dx=Math.max(Math.abs(px-cx)-(hw-r),0), dy=Math.max(Math.abs(py-cy)-(hh-r),0);
    return Math.hypot(dx,dy)-r;
  };
}
export function sdfCirc(cx:number,cy:number,r:number){ return function(px:number,py:number){ return Math.hypot(px-cx,py-cy)-r; }; }
export function roundRectPath(c:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,r:number){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }

// Drive material recipes (verbatim from GOAT UI Liquid Glass, camera-toolbar_v6.html)
// Reference-lens recipes (Bandi 2026-11-29): near-clear lens over a black stage, sharp bright rim,
// strong edge refraction, inner highlight, soft drop shadow.
export const CAP={tint:[14,16,22] as [number,number,number],tintMix:0.10,frost:1.5,frostMix:0.10,et:14,rimPow:1.8,refrRim:52,refrBase:5,
  fresPow:2.2,fresK:0.22,sp1K:1.1,sp2K:0.7,bezelK:1.25,innerGlowK:0.30,
  rimT:200,rimB:120,rimL:110,rimR:120,rimW:1.2,menK:-2,menD0:2,menD1:6,
  shadowK:0.5,shadowDX:0,shadowDY:10,shadowBlur:28};
export const CAP_SEL={...CAP,tint:[255,255,255] as [number,number,number],tintMix:0.06,frostMix:0.04,refrRim:62,rimT:255,rimB:170,rimL:150,rimR:160,rimW:1.5,innerGlowK:0.38};
export const CAP_STRIP={...CAP,tint:[6,7,10] as [number,number,number],tintMix:0.82,frostMix:0.7,frost:3,refrRim:18,refrBase:2,rimT:150,rimB:70,rimL:60,rimR:70,rimW:1.0,sp1K:0.35,sp2K:0.25,fresK:0.08,innerGlowK:0.12,bezelK:0.9,menK:-4,menD0:1,menD1:3.5,shadowK:0.35};
export const LIME='rgb(125,211,252)';
export const WHITE='rgb(246,247,248)';

// Spring (semi-implicit Euler), same feel as the camera toolbar (Kowalski gesture rules).
export class Spring {
  x:number; v=0; target:number; K=210; C=24;
  private static all=new Set<Spring>();
  static version=0; // bumped on every retarget: lets painters sleep when nothing moved
  constructor(x:number){ this.x=x; this.target=x; Spring.all.add(this); }
  set(t:number,keepVelocity=true){ if(t!==this.target){ this.target=t; Spring.version++; } if(!keepVelocity) this.v=0; }
  static get anyActive(){ for(const s of Spring.all) if(!s.settled) return true; return false; }
  step(dt:number){ const a=-this.K*(this.x-this.target)-this.C*this.v; this.v+=a*dt; this.x+=this.v*dt;
    if(Math.abs(this.x-this.target)<0.001&&Math.abs(this.v)<0.02){ this.x=this.target; this.v=0; return true; } return false; }
  get settled(){ return this.x===this.target && this.v===0; }
}
export const REDUCED=typeof window!=='undefined'&&window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)').matches:false;

// Black graphic stage (Bandi 2026-11-29): black field + bold colourful shapes so the lens refracts something real. No purple.
export function paintProBackdrop(s:CanvasRenderingContext2D,W:number,H:number){
  // Black graphic stage (Bandi 2026-11-29 reference): a black field with bold
  // colourful line and flat shapes so the lens refracts something real.
  // Same stage in every theme; no purple or violet.
  s.fillStyle = "#050506"; s.fillRect(0, 0, W, H);
  const sz = Math.max(70, Math.min(190, H * 0.95));
  const lw = Math.max(4, sz * 0.045);
  s.lineCap = "round"; s.lineJoin = "round";
  const arch = (cx: number, cy: number, r: number, col: string) => {
    s.strokeStyle = col; s.lineWidth = lw;
    s.beginPath(); s.moveTo(cx - r, cy + r * 1.4); s.lineTo(cx - r, cy); s.arc(cx, cy, r, Math.PI, 0); s.lineTo(cx + r, cy + r * 1.4); s.stroke();
  };
  const bolt = (cx: number, cy: number, k: number) => {
    const pts = [[-0.5, -0.1], [0.05, -1], [0.1, -0.4], [0.55, -0.55], [0.05, 0.9], [-0.02, 0.2]];
    s.beginPath(); pts.forEach(([x, y], i) => (i ? s.lineTo(cx + x * k, cy + y * k) : s.moveTo(cx + x * k, cy + y * k))); s.closePath();
    s.fillStyle = "#ffffff"; s.fill(); s.strokeStyle = "#38bdf8"; s.lineWidth = lw * 0.9; s.stroke();
  };
  const wedge = (cx: number, cy: number, k: number) => {
    const cols = ["#f97316", "#facc15", "#fb923c"];
    cols.forEach((c, i) => {
      s.beginPath(); s.moveTo(cx - k * 0.1 + i * k * 0.22, cy + k * 0.8); s.lineTo(cx + k * 0.25 + i * k * 0.22, cy - k * 0.7); s.lineTo(cx + k * 0.55 + i * k * 0.22, cy + k * 0.8); s.closePath();
      s.fillStyle = c; s.fill();
    });
  };
  const rainbow = (cx: number, cy: number, r: number) => {
    ["#facc15", "#fb7185", "#22d3ee", "#f97316"].forEach((c, i) => { s.strokeStyle = c; s.lineWidth = lw * 1.4; s.beginPath(); s.arc(cx, cy, r - i * lw * 1.7, Math.PI, 0); s.stroke(); });
  };
  const wave = (cx: number, cy: number, k: number) => {
    s.strokeStyle = "#34d399"; s.lineWidth = lw; s.beginPath();
    for (let i = 0; i <= 24; i++) { const x = cx - k + (i / 24) * k * 2, y = cy + Math.sin(i * 0.9) * k * 0.18; i ? s.lineTo(x, y) : s.moveTo(x, y); }
    s.stroke();
  };
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const step = sz * 1.15;
  let kind = 0;
  for (let x = -sz * 0.2; x < W + sz * 0.5; x += step, kind++) {
    const cy = H * (0.25 + rnd() * 0.55);
    const cx = x + rnd() * sz * 0.4;
    switch (kind % 6) {
      case 0: arch(cx, cy - sz * 0.15, sz * 0.5, "#fb7185"); arch(cx, cy - sz * 0.15, sz * 0.34, "#fb7185"); arch(cx, cy - sz * 0.15, sz * 0.18, "#fb7185"); break;
      case 1: bolt(cx, cy, sz * 0.55); break;
      case 2: wedge(cx, cy, sz * 0.7); break;
      case 3: rainbow(cx, cy + sz * 0.3, sz * 0.5); break;
      case 4: wave(cx, cy, sz * 0.55); bolt(cx + sz * 0.5, cy - sz * 0.1, sz * 0.3); break;
      default: arch(cx, cy, sz * 0.4, "#38bdf8"); arch(cx, cy, sz * 0.26, "#ffffff"); break;
    }
  }
  // fade the artwork to the stage black at the canvas edges so no rectangle shows on the black stage
  const fx=Math.min(W*0.2,60), fy=Math.min(H*0.3,40);
  const lg=(x0:number,y0:number,x1:number,y1:number,rx:number,ry:number,rw:number,rh:number)=>{const g=s.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#050506');g.addColorStop(1,'rgba(5,5,6,0)');s.fillStyle=g;s.fillRect(rx,ry,rw,rh);};
  lg(0,0,fx,0,0,0,fx,H); lg(W,0,W-fx,0,W-fx,0,fx,H); lg(0,0,0,fy,0,0,W,fy); lg(0,H,0,H-fy,0,H-fy,W,fy);
}

