import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    // Extra hostnames (e.g. a preview domain) are supplied through the
    // PREVIEW_ALLOWED_HOSTS environment variable, never hard-coded here.
    allowedHosts: (process.env.PREVIEW_ALLOWED_HOSTS || '')
      .split(',')
      .map((host) => host.trim())
      .filter(Boolean),
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
})
