'use client';

import { useEffect, useRef, useState } from 'react';
import { HERO_VIDEOS, getSessionHeroPair } from '@/lib/sessionMedia';

export default function InlineVideo({
  label = 'AfriChild school programme highlights',
}: {
  label?: string;
}) {
  const [src, setSrc] = useState<string>(HERO_VIDEOS[1]);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setSrc(getSessionHeroPair().secondary);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, [src]);

  return (
    <figure className="overflow-hidden rounded-xl border border-forest/15 bg-ink shadow-lg">
      <video
        ref={videoRef}
        key={src}
        src={encodeURI(src)}
        autoPlay
        muted
        loop
        controls
        playsInline
        preload="metadata"
        aria-label={label}
        className="aspect-video w-full object-cover bg-ink"
      />
    </figure>
  );
}
