// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { copyFileSync } from 'node:fs'

// Vercel serves 404.html, with a real 404 status, for unknown addresses.
// A copy of the app there lets the router show its own not-found page.
const notFoundPage = {
  name: 'not-found-page',
  apply: 'build',
  closeBundle() {
    copyFileSync('dist/index.html', 'dist/404.html')
  },
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    notFoundPage,
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
