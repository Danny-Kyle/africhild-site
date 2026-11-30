import gallery from './gallery.json';
// Fill these in after running the steps in MEDIA.md. An empty string switches that feature off.
export const MEDIA = {
  heroVideo: '/media/Video 2.mp4',   // e.g. '/media/hero.mp4'
  heroPoster: '/media/',  // e.g. '/media/hero-poster.jpg'
  updateVideo: { src: '/media/Edited africhild vid.mp4', poster: '', title: '', captions: '' }, // e.g. src '/media/update-video.mp4'
};
// Written by `npm run media:images`. Add an `alt` description for every photo.
export const GALLERY: { src: string; w: number; h: number; alt: string }[] = gallery;
