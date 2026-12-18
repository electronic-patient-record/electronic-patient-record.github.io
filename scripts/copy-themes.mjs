// Copy the Lily themes this site offers (src/lib/theme-policy.js) into static/themes, and nothing left from before.
import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
import { offered } from '../src/lib/theme-policy.js';

const require = createRequire(import.meta.url);
const dist = join(dirname(require.resolve('@lilydesignsystem/themes/package.json')), 'dist');
const files = readdirSync(dist).filter((f) => f.endsWith('.css') && offered(f.replace(/\.css$/, '')));
rmSync('static/themes', { recursive: true, force: true });
mkdirSync('static/themes', { recursive: true });
for (const file of files) cpSync(join(dist, file), join('static/themes', file));
console.log(`copied ${files.length} themes`);
