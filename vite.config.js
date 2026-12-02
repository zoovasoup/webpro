import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
const apiProxy = { '/api/': { target: 'http://127.0.0.1:3000', rewrite: path => path.slice(4) } }

export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', proxy: apiProxy },
  preview: { host: '127.0.0.1', proxy: apiProxy },
  build: {
    rolldownOptions: {
      input: ['index.html', 'home.html', 'tracker.html', 'portfolio.html', 'profile.html', 'writeups.html'],
    },
  },
})
