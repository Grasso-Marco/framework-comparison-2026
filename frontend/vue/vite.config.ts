import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3002,
    strictPort: true, // fail instead of switching to another port
    fs: { allow: ['..'] }, // allows importing the shared SCSS from frontend/shared
  },
})
