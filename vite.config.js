import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    modulePreload: false,
    target: ['chrome69', 'safari15'],
    cssTarget: ['chrome69', 'safari15'],
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          icons: ['lucide']
        }
      }
    }
  },
  server: {
    host: '127.0.0.1',
    port: 5173
  }
});
