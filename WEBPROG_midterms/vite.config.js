import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/IT252_WEBPROG_PORTFOLIO/',
  plugins: [react(), tailwindcss()],
})
