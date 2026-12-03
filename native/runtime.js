import { Capacitor, registerPlugin } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Share } from '@capacitor/share';
import { Browser } from '@capacitor/browser';
import notificationPlan from './notification-plan.cjs';
import alertSync from './alert-sync.cjs';
import voiceSession from './voice-session.cjs';
import appleSync from './apple-sync.cjs';

const Speech = registerPlugin('PersonalAI');
const isNative = Capacitor.isNativePlatform();
let stateTimer;
let pendingState;
let writeQueue = Promise.resolve();
let speechSequence = 0;
let geofenceQueue = Promise.resolve();
let widgetCompletionPollBusy = false;
let widgetSyncWarningShown = false;

function showError(message) { window.PersonalAIApp?.toast(message); }
function blobBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
function blobFromBase64(data, type) {
  const binary = atob(data);
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
  return new Blob([bytes], { type: type || 'application/octet-stream' });
}
async function flushState() {
  clearTimeout(stateTimer);
  if (!pendingState) return;
  const data = pendingState;
  pendingState = null;
  writeQueue = writeQueue.catch(() => {}).then(async () => {
    const result = await Speech.saveState({ data });
    native.widgetSyncAvailable = result?.widgetSynced !== false;
    if (result?.widgetSynced === false && !widgetSyncWarningShown) {
      widgetSyncWarningShown = true;
      showError('Il widget non può leggere le attività: la firma iOS non include un App Group condiviso.');
    }
  });
  try { await writeQueue; }
  catch { showError('Non riesco a salvare i dati sull’iPhone. Libera spazio e riprova.'); }
}

const voice = voiceSession.createNativeRecognition(Speech);

const native = {
  isNative,
  appleSync,
  appleSyncPermission: (kind, request = false) => Speech.appleSyncPermission({ kind, request }),
  readAppleItems: (kind, known) => Speech.readAppleItems({ kind, known }),
  writeAppleItems: (kind, scope, operations, zone) => Speech.writeAppleItems({ kind, scope, operations, zone }),
  persistState(saved) {
    pendingState = JSON.stringify({ saved, theme: localStorage.getItem('personalai-theme') });
    clearTimeout(stateTimer);
    stateTimer = setTimeout(flushState, 250);
  },
  flushState() { return flushState(); },
  async saveMedia(blob, key) {
    const name = 'media/' + encodeURIComponent(key);
    await Filesystem.writeFile({ directory: Directory.Data, path: name, data: await blobBase64(blob), recursive: true });
    await Filesystem.writeFile({ directory: Directory.Data, path: name + '.json', data: JSON.stringify({ type: blob.type }), encoding: Encoding.UTF8 });
    return true;
  },
  async readMedia(key) {
    try {
      const path = 'media/' + encodeURIComponent(key);
      const [file, info] = await Promise.all([
        Filesystem.readFile({ directory: Directory.Data, path }),
        Filesystem.readFile({ directory: Directory.Data, path: path + '.json', encoding: Encoding.UTF8 })
      ]);
      return blobFromBase64(file.data, JSON.parse(info.data).type);
    } catch (error) {
      if (String(error.code) === 'OS-PLUG-FILE-0008' || /not exist|not found/i.test(error.message || '')) return null;
      throw error;
    }
  },
  async removeMedia(key) {
    const path = 'media/' + encodeURIComponent(key);
    await Promise.all([path, path + '.json'].map(item => Filesystem.deleteFile({ directory: Directory.Data, path: item }).catch(error => {
      if (!/not exist|not found/i.test(error.message || '')) throw error;
    })));
    return true;
  },
  async shareBlob(blob, filename) {
    const safeName = String(filename || 'Personal-AI.txt').replace(/[\\/:*?"<>|]/g, '-').slice(0, 120);
    const result = await Filesystem.writeFile({ directory: Directory.Cache, path: 'exports/' + safeName, data: await blobBase64(blob), recursive: true });
    await Share.share({ title: safeName, files: [result.uri], dialogTitle: 'Salva o condividi' });
  },
  async shareText(text, title = 'Personal AI') {
    await Share.share({ title: String(title || 'Personal AI'), text: String(text || ''), dialogTitle: 'Condividi nota' });
  },
  async recognizeImage(image) {
    const data = image instanceof Blob ? await blobBase64(image) : image.toDataURL('image/jpeg', .95).split(',')[1];
    return Speech.recognizeImage({ data });
  },
  async recognizePDF(file) {
    return Speech.recognizePDF({ data: await blobBase64(file) });
  },
  async takePhoto() { return Speech.takePhoto(); },
  requestLocationPermission(always = false) { return Speech.requestLocationPermission({ always }); },
  currentLocation() { return Speech.currentLocation(); },
  searchPlaces(query, nearby) { return Speech.searchPlaces({ query, ...nearby }); },
  syncGeofences(geofences, enabled) {
    geofenceQueue = geofenceQueue.catch(() => {}).then(() => Speech.syncGeofences({ geofences, enabled }));
    return geofenceQueue;
  },
  consumeAlarmCompletions() { return Speech.consumeAlarmCompletions(); },
  ackAlarmCompletions(taskIds) { return Speech.ackAlarmCompletions({ taskIds }); },
  pendingWidgetCompletions() { return Speech.pendingWidgetCompletions(); },
  ackWidgetCompletions(taskIds) { return Speech.ackWidgetCompletions({ taskIds }); },
  async speak(text) {
    const generation = ++speechSequence;
    const result = await Speech.speak({ text, language: 'it-IT' });
    return { cancelled: result.cancelled || generation !== speechSequence };
  },
  stopSpeaking() { speechSequence++; void Speech.stopSpeaking(); },
  async notificationPermission(ask = false) {
    const status = ask ? await LocalNotifications.requestPermissions() : await LocalNotifications.checkPermissions();
    return status.display;
  },
  planReminders: notificationPlan.buildReminderPlan,
  alarmPermission: (request=false)=>Speech.alarmPermission({request}),
  testAlarm: ()=>Speech.testAlarm(),
  replaceAlerts(items,activeSources=[]) { return synchronizer.replace(items,activeSources); },
  async showNotification(title, body) {
    await LocalNotifications.schedule({ notifications: [{ id: 2147483647, title, body, foreground: true, sound: 'default' }] });
    return true;
  }
};

// Leave room in the system queue for the 20 proximity alerts.
const synchronizer=alertSync.createAlertSynchronizer({notifications:LocalNotifications,alarmBridge:Speech,notificationPermission:()=>native.notificationPermission(),notificationLimit:44,onResult:result=>{native.alertStatus=result;}});
async function loadScript(src) {
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Risorsa non caricata: ' + src));
    document.body.append(script);
  });
}

async function applyPendingAlarmCompletions() {
  if (!isNative || !window.PersonalAIApp?.applyNativeAlarmCompletions) return;
  try {
    const result = await native.consumeAlarmCompletions();
    if (result?.taskIds?.length) {
      window.PersonalAIApp.applyNativeAlarmCompletions(result.taskIds);
      await native.flushState();
      await native.ackAlarmCompletions(result.taskIds);
    }
  } catch (error) { showError('Non riesco a sincronizzare la sveglia spenta. Riapri l’app con il telefono sbloccato.'); }
}

async function applyPendingWidgetCompletions() {
  if (!isNative || widgetCompletionPollBusy || !window.PersonalAIApp?.applyWidgetCompletions) return;
  widgetCompletionPollBusy = true;
  try {
    const result = await native.pendingWidgetCompletions();
    if (result?.taskIds?.length) {
      window.PersonalAIApp.applyWidgetCompletions(result.taskIds, 'alarm-or-widget');
      await native.flushState();
      await native.ackWidgetCompletions(result.taskIds);
    }
  } catch (error) { showError('Non riesco a sincronizzare il promemoria completato. Riprovo automaticamente.'); }
  finally { widgetCompletionPollBusy = false; }
}

async function boot() {
  if (isNative) {
    window.PersonalAINative = native;
    try {
      const file = await Filesystem.readFile({ directory: Directory.Data, path: 'personal-ai-state.json', encoding: Encoding.UTF8 });
      const stored = JSON.parse(file.data);
      if (stored.saved) localStorage.setItem('personal-ai-prototype-v2', JSON.stringify(stored.saved));
      if (stored.theme) localStorage.setItem('personalai-theme', stored.theme);
    } catch (error) {
      // First launch has no saved file. Existing WebView state is preserved.
      if (error instanceof SyntaxError) throw new Error('Il salvataggio non è leggibile. Non è stato sovrascritto.');
    }
    await Speech.addListener('speechEvent', voice.handleEvent);
    await Speech.addListener('appleDataChanged', () => window.PersonalAIApp?.scheduleAppleSync?.(true));
    window.SpeechRecognition = voice.NativeRecognition;
    window.Tesseract = { createWorker: async () => {
      let lastImage;
      let lastResult;
      return {
        setParameters: async () => {},
        recognize: async image => {
          if (image !== lastImage) { lastImage = image; lastResult = native.recognizeImage(image); }
          return { data: await lastResult };
        }
      };
    } };
    document.addEventListener('visibilitychange', () => { if (document.hidden) { void flushState(); if(window.stopVoiceDialogue)window.stopVoiceDialogue();else {voice.abortActive();native.stopSpeaking();} } else { void applyPendingAlarmCompletions(); void applyPendingWidgetCompletions(); } });
    window.addEventListener('focus', () => {
      void applyPendingAlarmCompletions();
      void applyPendingWidgetCompletions();
      window.PersonalAIApp?.scheduleAppleSync?.(true);
    });
    window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      void applyPendingAlarmCompletions();
      void applyPendingWidgetCompletions();
    }, 3000);
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href]');
      if (!link) return;
      if (link.hasAttribute('download')) {
        event.preventDefault();
        event.stopImmediatePropagation();
        fetch(link.href).then(response => response.blob()).then(blob => native.shareBlob(blob, link.download || 'Personal-AI')).catch(() => showError('Non riesco ad aprire questo file.'));
      } else if (/^https?:/.test(link.href) && link.target === '_blank') {
        event.preventDefault();
        void Browser.open({ url: link.href });
      }
    }, true);
  }
  for (const src of ['document-ocr.js', 'command-intent.js', 'app.js', 'native-app-hooks.js', 'photo-intake.js']) await loadScript(src);
  if (isNative) {
    // The app may be upgraded from a build that predates widgets. Push the
    // already-restored task list to the App Group immediately on every launch;
    // otherwise the new widget can keep showing an empty snapshot indefinitely.
    window.PersonalAIApp.persistState();
    await flushState();
  }
  await applyPendingAlarmCompletions();
  await applyPendingWidgetCompletions();
  if (isNative) {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const screen = window.PersonalAIApp.state.screen;
    const content = document.querySelector(screen === 'setup' ? '#setup-form' : '#chat-history');
    if (!content || content.getBoundingClientRect().width === 0) throw new Error('La schermata iniziale non è visibile.');
    const qa = await Speech.markReady({ screen }).catch(() => null);
    if (qa && qa.darkPreview === true) {
      const app=window.PersonalAIApp;app.state.dark=true;document.body.classList.add('dark');app.state.screen='home';
      app.state.messages=[];app.render('bottom');
      const oldIds=new Set(app.state.tasks.map(task=>task.id));
      const field=document.querySelector('#ask-form textarea');field.value='Domani devo chiamare Marco alle 17:30';
      document.getElementById('ask-form').requestSubmit();
      for(let attempt=0;attempt<80&&app.state.typing;attempt++)await new Promise(resolve=>setTimeout(resolve,100));
      const task=app.state.tasks.find(item=>!oldIds.has(item.id));
      if(!task||task.time!=='17:30'||!task.awaitingNotificationChoice||app.state.typing)throw new Error('Test chat iPhone: promemoria non creato correttamente.');
      document.querySelector('[data-action="notify-choice"][data-channel="none"][data-id="'+task.id+'"]').click();
      document.querySelector('[data-action="reminder-details"][data-mode="date"][data-id="'+task.id+'"]').click();
      const editor=document.querySelector('form[data-form="reminder-details"]');editor.querySelector('[name="time"]').value='18:00';editor.requestSubmit();
      if(task.time!=='18:00'||task.notificationActive)throw new Error('Test chat iPhone: modifica o scelta Solo attività non rispettata.');
      await flushState();
      const saved=JSON.parse((await Filesystem.readFile({directory:Directory.Data,path:'personal-ai-state.json',encoding:Encoding.UTF8})).data);
      if(!saved.saved.tasks.some(item=>item.id===task.id&&item.time==='18:00'&&item.notificationActive===false))throw new Error('Test iPhone: salvataggio nativo non verificato.');
      await Speech.markReady({screen:'chat-verified'});
    }
  }
}

boot().catch(error => {
  const panel = document.createElement('p');
  panel.style.cssText = 'padding:28px;font:18px -apple-system,sans-serif;color:#163c56';
  panel.textContent = 'Personal AI non si è avviata. ' + error.message + ' Chiudi e riapri l’app.';
  document.getElementById('main')?.replaceChildren(panel);
});
