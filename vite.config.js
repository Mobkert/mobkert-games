import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => {
  let outDir = 'docs';
  return {
    base: command === 'build' ? '/mobkert-games/' : '/',
    server: {
      port: 5180,
      strictPort: true,
      watch: {
        ignored: ['**/docs/**'],
      },
    },
    plugins: [
      {
        name: 'github-pages-nojekyll',
        apply: 'build',
        configResolved(config) {
          outDir = config.build.outDir;
        },
        closeBundle() {
          writeFileSync(resolve(outDir, '.nojekyll'), '');
        },
      },
    ],
  };
});
