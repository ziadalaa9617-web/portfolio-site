import { defineConfig } from 'vite';
import { site } from './src/data/portfolio.js';

const escape = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  plugins: [{
    name: 'portfolio-head',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const { seo, name } = site;
        return html.replace('<!-- portfolio-head -->', [
          `<title>${escape(seo.title)}</title>`,
          `<meta name="description" content="${escape(seo.description)}" />`,
          `<meta property="og:title" content="${escape(seo.title)}" />`,
          `<meta property="og:description" content="${escape(seo.description)}" />`,
          `<meta property="og:site_name" content="${escape(name)}" />`,
          `<meta property="og:image" content="${seo.image}" />`,
          `<meta property="og:image:alt" content="${escape(seo.imageAlt)}" />`,
          '<meta property="og:type" content="website" />',
          '<meta property="og:locale" content="en_US" />',
          `<link rel="icon" type="image/svg+xml" href="${seo.icon}" />`,
        ].join('\n    '));
      },
    },
  }],
});
