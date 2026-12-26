import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' sprawia, że gotowa strona działa z dowolnego folderu (GitHub Pages, hosting przez FTP).
export default defineConfig({ base: './', plugins: [react()] });
