'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const ios = path.join(root, 'ios', 'App');
const run = (file, args) => execFileSync(process.execPath, [file, ...args], { cwd: root, stdio: 'inherit' });
const cap = path.join(root, 'node_modules', '@capacitor', 'cli', 'bin', 'capacitor');

run(path.join(__dirname, 'build-native.cjs'), []);
if (!fs.existsSync(path.join(ios, 'App.xcodeproj'))) run(cap, ['add', 'ios', '--packagemanager', 'SPM']);
run(cap, ['sync', 'ios']);

const app = path.join(ios, 'App');
const delegatePath = path.join(app, 'AppDelegate.swift');
const marker = '// PERSONAL AI NATIVE BRIDGE - generated from native/ios/PersonalAIPlugin.swift';
const delegate = fs.readFileSync(delegatePath, 'utf8').split(marker)[0].trimEnd();
const bridgeFiles = ['PersonalAIPlugin.swift', 'PersonalAIEventStore.swift'];
fs.writeFileSync(delegatePath, delegate + '\n\n' + marker + '\n' +
  bridgeFiles.map(file => fs.readFileSync(path.join(root, 'native', 'ios', file), 'utf8')).join('\n'));
const storyboard = path.join(app, 'Base.lproj', 'Main.storyboard');
fs.writeFileSync(storyboard, fs.readFileSync(storyboard, 'utf8').replace('customClass="CAPBridgeViewController" customModule="Capacitor"', 'customClass="MainViewController" customModule="App"'));
// Current Capacitor templates create the controller in SceneDelegate rather
// than instantiating Main.storyboard. Both entry points must use our subclass.
const scenePath = path.join(app, 'SceneDelegate.swift');
fs.writeFileSync(scenePath, fs.readFileSync(scenePath, 'utf8').replace('rootViewController = CAPBridgeViewController()', 'rootViewController = MainViewController()'));

const descriptions = {
  NSCalendarsFullAccessUsageDescription: 'Sincronizza gli eventi del calendario Personal AI in entrambe le direzioni.',
  NSRemindersFullAccessUsageDescription: 'Sincronizza scadenze e completamenti della lista Personal AI in entrambe le direzioni.',
  NSAlarmKitUsageDescription: 'Personal AI usa le sveglie di sistema per i promemoria che scegli di ricevere come sveglia.',
  NSCameraUsageDescription: 'Scatta foto di documenti e appunti da conservare nel tuo archivio personale.',
  NSLocationWhenInUseUsageDescription: 'Confronta la posizione con i luoghi scelti quando usi Personal AI.',
  NSLocationAlwaysAndWhenInUseUsageDescription: 'Avvisa quando entri nel raggio dei luoghi scelti, anche quando Personal AI è chiusa. La posizione non viene inviata ai nostri server.',
  NSPhotoLibraryUsageDescription: 'Scegli soltanto le foto e le pagine da aggiungere al tuo archivio.',
  NSPhotoLibraryAddUsageDescription: 'Salva una foto solo quando scegli di esportarla.',
  NSMicrophoneUsageDescription: 'Detta promemoria, note e domande senza scrivere.',
  NSSpeechRecognitionUsageDescription: 'Trasforma le frasi dettate in promemoria e note. iOS può usare i servizi Apple quando il riconoscimento sul dispositivo non è disponibile.'
};
const infoPath = path.join(app, 'Info.plist');
let info = fs.readFileSync(infoPath, 'utf8');
for (const [key, value] of Object.entries(descriptions)) {
  if (!info.includes('<key>' + key + '</key>')) info = info.replace(/<\/dict>\s*<\/plist>\s*$/, '\t<key>' + key + '</key>\n\t<string>' + value + '</string>\n</dict>\n</plist>\n');
}
info = info.replace('<string>en</string>', '<string>it</string>');
if (!info.includes('ITSAppUsesNonExemptEncryption')) info = info.replace(/<\/dict>\s*<\/plist>\s*$/, '\t<key>ITSAppUsesNonExemptEncryption</key>\n\t<false/>\n</dict>\n</plist>\n');
if (!info.includes('<key>NSSupportsLiveActivities</key>')) info = info.replace(/<\/dict>\s*<\/plist>\s*$/, '\t<key>NSSupportsLiveActivities</key>\n\t<true/>\n</dict>\n</plist>\n');
fs.writeFileSync(infoPath, info);
fs.copyFileSync(path.join(root, 'native', 'assets', 'icon-1024.png'), path.join(app, 'Assets.xcassets', 'AppIcon.appiconset', 'AppIcon-512@2x.png'));
const brand = path.join(app, 'Assets.xcassets', 'Brand.imageset');
fs.mkdirSync(brand, { recursive: true });
fs.copyFileSync(path.join(root, 'native', 'assets', 'icon-1024.png'), path.join(brand, 'brand.png'));
fs.writeFileSync(path.join(brand, 'Contents.json'), JSON.stringify({ images: [{ filename: 'brand.png', idiom: 'universal' }], info: { author: 'xcode', version: 1 } }, null, 2));
fs.copyFileSync(path.join(root, 'native', 'ios', 'LaunchScreen.storyboard'), path.join(app, 'Base.lproj', 'LaunchScreen.storyboard'));

// Include the required privacy declarations in the application resource phase.
fs.copyFileSync(path.join(root, 'native', 'ios', 'PrivacyInfo.xcprivacy'), path.join(app, 'PrivacyInfo.xcprivacy'));
const projectPath = path.join(ios, 'App.xcodeproj', 'project.pbxproj');
let project = fs.readFileSync(projectPath, 'utf8');
if (!project.includes('PrivacyInfo.xcprivacy in Resources')) {
  project = project.replace('/* Begin PBXBuildFile section */', '/* Begin PBXBuildFile section */\n\t\tAA1100000000000000000001 /* PrivacyInfo.xcprivacy in Resources */ = {isa = PBXBuildFile; fileRef = AA1100000000000000000002 /* PrivacyInfo.xcprivacy */; };');
  project = project.replace('/* Begin PBXFileReference section */', '/* Begin PBXFileReference section */\n\t\tAA1100000000000000000002 /* PrivacyInfo.xcprivacy */ = {isa = PBXFileReference; lastKnownFileType = text.xml; path = PrivacyInfo.xcprivacy; sourceTree = "<group>"; };');
  project = project.replace('504EC3131FED79650016851F /* Info.plist */,', '504EC3131FED79650016851F /* Info.plist */,\n\t\t\t\tAA1100000000000000000002 /* PrivacyInfo.xcprivacy */,');
  project = project.replace(/(isa = PBXResourcesBuildPhase;[\s\S]*?files = \()/, '$1\n\t\t\t\tAA1100000000000000000001 /* PrivacyInfo.xcprivacy in Resources */,');
}
fs.writeFileSync(projectPath, project);
run(path.join(__dirname, 'prepare-widget.cjs'), []);
process.stdout.write('Progetto iOS aggiornato: permessi, bridge nativo, icona e privacy.\n');
