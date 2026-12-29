import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        "chithila-transport": resolve(root, 'pages/chithila-transport/index.html'),
        "contact-us": resolve(root, 'pages/contact-us/index.html'),
        "get-a-quote": resolve(root, 'pages/get-a-quote/index.html'),
        "home": resolve(root, 'pages/home/index.html'),
        "services": resolve(root, 'pages/services/index.html'),
      },
    },
  },
})
