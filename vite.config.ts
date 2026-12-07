import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiBaseUrl = (env.VITE_API_BASE_URL || 'http://localhost:8081').replace(/\/+$/, '');
  const apiOrigin = new URL(apiBaseUrl).origin;

  // Vite replaces these variables in index.html at dev/build time.
  process.env.VITE_API_BASE_URL = apiBaseUrl;
  process.env.VITE_API_ORIGIN = apiOrigin;

  return {
    base: './',
    plugins: [{
      name: 'development-csp',
      transformIndexHtml(html) {
        // Vite injects imported CSS as inline styles only during development.
        if (mode === 'development') return html.replace("style-src 'self';", "style-src 'self' 'unsafe-inline';");
        return html;
      },
    }],
    define: {
      'import.meta.env.VITE_API_BASE_URL': JSON.stringify(apiBaseUrl),
    },
  };
});
