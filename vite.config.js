import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'aboutus.html'),
        why: resolve(__dirname, 'why-csps.html'),
        admission: resolve(__dirname, 'admission.html'),
        events: resolve(__dirname, 'events.html'),
        gallery: resolve(__dirname, 'gallery.html'),
        downloads: resolve(__dirname, 'downloads.html'),
        contact: resolve(__dirname, 'contactus.html'),
      },
    },
  },
})
