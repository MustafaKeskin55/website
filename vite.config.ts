import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: isSsrBuild
    ? {
        outDir: 'dist-ssr',
        emptyOutDir: true,
        ssr: 'web-src/entry-server.tsx',
      }
    : {
        outDir: '.',
        emptyOutDir: false,
        rollupOptions: {
          input: 'web-src/main.tsx',
          output: {
            entryFileNames: 'assets/app.js',
            chunkFileNames: 'assets/[name].js',
            assetFileNames: (assetInfo) => {
              if (assetInfo.name && assetInfo.name.endsWith('.css')) {
                return 'assets/app.css';
              }
              return 'assets/[name][extname]';
            },
          },
        },
      },
}));
