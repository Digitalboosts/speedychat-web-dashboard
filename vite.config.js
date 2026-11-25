import path from 'path';
import checker from 'vite-plugin-checker';
import { loadEnv, defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// ----------------------------------------------------------------------

const PORT = 8080;

const env = loadEnv('all', process.cwd());

export default defineConfig({
  // base: env.VITE_BASE_PATH,
  assetsInclude: ["**/*.JPG", "**/*.jpg"],

  plugins: [
    react(),
    checker({
      // eslint: {
      //   lintCommand: 'eslint "./src/**/*.{js,jsx,ts,tsx}"',
      // },
      overlay: {
        position: 'tl',
        initialIsOpen: false,
      },
    }),
  ],
  resolve: {
    alias: [
      {
        find: /^~(.+)/,
        replacement: path.join(process.cwd(), 'node_modules/$1'),
      },
      {
        find: /^src(.+)/,
        replacement: path.join(process.cwd(), 'src/$1'),
      },
    ],
  },
  server: {
    port: PORT,
    host: true,
    allowedHosts: [
      'https://expedblobstorage.blob.core.windows.net',
      'dev-expedichatdashboard-fxd6d3d7cxapdpgq.centralindia-01.azurewebsites.net',
      'https://app.speedychat.io'
    ],
    proxy: {
      // Proxy blob requests during local development to avoid CORS issues
      '/blob/': {
        target: 'https://expedblobstorage.blob.core.windows.net',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/blob/, ''),
      },
    },
  },  // preview: { port: PORT, host: true },  // preview: { port: PORT, host: true },
});
