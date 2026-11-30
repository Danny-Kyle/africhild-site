const fs = require('fs');
const path = require('path');

// Automatically sync files from root media/ to public/media/ so no manual copying is required
try {
  const mediaDir = path.join(__dirname, 'media');
  const publicMediaDir = path.join(__dirname, 'public', 'media');
  if (fs.existsSync(mediaDir)) {
    if (!fs.existsSync(publicMediaDir)) {
      fs.mkdirSync(publicMediaDir, { recursive: true });
    }
    for (const file of fs.readdirSync(mediaDir)) {
      const src = path.join(mediaDir, file);
      const dest = path.join(publicMediaDir, file);
      if (fs.statSync(src).isFile() && !file.endsWith('.md')) {
        if (!fs.existsSync(dest) || fs.statSync(src).mtimeMs > fs.statSync(dest).mtimeMs) {
          fs.copyFileSync(src, dest);
        }
      }
    }
  }
} catch (e) {
  console.warn('Media sync notice:', e);
}

/** Static export: deployable free on Cloudflare Pages, Netlify, Vercel or GitHub Pages. */
module.exports = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
