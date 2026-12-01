import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function collectDistFiles(dir: string, rootDir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectDistFiles(fullPath, rootDir));
    } else if (entry.isFile()) {
      const relative = path.relative(rootDir, fullPath).split(path.sep).join('/');
      if (relative !== 'sw.js') {
        files.push(`/${relative}`);
      }
    }
  }

  return files;
}

function offlinePrecachePlugin(): Plugin {
  let outDir = 'dist';

  return {
    name: 'offline-precache-manifest',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const swPath = path.join(outDir, 'sw.js');
      if (!fs.existsSync(swPath)) {
        return;
      }

      const assetUrls = ['/', ...collectDistFiles(outDir, outDir).sort()];
      const hash = createHash('sha256')
        .update(
          assetUrls
            .map((url) => {
              if (url === '/') return '/';
              const filePath = path.join(outDir, url.slice(1));
              const stat = fs.statSync(filePath);
              return `${url}:${stat.size}`;
            })
            .join('|'),
        )
        .digest('hex')
        .slice(0, 12);

      const rawSw = fs.readFileSync(swPath, 'utf8');
      const compiledSw = rawSw
        .replace('__CACHE_VERSION__', `chandigarh-guide-${hash}`)
        .replace('/* __PRECACHE_URLS__ */ []', JSON.stringify(assetUrls, null, 2));

      fs.writeFileSync(swPath, compiledSw, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), offlinePrecachePlugin()],
  build: {
    sourcemap: false,
  },
});
