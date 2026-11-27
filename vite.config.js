import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        materi: resolve(__dirname, 'materi.html'),
        video: resolve(__dirname, 'video.html'),
        quiz: resolve(__dirname, 'quiz.html'),
      },
    },
  },
  server: {
    port: 3000
  }
});
