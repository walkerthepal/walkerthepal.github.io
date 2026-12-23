import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/', // Served from the root of walkerthepal.github.io
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
})