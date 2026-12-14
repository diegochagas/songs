import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The app is published to GitHub Pages at https://diegochagas.github.io/songs/,
// so assets must be served from /songs/ and `npm run deploy` publishes build/.
export default defineConfig({
  base: '/songs/',
  plugins: [react()],
  build: { outDir: 'build' },
  test: { environment: 'jsdom' },
});
