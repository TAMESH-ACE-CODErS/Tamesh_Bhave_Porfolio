import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    watch: {
      // Cloud-synced / editor-locked source files can crash the Windows file
      // watcher with EBUSY (the resume JPEG did). It is not imported by the
      // app, so the watcher does not need to hold a handle on it.
      ignored: ['**/Tamesh resume.jpeg'],
    },
  },
  build: {
    outDir: 'dist',
  },
});
