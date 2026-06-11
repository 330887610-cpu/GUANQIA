import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // 如果部署到 GitHub Pages，把下面改成你的仓库名
  // 例如仓库名是 "level-designer-portfolio"，就改成 '/level-designer-portfolio/'
  base: '/GUANQIA/',
})
