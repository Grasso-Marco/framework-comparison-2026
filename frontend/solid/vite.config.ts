import solid from '@solidjs/vite-plugin'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [solid()],
  server: {
    port: 3004,
    strictPort: true, // fail instead of switching to another port
    fs: { allow: ['..'] }, // allows importing the shared SCSS from frontend/shared
  },
})