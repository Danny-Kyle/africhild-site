export const HERO_VIDEOS = ['/media/Video 1.mp4', '/media/Video 2.mp4'] as const;

let pickedIndex: number | null = null;

export function getSessionHeroPair(): { hero: string; secondary: string } {
  if (pickedIndex === null) {
    pickedIndex = Math.random() < 0.5 ? 0 : 1;
  }
  return {
    hero: HERO_VIDEOS[pickedIndex],
    secondary: HERO_VIDEOS[1 - pickedIndex],
  };
}
