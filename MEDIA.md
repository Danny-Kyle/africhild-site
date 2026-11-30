# Adding videos and photos

Raw camera files are far too big for a website. Compress them first, then keep the small versions in `public/media/`. Do **not** commit the originals.

Original files go in `media-originals/` (already in `.gitignore`). Keep a backup of them somewhere else.

## Budgets

| Item | Target |
|---|---|
| Photo | about 150 to 400 KB each (1400 px wide WebP) |
| Hero background video | 3 to 5 MB, 8 to 12 seconds, no sound |
| Click-to-play video | under 25 MB if possible; hard limit 50 MB (GitHub blocks files over 100 MB) |

## 1. Install the tools (both free)

- **ffmpeg** (video): macOS `brew install ffmpeg`, Ubuntu `sudo apt install ffmpeg`, Windows `winget install ffmpeg`. Or use the free HandBrake app: 720p, quality RF 28, tick "Web Optimized", remove the audio track for the hero video.
- **sharp** (photos): already in `package.json`. Run `npm install`.

## 2. Photos (carousel on the Updates page)

1. Put the originals in `media-originals/photos/`. JPEG, PNG, WebP and TIFF work. Export iPhone HEIC photos as JPEG first.
2. Run `npm run media:images`. Each photo is resized, converted to WebP and saved in `public/media/gallery/`. Camera metadata, including GPS location, is removed.
3. Open `lib/gallery.json` and write a short, factual `alt` description for every photo. The launch check fails until all are filled in.
4. Re-running the command keeps existing `alt` text.

## 3. Videos

Run these from the project root. Replace the input file names.

Hero background (silent, 12 seconds, 720p):

```bash
ffmpeg -i media-originals/hero-source.mp4 -t 12 -vf "scale=-2:720,fps=24" -an -c:v libx264 -crf 30 -preset slow -profile:v main -pix_fmt yuv420p -movflags +faststart public/media/hero.mp4
ffmpeg -ss 1 -i public/media/hero.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 4 public/media/hero-poster.jpg
```

Click-to-play video (with sound, 720p):

```bash
ffmpeg -i media-originals/big-video.mp4 -vf "scale=-2:720" -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart public/media/update-video.mp4
ffmpeg -ss 2 -i public/media/update-video.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 4 public/media/update-poster.jpg
```

- `-movflags +faststart` lets the video start playing before it has fully downloaded.
- If the source is already 720p or smaller, delete `scale=-2:720,` (or `-vf "scale=-2:720"`) so it is not enlarged.
- If the result is still over 25 MB, trim it with `-t` or raise `-crf` (28 to 30 gives a smaller file).
- To keep a long video short, cut it with `-ss 00:00:10 -t 60` before `-i`.

## 4. Switch it on

Edit `lib/media.ts`:

```ts
export const MEDIA = {
  heroVideo: '/media/hero.mp4',
  heroPoster: '/media/hero-poster.jpg',
  updateVideo: { src: '/media/update-video.mp4', poster: '/media/update-poster.jpg', title: 'Short description of the video', captions: '' },
};
```

Leave a value as `''` to switch that feature off. Photos appear automatically once `lib/gallery.json` has entries.

## 5. Check and publish

```bash
npm run dev          # look at Home and Updates
npm run build:prod   # fails on missing files, oversized media, missing alt text or poster
git add -A && git commit -m "Add media" && git push
```

## Notes

- The hero video does not auto-play for visitors who ask their device to reduce motion or use data saver, and it has a Pause button.
- The click-to-play video downloads nothing until someone presses play.
- Add a captions file (`.vtt`) and set `captions` for any video with speech.
- Only publish photos and video of children that you have written consent to publish.
- Replacing a file with the same name can show the old version for a while because browsers cache it. Use a new file name for a changed version.
