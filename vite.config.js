import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    silent: true,
    setupFiles: './src/test/setup.js',
    coverage: {
      provider: 'v8', // or 'istanbul'
      reporter: ['text', 'html'], // html generates the coverage folder
    },
  },
})
