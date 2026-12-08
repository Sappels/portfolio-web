import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// cv.html (which shows the phone number) is built only with `npm run build:cv`,
// for scripts/make-cv.py, and never deployed.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        ...(mode === 'cv' ? { cv: resolve(import.meta.dirname, 'cv.html') } : {}),
        it: resolve(import.meta.dirname, 'it/index.html'),
      },
    },
  },
}))
