import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

const allowedHosts = [
  '.preview.chatgpt.site',
]

export default defineConfig({
  server: { allowedHosts },
  preview: { allowedHosts },
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'VYRA — Clothing & Sneakers',
        short_name: 'VYRA',
        theme_color: '#111111',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [192, 512].map((size) => ({
          src: '/icon-' + size + '.png',
          sizes: size + 'x' + size,
          type: 'image/png',
          purpose: 'any maskable',
        })),
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 4500000,
        globPatterns: ['**/*.{js,css,html,mp4,webp,woff2,svg,png}'],
      },
    }),
  ],
})
