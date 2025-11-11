import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import path from 'path';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const cssInteropFiles = /node_modules\/react-native-css-interop\/.*\.[jt]sx?$/;

export default defineConfig({
  plugins: [
    react({
      babel: {
        presets: ['nativewind/babel'],
      },
      include: [/\.[tj]sx?$/, cssInteropFiles],
      exclude: [/node_modules\/(?!react-native-css-interop)/],
    }),
    vanillaExtractPlugin(),
  ],
  resolve: {
    alias: [
      { find: '@/ui', replacement: path.resolve(__dirname, 'components', 'ui') },
      {
        find: /^react-native$/,
        replacement: path.resolve(__dirname, 'src/shims/react-native-web.ts'),
      },
      {
        find: 'react-native/Libraries/Utilities/codegenNativeComponent',
        replacement: path.resolve(__dirname, 'src/shims/codegenNativeComponent.tsx'),
      },
    ],
    extensions: [
      '.web.tsx',
      '.web.ts',
      '.web.jsx',
      '.web.js',
      '.ts',
      '.tsx',
      '.mjs',
      '.cjs',
      '.js',
      '.jsx',
      '.json',
    ],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: { '.js': 'jsx' },
    },
  },
});
