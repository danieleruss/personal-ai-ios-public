const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const xcode = require('xcode');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('iOS target embeds a WidgetKit extension and shares a private App Group', () => {
  const project = read('ios/App/App.xcodeproj/project.pbxproj');
  const appEntitlements = read('ios/App/App.entitlements');
  const widgetEntitlements = read('ios/App/WidgetExtension/WidgetExtension.entitlements');
  assert.match(project, /PersonalAIWidgetExtension/);
  assert.match(project, /com\.apple\.product-type\.app-extension/);
  assert.match(project, /Embed App Extensions/);
  assert.match(project, /WidgetExtension\/WidgetExtension\.entitlements/);
  assert.match(appEntitlements, /group\.it\.personalai\.memo/);
  assert.match(widgetEntitlements, /group\.it\.personalai\.memo/);
  const parsed = xcode.project(path.join(root, 'ios/App/App.xcodeproj/project.pbxproj'));
  parsed.parseSync();
  const targets = Object.values(parsed.hash.project.objects.PBXNativeTarget).filter(target => target.name);
  assert.deepEqual(targets.map(target => target.name).sort(), ['App', 'PersonalAIWidgetExtension']);
  assert.equal(targets.find(target => target.name === 'App').buildPhases.filter(phase => phase.comment === 'Embed App Extensions').length, 1);
});

test('widget provides Home and Lock Screen families, redacts details, and has a completion AppIntent', () => {
  const widget = read('ios/App/WidgetExtension/PersonalAIWidget.swift');
  const intent = read('ios/App/WidgetExtension/PersonalAIWidgetIntents.swift');
  assert.match(widget, /\.systemSmall/);
  assert.match(widget, /\.systemMedium/);
  assert.match(widget, /\.accessoryInline/);
  assert.match(widget, /\.accessoryCircular/);
  assert.match(widget, /\.accessoryRectangular/);
  assert.match(widget, /privacySensitive\(\)/);
  assert.match(widget, /CompletePersonalAIReminderIntent/);
  assert.match(intent, /struct CompletePersonalAIReminderIntent: AppIntent/);
  assert.match(intent, /personalAI\.widget\.pendingCompletions/);
  assert.match(intent, /reloadTimelines/);
});

test('native launch migrates already-saved tasks into the widget snapshot', () => {
  const runtime = read('native/runtime.js');
  const appHooks = read('native/app-hooks.js');
  assert.match(runtime, /'app\.js', 'native-app-hooks\.js', 'photo-intake\.js'/);
  assert.match(runtime, /window\.PersonalAIApp\.persistState\(\);\s*await flushState\(\);/);
  assert.match(runtime, /predates widgets[\s\S]*already-restored task list to the App Group/);
  assert.match(appHooks, /native\.persistState\(buildSavedState\(\)\)/);
});
