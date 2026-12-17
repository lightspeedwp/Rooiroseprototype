import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.join(projectRoot, 'src', 'assets');

// Figma Make exposes imported images as virtual `figma:asset/<hash>.<ext>`
// modules. The files themselves live in src/assets, so resolve the virtual id
// to the matching local file for regular Vite builds.
function figmaAsset(): Plugin {
  const prefix = 'figma:asset/';
  return {
    name: 'figma-asset',
    enforce: 'pre',
    resolveId(id) {
      if (!id.startsWith(prefix)) return null;
      const name = id.slice(prefix.length).split('?')[0];
      const file = path.resolve(assetsDir, name);
      const relative = path.relative(assetsDir, file);
      if (relative.startsWith('..') || path.isAbsolute(relative)) {
        throw new Error(`[figma-asset] "${id}" resolves outside src/assets`);
      }
      if (!existsSync(file)) {
        throw new Error(`[figma-asset] "${id}" not found at ${file}`);
      }
      return file;
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    figmaAsset(),
    react(),
    tailwindcss(),
  ],
  
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  
  build: {
    target: 'es2015',
    minify: 'esbuild',
    sourcemap: false,
  },
});
