import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/fjellverk/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        gear: resolve(__dirname, 'gear.html'),
        story: resolve(__dirname, 'story.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
