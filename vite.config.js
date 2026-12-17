import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(process.cwd(), 'index.html'),
        drive: resolve(process.cwd(), 'drive.html'),
        editor: resolve(process.cwd(), 'editor.html'),
        signin: resolve(process.cwd(), 'signin.html'),
        signinRoute: resolve(process.cwd(), 'signin/index.html'),
        settings: resolve(process.cwd(), 'settings.html')
      }
    }
  }
});
