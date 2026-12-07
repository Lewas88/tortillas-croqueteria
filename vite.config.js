import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  base: '/tortillas-croqueteria/',
  plugins: [react()],
  server: {
    historyApiFallback: true,
  }
})
