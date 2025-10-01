import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['unidyllic-adelaide-unhonied.ngrok-free.dev']
  }
})
