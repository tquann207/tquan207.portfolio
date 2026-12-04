"use client";

import { useEffect } from "react";

export function HomeMotion() {
  useEffect(()=>{
    const home=document.querySelector<HTMLElement>(".portfolio-dark");
    if(!home) return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0;
    const update=()=>{
      frame=0;
      const max=document.documentElement.scrollHeight-window.innerHeight;
      home.style.setProperty("--reading-progress", String(max>0 ? Math.min(1,Math.max(0,window.scrollY/max)) : 0));
    };
    const scroll=()=>{if(!frame)frame=requestAnimationFrame(update);};
    update();
    window.addEventListener("scroll",scroll,{passive:true});
    window.addEventListener("resize",scroll);
    const animations:Animation[]=[];
    let observer:IntersectionObserver|undefined;
    if(!reduced.matches && "IntersectionObserver" in window){
      observer=new IntersectionObserver((entries)=>{
        for(const entry of entries){
          if(!entry.isIntersecting)continue;
          observer?.unobserve(entry.target);
          if(reduced.matches || typeof entry.target.animate!=="function")continue;
          animations.push(entry.target.animate([{opacity:.15,transform:"translateY(15px)"},{opacity:1,transform:"translateY(0)"}],{duration:580,easing:"cubic-bezier(.22,.8,.2,1)"}));
        }
      },{threshold:.12});
      home.querySelectorAll(".dark-section-header, .skill-group, .about-copy, .leadership-story, .awards-list, .footer-top").forEach(node=>observer?.observe(node));
    }
    const stopMotion=()=>{if(reduced.matches){observer?.disconnect();animations.forEach(animation=>animation.cancel());}};
    reduced.addEventListener("change",stopMotion);
    return ()=>{window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll);reduced.removeEventListener("change",stopMotion);if(frame)cancelAnimationFrame(frame);observer?.disconnect();animations.forEach(animation=>animation.cancel());};
  },[]);
  return null;
}
