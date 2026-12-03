/* Classic script: platform adapters for the existing application's globals. */
if (window.PersonalAINative?.isNative) {
  const native = window.PersonalAINative;
  const originalPersistState = persistState;
  const originalCancel = cancelReminderAlert;
  const originalStop = stopVoiceDialogue;
  const originalAction = handleAction;
  const originalProfile = renderProfile;
  const originalSetup = renderSetup;
  const originalModal = showModal;
  const originalReply = appendAssistantReply;
  let notificationSyncTimer;
  let locationSyncTimer;
  const appleKinds = { events: 'Calendario iOS', reminders: 'Promemoria iOS' };
  const appleStatus = {};
  let appleTimer;
  let appleBusy = false;
  let appleQueued = false;
  let lastAppleData;

  function appleData() {
    const linkedNotes = Object.values(events).flat().map(event => {
      const doc = event.sourceDocumentId ? documentById(event.sourceDocumentId) : null;
      return doc?.type === 'Nota' ? [doc.id, doc.title, doc.notes || doc.excerpt || ''] : null;
    }).filter(Boolean);
    return JSON.stringify([state.settings.appleEvents, state.settings.appleReminders, state.timezone, state.tasks, events, linkedNotes]);
  }

  function appleEnabled(kind) {
    return state.settings[kind === 'events' ? 'appleEvents' : 'appleReminders'] === true;
  }

  function scheduleAppleSync(force = false) {
    if (!native.appleSync || (!appleEnabled('events') && !appleEnabled('reminders'))) return;
    if (!force && appleData() === lastAppleData) return;
    if (appleBusy) {
      if (force) appleQueued = true;
      return;
    }
    clearTimeout(appleTimer);
    appleTimer = setTimeout(syncApple, 400);
  }

  async function syncApple() {
    if (document.hidden || appleBusy) return;
    appleBusy = true;
    let pulled = false;
    try {
      for (const kind of Object.keys(appleKinds)) {
        if (!appleEnabled(kind)) continue;
        try {
          const permission = await native.appleSyncPermission(kind);
          if (permission.status !== 'granted') {
            appleStatus[kind] = 'Consenti l’accesso completo nelle Impostazioni di iOS.';
            continue;
          }
          const saved = state.appleSync?.[kind];
          const snapshot = await native.readAppleItems(kind, (saved?.items || []).map(item => item.nativeId));
          if (!appleEnabled(kind)) continue;
          if (saved && saved.scope !== snapshot.scope) throw new Error('La raccolta iOS è cambiata.');
          const previous = new Map((saved?.items || []).map(item => [item.key, item]));
          const remote = new Map(snapshot.items.map(item => [item.key, item]));
          const local = native.appleSync.rows(kind, state, events, () =>
            Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join(''));
          const plan = native.appleSync.reconcile(local, remote, previous);
          for (const update of plan.pulls) {
            native.appleSync.applyPull(kind, update, local.get(update.key), state, events, DEMO_TODAY);
            pulled = true;
          }
          // Save stable links before creating their counterparts in EventKit.
          if (!originalPersistState()) throw new Error('Non riesco a salvare i collegamenti sul dispositivo.');
          const sent = appleData();
          await native.flushState();
          if (plan.pushes.length && sent === appleData() && appleEnabled(kind)) {
            const result = await native.writeAppleItems(kind, snapshot.scope, plan.pushes, state.timezone);
            for (const item of result.items) {
              if (item.remove) remote.delete(item.key);
              else remote.set(item.key, item);
            }
          }
          (state.appleSync ||= {})[kind] = { scope: snapshot.scope, items: Array.from(remote.values()) };
          appleStatus[kind] = 'Sincronizzato · ' + new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
          if (sent !== appleData()) appleQueued = true;
        } catch (error) {
          appleStatus[kind] = error.message || 'Sincronizzazione non riuscita.';
        }
      }
      lastAppleData = appleData();
      persistState();
      if (!modal.open && (state.screen === 'profile' || pulled && ['calendar', 'tasks'].includes(state.screen))) render('preserve');
    } finally {
      appleBusy = false;
      if (appleQueued) {
        appleQueued = false;
        scheduleAppleSync(true);
      }
    }
  }

  function appleSyncSettings() {
    if (!native.appleSync) return '';
    const controls = Object.entries(appleKinds).map(([kind, label]) =>
      '<div class="setting-row"><span class="setting-icon">' + icon(kind === 'events' ? 'calendar' : 'check') +
      '</span><span class="setting-copy"><strong>' + label + '</strong><span>' +
      esc(appleStatus[kind] || (appleEnabled(kind) ? 'Collegato a Personal AI' : 'Attiva il collegamento')) +
      '</span></span><button class="switch" role="switch" aria-label="' + label + '" aria-checked="' +
      appleEnabled(kind) + '" data-action="apple-sync-toggle" data-kind="' + kind + '"></button></div>').join('');
    return '<div class="settings-section"><div class="settings-heading">Sincronizzazione Apple</div>' + controls +
      '<p class="notification-capability-note">Legge e aggiorna tutti i tuoi calendari e le tue liste modificabili nelle app Apple. Il primo collegamento può importare molti elementi; i nuovi creati qui vanno nelle raccolte “Personal AI”, mentre le modifiche restano nella raccolta originale. A ogni apertura controlla gli aggiornamenti. Le note collegate passano nei dettagli dell’evento o del promemoria; dalla scheda di una nota puoi condividerla con Note Apple, che non viene sincronizzata automaticamente. Le serie ricorrenti restano nella loro app.</p>' +
      '<button type="button" class="btn btn-small" data-action="apple-sync-now">Sincronizza ora</button></div>';
  }

  function nativeCopy(html) {
    return String(html)
      .replace('Le foto singole vengono lette sul dispositivo solo dopo che le selezioni. Nessun backend è collegato. Le note e le preferenze si salvano in questo browser.', 'Le foto vengono lette su questo iPhone solo dopo che le scegli. Note, file e preferenze restano nel contenitore privato dell’app.')
      .replace('Questa versione web non legge la galleria in background.', 'La lettura continua della galleria non è ancora disponibile.')
      .replace('Gli avvisi sono pianificati nel prototipo e salvati in questo browser. Non viene inviata una notifica reale.', 'Gli avvisi vengono programmati su questo iPhone: notifiche iOS oppure sveglie di sistema con AlarmKit su iOS 26, dopo la tua autorizzazione.')
      .replace('Note, preferenze e documenti dimostrativi vengono conservati nel browser che stai usando.', 'Note, preferenze e originali vengono conservati nello spazio privato di questa app su iPhone.')
      .replace('Le foto singole vengono lette solo dopo la tua scelta e l’elaborazione OCR avviene nel browser. L’importazione dell’intera galleria richiede consenso esplicito. Questa versione non ha backend, notifiche push affidabili o sveglie di sistema.', 'Le foto scelte vengono lette con Apple Vision su questo iPhone. La scansione completa della galleria e la sincronizzazione richiedono uno sviluppo successivo. Notifiche e sveglie dipendono dai permessi di sistema; nessun backend è collegato.')
      .replace('Avvisi visibili nel prototipo', 'Avvisi gestiti da iOS')
      .replace('in questa versione il controllo funziona mentre l’app è aperta.', 'su iPhone iOS gestisce le notifiche con app chiusa; la sveglia all’arrivo richiede “Posizione Sempre”.')
      .replace('Il GPS viene controllato mentre l’app è aperta.', 'Le notifiche di prossimità sono gestite da iOS anche con l’app chiusa. Le sveglie di prossimità richiedono “Posizione Sempre”.')
      .replace('I risultati usano Photon / OpenStreetMap. Il GPS viene controllato solo mentre l’app resta aperta; gli avvisi in background richiedono un geofence nativo da completare.', 'La ricerca usa Mappe di Apple. iOS può avvisarti anche con l’app chiusa e gestisce fino a 20 promemoria di prossimità.')
      .replace('La posizione viene usata solo per confrontarla con i luoghi che hai scelto. Il prototipo la controlla mentre è aperto; non carica né conserva la tua posizione attuale.', 'Per le sveglie di prossimità, iOS chiede “Posizione Sempre”; le notifiche push locali sono gestite dal sistema. La posizione viene confrontata sul dispositivo con i luoghi scelti e non inviata ai nostri server.')
      .replace('Per inviare l’avviso al dispositivo, autorizza il browser.', 'Per ricevere l’avviso, consenti le notifiche di Personal AI.');
  }
  renderSetup = () => nativeCopy(originalSetup());
  showModal = html => originalModal(nativeCopy(html));
  appendAssistantReply = (html, status) => originalReply(nativeCopy(html), status);

  persistState = function () {
    originalPersistState();
    native.persistState(buildSavedState());
    clearTimeout(notificationSyncTimer);
    notificationSyncTimer = setTimeout(() => syncReminderAlerts(), 100);
    clearTimeout(locationSyncTimer);
    locationSyncTimer = setTimeout(() => syncNativeLocationAlerts().catch(() => {}), 150);
    scheduleAppleSync();
  };
  saveMedia = (file, key) => native.saveMedia(file, key);
  readMedia = key => native.readMedia(key);
  requestDeviceNotificationPermission = () => native.notificationPermission(true);
  showDeviceNotification = (title, body) => native.showNotification(title, body);
  stopVoiceDialogue = function () { originalStop(); native.stopSpeaking(); };
  handleAction = function (action, target) {
    if (action === 'share-note') {
      const doc = documentById(target.dataset.id);
      if (!doc || doc.type !== 'Nota') { toast('Nota non disponibile.'); return; }
      const content = '# ' + doc.title + '\n\n' + String(doc.excerpt || '') + '\n\nSalvata in Personal AI il ' + String(doc.date || DEMO_TODAY) + '.\n';
      void native.shareText(content, doc.title || 'Nota')
        .then(() => toast('Nota pronta da salvare o condividere.'))
        .catch(() => toast('Non riesco ad aprire il menu Condividi di iOS.'));
      return;
    }
    if (action === 'apple-sync-now') {
      if (appleEnabled('events') || appleEnabled('reminders')) scheduleAppleSync(true);
      else toast('Collega Calendario o Promemoria di iOS per iniziare.');
      return;
    }
    if (action === 'apple-sync-toggle') {
      const kind = target.dataset.kind;
      const setting = kind === 'events' ? 'appleEvents' : 'appleReminders';
      if (appleEnabled(kind)) {
        state.settings[setting] = false;
        delete appleStatus[kind];
        persistState();
        render('preserve');
        return;
      }
      void native.appleSyncPermission(kind, true).then(({ status }) => {
        state.settings[setting] = status === 'granted';
        appleStatus[kind] = status === 'granted' ? 'Connessione in corso…' : status === 'unsupported'
          ? 'Richiede iOS 17 o successivo.' : 'Consenti l’accesso completo nelle Impostazioni di iOS.';
        persistState();
        render('preserve');
        if (status === 'granted') scheduleAppleSync(true);
      }).catch(() => toast('Non riesco a richiedere l’accesso alle app Apple.'));
      return;
    }
    const result = originalAction(action, target);
    if (action === 'theme') persistState();
    if (action === 'setting-toggle' && target.dataset.setting === 'daily' && state.settings.daily) void authorizeAndSyncAlerts();
    return result;
  };
  renderProfile = function () {
    return nativeCopy(originalProfile()).replace('Gli avvisi web vengono inviati dal browser mentre la pagina resta aperta. Una sveglia nativa di sistema richiede la versione mobile installata.', 'Gli avvisi locali sono gestiti da iOS anche quando Personal AI è chiusa. Le sveglie di sistema usano AlarmKit su iOS 26 o successivo, previa autorizzazione. Le notifiche seguono le impostazioni iPhone.')
      .replace('<div class="settings-section"><div class="settings-heading">Avvisi</div>',
        appleSyncSettings() + '<div class="settings-section"><div class="settings-heading">Avvisi</div>');
  };
  speakAssistantReply = function (html) {
    if (!voiceConversationActive) return;
    setVoiceButton('speaking');
    setVoiceStatus('Personal AI sta parlando…');
    native.speak(speechTextFromHtml(html)).then(result => {
      if (!result.cancelled) finishVoiceReadback();
    }).catch(() => {
      voiceConversationActive = false;
      setVoiceButton('idle');
      setVoiceStatus('Risposta pronta. Tocca il microfono per continuare.');
    });
  };
  syncReminderAlerts = function () {
    if(native.planReminders){const plan=native.planReminders(state,activeInsuranceVehicles());return native.replaceAlerts(plan.items,plan.activeSources);}
    const items = [];
    if (state.settings.reminders) {
      for (const task of state.tasks.filter(item => !item.done && item.notificationActive !== false && item.notificationType)) {
        const at = alertDateTime(task);
        if (at !== null) items.push({ id: task.id, at, title: task.title, body: task.place ? 'Promemoria · ' + task.place : 'È il momento del tuo promemoria.' });
      }
      if (state.settings.insuranceAlerts) for (const doc of activeInsuranceVehicles()) {
        for (const [suffix, lead, label] of [['pre', -7, 'Controlla il rinnovo'], ['due', 0, 'Scadenza assicurativa']]) {
          const due = dateIsoOffset(doc.expiryDate, lead);
          items.push({ id: 'insurance-' + doc.id + '-' + suffix, at: alertDateTime({ due, time: '09:00' }), title: label + ' · ' + (doc.vehicle || doc.title), body: 'Dal documento assicurativo salvato in Archivio.' });
        }
      }
    }
    native.replaceAlerts(items);
  };
  cancelReminderAlert = function (id) { originalCancel(id); syncReminderAlerts(); };
  scheduleTaskAlert = async function (item, { askPermission = true, quiet = false } = {}) {
    if (!state.settings.reminders || !item.notificationType || item.notificationActive === false || (!item.insuranceAlert && !state.tasks.some(task => String(task.id) === String(item.id) && !task.done))) return false;
    const plan = native.planReminders?.(state, activeInsuranceVehicles());
    const planned = plan?.items.filter(entry => entry.source === 'task:' + item.id);
    const at = plan ? planned[0]?.at ?? null : alertDateTime(item);
    if (at === null || at <= Date.now()) {
      if (!quiet) toast(plan?.issues.find(issue => String(issue.id) === String(item.id))?.message || (at === null ? 'Imposta giorno e ora per attivare l’avviso.' : 'Scegli un orario futuro.'));
      return false;
    }
    try {
    const permission=item.notificationType==='alarm'&&native.alarmPermission?await native.alarmPermission(askPermission):{supported:true,permission:await native.notificationPermission(askPermission)};
    if(permission.supported===false){if(!quiet)toast(permission.reason||'Le sveglie di sistema richiedono iOS 26. Puoi scegliere una notifica.');return false;}
    if (permission.permission !== 'granted') {
      if (!quiet) toast('Consenti gli avvisi nelle impostazioni di Personal AI sull’iPhone.');
      return false;
    }
    const synchronized=await syncReminderAlerts();
    if(synchronized?.errors?.length){if(!quiet)toast(synchronized.errors[0].message);return false;}
    if (plan && synchronized && !planned.some(entry => [...(synchronized.notificationKeys || []), ...(synchronized.alarmKeys || [])].includes(String(entry.id)))) {
      if (!quiet) toast('Promemoria salvato. Avviso non programmato: verifica permessi e capienza della coda nelle impostazioni.');
      return false;
    }
    if (!quiet) { state.chatStatus = 'Avviso iPhone programmato per le ' + item.time; render('preserve'); }
    return true;
    } catch { if (!quiet) toast('Non riesco a programmare l’avviso. Il promemoria resta salvato.'); return false; }
  };
  authorizeAndSyncAlerts = async function () {
    try {
      const plan = native.planReminders?.(state, activeInsuranceVehicles());
      if (!plan || plan.items.some(item => item.channel !== 'alarm')) await native.notificationPermission(true);
      if (plan?.items.some(item => item.channel === 'alarm')) await native.alarmPermission?.(true);
      const result = await syncReminderAlerts();
      if (result?.errors?.length) toast(result.errors[0].message);
    } catch { toast('Controlla i permessi degli avvisi nelle impostazioni iPhone.'); }
  };
  downloadExternalBrief = async function (query = state.externalQuery, sites = state.externalSites, providers = state.externalProviders) {
    if (!String(query || '').trim()) return;
    try { await native.shareBlob(new Blob([externalBriefMarkdown(query, sites, providers)], { type: 'text/markdown' }), 'Personal-AI-ricerca.md'); }
    catch { toast('Non riesco a condividere il brief. Riprova.'); }
  };
  Object.assign(window.PersonalAIApp, { persistState, saveMedia, readMedia, syncReminderAlerts, showModal, appendAssistantReply, scheduleAppleSync });
  void syncReminderAlerts();
  void syncNativeLocationAlerts().catch(() => {});
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      void syncNativeLocationAlerts().catch(() => {});
      scheduleAppleSync(true);
    }
  });
  render('preserve');
  scheduleAppleSync(true);
}
