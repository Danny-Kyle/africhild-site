'use client';

import { useEffect, useRef, useState } from 'react';

const HERO_VIDEOS = [
  '/media/Video 1.mp4',
  '/media/Video 2.mp4',
];

export default function HeroVideo({ src: initialSrc, poster }: { src?: string; poster?: string }) {
  const [src, setSrc] = useState(initialSrc || HERO_VIDEOS[0]);
  const [playing, setPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Choose one of the 2 videos at random on page load
    const picked = HERO_VIDEOS[Math.floor(Math.random() * HERO_VIDEOS.length)];
    setSrc(picked);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [src]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        key={src}
        src={encodeURI(src)}
        poster={poster || undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Dark overlay ensuring high text readability for hero typography */}
      <div className="absolute inset-0 bg-forest/75" aria-hidden="true" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause background video' : 'Play background video'}
        className="absolute bottom-4 right-4 z-20 rounded-full border border-chalk/60 bg-forest/70 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-chalk hover:bg-forest hover:border-chalk transition cursor-pointer"
      >
        {playing ? 'Pause' : 'Play'} video
      </button>
    </>
  );
}
