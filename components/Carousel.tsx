'use client';
import {useRef} from 'react';
type Img={src:string;w:number;h:number;alt:string};
// Scroll-snap carousel: swipe on phones, arrow buttons and arrow keys on desktop. Images load lazily.
export default function Carousel({images,label}:{images:Img[];label:string}){
  const r=useRef<HTMLUListElement>(null);
  const go=(d:number)=>{const el=r.current; if(!el) return; const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches; el.scrollBy({left:d*el.clientWidth*0.8,behavior:reduce?'auto':'smooth'});};
  const b='absolute top-1/2 z-10 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full bg-forest text-xl text-chalk hover:bg-ink';
  return <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
    <ul ref={r} tabIndex={0} aria-label={`${label}, scroll sideways`} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:thin]">
      {images.map(i=><li key={i.src} className="w-[85%] shrink-0 snap-center md:w-[60%]">
        <img src={i.src} width={i.w} height={i.h} alt={i.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded object-cover"/></li>)}
    </ul>
    <button type="button" aria-label="Previous photos" onClick={()=>go(-1)} className={`${b} left-2`}><span aria-hidden="true">‹</span></button>
    <button type="button" aria-label="Next photos" onClick={()=>go(1)} className={`${b} right-2`}><span aria-hidden="true">›</span></button>
  </div>;
}
