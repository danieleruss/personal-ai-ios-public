'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { zipSync, strToU8 } = require('fflate');
const root = path.resolve(__dirname, '..');
const files = {};
const roots = ['index.html', 'app.js', 'styles.css', 'ios-appearance.css', 'command-intent.js', 'document-ocr.js', 'photo-intake.js', 'service-worker.js', 'manifest.webmanifest', 'capacitor.config.json', 'package.json', 'package-lock.json', '.gitignore', 'README.md', 'IOS-INSTALLAZIONE.md', 'REVISIONE-FUNZIONALE.md', 'DESIGN-SYSTEM.md', 'WIDGET-IOS.md', 'PERSONAL-AI-CONTINUITA.txt', 'docs', 'icons', 'native', 'scripts', 'tests', 'ios', '.github', 'vendor'];
function add(relative) {
  const full = path.join(root, relative);
  if (fs.lstatSync(full).isSymbolicLink()) throw new Error('Collegamento simbolico escluso: ' + relative);
  if (fs.statSync(full).isDirectory()) {
    for (const entry of fs.readdirSync(full)) {
      if (['public', 'xcuserdata', 'DerivedData'].includes(entry)) continue;
      add(path.join(relative, entry));
    }
  } else {
    if (/\.(?:ipa|p12|mobileprovision)$|(?:^|[/\\])\.env(?:\.|$)/i.test(relative)) throw new Error('File privato escluso: ' + relative);
    files['Personal-AI-iOS/' + relative.split(path.sep).join('/')] = fs.readFileSync(full);
  }
}
for (const relative of roots) add(relative);
files['Personal-AI-iOS/LEGGIMI-PRIMA.txt'] = strToU8('Questo archivio contiene il PROGETTO iOS, non un file .ipa installabile.\nApri IOS-INSTALLAZIONE.md per compilare tramite GitHub Actions e installare da Windows.\nNon contiene foto personali, credenziali Apple o dati del browser.\n');
const output = path.join(root, 'releases', 'Personal-AI-iOS-progetto.zip');
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, zipSync(files, { level: 6 }));
process.stdout.write(output + '\n');
