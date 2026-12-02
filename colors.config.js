/**
 * CENTRALIZED SITE COLOR THEME
 * ---------------------------------------------------------------------------
 * Change any hex code in PALETTE below and rebuild/restart to update that
 * color everywhere across the website.
 */
const PALETTE = {
  navy: '#001523',  // Primary dark background, headers, headings, borders
  gold: '#D4AF37',  // Accent color, primary buttons, active indicators, focus rings
  white: '#FFFFFF', // Main page background and light text on dark surfaces
  black: '#0A0E12', // Primary body copy and dark media frames
  tint: '#EEF3F7',  // Soft light-navy tint for alternating page sections
};

module.exports = {
  ...PALETTE,
  // Semantic aliases used across pages and components
  forest: PALETTE.navy,
  sun: PALETTE.gold,
  chalk: PALETTE.white,
  ink: PALETTE.black,
  mist: PALETTE.tint,
  leaf: PALETTE.navy,
};
