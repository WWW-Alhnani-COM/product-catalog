import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // للنشر على GitHub Pages، عدّل قاعدة المسار
  base: '/product-catalog', // استخدم اسم مستودع GitHub الخاص بك
})