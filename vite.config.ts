import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GitHub Pages serves from /<repo>/ by default.
  // Your homepage is configured for: https://.../cv
  base: '/cv/',
  plugins: [react(), tailwindcss()],
})
