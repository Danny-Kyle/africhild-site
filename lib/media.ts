import gallery from './gallery.json';

export const MEDIA = {
  heroVideos: ['/media/Video 1.mp4', '/media/Video 2.mp4'],
  heroPoster: '',
  updateVideo: {
    src: '/media/Edited africhild vid.mp4',
    poster: '',
    title: 'The AfriChild Initiative programme in action',
    captions: '',
  },
};

export const GALLERY: { src: string; w: number; h: number; alt: string }[] = gallery;
