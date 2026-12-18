import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // The site is served from the domain root (https://abdulwasayyy.github.io/),
  // so the base path is '/'. A project site (username.github.io/repo) would need '/repo/'.
  base: '/',
  plugins: [react(), tailwindcss()],
})
