import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('recharts')) return 'charts'
          if (
            id.includes('react-hook-form') ||
            id.includes('yup') ||
            id.includes('@hookform/resolvers')
          ) {
            return 'forms'
          }
          if (id.includes('framer-motion')) return 'motion'
          if (
            id.includes('axios') ||
            id.includes('date-fns') ||
            id.includes('react-icons') ||
            id.includes('react-toastify')
          ) {
            return 'misc'
          }
          if (
            id.includes('react-router-dom') ||
            id.includes('react-dom') ||
            id.includes('/react/')
          ) {
            return 'react'
          }
          return 'vendor'
        },
      },
    },
  },
})
