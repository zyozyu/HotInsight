import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// 管理端本地开发端口
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5174,
  },
})
