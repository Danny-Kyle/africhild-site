'use client';
import {useEffect,useRef,useState} from 'react';
// Decorative background video. Starts only if the visitor allows motion and is not on data saver; always has a pause button.
export default function HeroVideo({src,poster}:{src:string;poster?:string}){
  const ref=useRef<HTMLVideoElement>(null); const [playing,setPlaying]=useState(false);
  useEffect(()=>{
    const v=ref.current; if(!v) return; v.muted=true;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const save=(navigator as Navigator&{connection?:{saveData?:boolean}}).connection?.saveData;
    if(reduce||save) return;
    v.play().then(()=>setPlaying(true)).catch(()=>{});
  },[]);
  function toggle(){const v=ref.current; if(!v) return; if(v.paused){v.play().then(()=>setPlaying(true)).catch(()=>{});}else{v.pause();setPlaying(false);}}
  return <>
    <video ref={ref} src={src} poster={poster||undefined} muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover"/>
    <div className="absolute inset-0 bg-forest/70" aria-hidden="true"/>
    <button type="button" onClick={toggle} aria-label={playing?'Pause background video':'Play background video'} className="absolute bottom-4 right-4 z-10 rounded-full border-2 border-chalk px-4 py-1 text-base text-chalk hover:bg-chalk hover:text-forest">{playing?'Pause':'Play'} video</button>
  </>;
}
