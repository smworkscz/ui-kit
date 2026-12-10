import { cpSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true, // Generate .d.ts files
  splitting: true,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom'], // Exclude React from the bundle
  minify: true,
  treeshake: true,
  async onSuccess() {
    cpSync('src/fonts', 'dist/fonts', { recursive: true });
    // Kit používá hooky a DOM, v Next.js App Routeru musí být klientský. Volba `banner`
    // nestačí, rollup treeshake direktivu zahodí. Řádek navíc posune i sourcemapu (`;`).
    for (const file of readdirSync('dist')) {
      if (!/\.(m?js)$/.test(file)) continue;
      const path = `dist/${file}`;
      const code = readFileSync(path, 'utf8');
      if (code.startsWith("'use client'")) continue;
      writeFileSync(path, `'use client';\n${code}`);
      try {
        const map = JSON.parse(readFileSync(`${path}.map`, 'utf8'));
        map.mappings = `;${map.mappings}`;
        writeFileSync(`${path}.map`, JSON.stringify(map));
      } catch {
        // bez sourcemapy
      }
    }
  },
});
