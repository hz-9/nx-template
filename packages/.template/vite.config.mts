/// <reference types="vitest" />
import { resolve } from 'path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  build: {
    outDir: 'lib',
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: '<package-name>',
      formats: ['cjs', 'es'],
      fileName(format) {
        return format === 'es' ? 'index.mjs' : 'index.js';
      },
    },
    sourcemap: true,
    rollupOptions: {
      external: [],
    },
  },
  plugins: [
    dts({
      tsconfigPath: resolve(__dirname, 'tsconfig.json'),
      outDir: 'lib',
    }),
  ],
  test: {
    globals: true,
    environment: 'node',
  },
});
