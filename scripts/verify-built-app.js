/**
 * Verifies the built app contains all required UI and behavior.
 * Run after `npm run build`. Does not require a browser.
 */

import { readFileSync, existsSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');

function checkDist() {
  if (!existsSync(distDir)) {
    console.error('dist/ not found. Run: npm run build');
    return false;
  }
  return true;
}

function getHtml() {
  const p = join(distDir, 'index.html');
  return existsSync(p) ? readFileSync(p, 'utf8') : '';
}

function getJsBundle() {
  const assetsDir = join(distDir, 'assets');
  if (!existsSync(assetsDir)) return '';
  const jsFile = readdirSync(assetsDir).find(f => f.endsWith('.js'));
  return jsFile ? readFileSync(join(assetsDir, jsFile), 'utf8') : '';
}

const checks = [
  ['dist folder exists', () => existsSync(distDir)],
  ['index.html exists', () => existsSync(join(distDir, 'index.html'))],
  ['Label "Enter Your Name" present', () => getHtml().includes('Enter Your Name')],
  ['Input placeholder "Type your name here"', () => getHtml().includes('Type your name here')],
  ['Button "Greet" present', () => getHtml().includes('Greet') && getHtml().includes('greet-btn')],
  ['Greeting output element present', () => getHtml().includes('greeting-output')],
  ['Animation container present', () => getHtml().includes('animation-container')],
  ['JS contains greeting logic', () => {
    const js = getJsBundle();
    return js.includes('Hello') && js.includes('greeting');
  }],
  ['JS contains animation logic', () => {
    const js = getJsBundle();
    return js.includes('playRandom') || js.includes('confetti') || js.includes('burst');
  }],
];

let failed = 0;
if (!checkDist()) process.exit(1);

for (const [name, fn] of checks) {
  try {
    if (fn()) {
      console.log(`  ✓ ${name}`);
    } else {
      console.log(`  ✗ ${name}`);
      failed++;
    }
  } catch (e) {
    console.log(`  ✗ ${name} (error: ${e.message})`);
    failed++;
  }
}

if (failed > 0) {
  console.error('\nSome verifications failed.');
  process.exit(1);
}
console.log('\nAll verifications passed.');
