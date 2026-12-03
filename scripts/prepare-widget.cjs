'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const projectPath = path.join(root, 'ios', 'App', 'App.xcodeproj', 'project.pbxproj');
let project = fs.readFileSync(projectPath, 'utf8');
const id = n => 'A220' + String(n).padStart(20, '0');

if (!project.includes('/* PersonalAIWidgetExtension */ = {isa = PBXNativeTarget;')) {
  const addSection = (name, contents) => {
    const sectionName = name.replace(/ section$/, '');
    const end = `/* End ${sectionName} section */`;
    if (!project.includes(end)) {
      project = project.replace('/* Begin PBXBuildFile section */', `/* Begin ${sectionName} section */\n${contents}\n/* End ${sectionName} section */\n/* Begin PBXBuildFile section */`);
      return;
    }
    project = project.replace(end, contents + '\n' + end);
  };

  addSection('PBXBuildFile section', `
		${id(1)} /* PersonalAIWidget.swift in Sources */ = {isa = PBXBuildFile; fileRef = ${id(11)} /* PersonalAIWidget.swift */; };
		${id(2)} /* PersonalAIWidgetIntents.swift in App Sources */ = {isa = PBXBuildFile; fileRef = ${id(12)} /* PersonalAIWidgetIntents.swift */; };
		${id(3)} /* PersonalAIWidgetIntents.swift in Widget Sources */ = {isa = PBXBuildFile; fileRef = ${id(12)} /* PersonalAIWidgetIntents.swift */; };
		${id(4)} /* PersonalAIWidgetExtension.appex in Embed App Extensions */ = {isa = PBXBuildFile; fileRef = ${id(13)} /* PersonalAIWidgetExtension.appex */; settings = {ATTRIBUTES = (CodeSignOnCopy, RemoveHeadersOnCopy, ); }; };
`);

  addSection('PBXContainerItemProxy section', `
		${id(50)} /* PBXContainerItemProxy */ = {isa = PBXContainerItemProxy; containerPortal = 504EC2FC1FED79650016851F /* Project object */; proxyType = 1; remoteGlobalIDString = ${id(40)}; remoteInfo = PersonalAIWidgetExtension; };
`);

  addSection('PBXCopyFilesBuildPhase section', `
		${id(30)} /* Embed App Extensions */ = {isa = PBXCopyFilesBuildPhase; buildActionMask = 2147483647; dstPath = ""; dstSubfolderSpec = 13; files = (${id(4)} /* PersonalAIWidgetExtension.appex in Embed App Extensions */, ); name = "Embed App Extensions"; runOnlyForDeploymentPostprocessing = 0; };
`);

  addSection('PBXFileReference section', `
		${id(11)} /* PersonalAIWidget.swift */ = {isa = PBXFileReference; lastKnownFileType = sourcecode.swift; path = PersonalAIWidget.swift; sourceTree = "<group>"; };
		${id(12)} /* PersonalAIWidgetIntents.swift */ = {isa = PBXFileReference; lastKnownFileType = sourcecode.swift; path = PersonalAIWidgetIntents.swift; sourceTree = "<group>"; };
		${id(13)} /* PersonalAIWidgetExtension.appex */ = {isa = PBXFileReference; explicitFileType = wrapper.app-extension; includeInIndex = 0; path = PersonalAIWidgetExtension.appex; sourceTree = BUILT_PRODUCTS_DIR; };
		${id(14)} /* Widget Info.plist */ = {isa = PBXFileReference; lastKnownFileType = text.plist.xml; path = Info.plist; sourceTree = "<group>"; };
		${id(15)} /* WidgetExtension.entitlements */ = {isa = PBXFileReference; lastKnownFileType = text.plist.entitlements; path = WidgetExtension.entitlements; sourceTree = "<group>"; };
		${id(16)} /* App.entitlements */ = {isa = PBXFileReference; lastKnownFileType = text.plist.entitlements; path = App.entitlements; sourceTree = "<group>"; };
`);

  addSection('PBXFrameworksBuildPhase section', `
		${id(32)} /* Widget Frameworks */ = {isa = PBXFrameworksBuildPhase; buildActionMask = 2147483647; files = (); runOnlyForDeploymentPostprocessing = 0; };
`);

  const appEntitlements = `				${id(16)} /* App.entitlements */`;
  project = project.replace('504EC3131FED79650016851F /* Info.plist */,', '504EC3131FED79650016851F /* Info.plist */,\n' + appEntitlements + ',');
  project = project.replace('504EC3041FED79650016851F /* App.app */,', '504EC3041FED79650016851F /* App.app */,\n\t\t\t\t' + id(13) + ' /* PersonalAIWidgetExtension.appex */,');
  addSection('PBXGroup section', `
		${id(20)} /* WidgetExtension */ = {isa = PBXGroup; children = (${id(11)} /* PersonalAIWidget.swift */, ${id(12)} /* PersonalAIWidgetIntents.swift */, ${id(14)} /* Widget Info.plist */, ${id(15)} /* WidgetExtension.entitlements */, ); path = WidgetExtension; sourceTree = "<group>"; };
`);
  project = project.replace('504EC3061FED79650016851F /* App */,', '504EC3061FED79650016851F /* App */,\n\t\t\t\t' + id(20) + ' /* WidgetExtension */,');

  addSection('PBXNativeTarget section', `
		${id(40)} /* PersonalAIWidgetExtension */ = {isa = PBXNativeTarget; buildConfigurationList = ${id(41)} /* Build configuration list for PBXNativeTarget "PersonalAIWidgetExtension" */; buildPhases = (${id(31)} /* Widget Sources */, ${id(32)} /* Widget Frameworks */, ); buildRules = (); dependencies = (); name = PersonalAIWidgetExtension; productName = PersonalAIWidgetExtension; productReference = ${id(13)} /* PersonalAIWidgetExtension.appex */; productType = "com.apple.product-type.app-extension"; };
`);
  project = project.replace('504EC3031FED79650016851F /* App */,\n\t\t\t);', '504EC3031FED79650016851F /* App */,\n\t\t\t\t' + id(40) + ' /* PersonalAIWidgetExtension */,\n\t\t\t);');
  if (!project.includes(id(40) + ' = {CreatedOnToolsVersion')) {
    project = project.replace(/(504EC3031FED79650016851F = \{[^}]*ProvisioningStyle = Automatic;\s*\};)/, '$1\n\t\t\t\t' + id(40) + ' = {CreatedOnToolsVersion = 16.0; ProvisioningStyle = Automatic; };');
  }
  const appTargetStart = project.indexOf('504EC3031FED79650016851F /* App */ = {');
  const appTargetEnd = project.indexOf('\n\t\t};', appTargetStart) + '\n\t\t};'.length;
  if (appTargetStart < 0 || appTargetEnd < 0) throw new Error('Target iOS App non trovato nel progetto Xcode.');
  let appTarget = project.slice(appTargetStart, appTargetEnd);
  appTarget = appTarget.replace('504EC3021FED79650016851F /* Resources */,', '504EC3021FED79650016851F /* Resources */, ' + id(30) + ' /* Embed App Extensions */,');
  appTarget = appTarget.replace('dependencies = (\n\t\t\t);', 'dependencies = (' + id(51) + ' /* PBXTargetDependency */, );');
  project = project.slice(0, appTargetStart) + appTarget + project.slice(appTargetEnd);

  addSection('PBXProject section', '');
  project = project.replace('504EC3031FED79650016851F /* App */,\n\t\t\t);', '504EC3031FED79650016851F /* App */,\n\t\t\t\t' + id(40) + ' /* PersonalAIWidgetExtension */,\n\t\t\t);');
  addSection('PBXSourcesBuildPhase section', `
		${id(31)} /* Widget Sources */ = {isa = PBXSourcesBuildPhase; buildActionMask = 2147483647; files = (${id(1)} /* PersonalAIWidget.swift in Sources */, ${id(3)} /* PersonalAIWidgetIntents.swift in Widget Sources */, ); runOnlyForDeploymentPostprocessing = 0; };
`);
  project = project.replace('504EC3081FED79650016851F /* AppDelegate.swift in Sources */,', '504EC3081FED79650016851F /* AppDelegate.swift in Sources */,\n\t\t\t\t' + id(2) + ' /* PersonalAIWidgetIntents.swift in App Sources */,');
  addSection('PBXTargetDependency section', `
		${id(51)} /* PBXTargetDependency */ = {isa = PBXTargetDependency; target = ${id(40)} /* PersonalAIWidgetExtension */; targetProxy = ${id(50)} /* PBXContainerItemProxy */; };
`);

  const widgetSettings = debug => `buildSettings = { CODE_SIGN_ENTITLEMENTS = WidgetExtension/WidgetExtension.entitlements; CODE_SIGN_STYLE = Automatic; CURRENT_PROJECT_VERSION = 22; GENERATE_INFOPLIST_FILE = NO; INFOPLIST_FILE = WidgetExtension/Info.plist; IPHONEOS_DEPLOYMENT_TARGET = 17.0; MARKETING_VERSION = 2.2; PRODUCT_BUNDLE_IDENTIFIER = it.personalai.memo.widget; PRODUCT_NAME = PersonalAIWidgetExtension; SKIP_INSTALL = YES; SWIFT_VERSION = 5.0; TARGETED_DEVICE_FAMILY = "1,2"; APPLICATION_EXTENSION_API_ONLY = YES; ${debug ? 'SWIFT_ACTIVE_COMPILATION_CONDITIONS = DEBUG;' : ''} };`;
  addSection('XCBuildConfiguration section', `
		${id(42)} /* Widget Debug */ = {isa = XCBuildConfiguration; ${widgetSettings(true)} name = Debug; };
		${id(43)} /* Widget Release */ = {isa = XCBuildConfiguration; ${widgetSettings(false)} name = Release; };
`);
  addSection('XCConfigurationList section', `
		${id(41)} /* Build configuration list for PBXNativeTarget "PersonalAIWidgetExtension" */ = {isa = XCConfigurationList; buildConfigurations = (${id(42)} /* Widget Debug */, ${id(43)} /* Widget Release */, ); defaultConfigurationIsVisible = 0; defaultConfigurationName = Release; };
`);

  project = project.replace(/PRODUCT_BUNDLE_IDENTIFIER = it\.personalai\.memo;\n/g, 'PRODUCT_BUNDLE_IDENTIFIER = it.personalai.memo;\n\t\t\t\tCODE_SIGN_ENTITLEMENTS = App/App.entitlements;\n');
}

// The project may already contain the extension; keep its app and widget build numbers in sync.
project = project.replace(/CURRENT_PROJECT_VERSION = \d+;/g, 'CURRENT_PROJECT_VERSION = 22;');
project = project.replace(/MARKETING_VERSION = [^;]+;/g, 'MARKETING_VERSION = 2.2;');

fs.writeFileSync(projectPath, project);
process.stdout.write('WidgetKit extension, App Group e azioni interattive configurati.\n');
