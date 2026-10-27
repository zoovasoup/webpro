import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: ['index.html', 'home.html', 'tracker.html', 'portfolio.html', 'profile.html', 'writeups.html'],
    },
  },
})
