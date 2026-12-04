"use client";

import { useEffect, useRef, useState } from "react";

// Remove the neutral white photographic matte, not the subject.
// The inner collar area is protected to retain its original white fabric.
const collar = [[.38,.52],[.63,.52],[.64,.565],[.67,.60],[.73,.69],[.80,1],[.18,1],[.20,.73],[.30,.64],[.34,.57]];
function inside(x:number,y:number) {
  let hit=false;
  for(let i=0,j=collar.length-1;i<collar.length;j=i++){
    const [xi,yi]=collar[i], [xj,yj]=collar[j];
    if((yi>y)!==(yj>y) && x<(xj-xi)*(y-yi)/(yj-yi)+xi)hit=!hit;
  }
  return hit;
}
const clamp=(v:number)=>Math.max(0,Math.min(1,v));

export function HeroPortrait({src}:{src:string}) {
  const photo=useRef<HTMLImageElement>(null);
  const canvas=useRef<HTMLCanvasElement>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const img=photo.current,out=canvas.current;
    if(!img||!out)return;
    let disposed=false;
    function render(){
      if(disposed||!img||!out||!img.naturalWidth)return;
      try {
        const w=img.naturalWidth,h=img.naturalHeight,n=w*h;
        out.width=w;out.height=h;
        const ctx=out.getContext("2d",{willReadFrequently:true});
        if(!ctx)return;
        ctx.drawImage(img,0,0,w,h);
        const pixels=ctx.getImageData(0,0,w,h),d=pixels.data;
        const min=new Uint8Array(n),protectedArea=new Uint8Array(n),candidate=new Uint8Array(n),bg=new Uint8Array(n);
        for(let y=0;y<h;y++)for(let x=0;x<w;x++){
          const i=y*w+x,p=i*4,v=Math.min(d[p],d[p+1],d[p+2]);
          min[i]=v;
          if(y/h>=.52 && inside(x/w,y/h))protectedArea[i]=1;
          if(!protectedArea[i]&&v>=180)candidate[i]=1;
        }
        // Flood fill from image boundaries, so white clothing is not keyed out.
        const queue=new Int32Array(n);let first=0,last=0;
        function add(i:number){if(candidate[i]&&!bg[i]){bg[i]=1;queue[last++]=i;}}
        for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}
        for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
        while(first<last){
          const i=queue[first++],x=i%w,y=Math.floor(i/w);
          for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
            if((dx||dy)&&x+dx>=0&&x+dx<w&&y+dy>=0&&y+dy<h)add(i+dy*w+dx);
          }
        }
        // Light gaps between hair strands are also background.
        for(let i=0;i<Math.floor(h*.315)*w;i++){
          const p=i*4;
          if(min[i]>=180&&Math.max(d[p],d[p+1],d[p+2])-min[i]<40)bg[i]=1;
        }
        // Dilate the background by four pixels in each direction.
        const horizontal=new Uint8Array(n),near=new Uint8Array(n);
        for(let y=0;y<h;y++)for(let x=0;x<w;x++){
          const i=y*w+x;
          for(let dx=-4;dx<=4;dx++)if(x+dx>=0&&x+dx<w&&bg[i+dx]){horizontal[i]=1;break;}
        }
        for(let y=0;y<h;y++)for(let x=0;x<w;x++){
          const i=y*w+x;
          for(let dy=-4;dy<=4;dy++)if(y+dy>=0&&y+dy<h&&horizontal[i+dy*w]){near[i]=1;break;}
        }
        for(let i=0;i<n;i++){
          if(protectedArea[i]||!near[i])continue;
          const v=min[i],p=i*4;
          let a=clamp((248-v)/163);
          if(bg[i])a=Math.min(a,clamp((245-v)/65));
          if(bg[i]&&v>=240)a=0;
          // Remove the white matte from semitransparent edge pixels.
          if(a<1){
            for(let channel=0;channel<3;channel++)d[p+channel]=Math.max(0,Math.min(255,(d[p+channel]-248*(1-a))/Math.max(a,.01)));
            d[p+3]=Math.round(255*a);
          }
        }
        ctx.putImageData(pixels,0,0);
        if(!disposed)setReady(true);
      }catch{ /* retain the original photo if canvas is unavailable */ }
    }
    if(img.complete)render();
    else img.addEventListener("load",render,{once:true});
    return()=>{disposed=true;img.removeEventListener("load",render);};
  },[src]);
  return <div className="hero-portrait-matte" data-ready={ready}>
    <img ref={photo} src={src} alt="Portrait of Quan Tran" width="864" height="1184" fetchPriority="high" className="hero-portrait-source"/>
    <canvas ref={canvas} width="864" height="1184" aria-hidden="true" className="hero-portrait-canvas"/>
  </div>;
}
