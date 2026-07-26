import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    // Cloudflare Pages serve melhor com assets inline pequenos
    assetsInlineLimit: 4096,
  },
})
