import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },

  plugins: [react()],

  base: '/',

  build: {
    cssTarget: ['chrome120', 'firefox120', 'safari17'],
  },
})