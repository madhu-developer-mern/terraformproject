import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Backend runs on 3000 locally
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000'
    }
  }
});
