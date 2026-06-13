import { defineConfig } from 'vite'

// Use dynamic import for ESM-only plugin to avoid require/ESM interop issues
export default defineConfig(async () => {
  const reactPlugin = (await import('@vitejs/plugin-react')).default
  return {
    plugins: [reactPlugin()],
    server: { port: 5173 }
  }
})
