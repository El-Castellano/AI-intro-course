import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path must match the GitHub Pages repository name.
// For a project site at https://<user>.github.io/<repo>/, set VITE_BASE=/<repo>/
// (The GitHub Actions workflow sets this automatically from the repo name.)
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
  build: {
    // Keep Three.js in its own chunk so first paint stays light.
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
})
