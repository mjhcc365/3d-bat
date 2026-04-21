import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      path: 'path-browserify',
    },
  },
  optimizeDeps: {
    include: [
      'jquery',
      'raphael',
      'openfl',
      'three',
      'three-orbitcontrols-ts',
      'dat.gui',
      'jszip',
    ],
  },
  server: {
    port: 5173,
    // 与旧版 webpack 中代理一致；后续用 Node mock 服务监听 5050 即可对接标注保存等接口
    proxy: {
      '/save_annotations': { target: 'http://127.0.0.1:5050', changeOrigin: true },
      '/save_detections': { target: 'http://127.0.0.1:5050', changeOrigin: true },
      '/connect-to-workstation': { target: 'http://127.0.0.1:5050', changeOrigin: true },
      '/predict_rotation': { target: 'http://127.0.0.1:5050', changeOrigin: true },
    },
  },
})
