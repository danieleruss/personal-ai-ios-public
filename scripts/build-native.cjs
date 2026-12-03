'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { build } = require('esbuild');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const webFiles = ['styles.css', 'ios-appearance.css', 'document-ocr.js', 'command-intent.js', 'app.js', 'photo-intake.js', 'manifest.webmanifest'];

async function main() {
  fs.mkdirSync(output, { recursive: true });
  for (const file of webFiles) fs.copyFileSync(path.join(root, file), path.join(output, file));
  fs.copyFileSync(path.join(root, 'native', 'app-hooks.js'), path.join(output, 'native-app-hooks.js'));
  fs.cpSync(path.join(root, 'icons'), path.join(output, 'icons'), { recursive: true });
  // iOS uses Apple Vision rather than shipping a second OCR engine and models.
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
    .replace(/    <script src="\.\/vendor\/tesseract\/tesseract\.min\.js"><\/script>[\s\S]*?(?=  <\/body>)/,
      '    <script src="native-runtime.js"></script>\n');
  if (!html.includes('native-runtime.js')) throw new Error('Native entry point was not inserted.');
  fs.writeFileSync(path.join(output, 'index.html'), html);
  await build({ entryPoints: [path.join(root, 'native', 'runtime.js')], outfile: path.join(output, 'native-runtime.js'), bundle: true, platform: 'browser', format: 'iife', target: ['safari15'], sourcemap: false });
  process.stdout.write('Bundle iOS creato in dist/ (senza dati personali o dipendenze di sviluppo).\n');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
