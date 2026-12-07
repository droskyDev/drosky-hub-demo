import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/drosky-hub-demo/',
  plugins: [react()],
})
