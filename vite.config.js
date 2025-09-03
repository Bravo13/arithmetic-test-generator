import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // підставте свій репозиторій у BASE, якщо деплоїте на GitHub Pages:
  base: process.env.NODE_ENV === 'production'
    ? '/arithmetic-test-generator/'
    : '/',
  plugins: [
    react()
  ],
  // (за потреби можна додати налаштування дев-сервера тощо)
  server: {
    port: 3000,
    open: true
  }
});