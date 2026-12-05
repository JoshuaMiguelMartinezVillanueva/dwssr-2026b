import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function viteAssets() {
  const isDev = process.env.NODE_ENV !== 'production';
  const viteDevServer = (
    process.env.VITE_DEV_SERVER ||
    'https://symmetrical-pancake-wv94vrrv9r3v97x-5173.app.github.dev'
  ).replace(/\/$/, '');

  if (isDev) {
    return `
    <script type="module" src="${viteDevServer}/@vite/client"></script>
    <script type="module" src="${viteDevServer}/main.js"></script>
    `;
  }

  const manifestPath = path.join(__dirname, '..', '..', 'dist', '.vite', 'manifest.json');

  if (!fs.existsSync(manifestPath)) {
    return '';
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const mainEntry = manifest['main.js'];

  if (!mainEntry) {
    return '';
  }

  let tags = '';

  if (mainEntry.css) {
    mainEntry.css.forEach((cssFile) => {
      tags += `<link rel="stylesheet" href="/${cssFile}">\n`;
    });
  }

  tags += `<script type="module" src="/${mainEntry.file}" defer></script>\n`;
  return tags;
}

export function registerViteHelper(hbs) {
  hbs.registerHelper('viteAssets', () => new hbs.SafeString(viteAssets()));
}