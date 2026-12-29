import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// `--mode embed` builds a copy that runs inside a sandboxed frame:
// relative asset paths and in-memory routing instead of real URLs.
export default defineConfig(({ mode }) => ({
  base: mode === 'embed' ? './' : '/',
  plugins: [react(), tailwindcss()],
}))
