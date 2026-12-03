const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const vendor = path.join(root, 'vendor', 'tesseract');
const core = path.join(vendor, 'core');
const lang = path.join(vendor, 'lang');
fs.mkdirSync(core, { recursive: true });
fs.mkdirSync(lang, { recursive: true });

const copies = [
  ['node_modules/tesseract.js/dist/tesseract.min.js', 'vendor/tesseract/tesseract.min.js'],
  ['node_modules/tesseract.js/dist/worker.min.js', 'vendor/tesseract/worker.min.js'],
  ['node_modules/tesseract.js/dist/tesseract.min.js.LICENSE.txt', 'vendor/tesseract/LICENSE-tesseract-js.txt'],
  ['node_modules/tesseract.js-core/tesseract-core-lstm.wasm.js', 'vendor/tesseract/core/tesseract-core-lstm.wasm.js'],
  ['node_modules/tesseract.js-core/tesseract-core-lstm.wasm', 'vendor/tesseract/core/tesseract-core-lstm.wasm'],
  ['node_modules/tesseract.js-core/LICENSE', 'vendor/tesseract/core/LICENSE-tesseract-core.txt'],
  ['node_modules/@tesseract.js-data/ita/4.0.0_best_int/ita.traineddata.gz', 'vendor/tesseract/lang/ita.traineddata.gz'],
  ['node_modules/@tesseract.js-data/ita/README.md', 'vendor/tesseract/lang/NOTICE-ita.md'],
  ['node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz', 'vendor/tesseract/lang/eng.traineddata.gz'],
  ['node_modules/@tesseract.js-data/eng/README.md', 'vendor/tesseract/lang/NOTICE-eng.md']
];

for (const [source, target] of copies) {
  const from = path.join(root, source);
  const to = path.join(root, target);
  if (!fs.existsSync(from)) throw new Error(`Risorsa OCR mancante: ${source}`);
  fs.copyFileSync(from, to);
}

process.stdout.write('Risorse OCR italiane/inglesi copiate in vendor/tesseract.\n');
