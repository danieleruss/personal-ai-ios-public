const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const intentSource = fs.readFileSync(path.join(root, 'command-intent.js'), 'utf8');

function createApp(initialSaved = null) {
  const storage = new Map(initialSaved ? [['personal-ai-prototype-v2', JSON.stringify(initialSaved)]] : []);
  const classList = {
    add() {}, remove() {}, toggle() {}, contains() { return false; }
  };
  const main = { innerHTML: '', focus() {}, querySelectorAll() { return []; } };
  const modalContent = { innerHTML: '', querySelectorAll() { return []; } };
  const modal = { open: false, showModal() { this.open = true; }, close() { this.open = false; }, querySelectorAll() { return []; } };
  const taskCount = { textContent: '' };
  const listeners = new Map();
  const document = {
    body: { classList },
    visibilityState: 'visible',
    querySelectorAll() { return []; },
    querySelector() { return null; },
    getElementById(id) {
      if (id === 'main') return main;
      if (id === 'modal') return modal;
      if (id === 'modal-content') return modalContent;
      if (id === 'task-count') return taskCount;
      return null;
    },
    addEventListener(type, listener) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(listener);
    }
  };
  const context = {
    document,
    window: { isSecureContext: false },
    navigator: {},
    localStorage: {
      getItem(key) { return storage.has(key) ? storage.get(key) : null; },
      setItem(key, value) { storage.set(key, String(value)); },
      removeItem(key) { storage.delete(key); }
    },
    console: { warn() {}, error() {}, log() {} },
    requestAnimationFrame() {},
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    URL,
    Intl,
    Date,
    Map,
    Set,
    Promise,
    Math,
    FormData: class { constructor(form) { this.data = form.data || {}; } get(key) { return this.data[key] ?? null; } },
    Response,
    caches: undefined
  };
  vm.createContext(context);
  vm.runInContext(intentSource, context, { filename: 'command-intent.js' });
  vm.runInContext(appSource, context, { filename: 'app.js' });
  vm.runInContext('scheduleTaskAlert = () => Promise.resolve(false); toast = () => {};', context);
  return {
    context,
    run(code) { return vm.runInContext(code, context); },
    state() { return vm.runInContext('state', context); },
    dispatch(type, event) { for (const listener of listeners.get(type) || []) listener(event); },
    modalContent,
    main,
    storage
  };
}

test('prototype boot: setup, mobile navigation, and persisted theme metadata', () => {
  const app = createApp();
  const state = app.state();
  assert.equal(state.screen, 'setup');
  assert.equal(state.setupComplete, false);
  assert.match(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), /viewport-fit=cover/);
  assert.equal((fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/data-go="(?:home|archive|tasks|calendar|profile)"/g) || []).length >= 5, true);
  assert.match(fs.readFileSync(path.join(root, 'styles.css'), 'utf8'), /env\(safe-area-inset-bottom\)/);
  assert.match(fs.readFileSync(path.join(root, 'styles.css'), 'utf8'), /prefers-reduced-motion/);
});

test('first-run setup saves profile, timezone, alert preference and explicit gallery consent', () => {
  const app = createApp();
  const form = { dataset: { form: 'setup' }, data: { name: 'Ada', timezone: 'Europe/London', channel: 'alarm', digest: '07:30' } };
  app.dispatch('submit', { target: form, preventDefault() {} });
  const state = app.state();
  assert.equal(state.setupComplete, true);
  assert.equal(state.profileName, 'Ada');
  assert.equal(state.timezone, 'Europe/London');
  assert.equal(state.settings.notificationChannel, 'alarm');
  assert.equal(state.consents.gallery, false);
  assert.equal(state.settings.galleryConnected, false);
  assert.equal(state.screen, 'home');
  assert.equal(JSON.parse(app.storage.get('personal-ai-prototype-v2')).profileName, 'Ada');
});

test('gallery import asks for consent before it can be enabled', () => {
  const app = createApp();
  app.run("handleAction('setting-toggle', {dataset:{setting:'galleryConnected'}})");
  assert.match(app.modalContent.innerHTML, /Importare foto selezionate\?/);
  assert.match(app.modalContent.innerHTML, /solo le foto che scegli/i);
  assert.equal(app.state().consents.gallery, false);
  assert.equal(app.state().settings.galleryConnected, false);
});

test('Italian date and time parser handles common spoken forms and invalid dates safely', () => {
  const app = createApp();
  const iso = app.run('DEMO_TODAY');
  const plus = (days) => app.run(`dateIsoOffset(DEMO_TODAY, ${days})`);
  assert.equal(app.run("parseSpokenDate('domani').date"), plus(1));
  assert.equal(app.run("parseSpokenDate('dopodomani').date"), plus(2));
  assert.equal(app.run("parseSpokenDate('tra 3 giorni').date"), plus(3));
  assert.equal(app.run("parseSpokenDate('tra due giorni').date"), plus(2));
  assert.equal(app.run("parseSpokenDate('settimana prossima').date"), plus(7));
  assert.equal(app.run("parseSpokenDate('il 31 febbraio').hasDate"), false);
  assert.equal(app.run("parseSpokenTime('alle 5').time"), '05:00');
  assert.equal(app.run("parseSpokenTime('alle 5 di sera').time"), '17:00');
  assert.equal(app.run("parseSpokenTime('alle 8:30').time"), '08:30');
  assert.equal(app.run("parseSpokenTime('alle ore 8').time"), '08:00');
  assert.equal(app.run("parseSpokenDate('entro il 15').hasDate"), true);
  assert.equal(app.run("parseSpokenTime('alle 25:80').hasTime"), false);
  assert.equal(app.run("parseSpokenTime('alle 00:00').time"), '00:00');
  assert.equal(app.run("parseSpokenTime('alle diciassette e mezza').time"), '17:30');
  assert.equal(app.run("parseSpokenDate('lunedì').hasDate"), true);
  assert.match(iso, /^\d{4}-\d{2}-\d{2}$/);
});

test('setting a reminder time does not silently override the choice to keep it without alerts', () => {
  const app = createApp();
  app.run("processHomeCommand('devo buttare la spazzatura', 'text'); handleAction('notify-choice',{dataset:{id:state.tasks[0].id,channel:'none'}})");
  const task=app.state().tasks[0];
  app.dispatch('submit',{target:{dataset:{form:'reminder-details',id:task.id,mode:'date'},data:{date:app.run('dateIsoOffset(DEMO_TODAY,1)'),time:'18:00'}},preventDefault(){}});
  assert.equal(task.time,'18:00');assert.equal(task.notificationActive,false);assert.equal(task.notificationType,undefined);
});

test('reopening setup preserves the chosen timezone and notification channel', () => {
  const app = createApp();app.run("state.timezone='America/New_York';state.settings.notificationChannel='alarm'");
  const html=app.run('renderSetup()');
  assert.match(html, /value="America\/New_York" selected/);assert.match(html,/value="alarm" selected/);
});

test('native scheduling advances a recurring reminder and does not report success for an unscheduled queue item', async () => {
  const app=createApp();const planner=require('../native/notification-plan.cjs').buildReminderPlan;
  const native=app.context.window.PersonalAINative={isNative:true,persistState(){},planReminders:planner,notificationPermission:async()=> 'granted',replaceAlerts:async items=>({notificationKeys:items.map(item=>String(item.id)),errors:[]}),stopSpeaking(){},readMedia:async()=>null,saveMedia:async()=>true};
  app.run(fs.readFileSync(path.join(root,'native/app-hooks.js'),'utf8'));
  app.run("state.settings.daily=false;state.tasks=[{id:42,title:'Farmaco',due:dateIsoOffset(DEMO_TODAY,-1),time:'08:00',recurrence:'daily',notificationActive:true,notificationType:'push'}]");
  assert.equal(await app.run('scheduleTaskAlert(state.tasks[0])'),true);
  native.replaceAlerts=async()=>({notificationKeys:[],alarmKeys:[],errors:[]});
  assert.equal(await app.run('scheduleTaskAlert(state.tasks[0])'),false);
});

test('voice-like natural language creates reminders and keeps date, time, place and channel metadata', () => {
  const app = createApp();
  const before = app.state().tasks.length;
  app.run("processHomeCommand('domani devo andare dal dottore', 'voice')");
  let task = app.state().tasks[0];
  assert.equal(app.state().tasks.length, before + 1);
  assert.equal(task.due, app.run('dateIsoOffset(DEMO_TODAY, 1)'));
  assert.equal(task.place, 'Ambulatorio medico');
  assert.match(task.title, /andare dal dottore/i);
  assert.equal(task.time, 'Senza orario');
  assert.equal(task.notificationActive, false);
  assert.equal(task.awaitingNotificationChoice, true);
  assert.match(app.state().messages.at(-1).html, /Imposta ora/);
  assert.match(app.state().messages.at(-1).html, /Imposta luogo/);

  app.run("processHomeCommand('devo mangiare alle 5', 'voice')");
  task = app.state().tasks[0];
  assert.match(task.title, /mangiare/i);
  assert.equal(task.time, '05:00');
  assert.equal(task.due, app.run('DEMO_TODAY'));
});

test('plain spoken notes are saved in the archive and searchable from the assistant', () => {
  const app = createApp();
  app.run("processHomeCommand('nota: il codice del cancello è 4821', 'voice')");
  let state = app.state();
  const note = state.documents.find(item => item.type === 'Nota' && item.title.includes('codice del cancello'));
  assert.ok(note);
  assert.equal(note.reminderConfig, null);
  assert.equal(note.title, 'il codice del cancello è 4821');
  app.run("processHomeCommand('qual è il codice del cancello?', 'text')");
  state = app.state();
  assert.match(state.messages.at(-1).html, /4821/);
  assert.ok(state.messages.at(-1).sources.includes(note.id));
});

test('a note with a date asks for its alert channel without enabling the default silently', () => {
  const app=createApp();app.run("processHomeCommand('nota: domani alle 18 chiamare Marco','voice')");
  const task=app.state().tasks[0];assert.equal(task.notificationActive,false);assert.equal(task.awaitingNotificationChoice,true);assert.match(app.state().messages.at(-1).html,/Come vuoi ricevere/);
});

test('an undated spoken note stays out of the calendar', () => {
  const app = createApp();
  app.run("processHomeCommand('nota: prendere la medicina alle 15', 'voice')");
  const task = app.state().tasks[0];
  assert.ok(task);
  assert.equal(task.hasDue, false);
  assert.equal(app.run("getEvents(DEMO_TODAY).some(event => event.title === 'prendere la medicina')"), false);
});

test('manual notes do not silently enable an alert, and configured notes create linked tasks', () => {
  const app = createApp();
  app.run('openNoteModal()');
  const html = app.run("document.getElementById('modal-content').innerHTML");
  assert.match(html, /name="notify"/);
  assert.doesNotMatch(html, /name="notify" id="note-notify" checked/);

  const before = app.state().tasks.length;
  app.run("saveNoteRecord({title:'Ritirare il certificato',content:'Passare in segreteria',notify:true,date:dateIsoOffset(DEMO_TODAY,2),time:'11:30',place:'Municipio',channel:'alarm',lead:60},'Nota manuale')");
  const note = app.state().documents.find(item => item.title === 'Ritirare il certificato');
  const task = app.state().tasks[0];
  assert.equal(app.state().tasks.length, before + 1);
  assert.equal(note.reminderConfig.channel, 'alarm');
  assert.equal(note.reminderConfig.place, 'Municipio');
  assert.equal(task.sourceDocumentId, note.id);
  assert.equal(task.time, '11:30');
  assert.equal(task.lead, 60);
});

test('uncertain photo fields can be entered manually and saved for future lookup', () => {
  const app = createApp();
  const doc = { id: 'manual-policy', title: 'Polizza da rivedere', type: 'Fotografia', category: 'Veicoli', date: app.run('DEMO_TODAY'), source: 'Foto letta localmente', excerpt: '', reviewRequired: true, ocrPages: [{ mediaKey: 'photo-1' }] };
  app.state().documents.unshift(doc);
  app.run("openPhotoInfoModal('manual-policy')");
  assert.match(app.modalContent.innerHTML, /name="structured_policyNumber"/);
  assert.match(app.modalContent.innerHTML, /name="structured_insurer"/);
  assert.match(app.modalContent.innerHTML, /name="notes"/);
  const form = { dataset: { form: 'photo-info', id: doc.id }, data: { title: 'Assicurazione moto', excerpt: 'Certificato assicurativo', category: 'Veicoli', make: 'Yamaha', model: 'XT 600', plate: 'AB123CD', policyNumber: 'ZX-90876', insurer: 'Verti', insuranceType: 'RCA', startDate: '2026-05-02', premium: '340.93', expiry: '2027-05-02', notes: 'Informazione personale aggiuntiva', place: '', notify: '', time: '09:00', channel: 'push' } };
  app.dispatch('submit', { target: form, preventDefault() {} });
  assert.equal(doc.policyNumber, 'ZX-90876');
  assert.equal(doc.expiryDate, '2027-05-02');
  assert.equal(doc.vehicle, 'Yamaha XT 600');
  assert.equal(doc.reviewRequired, false);
  assert.equal(doc.notes, 'Informazione personale aggiuntiva');
  assert.equal(JSON.parse(app.storage.get('personal-ai-prototype-v2')).documents[0].insurer, 'Verti');
});

test('voice input sends automatically, reads its answer aloud and listens for a spoken choice', async () => {
  const app = createApp();
  const taskCountBefore = app.state().tasks.length;
  const recognitions = [];
  const spoken = [];
  class Recognition {
    constructor() { recognitions.push(this); }
    start() { this.started = true; }
    stop() { this.onend?.(); }
    abort() {}
  }
  class Utterance { constructor(text) { this.text = text; } }
  app.context.window.SpeechRecognition = Recognition;
  app.context.window.SpeechSynthesisUtterance = Utterance;
  app.context.window.speechSynthesis = { cancel() {}, speak(utterance) { spoken.push(utterance); } };
  app.run('requestAnimationFrame = callback => callback()');
  app.run('startHomeVoice(true)');
  recognitions[0].onresult({ results: [{ 0: { transcript: 'domani devo andare dal dottore' } }] });
  recognitions[0].stop();
  await new Promise(resolve => setTimeout(resolve, 1650));
  assert.equal(app.state().tasks.length, taskCountBefore + 1);
  assert.equal(app.state().messages[0].role, 'user');
  assert.match(spoken[0].text, /Ho aggiunto/);
  assert.doesNotMatch(spoken[0].text, /Puoi confermare/);
  spoken[0].onend();
  assert.equal(recognitions.length, 2);
  assert.equal(recognitions[1].started, true);
  recognitions[1].onresult({ results: [{ 0: { transcript: 'sveglia' } }] });
  recognitions[1].onend();
  await new Promise(resolve => setTimeout(resolve, 1650));
  assert.ok(app.state().messages.some(message => message.role === 'user' && message.html.includes('sveglia')));
  assert.equal(app.state().tasks[0].notificationType, 'alarm');
  assert.equal(app.state().tasks[0].awaitingNotificationChoice, false);
  assert.equal(app.state().messages.filter(message => /Preferisci una notifica, una sveglia/.test(message.html || '')).length, 0);
  assert.ok(spoken.length >= 2);
  spoken[1].onend();
  assert.equal(recognitions.length, 2);
  assert.equal(app.run('voiceConversationActive'), false);
});

test('speech text is cleaned for spoken Italian and the best available Italian voice is preferred', () => {
  const app = createApp();
  const text = app.run("speechTextFromHtml('<p>Domani alle 17:30 · porta il documento.</p><button>Conferma</button>')");
  assert.equal(text, 'Domani alle 17 e 30, porta il documento.');
  assert.doesNotMatch(text, /[·:;]/);
  const voiceName = app.run("bestItalianSpeechVoice({getVoices:()=>[{name:'Alice',lang:'it-IT',localService:true},{name:'Microsoft Elsa Online (Natural)',lang:'it-IT',localService:false}]}).name");
  assert.equal(voiceName, 'Microsoft Elsa Online (Natural)');
});

test('a voice reply resolves a pending alert choice once using the configured default', () => {
  const app = createApp();
  const task = { id: 'pending-voice-alert', title: 'Portare i documenti', due: app.run('DEMO_TODAY'), time: 'Senza orario', done: false, awaitingNotificationChoice: true };
  app.state().tasks.unshift(task);
  assert.equal(app.run("handleVoiceFollowup('sì')"), true);
  assert.equal(task.awaitingNotificationChoice, false);
  assert.equal(task.notificationType, app.state().settings.notificationChannel);
  assert.equal(app.state().messages.filter(message => /Preferisci una notifica, una sveglia/.test(message.html || '')).length, 0);
  assert.equal(app.state().messages.filter(message => /secondo la tua preferenza predefinita/.test(message.html || '')).length, 1);
});

test('modal dictation submits the recognized message as soon as speech ends', async () => {
  const app = createApp();
  const recognitions = [];
  class Recognition {
    constructor() { recognitions.push(this); }
    start() {}
  }
  const transcript = { value: '', dispatchEvent() {} };
  const form = { requestSubmit() { app.dispatch('submit', { target: { dataset: { form: 'voice' }, data: { transcript: transcript.value } }, preventDefault() {} }); } };
  app.context.window.SpeechRecognition = Recognition;
  app.context.Event = class Event { constructor(type, options = {}) { this.type = type; this.bubbles = !!options.bubbles; } };
  const getElementById = app.context.document.getElementById;
  app.context.document.getElementById = id => id === 'voice-transcript' ? transcript : id === 'voice-form' ? form : getElementById(id);
  app.run('startDictation()');
  recognitions[0].onresult({ results: [{ 0: { transcript: 'domani devo comprare il pane' } }] });
  recognitions[0].onend();
  await new Promise(resolve => setTimeout(resolve, 1650));
  assert.ok(app.state().messages.some(message => message.role === 'user' && message.html.includes('domani devo comprare il pane')));
  assert.ok(app.state().tasks.some(task => task.title.includes('comprare il pane')));
});

test('task, place and calendar forms create persisted records through the real submit handler', () => {
  const app = createApp();
  const tomorrow = app.run('dateIsoOffset(DEMO_TODAY, 1)');
  const taskCountBefore = app.state().tasks.length;
  app.dispatch('submit', { target: { dataset: { form: 'task' }, data: { title: 'Ritirare i documenti', description: '', date: tomorrow, category: 'Personale' } }, preventDefault() {} });
  assert.equal(app.state().tasks.length, taskCountBefore + 1);
  assert.equal(app.state().tasks[0].title, 'Ritirare i documenti');
  assert.equal(app.state().tasks[0].description, 'Da ricordare.');
  assert.equal(app.state().tasks[0].time, 'Senza orario');

  app.dispatch('submit', { target: { dataset: { form: 'place' }, data: { name: 'Biblioteca', address: '', note: '' } }, preventDefault() {} });
  assert.equal(app.state().places.at(-1).name, 'Biblioteca');
  assert.equal(app.state().places.at(-1).active, true);

  app.dispatch('submit', { target: { dataset: { form: 'event' }, data: { title: 'Visita dal medico', date: tomorrow, time: '10:15', place: 'Via Verdi' } }, preventDefault() {} });
  assert.ok(app.run(`events['${tomorrow}']`).some(item => item.title === 'Visita dal medico'));
  const saved = JSON.parse(app.storage.get('personal-ai-prototype-v2'));
  assert.equal(saved.places.some(place => place.name === 'Biblioteca'), true);
  assert.equal(saved.events[tomorrow].some(item => item.title === 'Visita dal medico'), true);
});

test('manual task completion updates state and local storage receives the saved state', () => {
  const app = createApp();
  const task = app.state().tasks[0];
  app.run(`toggleTask(${Number(task.id)})`);
  assert.equal(app.state().tasks.find(item => item.id === task.id).done, true);
  const saved = JSON.parse(app.storage.get('personal-ai-prototype-v2'));
  assert.equal(saved.tasks.find(item => item.id === task.id).done, true);
});

test('stopping a native alarm completes only its alarm tasks; push reminders stay manual', () => {
  const app = createApp();
  app.run("state.tasks=[{id:501,title:'Allarme',notificationType:'alarm',notificationActive:true,done:false},{id:502,title:'Notifica',notificationType:'push',notificationActive:true,done:false}]");
  assert.equal(app.run("applyNativeAlarmCompletions(['501','502'])"), 1);
  assert.equal(app.state().tasks.find(item => item.id === 501).done, true);
  assert.equal(app.state().tasks.find(item => item.id === 502).done, false);
  assert.equal(JSON.parse(app.storage.get('personal-ai-prototype-v2')).tasks.find(item => item.id === 501).done, true);
});

test('interactive widget completion marks the selected task and persists it', () => {
  const app = createApp();
  app.run("state.tasks=[{id:'w-1',title:'Ritira il pacco',notificationType:'push',notificationActive:true,done:false},{id:'w-2',title:'Farmaco',notificationType:'alarm',notificationActive:true,done:false}]");
  assert.equal(app.run("applyWidgetCompletions(['w-1'])"), 1);
  assert.equal(app.state().tasks.find(item => item.id === 'w-1').done, true);
  assert.equal(app.state().tasks.find(item => item.id === 'w-2').done, false);
  assert.equal(JSON.parse(app.storage.get('personal-ai-prototype-v2')).tasks.find(item => item.id === 'w-1').done, true);
});

test('AlarmKit stop completion marks timed and location tasks, but not push reminders', () => {
  const app = createApp();
  app.run("state.tasks=[{id:'alarm-time',title:'Chiama il medico',notificationType:'alarm',notificationActive:true,locationTrigger:false,done:false},{id:'alarm-place',title:'Prendi le chiavi',notificationType:'alarm',notificationActive:true,locationTrigger:true,done:false},{id:'push-only',title:'Promemoria push',notificationType:'push',notificationActive:true,done:false}]");
  assert.equal(app.run("applyNativeAlarmCompletions(['alarm-time','alarm-place','push-only'])"), 2);
  assert.equal(app.state().tasks.find(task => task.id === 'alarm-time').done, true);
  assert.equal(app.state().tasks.find(task => task.id === 'alarm-place').done, true);
  assert.equal(app.state().tasks.find(task => task.id === 'push-only').done, false);
  const saved = JSON.parse(app.storage.get('personal-ai-prototype-v2')).tasks;
  assert.equal(saved.find(task => task.id === 'alarm-time').done, true);
  assert.equal(saved.find(task => task.id === 'alarm-place').done, true);
});

test('settings show responsive radius choices up to the iPhone-supported limit', () => {
  const app = createApp();
  app.run("state.screen='profile'; state.locationMaxRadiusMeters=1000; render()");
  assert.match(app.main.innerHTML, /data-radius="100"/);
  assert.match(app.main.innerHTML, /data-radius="750"/);
  assert.match(app.main.innerHTML, /Massimo supportato da questo iPhone: 1 km/);
  assert.doesNotMatch(app.main.innerHTML, /data-radius="1500"/);
  app.run("handleAction('set-location-radius',{dataset:{radius:'750'}})");
  assert.equal(app.state().settings.locationRadiusMeters, 750);
});

test('archive filters separate gallery items and search includes vehicle metadata', () => {
  const app = createApp();
  app.run("state.archiveFilter='Galleria'; state.archiveQuery='';");
  const gallery = app.run('filteredDocuments()');
  assert.ok(gallery.length > 0);
  assert.ok(gallery.every(item => item.type === 'Fotografia' && String(item.source).toLowerCase().includes('galleria')));
  app.run("state.archiveFilter='Tutti'; state.archiveQuery='Honda';");
  assert.ok(app.run('filteredDocuments()').some(item => item.vehicle === 'Honda SH 150'));
});

test('emptying the archive refreshes archive calendar events but retains manual calendar entries', () => {
  const app = createApp();
  app.run("state.documents=[{id:'policy-x',title:'Polizza prova',type:'PDF',expiryDate:dateIsoOffset(DEMO_TODAY,8),startDate:dateIsoOffset(DEMO_TODAY,-20),fieldConfidence:{expiryDate:90},ocrConfidence:95}];state.tasks=[];state.settings.insuranceAlerts=true;state.settings.reminders=true;events={[dateIsoOffset(DEMO_TODAY,2)]:[{time:'09:00',title:'Scadenza dal documento',place:'Archivio',origin:'archive',sourceDocumentId:'policy-x'}],[dateIsoOffset(DEMO_TODAY,3)]:[{time:'10:00',title:'Yoga inserito a mano',place:'Palestra',origin:'manual'}],[dateIsoOffset(DEMO_TODAY,4)]:[{time:'11:00',title:'Evento dimostrativo',place:'Casa',origin:'demo'}]};");
  app.run("removeArchiveDocuments([...state.documents])");
  assert.equal(app.state().documents.length, 0);
  assert.deepEqual(Array.from(app.run('Object.values(events).flat().map(item=>item.title)')), ['Yoga inserito a mano']);
  assert.equal(app.run('getEvents(dateIsoOffset(DEMO_TODAY,8)).length'), 0, 'document expiry entries are recalculated from the now-empty archive');
  assert.equal(JSON.parse(app.storage.get('personal-ai-prototype-v2')).events[app.run('dateIsoOffset(DEMO_TODAY,3)')][0].title, 'Yoga inserito a mano');
});

test('a single archived file can be deleted after confirmation with its media and linked task', async () => {
  const app = createApp();
  const removedMedia = [];
  app.context.window.PersonalAINative = { async removeMedia(key) { removedMedia.push(key); }, async syncGeofences() { return { registered:0 }; } };
  app.run("state.documents=[{id:'one',title:'Ricevuta.pdf',type:'PDF',mediaKey:'media-one',date:DEMO_TODAY},{id:'two',title:'Nota da tenere',type:'Nota',date:DEMO_TODAY}];state.tasks=[{id:91,title:'Pagare la ricevuta',sourceDocumentId:'one',done:false},{id:92,title:'Attività indipendente',done:false}];events={[DEMO_TODAY]:[{time:'09:00',title:'Scadenza ricevuta',origin:'archive',sourceDocumentId:'one'},{time:'10:00',title:'Evento manuale',origin:'manual'}]};");
  app.run("handleAction('delete-doc',{dataset:{id:'one'}})");
  assert.match(app.modalContent.innerHTML, /Eliminare questo file\?/);
  app.run("handleAction('delete-doc-confirm',{dataset:{id:'one'}})");
  await Promise.resolve();
  assert.deepEqual(Array.from(app.state().documents, doc => doc.id), ['two']);
  assert.deepEqual(Array.from(app.state().tasks, task => task.id), [92]);
  assert.deepEqual(removedMedia, ['media-one']);
  assert.deepEqual(Array.from(app.run('events[DEMO_TODAY].map(item=>item.title)')), ['Evento manuale']);
  assert.equal(JSON.parse(app.storage.get('personal-ai-prototype-v2')).documents[0].id, 'two');
});

test('assistant finds a user-named CV whose OCR contains the account owner', () => {
  const app = createApp();
  app.run("state.profileName='Daniele Rossi'; state.documents.unshift({id:'cv-daniele',title:'Foto salvata',displayName:'CV di Daniele Rossi',ownerName:'Daniele Rossi',type:'Fotografia',category:'Documenti',date:'2026-11-07',source:'Foto caricata',excerpt:'Curriculum vitae di Daniele Rossi'});");
  app.run("addMessage('Mostrami il mio CV');");
  assert.match(app.state().messages.at(-1).html, /CV di Daniele Rossi|Curriculum vitae/i);
  assert.deepEqual(Array.from(app.state().messages.at(-1).sources), ['cv-daniele']);
});

test('native startup diagnostic may return no payload without blocking the app', () => {
  const runtime = fs.readFileSync(path.join(root, 'native', 'runtime.js'), 'utf8');
  assert.match(runtime, /markReady\(\{ screen \}\)\.catch\(\(\) => null\)/);
  assert.match(runtime, /qa && qa\.darkPreview === true/);
});

test('photo naming and keyboard viewport support are in the native app shell', () => {
  const photoIntake = fs.readFileSync(path.join(root, 'photo-intake.js'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
  assert.match(photoIntake, /data-form="photo-title"/);
  assert.match(photoIntake, /normalizeName\(doc\.ocrText\)\.includes\(normalizeName\(accountName\)\)/);
  assert.match(css, /\.keyboard-open\.chat-home \.main-view\{position:fixed/);
});

test('insurance selection distinguishes current vehicle policies from historical copies', () => {
  const app = createApp();
  const current = app.run("insuranceForVehicle('Toyota Yaris').id");
  assert.equal(current, 'assicurazione');
  const history = app.run("insuranceForVehicle('Toyota Yaris 2024').id");
  assert.equal(history, 'assicurazione-yaris-2024');
  assert.match(app.run("insuranceAnswer(documentById('assicurazione-yaris-2024'))"), /polizza storica/i);
});

test('insurance reminders respect the setting and cover each current vehicle independently', () => {
  const app = createApp();
  assert.equal(app.run('insuranceReminderEvents(DEMO_TODAY).length'), 0);
  app.run("state.settings.insuranceAlerts=true; state.settings.reminders=true;");
  const policies = app.run('activeInsuranceVehicles()');
  assert.ok(policies.length >= 3);
  for (const policy of policies) {
    const due = policy.expiryDate;
    const before = app.run(`dateIsoOffset('${due}', -7)`);
    assert.ok(app.run(`insuranceReminderEvents('${before}')`).some(item => item.place === policy.title));
    assert.ok(app.run(`insuranceReminderEvents('${due}')`).some(item => item.place === policy.title));
  }
  app.run('state.settings.insuranceAlerts=false');
  assert.equal(app.run(`insuranceReminderEvents('${policies[0].expiryDate}')`).length, 0);
});

test('all navigable views render content and external search stays separate from personal memory', () => {
  const app = createApp();
  for (const screen of ['home', 'archive', 'search', 'external-search', 'tasks', 'calendar', 'places', 'profile', 'setup']) {
    const html = app.run(`state.screen='${screen}'; render(); document.getElementById('main').innerHTML`);
    assert.match(html, /screen-enter/);
    assert.ok(html.length > 100, `${screen} should render a usable view`);
  }
  app.run("state.externalProviders=['Google','Siti web']; runExternalSearch('come rinnovare la patente','mit.gov.it');");
  const external = app.run('renderExternalSearch()');
  assert.match(external, /Google/);
  assert.match(external, /mit\.gov\.it/);
  assert.match(external, /Scarica brief \.md/);
  assert.match(external, /non vengono lette o sintetizzate/);
  assert.equal(app.state().externalMessages.filter(message => message.role === 'user').length, 1);
  assert.equal(app.state().externalMessages.filter(message => message.role === 'assistant').length, 1);
  const brief = app.run('externalBriefMarkdown()');
  assert.match(brief, /come rinnovare la patente/);
  assert.match(brief, /site%3Amit\.gov\.it/);
  assert.match(brief, /non legge o sintetizza le pagine/);
  assert.equal(JSON.parse(app.storage.get('personal-ai-prototype-v2')).externalMessages.length, 2);
});

test('PWA shell has valid manifest icons and offline fallback without claiming backend integrations', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.icons.some(icon => icon.sizes === '192x192'));
  assert.ok(manifest.icons.some(icon => icon.sizes === '512x512' && icon.purpose === 'maskable'));
  for (const icon of manifest.icons) {
    const pngPath = path.join(root, icon.src.replace(/^\.\//, ''));
    const header = fs.readFileSync(pngPath).subarray(0, 8);
    assert.deepEqual([...header], [137, 80, 78, 71, 13, 10, 26, 10]);
  }
  const sw = fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8');
  assert.match(sw, /addEventListener\('install'/);
  assert.match(sw, /caches\.match\('\.\/index\.html'\)/);
  assert.ok(fs.existsSync(path.join(root, 'icons', 'apple-touch-icon.png')));
  assert.match(fs.readFileSync(path.join(root, 'README.md'), 'utf8'), /non usa un backend|non ha backend|nessun backend|non ci sono API/i);
});

test('chat and task-drop animations are one-shot and respect reduced-motion preferences', () => {
  const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
  assert.match(css, /\.chat-bubble\.is-entering\s*\{[^}]*animation:/s);
  assert.match(css, /\.task-drop-receipt\.is-dropping\s*\{[^}]*animation:/s);
  assert.match(css, /\.task-row--just-added\s*\{[^}]*animation:/s);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test('iPhone adapters persist changes, cancel completed reminders, and share downloadable files', async () => {
  const app = createApp();
  const saved = [];
  const batches = [];
  const shares = [];
  app.context.Blob = Blob;
  app.context.window.PersonalAINative = {
    isNative: true,
    persistState(snapshot) { saved.push(snapshot); },
    replaceAlerts(items) { batches.push(items); },
    notificationPermission: async () => 'granted',
    shareBlob: async (blob, name) => { shares.push({ blob, name }); },
    saveMedia: async () => true,
    readMedia: async () => null,
    stopSpeaking() {},
    speak: async () => ({ cancelled: false })
  };
  app.run(fs.readFileSync(path.join(root, 'native', 'app-hooks.js'), 'utf8'));
  app.run("state.settings.reminders=true; state.settings.insuranceAlerts=false; state.tasks=[{id:99,title:'Telefonare',due:dateIsoOffset(DEMO_TODAY,1),time:'12:00',notificationType:'push',notificationActive:true,done:false}]; syncReminderAlerts();");
  assert.equal(batches.at(-1).length, 1);
  assert.equal(batches.at(-1)[0].id, 99);
  app.run('state.tasks[0].done=true; persistState(); syncReminderAlerts();');
  assert.equal(batches.at(-1).length, 0);
  assert.equal(saved.at(-1).tasks[0].done, true);
  await app.run("downloadExternalBrief('come rinnovare la patente','','Google'.split('|'))");
  assert.equal(shares.length, 1);
  assert.equal(shares[0].name, 'Personal-AI-ricerca.md');
  assert.match(await shares[0].blob.text(), /come rinnovare la patente/);
  assert.match(app.run('renderProfile()'), /avvisi locali sono gestiti da iOS/);
  assert.doesNotMatch(app.run('renderSetup()'), /si salvano in questo browser/);
  app.run('openNoteModal()');
  assert.match(app.modalContent.innerHTML, /avvisi vengono programmati su questo iPhone/);
  assert.doesNotMatch(app.modalContent.innerHTML, /Non viene inviata una notifica reale/);
});

test('iPhone notification queue keeps the next sixty future alerts with unique stable identifiers', () => {
  const { planNotifications } = require('../native/notification-plan.cjs');
  const now = Date.now();
  const items = Array.from({ length: 80 }, (_, id) => ({ id: String(id), at: now + (id + 1) * 60000, title: 'Promemoria ' + id }));
  items.unshift({ id: 'past', at: now - 1 }, { id: 'invalid', at: null });
  const notifications = planNotifications(items, now);
  assert.equal(notifications.length, 60);
  assert.equal(new Set(notifications.map(item => item.id)).size, 60);
  assert.equal(notifications[0].extra.personalAIId, '0');
  assert.equal(notifications.at(-1).extra.personalAIId, '59');
  assert.equal(planNotifications(items, now)[0].id, notifications[0].id);
});

test('keyword intent rules prioritize files, alarms, reminders, tasks and default notes', () => {
  const { classifyCommand, extractLocationCue } = require('../command-intent.js');
  assert.deepEqual(classifyCommand('foto assicurazione scadenza', { hasFile: true, hasDate: true }).kind, 'archive');
  assert.equal(classifyCommand('svegliami domattina alle 7', { hasDate: true, hasTime: true }).alert, 'alarm');
  assert.equal(classifyCommand('ricordami di comprare il pane venerdì', { hasDate: true }).kind, 'reminder');
  assert.equal(classifyCommand('devo comprare il pane').kind, 'task');
  assert.equal(classifyCommand('ricorda che il codice è 1234').kind, 'note');
  assert.equal(classifyCommand('parcheggio vicino alla Conad').kind, 'note');
  for (const phrase of ['quando sono davanti alla Conad', 'quando passo alla Conad', 'quando vado in farmacia', 'appena arrivo al supermercato', 'quando mi avvicino alla stazione']) {
    assert.ok(extractLocationCue(phrase), phrase + ' should identify a location trigger');
    assert.equal(classifyCommand(phrase).kind, 'reminder');
    assert.equal(extractLocationCue(phrase).direction, 'enter');
  }
  for (const phrase of ['quando esco di casa', 'quando lascio casa', 'quando parto dal lavoro', 'appena mi allontano dalla palestra']) {
    assert.equal(extractLocationCue(phrase)?.direction, 'exit', phrase + ' should identify a departure trigger');
    assert.equal(classifyCommand(phrase).locationMode, 'exit');
  }
});

test('time-like natural language creates an activity and location phrasing proposes a map point', () => {
  const app = createApp();
  app.run("processHomeCommand('devo mangiare alle 5', 'text')");
  assert.equal(app.state().tasks[0].title, 'mangiare');
  assert.equal(app.state().tasks[0].time, '05:00');
  assert.equal(app.state().tasks[0].awaitingNotificationChoice, true);
  const relative = app.run("parseVoiceReminder('ricordami di uscire tra 10 minuti')");
  assert.equal(relative.hasTime, true);
  assert.equal(relative.hasDate, true);
  app.run("processHomeCommand('avvisami quando passo alla Conad', 'text')");
  const task = app.state().tasks[0];
  assert.equal(task.locationTrigger, true);
  assert.equal(task.place, '');
  assert.equal(task.placeQuery, 'Conad');
  assert.equal(task.title, 'Promemoria vicino a Conad');
  assert.match(app.state().messages.at(-1).html, /Scegli punto e raggio/);
  app.run("processHomeCommand('Ricordami di prendere il latte quando sono davanti alla Conad', 'text')");
  assert.equal(app.state().tasks[0].title, 'prendere il latte');
  assert.equal(app.state().tasks[0].placeQuery, 'Conad');
  app.run("processHomeCommand('Quando esco di casa ricordami di prendere le chiavi', 'text')");
  assert.equal(app.state().tasks[0].locationMode, 'exit');
  assert.equal(app.state().tasks[0].placeQuery, 'casa');
  assert.equal(app.state().tasks[0].title, 'prendere le chiavi');
});

test('proximity reminders at the same saved place are sent as one grouped alert', async () => {
  const app = createApp();
  let registered = null;
  app.context.window.PersonalAINative = { syncGeofences: async records => { registered = records; return { registered: records.length }; } };
  app.run("state.settings.reminders=true;state.settings.locationReminders=true;state.settings.locationRadiusMeters=250;state.tasks=[{id:11,title:'Comprare il latte',place:'Conad',placeId:7,latitude:44.5,longitude:11.3,radiusMeters:250,locationTrigger:true,notificationActive:true,notificationType:'push',done:false},{id:12,title:'Ritirare il pacco',place:'Conad',placeId:7,latitude:44.5,longitude:11.3,radiusMeters:600,locationTrigger:true,notificationActive:true,notificationType:'push',done:false},{id:13,title:'Ritirare ricetta',place:'Conad',placeId:7,latitude:44.5,longitude:11.3,radiusMeters:300,locationTrigger:true,notificationActive:true,notificationType:'alarm',done:false},{id:14,title:'Prendere le chiavi',place:'Conad',placeId:7,latitude:44.5,longitude:11.3,radiusMeters:250,locationTrigger:true,locationMode:'exit',notificationActive:true,notificationType:'push',done:false}]");
  await app.run('syncNativeLocationAlerts()');
  assert.equal(registered.length, 2, 'arrival and departure reminders at a saved place use separate geofence boundaries');
  const group = registered.find(item => item.direction === 'enter');
  const exitGroup = registered.find(item => item.direction === 'exit');
  assert.equal(group.channel, 'both', 'a mixed group preserves the notification and alarm choices');
  assert.equal(group.radiusMeters, 600);
  assert.deepEqual(Array.from(group.taskIds), ['11','12','13']);
  assert.equal(exitGroup.direction, 'exit');
  assert.deepEqual(Array.from(exitGroup.taskIds), ['14']);
  assert.match(group.title, /Comprare il latte/);
  assert.match(group.title, /Ritirare il pacco/);
  assert.match(group.title, /Ritirare ricetta/);
  assert.equal(app.state().tasks.length, 4, 'each activity remains individually manageable');
});

test('archive retention removes expired metadata only when the user enables it', () => {
  const app = createApp();
  app.run("state.documents=[{id:'old',title:'Vecchia nota',date:'2025-01-01'},{id:'recent',title:'Nuova nota',date:'2026-11-08'}];state.tasks=[{id:7,title:'promemoria',sourceDocumentId:'old'},{id:8,title:'promemoria recente',sourceDocumentId:'recent'}];state.settings.archiveRetentionDays=7;");
  assert.equal(app.run("cleanArchiveByRetention(new Date('2026-11-09T12:00:00').getTime())"), 0);
  app.run('state.settings.archiveAutoClean=true');
  assert.equal(app.run("cleanArchiveByRetention(new Date('2026-11-09T12:00:00').getTime())"), 1);
  assert.deepEqual(Array.from(app.state().documents, doc => doc.id), ['recent']);
  assert.deepEqual(Array.from(app.state().tasks, task => task.id), [8]);
});

test('legacy archive records start retention from migration, not from the printed document date', () => {
  const app = createApp({ setupComplete: true, demoArchiveSeeded: true, documents: [{ id: 'old-paper', title: 'Polizza conservata', date: '2018-01-01' }], tasks: [], places: [], settings: { archiveAutoClean: true, archiveRetentionDays: 7 } });
  assert.ok(Date.parse(app.state().documents[0].savedAt) > Date.parse('2026-11-08T00:00:00Z'));
  assert.equal(app.run("cleanArchiveByRetention(new Date('2026-11-09T12:00:00Z').getTime())"), 0);
  const persisted = JSON.parse(app.storage.get('personal-ai-prototype-v2'));
  assert.ok(persisted.documents[0].savedAt);
});
