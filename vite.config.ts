import react from '@vitejs/plugin-react-swc'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

export default async () => {
  const tailwindcss = (await import('@tailwindcss/vite')).default

  return defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@/core': fileURLToPath(new URL('./src/core', import.meta.url)),
        '@/interfaces': fileURLToPath(new URL('./src/interfaces', import.meta.url)),
        '@/presentation': fileURLToPath(new URL('./src/presentation', import.meta.url)),
        '@/utils': fileURLToPath(new URL('./src/utils', import.meta.url)),
        '@/shared': fileURLToPath(new URL('./src/shared', import.meta.url)),
        '@/styles': fileURLToPath(new URL('./src/styles', import.meta.url)),
      },
    },
  })
}
