import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/GPU-calculator/',
  plugins: [react()],
  // Dev and preview listen on IPv4 loopback only (GHSA-p4f5-76q4-ffq7).
  server: {
    host: '127.0.0.1',
  },
  preview: {
    host: '127.0.0.1',
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
