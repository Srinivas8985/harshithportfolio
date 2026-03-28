import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['@react-three/fiber', '@react-three/drei', 'three', '@tsparticles/react', '@tsparticles/slim'],
  },
  server: {
    // Explicitly forcing a fresh cache behavior locally
    force: true,
  }
})
