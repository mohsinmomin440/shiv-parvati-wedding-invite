import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative asset paths, so the build works on GitHub Pages (sub-folder) and on any other host
  base: './',
  plugins: [react(), tailwindcss()],
});
