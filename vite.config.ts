import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Subdiretório utilizado pelo GitHub Pages.
  base: '/mvp-roamly-front/',
})
