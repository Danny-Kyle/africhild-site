const colors = require('./colors.config');

module.exports = {
  content: ['./app/**/*.tsx', './components/**/*.tsx', './lib/**/*.ts'],
  theme: {
    extend: {
      colors,
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        body: ['"Source Sans 3 Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
