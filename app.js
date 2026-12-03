const icons = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  archive: '<path d="M4 4h16v4H4z"/><path d="M5 8v12h14V8M10 12h4"/>',
  "check-square": '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m7.5 12 3 3 6-6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  "map-pin": '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4L7.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1L11 7.4h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2Z"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
  moon: '<path d="M20.2 15.2A8.7 8.7 0 0 1 8.8 3.8 8.7 8.7 0 1 0 20.2 15.2Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  spark: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-4 0h8"/>',
  camera: '<path d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v11H3V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>',
  paperclip: '<path d="m8 12.5 6.7-6.7a3 3 0 0 1 4.2 4.2l-8.5 8.5a5 5 0 0 1-7.1-7.1l8.2-8.2"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  "arrow-right": '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  "arrow-up-right": '<path d="M7 17 17 7M7 7h10v10"/>',
  "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  upload: '<path d="M12 16V4m-5 5 5-5 5 5"/><path d="M4 16v4h16v-4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 17v4h16v-4"/>',
  heart: '<path d="M20.8 8.8c0 5.4-8.8 11-8.8 11s-8.8-5.6-8.8-11A4.8 4.8 0 0 1 12 6.3a4.8 4.8 0 0 1 8.8 2.5Z"/>',
  edit: '<path d="m16 4 4 4L9 19l-5 1 1-5Z"/><path d="m14 6 4 4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  pin: '<path d="m16 3 5 5-4 1-4 4-1 5-2-2-4 4-2-2 4-4-2-2 5-1 4-4z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3m-13 5h18m-11 0v2h4v-2"/>',
  dumbbell: '<path d="m6.5 6.5 11 11m-14-7 7-7m-3 14 7-7M3 10l7-7m4 18 7-7"/>',
  homepin: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/><circle cx="17" cy="8" r="2"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  audio: '<path d="M3 10v4m4-7v10m4-14v18m4-15v12m4-10v8m4-6v4"/>',
  alert: '<path d="M10.3 3.9 2.5 17.5A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.5L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 3h.01"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  sparkle: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V4h9l8.6 6.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="8" r="1"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/>'
};
const icon = (name) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || icons.spark) + "</svg>";
const interpretCommand = window.PersonalAIIntent && window.PersonalAIIntent.classifyCommand ? window.PersonalAIIntent.classifyCommand : function () { return { kind: 'note', alert: null, location: false }; };
document.querySelectorAll("[data-icon]").forEach((el) => {
  el.innerHTML = icon(el.dataset.icon);
});
function dateIsoOffset(base, days) {
  const [year, month, day] = String(base).split("-").map(Number);
  const date = new Date(year, month - 1, day, 12);
  date.setDate(date.getDate() + days);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
function dateTodayForTimezone(timeZone = "Europe/Rome") {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(/* @__PURE__ */ new Date());
  const p = Object.fromEntries(parts.map((item) => [item.type, item.value]));
  return p.year + "-" + p.month + "-" + p.day;
}
let DEMO_TODAY = dateTodayForTimezone();
const italianLongDate = (iso) => new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric" }).format(/* @__PURE__ */ new Date(iso + "T12:00:00"));
const state = {
  locationMaxRadiusMeters: 5000,
  screen: "home",
  setupComplete: false,
  demoArchiveSeeded: false,
  profileName: "Marta",
  timezone: "Europe/Rome",
  archiveFilter: "Tutti",
  archiveQuery: "",
  sortNewest: true,
  externalQuery: "",
  externalRan: false,
  externalSites: "",
  externalProviders: ["Google", "ChatGPT", "Siti web"],
  externalMessages: [],
  taskFilter: "da-fare",
  taskListView: "overview",
  taskLists: ["Personale", "Casa", "Salute", "Lavoro"],
  calendarView: "month",
  calendarMonth: DEMO_TODAY.slice(0, 7) + "-01",
  selectedDate: DEMO_TODAY,
  searchQuery: "",
  messages: [],
  typing: false,
  chatStatus: "",
  pendingAnimationIndex: null,
  taskDropAnimationId: null,
  taskHighlightId: null,
  taskHighlightPending: false,
  recording: false,
  recordingSeconds: 0,
  consents: { gallery: false, imageExtraction: false },
  tasks: [
    { id: 1, title: "Inviare i documenti al commercialista", description: "Manca la ricevuta del corso di aggiornamento.", due: dateIsoOffset(DEMO_TODAY, -2), time: "Scaduta", category: "Personale", priority: "In ritardo", recurring: false, done: false },
    { id: 2, title: "Ritirare il pacco in portineria", description: "Il pacco \xE8 arrivato stamattina.", due: DEMO_TODAY, time: "Oggi", category: "Casa", priority: "Oggi", recurring: false, done: false },
    { id: 3, title: "Chiamare il dentista per confermare", description: "Controllo semestrale, studio in via Verdi.", due: dateIsoOffset(DEMO_TODAY, 1), time: "Domani", category: "Salute", priority: "Programmata", recurring: false, done: false },
    { id: 4, title: "Pagare la bolletta della luce", description: "Addebito non attivo per questa fattura.", due: dateIsoOffset(DEMO_TODAY, 3), time: "Tra 3 giorni", category: "Casa", priority: "Programmata", recurring: false, done: false },
    { id: 5, title: "Portare la bici in officina", description: "Controllare freni e copertone posteriore.", due: dateIsoOffset(DEMO_TODAY, 4), time: new Intl.DateTimeFormat("it-IT", { weekday: "long", timeZone: "Europe/Rome" }).format(/* @__PURE__ */ new Date(dateIsoOffset(DEMO_TODAY, 4) + "T12:00:00")), category: "Personale", priority: "Programmata", recurring: false, done: false },
    { id: 6, title: "Annaffiare le piante", description: "Promemoria ogni domenica.", due: dateIsoOffset(DEMO_TODAY, 2), time: "Ogni domenica", category: "Casa", priority: "Ricorrente", recurring: true, done: false },
    { id: 7, title: "Prenotare il controllo annuale", description: "Completato il mese scorso.", due: dateIsoOffset(DEMO_TODAY, -17), time: "Completata", category: "Salute", priority: "Completata", recurring: false, done: true }
  ],
  documents: [
    { id: "assicurazione", title: "Polizza auto \u2014 rinnovo", type: "Documento", category: "Casa", date: dateIsoOffset(DEMO_TODAY, -9), expiryDate: dateIsoOffset(DEMO_TODAY, 36), source: "Email salvata", kind: "paper-sage", stamp: "AUTO", excerpt: "La polizza RCA scade il " + italianLongDate(dateIsoOffset(DEMO_TODAY, 36)) + ". Il rinnovo annuale \xE8 di \u20AC 486,00. Per mantenere la copertura, il pagamento va effettuato entro la data di scadenza.", size: "248 KB" },
    { id: "visita", title: "Referto visita oculistica", type: "PDF", category: "Salute", date: "2026-10-21", source: "Fotografia", kind: "paper-blue", stamp: "SALUTE", excerpt: "Visus nella norma. Si consiglia un controllo tra dodici mesi. Prescrizione: lenti per uso prolungato al computer.", size: "1,2 MB" },
    { id: "spesa", title: "Lista della spesa \u2014 settimana 44", type: "Nota", category: "Note", date: "2026-10-18", source: "Nota vocale", kind: "paper-cream", stamp: "NOTE", excerpt: "Caff\xE8, latte d\u2019avena, limoni, detersivo delicato e pane integrale. Ricordare anche il filtro per l\u2019acqua.", size: "2 min" },
    { id: "contratto", title: "Contratto di affitto", type: "Documento", category: "Casa", date: "2026-09-30", source: "File caricato", kind: "paper-clay", stamp: "CASA", excerpt: "Contratto di locazione a uso abitativo. Decorrenza: 1\xB0 ottobre 2024. Canone mensile: \u20AC 890,00. Scadenza: 30 settembre 2028.", size: "836 KB" },
    { id: "garanzia", title: "Garanzia macchina del caff\xE8", type: "Ricevuta", category: "Acquisti", date: "2026-09-15", source: "Fotografia", kind: "paper-sage", stamp: "ACQUISTI", excerpt: "Garanzia valida per 24 mesi dalla data di acquisto. Conservare la ricevuta per gli interventi in garanzia.", size: "624 KB" },
    { id: "riunione", title: "Appunti \u2014 idee per il viaggio", type: "Nota", category: "Note", date: "2026-08-29", source: "Nota", kind: "paper-cream", stamp: "NOTE", excerpt: "Valutare treno notturno per Vienna. Salvare indirizzo dell\u2019hotel e controllare i giorni di chiusura dei musei.", size: "4 min" },
    { id: "audio", title: "Messaggio vocale di mamma", type: "Audio", category: "Audio", date: "2026-08-18", source: "Registrazione", kind: "paper-blue", stamp: "AUDIO", excerpt: "Ricordati di prendere la ricetta in farmacia e di chiamarmi quando arrivi a casa.", size: "0:38" },
    { id: "bolletta", title: "Bolletta luce", type: "Documento", category: "Casa", date: dateIsoOffset(DEMO_TODAY, -17), expiryDate: dateIsoOffset(DEMO_TODAY, 2), source: "Email salvata", kind: "paper-clay", stamp: "CASA", excerpt: "Importo totale \u20AC 74,30. Scadenza pagamento: " + italianLongDate(dateIsoOffset(DEMO_TODAY, 2)) + ". Autolettura consigliata entro il " + italianLongDate(dateIsoOffset(DEMO_TODAY, -4)) + ".", size: "192 KB" }
  ],
  places: [
    { id: 1, name: "Casa", address: "Via delle Rose 18", kind: "home", reminder: "Quando arrivi", note: "Prendere la posta", active: true },
    { id: 2, name: "Lavoro", address: "Piazza Gae Aulenti 4", kind: "work", reminder: "Quando esci", note: "Portare il badge visitatori", active: true },
    { id: 3, name: "Officina Bianchi", address: "Via Torino 62", kind: "pin", reminder: "Quando ti avvicini", note: "Ritirare la bicicletta", active: true },
    { id: 4, name: "Palestra", address: "Corso Como 21", kind: "gym", reminder: "Quando arrivi", note: "Portare il lucchetto", active: false },
    { id: 5, name: "Farmacia Centrale", address: "Via Dante 9", kind: "pin", reminder: "Quando passi di qui", note: "Ritirare la ricetta", active: false }
  ],
  settings: { daily: true, reminders: true, suggestions: false, storage: true, insuranceAlerts: false, imageExtraction: false, galleryConnected: false, notificationChannel: "push", digestTime: "08:00", archiveAutoClean: false, archiveRetentionDays: 30, locationReminders: false, locationRadiusMeters: 250 },
  dark: (() => {
    try {
      return localStorage.getItem("personalai-theme") === "dark";
    } catch {
      return false;
    }
  })()
};
if (state.dark) document.body.classList.add("dark");
let events = {
  [DEMO_TODAY]: [{ time: "10:30", title: "Chiamare studio commercialista", place: "Promemoria", color: "green" }, { time: "18:00", title: "Yoga \u2014 lezione serale", place: "Palestra", color: "blue" }],
  [dateIsoOffset(DEMO_TODAY, 1)]: [{ time: "09:00", title: "Controllare rinnovo assicurazione", place: "Attivit\xE0", color: "clay" }],
  [dateIsoOffset(DEMO_TODAY, 3)]: [{ time: "11:00", title: "Mercato di quartiere", place: "Fuori casa", color: "green" }, { time: "18:30", title: "Annaffiare le piante", place: "Casa", color: "blue" }],
  [dateIsoOffset(DEMO_TODAY, 4)]: [{ time: "14:00", title: "Consegna pacco", place: "Casa", color: "clay" }],
  [dateIsoOffset(DEMO_TODAY, 7)]: [{ time: "16:30", title: "Controllo dal dentista", place: "Via Verdi 12", color: "blue" }],
  [dateIsoOffset(DEMO_TODAY, 11)]: [{ time: "08:45", title: "Riunione di progetto", place: "Lavoro", color: "green" }],
  [dateIsoOffset(DEMO_TODAY, 14)]: [{ time: "17:00", title: "Ritirare ricetta in farmacia", place: "Farmacia", color: "clay" }],
  [dateIsoOffset(DEMO_TODAY, 18)]: [{ time: "10:00", title: "Scadenza iscrizione corso", place: "Online", color: "green" }],
  [dateIsoOffset(DEMO_TODAY, 23)]: [{ time: "13:00", title: "Pranzo con Sara", place: "Osteria Nuova", color: "blue" }]
};
const demoCalendarTitles = new Set(Object.values(events).flat().map(item => item.title));
function normalizeCalendarEvents(source) {
  return Object.fromEntries(Object.entries(source || {}).map(([date, items]) => [date, (Array.isArray(items) ? items : []).map(item => ({ ...item, origin: item.origin || (demoCalendarTitles.has(item.title) ? 'demo' : 'manual') }))]));
}
events = normalizeCalendarEvents(events);
let locationWatchId = null;
let placeSearchResults = [];
let placeSearchTaskId = null;
let locationBiasPromise = null;
let locationSearchBias = null;
let locationSearchTimer = null;
let locationSearchRevision = 0;

const locationRadii = [[100, '100 m'], [150, '150 m'], [250, '250 m'], [350, '350 m'], [500, '500 m'], [750, '750 m'], [1000, '1 km'], [1500, '1,5 km'], [2000, '2 km'], [3000, '3 km'], [5000, '5 km']];
function defaultLocationRadius() { return Number(state.settings.locationRadiusMeters) || 250; }
function availableLocationRadii() {
  const max = Number(state.locationMaxRadiusMeters);
  if (!Number.isFinite(max) || max < 100) return [];
  const choices = locationRadii.filter(([meters]) => meters <= max);
  if (max >= 100 && !choices.some(([meters]) => meters === max)) choices.push([max, max >= 1000 ? String((max / 1000).toLocaleString('it-IT')) + ' km' : max + ' m']);
  return choices;
}
function radiusOptions(selected) {
  return availableLocationRadii().map(([meters, label]) => '<option value="' + meters + '"' + (Number(selected) === meters ? ' selected' : '') + '>' + label + '</option>').join('');
}
function hasPlaceCoordinates(place) { return Number.isFinite(place?.latitude) && Number.isFinite(place?.longitude); }
function placeNameKey(name) { return String(name || '').trim().toLocaleLowerCase('it-IT'); }
function savedPlaceNamed(name) {
  const key = placeNameKey(name);
  return state.places.find(place => hasPlaceCoordinates(place) && (placeNameKey(place.name) === key || (key === 'casa' && place.kind === 'home') || (key === 'lavoro' && place.kind === 'work')));
}
function linkTaskToPlace(task, place, radius) {
  Object.assign(task, { place: place.name, placeAddress: place.address, latitude: place.latitude, longitude: place.longitude, placeId: place.id, radiusMeters: radius, locationTrigger: true });
}
const PERSIST_KEY = "personal-ai-prototype-v2";
const persistentFields = ["setupComplete", "demoArchiveSeeded", "profileName", "timezone", "tasks", "taskLists", "documents", "places", "settings", "consents", "messages", "chatStatus", "externalQuery", "externalRan", "externalSites", "externalProviders", "externalMessages", "appleSync"];
function buildSavedState(){const saved={};persistentFields.forEach(key=>saved[key]=state[key]);saved.events=events;return saved;}
function persistState(){try{const saved=buildSavedState();localStorage.setItem(PERSIST_KEY,JSON.stringify(saved));window.PersonalAINative?.persistState?.(saved);state.storageError=false;return true;}catch(error){state.storageError=true;console.warn('Salvataggio non riuscito',error);return false;}}

function loadPersistedState() {
  let migratedArchiveDates = false;
  try {
    const saved = JSON.parse(localStorage.getItem(PERSIST_KEY) || "null");
    if (saved) {
      persistentFields.forEach((key) => {
        if (saved[key] !== void 0) state[key] = saved[key];
      });
      state.settings = { ...state.settings, ...saved.settings };
      state.consents = { ...state.consents, ...saved.consents };
      // Existing installations already passed the demo-seed phase. This also
      // protects archives that the user deliberately cleared in older builds.
      state.demoArchiveSeeded = true;
      // Retention measures time in this archive, not the date printed on an
      // old document. Preserve legacy records by assigning a migration time.
      for (const doc of state.documents) {
        if (!doc.demoExample && !doc.savedAt && !doc.createdAt) {
          doc.savedAt = new Date().toISOString();
          migratedArchiveDates = true;
        }
      }
      if (saved.events) events = normalizeCalendarEvents(saved.events);
    }
  } catch (error) {
    console.warn("Dati locali non leggibili", error);
  }
  if (migratedArchiveDates) persistState();
  state.screen = state.setupComplete ? "home" : "setup";
  document.body.classList.toggle("dark", state.dark);
}
loadPersistedState();
function seedDemoArchive() {
  if (state.demoArchiveSeeded) return;
  const demoRecords = [
    { id: "assicurazione-yaris-2024", title: "Polizza RCA \u2014 Toyota Yaris \xB7 2024", vehicle: "Toyota Yaris", type: "Documento", category: "Veicoli", date: "2024-10-22", expiryDate: "2024-12-12", source: "Email archiviata", kind: "paper-sage", stamp: "AUTO", excerpt: "Certificato assicurativo Toyota Yaris, targa AB123CD. Copertura RCA valida fino al 12 dicembre 2024. Documento storico, sostituito dal rinnovo successivo.", size: "214 KB", historical: true },
    { id: "assicurazione-yaris-2022", title: "Polizza RCA \u2014 Toyota Yaris \xB7 2022", vehicle: "Toyota Yaris", type: "Documento", category: "Veicoli", date: "2022-10-20", expiryDate: "2022-12-12", source: "Archivio email", kind: "paper-clay", stamp: "AUTO", excerpt: "Certificato assicurativo storico Toyota Yaris, targa AB123CD. Scadenza 12 dicembre 2022. Conservato come riferimento; non attivo.", size: "198 KB", historical: true },
    { id: "assicurazione-scooter", title: "Polizza RCA \u2014 Honda SH 150", vehicle: "Honda SH 150", type: "Documento", category: "Veicoli", date: dateIsoOffset(DEMO_TODAY, -20), expiryDate: dateIsoOffset(DEMO_TODAY, 24), source: "PDF salvato", kind: "paper-blue", stamp: "MOTO", excerpt: "Certificato assicurativo Honda SH 150, targa XY456ZZ. Copertura RCA con scadenza " + italianLongDate(dateIsoOffset(DEMO_TODAY, 24)) + ". Verificare il rinnovo sul documento originale.", size: "306 KB" },
    { id: "assicurazione-camper", title: "Polizza camper \u2014 Fiat Ducato", vehicle: "Fiat Ducato camper", type: "Documento", category: "Veicoli", date: dateIsoOffset(DEMO_TODAY, -90), expiryDate: dateIsoOffset(DEMO_TODAY, 153), source: "File caricato", kind: "paper-cream", stamp: "CAMPER", excerpt: "Polizza assicurativa del camper Fiat Ducato, targa CD789EF. Scadenza copertura " + italianLongDate(dateIsoOffset(DEMO_TODAY, 153)) + ". Riferimento estratto dal certificato dimostrativo.", size: "441 KB" },
    { id: "foto-vacanza-2018", title: "Fotografie \xB7 vacanza al lago", type: "Fotografia", category: "Viaggi", date: "2018-07-14", source: "Galleria importata \xB7 esempio", kind: "paper-blue", stamp: "FOTO", excerpt: "Album dimostrativo di fotografie del lago, conservato dal 14 luglio 2018.", size: "8 foto" },
    { id: "foto-casa-2019", title: "Fotografia \xB7 contatori di casa", type: "Fotografia", category: "Casa", date: "2019-02-03", source: "Galleria importata \xB7 esempio", kind: "paper-sage", stamp: "FOTO", excerpt: "Foto storica dei contatori di casa, acquisita il 3 febbraio 2019. Lettura da verificare sul documento originale.", size: "1 foto" },
    { id: "foto-garanzia-2020", title: "Fotografia \xB7 garanzia lavatrice", type: "Fotografia", category: "Casa", date: "2020-05-19", source: "Galleria importata \xB7 esempio", kind: "paper-cream", stamp: "FOTO", excerpt: "Fotografia della ricevuta e garanzia della lavatrice, datata 19 maggio 2020.", size: "2 foto" },
    { id: "foto-visita-2021", title: "Fotografia \xB7 appuntamento medico", type: "Fotografia", category: "Salute", date: "2021-09-07", source: "Galleria importata \xB7 esempio", kind: "paper-clay", stamp: "FOTO", excerpt: "Immagine dimostrativa di un promemoria di visita del 7 settembre 2021.", size: "1 foto" },
    { id: "foto-ricetta-2022", title: "Fotografia \xB7 ricetta di famiglia", type: "Fotografia", category: "Note", date: "2022-12-24", source: "Galleria importata \xB7 esempio", kind: "paper-cream", stamp: "FOTO", excerpt: "Foto storica di una ricetta annotata a mano, conservata dal 24 dicembre 2022.", size: "3 foto" },
    { id: "foto-auto-2023", title: "Fotografia \xB7 revisione Toyota Yaris", type: "Fotografia", category: "Veicoli", date: "2023-06-11", source: "Galleria importata \xB7 esempio", kind: "paper-sage", stamp: "FOTO", excerpt: "Fotografia dimostrativa del promemoria per la revisione Toyota Yaris, datata 11 giugno 2023.", size: "1 foto" }
  ];
  demoRecords.forEach(doc => doc.demoExample = true);
  const existing = new Map(state.documents.map((d) => [d.id, d]));
  for (const doc of demoRecords) {
    const prior = existing.get(doc.id);
    if (!prior) state.documents.push(doc);
    else if (["assicurazione-scooter", "assicurazione-camper"].includes(doc.id)) Object.assign(prior, doc);
    else prior.demoExample = true;
  }
  const legacy = state.documents.find((d) => d.id === "assicurazione");
  if (legacy) {
    Object.assign(legacy, { title: "Polizza auto \u2014 rinnovo", date: dateIsoOffset(DEMO_TODAY, -9), expiryDate: dateIsoOffset(DEMO_TODAY, 36), excerpt: "La polizza RCA scade il " + italianLongDate(dateIsoOffset(DEMO_TODAY, 36)) + ". Il rinnovo annuale \xE8 di \u20AC 486,00. Per mantenere la copertura, il pagamento va effettuato entro la data di scadenza.", demoExample: true });
    if (!legacy.vehicle) legacy.vehicle = "Toyota Yaris";
  }
  state.demoArchiveSeeded = true;
  persistState();
}
seedDemoArchive();
cleanArchiveByRetention();
// Push the already-saved WebView state into the iOS App Group on every launch.
// This also migrates existing installations whose localStorage predates widgets.
persistState();
document.addEventListener('visibilitychange', () => { if (!document.hidden) cleanArchiveByRetention(); });
let mediaDbPromise = null;
function openMediaDb() {
  if (!("indexedDB" in window)) return Promise.reject(new Error("IndexedDB non disponibile"));
  if (mediaDbPromise) return mediaDbPromise;
  mediaDbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open("PersonalAIPrototypeMedia", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("files");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return mediaDbPromise;
}
async function saveMedia(file, key) {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files", "readwrite");
    tx.objectStore("files").put(file, key);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}
async function readMedia(key) {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files", "readonly");
    const request = tx.objectStore("files").get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}
async function deleteMedia(key) {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files", "readwrite");
    tx.objectStore("files").delete(key);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}
const main = document.getElementById("main");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modal-content");
let toastTimer = null;
let recordTimer = null;
let chatReplyQueue = Promise.resolve();
let pendingChatReplies = 0;
let reminderAlertTimers = /* @__PURE__ */ new Map();
let notificationRegistrationPromise = null;
let reminderAlarmAudio = null;
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
const dateObj = (iso) => {
  const p = iso.split("-").map(Number);
  return new Date(p[0], p[1] - 1, p[2], 12);
};
const isoDate = (date) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
const fmt = (iso, options = { day: "numeric", month: "long" }) => new Intl.DateTimeFormat("it-IT", options).format(dateObj(iso));
const weekday = (iso, options = { weekday: "long" }) => new Intl.DateTimeFormat("it-IT", options).format(dateObj(iso));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const remainingTasks = () => state.tasks.filter((t) => !t.done).length;
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
}
function showModal(html) {
  if (mediaPreviewUrl) {
    URL.revokeObjectURL(mediaPreviewUrl);
    mediaPreviewUrl = null;
  }
  modalContent.innerHTML = html;
  modal.showModal();
  modal.querySelectorAll("[data-icon]").forEach((el) => el.innerHTML = icon(el.dataset.icon));
}
function closeModal() {
  if (state.recording) {
    clearInterval(recordTimer);
    state.recording = false;
  }
  if (pendingPhotoUrl) {
    URL.revokeObjectURL(pendingPhotoUrl);
    pendingPhotoUrl = null;
  }
  if (mediaPreviewUrl) {
    URL.revokeObjectURL(mediaPreviewUrl);
    mediaPreviewUrl = null;
  }
  pendingPhoto = null;
  modal.close();
  modalContent.innerHTML = "";
}
function updateNav() {
  document.body.classList.toggle("setup-mode", state.screen === "setup");
  document.body.classList.toggle("chat-home", state.screen === "home");
  document.body.classList.toggle("reminders-screen", state.screen === "tasks");
  const themeIcon = document.querySelector('[data-action="theme"] [data-icon]');
  if (themeIcon) themeIcon.innerHTML = icon(state.dark ? "sun" : "moon");
  document.querySelectorAll("[data-go]").forEach((el) => el.classList.toggle("is-active", el.dataset.go === state.screen));
  document.querySelectorAll('[data-go="places"]').forEach((el) => el.classList.toggle("is-active", state.screen === "places"));
  const account = document.querySelector(".avatar-button");
  if (account) {
    const initial = String(state.profileName || "P").trim().charAt(0).toLocaleUpperCase("it-IT") || "P";
    account.textContent = initial;
    account.setAttribute("aria-label", "Apri profilo di " + state.profileName);
  }
  document.getElementById("task-count").textContent = remainingTasks();
}
function preferredScrollBehavior() { return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"; }
function render(scrollMode = "preserve") {
  const oldDay = DEMO_TODAY;
  DEMO_TODAY = dateTodayForTimezone(state.timezone || "Europe/Rome");
  if (oldDay !== DEMO_TODAY) {
    if (state.selectedDate === oldDay) state.selectedDate = DEMO_TODAY;
    state.calendarMonth = DEMO_TODAY.slice(0, 7) + "-01";
  }
  const previous = document.getElementById("chat-history");
  const initialHomeHistory = state.screen === "home" && !previous;
  const oldTop = previous?.scrollTop || 0;
  const oldHeight = previous?.scrollHeight || 0;
  const oldClient = previous?.clientHeight || 0;
  const wasNearBottom = !previous || oldHeight - oldTop - oldClient < 100;
  updateNav();
  persistState();
  const views = { setup: renderSetup, home: renderHome, archive: renderArchive, search: renderSearch, "external-search": renderExternalSearch, tasks: renderTasks, calendar: renderCalendar, places: renderPlaces, profile: renderProfile };
  const keepComposer = state.screen === 'home' && previous?.closest?.('.home-chat');
  if (keepComposer) {
    // Keep the input and keyboard alive while messages change.
    const next = document.createElement('div');
    next.innerHTML = renderHome();
    previous.innerHTML = next.querySelector('#chat-history').innerHTML;
    document.querySelector('#chat-save-status span:last-child').textContent = state.chatStatus || 'Pronto · scrivi, parla o aggiungi un file';
  } else main.innerHTML = '<div class="screen-enter">' + (views[state.screen] || renderHome)() + "</div>";
  if (state.screen === "home") state.pendingAnimationIndex = null;
  const receiptId = state.screen === "home" ? state.taskDropAnimationId : null;
  if (receiptId !== null) state.taskDropAnimationId = null;
  if (!keepComposer && !modal.open) main.focus({ preventScroll: true });
  main.querySelectorAll("[data-icon]").forEach((el) => el.innerHTML = icon(el.dataset.icon));
  if (receiptId !== null) requestAnimationFrame(() => main.querySelectorAll(".task-drop-receipt").forEach((receipt) => {
    if (Number(receipt.dataset.id) === Number(receiptId)) receipt.classList.add("is-dropping");
  }));
  if (state.screen === "tasks" && state.taskHighlightPending) {
    const highlightId = state.taskHighlightId;
    state.taskHighlightPending = false;
    requestAnimationFrame(() => {
      const row = main.querySelector('[data-task-id="' + highlightId + '"]');
      if (row) {
        row.scrollIntoView({ behavior: preferredScrollBehavior(), block: "center" });
        row.classList.add("task-row--just-added");
        setTimeout(() => {
          row.classList.remove("task-row--just-added", "has-recent-add");
          if (Number(state.taskHighlightId) === Number(highlightId)) state.taskHighlightId = null;
        }, 1900);
      }
    });
  }
  if (state.screen === "home") {
    const followLatest = (instant = false) => {
      const history = document.getElementById("chat-history");
      if (!history) return;
      const bottom = Math.max(0, history.scrollHeight - history.clientHeight);
      if (scrollMode === "bottom" || initialHomeHistory || wasNearBottom) {
        history.scrollTo({ top: bottom, behavior: instant ? "instant" : preferredScrollBehavior() });
      } else history.scrollTop = Math.min(oldTop, bottom);
    };
    requestAnimationFrame(() => requestAnimationFrame(() => followLatest(initialHomeHistory)));
    // iOS WebView may finish restoring its viewport after the first paint.
    // Re-pin only the first open (or a deliberate new-message scroll).
    if (initialHomeHistory || scrollMode === "bottom") setTimeout(() => followLatest(true), 180);
  }
}
function renderSetup() {
  return '<div class="setup-wrap"><div class="setup-brand"><span class="brand-mark"><span></span><span></span><span></span></span><span class="brand-name">personal<span>ai</span></span></div><span class="setup-step">LA TUA ESPERIENZA \xB7 1/1</span><h1>Prima di iniziare,<br>decidiamo insieme.</h1><p class="setup-lead">Personal AI si adatta a come vuoi ricordare le cose. Le scelte sono modificabili in qualsiasi momento.</p><form id="setup-form" data-form="setup"><div class="setup-section"><div class="form-row"><div class="form-field"><label for="setup-name">Come ti chiami?</label><input id="setup-name" name="name" value="' + esc(state.profileName) + '" required maxlength="32"/></div><div class="form-field"><label for="setup-timezone">Fuso orario</label><select id="setup-timezone" name="timezone"><option value="Europe/Rome" ' + (state.timezone === 'Europe/Rome' ? 'selected' : '') + '>Roma (Italia)</option><option value="Europe/London" ' + (state.timezone === 'Europe/London' ? 'selected' : '') + '>Londra</option><option value="America/New_York" ' + (state.timezone === 'America/New_York' ? 'selected' : '') + '>New York</option></select></div></div><div class="form-row"><div class="form-field"><label for="setup-channel">Avvisi preferiti</label><select id="setup-channel" name="channel"><option value="push" ' + (state.settings.notificationChannel === 'push' ? 'selected' : '') + '>Notifica push</option><option value="alarm" ' + (state.settings.notificationChannel === 'alarm' ? 'selected' : '') + '>Sveglia</option></select></div><div class="form-field"><label for="setup-digest">Riepilogo del giorno</label><input id="setup-digest" name="digest" type="time" value="' + esc(state.settings.digestTime || "08:00") + '"/></div></div></div><div class="setup-section"><div class="settings-heading">Avvisi da documenti</div><label class="consent-row"><input type="checkbox" name="insurance" ' + (state.settings.insuranceAlerts ? "checked" : "") + '/><span><strong>Scadenze assicurative</strong><small>Se trovo una polizza e una data di scadenza confermata, aggiungo un avviso 7 giorni prima e uno il giorno della scadenza.</small></span></label><label class="consent-row"><input type="checkbox" name="gallery-consent" ' + (state.consents.gallery ? "checked" : "") + '/><span><strong>Importare foto dalla galleria</strong><small>Richiedi consenso ogni volta che selezioni immagini. Questa versione web non legge la galleria in background.</small></span></label></div><p class="setup-privacy">' + icon("lock") + ' Le foto singole vengono lette sul dispositivo solo dopo che le selezioni. Nessun backend \xE8 collegato. Le note e le preferenze si salvano in questo browser.</p><button class="btn btn-primary setup-submit" type="submit">Entra nel tuo spazio ' + icon("arrow-right") + "</button></form></div>";
}
function pageHeading(kicker, title, description, action = "") {
  return '<div class="page-heading"><div><div class="eyebrow"><span class="tiny-dot"></span>' + kicker + "</div><h1>" + title + "</h1><p>" + description + "</p></div>" + action + "</div>";
}
function sectionTitle(title, sub = "", link = "") {
  return '<div class="section-title"><div><h2>' + title + "</h2>" + (sub ? "<p>" + sub + "</p>" : "") + "</div>" + link + "</div>";
}
function dueList() {
  const items = [];
  if (state.settings.insuranceAlerts && state.settings.reminders) {
    for (const polizza of activeInsuranceVehicles()) {
      const lead = new Date(dateObj(polizza.expiryDate));
      lead.setDate(lead.getDate() - 7);
      const before = isoDate(lead);
      const vehicle = polizza.vehicle || polizza.title;
      if (before >= DEMO_TODAY) items.push({ date: before, title: "Controlla il rinnovo \xB7 " + vehicle, detail: "7 giorni prima \xB7 " + (state.settings.notificationChannel === "alarm" ? "Sveglia" : "Notifica push"), kind: "clay" });
      if (polizza.expiryDate >= DEMO_TODAY) items.push({ date: polizza.expiryDate, title: "Scadenza assicurazione \xB7 " + vehicle, detail: "Dalla polizza pi\xF9 recente per questo veicolo", kind: "clay" });
    }
  }
  state.tasks.filter((t) => !t.done && t.due >= DEMO_TODAY).forEach((t) => items.push({ date: t.due, title: t.title, detail: t.place || t.category, kind: t.due === DEMO_TODAY ? "clay" : "green" }));
  items.sort((a, b) => a.date.localeCompare(b.date));
  const shown = items.slice(0, 3);
  return '<article class="card upcoming-card">' + sectionTitle("Prossime scadenze", "", '<button class="text-link" data-go="calendar">Calendario ' + icon("arrow-right") + "</button>") + (shown.length ? shown.map((item) => '<button class="due-item due-button" data-action="go-date" data-date="' + item.date + '"><span class="due-date"><b>' + String(dateObj(item.date).getDate()).padStart(2, "0") + "</b><span>" + new Intl.DateTimeFormat("it-IT", { month: "short" }).format(dateObj(item.date)).replace(".", "") + '</span></span><span class="due-copy"><strong>' + esc(item.title) + "</strong><span>" + esc(item.detail) + '</span></span><span class="due-type ' + item.kind + '"></span></button>').join("") : '<div class="list-empty" style="padding:22px 8px">Nessuna scadenza vicina.</div>') + "</article>";
}
function taskMini(t) {
  return '<div class="task-mini"><button class="check-button ' + (t.done ? "is-done" : "") + '" data-action="toggle-task" data-id="' + t.id + '" aria-label="' + (t.done ? "Segna da fare" : "Completa attivit\xE0") + '">' + icon("check") + '</button><div class="task-mini-content"><strong>' + esc(t.title) + "</strong><span>" + esc(t.category) + (t.recurring ? " \xB7 ricorrente" : "") + '</span></div><span class="task-time ' + (t.due < DEMO_TODAY ? "is-late" : "") + '">' + esc(t.time) + "</span></div>";
}
function renderHome() {
  const conversation = state.messages.length ? state.messages.map((m, index) => '<article class="chat-bubble ' + (state.pendingAnimationIndex === index ? "is-entering " : "") + (m.role === "user" ? "is-user" : "is-assistant") + '" style="--message-index:' + index + '"><div class="chat-bubble-author">' + (m.role === "ai" ? icon("spark") + "<strong>Personal AI</strong>" : "") + "<time>" + esc(m.time || "Adesso") + '</time></div><div class="chat-bubble-body">' + m.html + "</div>" + (m.sources && m.sourceExpanded ? '<div class="source-chips">' + m.sources.filter(id=>documentById(id)).map((id) => '<button class="source-chip" data-action="doc-open" data-id="' + id + '">' + icon("file-text") + esc(documentById(id).title) + "</button>").join("") + "</div>" : "") + "</article>").join("") : '<article class="chat-bubble is-assistant welcome-bubble"><div class="chat-bubble-author">' + icon("spark") + '<strong>Personal AI</strong><time>Ora</time></div><div class="chat-bubble-body"><p>Ciao ' + esc(state.profileName) + ", dimmi pure cosa vuoi ricordare o ritrovare.</p><p>Puoi scrivere, parlare o aggiungere una foto o un file.</p></div></article>";
  const typing = state.typing ? '<div class="typing-bubble" role="status" aria-label="Personal AI sta scrivendo"><span>Personal AI sta scrivendo</span><i></i><i></i><i></i></div>' : "";
  const status = state.chatStatus || "Pronto \xB7 scrivi, parla o aggiungi un file";
  return '<section class="home-chat" aria-label="Chat con Personal AI"><header class="chat-screen-header"><span class="chat-header-avatar">' + icon("spark") + '</span><div><strong>Personal AI</strong><small>La tua conversazione personale</small></div><span class="chat-online-dot" title="Pronto"></span></header><div class="chat-history" id="chat-history" role="log" aria-live="polite" aria-relevant="additions text">' + conversation + typing + '</div><footer class="chat-dock"><div class="chat-save-status" id="chat-save-status" aria-live="polite"><span class="status-check">' + icon("check") + "</span><span>" + esc(status) + '</span></div><div class="chat-input-row"><button type="button" class="chat-mic-button" data-action="voice" aria-label="Parla con Personal AI">' + icon("mic") + '</button><form class="composer chat-composer" id="ask-form"><textarea name="question" placeholder="Messaggio\u2026" aria-label="Scrivi un messaggio" rows="1"></textarea><div class="composer-bottom"><div class="composer-tools"><button class="composer-tool" type="button" data-action="photo" aria-label="Aggiungi una foto">' + icon("camera") + '</button><button class="composer-tool" type="button" data-action="attach" aria-label="Allega un file">' + icon("paperclip") + '</button><button class="composer-tool" type="button" data-action="place-search" aria-label="Cerca un luogo e imposta un promemoria di prossimità">' + icon("map-pin") + '</button></div><button class="send-button" type="submit" aria-label="Invia messaggio">' + icon("send") + "</button></div></form></div></footer></section>";
}
function documentById(id) {
  return state.documents.find((d) => d.id === id) || null;
}
function paperPreview(doc) {
  if (doc.type === "Audio" || doc.category === "Audio") return '<div class="doc-visual-icon">' + icon("audio") + "</div>";
  if (doc.type === "Fotografia") return '<div class="photo-preview photo-tone-' + esc(doc.kind || "paper-sage") + '"><span class="photo-sun"></span><span class="photo-hill photo-hill-back"></span><span class="photo-hill photo-hill-front"></span><span class="photo-date">' + cap(fmt(doc.date, { day: "numeric", month: "short", year: "numeric" })) + "</span></div>";
  if (doc.type === "Nota") return '<div class="paper-preview"><div class="paper-tag">' + esc(doc.stamp) + '</div><div class="paper-heading"></div><div class="paper-line"></div><div class="paper-line medium"></div><div class="paper-line short"></div><div class="paper-line"></div><div class="paper-line medium"></div></div>';
  return '<div class="paper-preview"><div class="paper-tag">' + esc(doc.stamp) + '</div><span class="paper-stamp">' + esc(doc.stamp.slice(0, 4)) + '</span><div class="paper-heading"></div><div class="paper-line"></div><div class="paper-line medium"></div><div class="paper-line"></div><div class="paper-line short"></div><div class="paper-line medium"></div></div>';
}
function renderDocCard(doc) {
  return '<article class="card document-card" data-action="doc-open" data-id="' + esc(doc.id) + '"><div class="document-art ' + esc(doc.kind) + '">' + paperPreview(doc) + '<span class="document-type-badge">' + esc(doc.type) + '</span></div><div class="document-card-body"><h3 class="document-card-title">' + esc(doc.displayName || doc.title) + '</h3><div class="document-card-meta">' + cap(fmt(doc.date, { day: "numeric", month: "short" })) + '<span class="dot"></span>' + esc(doc.source) + '</div><div class="document-card-footer"><span class="category-tag">' + esc(doc.category) + "</span>" + icon("chevron-right") + "</div></div></article>";
}
function filteredDocuments() {
  let docs = state.documents.slice();
  if (state.archiveFilter === "Documenti") docs = docs.filter((d) => ["Documento", "PDF", "Ricevuta"].includes(d.type));
  else if (state.archiveFilter === "Fotografie") docs = docs.filter((d) => d.type === "Fotografia" || d.source === "Fotografia" || d.category === "Fotografie");
  else if (state.archiveFilter === "Galleria") docs = docs.filter((d) => d.type === "Fotografia" && (String(d.source || "").toLocaleLowerCase("it-IT").includes("galleria") || String(d.id).startsWith("gallery-")));
  else if (state.archiveFilter !== "Tutti") docs = docs.filter((d) => d.category === state.archiveFilter || d.type === state.archiveFilter);
  if (state.archiveQuery.trim()) {
    const q = state.archiveQuery.toLowerCase();
    docs = docs.filter((d) => [d.title, d.displayName, d.type, d.category, d.source, d.excerpt, d.ocrText, d.ownerName, d.vehicle, d.make, d.model, d.plate].filter(Boolean).join(" ").toLowerCase().includes(q));
  }
  docs.sort((a, b) => state.sortNewest ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
  return docs;
}
function retentionDays() { return Math.max(1, Number(state.settings.archiveRetentionDays) || 30); }
function archiveCleanupPanel() {
  return '<section class="card archive-maintenance"><div><strong>Pulizia archivio</strong><small>' + (state.settings.archiveAutoClean ? 'Elimino automaticamente i contenuti più vecchi di ' + retentionDays() + ' giorni.' : 'La pulizia automatica è disattivata.') + '</small></div><div class="setting-row"><span class="setting-copy"><strong>Pulisci automaticamente</strong><small>Si applica alla data di salvataggio.</small></span><button class="switch" role="switch" aria-checked="' + state.settings.archiveAutoClean + '" aria-label="Pulisci automaticamente l’archivio" data-action="setting-toggle" data-setting="archiveAutoClean"></button></div><label class="form-field"><span>Conserva per</span><select id="archive-retention"><option value="1" ' + (retentionDays() === 1 ? 'selected' : '') + '>1 giorno</option><option value="7" ' + (retentionDays() === 7 ? 'selected' : '') + '>1 settimana</option><option value="30" ' + (retentionDays() === 30 ? 'selected' : '') + '>1 mese</option><option value="365" ' + (retentionDays() === 365 ? 'selected' : '') + '>1 anno</option></select></label><button type="button" class="btn btn-danger" data-action="archive-clear">Svuota archivio</button></section>';
}
function removeArchiveDocuments(documents) {
  const ids = new Set(documents.map(doc => String(doc.id)));
  const clearsAllDocuments = ids.size > 0 && ids.size >= state.documents.length;
  const linkedTasks = state.tasks.filter(task => ids.has(String(task.sourceDocumentId)));
  const mediaKeys = new Set();
  for (const doc of documents) {
    if (doc.mediaKey) mediaKeys.add(doc.mediaKey);
    for (const page of [...(doc.ocrPages || []), ...(doc.previousPages || [])]) if (page.mediaKey) mediaKeys.add(page.mediaKey);
  }
  for (const key of mediaKeys) {
    if (window.PersonalAINative?.removeMedia) void window.PersonalAINative.removeMedia(key).catch(() => {});
    else if ('indexedDB' in window) void deleteMedia(key).catch(() => {});
  }
  state.documents = state.documents.filter(doc => !ids.has(String(doc.id)));
  state.tasks = state.tasks.filter(task => !ids.has(String(task.sourceDocumentId)));
  events = Object.fromEntries(Object.entries(events).map(([date, items]) => [date, items.filter(item => !ids.has(String(item.sourceDocumentId)) && !(clearsAllDocuments && ['demo','archive'].includes(item.origin)))]).filter(([, items]) => items.length));
  linkedTasks.forEach(task => cancelReminderAlert(task.id));
  persistState();
  syncReminderAlerts();
  void syncNativeLocationAlerts().catch(() => {});
}
function archiveSavedAt(doc) {
  const candidates = [doc?.savedAt, doc?.createdAt, doc?.date];
  for (const value of candidates) {
    if (typeof value === 'number' && Number.isFinite(value) && value > 0) return value;
    const text = String(value || '').trim();
    if (!text) continue;
    if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
      const parsed = Date.parse(text + 'T23:59:59');
      if (Number.isFinite(parsed)) return parsed;
    } else {
      const parsed = Date.parse(text);
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return null;
}
function cleanArchiveByRetention(now = Date.now()) {
  if (!state.settings.archiveAutoClean) return 0;
  const cutoff = now - retentionDays() * 86400000;
  const expired = state.documents.filter(doc => !doc.demoExample && archiveSavedAt(doc) !== null && archiveSavedAt(doc) < cutoff);
  if (expired.length) removeArchiveDocuments(expired);
  return expired.length;
}
function renderArchive() {
  const filters = ["Tutti", "Documenti", "Fotografie", "Galleria", "Audio", "Note", "Casa", "Salute"];
  const docs = filteredDocuments();
  return '<div class="page-wrap">' + pageHeading("La tua memoria", "Archivio", "Documenti, foto, note e registrazioni. Tutto quello che hai scelto di conservare.", '<button type="button" class="btn btn-primary" data-action="add-note">' + icon("plus") + '<span class="btn-label">Nuova nota</span></button>') + '<div class="archive-section-shortcut"><button type="button" class="archive-section-tile" data-action="archive-filter" data-filter="Galleria"><span class="archive-section-icon">' + icon("camera") + "</span><span><strong>Foto dalla galleria</strong><small>" + state.documents.filter((d) => d.type === "Fotografia" && (String(d.source || "").toLocaleLowerCase("it-IT").includes("galleria") || String(d.id).startsWith("gallery-"))).length + " elementi \xB7 raccolta separata</small></span>" + icon("chevron-right") + '</button></div><div class="archive-toolbar"><label class="field-search">' + icon("search") + '<input id="archive-search" type="search" placeholder="Cerca nei tuoi ricordi\u2026" value="' + esc(state.archiveQuery) + '" aria-label="Cerca nell\u2019archivio"></label><select id="archive-sort" class="filter-select" aria-label="Ordina archivio"><option value="newest" ' + (state.sortNewest ? "selected" : "") + '>Pi\xF9 recenti</option><option value="oldest" ' + (!state.sortNewest ? "selected" : "") + '>Pi\xF9 vecchi</option></select><button class="btn" type="button" data-action="attach" title="Aggiungi un file">' + icon("plus") + '<span class="btn-label">Aggiungi</span></button></div><div class="filter-pills">' + filters.map((f) => '<button class="filter-pill ' + (state.archiveFilter === f ? "is-active" : "") + '" data-action="archive-filter" data-filter="' + f + '">' + f + "</button>").join("") + '</div><div class="archive-meta"><span id="archive-count">' + docs.length + ' elementi nel tuo archivio</span><span>Le categorie si organizzano da sole</span></div><div class="archive-grid" id="archive-grid">' + (docs.length ? docs.map(renderDocCard).join("") : state.archiveFilter === "Galleria" ? '<div class="list-empty card gallery-empty" style="grid-column:1/-1">' + icon("camera") + '<strong>La raccolta \xE8 vuota</strong><span>Consenti l\u2019accesso alla galleria per scegliere le foto da aggiungere. In questa demo verranno importate solo quelle selezionate.</span><button type="button" class="btn btn-primary" data-action="setting-toggle" data-setting="galleryConnected">Scegli foto dalla galleria</button></div>' : '<div class="list-empty card" style="grid-column:1/-1">' + icon("search") + "Non ho trovato nulla. Prova con un\u2019altra parola.</div>") + "</div></div>";
}
function isCurrentOwnerCvDocument(doc, query) {
  const asksForCv = /\bcv\b|curriculum|resume/i.test(String(query || ""));
  const containsCv = /\bcv\b|curriculum|resume/i.test([doc.title, doc.displayName, doc.excerpt, doc.ocrText].filter(Boolean).join(" "));
  const ownerMatches = String(doc.ownerName || "").trim().toLocaleLowerCase("it-IT") === String(state.profileName || "").trim().toLocaleLowerCase("it-IT");
  return asksForCv && containsCv && ownerMatches;
}
function renderSearch() {
  const query = state.searchQuery || "";
  const lower = query.toLocaleLowerCase("it-IT");
  const stop = ["quando", "della", "delle", "dello", "devo", "quale", "quali", "cerca", "nella", "nelle", "per", "con", "oggi", "ricordami", "mostrami", "mostra", "mio", "mia", "scade", "scadenza", "informazione"];
    const terms = lower.split(/[^\p{L}\p{N}]+/u).filter((x) => (x.length > 2 || x === "cv") && !stop.includes(x));
  const matches = state.documents.filter((d) => {
    const text = [d.title, d.displayName, d.category, d.excerpt, d.ocrText, d.source, d.ownerName, d.vehicle, d.plate].filter(Boolean).join(" ").toLocaleLowerCase("it-IT");
    return terms.some((term) => text.includes(term)) || isCurrentOwnerCvDocument(d, query);
  }).sort((a, b) => b.date.localeCompare(a.date));
  const taskMatches = state.tasks.filter((t) => {
    const text = (t.title + " " + t.description + " " + t.place + " " + t.category).toLocaleLowerCase("it-IT");
    return terms.some((term) => text.includes(term));
  }).sort((a, b) => a.due.localeCompare(b.due));
  const isInsurance = /assic|auto|polizza|rinnovo/i.test(query);
  const isTask = /oggi|attivit|fare|compito|promemoria/i.test(query) || taskMatches.length > 0;
  let src = [];
  let answer = "";
  let origin = "Archivio personale";
  if (!query.trim()) {
    origin = "Ricerca personale";
    answer = "<p>Scrivi o detta una domanda. Cercher\xF2 tra le note, i documenti e le attivit\xE0 che hai salvato.</p>";
  } else if (isInsurance) {
    const doc = latestInsurance() || documentById("assicurazione");
    if(!doc){return '<div class="page-wrap"><h1>Ricerca personale</h1><p>Nessuna polizza salvata.</p><button class="btn" data-go="home">Torna alla chat</button></div>';}
    src = [doc.id];
    const expiry = doc.expiryDate ? cap(fmt(doc.expiryDate, { day: "numeric", month: "long", year: "numeric" })) : "non indicata";
    answer = "<p>La scadenza pi\xF9 recente che hai salvato \xE8 <strong>" + esc(expiry) + "</strong>.</p><p>" + esc(doc.excerpt) + "</p>" + (state.settings.insuranceAlerts && state.settings.reminders ? "<p>Promemoria assicurativi attivi: 7 giorni prima e il giorno della scadenza.</p>" : "<p>Gli avvisi automatici per le polizze sono disattivati. La data resta consultabile.</p>");
  } else if (isTask) {
    origin = "Elenco attivit\xE0";
    const todos = taskMatches.length ? taskMatches : state.tasks.filter((t) => !t.done).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 3);
    src = [...new Set(todos.map((t) => t.sourceDocumentId).filter(Boolean))];
    answer = todos.length ? "<p>" + (taskMatches.length ? "Ho trovato" : "Hai") + " <strong>" + todos.length + " " + (todos.length === 1 ? "attivit\xE0" : "attivit\xE0") + "</strong> " + (taskMatches.length ? "corrispondenti:" : "da ricordare:") + "</p><ul>" + todos.slice(0, 5).map((t) => "<li><strong>" + esc(t.title) + "</strong> \xB7 " + cap(fmt(t.due, { day: "numeric", month: "long" })) + (t.time ? " alle " + esc(t.time) : "") + (t.place ? " \xB7 " + esc(t.place) : "") + (t.done ? " \xB7 completata" : "") + "</li>").join("") + "</ul>" : "<p>Non hai attivit\xE0 aperte che corrispondono. Puoi aggiungerne una dalla Home con la voce o con il campo di scrittura.</p>";
  } else if (matches.length) {
    src = matches.slice(0, 4).map((d) => d.id);
    answer = "<p>Ho trovato <strong>" + matches.length + " " + (matches.length === 1 ? "informazione" : "informazioni") + "</strong> nei tuoi ricordi.</p>" + matches.slice(0, 3).map((d) => "<p><strong>" + esc(d.title) + "</strong> \u2014 " + esc(d.excerpt) + ' <span class="section-kicker">(' + cap(fmt(d.date, { day: "numeric", month: "short", year: "numeric" })) + " \xB7 " + esc(d.source) + ")</span></p>").join("");
  } else {
    origin = "Ricerca locale";
    answer = "<p>Non ho trovato una corrispondenza per <strong>" + esc(query) + "</strong>.</p><p>Prova con una parola del titolo, del testo o del nome di un\u2019attivit\xE0. Puoi anche salvare prima una nota o un documento.</p>";
  }
  return '<div class="page-wrap search-page">' + pageHeading("La tua memoria", "Cerca nei tuoi ricordi", "Una domanda semplice. Una risposta con data e fonte.", '<button class="btn" type="button" data-go="external-search">Esplora il web ' + icon("arrow-up-right") + "</button>") + '<form class="search-box" id="search-form"><span class="search-input-icon">' + icon("search") + '</span><input name="query" value="' + esc(query) + '" aria-label="Fai una domanda sulla tua memoria" placeholder="Es. Quando devo rinnovare la polizza?"/><button class="btn btn-primary" type="submit">Cerca</button><button class="search-voice-button" type="button" data-action="voice" aria-label="Cerca o aggiungi con la voce">' + icon("mic") + '</button></form><article class="card search-answer"><div class="answer-meta"><div class="answer-label"><strong>Risposta</strong><span class="answer-origin">' + esc(origin) + '</span></div><span class="answer-time">Contenuti salvati qui</span></div><div class="answer-query"><span>Hai chiesto</span><strong>' + esc(query) + '</strong></div><div class="answer-copy">' + answer + '</div><div class="answer-divider"></div><div class="section-title"><div><h2>Fonti</h2><p>Apri il contenuto originale per i dettagli.</p></div><span class="section-kicker">' + src.length + (src.length === 1 ? " fonte" : " fonti") + '</span></div><div class="answer-sources">' + (src.length ? src.filter(id=>documentById(id)).map((id) => {
    const d = documentById(id);
    return '<button class="source-card" data-action="doc-open" data-id="' + esc(d.id) + '"><span class="source-thumb">' + icon(d.type === "Audio" ? "audio" : "file-text") + '</span><span class="source-info"><strong>' + esc(d.title) + "</strong><span>" + cap(fmt(d.date, { day: "numeric", month: "long", year: "numeric" })) + " \xB7 " + esc(d.source) + "</span><small>" + esc(d.category) + " \xB7 " + esc(d.type) + "</small></span>" + icon("arrow-up-right") + "</button>";
  }).join("") : '<p class="sources-empty">' + esc(origin) + " \xB7 nessun documento allegato a questo risultato.</p>") + '</div><div class="query-suggestions"><span class="suggestion-label">Accesso rapido</span><button class="query-suggestion" data-action="prompt" data-query="Cerca la lista della spesa">Lista della spesa</button><button class="query-suggestion" data-action="prompt" data-query="Cosa devo fare oggi?">Le mie attivit\xE0</button><button class="query-suggestion" data-action="prompt" data-query="A che ora ho il dentista?">Il dentista</button></div></article></div>';
}
function toggleExternalProvider(provider) {
  const current = state.externalProviders || ["Google", "ChatGPT", "Siti web"];
  state.externalProviders = current.includes(provider) ? current.filter((x) => x !== provider) : [...current, provider];
  if (!state.externalProviders.length) state.externalProviders = ["Google"];
  persistState();
  document.querySelectorAll('[data-action="external-provider"]').forEach((button) => {
    const active = state.externalProviders.includes(button.dataset.provider);
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
function externalSitesList(value = state.externalSites) {
  return String(value || "").split(/[\s,;]+/).map((site) => site.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").split("/")[0]).filter((site) => /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(site));
}
function externalSearchTargets(query, sites = state.externalSites, providers = state.externalProviders) {
  const chosen = Array.isArray(providers) && providers.length ? providers : ["Google"];
  const safeSites = externalSitesList(sites);
  const targets = [];
  if (chosen.includes("Google")) targets.push({ name: "Google", label: "Cerca sul web con Google", url: "https://www.google.com/search?q=" + encodeURIComponent(query) });
  if (chosen.includes("Siti web") && safeSites.length) targets.push({ name: "Siti specifici", label: "Cerca nei siti indicati", url: "https://www.google.com/search?q=" + encodeURIComponent(query + " " + safeSites.map((site) => "site:" + site).join(" ")) });
  if (chosen.includes("ChatGPT")) targets.push({ name: "ChatGPT", label: "Apri ChatGPT", url: "https://chatgpt.com/" });
  return targets;
}
function externalSearchLinks(query = state.externalQuery, sites = state.externalSites, providers = state.externalProviders) {
  const targets = externalSearchTargets(query, sites, providers);
  return '<div class="external-links">' + targets.map((target) => '<a class="external-result" href="' + esc(target.url) + '" target="_blank" rel="noopener noreferrer"><span class="external-provider ' + (target.name === "Google" ? "google-mark" : target.name === "ChatGPT" ? "chatgpt-mark" : "site-mark") + '">' + (target.name === "Google" ? "G" : target.name === "ChatGPT" ? "\u2733" : "\u2197") + "</span><span><strong>" + esc(target.label) + "</strong><small>" + (target.name === "ChatGPT" ? "Apri ChatGPT in una nuova scheda." : "Risultati live \xB7 si apre una nuova scheda.") + "</small></span>" + icon("arrow-up-right") + "</a>").join("") + (providers.includes("ChatGPT") ? '<button type="button" class="btn btn-small external-copy-query" data-action="copy-external-query" data-query="' + esc(query) + '">Copia la domanda per ChatGPT</button>' : "") + "</div>";
}
function externalBriefMarkdown(query = state.externalQuery, sites = state.externalSites, providers = state.externalProviders) {
  const targets = externalSearchTargets(query, sites, providers);
  return ["# Brief di ricerca esterna", "", "**Domanda:** " + String(query || ""), "", "## Ricerche da aprire", ...targets.length ? targets.map((target) => "- [" + target.label + "](" + target.url + ")") : ["- Nessuna fonte selezionata"], "", "## Siti indicati", ...externalSitesList(sites).length ? externalSitesList(sites).map((site) => "- " + site) : ["- Nessuno"], "", "Nota: il prototipo apre i risultati esterni ma non legge o sintetizza le pagine. Questo brief contiene la domanda e i collegamenti, non una risposta generata."].join("\n");
}
function downloadExternalBrief(query = state.externalQuery, sites = state.externalSites, providers = state.externalProviders) {
  if (!String(query || "").trim()) {
    toast("Prima fai una domanda di ricerca.");
    return;
  }
  if (typeof Blob === "undefined" || !URL.createObjectURL || !document.createElement) {
    toast("Il download non \xE8 disponibile in questo browser.");
    return;
  }
  const blob = new Blob([externalBriefMarkdown(query, sites, providers)], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const slug = String(query).toLocaleLowerCase("it-IT").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "ricerca";
  link.href = url;
  link.download = "brief-" + slug + ".md";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
  toast("Brief di ricerca scaricato.");
}
function runExternalSearch(query, sites) {
  const question = String(query || "").trim();
  if (!question) return;
  state.externalQuery = question;
  if (sites !== void 0) state.externalSites = String(sites || "").trim();
  state.externalRan = true;
  const providers = (state.externalProviders || ["Google"]).slice();
  state.externalMessages = state.externalMessages || [];
  state.externalMessages.push({ role: "user", content: question, createdAt: Date.now() });
  state.externalMessages.push({ role: "assistant", content: "Ho preparato i collegamenti per la tua ricerca. Apri una fonte per vedere i risultati aggiornati. In questa versione le pagine esterne non vengono lette o sintetizzate dentro Personal AI.", query: question, sites: state.externalSites, providers, createdAt: Date.now() });
  state.externalMessages = state.externalMessages.slice(-20);
  persistState();
  state.screen = "external-search";
  render();
  requestAnimationFrame(() => document.getElementById("external-chat-history")?.scrollTo({ top: document.getElementById("external-chat-history").scrollHeight, behavior: preferredScrollBehavior() }));
}
function copyExternalQuery(query = state.externalQuery) {
  const question = String(query || "").trim();
  if (!navigator.clipboard?.writeText) {
    toast("Copia non disponibile in questo browser.");
    return;
  }
  navigator.clipboard.writeText(question).then(() => toast("Domanda copiata. Incollala in ChatGPT.")).catch(() => toast("Copia non disponibile in questo browser."));
}
function externalMessagesMarkup() {
  const messages = state.externalMessages || [];
  if (!messages.length) return '<div class="external-chat-welcome"><span class="external-search-symbol">' + icon("search") + "</span><strong>Che cosa vuoi sapere?</strong><p>Scrivi una domanda e scegli dove aprire i risultati. Questa ricerca resta separata dai tuoi dati personali.</p></div>";
  return messages.map((message) => message.role === "user" ? '<article class="external-message is-user"><div class="external-user-bubble">' + esc(message.content) + "</div></article>" : '<article class="external-message is-assistant"><div class="external-assistant-mark">' + icon("spark") + '</div><div class="external-assistant-body"><div class="external-assistant-label">Personal AI <span>Ricerca esterna</span></div><p>' + esc(message.content) + "</p>" + externalSearchLinks(message.query, message.sites, message.providers) + '<div class="external-message-tools"><button type="button" class="btn btn-small" data-action="download-external-brief" data-query="' + esc(message.query) + '" data-sites="' + esc(message.sites || "") + '" data-providers="' + esc((message.providers || []).join("|")) + '">' + icon("download") + " Scarica brief .md</button></div></div></article>").join("");
}
function renderExternalSearch() {
  const providers = ["Google", "ChatGPT", "Siti web"];
  return '<div class="page-wrap external-chat-page">' + pageHeading("Fuori dal tuo archivio", "Ricerca web", "Una conversazione separata dai tuoi ricordi. Apri fonti aggiornate e scarica un brief con i collegamenti.", '<button class="btn" type="button" data-action="open-search">Cerca nei miei ricordi ' + icon("arrow-right") + "</button>") + '<section class="external-chat-shell card"><div class="external-chat-toolbar"><div><strong>Fonti di ricerca</strong><small>Seleziona una o pi\xF9 destinazioni</small></div><div class="external-provider-picker" aria-label="Fonti esterne">' + providers.map((provider) => '<button type="button" class="provider-chip ' + ((state.externalProviders || []).includes(provider) ? "is-selected" : "") + '" data-action="external-provider" data-provider="' + esc(provider) + '" aria-pressed="' + (state.externalProviders || []).includes(provider) + '">' + (provider === "Google" ? "G \xB7 " : provider === "ChatGPT" ? "\u2733 \xB7 " : "\u2197 \xB7 ") + esc(provider) + "</button>").join("") + '</div><button class="icon-button" type="button" data-action="external-clear" aria-label="Nuova conversazione" title="Nuova conversazione">' + icon("plus") + '</button></div><div class="external-chat-history" id="external-chat-history" role="log" aria-live="polite">' + externalMessagesMarkup() + '</div><form id="external-search-form" class="external-chat-composer"><details class="external-domain-filter"><summary>Limita a siti specifici <span>(facoltativo)</span></summary><input id="external-sites" name="sites" value="' + esc(state.externalSites) + '" placeholder="Es. salute.gov.it, inps.it" aria-label="Domini da cercare"/></details><div class="external-composer-row"><textarea name="query" aria-label="Fai una domanda sul web" placeholder="Fai una domanda\u2026" rows="1" required></textarea><button class="btn btn-primary external-send" type="submit" aria-label="Cerca sul web">' + icon("send") + '</button></div><p class="external-capability-note">I link aprono ricerche live. Questo prototipo non ha un modello o un\u2019API per leggere le pagine; il brief scaricabile contiene domanda e fonti.</p></form></section></div>';
}
function taskCard(t) {
  const late = !t.done && t.due < DEMO_TODAY;
  return '<div class="task-row ' + (t.done ? "is-completed" : "") + (Number(t.id) === Number(state.taskHighlightId) ? " has-recent-add" : "") + '" data-task-id="' + esc(t.id) + '"><button class="check-button ' + (t.done ? "is-done" : "") + '" data-action="toggle-task" data-id="' + t.id + '" aria-label="' + (t.done ? "Segna da fare" : "Completa attivit\xE0") + '">' + icon("check") + '</button><div class="task-row-copy"><strong>' + esc(t.title) + "</strong><p>" + esc(t.description) + '</p><div class="task-row-meta"><span class="task-tag">' + icon("tag") + esc(t.category) + "</span>" + (t.recurring ? '<span class="task-tag">' + icon("repeat") + "Ricorrente</span>" : "") + (t.place ? '<span class="task-tag">' + icon("map-pin") + esc(t.place) + "</span>" : "") + (t.notificationType ? '<span class="task-tag">' + icon("bell") + (t.notificationType === "alarm" ? "Sveglia" : "Notifica push") + "</span>" : "") + '<span class="task-priority ' + (late ? "late" : t.done ? "done" : "") + '">' + (late ? "In ritardo" : t.done ? "Completata" : esc(t.priority)) + '</span></div><div class="task-row-tools"><button type="button" class="btn btn-small" data-action="task-edit" data-id="'+t.id+'">Modifica</button>'+(!t.done?'<button type="button" class="btn btn-small" data-action="task-defer" data-id="'+t.id+'">Rimanda</button>':'')+'</div></div><div class="task-date">' + (t.done ? "Completata" : cap(fmt(t.due, { day: "numeric", month: "short" }))) + "<small>" + esc(t.time) + "</small></div></div>";
}
function taskCounts() {
  const open = state.tasks.filter((t) => !t.done).length;
  const late = state.tasks.filter((t) => !t.done && t.due < DEMO_TODAY).length;
  const recurring = state.tasks.filter((t) => t.recurring && !t.done).length;
  return { open, late, recurring };
}
function renderTasksLegacy() {
  const c = taskCounts();
  let tasks = state.tasks.slice();
  if (state.taskFilter === "da-fare") tasks = tasks.filter((t) => !t.done);
  if (state.taskFilter === "completate") tasks = tasks.filter((t) => t.done);
  if (state.taskFilter === "in-ritardo") tasks = tasks.filter((t) => !t.done && t.due < DEMO_TODAY);
  if (state.taskFilter === "ricorrenti") tasks = tasks.filter((t) => t.recurring && !t.done);
  tasks.sort((a, b) => a.due.localeCompare(b.due));
  if(state.taskFilter==="oggi")tasks=tasks.filter(t=>!t.done&&t.due<=DEMO_TODAY);
  if(state.taskFilter==="prossime")tasks=tasks.filter(t=>!t.done&&t.due>=DEMO_TODAY&&t.due<=dateIsoOffset(DEMO_TODAY,7));
  const tabs = [["oggi","Oggi"],["prossime","Prossimi 7 giorni"],["da-fare", "Da fare"], ["completate", "Completate"], ["in-ritardo", "In ritardo"], ["ricorrenti", "Ricorrenti"]];
  return '<div class="page-wrap">' + pageHeading("Il tuo tempo", "Attivit\xE0", "Impegni e piccoli promemoria, con il giusto spazio per respirarci.", '<button type="button" class="btn btn-primary" data-action="add-task">' + icon("plus") + '<span class="btn-label">Nuova attivit\xE0</span></button>') + '<div class="task-summary-row"><div class="stat-card"><span>Ancora da fare</span><strong>' + c.open + '<small>attivit\xE0</small></strong></div><div class="stat-card"><span>Da guardare oggi</span><strong>' + c.late + "<small>" + (c.late === 1 ? "in ritardo" : "in ritardo") + '</small></strong></div><div class="stat-card"><span>Piccole abitudini</span><strong>' + c.recurring + '<small>ricorrente</small></strong></div></div><div class="task-tabs">' + tabs.map(([id, label]) => '<button class="task-tab ' + (state.taskFilter === id ? "is-active" : "") + '" data-action="task-filter" data-filter="' + id + '">' + label + (id === "da-fare" ? " \xB7 " + c.open : "") + "</button>").join("") + '</div><div style="height:13px"></div><article class="card task-list-card">' + (tasks.length ? tasks.map(taskCard).join("") : '<div class="list-empty">' + icon("check-square") + "Nessuna attivit\xE0 qui per ora. Puoi goderti un po\u2019 di spazio libero.</div>") + '</article><p class="floating-notice" style="margin:13px 3px 0">Le attivit\xE0 con scadenze passate restano qui finch\xE9 non le completi.</p></div>';
}
function reminderListNames() {
  const saved = Array.isArray(state.taskLists) ? state.taskLists : [];
  const used = state.tasks.map(task => String(task.category || 'Personale').trim()).filter(Boolean);
  return [...new Set([...saved, ...used])];
}
function reminderAccent(name) {
  const colors = { Personale: '#3478f6', Casa: '#30a46c', Salute: '#ff9f0a', Lavoro: '#8e62d9', Note: '#ff6b52', 'Promemoria iOS': '#8e8e93' };
  return colors[name] || '#5e7ce2';
}
function reminderViewTasks(view, includeDone = false) {
  let tasks = state.tasks.slice();
  if (!includeDone) tasks = tasks.filter(task => !task.done);
  if (view === 'smart:today') tasks = tasks.filter(task => task.hasDue !== false && task.due <= DEMO_TODAY);
  else if (view === 'smart:scheduled') tasks = tasks.filter(task => task.hasDue !== false);
  else if (view === 'smart:flagged') tasks = tasks.filter(task => task.flagged === true);
  else if (view.startsWith('list:')) tasks = tasks.filter(task => String(task.category || 'Personale') === view.slice(5));
  return tasks.sort((a, b) => {
    const aDue = a.hasDue === false ? '9999-99-99' : a.due || '9999-99-99';
    const bDue = b.hasDue === false ? '9999-99-99' : b.due || '9999-99-99';
    return aDue.localeCompare(bDue) || String(a.time || '').localeCompare(String(b.time || ''));
  });
}
function reminderRow(task) {
  const late = !task.done && task.hasDue !== false && task.due < DEMO_TODAY;
  const note = task.sourceDocumentId ? documentById(task.sourceDocumentId) : null;
  const due = task.hasDue === false ? '' : task.due === DEMO_TODAY ? 'Oggi' : cap(fmt(task.due, { weekday: 'short', day: 'numeric', month: 'short' }));
  const time = /^\d{1,2}:\d{2}$/.test(String(task.time || '')) ? task.time : '';
  return '<article class="reminder-item ' + (task.done ? 'is-completed ' : '') + (late ? 'is-late ' : '') + (String(task.id) === String(state.taskHighlightId) ? 'has-recent-add' : '') + '" data-task-id="' + esc(task.id) + '">' +
    '<button type="button" class="reminder-check ' + (task.done ? 'is-done' : '') + '" data-action="toggle-task" data-id="' + esc(task.id) + '" aria-label="' + (task.done ? 'Segna come da fare' : 'Completa promemoria') + '">' + icon('check') + '</button>' +
    '<div class="reminder-item-copy"><button type="button" class="reminder-item-open" data-action="task-edit" data-id="' + esc(task.id) + '"><strong>' + esc(task.title) + '</strong></button>' + (task.description ? '<span>' + esc(task.description) + '</span>' : '') +
    ((due || time || task.place) ? '<small class="reminder-due ' + (late ? 'is-late' : '') + '">' + (due ? icon('calendar') + esc(due) : '') + (time ? ' · ' + esc(time) : '') + (task.place ? ' · ' + icon('map-pin') + esc(task.place) : '') + '</small>' : '') +
    (note ? '<button type="button" class="reminder-linked-note" data-action="doc-open" data-id="' + esc(note.id) + '">' + icon('file-text') + '<span>Nota: ' + esc(note.title) + '</span></button>' : '') + '</div>' +
    '<div class="reminder-item-actions"><button type="button" class="reminder-flag ' + (task.flagged ? 'is-flagged' : '') + '" data-action="task-flag" data-id="' + esc(task.id) + '" aria-label="' + (task.flagged ? 'Togli dai contrassegnati' : 'Contrassegna') + '">' + icon('star') + '</button><button type="button" class="reminder-edit" data-action="task-edit" data-id="' + esc(task.id) + '" aria-label="Modifica promemoria">' + icon('chevron-right') + '</button></div></article>';
}
function reminderTaskGroups(tasks) {
  const groups = new Map();
  for (const task of tasks) {
    const key = task.hasDue === false ? 'Senza data' : task.due < DEMO_TODAY ? 'Scaduti' : task.due === DEMO_TODAY ? 'Oggi' : task.due === dateIsoOffset(DEMO_TODAY, 1) ? 'Domani' : cap(fmt(task.due, { weekday: 'long', day: 'numeric', month: 'long' }));
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(task);
  }
  const order = ['Scaduti', 'Oggi', 'Domani'];
  return [...groups.entries()].sort(([a, x], [b, y]) => {
    const ai = order.indexOf(a), bi = order.indexOf(b);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    return String(x[0]?.due || '9999').localeCompare(String(y[0]?.due || '9999'));
  }).map(([label, items]) => '<section class="reminder-group"><h2>' + esc(label) + '</h2>' + items.map(reminderRow).join('') + '</section>').join('');
}
function reminderSmartCard(id, title, symbol, count, accent) {
  return '<button type="button" class="reminder-smart-card" style="--reminder-accent:' + accent + '" data-action="task-list-open" data-view="smart:' + id + '"><span class="reminder-smart-icon">' + icon(symbol) + '</span><strong>' + count + '</strong><span>' + title + '</span></button>';
}
function reminderListRow(name) {
  const color = reminderAccent(name);
  const count = state.tasks.filter(task => !task.done && String(task.category || 'Personale') === name).length;
  return '<button type="button" class="reminder-list-row" style="--reminder-accent:' + color + '" data-action="task-list-open" data-view="list:' + esc(name) + '"><span class="reminder-list-icon">' + icon('list') + '</span><strong>' + esc(name) + '</strong><span class="reminder-list-count">' + count + '</span>' + icon('chevron-right') + '</button>';
}
function renderTasks() {
  const view = state.taskListView || 'overview';
  const lists = reminderListNames();
  const active = reminderViewTasks(view, false);
  const completed = reminderViewTasks(view, true).filter(task => task.done);
  if (view === 'overview') {
    const today = state.tasks.filter(task => !task.done && task.hasDue !== false && task.due <= DEMO_TODAY).length;
    const scheduled = state.tasks.filter(task => !task.done && task.hasDue !== false).length;
    const all = state.tasks.filter(task => !task.done).length;
    const flagged = state.tasks.filter(task => !task.done && task.flagged).length;
    const notes = state.documents.filter(doc => doc.type === 'Nota').length;
    return '<div class="reminders-app reminders-overview"><div class="reminders-topline"><span>Elenchi</span><button type="button" data-action="add-list" aria-label="Nuovo elenco">' + icon('plus') + '</button></div><h1>Promemoria</h1><div class="reminder-smart-grid">' +
      reminderSmartCard('today', 'Oggi', 'sun', today, '#ff9f0a') + reminderSmartCard('scheduled', 'Programmato', 'calendar', scheduled, '#ff5a52') + reminderSmartCard('all', 'Tutti', 'check-square', all, '#3478f6') + reminderSmartCard('flagged', 'Contrassegnati', 'star', flagged, '#ff9f0a') +
      '</div><div class="reminders-section-heading"><h2>I miei elenchi</h2><button type="button" data-action="add-list" aria-label="Crea un elenco">' + icon('plus') + '</button></div><div class="reminder-list-stack">' + lists.map(reminderListRow).join('') + '</div>' +
      '<button type="button" class="reminders-notes-link" data-action="show-notes"><span>' + icon('file-text') + '</span><strong>Note collegate</strong><small>' + notes + '</small>' + icon('chevron-right') + '</button><p class="reminders-link-caption">Promemoria e note collegate compaiono anche nelle risposte di Personal AI. Le attività con una data sono visibili in Calendario.</p><button class="reminders-new-button" type="button" data-action="add-task">' + icon('plus') + '<span>Nuovo promemoria</span></button></div>';
  }
  const isList = view.startsWith('list:');
  const title = isList ? view.slice(5) : ({ 'smart:today': 'Oggi', 'smart:scheduled': 'Programmato', 'smart:all': 'Tutti', 'smart:flagged': 'Contrassegnati' }[view] || 'Promemoria');
  const color = isList ? reminderAccent(title) : ({ 'smart:today': '#ff9f0a', 'smart:scheduled': '#ff5a52', 'smart:all': '#3478f6', 'smart:flagged': '#ff9f0a' }[view] || '#3478f6');
  const category = isList ? title : '';
  const emptyLabel = view === 'smart:today' ? 'Per oggi è tutto.' : view === 'smart:flagged' ? 'Non hai promemoria contrassegnati.' : 'Questo elenco è vuoto.';
  return '<div class="reminders-app reminders-detail" style="--reminder-accent:' + color + '"><div class="reminders-detail-nav"><button type="button" data-action="task-overview">' + icon('chevron-left') + ' Elenchi</button><button type="button" data-action="add-task">' + icon('plus') + '</button></div><div class="reminders-detail-heading"><span class="reminders-detail-icon">' + icon(isList ? 'list' : view === 'smart:today' ? 'sun' : view === 'smart:flagged' ? 'star' : view === 'smart:scheduled' ? 'calendar' : 'check-square') + '</span><h1>' + esc(title) + '</h1><p>' + active.length + ' promemoria</p></div>' +
    (active.length ? reminderTaskGroups(active) : '<div class="reminders-empty"><span>' + icon('check') + '</span><strong>' + emptyLabel + '</strong><small>Il tempo è tutto tuo.</small></div>') +
    (completed.length ? '<details class="reminders-completed"><summary>Completati <span>' + completed.length + '</span></summary>' + completed.map(reminderRow).join('') + '</details>' : '') +
    '<form class="reminders-quick-add" data-form="quick-task" data-category="' + esc(category || 'Personale') + '" data-view="' + esc(view) + '"><span>' + icon('plus') + '</span><input name="title" maxlength="150" placeholder="Nuovo promemoria" aria-label="Nuovo promemoria"><button type="submit">Aggiungi</button></form></div>';
}
function getEvents(date) {
  const saved = (events[date] || []).filter(item => !item.sourceDocumentId || !!documentById(item.sourceDocumentId));
  const taskEvents = [];
  for (const t of state.tasks.filter((t2) => !t2.done && t2.hasDue !== false && t2.due === date)) {
    const timed = /^\d{1,2}:\d{2}$/.test(String(t.time || ""));
    taskEvents.push({ time: timed ? t.time : "Tutto il giorno", title: t.title, place: t.place || "Attivit\xE0 personale", color: t.notificationType === "alarm" ? "clay" : "green", notificationType: t.notificationType, allDay: !timed });
  }
  if (state.settings.reminders) {
    for (const t of state.tasks.filter((t2) => !t2.done && t2.hasDue !== false && t2.notificationActive !== false && t2.notificationType && Number(t2.lead || 0) > 0)) {
      const at = dateObj(t.due);
      const parts = String(t.time || "09:00").split(":").map(Number);
      at.setHours(Number.isFinite(parts[0]) ? parts[0] : 9, parts[1] || 0, 0, 0);
      at.setMinutes(at.getMinutes() - Number(t.lead || 0));
      if (isoDate(at) === date) taskEvents.push({ time: String(at.getHours()).padStart(2, "0") + ":" + String(at.getMinutes()).padStart(2, "0"), title: "Preavviso \xB7 " + t.title, place: t.place || "Promemoria personale", color: "clay", notificationType: t.notificationType });
    }
  }
  return [...saved, ...taskEvents, ...insuranceReminderEvents(date)].sort((a, b) => a.time.localeCompare(b.time));
}
const getEventsWithoutNoteLinks = getEvents;
getEvents = function(date) {
  return getEventsWithoutNoteLinks(date).map(item => {
    const task = state.tasks.find(candidate => !candidate.done && candidate.hasDue !== false && candidate.due === date &&
      (candidate.title === item.title || item.title === 'Preavviso · ' + candidate.title));
    const eventIndex = (events[date] || []).findIndex(entry => entry === item || (item.appleKey && entry.appleKey === item.appleKey));
    return { ...item, sourceDocumentId: item.sourceDocumentId || task?.sourceDocumentId, taskId: item.taskId || task?.id, eventIndex };
  });
};
function monthHeading(date) {
  return cap(new Intl.DateTimeFormat("it-IT", { month: "long", year: "numeric" }).format(dateObj(date)));
}
function weekdayShort(date) {
  return new Intl.DateTimeFormat("it-IT", { weekday: "short" }).format(dateObj(date)).replace(".", "");
}
function monthGrid() {
  const first = dateObj(state.calendarMonth);
  const start = new Date(first.getFullYear(), first.getMonth(), 1, 12);
  const offset = (start.getDay() + 6) % 7;
  const gridStart = new Date(start);
  gridStart.setDate(start.getDate() - offset);
  let html = '<div class="calendar-grid">' + ["lun", "mar", "mer", "gio", "ven", "sab", "dom"].map((d) => '<div class="calendar-weekday">' + d + "</div>").join("");
  for (let i = 0; i < 42; i++) {
    const d = new Date(gridStart);
    d.setDate(gridStart.getDate() + i);
    const iso = isoDate(d);
    const ev = getEvents(iso);
    const cls = [d.getMonth() === first.getMonth() ? "" : "is-other", iso === DEMO_TODAY ? "is-today" : "", iso === state.selectedDate ? "is-selected" : "", ev.length ? "has-events" : "", ev.length > 1 ? "multiple" : ""].filter(Boolean).join(" ");
    html += '<button class="calendar-day ' + cls + '" data-action="select-date" data-date="' + iso + '"><span class="day-number">' + d.getDate() + "</span></button>";
  }
  return html + "</div>";
}
function calendarNav() {
  const direction = state.calendarView === "month" ? "month" : state.calendarView === "week" ? "week" : "day";
  return '<div class="calendar-toolbar"><div style="display:flex;align-items:center;gap:9px"><span class="calendar-month-title">' + monthHeading(state.selectedDate) + '</span><div class="calendar-arrows"><button class="calendar-arrow" data-action="calendar-nav" data-dir="-1" aria-label="Precedente">' + icon("chevron-left") + '</button><button class="calendar-arrow" data-action="calendar-nav" data-dir="1" aria-label="Successivo">' + icon("chevron-right") + '</button></div></div><div class="calendar-view-switch">' + [["day", "Giorno"], ["week", "Settimana"], ["month", "Mese"]].map(([v, l]) => '<button class="' + (state.calendarView === v ? "is-active" : "") + '" data-action="calendar-view" data-view="' + v + '">' + l + "</button>").join("") + "</div></div>";
}
function agendaFor(iso) {
  const ev = getEvents(iso);
  return '<div class="agenda-date"><strong>' + cap(fmt(iso, { day: "numeric", month: "long" })) + "</strong><span>" + cap(weekday(iso)) + "</span></div>" + (ev.length ? ev.map((e) => '<div class="event-row ' + (e.allDay ? "is-all-day" : "") + '"><span class="event-time">' + e.time + '</span><span class="event-line ' + e.color + '"></span><div class="event-copy"><strong>' + esc(e.title) + "</strong><span>" + esc(e.place) + (e.notificationType ? " \xB7 " + (e.notificationType === "alarm" ? "Sveglia" : "Notifica push") : "") + "</span></div>" + (e.origin === "manual" ? '<button type="button" class="icon-button" data-action="event-edit" data-date="' + esc(iso) + '" data-index="' + events[iso].indexOf(e) + '" aria-label="Modifica evento">' + icon("edit") + "</button>" : "") + "</div>").join("") : '<div class="list-empty" style="padding:26px 10px">' + icon("sun") + "Un po\u2019 di spazio libero in agenda.</div>");
}
agendaFor = function(iso) {
  const items = getEvents(iso);
  const content = items.length ? items.map(item => {
    const note = item.sourceDocumentId ? documentById(item.sourceDocumentId) : null;
    const canEdit = item.origin === 'manual' && !item.readOnly && item.eventIndex >= 0;
    return '<div class="event-row ' + (item.allDay ? 'is-all-day' : '') + '"><span class="event-time">' + esc(item.time) + '</span><span class="event-line ' + esc(item.color || 'blue') + '"></span><div class="event-copy"><strong>' + esc(item.title) + '</strong><span>' + esc(item.place || 'Calendario') + (item.notificationType ? ' · ' + (item.notificationType === 'alarm' ? 'Sveglia' : 'Notifica') : '') + '</span>' + (note ? '<button type="button" class="calendar-note-link" data-action="doc-open" data-id="' + esc(note.id) + '">' + icon('file-text') + ' Apri nota collegata</button>' : '') + '</div>' + (canEdit ? '<button type="button" class="icon-button" data-action="event-edit" data-date="' + esc(iso) + '" data-index="' + item.eventIndex + '" aria-label="Modifica evento">' + icon('edit') + '</button>' : '') + '</div>';
  }).join('') : '<div class="list-empty" style="padding:26px 10px">' + icon('sun') + 'Un po’ di spazio libero in agenda.</div>';
  return '<div class="agenda-date"><strong>' + cap(fmt(iso, { day: 'numeric', month: 'long' })) + '</strong><span>' + cap(weekday(iso)) + '</span></div>' + content;
};
function weekColumns() {
  const base = dateObj(state.selectedDate);
  const monday = new Date(base);
  monday.setDate(base.getDate() - (base.getDay() + 6) % 7);
  return '<div class="week-view">' + Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const iso = isoDate(d);
    return '<div class="week-column ' + (iso === state.selectedDate ? "is-current" : "") + '" data-action="select-date" data-date="' + iso + '"><div class="week-column-head">' + weekdayShort(iso) + "<b>" + d.getDate() + "</b></div>" + getEvents(iso).map((e) => '<div class="week-event ' + e.color + '">' + e.time + "<br>" + esc(e.title) + "</div>").join("") + "</div>";
  }).join("") + "</div>";
}
function dayTimeline() {
  const ev = getEvents(state.selectedDate);
  const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
  const allDay = ev.filter((e) => e.allDay);
  return '<div class="calendar-day-view">' + (allDay.length ? '<div class="week-event green" style="font-size:10px;padding:9px">Tutto il giorno \xB7 ' + allDay.map((e) => esc(e.title)).join(" \xB7 ") + "</div>" : "") + hours.map((h) => {
    const current = ev.filter((e) => !e.allDay && Number(e.time.slice(0, 2)) === h);
    return '<div class="day-view-hour"><span>' + String(h).padStart(2, "0") + ":00</span><div>" + current.map((e) => '<div class="week-event ' + e.color + '" style="font-size:9px;padding:8px 9px">' + e.time + " \xB7 " + esc(e.title) + ' <span style="opacity:.7">\u2014 ' + esc(e.place) + "</span></div>").join("") + "</div></div>";
  }).join("") + "</div>";
}
function renderCalendar() {
  let body = state.calendarView === "month" ? monthGrid() : state.calendarView === "week" ? weekColumns() : dayTimeline();
  return '<div class="page-wrap">' + pageHeading("Quando vuoi", "Calendario", "I tuoi appuntamenti e le scadenze, raccolti in un unico posto.") + '<div class="calendar-layout"><article class="card calendar-card">' + calendarNav() + body + '</article><aside class="card calendar-agenda"><div class="section-title"><div><h2>In programma</h2><p>Le cose da ricordare</p></div><button class="icon-button" data-action="add-event" aria-label="Aggiungi evento">' + icon("plus") + "</button></div>" + agendaFor(state.selectedDate) + "</aside></div></div>";
}
function placeIcon(kind) {
  return kind === "home" ? icon("homepin") : kind === "work" ? icon("briefcase") : kind === "gym" ? icon("dumbbell") : icon("map-pin");
}
function renderPlaceCard(p) {
  return '<article class="card place-card"><div class="place-card-top"><span class="place-icon ' + esc(p.kind) + '">' + placeIcon(p.kind) + '</span><button class="place-menu" data-action="place-menu" data-id="' + p.id + '" aria-label="Altre opzioni">' + icon("more") + "</button></div><h3>" + esc(p.name) + '</h3><div class="place-address">' + esc(p.address) + '</div><div class="place-reminder">' + icon("bell") + esc(p.reminder) + (p.radiusMeters ? '<span class="place-radius">Entro ' + Number(p.radiusMeters) + ' m</span>' : '') + '</div><div class="place-card-footer"><span>' + esc(p.note) + '</span><button class="switch" role="switch" aria-checked="' + p.active + '" aria-label="Attiva promemoria per ' + esc(p.name) + '" data-action="place-toggle" data-id="' + p.id + '"></button></div></article>';
}
function renderPlaces() {
  return '<div class="page-wrap">' + pageHeading("Vicino a te", "Luoghi", "Promemoria che aspettano il momento giusto, quando sei nei posti giusti.", '<button type="button" class="btn btn-primary" data-action="add-place">' + icon("plus") + '<span class="btn-label">Aggiungi luogo</span></button>') + '<div class="places-intro"><div class="places-note"><div class="eyebrow"><span class="tiny-dot"></span> Promemoria di prossimit\xE0</div><h2>Le cose giuste, nel posto giusto.</h2><p>Collega un piccolo promemoria a un luogo. In questa demo puoi attivarli e consultarli: la posizione non viene rilevata.</p></div><div class="map-card" aria-label="Mappa illustrativa, non collegata a una posizione reale"><div class="map-lines"></div><div class="map-park"></div><span class="map-road-label one">VIA DEL CENTRO</span><span class="map-road-label two">PIAZZA NUOVA</span><span class="map-pin-dot">' + icon("map-pin") + "</span></div></div>" + sectionTitle("I tuoi luoghi", "Un promemoria per ogni abitudine.") + '<div class="place-grid">' + state.places.map(renderPlaceCard).join("") + '</div><p class="floating-notice" style="margin:14px 2px">I promemoria di posizione sono una simulazione grafica. La geolocalizzazione non \xE8 attiva in questo prototipo.</p></div>';
}
renderPlaces = function () {
  return '<div class="page-wrap">' + pageHeading("Vicino a te", "Luoghi", "Promemoria che arrivano quando sei nel posto giusto.", '<button type="button" class="btn btn-primary" data-action="location-search">' + icon("search") + '<span class="btn-label">Cerca un posto</span></button>') + '<div class="places-intro"><div class="places-note"><div class="eyebrow"><span class="tiny-dot"></span> Promemoria di prossimità</div><h2>Le cose giuste, nel posto giusto.</h2><p>Scegli il punto, il raggio e come vuoi ricevere l’avviso. Su iPhone le notifiche sono gestite dal sistema anche con l’app chiusa; per la sveglia all’arrivo serve “Posizione Sempre”. Nel browser la pagina deve restare attiva.</p></div><div class="map-card" aria-label="Anteprima illustrativa dei luoghi salvati"><div class="map-lines"></div><div class="map-park"></div><span class="map-road-label one">VIA DEL CENTRO</span><span class="map-road-label two">PIAZZA NUOVA</span><span class="map-pin-dot">' + icon("map-pin") + '</span></div></div>' + sectionTitle("I tuoi luoghi", "Raggio e promemoria per ogni posto.") + '<div class="place-grid">' + state.places.map(renderPlaceCard).join("") + '</div><p class="floating-notice" style="margin:14px 2px">Su iPhone iOS può attivare gli avvisi di prossimità anche a schermo bloccato; nel browser la pagina deve restare attiva. La precisione varia con GPS, Wi-Fi e rete e l’ingresso può essere rilevato con qualche minuto di ritardo.</p></div>';
};
function settingRow(iconName, title, description, setting, checked, trail = "switch") {
  return '<div class="setting-row"><span class="setting-icon">' + icon(iconName) + '</span><span class="setting-copy"><strong>' + title + "</strong><span>" + description + "</span></span>" + (trail === "switch" ? '<button class="switch" role="switch" aria-checked="' + checked + '" aria-label="' + title + '" data-action="setting-toggle" data-setting="' + setting + '"></button>' : trail === "theme" ? '<button class="btn btn-small" data-action="theme">' + (state.dark ? "Scuro" : "Chiaro") + "</button>" : '<button class="icon-button" data-action="settings-detail" data-setting="' + setting + '" aria-label="Apri ' + title + '">' + icon("chevron-right") + "</button>") + "</div>";
}
const standardProfileRenderer = renderProfile;
function radiusSettingsControl() {
  const choices = availableLocationRadii();
  const selected = defaultLocationRadius();
  const maximum = Number(state.locationMaxRadiusMeters);
  const helper = maximum < 100 ? 'Questo dispositivo non supporta il monitoraggio dei luoghi.' : 'Il promemoria parte quando il sistema rileva l’ingresso nel raggio. ' + (maximum < 5000 ? 'Massimo supportato da questo iPhone: ' + (maximum >= 1000 ? String((maximum / 1000).toLocaleString('it-IT')) + ' km' : maximum + ' m') + '.' : 'La precisione dipende da GPS, Wi-Fi e rete.');
  return '<fieldset class="radius-setting"><legend>Raggio predefinito</legend><div class="radius-choice-grid" role="group" aria-label="Scegli il raggio predefinito">' + choices.map(([meters, label]) => '<button type="button" class="radius-choice' + (selected === meters ? ' is-selected' : '') + '" data-action="set-location-radius" data-radius="' + meters + '" aria-pressed="' + (selected === meters) + '">' + label + '</button>').join('') + '</div><p class="radius-help">' + helper + '</p></fieldset>';
}
renderProfile = function () {
  const html = standardProfileRenderer();
  const locationDescription = window.PersonalAINative?.isNative ? 'Notifiche con app chiusa gestite da iOS; le sveglie richiedono “Posizione Sempre”.' : 'In questo browser la pagina deve restare attiva per rilevare il raggio.';
  return html.replace('<div class="settings-section"><div class="settings-heading">Immagini e consenso</div>', '<div class="settings-section"><div class="settings-heading">Promemoria di prossimità</div>' + settingRow('map-pin', 'Usa la posizione', locationDescription, 'locationReminders', state.settings.locationReminders) + radiusSettingsControl() + '</div><div class="settings-section"><div class="settings-heading">Immagini e consenso</div>');
};
function insuranceSettingDescription() {
  const d = latestInsurance();
  if (!d) return state.settings.insuranceAlerts ? "Attivo, ma non ho una scadenza assicurativa confermata." : "Nessun promemoria automatico finch\xE9 non lo attivi.";
  const due = dateObj(d.expiryDate);
  const before = new Date(due);
  before.setDate(before.getDate() - 7);
  if (!state.settings.insuranceAlerts) return "Disattivato. La data rimane consultabile nell\u2019archivio.";
  if (!state.settings.reminders) return "Preferenza attiva, ma gli avvisi generali sono in pausa.";
  return "Avvisi previsti: " + cap(fmt(isoDate(before), { day: "numeric", month: "short" })) + " e " + cap(fmt(d.expiryDate, { day: "numeric", month: "short" })) + ".";
}
function renderProfile() {
  return '<div class="page-wrap">' + pageHeading("Il tuo spazio", "Profilo e impostazioni", "Scegli quali avvisi ricevere e quali contenuti autorizzare.") + '<div class="profile-layout"><section class="card profile-card"><div class="profile-identity"><div class="profile-big-avatar">' + esc(state.profileName.slice(0, 1).toUpperCase()) + "</div><div><h2>" + esc(state.profileName) + '</h2><p>Profilo locale \xB7 accesso multi-dispositivo previsto per la futura app</p></div><button class="icon-button" style="margin-left:auto" data-action="restart-setup" aria-label="Rivedi configurazione iniziale">' + icon("edit") + '</button></div><div class="settings-section"><div class="settings-heading">Avvisi</div>' + settingRow("bell", "Riepilogo giornaliero", "Riepilogo alle " + esc(state.settings.digestTime || "08:00") + ".", "daily", state.settings.daily) + settingRow("clock", "Avvisi per note e attivit\xE0", "Interruttore generale per gli avvisi configurati.", "reminders", state.settings.reminders) + settingRow("alert", "Scadenze assicurative", insuranceSettingDescription(), "insuranceAlerts", state.settings.insuranceAlerts) + '<div class="setting-row"><span class="setting-icon">' + icon("bell") + '</span><span class="setting-copy"><strong>Tipo di avviso predefinito</strong><span>Puoi cambiarlo per ogni nota.</span></span><select class="profile-select" id="default-channel"><option value="push" ' + (state.settings.notificationChannel === "push" ? "selected" : "") + '>Notifica push</option><option value="alarm" ' + (state.settings.notificationChannel === "alarm" ? "selected" : "") + '>Sveglia</option></select></div><div class="modal-actions notification-test-actions"><button type="button" class="btn btn-small" data-action="test-device-notification">Prova notifica</button><button type="button" class="btn btn-small" data-action="test-device-alarm">Prova sveglia</button></div><p class="notification-capability-note">Gli avvisi locali sono gestiti da iOS. La prova sveglia usa AlarmKit su iOS 26 o il suono di questa pagina su browser supportati e suona dopo 3 secondi.</p>' + settingRow("sun", "Aspetto", "Scegli il tema che preferisci.", "theme", state.dark, "theme") + '</div><div class="settings-section"><div class="settings-heading">Immagini e consenso</div>' + settingRow("archive", "Importa dalla galleria", "In futuro: scansione dell\u2019intera galleria solo dopo consenso esplicito. Se rifiuti, potrai caricare foto singole.", "galleryConnected", state.settings.galleryConnected) + '</div><div class="settings-section"><div class="settings-heading">Dati e account</div><p class="notification-capability-note">Requisito futuro prioritario: account personale per ritrovare e sincronizzare archivio, note e attivit\xE0 su tutti i dispositivi collegati. L\u2019accesso e la sincronizzazione non sono ancora disponibili.</p>' + settingRow("shield", "Privacy e consensi", "Rivedi cosa hai autorizzato.", "privacy", false, "link") + settingRow("archive", "Archivio", "Contenuti salvati: " + state.documents.length + " elementi.", "archive", false, "link") + settingRow("download", "Esporta i tuoi dati", "Prepara una copia locale dei metadati.", "export", false, "link") + '</div><div class="settings-section"><div class="settings-heading">Luoghi</div><button class="text-link" data-go="places">Gestisci luoghi e promemoria ' + icon("arrow-right") + '</button></div></section><aside class="profile-side"><article class="plan-card"><span class="plan-emblem">' + icon("spark") + '</span><h3>Il tuo spazio personale</h3><p>Note, preferenze e documenti dimostrativi vengono conservati nel browser che stai usando.</p><button class="text-link" data-action="restart-setup">Rivedi la configurazione iniziale ' + icon("arrow-right") + '</button></article><article class="card privacy-card"><div class="privacy-card-head"><span class="privacy-icon">' + icon("lock") + '</span><h3>Le tue scelte restano tue</h3></div><p>Le foto singole vengono lette solo dopo la tua scelta e l\u2019elaborazione OCR avviene nel browser. L\u2019importazione dell\u2019intera galleria richiede consenso esplicito. Questa versione non ha backend, notifiche push affidabili o sveglie di sistema.</p><div class="privacy-points"><span>' + icon("check") + " Salvataggio locale persistente</span><span>" + icon("check") + " Consensi revocabili dalle impostazioni</span><span>" + icon("check") + " Avvisi visibili nel prototipo</span></div></article></aside></div></div>";
}
function openTaskModal(id=null){
 const t=state.tasks.find(t=>String(t.id)===String(id));
 showModal('<h2 id="modal-title">'+(t?'Modifica attività':'Nuova attività')+'</h2><form data-form="task" data-id="'+esc(t?.id||'')+'"><div class="form-field"><label for="task-title">Cosa vuoi ricordare?</label><input id="task-title" name="title" required maxlength="150" value="'+esc(t?.title||'')+'"></div><div class="form-field"><label for="task-description">Dettagli</label><textarea id="task-description" name="description">'+esc(t?.description||'')+'</textarea></div><div class="form-row"><div class="form-field"><label for="task-date">Giorno</label><input id="task-date" name="date" type="date" value="'+esc(t?.hasDue===false?'':t?.due||DEMO_TODAY)+'"></div><div class="form-field"><label for="task-time">Ora (facoltativa)</label><input id="task-time" name="time" type="time" value="'+esc(/^\d{1,2}:\d{2}$/.test(t?.time||'')?t.time:'')+'"></div></div><div class="form-field"><label for="task-place">Luogo o indicazione (senza avviso GPS)</label><input id="task-place" name="place" value="'+esc(t?.place||'')+'"></div><div class="form-row"><div class="form-field"><label for="task-channel">Avviso</label><select id="task-channel" name="channel">'+[['none','Solo attività'],['push','Notifica'],['alarm','Sveglia di sistema']].map(([v,l])=>'<option value="'+v+'" '+((t?.notificationType||'none')===v?'selected':'')+'>'+l+'</option>').join('')+'</select></div><div class="form-field"><label for="task-recurrence">Ripeti</label><select id="task-recurrence" name="recurrence">'+[['','Non ripetere'],['daily','Ogni giorno'],['weekdays','Giorni feriali'],['weekly','Ogni settimana'],['monthly','Ogni mese']].map(([v,l])=>'<option value="'+v+'" '+((t?.recurrence||(t?.recurring?'daily':''))===v?'selected':'')+'>'+l+'</option>').join('')+'</select></div></div><div class="form-field"><label for="task-lead">Preavviso</label><select id="task-lead" name="lead">'+[[0,'Nessuno'],[15,'15 minuti'],[60,'1 ora'],[1440,'1 giorno']].map(([v,l])=>'<option value="'+v+'" '+(Number(t?.lead||0)===v?'selected':'')+'>'+l+'</option>').join('')+'</select></div><input type="hidden" name="category" value="'+esc(t?.category||'Personale')+'"><div class="modal-actions"><button type="button" class="btn" data-action="close-modal">Annulla</button><button class="btn btn-primary" type="submit">Salva attività</button></div></form>');
}

openTaskModal = function(id = null) {
  const task = state.tasks.find(item => String(item.id) === String(id));
  const defaultCategory = task?.category || ((state.taskListView || '').startsWith('list:') ? state.taskListView.slice(5) : 'Personale');
  const categories = [...new Set([...reminderListNames(), defaultCategory])];
  const options = categories.map(name => '<option value="' + esc(name) + '" ' + (name === defaultCategory ? 'selected' : '') + '>' + esc(name) + '</option>').join('');
  const defaultDate = ['smart:today', 'smart:scheduled'].includes(state.taskListView) ? DEMO_TODAY : '';
  const due = task ? (task.hasDue === false ? '' : task.due || DEMO_TODAY) : defaultDate;
  const time = /^\d{1,2}:\d{2}$/.test(task?.time || '') ? task.time : '';
  showModal('<div class="modal-kicker">' + icon('check-square') + ' Promemoria</div><h2 id="modal-title">' + (task ? 'Modifica promemoria' : 'Nuovo promemoria') + '</h2><form data-form="task" data-id="' + esc(task?.id || '') + '"><div class="form-field"><label for="task-title">Titolo</label><input id="task-title" name="title" required maxlength="150" value="' + esc(task?.title || '') + '"></div><div class="form-field"><label for="task-description">Note</label><textarea id="task-description" name="description">' + esc(task?.description || '') + '</textarea></div><div class="form-row"><div class="form-field"><label for="task-date">Data</label><input id="task-date" name="date" type="date" value="' + esc(due) + '"></div><div class="form-field"><label for="task-time">Ora</label><input id="task-time" name="time" type="time" value="' + esc(time) + '"></div></div><div class="form-field"><label for="task-list">Elenco</label><select id="task-list" name="category">' + options + '</select></div><div class="form-field"><label for="task-place">Luogo</label><input id="task-place" name="place" value="' + esc(task?.place || '') + '"></div><div class="form-row"><div class="form-field"><label for="task-channel">Avviso</label><select id="task-channel" name="channel">' + [['none','Nessuno'],['push','Notifica'],['alarm','Sveglia di sistema']].map(([value,label]) => '<option value="' + value + '" ' + ((task?.notificationType || 'none') === value ? 'selected' : '') + '>' + label + '</option>').join('') + '</select></div><div class="form-field"><label for="task-recurrence">Ripeti</label><select id="task-recurrence" name="recurrence">' + [['','Mai'],['daily','Ogni giorno'],['weekdays','Giorni feriali'],['weekly','Ogni settimana'],['monthly','Ogni mese']].map(([value,label]) => '<option value="' + value + '" ' + ((task?.recurrence || '') === value ? 'selected' : '') + '>' + label + '</option>').join('') + '</select></div></div><div class="form-field"><label for="task-lead">Preavviso</label><select id="task-lead" name="lead">' + [[0,'Nessuno'],[15,'15 minuti'],[60,'1 ora'],[1440,'1 giorno']].map(([value,label]) => '<option value="' + value + '" ' + (Number(task?.lead || 0) === value ? 'selected' : '') + '>' + label + '</option>').join('') + '</select></div><label class="consent-row"><input type="checkbox" name="flagged" ' + (task?.flagged ? 'checked' : '') + '><span>Contrassegna</span></label>' + (task?.sourceDocumentId && documentById(task.sourceDocumentId) ? '<button type="button" class="reminder-linked-note" data-action="doc-open" data-id="' + esc(task.sourceDocumentId) + '">' + icon('file-text') + '<span>Apri nota collegata: ' + esc(documentById(task.sourceDocumentId).title) + '</span></button>' : '') + '<div class="modal-actions">' + (task ? '<button type="button" class="btn btn-danger" data-action="task-delete" data-id="' + esc(task.id) + '">Elimina</button>' : '') + '<button type="button" class="btn" data-action="close-modal">Annulla</button><button class="btn btn-primary" type="submit">Salva</button></div></form>');
};
function openTaskListModal() {
  showModal('<div class="modal-kicker">' + icon('list') + ' I miei elenchi</div><h2 id="modal-title">Crea un elenco</h2><form data-form="task-list"><div class="form-field"><label for="task-list-name">Nome elenco</label><input id="task-list-name" name="name" required maxlength="40" placeholder="Es. Viaggio"></div><p class="form-help">I promemoria nuovi verranno assegnati a questo elenco.</p><div class="modal-actions"><button type="button" class="btn" data-action="close-modal">Annulla</button><button type="submit" class="btn btn-primary">Crea elenco</button></div></form>');
}
function openNoteEditModal(id) {
  const doc = documentById(id);
  if (!doc || doc.type !== 'Nota') return;
  showModal('<div class="modal-kicker">' + icon('file-text') + ' Nota collegata</div><h2 id="modal-title">Modifica nota</h2><form data-form="note-edit" data-id="' + esc(doc.id) + '"><div class="form-field"><label for="edit-note-title">Titolo</label><input id="edit-note-title" name="title" required maxlength="100" value="' + esc(doc.title) + '"></div><div class="form-field"><label for="edit-note-content">Testo</label><textarea id="edit-note-content" name="content" maxlength="2000">' + esc(doc.notes || doc.excerpt || '') + '</textarea></div><div class="modal-actions"><button type="button" class="btn" data-action="close-modal">Annulla</button><button type="submit" class="btn btn-primary">Salva nota</button></div></form>');
}
function openNoteModal(prefill = {}) {
  const places = state.places.map((p) => '<option value="' + esc(p.name) + '">').join("");
  showModal('<div class="modal-kicker">' + icon("edit") + ' Una nota da ritrovare</div><h2 id="modal-title">Aggiungi una nota</h2><p class="modal-intro">La nota viene salvata nell\u2019archivio. Se vuoi, configura un avviso solo per questa nota.</p><form id="note-form" data-form="note"><div class="form-field"><label for="note-title">Titolo</label><input id="note-title" name="title" required value="' + esc(prefill.title || "") + '" placeholder="Es. Ritirare il pacco" maxlength="100"/></div><div class="form-field"><label for="note-content">Nota</label><textarea id="note-content" name="content" placeholder="Aggiungi i dettagli da ricordare\u2026" maxlength="1000">' + esc(prefill.content || "") + '</textarea></div><datalist id="place-options">' + places + '</datalist><label class="consent-row reminder-enable"><input type="checkbox" name="notify" id="note-notify" ' + (prefill.notify === true ? "checked" : "") + '/><span><strong>Avvisami per questa nota</strong><small>Puoi scegliere data, ora, luogo e tipo di avviso.</small></span></label><div id="note-reminder-fields" class="note-reminder-fields"><div class="form-row"><div class="form-field"><label for="note-date">Data</label><input id="note-date" name="date" type="date" value="' + esc(prefill.date || DEMO_TODAY) + '" required/></div><div class="form-field"><label for="note-time">Ora</label><input id="note-time" name="time" type="time" value="' + esc(prefill.time || "09:00") + '" required/></div></div><div class="form-row"><div class="form-field"><label for="note-place">Luogo (facoltativo)</label><input id="note-place" name="place" list="place-options" value="' + esc(prefill.place || "") + '" placeholder="Es. Officina, Casa" maxlength="80"/></div><div class="form-field"><label for="note-channel">Tipo di avviso</label><select id="note-channel" name="channel"><option value="push" ' + ((prefill.channel || state.settings.notificationChannel) === "push" ? "selected" : "") + '>Notifica push</option><option value="alarm" ' + ((prefill.channel || state.settings.notificationChannel) === "alarm" ? "selected" : "") + '>Sveglia</option></select></div></div><div class="form-field"><label for="note-lead">Preavviso</label><select id="note-lead" name="lead"><option value="0">Solo all\u2019ora scelta</option><option value="15">15 minuti prima</option><option value="60">1 ora prima</option><option value="1440">1 giorno prima</option><option value="10080">7 giorni prima</option></select></div></div><p class="form-help">Gli avvisi sono pianificati nel prototipo e salvati in questo browser. Non viene inviata una notifica reale.</p><div class="modal-actions"><button type="button" class="btn" data-action="close-modal">Annulla</button><button type="submit" class="btn btn-primary">Salva nota ' + icon("arrow-right") + "</button></div></form>");
  if (prefill.notify !== true) {
    const fields = document.getElementById("note-reminder-fields");
    if (fields) fields.hidden = true;
    document.querySelector('#note-form [name="date"]')?.toggleAttribute("required", false);
    document.querySelector('#note-form [name="time"]')?.toggleAttribute("required", false);
  }
}
function openPlaceModal() {
  showModal('<div class="modal-kicker">' + icon("map-pin") + ' Un posto da ricordare</div><h2 id="modal-title">Aggiungi un luogo</h2><p class="modal-intro">Crea un luogo e collegaci un promemoria dimostrativo.</p><form id="place-form" data-form="place"><div class="form-field"><label for="place-name">Nome del luogo</label><input id="place-name" name="name" required placeholder="Es. Biblioteca" maxlength="60"/></div><div class="form-field"><label for="place-address">Indirizzo o zona</label><input id="place-address" name="address" placeholder="Es. Piazza del Duomo" maxlength="90"/></div><div class="form-field"><label for="place-note">Cosa vuoi ricordare l\xEC?</label><input id="place-note" name="note" placeholder="Es. Restituire i libri" maxlength="100"/></div><div class="modal-actions"><button type="button" class="btn" data-action="close-modal">Annulla</button><button type="submit" class="btn btn-primary">Salva luogo ' + icon("arrow-right") + "</button></div></form>");
}
function openLocationSearch(taskId = null, query = '', editPlace = null) {
  placeSearchTaskId = taskId == null ? null : String(taskId);
  const task = state.tasks.find(item => String(item.id) === placeSearchTaskId);
  placeSearchResults = [];
  clearTimeout(locationSearchTimer);
  locationSearchRevision++;
  const saved = state.places.filter(hasPlaceCoordinates);
  showModal('<div class="modal-kicker">' + icon('map-pin') + ' Promemoria di prossimità</div><h2 id="modal-title">' + (editPlace ? 'Configura ' + esc(editPlace.name) : 'Scegli un luogo') + '</h2><p class="modal-intro">Cerca un nome o un indirizzo. Con “Vicino a me” puoi vedere i posti nei dintorni dopo aver consentito la posizione.</p>' +
    '<form data-form="place-search" data-place-id="' + esc(editPlace?.id ?? '') + '">' +
    (!editPlace && saved.length ? '<div class="form-field"><label for="saved-place-picker">Luoghi salvati</label><select id="saved-place-picker"><option value="">Scegli un luogo salvato</option>' + saved.map(place => '<option value="' + esc(place.id) + '">' + esc(place.name) + '</option>').join('') + '</select></div>' : '') +
    '<div class="form-field"><label for="place-search-query">Cerca un luogo</label><input id="place-search-query" name="query" value="' + esc(query) + '" placeholder="Es. Conad, Morciano di Romagna" maxlength="120"></div>' +
    (task ? '<div class="form-field"><label for="place-search-radius">Avvisami entro</label><select id="place-search-radius" name="radius"><option value="">Predefinito (' + defaultLocationRadius() + ' m)</option>' + radiusOptions(task.radiusMeters) + '</select></div>' :
      '<div class="form-field"><label for="place-search-alias">Salva come</label><input id="place-search-alias" name="alias" value="' + esc(editPlace?.name || '') + '" placeholder="Es. Casa o Lavoro" maxlength="60"></div>') +
    '<div class="modal-actions"><button type="button" class="btn" data-action="location-search-nearby">Vicino a me</button><button type="submit" class="btn btn-primary">Cerca</button></div></form>' +
    '<p id="location-search-status" class="form-help location-search-status" role="status"></p>' +
    '<div id="location-search-results" class="location-search-results" role="group" aria-label="Risultati della ricerca"></div>' +
    (editPlace ? '<div class="place-edit-footer"><p id="place-edit-selection" class="form-help" role="status">' + esc(hasPlaceCoordinates(editPlace) ? editPlace.address : 'Scegli un punto da associare a questo luogo.') + '</p><div class="modal-actions"><button type="button" class="btn" data-action="close-modal">Annulla</button><button type="button" class="btn btn-primary" data-action="location-save">Salva</button></div></div>' : '<div class="modal-actions"><button type="button" class="btn" data-action="close-modal">Chiudi</button></div>'));
  const form = document.querySelector('form[data-form="place-search"]');
  if (form && editPlace && hasPlaceCoordinates(editPlace)) form.pendingPlace = editPlace;
  const input = document.getElementById('place-search-query');
  if (!input) return;
  input.addEventListener('input', () => {
    clearTimeout(locationSearchTimer);
    locationSearchRevision++;
    const query = input.value.trim();
    if (query.length >= 2) {
      setLocationSearchStatus('Cerco luoghi…', true);
      locationSearchTimer = setTimeout(() => void searchLocationCandidates(query), 300);
    } else updateLocationResults([], 'Scrivi un nome o scegli Vicino a me.');
  });
  if (query.trim().length >= 2) void searchLocationCandidates(query.trim());
  else void searchNearbyPlaces();
}
function locationLabel(properties) {
  return properties.address || [properties.name, properties.street, properties.housenumber, properties.postcode, properties.city || properties.locality, properties.state].filter(Boolean).join(', ');
}
function setLocationSearchStatus(message, busy = false) {
  const area = document.getElementById('location-search-results');
  const status = document.getElementById('location-search-status');
  if (!area || !status) return;
  status.textContent = message;
  area.setAttribute('aria-busy', String(busy));
  for (const button of area.querySelectorAll('button')) button.disabled = busy;
}
function updateLocationResults(results, message = '') {
  const area = document.getElementById('location-search-results');
  if (!area) return;
  placeSearchResults = results;
  const editing = !!document.querySelector('form[data-form="place-search"]')?.dataset.placeId;
  area.innerHTML = results.map((feature, index) => {
    const props = feature.properties || {};
    return '<button type="button" class="source-card location-candidate" data-action="location-select" data-index="' + index + '"' + (editing ? ' aria-pressed="false"' : '') + '><span class="source-thumb">' + icon('map-pin') + '</span><span class="source-info"><strong>' + esc(props.name || props.street || 'Luogo trovato') + '</strong><span>' + esc(locationLabel(props)) + '</span></span>' + icon('chevron-right') + '</button>';
  }).join('');
  area.scrollTop = 0;
  setLocationSearchStatus(message || (results.length ? results.length + (results.length === 1 ? ' risultato' : ' risultati') : 'Nessun risultato. Prova con nome e città.'));
}
async function searchLocationCandidates(query) {
  const area = document.getElementById('location-search-results');
  if (!area) return;
  const revision = ++locationSearchRevision;
  setLocationSearchStatus('Cerco luoghi…', true);
  let locationNotice = '';
  try {
    try { await ensureCurrentLocation(); }
    catch (error) { locationNotice = error.message || 'Posizione non disponibile: mostro i risultati senza ordinamento per distanza.'; }
    if (revision !== locationSearchRevision || !area.isConnected) return;
    let payload;
    const native = window.PersonalAINative;
    if (native?.searchPlaces) payload = await native.searchPlaces(query, locationSearchBias);
    else {
      const bias = locationSearchBias ? '&lat=' + locationSearchBias.latitude + '&lon=' + locationSearchBias.longitude + '&zoom=12' : '';
      const url = query ? 'https://photon.komoot.io/api/?q=' + encodeURIComponent(query) + '&limit=8' + bias
        : 'https://photon.komoot.io/reverse?limit=5' + bias;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Ricerca non disponibile');
      payload = await response.json();
    }
    if (revision !== locationSearchRevision || !area.isConnected) return;
    const results = (payload.features || []).filter(feature => feature.geometry?.coordinates?.length === 2 && feature.geometry.coordinates.every(Number.isFinite));
    if (locationSearchBias) {
      const distance = feature => distanceMeters(locationSearchBias.latitude, locationSearchBias.longitude, feature.geometry.coordinates[1], feature.geometry.coordinates[0]);
      results.sort((a, b) => distance(a) - distance(b));
    }
    if (!query && locationSearchBias) results.unshift({ geometry: { coordinates: [locationSearchBias.longitude, locationSearchBias.latitude] }, properties: { name: 'La mia posizione', address: 'Punto rilevato sul dispositivo' } });
    updateLocationResults(results, locationNotice);
  } catch {
    if (revision !== locationSearchRevision || !area.isConnected) return;
    if (!query && locationSearchBias) {
      updateLocationResults([{ geometry: { coordinates: [locationSearchBias.longitude, locationSearchBias.latitude] }, properties: { name: 'La mia posizione', address: 'Punto rilevato sul dispositivo' } }], 'La ricerca non è raggiungibile. Puoi usare la posizione rilevata.');
    } else updateLocationResults([], 'Ricerca luoghi non disponibile. Riprova o scegli un luogo salvato.');
  }
}
async function ensureCurrentLocation() {
  if (locationBiasPromise) return locationBiasPromise;
  locationBiasPromise = (async () => {
    const native = window.PersonalAINative;
    if (native?.currentLocation) {
      const permission = await native.requestLocationPermission(false);
      if (!['whenInUse', 'always'].includes(permission.authorization)) throw new Error('Per cercare i luoghi vicini, consenti la posizione mentre usi l’app.');
      locationSearchBias = await native.currentLocation();
    } else {
      if (!navigator.geolocation) throw new Error('La posizione non è disponibile su questo dispositivo.');
      const position = await new Promise((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject, { maximumAge: 30000, timeout: 12000, enableHighAccuracy: true }));
      locationSearchBias = { latitude: position.coords.latitude, longitude: position.coords.longitude };
    }
    return locationSearchBias;
  })().finally(() => { locationBiasPromise = null; });
  return locationBiasPromise;
}
async function searchNearbyPlaces() {
  const input = document.getElementById('place-search-query');
  const area = document.getElementById('location-search-results');
  if (!input || !area) return;
  clearTimeout(locationSearchTimer);
  const revision = ++locationSearchRevision;
  setLocationSearchStatus('Rilevo la posizione…', true);
  try {
    await ensureCurrentLocation();
    if (input.isConnected && revision === locationSearchRevision) await searchLocationCandidates(input.value.trim());
  } catch (error) {
    if (area.isConnected && revision === locationSearchRevision) setLocationSearchStatus(error.message || 'Posizione non disponibile. Cerca con nome e città.');
  }
}
function selectLocationCandidate(index, savedPlace) {
  const feature = savedPlace ? null : placeSearchResults[Number(index)];
  if (!feature && !savedPlace) return;
  const form = document.querySelector('form[data-form="place-search"]');
  if (!form) return;
  const data = new FormData(form);
  const props = feature?.properties || {};
  const name = props.name || props.street || 'Luogo personale';
  const coordinates = feature?.geometry.coordinates;
  const selected = savedPlace || { name, address: locationLabel(props) || name, latitude: coordinates[1], longitude: coordinates[0] };
  const task = state.tasks.find(item => String(item.id) === placeSearchTaskId);
  if (form.dataset.placeId) {
    form.pendingPlace = selected;
    document.getElementById('place-edit-selection').textContent = selected.address;
    document.querySelectorAll('#location-search-results [aria-pressed]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.index === String(index)));
    });
    return;
  }
  if (task) {
    linkTaskToPlace(task, selected, Number(data.get('radius')) || undefined);
  } else {
    const alias = String(data.get('alias') || '').trim() || selected.name;
    const prior = state.places.find(place => placeNameKey(place.name) === placeNameKey(alias));
    savePlaceSelection(selected, alias, prior);
    return;
  }
  persistState();
  closeModal();
  render('preserve');
  toast('Luogo impostato · ' + (task.radiusMeters || defaultLocationRadius()) + ' m');
  if (task.notificationActive) void startLocationMonitoring(task);
}
function savePlaceSelection(selected, alias, prior) {
  const kind = placeNameKey(alias) === 'casa' ? 'home' : placeNameKey(alias) === 'lavoro' ? 'work' : prior?.kind || 'pin';
  const { address, latitude, longitude } = selected;
  const place = { id: prior?.id ?? Date.now(), name: alias, address, latitude, longitude, kind, reminder: 'Luogo salvato', note: 'Disponibile nei promemoria', active: prior?.active ?? true };
  if (prior) Object.assign(prior, place);
  else state.places.unshift(place);
  for (const task of state.tasks.filter(item => item.placeId === place.id)) linkTaskToPlace(task, place, task.radiusMeters);
  closeModal();
  render('preserve');
  toast('Luogo salvato. Puoi richiamarlo per nome in chat.');
}
function saveEditedPlace() {
  const form = document.querySelector('form[data-form="place-search"]');
  const prior = state.places.find(place => String(place.id) === form?.dataset.placeId);
  if (!prior) return;
  const alias = String(new FormData(form).get('alias') || '').trim();
  const feedback = document.getElementById('place-edit-selection');
  if (!alias) { feedback.textContent = 'Inserisci il nome del luogo.'; return; }
  if (!hasPlaceCoordinates(form.pendingPlace)) { feedback.textContent = 'Seleziona un punto dalla ricerca o da Vicino a me.'; return; }
  if (state.places.some(place => place.id !== prior.id && placeNameKey(place.name) === placeNameKey(alias))) {
    feedback.textContent = 'Hai già salvato un luogo con questo nome.';
    return;
  }
  savePlaceSelection(form.pendingPlace, alias, prior);
}
function distanceMeters(lat1, lon1, lat2, lon2) {
  const radians = value => value * Math.PI / 180;
  const dLat = radians(lat2 - lat1), dLon = radians(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(radians(lat1)) * Math.cos(radians(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function activeLocationTasks() {
  return state.settings.reminders ? state.tasks.filter(task => task.locationTrigger && task.notificationActive && !task.done && hasPlaceCoordinates(task) && !state.places.some(place => place.id === task.placeId && place.active === false)) : [];
}
function groupLocationTasks(tasks = activeLocationTasks()) {
  const groups = new Map();
  for (const task of tasks) {
    const channel = task.notificationType === 'alarm' ? 'alarm' : 'push';
    const direction = task.locationMode === 'exit' ? 'exit' : 'enter';
    const destination = task.placeId != null ? 'place:' + task.placeId : 'coords:' + Number(task.latitude).toFixed(5) + ',' + Number(task.longitude).toFixed(5);
    const key = destination + ':' + direction;
    let group = groups.get(key);
    if (!group) {
      let hash = 2166136261;
      for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
      group = { id:'place-group-' + (hash >>> 0).toString(36), latitude:Number(task.latitude), longitude:Number(task.longitude), radiusMeters:Number(task.radiusMeters || defaultLocationRadius()), place:task.place || 'luogo salvato', direction, channels:new Set(), tasks:[] };
      groups.set(key, group);
    }
    group.channels.add(channel);
    group.radiusMeters = Math.max(group.radiusMeters, Number(task.radiusMeters || defaultLocationRadius()));
    if (!group.tasks.some(item => String(item.id) === String(task.id))) group.tasks.push(task);
  }
  return [...groups.values()].map(group => {
    const titles = [...new Set(group.tasks.map(task => String(task.title || '').trim()).filter(Boolean))];
    const preview = titles.slice(0,3).join(' · ');
    group.title = titles.length <= 3 ? preview : preview + ' · +' + (titles.length - 3) + ' altre';
    group.channel = group.channels.size > 1 ? 'both' : [...group.channels][0] || 'push';
    delete group.channels;
    return group;
  });
}
function syncNativeLocationAlerts() {
  const native = window.PersonalAINative;
  if (!native?.syncGeofences) return Promise.resolve(null);
  const enabled = !!state.settings.locationReminders;
  const groups = enabled ? groupLocationTasks() : [];
  return native.syncGeofences(groups.map(group => ({
    id: group.id, latitude: group.latitude, longitude: group.longitude, radiusMeters: group.radiusMeters,
    place: group.place, title: group.title, channel: group.channel, direction: group.direction, taskIds: group.tasks.map(task => String(task.id)), alarmTaskIds: group.tasks.filter(task => task.notificationType === 'alarm').map(task => String(task.id))
  })), enabled).then(result => {
    const maximum = Number(result?.maximumRadiusMeters);
    if (result?.supported === false) { state.locationMaxRadiusMeters = 0; if (state.screen === 'profile') render('preserve'); return result; }
    if (maximum >= 100 && maximum < state.locationMaxRadiusMeters) {
      state.locationMaxRadiusMeters = maximum;
      let adjusted = false;
      if (defaultLocationRadius() > maximum) { state.settings.locationRadiusMeters = maximum; adjusted = true; }
      for (const task of state.tasks) if (task.locationTrigger && Number(task.radiusMeters || 0) > maximum) { task.radiusMeters = maximum; adjusted = true; }
      if (adjusted) persistState();
      if (state.screen === 'profile') render('preserve');
      if (adjusted) toast('Ho adattato il raggio al massimo supportato da questo iPhone.');
    }
    return result;
  });
}
async function startLocationMonitoring(task) {
  const native = window.PersonalAINative;
  if (native?.syncGeofences) {
    try {
      if (!state.settings.reminders) { toast('Attiva prima gli avvisi per note e attività nel Profilo.'); return false; }
      const alarm = task?.notificationType === 'alarm' || (!task && activeLocationTasks().some(item => item.notificationType === 'alarm'));
      if (alarm) {
        const result = await native.alarmPermission(true);
        if (!result.supported || result.permission !== 'granted') { toast('La sveglia richiede iOS 26 e il permesso Sveglie. Puoi scegliere Notifica.'); return false; }
      } else if (await native.notificationPermission(true) !== 'granted') {
        toast('Consenti le notifiche di Personal AI nelle impostazioni di iPhone.'); return false;
      }
      const { authorization } = await native.requestLocationPermission(true);
      if (authorization === 'whenInUse') {
        toast('Per gli avvisi di prossimità anche con l’app chiusa, imposta Posizione su Sempre nelle impostazioni di iPhone.'); return false;
      }
      if (authorization !== 'always') {
        toast('Per gli avvisi di prossimità anche con l’app chiusa, imposta Posizione su Sempre nelle impostazioni di iPhone.'); return false;
      }
      state.settings.locationReminders = true;
      persistState();
      render('preserve');
      const result = await syncNativeLocationAlerts();
      if (result?.supported === false) { toast("Il monitoraggio della posizione non è disponibile su questo iPhone."); return false; }
      const groups = groupLocationTasks();
      if (result.registered < groups.length) toast('Avvisi di prossimità raggruppati registrati: ' + result.registered + ' su ' + groups.length + '. Controlla i permessi e il limite di ' + result.limit + ' luoghi.');
      else toast(groups.length ? 'Avvisi di prossimità attivi. I promemoria dello stesso luogo sono raggruppati.' : 'Posizione abilitata per i promemoria.');
      return !groups.length || result.registered > 0;
    } catch {
      toast('Non riesco ad attivare l’avviso. Controlla posizione, notifiche e sveglie nelle impostazioni di iPhone.');
      return false;
    }
  }
  if (!navigator.geolocation) { toast('La posizione non è disponibile su questo dispositivo.'); return false; }
  let permission = 'unsupported';
  try { permission = await requestDeviceNotificationPermission(); } catch {}
  if (permission !== 'granted') { toast('Consenti le notifiche del dispositivo per ricevere gli avvisi di prossimità.'); return false; }
  if (locationWatchId !== null) navigator.geolocation.clearWatch(locationWatchId);
  try {
    locationWatchId = navigator.geolocation.watchPosition(async position => {
      for (const group of groupLocationTasks()) {
        const distance = distanceMeters(position.coords.latitude, position.coords.longitude, group.latitude, group.longitude);
        const radius = group.radiusMeters;
        const isInside = group.tasks.some(task => task.locationInside);
        if (distance <= radius && !isInside) {
          for (const task of group.tasks) { task.locationInside = true; task.locationAlertedAt = new Date().toISOString(); }
          persistState();
          const title = 'Sei vicino a ' + group.place;
          try {
            if (window.PersonalAINative?.showNotification) await window.PersonalAINative.showNotification(title, group.title);
            else await showDeviceNotification(title, group.title, { tag: group.id });
          } catch { toast('Non sono riuscito a inviare la notifica. Controlla i permessi del dispositivo.'); }
          if (group.channel === 'alarm' || group.channel === 'both') void playReminderAlarm();
          toast(group.tasks.length > 1 ? group.tasks.length + ' promemoria raccolti vicino a ' + group.place + '.' : 'Promemoria di prossimità: ' + group.title);
        } else if (distance > radius + Math.max(50, radius * .2) && isInside) {
          for (const task of group.tasks) task.locationInside = false;
          persistState();
        }
      }
    }, () => { state.settings.locationReminders = false; persistState(); toast('Consenti la posizione nelle impostazioni del dispositivo per usare i promemoria di prossimità.'); }, { enableHighAccuracy: true, maximumAge: 15000, timeout: 12000 });
    state.settings.locationReminders = true;
    persistState();
    return true;
  } catch {
    toast('Non riesco ad avviare la posizione. Puoi comunque scegliere il luogo e il raggio.');
    return false;
  }
}
let editingCalendarEvent = null;
function openEventModal(day = state.selectedDate, item = null) {
  editingCalendarEvent = item ? { day, item } : null;
  showModal('<h2 id="modal-title">' + (item ? 'Modifica evento' : 'Aggiungi evento') + '</h2>' +
    '<form id="event-form" data-form="event">' +
    '<div class="form-field"><label for="event-title">Titolo</label><input id="event-title" name="title" required value="' + esc(item?.title || '') + '"></div>' +
    '<div class="form-row"><div class="form-field"><label for="event-date">Data</label><input id="event-date" name="date" type="date" required value="' + esc(day) + '"></div>' +
    '<div class="form-field"><label for="event-time">Ora</label><input id="event-time" name="time" type="time" required value="' + esc(item && !item.allDay ? item.time : '10:00') + '"></div></div>' +
    '<label class="consent-row"><input type="checkbox" name="allDay" ' + (item?.allDay ? 'checked' : '') + '><span>Tutto il giorno</span></label>' +
    '<div class="form-field"><label for="event-place">Luogo</label><input id="event-place" name="place" value="' + esc(item?.place || '') + '"></div>' +
    '<div class="form-field"><label for="event-notes">Note</label><textarea id="event-notes" name="notes">' + esc(item?.notes || '') + '</textarea></div>' +
    '<div class="modal-actions">' + (item ? '<button type="button" class="btn" data-action="event-delete">Elimina</button>' : '') +
    '<button type="button" class="btn" data-action="close-modal">Annulla</button><button type="submit" class="btn btn-primary">Salva evento</button></div></form>');
}
openEventModal = function(day = state.selectedDate, item = null) {
  editingCalendarEvent = item ? { day, item } : null;
  const linkedNotes = state.documents.filter(doc => doc.type === 'Nota');
  const noteOptions = '<option value="">Nessuna nota collegata</option>' + linkedNotes.map(doc => '<option value="' + esc(doc.id) + '" ' + (String(item?.sourceDocumentId || '') === String(doc.id) ? 'selected' : '') + '>' + esc(doc.title) + '</option>').join('');
  showModal('<div class="modal-kicker">' + icon('calendar') + ' Calendario</div><h2 id="modal-title">' + (item ? 'Modifica evento' : 'Nuovo evento') + '</h2><form id="event-form" data-form="event"><div class="form-field"><label for="event-title">Titolo</label><input id="event-title" name="title" required maxlength="150" value="' + esc(item?.title || '') + '"></div><div class="form-row"><div class="form-field"><label for="event-date">Data</label><input id="event-date" name="date" type="date" required value="' + esc(day) + '"></div><div class="form-field"><label for="event-time">Ora</label><input id="event-time" name="time" type="time" value="' + esc(item && !item.allDay ? item.time : '10:00') + '"></div></div><label class="consent-row"><input type="checkbox" name="allDay" ' + (item?.allDay ? 'checked' : '') + '><span>Tutto il giorno</span></label><div class="form-field"><label for="event-place">Luogo</label><input id="event-place" name="place" value="' + esc(item?.place || '') + '"></div><div class="form-field"><label for="event-notes">Dettagli</label><textarea id="event-notes" name="notes">' + esc(item?.notes || '') + '</textarea></div>' + (linkedNotes.length ? '<div class="form-field"><label for="event-source-note">Nota collegata</label><select id="event-source-note" name="sourceDocumentId">' + noteOptions + '</select></div>' : '') + '<div class="modal-actions">' + (item ? '<button type="button" class="btn" data-action="event-delete">Elimina</button>' : '') + '<button type="button" class="btn" data-action="close-modal">Annulla</button><button type="submit" class="btn btn-primary">Salva evento</button></div></form>');
};
function openDocModal(id) {
  const d = documentById(id);
  if(!d){toast("Documento non disponibile.");return;}
  showModal('<div class="modal-kicker">' + icon("file-text") + " " + esc(d.type) + " \xB7 " + esc(d.category) + '</div><h2 id="modal-title">' + esc(d.title) + '</h2><p class="modal-intro">Un contenuto del tuo archivio, con la sua data e provenienza.</p><div id="media-preview"></div><div class="preview-detail"><span class="source-thumb">' + icon(d.type === "Audio" ? "audio" : "file-text") + "</span><div><strong>" + esc(d.title) + "</strong><span>" + esc(d.source) + " \xB7 " + esc(d.size) + '</span></div></div><div class="preview-facts"><div class="preview-fact"><span>Data salvata</span><strong>' + cap(fmt(d.date, { day: "numeric", month: "long", year: "numeric" })) + '</strong></div><div class="preview-fact"><span>Categoria</span><strong>' + esc(d.category) + '</strong></div></div><div class="preview-excerpt">\u201C' + esc(d.excerpt) + "\u201D</div>" + (d.expiryDate ? '<div class="preview-fact" style="margin-top:10px"><span>Scadenza confermata</span><strong>' + cap(fmt(d.expiryDate, { day: "numeric", month: "long", year: "numeric" })) + "</strong></div>" : "") + (d.reviewRequired ? '<p class="review-status">Informazioni da verificare</p>' : "") + '<div class="modal-actions"><button class="btn btn-danger" data-action="delete-doc" data-id="' + esc(d.id) + '">Elimina file</button>' + (d.type === "Fotografia" ? '<button class="btn" data-action="edit-photo-info" data-id="' + esc(d.id) + '">' + icon("edit") + " Rivedi informazioni</button>" : "") + '<button class="btn" data-action="close-modal">Chiudi</button><button class="btn btn-primary" data-action="ask-about-doc" data-id="' + esc(d.id) + '">Chiedi a Personal AI ' + icon("spark") + "</button></div>");
  if (d.type === 'Nota') {
    const askButton = [...document.querySelectorAll('[data-action="ask-about-doc"]')].at(-1);
    if (askButton?.parentElement) {
      const shareButton = document.createElement('button');
      shareButton.type = 'button';
      shareButton.className = 'btn';
      shareButton.dataset.action = 'share-note';
      shareButton.dataset.id = String(d.id);
      shareButton.textContent = 'Condividi con Note Apple';
      askButton.parentElement.insertBefore(shareButton, askButton);
    }
  }
  if (d.mediaKey) readMedia(d.mediaKey).then((blob) => {
    const area = document.getElementById("media-preview");
    if (!blob || !area) return;
    if (blob.type.startsWith("image/")) {
      mediaPreviewUrl = URL.createObjectURL(blob);
      area.innerHTML = '<img class="photo-review-image saved-media-image" src="' + mediaPreviewUrl + '" alt="Foto salvata: ' + esc(d.title) + '">';
    } else {
      mediaPreviewUrl = URL.createObjectURL(blob);
      area.innerHTML = '<a class="local-download" href="' + mediaPreviewUrl + '" download="' + esc(d.title) + '">' + icon("download") + " Apri o scarica il file salvato</a>";
    }
  }).catch(() => {
  });
}
const openDocModalBase = openDocModal;
openDocModal = function(id) {
  openDocModalBase(id);
  const doc = documentById(id);
  const actions = document.querySelector('#modal-content .modal-actions');
  if (doc?.type !== 'Nota' || !actions) return;
  const edit = document.createElement('button');
  edit.type = 'button';
  edit.className = 'btn';
  edit.dataset.action = 'edit-note';
  edit.dataset.id = doc.id;
  edit.textContent = 'Modifica nota';
  actions.insertBefore(edit, actions.firstChild);
};
function photoDocumentType(doc) {
  if (doc.documentType) return doc.documentType;
  if (doc.isIdentity || /carta.{0,12}identit|identity card/i.test([doc.title,doc.category,doc.excerpt].filter(Boolean).join(' '))) return 'identity';
  if (doc.isInsurance || /polizza|assicuraz/i.test([doc.title,doc.category,doc.excerpt].filter(Boolean).join(' '))) return 'insurance';
  if (doc.isVehicleRegistration || doc.category === 'Veicoli') return 'vehicleRegistration';
  if (doc.category === 'Salute') return 'medical';
  return 'general';
}
function photoStructuredFields(doc) {
  const schemas = {
    identity: ['identityGivenName','identitySurname','identityNumber','identityTaxCode','identityBirthDate','identityBirthPlace','identityGender','identityNationality','identityIssueDate','identityExpiryDate'],
    insurance: ['policyNumber','policyholder','policyholderTaxCode','plate','make','model','insurer','insuranceType','startDate','expiryDate','premium'],
    vehicleRegistration: ['plate','ownerName','make','model','vehicleFirstRegistration','vin','vehicleClass','displacement','power','fuel','seats','lastRevisionDate','lastRevisionResult'],
    invoice: ['invoiceNumber','supplier','customer','issueDate','dueDate','totalAmount','vatNumber'],
    contract: ['contractNumber','contractParty','contractStartDate','contractEndDate','contractAmount'],
    medical: ['medicalDocumentNumber','patientName','healthProvider','examDate','diagnosis','treatment','medication','followUpDate']
  };
  const all = window.PersonalAIOCR?.fieldKeys || [];
  const kind = photoDocumentType(doc);
  let keys = schemas[kind] || all.filter(key => doc[key]);
  const labels = window.PersonalAIOCR?.fieldLabels || {};
  const headings = {identity:'Carta d’identità',insurance:'Polizza assicurativa',vehicleRegistration:'Libretto veicolo',invoice:'Fattura o ricevuta',contract:'Contratto',medical:'Documento sanitario'};
  const fields = keys.map(key => {
    const value = String(doc[key] || '');
    const dateField = /Date$/.test(key) || /^(?:startDate|expiryDate|issueDate|dueDate)$/.test(key);
    const input = /(?:diagnosis|treatment|medication|contractParty|identityBirthPlace|ownerName|supplier|customer|healthProvider)$/.test(key)
      ? '<textarea id="edit-field-' + key + '" name="structured_' + key + '" maxlength="240">' + esc(value) + '</textarea>'
      : '<input id="edit-field-' + key + '" name="structured_' + key + '" value="' + esc(value) + '" maxlength="140"' + (dateField ? ' type="date"' : '') + '/>';
    return '<div class="form-field"><label for="edit-field-' + key + '">' + esc(labels[key] || key) + '</label>' + input + '</div>';
  }).join('');
  return '<section class="form-section"><h3>' + esc(headings[kind] || 'Dati del documento') + '</h3><p class="form-help">Rivedi solo i dati pertinenti a questa categoria.</p>' + (fields || '<p class="form-help">Nessun campo strutturato è stato riconosciuto. Puoi aggiungere i dettagli nelle note.</p>') + '<div class="form-field"><label for="edit-photo-notes">Note aggiuntive</label><textarea id="edit-photo-notes" name="notes" maxlength="2000" placeholder="Aggiungi un dettaglio utile da ricordare">' + esc(doc.notes || (!doc.ocrText ? doc.excerpt || '' : '')) + '</textarea></div></section>';
}
function photoReminderFields(doc, reminder) {
  const kind = photoDocumentType(doc);
  if (!['identity','insurance','invoice','contract'].includes(kind)) return '';
  const enabled = !!reminder;
  return '<label class="consent-row reminder-enable"><input type="checkbox" name="notify" id="edit-photo-notify" ' + (enabled ? 'checked' : '') + '/><span><strong>Avvisami per la scadenza</strong><small>La data estratta resta modificabile qui sopra.</small></span></label><div id="edit-photo-reminder-fields" class="note-reminder-fields" ' + (enabled ? '' : 'hidden') + '><div class="form-row"><div class="form-field"><label for="edit-photo-time">Ora</label><input id="edit-photo-time" name="time" type="time" value="' + esc(reminder?.time || '09:00') + '"/></div><div class="form-field"><label for="edit-photo-channel">Tipo di avviso</label><select id="edit-photo-channel" name="channel"><option value="push" ' + ((reminder?.notificationType || state.settings.notificationChannel) === 'push' ? 'selected' : '') + '>Notifica push</option><option value="alarm" ' + ((reminder?.notificationType || state.settings.notificationChannel) === 'alarm' ? 'selected' : '') + '>Sveglia</option></select></div></div></div>';
}
function openPhotoInfoModal(id) {
  const d = documentById(id);
  if (!d) return;
  const reminder = state.tasks.find((t) => t.sourceDocumentId === d.id && !t.done);
  const kind = photoDocumentType(d);
  showModal('<div class="modal-kicker">' + icon('spark') + ' Revisione documento</div><h2 id="modal-title">Verifica i dati.</h2><p class="modal-intro">La categoria è <strong>' + esc(d.category || 'Documento') + '</strong>. Completa solo i campi pertinenti; aggiungi liberamente altri dettagli nelle note.</p><form id="photo-info-form" data-form="photo-info" data-id="' + esc(d.id) + '"><input type="hidden" name="category" value="' + esc(d.category || 'Documenti') + '"/><input type="hidden" name="documentType" value="' + esc(kind) + '"/><div class="form-field"><label for="edit-photo-title">Nome per ritrovarlo</label><input id="edit-photo-title" name="title" value="' + esc(d.title || '') + '" required maxlength="100"/></div>' + photoStructuredFields(d) + photoReminderFields(d, reminder) + (['identity','insurance','invoice','contract'].includes(kind) ? '<div class="form-field"><label for="edit-photo-place">Luogo associato (facoltativo)</label><input id="edit-photo-place" name="place" value="' + esc(reminder?.place || '') + '" placeholder="Es. Casa, officina" maxlength="80"/></div>' : '') + '<div class="modal-actions"><button type="button" class="btn" data-action="close-modal">Annulla</button><button type="submit" class="btn btn-primary">Salva dati ' + icon('arrow-right') + '</button></div></form>');
}
function openVoiceModal() {
  showModal('<div class="modal-kicker">' + icon("mic") + ' Aggiungi con la voce</div><h2 id="modal-title">Dillo come ti viene.</h2><p class="modal-intro">Provo a ricavare luogo, data, ora e tipo di avviso dalla frase. Rivedi tutto prima di salvare.</p><form id="voice-form" data-form="voice"><div class="form-field"><label for="voice-transcript">Frase da salvare</label><textarea id="voice-transcript" name="transcript" placeholder="Es. Ricordami di ritirare la bici in officina venerd\xEC alle 17:30 con una sveglia" required maxlength="500"></textarea></div><div class="voice-examples"><button type="button" class="prompt-chip" data-action="voice-example" data-text="Ricordami di ritirare la bici in officina venerd\xEC alle 17:30 con una sveglia">Prova: officina venerd\xEC alle 17:30</button><button type="button" class="btn btn-small" data-action="dictate">' + icon("mic") + ' Dettatura</button></div><p class="form-help">La dettatura usa il riconoscimento vocale del browser, se disponibile. Il browser potrebbe mostrare una richiesta per il microfono e gestire il riconoscimento con il proprio servizio. In alternativa, scrivi qui la frase.</p><div class="modal-actions"><button type="button" class="btn" data-action="close-modal">Annulla</button><button type="submit" class="btn btn-primary">Rivedi nota e avviso ' + icon("arrow-right") + "</button></div></form>");
}
function openPhotoModal() {
  showModal('<div class="modal-kicker">' + icon("camera") + ' Foto e documenti</div><h2 id="modal-title">Aggiungi una foto.</h2><p class="modal-intro">Puoi scattare o scegliere una foto. L\u2019elaborazione avviene nel browser dopo la tua scelta.</p><div class="dropzone">' + icon("camera") + '<strong>La foto resta su questo dispositivo</strong><p>Per scegliere singole immagini non serve collegare la galleria.</p><button class="btn btn-primary" data-action="select-photo">' + icon("camera") + ' Scatta o scegli una foto</button></div><div class="modal-actions"><button class="btn" data-action="close-modal">Chiudi</button></div>');
}
let pendingPhoto = null;
let pendingPhotoUrl = null;
let mediaPreviewUrl = null;
async function openPhotoReview(file) {
  if (!file) return;
  const id = "photo-" + Date.now();
  const doc = { id, title: file.name || "Foto da rivedere", type: "Fotografia", category: "Fotografie", date: DEMO_TODAY, source: "Foto caricata \xB7 lettura da rivedere", kind: "paper-blue", stamp: "FOTO", excerpt: "Foto conservata. In questo browser non \xE8 disponibile la lettura automatica del testo; riprova dopo aver ricaricato la pagina.", size: Math.max(1, Math.round(file.size / 1024)) + " KB", mediaKey: id, reviewRequired: true, reviewFields: ["lettura testo"], ocrPages: [] };
  try {
    await saveMedia(file, id);
  } catch {
    doc.mediaUnavailable = true;
    doc.storageNote = "Il browser non ha conservato il file originale.";
  }
  state.documents.unshift(doc);
  persistState();
  if (state.screen === "home") {
    state.chatStatus = "Foto conservata \xB7 lettura da verificare";
    render("preserve");
  } else {
    state.screen = "archive";
    render();
    toast("Foto conservata in Archivio.");
  }
}
function openQuickAdd() {
  showModal('<div class="modal-kicker">' + icon("plus") + ' Aggiungi al tuo spazio</div><h2 id="modal-title">Da dove vuoi iniziare?</h2><p class="modal-intro">Scegli un modo semplice per salvare qualcosa.</p><div style="display:grid;gap:8px"><button class="source-card" data-action="quick-task"><span class="source-thumb">' + icon("check-square") + '</span><span class="source-info"><strong>Crea un\u2019attivit\xE0</strong><span>Aggiungi un promemoria o una scadenza</span></span>' + icon("chevron-right") + '</button><button class="source-card" data-action="quick-voice"><span class="source-thumb">' + icon("mic") + '</span><span class="source-info"><strong>Registra un appunto</strong><span>Un pensiero da ritrovare pi\xF9 tardi</span></span>' + icon("chevron-right") + '</button><button class="source-card" data-action="quick-file"><span class="source-thumb">' + icon("paperclip") + '</span><span class="source-info"><strong>Allega un file</strong><span>Documento, immagine o registrazione</span></span>' + icon("chevron-right") + "</button></div>");
}
function showConsentModal(feature) {
  const gallery = feature === "gallery";
  showModal('<div class="modal-kicker">' + icon("shield") + ' Il tuo consenso</div><h2 id="modal-title">' + (gallery ? "Importare foto selezionate?" : "Leggere una foto?") + '</h2><p class="modal-intro">' + (gallery ? "Il browser aprir\xE0 il selettore di file. Verranno importate solo le foto che scegli in quel momento. Il prototipo non pu\xF2 leggere o sincronizzare la galleria in background." : "Dopo aver scelto una foto, il testo viene letto automaticamente nel browser; nessuna immagine viene inviata a un server.") + '</p><div class="preview-excerpt">Puoi revocare questa scelta in Impostazioni. Le foto caricate manualmente sono sempre consentite e non richiedono il collegamento della galleria.</div><div class="modal-actions"><button class="btn" data-action="close-modal">Non ora</button><button class="btn btn-primary" data-action="consent-accept" data-feature="' + feature + '">' + (gallery ? "Accetta e scegli foto" : "Continua") + "</button></div>");
}
function startDictation() {
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Speech) {
    toast("Dettatura non disponibile in questo browser. Puoi scrivere la frase.");
    return;
  }
  const recognition = new Speech();
  let submitted = false;
  let failed = false;
  recognition.lang = "it-IT";
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  recognition.onresult = (event) => {
    const box = document.getElementById("voice-transcript");
    if (box) {
      box.value = Array.from(event.results).map((result) => result[0]?.transcript || "").join(" ").trim();
      box.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };
  recognition.onerror = () => {
    failed = true;
  };
  recognition.onend = () => {
    if (submitted) return;
    submitted = true;
    const box = document.getElementById("voice-transcript");
    const form = document.getElementById("voice-form");
    if (box?.value.trim() && form?.requestSubmit) form.requestSubmit();
    else toast(failed ? "Dettatura non completata. Puoi scrivere la frase." : "Non ho ricevuto parole. Riprova o scrivi la frase.");
  };
  try {
    recognition.start();
  } catch {
    toast("Microfono occupato. Puoi scrivere la frase.");
  }
}
function parseSpokenDate(text) {
  const lower = String(text || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("it-IT");
  const today = dateObj(DEMO_TODAY);
  const monthNames = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  const valid = (year, month, day) => {
    const d = new Date(year, month - 1, day, 12);
    return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day ? isoDate(d) : null;
  };
  const explicit = (date) => date ? { date, hasDate: true } : null;
  let m = lower.match(/\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/);
  if (m) {
    const result = valid(+m[1], +m[2], +m[3]);
    if (result) return explicit(result);
  }
  m = lower.match(/\b(\d{1,2})[\/](\d{1,2})(?:[\/](\d{2,4}))?\b/);
  if (m) {
    let year = m[3] ? Number(m[3]) : today.getFullYear();
    if (year < 100) year += 2e3;
    let result = valid(year, +m[2], +m[1]);
    if (result && !m[3] && result < DEMO_TODAY) result = valid(year + 1, +m[2], +m[1]);
    if (result) return explicit(result);
  }
  m = lower.match(/\b(?:il\s+)?(\d{1,2})\s+(gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)(?:\s+(20\d{2}))?\b/);
  if (m) {
    let year = m[3] ? Number(m[3]) : today.getFullYear();
    let result = valid(year, monthNames.indexOf(m[2]) + 1, +m[1]);
    if (result && !m[3] && result < DEMO_TODAY) result = valid(year + 1, monthNames.indexOf(m[2]) + 1, +m[1]);
    if (result) return explicit(result);
    return { date: DEMO_TODAY, hasDate: false };
  }
  m = lower.match(/\bil\s+(\d{1,2})(?![\d/])/);
  if (m) {
    let year = today.getFullYear(), month = today.getMonth() + 1;
    let result = valid(year, month, Number(m[1]));
    if (result && result < DEMO_TODAY) {
      month += 1;
      if (month > 12) { month = 1; year += 1; }
      result = valid(year, month, Number(m[1]));
    }
    if (result) return explicit(result);
  }
  const spokenNumbers = { un: 1, uno: 1, una: 1, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6, sette: 7, otto: 8, nove: 9, dieci: 10, undici: 11, dodici: 12 };
  m = lower.match(/\b(?:tra|fra|in)\s+(\d+|un[oa]?|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)\s+(giorno|giorni|settimana|settimane|mese|mesi)\b/);
  if (m) {
    const amount = Number(m[1]) || spokenNumbers[m[1]];
    if (/mes/.test(m[2])) {
      const target = new Date(today);
      const day = target.getDate();
      target.setDate(1);
      target.setMonth(target.getMonth() + amount);
      target.setDate(Math.min(day, new Date(target.getFullYear(), target.getMonth() + 1, 0, 12).getDate()));
      return explicit(isoDate(target));
    }
    const days = /settiman/.test(m[2]) ? amount * 7 : amount;
    return explicit(dateIsoOffset(DEMO_TODAY, days));
  }
  if (/\b(?:prossima settimana|settimana prossima)\b/.test(lower)) return explicit(dateIsoOffset(DEMO_TODAY, 7));
  if (/\b(dopodomani)\b/.test(lower)) return explicit(dateIsoOffset(DEMO_TODAY, 2));
  if (/\b(?:domani|domattina)\b/.test(lower)) return explicit(dateIsoOffset(DEMO_TODAY, 1));
  if (/\b(oggi|stasera)\b/.test(lower)) return explicit(DEMO_TODAY);
  const weekdays = ["domenica", "lunedi", "martedi", "mercoledi", "giovedi", "venerdi", "sabato"];
  const found = weekdays.findIndex((day) => new RegExp("\\b" + day.replace("\xEC", "[i\xEC]") + "\\b", "i").test(lower));
  if (found >= 0) {
    let delta = (found - today.getDay() + 7) % 7;
    const nextWeek = /\bprossim[oa]\s+(?:settimana|(?:lun|mart|mercol|giov|ven|sabat|domen)\w*)\b|\b(?:lun|mart|mercol|giov|ven|sabat|domen)\w*\s+prossim[oa]\b/i.test(lower);
    if (delta === 0) delta = 7;
    else if (nextWeek) delta += 7;
    return explicit(dateIsoOffset(DEMO_TODAY, delta));
  }
  return { date: DEMO_TODAY, hasDate: false };
}
function parseSpokenTime(text){
 const lower=String(text||'').toLocaleLowerCase('it-IT').replace(/\balle?\s+ore\b/g,'alle');
 if(/\bmezzanotte\b/.test(lower))return {time:'00:00',hasTime:true};
 if(/\bmezzogiorno\b/.test(lower))return {time:'12:00',hasTime:true};
 const words={zero:0,una:1,uno:1,un:1,due:2,tre:3,quattro:4,cinque:5,sei:6,sette:7,otto:8,nove:9,dieci:10,undici:11,dodici:12,tredici:13,quattordici:14,quindici:15,sedici:16,diciassette:17,diciotto:18,diciannove:19,venti:20,ventuno:21,ventidue:22,ventitre:23};
 const m=lower.match(/\b(?:alle?|all['’]?)\s*(\d{1,2}|[a-zà]+)(?:[:.](\d{2})|\s+e\s+(mezza|un quarto|\d{1,2}))?(?=$|[\s,.!?])/);
 if(!m)return {time:'09:00',hasTime:false};
 let hour=/^\d+$/.test(m[1])?Number(m[1]):words[m[1]];
 let minute=Number(m[2]||0);if(m[3])minute=m[3]==='mezza'?30:m[3]==='un quarto'?15:Number(m[3]);
 if(!Number.isInteger(hour)||hour>23||minute>59)return {time:'09:00',hasTime:false,invalidTime:true};
 if(/\b(di sera|della sera|stasera|di pomeriggio|del pomeriggio)\b/.test(lower)&&hour<12)hour+=12;
 if(/\b(di mattina|del mattino|la mattina)\b/.test(lower)&&hour===12)hour=0;
 return {time:String(hour).padStart(2,'0')+':'+String(minute).padStart(2,'0'),hasTime:true};
}

function parseVoiceReminder(text) {
  const raw = String(text || "").trim();
  const lower = raw.toLocaleLowerCase("it-IT");
  const dateInfo = parseSpokenDate(raw);
  const timeInfo = parseSpokenTime(raw);
  const relative = parseRelativeReminderTime(raw);
  if (relative) { dateInfo.date = relative.date; dateInfo.hasDate = true; timeInfo.time = relative.time; timeInfo.hasTime = true; }
  let place = window.PersonalAIIntent?.extractLocationCue?.(raw)?.query || "";
  const mentionedPlace = raw.match(/\b(?:quando\s+)?(?:passo|vado|arrivo|mi\s+fermo|torno)\s+(?:da|in|a|al|allo|alla|all['’])\s+(.+?)(?=$|[,;.!?]|\s+(?:per|e poi)\b)/i);
  if (!place && mentionedPlace) place = mentionedPlace[1].trim().replace(/^(?:il|lo|la|l['’]|i|gli|le)\s+/i, "").replace(/\s+/g, " ");
  for (const p of state.places) {
    if (!place && p.name && lower.includes(p.name.toLocaleLowerCase("it-IT"))) {
      place = p.name;
      break;
    }
  }
  if (!place) {
    const aliases = [["officina", "Officina Bianchi"], ["palestra", "Palestra"], ["casa", "Casa"], ["lavoro", "Lavoro"], ["farmacia", "Farmacia Centrale"], ["dentista", "Studio dentistico"], ["dottore", "Ambulatorio medico"], ["medico", "Ambulatorio medico"]];
    const found = aliases.find(([word]) => new RegExp("\\b" + word + "\\b", "i").test(lower));
    if (found) place = found[1];
  }
  const channel = /\b(sveglia|allarme)\b/i.test(lower) ? "alarm" : /\b(push|notifica)\b/i.test(lower) ? "push" : state.settings.notificationChannel;
  const title = raw.replace(/^\s*(?:per favore\s+)?(?:ricordami(?:\s+di)?|ricorda(?:\s+che)?|avvisami(?:\s+di|\s+quando)?|notificami|segnami(?:\s+di)?|non dimenticare(?:\s+di)?|promemoria(?:\s+di)?|devo|bisogna|nota(?:\s+che)?|annota|appunta|prendi\s+nota(?:\s+di)?|salva\s+come\s+nota|memo)\s*[:,\-]?\s*/i, "").replace(/\b(?:oggi|domani|domattina|dopodomani|prossima settimana|settimana prossima|prossim[oa]|luned[iì]|marted[iì]|mercoled[iì]|gioved[iì]|venerd[iì]|sabato|domenica|stasera)\b/gi, "").replace(/\b(?:tra|fra|in)\s+(?:\d+|un[oa]?|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)\s+(?:minuti?|ore?|giorni?|settimane?|mesi?)\b/gi, "").replace(/\b20\d{2}-\d{1,2}-\d{1,2}\b/g, "").replace(/\b\d{1,2}[\/]\d{1,2}(?:[\/]\d{2,4})?\b/g, "").replace(/\b\d{1,2}\s+(?:gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)(?:\s+20\d{2})?\b/gi, "").replace(/\b(?:alle?|all['’]?|ogni\s+giorno\s+alle|alle\s+ore)\s+(?:\d{1,2}|una|uno|un|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)(?:[:.]\d{2})?\b/gi, "").replace(/\b(?:di mattina|del mattino|la mattina|di sera|della sera|di pomeriggio|del pomeriggio)\b/gi, "").replace(/\bcon\s+(?:una?\s+)?(?:sveglia|allarme|notifica(?:\s+push)?|push)\b/gi, "").replace(/\s+/g, " ").trim();
  return { title: title || raw, content: raw, date: dateInfo.date, time: timeInfo.time, place, channel, hasDate: dateInfo.hasDate, hasTime: timeInfo.hasTime };
}
function parseRelativeReminderTime(text) {
  const lower = String(text || '').toLocaleLowerCase('it-IT');
  const numbers = { un: 1, uno: 1, una: 1, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6, sette: 7, otto: 8, nove: 9, dieci: 10, undici: 11, dodici: 12 };
  const match = lower.match(/\b(?:tra|fra)\s+(?:(mezz['’]?ora)|(?:(\d+|un['’]?ora|un[oa]?|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)\s*(minuti?|ore?)))/);
  if (!match) return null;
  const amount = match[1] ? 30 : match[2].includes('ora') ? 60 : Number(match[2]) || numbers[match[2]];
  const minutes = match[1] || /ore?$/.test(match[3]) || match[2].includes('ora') ? amount * (match[1] ? 1 : 60) : amount;
  const date = new Date(); date.setMinutes(date.getMinutes() + minutes);
  return { date: isoDate(date), time: String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0') };
}
function stripKnownPlace(title) {
  return String(title || "").replace(/\s+(?:(?:in|a|presso|da|al|alla)\s+|all[’']?)(?:officina(?:\s+bianchi)?|palestra|casa|lavoro|farmacia(?:\s+centrale)?)\b.*$/i, "").trim();
}
function animateDestination(name) {
  requestAnimationFrame(() => {
    const el = document.querySelector('[data-destination="' + name + '"]');
    if (el) {
      el.classList.add("destination-pulse");
      el.scrollIntoView({ behavior: preferredScrollBehavior(), block: "center" });
      setTimeout(() => el.classList.remove("destination-pulse"), 1300);
    }
  });
}
function taskDropReceipt(task) {
  return '<button type="button" class="task-drop-receipt" data-action="show-added-task" data-id="' + task.id + '"><span class="task-drop-check">' + icon("check") + '</span><span class="task-drop-copy"><strong>' + esc(task.title) + '</strong><small>Aggiunto in Promemoria \xB7 tocca per vedere</small></span><span class="task-drop-arrow">' + icon("arrow-right") + "</span></button>";
}
let pendingCalendarEventDraft = null;
function calendarEventTitle(raw) {
  let title = parseVoiceReminder(raw).title
    .replace(/^\s*(?:per favore\s+)?(?:puoi\s+)?(?:aggiungi|aggiungere|crea|creare|inserisci|inserire|registra|registrare|metti|mettere|segna|segnare|appunta|appuntare|prenota|prenotare|programma|programmare)\s+/iu, '')
    .replace(/\b(?:in calendario|in agenda)\b/giu, '')
    .replace(/^(?:(?:al|allo|alla|in|a|nel|nella)\s+)?(?:calendario|agenda)\s+/iu, '')
    .trim();
  const eventPrefix = title.match(/^(?:(?:un[ao]?|l['’])\s*)?(?:appuntamento|evento|riunione|incontro|visita)\s+(?=(?:di|per|da|dal|dallo|dalla|dai|dagli|dalle|con|a|ad|al|allo|alla|all['’])\b)/iu);
  if (eventPrefix) title = title.slice(eventPrefix[0].length).trim();
  title = title.replace(/^(?:il|lo|la|l['’]|i|gli|le|di|per|da|dal|dallo|dalla|dai|dagli|dalle|con|a|ad|al|allo|alla|all['’])\s+/iu, '').trim();
  if (!title) {
    const kind = String(raw).match(/\b(appuntament[oi]|event[oi]|riunion[ei]|incontr[oi]|visit[ae])\b/iu)?.[0] || 'Appuntamento';
    title = kind.charAt(0).toLocaleUpperCase('it-IT') + kind.slice(1);
  }
  return title.charAt(0).toLocaleUpperCase('it-IT') + title.slice(1);
}
function noteLinkedByCommand(raw, context = {}) {
  const contextual = context.sourceDocumentId ? documentById(context.sourceDocumentId) : null;
  if (contextual?.type === 'Nota') return contextual;
  if (!/\b(?:collega(?:to|ta|re)?|nota collegata|usa la nota|dalla nota)\b/iu.test(raw)) return null;
  const normalized = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('it-IT').trim();
  const command = normalized(raw);
  return state.documents.filter(doc => doc.type === 'Nota').find(doc => {
    const title = normalized(doc.title);
    return title.length >= 3 && command.includes(title);
  }) || null;
}
function completeCalendarEventDraft(draft, userText, userAlreadyAdded) {
  const parsed = parseVoiceReminder(userText);
  const explicitAllDay = /\b(?:tutto il giorno|intera giornata|giornata intera)\b/iu.test(userText);
  if (parsed.hasDate) draft.date = parsed.date;
  if (parsed.hasTime) draft.time = parsed.time;
  if (explicitAllDay) { draft.allDay = true; draft.time = ''; }
  if (parsed.place && !draft.place) draft.place = parsed.place;
  const missing = [];
  if (!draft.date) missing.push('il giorno');
  if (!draft.time && !draft.allDay) missing.push('l’ora (oppure “tutto il giorno”)');
  if (missing.length) {
    pendingCalendarEventDraft = draft;
    const ask = missing.length === 2 ? 'Per quando lo metto in calendario? Indicami giorno e ora, oppure scrivi “tutto il giorno”.' : 'Mi manca ' + missing[0] + '. Scrivilo qui, oppure rispondi “annulla”.';
    if (!userAlreadyAdded) state.messages.push({ role: 'user', time: 'Adesso', html: '<p>' + esc(userText) + '</p>' });
    appendAssistantReply('<p>Segno <strong>' + esc(draft.title) + '</strong> in Calendario. ' + esc(ask) + '</p>', 'In attesa di giorno e ora');
    return;
  }
  pendingCalendarEventDraft = null;
  const day = draft.date;
  const item = { title: draft.title, time: draft.allDay ? 'Tutto il giorno' : draft.time, allDay: !!draft.allDay, place: draft.place || '', notes: draft.notes || '', color: 'blue', origin: 'manual' };
  if (draft.sourceDocumentId) item.sourceDocumentId = draft.sourceDocumentId;
  (events[day] ||= []).push(item);
  state.selectedDate = day;
  state.calendarMonth = isoDate(new Date(dateObj(day).getFullYear(), dateObj(day).getMonth(), 1, 12));
  state.screen = 'home';
  persistState();
  if (!userAlreadyAdded) state.messages.push({ role: 'user', time: 'Adesso', html: '<p>' + esc(userText) + '</p>' });
  appendAssistantReply('<p>Ho aggiunto <strong>' + esc(item.title) + '</strong> al Calendario per <strong>' + esc(cap(fmt(day, { day: 'numeric', month: 'long' }))) + '</strong>' + (item.allDay ? ', tutto il giorno' : ' alle ' + esc(item.time)) + (item.place ? ' · ' + esc(item.place) : '') + '.</p>' + (draft.sourceDocumentId ? '<p>Ho collegato anche la nota: <strong>' + esc(documentById(draft.sourceDocumentId)?.title || '') + '</strong>.</p>' : '') + '<button type="button" class="chat-inline-link" data-action="go-date" data-date="' + esc(day) + '">Apri il Calendario ' + icon('arrow-right') + '</button>', 'Salvato in Calendario · ' + item.title);
}
function openReminderDetails(id, mode = "date") {
  const t = state.tasks.find((x) => String(x.id) === String(id));
  if (!t) return;
  const fields = mode === "place" ? '<div class="form-field"><label>Luogo</label><input name="place" value="' + esc(t.place || "") + '" placeholder="Casa, farmacia\u2026"></div>' : '<div class="form-row"><div class="form-field"><label>Data</label><input name="date" type="date" value="' + t.due + '"></div><div class="form-field"><label>Ora</label><input name="time" type="time" value="' + (/^\d{1,2}:\d{2}$/.test(t.time) ? t.time : "") + '"></div></div>';
  showModal('<form data-form="reminder-details" data-id="' + t.id + '" data-mode="' + mode + '"><h2 id="modal-title">' + (mode === "place" ? "Aggiungi un luogo" : "Scegli data e ora") + '</h2><p class="modal-intro">' + (mode === "place" ? "Dove vuoi ricordartelo?" : "Quando vuoi ricevere il promemoria?") + "</p>" + fields + '<div class="modal-actions"><button type="button" class="btn" data-action="close-modal">Annulla</button><button class="btn btn-primary" type="submit">Salva</button></div></form>');
}
function processHomeCommand(text, source = "text", userAlreadyAdded = false, context = {}) {
  const raw = String(text || "").trim();
  if (!raw) return;
  if(/^(?:una? )?(?:notifica(?: push)?|sveglia|solo attivit[àa]|nessun avviso)$/i.test(raw)&&state.tasks.some(t=>t.awaitingNotificationChoice)){handleVoiceFollowup(raw);return;}
  const explicitAction = /^(?:per favore\s+)?(?:puoi\s+)?(?:aggiungi|aggiungere|crea|creare|inserisci|inserire|registra|registrare|metti|mettere|segna|segnare|appunta|appuntare|prenota|prenotare|programma|programmare|ricordami|ricorda|avvisami|notificami|non dimenticare|annota|scrivi|salva come nota)\b/iu.test(raw);
  const explicitEventAction = /^(?:per favore\s+)?(?:puoi\s+)?(?:aggiungi|aggiungere|crea|creare|inserisci|inserire|registra|registrare|metti|mettere|segna|segnare|appunta|appuntare|prenota|prenotare|programma|programmare)\b/iu.test(raw) && /\b(?:appuntament[oi]|event[oi]|riunion[ei]|incontr[oi]|visit[ae]|calendario|agenda)\b/iu.test(raw);
  if (pendingCalendarEventDraft && !explicitEventAction) {
    if (/^(?:annulla|annullare|lascia|non importa|stop)$/iu.test(raw)) {
      pendingCalendarEventDraft = null;
      if (!userAlreadyAdded) state.messages.push({ role: 'user', time: 'Adesso', html: '<p>' + esc(raw) + '</p>' });
      appendAssistantReply('<p>Va bene, non ho aggiunto l’appuntamento.</p>', 'Nessuna modifica salvata');
      return;
    }
    completeCalendarEventDraft(pendingCalendarEventDraft, raw, userAlreadyAdded);
    return;
  }
  if (explicitEventAction) pendingCalendarEventDraft = null;
  const intentDate = parseSpokenDate(raw).hasDate;
  const intentTime = parseSpokenTime(raw).hasTime || /\b(?:domattina|ogni mattina|ogni giorno alle|(?:tra|fra)\s+\d+\s+minuti|(?:tra|fra)\s+un['’]?ora|(?:tra|fra)\s+mezz['’]?ora|alle ore)\b/i.test(raw);
  const intent = interpretCommand(raw, { hasDate: intentDate, hasTime: intentTime });
  const reminderIntent = intent.kind === 'reminder';
  const contextTaskIntent = intent.kind === 'task' && !/[?]/.test(raw);
  const noteIntent = intent.kind === 'note' && /\b(?:nota|annota|appunta|appunto|memo|idea|ricorda che|tieni a mente|riflessione|spunto)\b/i.test(raw);
  const isQuestion = !intent.location && !explicitAction && (/[?]/.test(raw) || /^(?:quando|dove|come|quanto|quanti|quale|quali|chi|cosa|cerca|trova|dimmi|mostra|mostrami|fammi vedere|a che ora)\b/i.test(raw));
  const hasDate = intentDate;
  const hasTime = intentTime;
  const explicitChannel = !!context.channel || intent.alert === 'alarm' || /\b(notifica|push)\b/i.test(raw);
  if (isQuestion) {
    addMessage(raw, userAlreadyAdded);
    return;
  }
  if (intent.kind === 'event') {
    const parsedEvent = parseVoiceReminder(raw);
    const linkedNote = noteLinkedByCommand(raw, context);
    let title = calendarEventTitle(raw);
    if (linkedNote) title = title.replace(/\s+(?:collega(?:to|ta|re)?|nota collegata|usa la nota|dalla nota)\s+.*$/iu, '').trim() || linkedNote.title;
    completeCalendarEventDraft({ title, date: parsedEvent.hasDate ? parsedEvent.date : '', time: parsedEvent.hasTime ? parsedEvent.time : '', allDay: /\b(?:tutto il giorno|intera giornata|giornata intera)\b/iu.test(raw), place: parsedEvent.place || '', notes: '', sourceDocumentId: linkedNote?.id }, raw, userAlreadyAdded);
    return;
  }
  if (intent.kind === 'archive') {
    const parsedArchive = parseVoiceReminder(raw);
    const archiveTitle = parsedArchive.title.replace(/^(?:archivia|salva|conserva|allega)\s*/i, '').trim() || raw;
    const archiveAlert = intent.alert === 'notification';
    saveNoteRecord({ title: archiveTitle, content: raw, notify: archiveAlert, needsChannel: archiveAlert && !explicitChannel, date: parsedArchive.date || DEMO_TODAY, hasDue: parsedArchive.hasDate, time: hasTime ? parsedArchive.time : 'Senza orario', place: parsedArchive.place || '', channel: parsedArchive.channel, lead: 0 }, source.startsWith('voice') ? 'Contenuto archiviato dalla voce' : 'Contenuto archiviato', true);
    return;
  }
  if (noteIntent && !reminderIntent) {
    const parsed2 = parseVoiceReminder(raw);
    let title2 = parsed2.title.replace(/^(?:per favore\s+)?(?:nota(?:\s+che)?|annota|appunta|prendi\s+nota(?:\s+di)?|salva\s+come\s+nota|memo)\s*/i, "").replace(/^di\s+/i, "").trim() || raw;
    if (parsed2.place) {
      const lowerTitle = title2.toLocaleLowerCase("it-IT");
      for (const lead of [" in ", " a ", " presso ", " da "]) {
        const suffix = lead + parsed2.place.toLocaleLowerCase("it-IT");
        const i = lowerTitle.lastIndexOf(suffix);
        if (i >= 0 && i + suffix.length === lowerTitle.length) {
          title2 = title2.slice(0, i).trim();
          break;
        }
      }
    }
    title2 = stripKnownPlace(title2) || raw;
    const notify = hasDate || hasTime || explicitChannel || !!parsed2.place;
    saveNoteRecord({ title: title2, content: raw, notify, needsChannel: notify && !explicitChannel, date: parsed2.date || DEMO_TODAY, hasDue: parsed2.hasDate, time: hasTime ? parsed2.time : "Senza orario", place: parsed2.place || "", channel: parsed2.channel, lead: 0 }, source.startsWith("voice") ? "Nota vocale" : "Nota rapida", true);
    return;
  }
  if (reminderIntent || contextTaskIntent) {
    const parsed2 = parseVoiceReminder(raw);
    const locationCue = intent.location ? window.PersonalAIIntent?.extractLocationCue?.(raw) : null;
    const actionText = locationCue ? raw.replace(locationCue.phrase, " ").replace(/\s+/g, " ").replace(/^\s*(?:e\s+)?(?:poi\s+)?/i, "").trim() : raw;
    const actionParsed = actionText && actionText !== raw ? parseVoiceReminder(actionText) : parsed2;
    let title2 = actionParsed.title.replace(/^(?:(?:devo|devi|bisogna)\s+|di\s+)/i, "").trim();
    if (parsed2.place) {
      const lowerTitle = title2.toLocaleLowerCase("it-IT");
      for (const lead of [" in ", " a ", " presso ", " da "]) {
        const suffix = lead + parsed2.place.toLocaleLowerCase("it-IT");
        const i = lowerTitle.lastIndexOf(suffix);
        if (i >= 0 && i + suffix.length === lowerTitle.length) {
          title2 = title2.slice(0, i).trim();
          break;
        }
      }
    }
    title2 = stripKnownPlace(title2) || raw;
    const locationQuery = intent.location ? (intent.locationQuery || parsed2.place || '') : '';
    if (intent.location) title2 = title2.replace(/^(?:ricordami(?:\s+di)?|avvisami(?:\s+di)?|notificami|segnami(?:\s+di)?|non\s+dimenticare(?:\s+di)?|promemoria(?:\s+di)?)\s*/i, '').trim();
    if (intent.location && (!title2 || !actionText || /^(?:nota|appunto|memo|annota|avvisami|ricordami|con una? (?:sveglia|notifica))$/i.test(title2))) title2 = 'Promemoria vicino a ' + (locationQuery || 'un luogo da scegliere');
    const due = parsed2.date || DEMO_TODAY;
    const scheduled = hasDate || hasTime || explicitChannel;
    const hasLocation = !!parsed2.place;
    const category = /spazzatura|casa|posta|pacco/i.test(raw) ? "Casa" : /farmacia|medic|ricett|dottor/i.test(raw) ? "Salute" : /lavoro|ufficio/i.test(raw) ? "Lavoro" : "Personale";
    const linkedNote = noteLinkedByCommand(raw, context);
    const task = { id: Date.now(), title: title2, description: linkedNote?.excerpt || linkedNote?.notes || raw, due, time: hasTime ? parsed2.time : "Senza orario", place: intent.location ? "" : (parsed2.place || ""), placeQuery: locationQuery, locationTrigger: !!intent.location, locationMode: intent.locationMode || 'enter', category, priority: scheduled ? "Programmata" : "Da fare", recurring: /ogni giorno|tutti i giorni/i.test(raw), done: false, notificationType: scheduled && explicitChannel ? parsed2.channel : void 0, notificationActive: scheduled && explicitChannel, awaitingNotificationChoice: !explicitChannel };
    if (explicitChannel) task.notificationType = context.channel || (intent.alert === 'alarm' ? 'alarm' : parsed2.channel);
    if (linkedNote) task.sourceDocumentId = linkedNote.id;
    const savedPlace = intent.location ? savedPlaceNamed(locationQuery) : null;
    if (savedPlace) linkTaskToPlace(task, savedPlace);
    lastVoiceTaskId = task.id;
    state.tasks.unshift(task);
    state.taskDropAnimationId = task.id;
    state.taskHighlightId = task.id;
    state.taskHighlightPending = true;
    if (!userAlreadyAdded) {
      state.messages.push({ role: "user", time: "Adesso", html: "<p>" + esc(raw) + "</p>" });
      state.pendingAnimationIndex = state.messages.length - 1;
    }
    const locationCopy = !intent.location ? "" : savedPlace
      ? (task.locationMode === 'exit' ? " Ti avviserò quando esci dal raggio di <strong>" : " Ti avviserò quando entri nel raggio di <strong>") + esc(savedPlace.name) + "</strong> (" + defaultLocationRadius() + " m)."
      : " Scegli il punto e il raggio: ti avviserò quando " + (task.locationMode === 'exit' ? "esci da" : "passi da") + " <strong>" + esc(locationQuery || "questo luogo") + "</strong>.";
    const reply = "<p>Ho aggiunto <strong>" + esc(title2) + "</strong> a <strong>Promemoria</strong>." + (hasDate ? " Per " + cap(fmt(due, { day: "numeric", month: "long" })) + "." : "") + (hasTime ? " Alle " + esc(parsed2.time) + "." : "") + locationCopy + "</p>" + taskDropReceipt(task) + (!explicitChannel ? '<p>Come vuoi ricevere il promemoria?</p><div class="chat-actions"><button data-action="notify-choice" data-id="' + task.id + '" data-channel="push">Notifica</button><button data-action="notify-choice" data-id="' + task.id + '" data-channel="alarm">Sveglia</button><button data-action="notify-choice" data-id="' + task.id + '" data-channel="none">Solo promemoria</button></div>' : task.notificationActive ? '<p>Per inviare l\u2019avviso al dispositivo, autorizza il browser.</p><div class="chat-actions"><button data-action="notify-choice" data-id="' + task.id + '" data-channel="' + task.notificationType + '">Attiva avviso del dispositivo</button></div>' : "") + '<div class="chat-setting-actions"><button class="chat-setting-button" data-action="reminder-details" data-mode="date" data-id="' + task.id + '">' + icon("calendar") + '<span>Imposta ora</span></button>' + (intent.location ? '<button class="chat-setting-button" data-action="location-configure" data-id="' + task.id + '">' + icon("map-pin") + '<span>Scegli punto e raggio</span></button>' : '<button class="chat-setting-button" data-action="reminder-details" data-mode="place" data-id="' + task.id + '">' + icon("map-pin") + "<span>Imposta luogo</span></button>") + '</div>';
    state.screen = "home";
    state.taskFilter = "da-fare";
    appendAssistantReply(reply, "Salvato in Promemoria \xB7 " + title2);
    if (savedPlace && task.notificationActive) void startLocationMonitoring(task);
    if (intent.location && locationQuery && !savedPlace) setTimeout(() => { if (state.tasks.some(item => String(item.id) === String(task.id) && !item.done)) openLocationSearch(task.id, locationQuery); }, 350);
    return;
  }
  const parsed = parseVoiceReminder(raw);
  const title = stripKnownPlace(parsed.title) || raw;
  saveNoteRecord({ title, content: raw, notify: false }, source.startsWith("voice") ? "Nota vocale" : "Nota da chat", true);
}
let homeRecognition = null;
let homeVoiceText = "";
let homeVoiceLocked = false;
let homeVoiceStopping = false;
let homeVoiceFinalized = false;
let voiceGesture = null;
let suppressVoiceClick = false;
let voiceConversationActive = false;
let voiceFollowupMode = false;
let voiceFollowupTimer = null;
let voiceFollowupCount = 0;
let lastVoiceTaskId = null;
function setVoiceStatus(message) {
  const label = document.querySelector(".chat-save-status span:last-child");
  if (label) label.textContent = message;
  state.chatStatus = message;
}
function stopVoiceDialogue() {
  voiceConversationActive = false;
  voiceFollowupMode = false;
  if (voiceFollowupTimer) {
    clearTimeout(voiceFollowupTimer);
    voiceFollowupTimer = null;
  }
  const recognition = homeRecognition;
  homeRecognition = null;
  if (recognition) {
    recognition.onend = null;
    recognition.onerror = null;
    recognition.onresult = null;
    try {
      recognition.abort?.();
    } catch {
      try {
        recognition.stop();
      } catch {
      }
    }
  }
  try {
    window.speechSynthesis?.cancel();
  } catch {
  }
  setVoiceButton("idle");
}
function speechTextFromHtml(html) {
  let text = "";
  try {
    const element = document.createElement("div");
    element.innerHTML = String(html || "");
    element.querySelectorAll('button,a,svg,script,style,[aria-hidden="true"]').forEach((node) => node.remove());
    element.querySelectorAll("br").forEach((node) => node.replaceWith(" "));
    element.querySelectorAll("p,li,h1,h2,h3").forEach((node) => node.append(" "));
    text = String(element.innerText || element.textContent || "");
  } catch {
    text = String(html || "").replace(/<button\b[^>]*>[\s\S]*?<\/button>/gi, " ").replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, " ").replace(/<br\s*\/?\s*>/gi, " ").replace(/<\/(?:p|li|h[1-6]|div)>/gi, ". ").replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, " e ").replace(/&lt;/gi, " ").replace(/&gt;/gi, " ").replace(/&quot;|&#39;|&apos;/gi, " ");
  }
  text = text.replace(/\b(?:alle\s+)?(\d{1,2}):(\d{2})\b/gi, (_, hour, minute) => {
    const h = Number(hour), m = Number(minute);
    return m === 0 ? "alle " + h : "alle " + h + " e " + m;
  }).replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g, (_, year, month, day) => {
    const date = new Date(Number(year), Number(month) - 1, Number(day), 12);
    return new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric" }).format(date);
  }).replace(/€/g, " euro ").replace(/[·•|;]/g, ", ").replace(/[:_=/\\]+/g, " ").replace(/[—–-]+/g, ", ").replace(/[“”„"'()\[\]{}<>]/g, " ").replace(/\s*,\s*/g, ", ").replace(/,{2,}/g, ",").replace(/\s+([.!?])/g, "$1").replace(/([.!?]){2,}/g, "$1").replace(/\s+/g, " ").trim();
  return text;
}
function bestItalianSpeechVoice(synthesizer) {
  let voices = [];
  try {
    voices = synthesizer.getVoices?.() || [];
  } catch {
  }
  const italian = voices.filter((voice) => /^it(?:[-_]|$)/i.test(voice.lang || ""));
  if (!italian.length) return null;
  const score = (voice) => {
    const name = String(voice.name || "").toLocaleLowerCase("it-IT");
    return (/natural|neural|enhanced|premium/.test(name) ? 20 : 0) + (/siri|google|microsoft/.test(name) ? 5 : 0) + (/alice|lucia|elsa|federica/.test(name) ? 2 : 0) + (voice.localService ? -1 : 0) + (voice.default ? 1 : 0);
  };
  return italian.sort((left, right) => score(right) - score(left))[0] || null;
}
function speakAssistantReply(html) {
  if (!voiceConversationActive) return;
  const synthesizer = window.speechSynthesis;
  const Utterance = window.SpeechSynthesisUtterance || globalThis.SpeechSynthesisUtterance;
  if (!synthesizer || typeof synthesizer.speak !== "function" || typeof Utterance !== "function") {
    voiceConversationActive = false;
    setVoiceStatus("Risposta pronta. Tocca il microfono per continuare.");
    return;
  }
  const text = speechTextFromHtml(html);
  if (!text) {
    finishVoiceReadback();
    return;
  }
  try {
    synthesizer.cancel();
    const utterance = new Utterance(text);
    utterance.lang = "it-IT";
    utterance.rate = 0.98;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.voice = bestItalianSpeechVoice(synthesizer) || null;
    utterance.onend = finishVoiceReadback;
    utterance.onerror = finishVoiceReadback;
    setVoiceButton("speaking");
    setVoiceStatus("Sto leggendo la risposta\u2026");
    synthesizer.speak(utterance);
  } catch {
    voiceConversationActive = false;
    setVoiceButton("idle");
    setVoiceStatus("Risposta pronta. Tocca il microfono per continuare.");
  }
}
function finishVoiceReadback() {
  if (!voiceConversationActive) return;
  if (voiceFollowupCount < 1) startVoiceFollowup();
  else {
    voiceConversationActive = false;
    setVoiceButton("idle");
    setVoiceStatus("Risposta letta. Tocca il microfono per continuare.");
  }
}
function startVoiceFollowup() {
  if (!voiceConversationActive || homeRecognition || voiceFollowupMode) return;
  if (voiceFollowupCount >= 1) {
    voiceConversationActive = false;
    setVoiceButton("idle");
    setVoiceStatus("Risposta letta. Tocca il microfono per continuare.");
    return;
  }
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Speech) {
    voiceConversationActive = false;
    setVoiceButton("idle");
    setVoiceStatus("Puoi continuare toccando il microfono.");
    return;
  }
  const recognition = new Speech();
  homeRecognition = recognition;
  homeVoiceText = "";
  homeVoiceLocked = false;
  homeVoiceStopping = false;
  homeVoiceFinalized = false;
  voiceFollowupMode = true;
  voiceFollowupCount++;
  recognition.lang = "it-IT";
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  setVoiceButton("listening");
  setVoiceStatus("Ti ascolto per una replica\u2026");
  recognition.onresult = (event) => {
    homeVoiceText = Array.from(event.results).map((result) => result[0]?.transcript || "").join(" ").trim();
    if (homeVoiceText && voiceFollowupTimer) {
      clearTimeout(voiceFollowupTimer);
      voiceFollowupTimer = null;
    }
  };
  recognition.onerror = (event) => {
    if (event.error === "not-allowed") toast("Consenti il microfono per rispondere a voce.");
  };
  recognition.onend = () => finishHomeVoice();
  voiceFollowupTimer = setTimeout(() => {
    if (homeRecognition === recognition) {
      homeVoiceStopping = true;
      try {
        recognition.stop();
      } catch {
        finishHomeVoice();
      }
    }
  }, 1e4);
  try {
    recognition.start();
  } catch {
    homeRecognition = null;
    voiceFollowupMode = false;
    voiceConversationActive = false;
    voiceFollowupCount = 0;
    if (voiceFollowupTimer) {
      clearTimeout(voiceFollowupTimer);
      voiceFollowupTimer = null;
    }
    setVoiceButton("idle");
    setVoiceStatus("Puoi continuare toccando il microfono.");
  }
}
function handleVoiceFollowup(text) {
  const raw = String(text || "").trim();
  const lower = raw.toLocaleLowerCase("it-IT").replace(/[.!?]+$/g, "").trim();
  const pending = state.tasks.find((task) => !task.done && task.awaitingNotificationChoice);
  const previousTask = state.tasks.find((task) => String(task.id) === String(lastVoiceTaskId) && !task.done);
  const spokenChannel = /\b(?:sveglia|allarme)\b/i.test(raw) ? "alarm" : /\b(?:notifica|push)\b/i.test(raw) ? "push" : null;
  const channel = pending && (spokenChannel || /^(?:no|nessun avviso|solo attivit[aà])$/i.test(lower) ? spokenChannel || "none" : null);
  if (pending && channel) {
    pending.awaitingNotificationChoice = false;
    pending.notificationType = channel === "none" ? void 0 : channel;
    pending.notificationActive = channel !== "none";
    persistState();
    appendAssistantReply("<p>" + (channel === "none" ? "Va bene, rester\xE0 solo in Attivit\xE0." : "Ho scelto " + (channel === "alarm" ? "la sveglia" : "la notifica") + " per questo promemoria.") + "</p>" + (pending.locationTrigger ? "<p>L’avviso è legato al luogo scelto.</p>" : !pending.time || pending.time === "Senza orario" ? "<p>Per attivare l\u2019avviso, dimmi anche giorno e ora.</p>" : "<p>Puoi ancora correggere il giorno, l\u2019ora o il luogo.</p>"), "Preferenza avviso salvata");
    if (channel !== "none") {
      if (!pending.locationTrigger) void scheduleTaskAlert(pending);
      else if (hasPlaceCoordinates(pending)) void startLocationMonitoring(pending);
      else openLocationSearch(pending.id, pending.placeQuery || pending.place || "");
    }
    return true;
  }
  if (!pending && previousTask && spokenChannel) {
    previousTask.notificationType = spokenChannel;
    previousTask.notificationActive = true;
    previousTask.awaitingNotificationChoice = false;
    persistState();
    appendAssistantReply("<p>Ho cambiato il promemoria in " + (spokenChannel === "alarm" ? "sveglia" : "notifica") + ".</p>", "Preferenza avviso aggiornata");
    if (!previousTask.locationTrigger) void scheduleTaskAlert(previousTask);
    else if (hasPlaceCoordinates(previousTask)) void startLocationMonitoring(previousTask);
    else openLocationSearch(previousTask.id, previousTask.placeQuery || previousTask.place || "");
    return true;
  }
  const correctionPrefix = /^(?:no[, ]*|in realt[aà][, ]*|correggi(?:\s+|[, ]*)|modifica(?:\s+|[, ]*)|volevo dire[, ]*)/i;
  const corrected = raw.replace(correctionPrefix, "").trim();
  const parsed = parseVoiceReminder(corrected);
  const hasCorrectionValue = parsed.hasDate || parsed.hasTime || !!parsed.place;
  const correction = correctionPrefix.test(raw) || pending && hasCorrectionValue;
  if (correction && previousTask) {
    let changed = false;
    if (parsed.hasDate) {
      previousTask.due = parsed.date;
      changed = true;
    }
    if (parsed.hasTime) {
      previousTask.time = parsed.time;
      changed = true;
    }
    if (parsed.place) {
      previousTask.place = parsed.place;
      changed = true;
    }
    if (changed) {
      persistState();
      if (previousTask.awaitingNotificationChoice) settlePendingVoiceNotification(previousTask);
      else if (previousTask.notificationActive && previousTask.notificationType) void scheduleTaskAlert(previousTask, { askPermission: false });
      appendAssistantReply("<p>Ho aggiornato il promemoria." + (parsed.hasDate ? " Giorno: " + cap(fmt(previousTask.due, { day: "numeric", month: "long" })) + "." : "") + (parsed.hasTime ? " Ora: " + esc(previousTask.time) + "." : "") + (parsed.place ? " Luogo: " + esc(previousTask.place) + "." : "") + "</p>" + (previousTask.awaitingNotificationChoice ? "<p>Preferisci una notifica, una sveglia o solo l\u2019attivit\xE0?</p>" : ""), "Promemoria aggiornato");
    } else appendAssistantReply("<p>Dimmi il nuovo giorno, l\u2019ora o il luogo e aggiorno il promemoria.</p>", "In attesa di una correzione");
    return true;
  }
  if (correction) {
    appendAssistantReply("<p>Non ho cambiato nulla. Dimmi quale dato vuoi correggere oppure ripeti la richiesta.</p>", "In attesa di una correzione");
    return true;
  }
  if (pending) {
    const chosen = settlePendingVoiceNotification(pending);
    appendAssistantReply("<p>Ho impostato " + (chosen === "alarm" ? "la sveglia" : "la notifica push") + " secondo la tua preferenza predefinita.</p>", "Preferenza avviso salvata");
    return true;
  }
  if (/^(?:s[iì]|si|ok|okay|va bene|confermo|confermato)$/i.test(lower)) {
    appendAssistantReply("<p>Va bene. Puoi chiedermi una modifica o dirmi un\u2019altra cosa da ricordare.</p>", "Conferma ricevuta");
    return true;
  }
  if (/^(?:no|annulla|lascia stare)$/i.test(lower)) {
    appendAssistantReply("<p>Va bene, non ho cambiato nulla. Dimmi cosa vuoi correggere.</p>", "Nessuna modifica");
    return true;
  }
  return false;
}
function settlePendingVoiceNotification(task, channel = state.settings.notificationChannel || "push") {
  const selected = channel === "alarm" ? "alarm" : "push";
  task.notificationType = selected;
  task.notificationActive = true;
  task.awaitingNotificationChoice = false;
  persistState();
  void scheduleTaskAlert(task);
  return selected;
}
function sendChatMessage(text, source = "text", context) {
  const raw = String(text || "").trim();
  if (!raw) return;
  const composer = document.querySelector('#ask-form textarea');
  if (source === 'text' && composer?.value.trim() === raw) { composer.value = ''; composer.style.height = 'auto'; }
  if (source === "voice") {
    voiceConversationActive = true;
    voiceFollowupCount = 0;
  } else if (source === "voice-followup") voiceConversationActive = true;
  else if (voiceConversationActive || homeRecognition) stopVoiceDialogue();
  state.messages.push({ role: "user", time: "Adesso", html: "<p>" + esc(raw) + "</p>" });
  state.pendingAnimationIndex = state.messages.length - 1;
  state.screen = "home";
  state.typing = true;
  state.chatStatus = "Messaggio inviato \xB7 Personal AI sta preparando la risposta";
  pendingChatReplies++;
  persistState();
  render("bottom");
  const sentAt = Date.now();
  chatReplyQueue = chatReplyQueue.then(() => new Promise((resolve) => setTimeout(resolve, Math.max(0, 1500 - (Date.now() - sentAt))))).then(() => source === "voice-followup" && handleVoiceFollowup(raw) ? void 0 : processHomeCommand(raw, source, true, context)).catch(() => appendAssistantReply("<p>Non sono riuscito a completare questa richiesta. Puoi riprovare.</p>", "Nessuna modifica salvata")).finally(() => {
    pendingChatReplies = Math.max(0, pendingChatReplies - 1);
    state.typing = pendingChatReplies > 0;
    persistState();
    if (!state.typing) document.querySelector('.typing-bubble')?.remove();
  });
}
function appendAssistantReply(html, status = "Risposta pronta") {
  state.messages.push({ role: "ai", time: "Adesso", html });
  state.pendingAnimationIndex = state.messages.length - 1;
  state.chatStatus = status;
  state.typing = pendingChatReplies > 1;
  persistState();
  render("bottom");
  if (voiceConversationActive) requestAnimationFrame(() => speakAssistantReply(html));
}
function setVoiceButton(mode) {
  const button = document.querySelector(".chat-mic-button");
  if (!button) return;
  button.classList.toggle("is-speaking", mode === "speaking");
  button.classList.toggle("is-listening", mode === "listening" || mode === "locked");
  button.classList.toggle("is-locked", mode === "locked");
  button.setAttribute("aria-label", mode === "speaking" ? "Personal AI sta parlando" : mode === "locked" ? "Registrazione bloccata \xB7 tocca per inviare" : mode === "listening" ? "Sto ascoltando" : "Parla con Personal AI");
  const status = document.querySelector(".chat-save-status span:last-child");
  if (status && mode !== "idle") status.textContent = mode === "speaking" ? "Personal AI sta parlando\u2026" : mode === "locked" ? "Registrazione bloccata \xB7 tocca per inviare" : "Ti ascolto\u2026";
}
function finishHomeVoice() {
  if (homeVoiceFinalized) return;
  homeVoiceFinalized = true;
  const text = homeVoiceText.trim();
  const wasFollowup = voiceFollowupMode || voiceConversationActive;
  homeRecognition = null;
  homeVoiceLocked = false;
  homeVoiceStopping = false;
  voiceFollowupMode = false;
  if (voiceFollowupTimer) {
    clearTimeout(voiceFollowupTimer);
    voiceFollowupTimer = null;
  }
  setVoiceButton("idle");
  if (text) sendChatMessage(text, wasFollowup ? "voice-followup" : "voice");
  else if (wasFollowup) {
    voiceConversationActive = false;
    setVoiceStatus("Non ho ricevuto altre parole. Puoi parlare quando vuoi.");
  } else toast("Non ho ricevuto parole. Riprova o scrivi nel campo.");
}
function startHomeVoice(continuous = true) {
  if (homeRecognition) {
    stopHomeVoice();
    return;
  }
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Speech) {
    toast("Dettatura non disponibile. Scrivi nel campo qui sotto.");
    document.querySelector("#ask-form textarea")?.focus();
    return;
  }
  const recognition = new Speech();
  homeRecognition = recognition;
  homeVoiceText = "";
  homeVoiceLocked = false;
  homeVoiceStopping = false;
  homeVoiceFinalized = false;
  voiceFollowupMode = false;
  recognition.lang = "it-IT";
  recognition.continuous = continuous;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  setVoiceButton("listening");
  recognition.onresult = (event) => {
    homeVoiceText = Array.from(event.results).map((result) => result[0]?.transcript || "").join(" ").trim();
  };
  recognition.onerror = (event) => {
    homeVoiceStopping = true;
    homeVoiceLocked = false;
    if (event.error === "not-allowed") toast("Consenti il microfono al browser oppure scrivi la frase.");
  };
  recognition.onend = () => {
    if (homeVoiceLocked && !homeVoiceStopping) {
      try {
        recognition.start();
        return;
      } catch {
      }
    }
    finishHomeVoice();
  };
  try {
    recognition.start();
  } catch {
    homeRecognition = null;
    setVoiceButton("idle");
    toast("Microfono occupato. Puoi scrivere la frase.");
  }
}
function stopHomeVoice() {
  if (!homeRecognition) {
    finishHomeVoice();
    return;
  }
  homeVoiceStopping = true;
  try {
    homeRecognition.stop();
  } catch {
    finishHomeVoice();
  }
}
function beginVoiceGesture(event) {
  const button = event.target.closest(".chat-mic-button");
  if (!button) return;
  event.preventDefault();
  suppressVoiceClick = true;
  if (homeRecognition) {
    stopHomeVoice();
    return;
  }
  voiceGesture = { pointerId: event.pointerId, startY: event.clientY, locked: false };
  button.setPointerCapture?.(event.pointerId);
  startHomeVoice(true);
}
function moveVoiceGesture(event) {
  if (!voiceGesture || event.pointerId !== voiceGesture.pointerId || voiceGesture.locked) return;
  if (voiceGesture.startY - event.clientY > 55) {
    voiceGesture.locked = true;
    homeVoiceLocked = true;
    setVoiceButton("locked");
  }
}
function endVoiceGesture(event) {
  if (!voiceGesture || event.pointerId !== voiceGesture.pointerId) return;
  const locked = voiceGesture.locked;
  voiceGesture = null;
  if (!locked) stopHomeVoice();
}
function cancelReminderAlert(id) {
  const timer = reminderAlertTimers.get(String(id));
  if (timer) clearTimeout(timer);
  reminderAlertTimers.delete(String(id));
}
function alertDateTime(item) {
  if (!item?.due || !/^\d{1,2}:\d{2}$/.test(String(item.time || ""))) return null;
  const [hours, minutes] = item.time.split(":").map(Number);
  if (hours > 23 || minutes > 59) return null;
  const date = dateObj(item.due);
  date.setHours(hours, minutes, 0, 0);
  return date.getTime();
}
async function requestDeviceNotificationPermission() {
  if (!("Notification" in window)) return "unsupported";
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied") return "denied";
  try {
    return await Notification.requestPermission();
  } catch {
    return "denied";
  }
}
function getNotificationRegistration() {
  if (!window.isSecureContext || !("serviceWorker" in navigator)) return Promise.resolve(null);
  if (!notificationRegistrationPromise) notificationRegistrationPromise = navigator.serviceWorker.register("./service-worker.js").then(() => navigator.serviceWorker.ready).catch(() => null);
  return notificationRegistrationPromise;
}
async function showDeviceNotification(title, body, options = {}) {
  const config = { body, tag: options.tag || "personal-ai-reminder", requireInteraction: !!options.alarm, renotify: true, vibrate: options.alarm ? [300, 120, 300, 120, 500] : [120] };
  try {
    const registration = await getNotificationRegistration();
    if (registration) {
      await registration.showNotification(title, config);
      return true;
    }
    if (!("Notification" in window) || Notification.permission !== "granted") return false;
    new Notification(title, config);
    return true;
  } catch {
    return false;
  }
}
async function playReminderAlarm() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass || document.visibilityState !== "visible") return;
    if (!reminderAlarmAudio) reminderAlarmAudio = new AudioContextClass();
    await reminderAlarmAudio.resume();
    for (let i = 0; i < 3; i++) {
      const oscillator = reminderAlarmAudio.createOscillator();
      const gain = reminderAlarmAudio.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = i === 1 ? 660 : 880;
      gain.gain.setValueAtTime(1e-4, reminderAlarmAudio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, reminderAlarmAudio.currentTime + 0.025);
      gain.gain.exponentialRampToValueAtTime(1e-4, reminderAlarmAudio.currentTime + 0.35);
      oscillator.connect(gain);
      gain.connect(reminderAlarmAudio.destination);
      oscillator.start();
      oscillator.stop(reminderAlarmAudio.currentTime + 0.36);
      await new Promise((resolve) => setTimeout(resolve, 440));
    }
  } catch {
  }
}
function reminderStillActive(item) {
  if (item.insuranceAlert) {
    const doc = documentById(item.sourceDocumentId);
    return !!doc && state.settings.reminders && state.settings.insuranceAlerts && doc.expiryDate >= DEMO_TODAY;
  }
  const task = state.tasks.find((t) => String(t.id) === String(item.id));
  return !!task && !task.done && task.notificationActive !== false && !!task.notificationType && state.settings.reminders;
}
async function scheduleTaskAlert(item, { askPermission = true, quiet = false } = {}) {
  const key = String(item.id);
  cancelReminderAlert(key);
  if (!item.notificationType || item.notificationActive === false || !state.settings.reminders || !item.insuranceAlert && !state.tasks.some((t) => String(t.id) === key && !t.done)) return false;
  const at = alertDateTime(item);
  const updateStatus = (message) => {
    if (quiet) return;
    state.chatStatus = message;
    persistState();
    if (state.screen === "home") render("preserve");
    else toast(message);
  };
  if (at === null) {
    updateStatus("Per attivare l\u2019avviso, imposta una data e un\u2019ora.");
    return false;
  }
  if (at <= Date.now()) {
    updateStatus("L\u2019ora impostata \xE8 gi\xE0 passata. Scegli un orario futuro.");
    return false;
  }
  if (item.notificationType === "alarm") {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        if (!reminderAlarmAudio) reminderAlarmAudio = new AudioContextClass();
        void reminderAlarmAudio.resume();
      }
    } catch {
    }
  }
  let permission = askPermission ? await requestDeviceNotificationPermission() : "Notification" in window ? Notification.permission : "unsupported";
  if (permission !== "granted") {
    updateStatus(permission === "unsupported" ? "Le notifiche di sistema non sono supportate in questo browser." : "Consenti le notifiche di sistema nelle impostazioni del browser.");
    return false;
  }
  if (item.notificationType === "alarm" && reminderAlarmAudio?.state === "suspended") reminderAlarmAudio.resume().catch(() => {
  });
  const scheduleChunk = () => {
    if (!reminderStillActive(item)) return;
    const remaining = at - Date.now();
    if (remaining <= 0) {
      reminderAlertTimers.delete(key);
      void deliverReminderAlert(item);
      return;
    }
    const chunk = Math.min(remaining, 214748e4);
    const timer = setTimeout(scheduleChunk, chunk);
    reminderAlertTimers.set(key, timer);
  };
  scheduleChunk();
  if (!quiet) updateStatus((item.notificationType === "alarm" ? "Avviso sonoro del browser" : "Notifica di sistema") + " pianificata per " + item.time + ". Personal AI deve restare aperta.");
  return true;
}
async function deliverReminderAlert(item) {
  if (!reminderStillActive(item)) return;
  const alarm = item.notificationType === "alarm";
  const title = (alarm ? "Sveglia" : "Promemoria") + " \xB7 " + (item.title || "Personal AI");
  const body = item.place ? "\xC8 il momento \xB7 " + item.place : "\xC8 il momento del tuo promemoria.";
  const shown = await showDeviceNotification(title, body, { alarm, tag: "personal-ai-" + item.id });
  if (alarm) void playReminderAlarm();
  if (!shown && state.screen === "home") {
    state.chatStatus = "Non ho potuto mostrare la notifica. Controlla i permessi del browser.";
    render("preserve");
  } else if (state.screen === "home") {
    state.chatStatus = (alarm ? "Sveglia" : "Notifica") + " inviata dal browser";
    render("preserve");
  }
}
function syncReminderAlerts() {
  for (const id of reminderAlertTimers.keys()) cancelReminderAlert(id);
  if (!state.settings.reminders || !("Notification" in window) || Notification.permission !== "granted") return;
  for (const task of state.tasks.filter((t) => !t.done && t.notificationActive !== false && t.notificationType)) void scheduleTaskAlert(task, { askPermission: false, quiet: true });
  if (state.settings.insuranceAlerts) {
    for (const doc of activeInsuranceVehicles()) {
      const advance = dateObj(doc.expiryDate);
      advance.setDate(advance.getDate() - 7);
      for (const [suffix, due, title] of [["pre", isoDate(advance), "Controlla il rinnovo assicurativo \xB7 " + (doc.vehicle || doc.title)], ["due", doc.expiryDate, "Scadenza assicurativa \xB7 " + (doc.vehicle || doc.title)]]) {
        const item = { id: "insurance-" + doc.id + "-" + suffix, sourceDocumentId: doc.id, insuranceAlert: true, title, due, time: "09:00", notificationType: state.settings.notificationChannel, notificationActive: true };
        if (due >= DEMO_TODAY) void scheduleTaskAlert(item, { askPermission: false, quiet: true });
      }
    }
  }
}
async function testDeviceNotification() {
  const ios = window.PersonalAINative?.isNative;
  const permission = await requestDeviceNotificationPermission();
  if (permission !== "granted") {
    toast(ios ? 'Abilita le notifiche in Impostazioni iPhone → Notifiche → Personal AI.' : permission === "unsupported" ? "Questo browser non supporta le notifiche di sistema." : "Abilita le notifiche nelle impostazioni del browser.");
    return;
  }
  const shown = await showDeviceNotification("Personal AI \xB7 notifica di prova", "Le notifiche di sistema sono autorizzate.", { tag: "personal-ai-test" });
  if (shown) toast(ios ? 'Notifica inviata. Se manca il banner, controlla Banner e Stile banner → Temporaneo nelle impostazioni iPhone.' : 'Notifica di prova inviata al dispositivo.');
  else toast('Il dispositivo non ha potuto mostrare la notifica.');
}
async function testDeviceAlarm() {
  const native = window.PersonalAINative;
  if (native?.isNative && typeof native.testAlarm === 'function') {
    try {
      const result = await native.testAlarm();
      toast(result?.scheduled ? 'Sveglia di prova impostata. Suonerà tra 3 secondi.' : 'Non sono riuscito a impostare la sveglia.');
    } catch (error) {
      toast(error?.message || 'Sveglia non disponibile. Verifica il permesso nelle impostazioni di iPhone.');
    }
    return;
  }
  if (typeof (window.AudioContext || window.webkitAudioContext) === 'undefined') {
    toast('La sveglia di sistema è disponibile nell’app iPhone.');
    return;
  }
  toast('Provo il suono sul dispositivo. Tieni aperta questa pagina.');
  void playReminderAlarm();
}
async function authorizeAndSyncAlerts() {
  if (!("Notification" in window)) {
    toast("Questo browser non supporta le notifiche di sistema.");
    return;
  }
  const hasAlerts = state.settings.reminders && (state.tasks.some((t) => !t.done && t.notificationActive !== false && t.notificationType) || state.settings.insuranceAlerts && activeInsuranceVehicles().length);
  if (!hasAlerts) {
    syncReminderAlerts();
    return;
  }
  const permission = await requestDeviceNotificationPermission();
  if (permission === "granted") syncReminderAlerts();
  else toast("Abilita le notifiche nelle impostazioni del browser per ricevere gli avvisi.");
}
async function addLocalDocument(file, category = "Importati") {
  if (file.type.startsWith("image/")) {
    openPhotoReview(file);
    return;
  }
  const ext = (file.name.split(".").pop() || "FILE").toUpperCase();
  const id = "local-" + Date.now();
  const d = { id, title: file.name, type: ext === "PDF" ? "PDF" : "Documento", category, date: DEMO_TODAY, savedAt: new Date().toISOString(), createdAt: Date.now(), source: "File aggiunto dal dispositivo", kind: "paper-sage", stamp: "NUOVO", excerpt: "File selezionato e conservato localmente. Aggiungi una nota per rendere i contenuti ricercabili.", size: file.size / 1024 < 1024 ? Math.max(1, Math.round(file.size / 1024)) + " KB" : (file.size / 1048576).toFixed(1) + " MB", mediaKey: id };
  try {
    await saveMedia(file, id);
  } catch {
    d.storageNote = "Il browser non ha consentito la conservazione del file; sono stati salvati i metadati.";
  }
  state.documents.unshift(d);
  persistState();
  if (state.screen === "home") {
    state.chatStatus = d.storageNote ? "Metadati salvati in Archivio \xB7 file non conservato" : "Salvato in Archivio \xB7 " + d.title;
    render();
  } else {
    if (state.screen === "archive") render();
    toast(d.storageNote || "File conservato in questo browser.");
  }
}
async function importGalleryFiles(files) {
  const list = Array.from(files || []);
  if (!list.length) return;
  let mediaFailures = 0;
  for (const file of list) {
    const id = "gallery-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
    const d = { id, title: file.name, type: "Fotografia", category: "Fotografie", date: DEMO_TODAY, savedAt: new Date().toISOString(), createdAt: Date.now(), source: "Foto selezionata dalla galleria", kind: "paper-sage", stamp: "FOTO", excerpt: state.settings.imageExtraction ? "Foto importata; dettagli e scadenze richiedono revisione manuale in questo prototipo." : "Foto importata; aggiungi una nota per descriverne le informazioni.", size: Math.max(1, Math.round(file.size / 1024)) + " KB", mediaKey: id, reviewRequired: !!state.settings.imageExtraction };
    try {
      await saveMedia(file, id);
    } catch {
      mediaFailures++;
      d.mediaUnavailable = true;
    }
    state.documents.unshift(d);
  }
  state.settings.galleryConnected = true;
  persistState();
  state.screen = "archive";
  render();
  toast(mediaFailures ? list.length + " schede salvate; " + mediaFailures + " file non conservati dal browser." : list.length + " foto conservat" + (list.length === 1 ? "a" : "e") + " in questo browser.");
}
function saveNoteRecord(data, source = "Nota manuale", fromChat = false) {
  const id = "note-" + Date.now();
  const doc = { id, title: data.title, type: "Nota", category: "Note", date: DEMO_TODAY, savedAt: new Date().toISOString(), createdAt: Date.now(), source, kind: "paper-cream", stamp: "NOTA", excerpt: data.content || "Nota salvata senza dettagli aggiuntivi.", size: "Nota personale", reminderConfig: data.notify ? { date: data.date, time: data.time, place: data.place || "", channel: data.channel || state.settings.notificationChannel, lead: Number(data.lead || 0) } : null };
  state.documents.unshift(doc);
  let linkedReminder;
  if (data.notify) {
    const taskId = Date.now() + 1;
    const reminder = { id: taskId, title: data.title, description: data.content || "Promemoria collegato a una nota.", due: data.date, hasDue: data.hasDue !== false, time: data.time, place: data.place || "", category: "Note", priority: "Promemoria", recurring: false, done: false, sourceDocumentId: id, notificationType: data.channel || state.settings.notificationChannel, lead: Number(data.lead || 0), notificationActive: true };
    state.tasks.unshift(reminder);
    linkedReminder = reminder;
    if (data.needsChannel) {
      reminder.notificationType = undefined;
      reminder.notificationActive = false;
      reminder.awaitingNotificationChoice = true;
      doc.reminderConfig.channel = undefined;
    } else void scheduleTaskAlert(reminder);
    if (fromChat) lastVoiceTaskId = taskId;
  }
  persistState();
  if (fromChat) {
    state.screen = "home";
    const choices = data.needsChannel && linkedReminder ? '<p>Come vuoi ricevere il promemoria?</p><div class="chat-actions">' + [['push','Notifica'],['alarm','Sveglia'],['none','Solo attività']].map(([value,label])=>'<button data-action="notify-choice" data-id="'+linkedReminder.id+'" data-channel="'+value+'">'+label+'</button>').join('')+'</div>' : '';
    appendAssistantReply("<p>Ho salvato <strong>" + esc(data.title) + "</strong> nell\u2019Archivio." + (data.notify ? " Ho aggiunto anche il promemoria in Promemoria." : "") + "</p>" + choices, "Salvato in Archivio \xB7 " + data.title + (data.notify ? " \xB7 promemoria in Promemoria" : ""));
    return;
  }
  state.screen = "archive";
  render();
  toast(data.notify && !state.settings.reminders ? "Nota salvata; gli avvisi generali sono disattivati." : "Nota salvata in questo browser.");
  return doc;
}
async function savePhotoRecord(form) {
  const returnToChat = state.screen === "home";
  const fd = new FormData(form);
  const id = "photo-" + Date.now();
  const expiry = String(fd.get("expiry") || "");
  const d = { id, title: String(fd.get("title")).trim(), type: "Fotografia", category: String(fd.get("category") || "Fotografie"), date: DEMO_TODAY, expiryDate: expiry || void 0, source: "Foto caricata manualmente", kind: "paper-sage", stamp: "FOTO", excerpt: String(fd.get("excerpt") || "Foto conservata senza testo aggiuntivo.").trim(), make: String(fd.get("make") || "").trim(), model: String(fd.get("model") || "").trim(), plate: String(fd.get("plate") || "").trim(), vehicle: [String(fd.get("make") || "").trim(), String(fd.get("model") || "").trim()].filter(Boolean).join(" ") || void 0, size: pendingPhoto ? Math.max(1, Math.round(pendingPhoto.size / 1024)) + " KB" : "Foto", mediaKey: id, extractionReviewed: !!state.settings.imageExtraction };
  try {
    if (pendingPhoto) await saveMedia(pendingPhoto, id);
  } catch {
    d.storageNote = "File non conservato dal browser; i dettagli inseriti sono stati salvati.";
  }
  state.documents.unshift(d);
  const notify = fd.get("notify") === "on";
  if (notify && expiry) {
    const reminder = { id: Date.now() + 1, title: d.title, description: d.excerpt || "Scadenza dalla foto caricata.", due: expiry, time: String(fd.get("time") || "09:00"), place: String(fd.get("place") || "").trim(), category: d.category, priority: "Promemoria", recurring: false, done: false, sourceDocumentId: id, notificationType: String(fd.get("channel") || state.settings.notificationChannel), notificationActive: true };
    state.tasks.unshift(reminder);
    void scheduleTaskAlert(reminder);
  }
  pendingPhoto = null;
  persistState();
  closeModal();
  if (returnToChat) {
    state.screen = "home";
    state.chatStatus = (d.storageNote ? "Metadati in Archivio \xB7 file non conservato" : "Salvato in Archivio \xB7 " + d.title) + (notify ? " \xB7 promemoria in Promemoria" : "");
    render();
  } else {
    state.screen = "archive";
    render();
    toast(d.storageNote || "Foto e dettagli salvati in questo browser.");
  }
}
function latestInsurance(){return activeInsuranceVehicles().sort((a,b)=>String(b.startDate||b.expiryDate).localeCompare(String(a.startDate||a.expiryDate)))[0]||null;}

function activeInsuranceVehicles(){
 const groups=new Map();
 for(const d of state.documents.filter(d=>/assicur|polizz/i.test(d.title+' '+(d.excerpt||''))&&d.expiryDate&&!d.historical&&!d.superseded&&!d.expiryReviewRequired)){
  const key=String(d.plate||d.vehicle||d.title).toUpperCase().replace(/[^A-Z0-9]/g,'');
  const previous=groups.get(key);const term=String(d.startDate||d.expiryDate||'');
  if(!previous||term>String(previous.startDate||previous.expiryDate||''))groups.set(key,d);
 }
 return [...groups.values()].filter(d=>d.expiryDate>=DEMO_TODAY);
}

function insuranceForVehicle(query){const normalize=v=>String(v||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const q=normalize(query),year=q.match(/\b20\d{2}\b/)?.[0];const all=state.documents.filter(d=>/assicur|polizz/i.test(d.title+' '+(d.excerpt||''))&&d.expiryDate);const candidates=year?all.filter(d=>[d.date,d.expiryDate,d.startDate].some(v=>String(v||'').startsWith(year))):activeInsuranceVehicles();const matches=candidates.filter(d=>[d.plate,d.policyNumber,d.vehicle,d.make,d.model].filter(Boolean).some(v=>q.includes(normalize(v)))||/yaris/.test(q)&&/yaris/i.test(d.title)||/honda|scooter/.test(q)&&/honda/i.test(d.vehicle||d.title)||/ducato|camper/.test(q)&&/ducato|camper/i.test(d.vehicle||d.title));return matches.length===1?matches[0]:null;}

function insuranceReminderEvents(date) {
  if (!state.settings.insuranceAlerts || !state.settings.reminders) return [];
  const out = [];
  for (const doc of activeInsuranceVehicles()) {
    const due = dateObj(doc.expiryDate);
    const advance = new Date(due);
    advance.setDate(advance.getDate() - 7);
    const vehicle = doc.vehicle || doc.title;
    if (isoDate(advance) === date) out.push({ time: "09:00", title: "Controlla il rinnovo \xB7 " + vehicle, place: doc.title, color: "clay", notificationType: state.settings.notificationChannel });
    if (doc.expiryDate === date) out.push({ time: "09:00", title: "Scadenza assicurazione \xB7 " + vehicle, place: doc.title, color: "clay", notificationType: state.settings.notificationChannel });
  }
  return out;
}
function runSearch(query) {
  state.searchQuery = query.trim() || "Cosa vuoi ritrovare?";
  state.screen = "search";
  render();
}
function insuranceAnswer(doc) {
  const expiry = doc.expiryDate ? cap(fmt(doc.expiryDate, { day: "numeric", month: "long", year: "numeric" })) : "non indicata";
  const old = doc.expiryDate < DEMO_TODAY || doc.historical;
  return "<p>" + (old ? "Questa \xE8 una polizza storica." : "Per <strong>" + esc(doc.vehicle || "il veicolo selezionato") + "</strong>, la scadenza pi\xF9 recente salvata \xE8") + " <strong>" + esc(expiry) + "</strong>.</p><p>" + esc(doc.excerpt) + "</p>" + (old ? "<p>La data \xE8 passata: la considero un riferimento storico, non una copertura attuale.</p>" : "<p>La considero la polizza pi\xF9 recente trovata per questo veicolo.</p>");
}
function identityDocumentData(doc) {
  const parsed = window.PersonalAIOCR?.extractFields?.(doc.ocrText || doc.excerpt || '') || {};
  const fields = {};
  for (const key of ['identityNumber','identitySurname','identityGivenName','identityBirthDate','identityBirthPlace','identityGender','identityNationality','identityIssueDate','identityExpiryDate','identityTaxCode']) fields[key] = doc[key] || parsed[key] || '';
  fields.isIdentity = !!(doc.isIdentity || doc.identityNumber || parsed.isIdentity || /carta\s+(?:(?:d['’]?\s*)|di\s+)?identit[aà]|identity\s+card|documento\s+di\s+identit[aà]|\bcie\b/i.test([doc.title,doc.category,doc.excerpt,doc.ocrText].filter(Boolean).join(' ')));
  return fields;
}
function identityAnswer(doc, requestedField = "") {
  const fields = identityDocumentData(doc);
  const rows = [
    ['Numero documento',fields.identityNumber],['Cognome',fields.identitySurname],['Nome',fields.identityGivenName],
    ['Data di nascita',fields.identityBirthDate],['Luogo di nascita',fields.identityBirthPlace],['Sesso',fields.identityGender],
    ['Cittadinanza',fields.identityNationality],['Data di emissione',fields.identityIssueDate],['Scadenza',fields.identityExpiryDate],['Codice fiscale',fields.identityTaxCode]
  ].filter(([,value])=>String(value||'').trim());
  const selected = requestedField ? rows.filter(([label]) => label === requestedField) : rows;
  if (!selected.length) return '<p>Ho trovato <strong>'+esc(doc.title||'il documento')+'</strong>, ma il campo richiesto non è leggibile o non compare nel testo riconosciuto. Apri la fonte con “Verifica / modifica dati” per correggerlo.</p>';
  return '<p>'+ (requestedField ? 'Nel documento' : 'Nel documento') +' <strong>'+esc(doc.title||'Carta d’identità')+'</strong> ho letto:</p><dl class="chat-identity-facts">'+selected.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>'+(doc.reviewRequired?'<p>Alcuni campi potrebbero richiedere una verifica sul documento originale.</p>':'');
}
function requestedIdentityField(query) {
  const q = String(query||'').toLocaleLowerCase('it-IT');
  return /codice\s+fiscale|\b(?:cf)\b/.test(q) ? 'Codice fiscale' : /numero\s+(?:della\s+)?(?:carta|documento)|numero documento/.test(q) ? 'Numero documento' : /scadenz|valida fino/.test(q) ? 'Scadenza' : /data\s+di\s+nascita|quando\s+[eè]\s+nato|nato\s+il|nata\s+il/.test(q) ? 'Data di nascita' : /luogo\s+di\s+nascita/.test(q) ? 'Luogo di nascita' : /cognome/.test(q) ? 'Cognome' : /nome/.test(q) ? 'Nome' : '';
}
function structuredVehicleAnswer(doc, query) {
  const rows = [['Proprietario',doc.ownerName],['Targa',doc.plate],['Marca',doc.make],['Modello',doc.model],['Prima immatricolazione',doc.vehicleFirstRegistration],['Numero telaio',doc.vin],['Categoria',doc.vehicleClass],['Cilindrata',doc.displacement],['Potenza',doc.power],['Alimentazione',doc.fuel],['Posti',doc.seats],['Ultima revisione',doc.lastRevisionDate],['Esito revisione',doc.lastRevisionResult]].filter(([,v])=>v);
  const q=String(query||'').toLocaleLowerCase('it-IT');
  const label=/targa/.test(q)?'Targa':/proprietar|intestat/.test(q)?'Proprietario':/marca/.test(q)?'Marca':/modello/.test(q)?'Modello':/telaio|vin/.test(q)?'Numero telaio':/revisione/.test(q)?'Ultima revisione':/cilindrata/.test(q)?'Cilindrata':/alimentaz|carburante/.test(q)?'Alimentazione':'';
  const selected=label?rows.filter(([name])=>name===label):rows;
  return '<p>Nel documento <strong>'+esc(doc.title||'Libretto del veicolo')+'</strong> ho trovato:</p><dl class="chat-identity-facts">'+selected.map(([name,value])=>'<div><dt>'+esc(name)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>'+(doc.reviewRequired?'<p>Verifica i campi contrassegnati nella scheda documento.</p>':'');
}
function structuredDocumentAnswer(doc) {
  const schemas={invoice:[['Numero fattura',doc.invoiceNumber],['Fornitore',doc.supplier],['Cliente',doc.customer],['Data',doc.issueDate],['Scadenza pagamento',doc.dueDate],['Totale',doc.totalAmount],['Partita IVA',doc.vatNumber]],contract:[['Numero contratto',doc.contractNumber],['Parti',doc.contractParty],['Inizio',doc.contractStartDate],['Scadenza',doc.contractEndDate],['Importo',doc.contractAmount]],medical:[['Numero referto',doc.medicalDocumentNumber],['Paziente',doc.patientName],['Struttura',doc.healthProvider],['Data esame',doc.examDate],['Diagnosi riportata',doc.diagnosis],['Terapia riportata',doc.treatment],['Farmaci riportati',doc.medication],['Controllo successivo',doc.followUpDate]]};
  const rows=schemas[doc.documentType]||[];
  return rows.some(([,v])=>v)?'<p>Dal documento <strong>'+esc(doc.title||'salvato')+'</strong> ho estratto:</p><dl class="chat-identity-facts">'+rows.filter(([,v])=>v).map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>':'<p>'+esc(doc.excerpt||doc.title||'Documento salvato')+'</p>';
}
function isIdentityDocument(doc) {
  return identityDocumentData(doc).isIdentity;
}
function selectInsuranceDocument(id) {
  const doc = documentById(id);
  if (!doc) return;
  const choice = doc.vehicle || doc.title;
  state.messages.push({ role: "user", time: "Adesso", html: "<p>" + esc(choice) + "</p>" });
  state.pendingAnimationIndex = state.messages.length - 1;
  state.screen = "home";
  state.typing = true;
  state.chatStatus = "Messaggio inviato \xB7 Personal AI sta preparando la risposta";
  pendingChatReplies++;
  persistState();
  render("bottom");
  const sentAt = Date.now();
  chatReplyQueue = chatReplyQueue.then(() => new Promise((resolve) => setTimeout(resolve, Math.max(0, 1500 - (Date.now() - sentAt))))).then(() => appendAssistantReply(insuranceAnswer(doc) + '<button class="chat-inline-link" data-action="message-sources">Approfondisci \xB7 mostra fonte</button>', "Risposta pronta \xB7 fonte disponibile in Archivio")).then(() => {
    const last = state.messages.at(-1);
    if (last) last.sources = [doc.id];
    persistState();
  }).catch(() => appendAssistantReply("<p>Non sono riuscito a completare questa richiesta. Puoi riprovare.</p>", "Nessuna modifica salvata")).finally(() => {
    pendingChatReplies = Math.max(0, pendingChatReplies - 1);
    state.typing = pendingChatReplies > 0;
    persistState();
    render("bottom");
  });
}
function normalizedOrganizerText(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('it-IT');
}
const organizerStopWords = new Set(['quando','della','delle','devo','cosa','che','quale','quali','qual','cerca','trova','dimmi','dammi','mostrami','mostra','elenca','fammi','vedere','mio','mia','miei','mie','oggi','domani','domattina','stasera','settimana','prossimi','prossime','tutto','tutte','tutti','giorno','giorni','note','nota','appunti','appunto','promemoria','attivita','attivita','compiti','calendario','agenda','appuntamento','appuntamenti','evento','eventi','impegni','in','programma','ho','hai','mi','per','con','del','dello','dalla','dalle','degli','alla','alle','nella','nelle','nello','una','uno','un','gli','sono','era','e','a','da','di','il','lo','la','i','le','ma','poi','entro','nel','questa','questo','mese','mesi','lunedi','martedi','mercoledi','giovedi','venerdi','sabato','domenica','gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre']);
function organizerQueryTokens(query) {
  return normalizedOrganizerText(query).split(/[^\p{L}\p{N}]+/u).filter(word => word.length > 2 && !organizerStopWords.has(word));
}
function organizerScore(text, tokens) {
  if (!tokens.length) return 1;
  const source = normalizedOrganizerText(text);
  return tokens.reduce((score, token) => score + (source.includes(token) ? 1 : 0), 0);
}
function organizerDateRange(query) {
  const raw = normalizedOrganizerText(query);
  const parsed = parseSpokenDate(query);
  let start = parsed.hasDate ? parsed.date : '';
  let end = start;
  if (!start && /\b(?:oggi|stasera)\b/.test(raw)) start = end = DEMO_TODAY;
  else if (!start && /\b(?:domani|domattina)\b/.test(raw)) start = end = dateIsoOffset(DEMO_TODAY, 1);
  else if (!start && /\b(?:questa settimana|nei prossimi 7 giorni|prossimi 7 giorni)\b/.test(raw)) {
    start = DEMO_TODAY;
    end = dateIsoOffset(DEMO_TODAY, 6);
  }
  return start ? { start, end: end || start } : null;
}
function organizerQueryAnswer(query) {
  const raw = String(query || '');
  const asksNotes = /\b(?:note|nota|appunti|appunto)\b/iu.test(raw);
  const asksTasks = /\b(?:promemoria|attivit[aà]|compiti|cose?\s+da\s+fare)\b/iu.test(raw);
  const asksCalendar = /\b(?:calendario|agenda|appuntament[oi]|event[oi]|impegni|in\s+programma)\b/iu.test(raw);
  const broad = /\b(?:cosa\s+ho|che\s+cosa\s+ho|tutto\s+quello\s+che|tutti\s+i\s+miei\s+impegni)\b/iu.test(raw);
  const explicitCount = Number(asksNotes) + Number(asksTasks) + Number(asksCalendar);
  if (!explicitCount && !broad) return null;
  const includeAll = explicitCount > 1 || (broad && explicitCount === 0);
  const includeNotes = includeAll || asksNotes;
  const includeTasks = includeAll || asksTasks;
  const includeCalendar = includeAll || asksCalendar;
  const tokens = organizerQueryTokens(raw);
  const range = organizerDateRange(raw);
  const inRange = value => !range || (String(value || '') >= range.start && String(value || '') <= range.end);
  const completedQuery = /\b(?:completat[ei]|fatto|fatti)\b/iu.test(raw);
  let notes = includeNotes ? state.documents.filter(doc => doc.type === 'Nota' && inRange(doc.date || String(doc.savedAt || '').slice(0, 10)) && organizerScore([doc.title, doc.excerpt, doc.notes, doc.content].filter(Boolean).join(' '), tokens) > 0)
    .sort((a, b) => String(b.savedAt || b.date || '').localeCompare(String(a.savedAt || a.date || ''))) : [];
  const tasks = includeTasks ? state.tasks.filter(task => completedQuery ? task.done : !task.done)
    .filter(task => !range || (task.hasDue !== false && inRange(task.due)))
    .filter(task => organizerScore([task.title, task.description, task.place, task.category].filter(Boolean).join(' '), tokens) > 0)
    .sort((a, b) => String(a.due || '').localeCompare(String(b.due || '')) || String(a.time || '').localeCompare(String(b.time || ''))) : [];
  let calendarDates = [];
  if (includeCalendar) {
    if (range) {
      for (let cursor = range.start; cursor <= range.end; cursor = dateIsoOffset(cursor, 1)) calendarDates.push(cursor);
    } else if (tokens.length) {
      calendarDates = [...new Set([...Object.keys(events), ...state.tasks.filter(task => task.hasDue !== false).map(task => task.due)])].sort();
    } else calendarDates = Array.from({ length: 7 }, (_, index) => dateIsoOffset(DEMO_TODAY, index));
  }
  const calendarItems = includeCalendar ? calendarDates.flatMap(date => getEvents(date).filter(item => includeTasks ? !item.taskId : true).map(item => ({ ...item, date })))
    .filter(item => organizerScore([item.title, item.notes, item.place].filter(Boolean).join(' '), tokens) > 0)
    .sort((a, b) => a.date.localeCompare(b.date) || String(a.time || '').localeCompare(String(b.time || ''))) : [];
  if (includeNotes) {
    const linkedIds = new Set([...tasks.map(task => task.sourceDocumentId), ...calendarItems.map(item => item.sourceDocumentId)].filter(Boolean).map(String));
    const related = state.documents.filter(doc => doc.type === 'Nota' && linkedIds.has(String(doc.id)));
    notes = [...new Map([...notes, ...related].map(doc => [String(doc.id), doc])).values()]
      .sort((a, b) => String(b.savedAt || b.date || '').localeCompare(String(a.savedAt || a.date || '')));
  }
  const sources = [...new Set([
    ...notes.map(doc => doc.id),
    ...tasks.map(task => task.sourceDocumentId),
    ...calendarItems.map(item => item.sourceDocumentId)
  ].filter(Boolean))];
  const sections = [];
  if (includeNotes) {
    const body = notes.length ? '<ul>' + notes.slice(0, 8).map(doc => '<li><strong>' + esc(doc.title) + '</strong>' + (doc.excerpt ? ' · ' + esc(doc.excerpt) : '') + '</li>').join('') + '</ul>' + (notes.length > 8 ? '<p>Altre ' + (notes.length - 8) + ' note sono nell’Archivio.</p>' : '') : '<p>Non trovo note salvate' + (range ? ' per questo giorno' : '') + '.</p>';
    sections.push('<section class="memory-domain-answer"><strong>Note</strong>' + body + '<button type="button" class="chat-inline-link" data-action="show-notes">Apri le Note ' + icon('arrow-right') + '</button></section>');
  }
  if (includeTasks) {
    const body = tasks.length ? '<ul>' + tasks.slice(0, 8).map(task => '<li><strong>' + esc(task.title) + '</strong>' + (task.hasDue === false ? '' : ' · ' + cap(fmt(task.due, { day: 'numeric', month: 'long' }))) + (task.time && task.time !== 'Senza orario' ? ' alle ' + esc(task.time) : '') + (task.sourceDocumentId && documentById(task.sourceDocumentId) ? ' · Nota: ' + esc(documentById(task.sourceDocumentId).title) : '') + '</li>').join('') + '</ul>' + (tasks.length > 8 ? '<p>Altri ' + (tasks.length - 8) + ' promemoria sono in elenco.</p>' : '') : '<p>Non trovo promemoria' + (range ? ' per questo giorno' : ' corrispondenti') + '.</p>';
    sections.push('<section class="memory-domain-answer"><strong>Promemoria</strong>' + body + '<button type="button" class="chat-inline-link" data-action="task-list-open" data-view="smart:all">Apri Promemoria ' + icon('arrow-right') + '</button></section>');
  }
  if (includeCalendar) {
    const body = calendarItems.length ? '<ul>' + calendarItems.slice(0, 8).map(item => '<li><strong>' + esc(item.title) + '</strong> · ' + cap(fmt(item.date, { day: 'numeric', month: 'long' })) + (item.allDay || item.time === 'Tutto il giorno' ? ' · tutto il giorno' : item.time ? ' alle ' + esc(item.time) : '') + (item.place ? ' · ' + esc(item.place) : '') + (item.sourceDocumentId && documentById(item.sourceDocumentId) ? ' · Nota: ' + esc(documentById(item.sourceDocumentId).title) : '') + '</li>').join('') + '</ul>' + (calendarItems.length > 8 ? '<p>Altri ' + (calendarItems.length - 8) + ' elementi sono in agenda.</p>' : '') : '<p>Non trovo eventi in Calendario' + (range ? ' per questo giorno' : ' corrispondenti') + '.</p>';
    const firstDate = calendarItems[0]?.date || range?.start || DEMO_TODAY;
    sections.push('<section class="memory-domain-answer"><strong>Calendario</strong>' + body + '<button type="button" class="chat-inline-link" data-action="go-date" data-date="' + esc(firstDate) + '">Apri il Calendario ' + icon('arrow-right') + '</button></section>');
  }
  return { answer: '<p>Ho controllato le tue informazioni salvate in Personal AI.</p>' + sections.join(''), sources };
}
function calendarAnswerForQuery(query) {
  const parsed = parseSpokenDate(query);
  const raw = String(query || '').toLocaleLowerCase('it-IT');
  let dates;
  if (parsed.hasDate) dates = [parsed.date];
  else if (/\b(?:oggi|stasera)\b/.test(raw)) dates = [DEMO_TODAY];
  else if (/\b(?:domani|domattina)\b/.test(raw)) dates = [dateIsoOffset(DEMO_TODAY, 1)];
  else dates = Array.from({ length: 7 }, (_, index) => dateIsoOffset(DEMO_TODAY, index));
  const items = dates.flatMap(date => getEvents(date).map(item => ({ ...item, date })))
    .sort((a, b) => a.date.localeCompare(b.date) || String(a.time || '').localeCompare(String(b.time || '')));
  const sources = [...new Set(items.map(item => item.sourceDocumentId).filter(Boolean))];
  const when = dates.length === 1 ? cap(fmt(dates[0], { day: 'numeric', month: 'long' })) : 'nei prossimi 7 giorni';
  const answer = items.length
    ? '<p>In calendario per <strong>' + esc(when) + '</strong>:</p><ul>' + items.slice(0, 8).map(item => '<li><strong>' + esc(item.title) + '</strong> · ' + (item.allDay || item.time === 'Tutto il giorno' ? 'tutto il giorno' : esc(item.time || 'orario da definire')) + (item.place ? ' · ' + esc(item.place) : '') + '</li>').join('') + '</ul>' + (items.length > 8 ? '<p>Altri ' + (items.length - 8) + ' elementi sono in agenda.</p>' : '') + '<button type="button" class="chat-inline-link" data-action="go-date" data-date="' + esc(dates[0]) + '">Apri il Calendario ' + icon('arrow-right') + '</button>'
    : '<p>Non trovo appuntamenti o promemoria in agenda per <strong>' + esc(when) + '</strong>. I promemoria con una data compaiono anche in Calendario.</p><button type="button" class="chat-inline-link" data-action="go-date" data-date="' + esc(dates[0]) + '">Apri il Calendario ' + icon('arrow-right') + '</button>';
  return { answer, sources };
}
function personalTaskAnswer(query) {
  const raw = String(query || '').toLocaleLowerCase('it-IT');
  const parsed = parseSpokenDate(query);
  let tasks = state.tasks.slice();
  if (/\b(?:completat[ei]|fatto|fatti)\b/.test(raw)) tasks = tasks.filter(task => task.done);
  else tasks = tasks.filter(task => !task.done);
  if (/\b(?:oggi|stasera)\b/.test(raw)) tasks = tasks.filter(task => task.hasDue !== false && task.due <= DEMO_TODAY);
  else if (/\b(?:domani|domattina)\b/.test(raw)) tasks = tasks.filter(task => task.hasDue !== false && task.due === dateIsoOffset(DEMO_TODAY, 1));
  else if (parsed.hasDate) tasks = tasks.filter(task => task.hasDue !== false && task.due === parsed.date);
  const sources = [...new Set(tasks.map(task => task.sourceDocumentId).filter(Boolean))];
  const answer = tasks.length
    ? '<p>' + (tasks.length === 1 ? 'Il promemoria è' : 'I promemoria sono') + ':</p><ul>' + tasks.slice(0, 8).map(task => '<li><strong>' + esc(task.title) + '</strong>' + (task.hasDue === false ? '' : ' · ' + cap(fmt(task.due, { day: 'numeric', month: 'long' }))) + (task.time && task.time !== 'Senza orario' ? ' alle ' + esc(task.time) : '') + (task.done ? ' · completato' : '') + '</li>').join('') + '</ul>' + (tasks.length > 8 ? '<p>Altri ' + (tasks.length - 8) + ' promemoria sono nell’elenco.</p>' : '')
    : '<p>Non trovo promemoria ' + (parsed.hasDate || /\b(?:oggi|domani|stasera|domattina)\b/.test(raw) ? 'per questo giorno' : 'corrispondenti') + '. Puoi aggiungerne uno qui o in Promemoria.</p>';
  return { answer, sources };
}
function presentMemoryAnswer(raw, answer, sources, userAlreadyAdded) {
  if (!userAlreadyAdded) state.messages.push({ role: 'user', time: 'Adesso', html: '<p>' + esc(raw) + '</p>' });
  state.screen = 'home';
  appendAssistantReply(answer + (sources.length ? '<button class="chat-inline-link" data-action="message-sources">Approfondisci · mostra fonti</button>' : ''), sources.length ? 'Risposta pronta · fonte disponibile in Archivio' : 'Risposta pronta · nessuna fonte corrispondente');
  if (sources.length) {
    const last = state.messages.at(-1);
    if (last) { last.sources = sources; last.sourceExpanded = false; }
    persistState();
    render();
  }
}
function addMessage(query, userAlreadyAdded = false) {
  const raw = String(query || "").trim();
  const lower = raw.toLocaleLowerCase("it-IT");
  const words = lower.split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2 && !["quando", "della", "delle", "devo", "cosa", "quale", "cerca", "trova", "oggi"].includes(w));
  let answer = "";
  let sources = [];
  const organizerAnswer = organizerQueryAnswer(raw);
  if (organizerAnswer) {
    presentMemoryAnswer(raw, organizerAnswer.answer, organizerAnswer.sources, userAlreadyAdded);
    return;
  }
  if (/\b(?:calendario|agenda|appuntament[oi]|evento|eventi|in programma)\b/i.test(raw)) {
    const result = calendarAnswerForQuery(raw);
    presentMemoryAnswer(raw, result.answer, result.sources, userAlreadyAdded);
    return;
  }
  if (!/(?:assic|polizza|rinnovo)/i.test(raw) && /\b(?:promemoria|attivit[aà]|compiti|cosa devo fare|che cosa devo fare)\b/i.test(raw)) {
    const result = personalTaskAnswer(raw);
    presentMemoryAnswer(raw, result.answer, result.sources, userAlreadyAdded);
    return;
  }
  if (/\b(?:mostrami|mostra|elenca|quali sono|tutte le|le mie)\b.*\b(?:note|appunti)\b/i.test(raw)) {
    const notes = state.documents.filter(doc => doc.type === 'Nota').sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))).slice(0, 8);
    const sources = notes.map(doc => doc.id);
    const answer = notes.length ? '<p>Queste sono le note salvate:</p><ul>' + notes.map(doc => '<li><strong>' + esc(doc.title) + '</strong> · ' + esc(doc.excerpt || '') + '</li>').join('') + '</ul>' : '<p>Non ci sono ancora note nell’Archivio.</p>';
    presentMemoryAnswer(raw, answer, sources, userAlreadyAdded);
    return;
  }
  if (/libretto|carta\s+di\s+circolazione|documento\s+unico|revisione|numero\s+telaio/i.test(raw)) {
    const ignored = new Set(['libretto','carta','circolazione','documento','unico','revisione','ultima','targa','proprietario','intestatario','marca','modello','telaio','numero','data','quando','cerca','trova','dimmi','mostrami','del','della','di','il','lo','la','a','per','e','è','mio','mia','qual','quale','dello','della','dei','nel']);
    const personTokens=lower.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(token=>token.length>1&&!ignored.has(token));
    const vehicles=state.documents.filter(doc=>doc.documentType==='vehicleRegistration'||doc.isVehicleRegistration);
    const matches=personTokens.length?vehicles.filter(doc=>personTokens.every(token=>String(doc.ownerName||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('it-IT').includes(token))):vehicles;
    if(matches.length){answer=matches.slice(0,3).map(doc=>structuredVehicleAnswer(doc,raw)).join('');sources=matches.slice(0,3).map(doc=>doc.id);}
    else answer='<p>Non trovo un libretto veicolo corrispondente nell’Archivio. Se hai appena caricato il documento, aprilo e controlla i dati estratti.</p>';
  } else if (/carta\s+(?:(?:d['’]?\s*)|di\s+)?identit[aà]|identity\s+card|documento\s+di\s+identit[aà]|\bcie\b|codice\s+fiscale|\b(?:nascita|nato|nata)\b/i.test(raw)) {
    const allIdentity = state.documents.filter(isIdentityDocument).sort((a,b)=>String(b.savedAt||b.date||'').localeCompare(String(a.savedAt||a.date||'')));
    const ignored = new Set(['carta','identita','documento','codice','fiscale','cf','data','nascita','nato','nata','scadenza','scadenze','numero','mostra','dimmi','dammi','cerca','trova','del','della','di','il','lo','la','a','per','e','è','mio','mia','suo','sua','nome','cognome','quale','qual','quando','luogo','quali','contiene','sulla','sul','sull','dati','mi','dice','dici','puoi','qual','e']);
    const personTokens = lower.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(token=>token.length>1&&!ignored.has(token));
    const matches = personTokens.length ? allIdentity.filter(doc=>{const name=(String(doc.identityGivenName||'')+' '+String(doc.identitySurname||'')).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('it-IT');return personTokens.every(token=>name.includes(token));}) : allIdentity.slice(0,3);
    if (matches.length) {
      if (personTokens.length && matches.length > 1) {
        answer = '<p>Ho trovato più documenti per quel nominativo. Quale vuoi consultare?</p><div class="chat-actions vehicle-choices">' + matches.map(doc=>'<button data-action="ask-about-doc" data-id="'+esc(doc.id)+'">'+esc([doc.identityGivenName,doc.identitySurname].filter(Boolean).join(' ')||doc.title)+'</button>').join('') + '</div>';
      } else {
        const field = requestedIdentityField(raw);
        answer = matches.map(doc=>identityAnswer(doc,field)).join('');
        sources = matches.map(doc=>doc.id);
      }
    } else answer = '<p>Non trovo una carta d’identità o un documento personale leggibile nell’Archivio. Carica il PDF o una foto del documento e lo indicizzerò per le domande successive.</p>';
  } else if (/assic|auto|polizza|rinnovo/i.test(raw)) {
    const matches = activeInsuranceVehicles();
    const selected = insuranceForVehicle(raw);
    if (selected) {
      answer = insuranceAnswer(selected);
      sources = [selected.id];
    } else if (matches.length > 1) {
      answer = '<p>Ho trovato polizze di pi\xF9 veicoli. Quale vuoi consultare?</p><div class="chat-actions vehicle-choices">' + matches.map((d) => '<button data-action="insurance-select" data-id="' + esc(d.id) + '">' + esc(d.vehicle || d.title) + "</button>").join("") + "</div>";
    } else {
      const d = matches[0] || latestInsurance() || documentById("assicurazione");
      answer = insuranceAnswer(d);
      sources = [d.id];
    }
  } else {
    const stopWords = /* @__PURE__ */ new Set(["quando", "della", "delle", "devo", "cosa", "quale", "quali", "qual", "cerca", "trova", "dimmi", "mostrami", "mostra", "mio", "mia", "oggi", "dove", "come", "quanto", "quanti", "chi", "che", "del", "dello", "dalla", "dalle", "degli", "alla", "alle", "nella", "nelle", "nello", "per", "con", "una", "uno", "gli", "sono", "hai", "era", "\xE8"]);
    const words2 = lower.split(/[^\p{L}\p{N}]+/u).filter((w) => (w.length > 2 || w === "cv") && !stopWords.has(w));
    const rank = (text) => {
      const source = text.toLocaleLowerCase("it-IT");
      const exact = lower.trim() && source.includes(lower.trim()) ? 3 : 0;
      const hits = words2.reduce((sum, w) => sum + (source.includes(w) ? 1 : 0), 0);
      return exact + hits;
    };
    const matches = state.documents.map((d) => ({ item: d, score: rank([d.title, d.displayName, d.excerpt, d.ocrText, d.category, d.source, d.vehicle, d.make, d.model, d.plate, d.ownerName, d.identityNumber, d.identitySurname, d.identityGivenName, d.identityBirthDate, d.identityBirthPlace, d.identityExpiryDate, d.identityTaxCode, ...(window.PersonalAIOCR?.fieldKeys||[]).map(key=>d[key])].filter(Boolean).join(" ")) + (isCurrentOwnerCvDocument(d, raw) ? 2 : 0) })).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
    const tasks = state.tasks.map((t) => ({ item: t, score: rank(t.title + " " + t.description + " " + t.place) })).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
    const topTask = tasks[0]?.score || 0;
    const topDoc = matches[0]?.score || 0;
    const eventMatches = Object.entries(events).flatMap(([date, items]) => items.map(item => ({ item, date, score: rank(item.title + ' ' + item.notes + ' ' + item.place) }))).filter(match => match.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
    const topEvent = eventMatches[0]?.score || 0;
    if (tasks.length && topTask >= topDoc) sources = tasks.filter(match => match.score >= topTask - 1).map(match => match.item.sourceDocumentId).filter(Boolean);
    if (eventMatches.length && topEvent > Math.max(topTask, topDoc)) {
      const selected = eventMatches.filter(match => match.score >= topEvent - 1);
      answer = '<p>In calendario:</p>' + selected.map(({ item, date }) => '<p><strong>' + esc(item.title) + '</strong> · ' + cap(fmt(date, { day: 'numeric', month: 'long' })) + (item.time && item.time !== 'Tutto il giorno' ? ' alle ' + esc(item.time) : '') + (item.place ? ' · ' + esc(item.place) : '') + '</p>').join('') + '<button type="button" class="chat-inline-link" data-action="go-date" data-date="' + esc(selected[0].date) + '">Apri il Calendario ' + icon('arrow-right') + '</button>';
      sources = [...new Set(selected.map(match => match.item.sourceDocumentId).filter(Boolean))];
    } else if (tasks.length && topTask > topDoc) {
      answer = "<p>Nei tuoi promemoria:</p>" + tasks.filter((x) => x.score === topTask || x.score >= topTask - 1).map(({ item: t }) => "<p><strong>" + esc(t.title) + "</strong> \xB7 " + cap(fmt(t.due, { day: "numeric", month: "long" })) + (t.time && t.time !== "Senza orario" ? " alle " + esc(t.time) : "") + "</p>").join("");
    } else if (matches.length) {
      answer = matches.filter((x) => x.score === topDoc || x.score >= topDoc - 1).map(({ item: d }) => isIdentityDocument(d) ? identityAnswer(d) : d.documentType==='vehicleRegistration' ? structuredVehicleAnswer(d,raw) : ['invoice','contract'].includes(d.documentType) ? structuredDocumentAnswer(d) : "<p><strong>" + esc(d.title) + "</strong> \u2014 " + esc(d.excerpt) + ' <span class="section-kicker">(' + cap(fmt(d.date, { day: "numeric", month: "short", year: "numeric" })) + " \xB7 " + esc(d.source) + ")</span></p>").join("");
      sources = matches.filter((x) => x.score === topDoc || x.score >= topDoc - 1).map((x) => x.item.id);
    } else answer = "<p>Non trovo ancora \u201C" + esc(raw) + "\u201D nei tuoi dati salvati. Puoi aggiungerlo qui e ritrovarlo con una domanda.</p>";
  }
  for (const id of sources) {
    const doc = documentById(id);
    const linked = state.tasks.filter(task => String(task.sourceDocumentId) === String(id));
    if (!doc || !linked.length || answer.includes('promemoria collegato a questa nota')) continue;
    answer += '<p class="memory-linked-reminder">Promemoria collegato a questa nota: ' + linked.map(task => '<strong>' + esc(task.title) + '</strong>' + (task.hasDue === false ? '' : ' · ' + cap(fmt(task.due, { day: 'numeric', month: 'long' })))).join('; ') + '.</p>';
  }
  if (!userAlreadyAdded) state.messages.push({ role: "user", time: "Adesso", html: "<p>" + esc(raw) + "</p>" });
  state.screen = "home";
  appendAssistantReply(answer + (sources.length ? '<button class="chat-inline-link" data-action="message-sources">Approfondisci \xB7 mostra fonti</button>' : ""), sources.length ? "Risposta pronta \xB7 fonte disponibile in Archivio" : "Risposta pronta \xB7 nessuna fonte corrispondente");
  if (sources.length) {
    const last = state.messages.at(-1);
    last.sources = sources;
    last.sourceExpanded = false;
    persistState();
    render();
  }
}
function toggleTask(id) {
  const t = state.tasks.find((x) => String(x.id) === String(id));
  if (!t) return;
  t.done = !t.done;
  t.priority = t.done ? "Completata" : t.due < DEMO_TODAY ? "In ritardo" : "Programmata";
  persistState();
  if (t.done) cancelReminderAlert(t.id);
  else if (t.notificationActive && t.notificationType) void scheduleTaskAlert(t, { askPermission: false });
  void syncNativeLocationAlerts().catch(() => {});
  render();
  toast(t.done ? "Promemoria completato. Ben fatto." : "Promemoria riaperto.");
}
function applyNativeAlarmCompletions(taskIds) {
  const ids = new Set((taskIds || []).map(String));
  let completed = 0;
  for (const task of state.tasks) {
    if (!ids.has(String(task.id)) || task.done || task.notificationType !== 'alarm') continue;
    task.done = true;
    task.priority = 'Completata';
    task.completedAt = new Date().toISOString();
    completed++;
  }
  if (!completed) return 0;
  persistState();
  void syncReminderAlerts();
  void syncNativeLocationAlerts().catch(() => {});
  render();
  toast(completed === 1 ? 'Sveglia spenta · promemoria completato.' : 'Sveglia spenta · ' + completed + ' promemoria completati.');
  return completed;
}
function applyWidgetCompletions(taskIds, source = 'widget') {
  const ids = new Set((taskIds || []).map(String));
  let completed = 0;
  for (const task of state.tasks) {
    if (!ids.has(String(task.id)) || task.done) continue;
    task.done = true;
    task.priority = 'Completata';
    task.completedAt = new Date().toISOString();
    cancelReminderAlert(task.id);
    completed++;
  }
  if (!completed) return 0;
  persistState();
  void syncReminderAlerts();
  void syncNativeLocationAlerts().catch(() => {});
  render();
  const origin = source === 'alarm-or-widget' ? 'dal dispositivo' : 'dal widget';
  toast(completed === 1 ? 'Promemoria completato ' + origin + '.' : completed + ' promemoria completati ' + origin + '.');
  return completed;
}
function handleAction(action, target) {
  if (action === 'share-note') {
    const doc = documentById(target.dataset.id);
    if (!doc || doc.type !== 'Nota') { toast('Nota non disponibile.'); return; }
    const text = '# ' + doc.title + '\n\n' + String(doc.excerpt || '') + '\n\nSalvata in Personal AI il ' + String(doc.date || DEMO_TODAY) + '.';
    if (navigator.share) void navigator.share({ title: doc.title, text }).catch(() => {});
    else toast('La condivisione richiede il menu Condividi di iOS.');
    return;
  }
  if (action === 'event-edit') {
    const day = target.dataset.date;
    const item = events[day]?.[Number(target.dataset.index)];
    if (item?.origin === 'manual') openEventModal(day, item);
    return;
  }
  if (action === 'event-delete' && editingCalendarEvent) {
    showModal('<h2 id="modal-title">Eliminare l’evento?</h2><p>' + esc(editingCalendarEvent.item.title) +
      '</p><div class="modal-actions"><button class="btn" data-action="close-modal">Annulla</button><button class="btn btn-primary" data-action="event-delete-confirm">Elimina evento</button></div>');
    return;
  }
  if (action === 'event-delete-confirm' && editingCalendarEvent) {
    const { day, item } = editingCalendarEvent;
    events[day] = (events[day] || []).filter(entry => entry !== item);
    editingCalendarEvent = null;
    closeModal();
    render();
    return;
  }
  if(action==="export-metadata"){void exportMetadata();return;}
  if(action==="task-edit"){openTaskModal(target.dataset.id);return;}
  if(action==="edit-note"){openNoteEditModal(target.dataset.id);return;}
  if(action==="task-list-open"){state.taskListView=target.dataset.view||'overview';state.screen='tasks';render();return;}
  if(action==="task-overview"){state.taskListView='overview';render();return;}
  if(action==="add-list"){openTaskListModal();return;}
  if(action==="task-flag"){const task=state.tasks.find(item=>String(item.id)===String(target.dataset.id));if(task){task.flagged=!task.flagged;persistState();render();}return;}
  if(action==="task-delete"){const task=state.tasks.find(item=>String(item.id)===String(target.dataset.id));if(task)showModal('<h2 id="modal-title">Eliminare il promemoria?</h2><p class="modal-intro">'+esc(task.title)+' verrà rimosso da Promemoria e dalle raccolte Apple collegate.</p><div class="modal-actions"><button class="btn" data-action="close-modal">Annulla</button><button class="btn btn-danger" data-action="task-delete-confirm" data-id="'+esc(task.id)+'">Elimina</button></div>');return;}
  if(action==="task-delete-confirm"){const task=state.tasks.find(item=>String(item.id)===String(target.dataset.id));if(task){cancelReminderAlert(task.id);state.tasks=state.tasks.filter(item=>item!==task);persistState();closeModal();render();toast('Promemoria eliminato.');}return;}
  if(action==="show-notes"){state.archiveFilter='Note';state.archiveQuery='';state.screen='archive';render();return;}
  if(action==="task-defer"){const task=state.tasks.find(t=>String(t.id)===String(target.dataset.id));if(task){task.due=dateIsoOffset(task.due<DEMO_TODAY?DEMO_TODAY:task.due,1);task.hasDue=true;persistState();cancelReminderAlert(task.id);if(task.notificationActive)void scheduleTaskAlert(task,{askPermission:false});render();toast("Spostata al giorno successivo.");}return;}
  switch (action) {
    case "delete-doc": {
      const doc = documentById(target.dataset.id);
      if (!doc) { toast("Il file non è più presente nell’Archivio."); break; }
      showModal('<div class="modal-kicker">' + icon('alert') + ' Eliminazione file</div><h2 id="modal-title">Eliminare questo file?</h2><p class="modal-intro"><strong>' + esc(doc.title) + '</strong>, gli allegati locali e le attività collegate verranno rimossi dall’Archivio. L’operazione non si può annullare.</p><div class="modal-actions"><button class="btn" data-action="doc-open" data-id="' + esc(doc.id) + '">Annulla</button><button class="btn btn-danger" data-action="delete-doc-confirm" data-id="' + esc(doc.id) + '">Elimina file</button></div>');
      break;
    }
    case "delete-doc-confirm": {
      const doc = documentById(target.dataset.id);
      if (!doc) { closeModal(); toast("Il file non è più presente nell’Archivio."); break; }
      removeArchiveDocuments([doc]);
      closeModal(); state.screen = "archive"; render();
      toast("File eliminato dall’Archivio.");
      break;
    }
    case "archive-clear":
      showModal('<div class="modal-kicker">'+icon('alert')+' Eliminazione definitiva</div><h2 id="modal-title">Svuotare l’archivio?</h2><p class="modal-intro">Verranno rimossi ' + state.documents.length + ' elementi, gli avvisi collegati e gli eventi dimostrativi del calendario. Eventi manuali e attività indipendenti restano. Questa azione non si può annullare.</p><div class="modal-actions"><button class="btn" data-action="close-modal">Annulla</button><button class="btn btn-danger" data-action="archive-clear-confirm">Sì, svuota tutto</button></div>');
      break;
    case "archive-clear-confirm": {
      const count = state.documents.length;
      removeArchiveDocuments([...state.documents]);
      state.archiveFilter = 'Tutti'; state.archiveQuery = '';
      closeModal(); render(); toast(count ? 'Archivio svuotato.' : 'L’archivio era già vuoto.');
      break;
    }
    case "archive-auto-clean-toggle":
      if (state.settings.archiveAutoClean) { state.settings.archiveAutoClean = false; persistState(); showSettingDetail('archive'); toast('Pulizia automatica disattivata.'); }
      else showModal('<div class="modal-kicker">'+icon('archive')+' Conferma pulizia</div><h2 id="modal-title">Attivare la pulizia automatica?</h2><p class="modal-intro">Saranno eliminati automaticamente gli elementi più vecchi di ' + retentionDays() + ' giorni, inclusi allegati e promemoria collegati.</p><div class="modal-actions"><button class="btn" data-action="settings-detail" data-setting="archive">Annulla</button><button class="btn btn-danger" data-action="archive-auto-clean-confirm">Attiva pulizia</button></div>');
      break;
    case "archive-auto-clean-confirm":
      state.settings.archiveAutoClean = true; cleanArchiveByRetention(); persistState(); showSettingDetail('archive'); toast('Pulizia automatica attivata.');
      break;
    case "location-configure": {
      const task = state.tasks.find(item => String(item.id) === String(target.dataset.id));
      if (task) openLocationSearch(task.id, task.placeQuery || task.place || '');
      break;
    }
    case "location-search":
      openLocationSearch();
      break;
    case "place-search":
      openLocationSearch(null, '');
      break;
    case "location-search-nearby":
      void searchNearbyPlaces();
      break;
    case "location-consent-accept":
      closeModal();
      void startLocationMonitoring();
      break;
    case "location-select":
      selectLocationCandidate(target.dataset.index);
      break;
    case "location-save":
      saveEditedPlace();
      break;
    case "place-search-open":
      openLocationSearch(null, document.querySelector('#place-form [name="address"]')?.value || '');
      break;
    case "message-sources": {
      const m = state.messages.filter((x) => x.role === "ai").at(-1);
      if (m) m.sourceExpanded = true;
      render();
      break;
    }
    case "theme":
      state.dark = !state.dark;
      document.body.classList.toggle("dark", state.dark);
      try {
        localStorage.setItem("personalai-theme", state.dark ? "dark" : "light");
      } catch {
      }
      if (state.screen === "profile") render();
      else updateNav();
      break;
    case "notify-choice": {
      const t = state.tasks.find((x) => String(x.id) === String(target.dataset.id));
      if (t) {
        t.notificationType = target.dataset.channel === "none" ? void 0 : target.dataset.channel;
        t.notificationActive = target.dataset.channel !== "none";
        persistState();
        render();
        animateDestination("tasks");
        toast("Preferenza avviso salvata.");
      }
      break;
    }
    case "reminder-details":
      openReminderDetails(target.dataset.id, target.dataset.mode || "date");
      break;
    case "voice":
      if (suppressVoiceClick) {
        suppressVoiceClick = false;
        break;
      }
      if (homeRecognition) stopHomeVoice();
      else startHomeVoice(true);
      break;
    case "photo":
      openPhotoModal();
      break;
    case "attach":
      document.getElementById("file-input").click();
      break;
    case "select-photo":
      closeModal();
      document.getElementById("photo-input").click();
      break;
    case "add-note":
      openNoteModal();
      break;
    case "add-task":
      openTaskModal();
      break;
    case "add-place":
      openPlaceModal();
      break;
    case "toggle-task":
      toggleTask(target.dataset.id);
      break;
    case "set-location-radius": {
      const radius = Number(target.dataset.radius);
      if (!availableLocationRadii().some(([meters]) => meters === radius)) break;
      state.settings.locationRadiusMeters = radius;
      persistState();
      void syncNativeLocationAlerts().catch(() => {});
      render('preserve');
      toast('Raggio predefinito: ' + (radius >= 1000 ? String((radius / 1000).toLocaleString('it-IT')) + ' km.' : radius + ' m.'));
      break;
    }
    case "setting-toggle": {
      const key = target.dataset.setting;
      if (["imageExtraction", "galleryConnected"].includes(key)) {
        if (state.settings[key]) {
          state.settings[key] = false;
          if (key === "galleryConnected") state.consents.gallery = false;
          if (key === "imageExtraction") state.consents.imageExtraction = false;
          persistState();
          render();
          toast("Consenso revocato.");
        } else if (key === "galleryConnected" && state.consents.gallery) {
          state.settings.galleryConnected = true;
          persistState();
          render();
          document.getElementById("gallery-input").click();
        } else showConsentModal(key === "galleryConnected" ? "gallery" : "imageExtraction");
        break;
      }
      state.settings[key] = !state.settings[key];
      persistState();
      if (["insuranceAlerts", "reminders", "daily"].includes(key)) render();
      else target.setAttribute("aria-checked", String(state.settings[key]));
      toast(state.settings[key] ? "Preferenza attivata." : "Preferenza disattivata.");
      break;
    }
    case "consent-accept": {
      const feature = target.dataset.feature;
      if (feature === "gallery") {
        state.consents.gallery = true;
        state.settings.galleryConnected = true;
        persistState();
        closeModal();
        render();
        document.getElementById("gallery-input").click();
      } else {
        state.consents.imageExtraction = true;
        state.settings.imageExtraction = true;
        persistState();
        closeModal();
        render();
        toast("Estrazione dimostrativa attivata per le foto selezionate.");
      }
      break;
    }
    case "archive-filter":
      state.archiveFilter = target.dataset.filter;
      render();
      break;
    case "task-filter":
      state.taskFilter = target.dataset.filter;
      state.taskListView = ({oggi:'smart:today',prossime:'smart:scheduled','da-fare':'smart:all',completate:'smart:all','in-ritardo':'smart:today',ricorrenti:'smart:all'})[target.dataset.filter] || 'smart:all';
      render();
      break;
    case "show-added-task":
      state.taskHighlightId = target.dataset.id;
      state.taskHighlightPending = true;
      state.taskFilter = "da-fare";
      state.taskListView = 'smart:all';
      state.screen = "tasks";
      render();
      break;
    case "doc-open":
      openDocModal(target.dataset.id);
      break;
    case "edit-photo-info":
      openPhotoInfoModal(target.dataset.id);
      break;
    case "prompt":
      runSearch(target.dataset.query);
      break;
    case "fill-command": {
      const box = document.querySelector("#ask-form textarea");
      if (box) {
        box.value = target.dataset.command || "";
        box.focus();
      }
      break;
    }
    case "open-search":
      state.searchQuery = "";
      state.screen = "search";
      render();
      document.querySelector("#search-form input")?.focus();
      break;
    case "external-provider":
      toggleExternalProvider(target.dataset.provider);
      break;
    case "copy-external-query":
      copyExternalQuery(target.dataset.query || state.externalQuery);
      break;
    case "download-external-brief":
      downloadExternalBrief(target.dataset.query || state.externalQuery, target.dataset.sites || "", String(target.dataset.providers || "").split("|").filter(Boolean));
      break;
    case "external-clear":
      state.externalMessages = [];
      state.externalQuery = "";
      state.externalRan = false;
      persistState();
      render();
      break;
    case "go-date":
      state.selectedDate = target.dataset.date;
      state.calendarMonth = isoDate(new Date(dateObj(state.selectedDate).getFullYear(), dateObj(state.selectedDate).getMonth(), 1, 12));
      state.screen = "calendar";
      render();
      break;
    case "voice-example": {
      const box = document.getElementById("voice-transcript");
      if (box) {
        box.value = target.dataset.text;
        box.focus();
      }
      break;
    }
    case "dictate":
      startDictation();
      break;
    case "calendar-nav": {
      let d = dateObj(state.selectedDate);
      const n = Number(target.dataset.dir);
      if (state.calendarView === "month") {
        d = new Date(d.getFullYear(), d.getMonth() + n, 1, 12);
        state.calendarMonth = isoDate(d);
        state.selectedDate = isoDate(d);
      } else {
        d.setDate(d.getDate() + n * (state.calendarView === "week" ? 7 : 1));
        state.selectedDate = isoDate(d);
        state.calendarMonth = isoDate(new Date(d.getFullYear(), d.getMonth(), 1, 12));
      }
      render();
      break;
    }
    case "calendar-view":
      state.calendarView = target.dataset.view;
      render();
      break;
    case "select-date":
      state.selectedDate = target.dataset.date;
      state.calendarMonth = isoDate(new Date(dateObj(state.selectedDate).getFullYear(), dateObj(state.selectedDate).getMonth(), 1, 12));
      render();
      break;
    case "place-toggle": {
      const p = state.places.find((x) => x.id === Number(target.dataset.id));
      if (p) {
        p.active = !p.active;
        persistState();
        render();
        toast(p.active ? "Promemoria di luogo attivato." : "Promemoria di luogo messo in pausa.");
      }
      break;
    }
    case "place-menu": {
      const place = state.places.find(item => String(item.id) === String(target.dataset.id));
      if (place) openLocationSearch(null, hasPlaceCoordinates(place) ? "" : place.name, place);
      break;
    }
    case "quick-add":
      openQuickAdd();
      break;
    case "quick-task":
      closeModal();
      openTaskModal();
      break;
    case "quick-voice":
      closeModal();
      openVoiceModal();
      break;
    case "quick-file":
      closeModal();
      document.getElementById("file-input").click();
      break;
    case "restart-setup":
      state.setupComplete = false;
      state.screen = "setup";
      render();
      break;
    case "close-modal":
      closeModal();
      break;
    case "record-toggle":
      toggleRecording(target);
      break;
    case "ask-about-doc": {
      const d = documentById(target.dataset.id);
      closeModal();
      runSearch(d.title);
      break;
    }
    case "settings-detail":
      showSettingDetail(target.dataset.setting);
      break;
    case "edit-profile":
      toast("Modifica profilo nella configurazione iniziale.");
      break;
    case "plan-info":
      toast("Stai esplorando un prototipo locale.");
      break;
    case "add-event":
      openEventModal();
      break;
    default:
      break;
  }
}
function toggleRecording(button) {
  const orb = document.getElementById("record-orb");
  const time = document.getElementById("record-time");
  const caption = document.getElementById("record-caption");
  const wave = document.getElementById("waveform");
  if (!state.recording) {
    state.recording = true;
    state.recordingSeconds = 0;
    orb.classList.add("is-recording");
    caption.textContent = "Registrazione dimostrativa in corso";
    wave.classList.add("is-active");
    button.innerHTML = icon("check") + " Termina appunto";
    recordTimer = setInterval(() => {
      state.recordingSeconds++;
      const m = String(Math.floor(state.recordingSeconds / 60)).padStart(2, "0");
      const s = String(state.recordingSeconds % 60).padStart(2, "0");
      const node = document.getElementById("record-time");
      if (node) node.textContent = m + ":" + s;
    }, 1e3);
  } else {
    clearInterval(recordTimer);
    state.recording = false;
    const elapsed = state.recordingSeconds;
    closeModal();
    const d = { id: "voice-" + Date.now(), title: "Appunto vocale \xB7 " + cap(fmt(DEMO_TODAY, { day: "numeric", month: "short" })), type: "Audio", category: "Audio", date: DEMO_TODAY, source: "Registrazione dimostrativa", kind: "paper-blue", stamp: "AUDIO", excerpt: "Appunto vocale di " + elapsed + " secondi. La trascrizione e il riconoscimento vocale non sono attivi in questo prototipo.", size: "0:" + String(elapsed).padStart(2, "0") };
    state.documents.unshift(d);
    toast("Appunto vocale aggiunto all\u2019archivio demo.");
    if (state.screen === "archive") render();
  }
}
async function exportMetadata(){const blob=new Blob([JSON.stringify({format:'personal-ai-metadata',version:1,exportedAt:new Date().toISOString(),data:buildSavedState()},null,2)],{type:'application/json'});if(window.PersonalAINative?.shareBlob){await window.PersonalAINative.shareBlob(blob,'Personal-AI-dati.json');return;}const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='Personal-AI-dati.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function showSettingDetail(key) {
 if(key==='export'){showModal('<h2 id="modal-title">Esporta i tuoi dati</h2><p class="modal-intro">Scarica note, attività, testo dei documenti e preferenze in formato JSON. Gli originali di foto e allegati restano separati: esportali dal dettaglio del documento.</p><div class="modal-actions"><button class="btn" data-action="close-modal">Chiudi</button><button class="btn btn-primary" data-action="export-metadata">Scarica dati JSON</button></div>');return;}
 if(key==='archive'){showModal('<div class="modal-kicker">'+icon('archive')+' Conservazione</div><h2 id="modal-title">Gestisci archivio</h2><p class="modal-intro">Puoi svuotarlo subito oppure impostare una pulizia automatica in base alla data di salvataggio. La pulizia automatica è disattivata finché non la abiliti.</p><div class="setting-row"><span class="setting-copy"><strong>Pulisci automaticamente</strong><small>Elimina contenuti più vecchi del periodo scelto.</small></span><button class="switch" role="switch" aria-checked="'+state.settings.archiveAutoClean+'" aria-label="Pulizia automatica" data-action="archive-auto-clean-toggle"></button></div><label class="form-field"><span>Conserva per</span><select id="archive-retention"><option value="1" '+(retentionDays()===1?'selected':'')+'>1 giorno</option><option value="7" '+(retentionDays()===7?'selected':'')+'>1 settimana</option><option value="30" '+(retentionDays()===30?'selected':'')+'>1 mese</option><option value="365" '+(retentionDays()===365?'selected':'')+'>1 anno</option></select></label><p class="form-help">La cancellazione rimuove anche gli avvisi collegati e gli allegati locali quando il dispositivo lo consente.</p><div class="modal-actions"><button class="btn btn-danger" data-action="archive-clear">Svuota archivio</button><button class="btn btn-primary" data-action="close-modal">Fine</button></div>');return;}
  const title = key === "privacy" ? "Privacy e dati" : key === "archive" ? "Gestione archivio" : key === "export" ? "Esporta i tuoi dati" : "Account e accesso";
  const copy = key === "privacy" ? "Questa demo non invia dati ad alcun servizio. In un prodotto reale, qui troveresti controlli trasparenti su conservazione, permessi e cancellazione." : key === "archive" ? "Nel prototipo ci sono " + state.documents.length + " elementi di esempio. Puoi aggiungere file dal dispositivo; restano in questa sessione e non sono caricati." : key === "export" ? "La funzione di esportazione non \xE8 collegata. I dati dimostrativi vengono gestiti solo nell\u2019interfaccia locale." : "Il profilo \xE8 un esempio. Nessun account o accesso \xE8 collegato.";
  showModal('<div class="modal-kicker">' + icon("shield") + ' Il tuo spazio</div><h2 id="modal-title">' + title + '</h2><p class="modal-intro">' + copy + '</p><div class="preview-excerpt">' + icon("info") + ' &nbsp;Questa interazione \xE8 informativa e dimostrativa. Non avvia trasferimenti o collegamenti esterni.</div><div class="modal-actions"><button class="btn btn-primary" data-action="close-modal">Ho capito</button></div>');
}
const baseHandleAction = handleAction;
handleAction = function(action, target) {
  if (action === "insurance-select") {
    selectInsuranceDocument(target.dataset.id);
    return;
  }
  if (action === "test-device-notification") {
    void testDeviceNotification().catch(() => toast("Non riesco a inviare la notifica di prova. Riprova."));
    return;
  }
  if (action === "test-device-alarm") {
    void testDeviceAlarm();
    return;
  }
  if (action === "notify-choice") {
    const task = state.tasks.find((item) => String(item.id) === String(target.dataset.id));
    if (!task) return;
    if (task.locationTrigger) {
      task.notificationType = target.dataset.channel === "none" ? void 0 : target.dataset.channel;
      task.notificationActive = target.dataset.channel !== "none";
      task.awaitingNotificationChoice = false;
      persistState();
      render("preserve");
      if (task.notificationActive) {
        if (hasPlaceCoordinates(task)) void startLocationMonitoring(task);
        else openLocationSearch(task.id, task.placeQuery || task.place || "");
      }
      return;
    }
    task.notificationType = target.dataset.channel === "none" ? void 0 : target.dataset.channel;
    task.notificationActive = target.dataset.channel !== "none";
    task.awaitingNotificationChoice = false;
    persistState();
    state.chatStatus = task.notificationActive ? "Sto preparando il tuo avviso\u2026" : "Avviso disattivato";
    render("preserve");
    if (task.notificationActive) void scheduleTaskAlert(task);
    else cancelReminderAlert(task.id);
    return;
  }
  if (action === "setting-toggle" && target.dataset.setting === "locationReminders") {
    if (state.settings.locationReminders) {
      state.settings.locationReminders = false;
      if (locationWatchId !== null && navigator.geolocation) navigator.geolocation.clearWatch(locationWatchId);
      locationWatchId = null;
      persistState(); render(); toast("Promemoria di prossimità in pausa.");
    } else showModal('<div class="modal-kicker">'+icon('map-pin')+' Posizione del dispositivo</div><h2 id="modal-title">Attivare i promemoria di prossimità?</h2><p class="modal-intro">La posizione viene usata solo per confrontarla con i luoghi che hai scelto. Il prototipo la controlla mentre è aperto; non carica né conserva la tua posizione attuale.</p><div class="modal-actions"><button class="btn" data-action="close-modal">Non ora</button><button class="btn btn-primary" data-action="location-consent-accept">Consenti e attiva</button></div>');
    return;
  }
  if (action === "toggle-task") {
    const task = state.tasks.find((item) => String(item.id) === String(target.dataset.id));
    baseHandleAction(action, target);
    if (task) {
      if (task.done) cancelReminderAlert(task.id);
      else if (!task.locationTrigger) void scheduleTaskAlert(task, { askPermission: false });
    }
    return;
  }
  if (action === "setting-toggle" && ["reminders", "insuranceAlerts"].includes(target.dataset.setting)) {
    baseHandleAction(action, target);
    if (state.settings[target.dataset.setting]) void authorizeAndSyncAlerts();
    else syncReminderAlerts();
    return;
  }
  return baseHandleAction(action, target);
};
document.addEventListener("pointerdown", beginVoiceGesture);
document.addEventListener("pointermove", moveVoiceGesture);
document.addEventListener("pointerup", endVoiceGesture);
document.addEventListener("pointercancel", endVoiceGesture);
document.addEventListener("click", (event) => {
  const go = event.target.closest("[data-go]");
  if (go) {
    event.preventDefault();
    state.screen = go.dataset.go;
    render();
    return;
  }
  const action = event.target.closest("[data-action]");
  if (action) handleAction(action.dataset.action, action);
});
document.addEventListener("submit", async (event) => {
  const form = event.target;
  if (form.dataset.form === 'place-search') {
    event.preventDefault();
    clearTimeout(locationSearchTimer);
    const query = String(new FormData(form).get('query') || '').trim();
    if (query.length < 2) { toast('Scrivi almeno due caratteri per cercare.'); return; }
    await searchLocationCandidates(query);
    return;
  }
  if (form.dataset.form === "photo-title") {
    event.preventDefault();
    const doc = documentById(form.dataset.id);
    const title = String(new FormData(form).get("title") || "").trim();
    if (!doc || !title) return;
    doc.displayName = title;
    persistState();
    toast('Nome salvato. Puoi ritrovare il file chiedendo “mostrami ' + title + '”.');
    return;
  }
  if (form.id === "ask-form") {
    event.preventDefault();
    const value = new FormData(form).get("question");
    if (String(value || "").trim()) sendChatMessage(String(value), "text");
    return;
  }
  if (form.id === "search-form") {
    event.preventDefault();
    runSearch(new FormData(form).get("query") || "");
    return;
  }
  if (form.id === "external-search-form") {
    event.preventDefault();
    const fd = new FormData(form);
    runExternalSearch(fd.get("query"), document.getElementById("external-sites")?.value || "");
    return;
  }
  if (form.dataset.form === "setup") {
    event.preventDefault();
    const fd = new FormData(form);
    state.profileName = String(fd.get("name")).trim() || "Marta";
    state.timezone = String(fd.get("timezone") || "Europe/Rome");
    state.settings.notificationChannel = String(fd.get("channel") || "push");
    DEMO_TODAY = dateTodayForTimezone(state.timezone);
    state.selectedDate = DEMO_TODAY;
    state.calendarMonth = DEMO_TODAY.slice(0, 7) + "-01";
    state.settings.digestTime = String(fd.get("digest") || "08:00");
    state.settings.insuranceAlerts = fd.get("insurance") === "on";
    state.consents.gallery = fd.get("gallery-consent") === "on";
    state.settings.galleryConnected = false;
    state.setupComplete = true;
    state.screen = "home";
    persistState();
    render();
    if (state.settings.insuranceAlerts) void authorizeAndSyncAlerts();
    toast("Configurazione salvata in questo browser.");
    return;
  }
  if (form.dataset.form === "note") {
    event.preventDefault();
    const fd = new FormData(form);
    const data = { title: String(fd.get("title")).trim(), content: String(fd.get("content") || "").trim(), notify: fd.get("notify") === "on", date: String(fd.get("date") || DEMO_TODAY), time: String(fd.get("time") || "09:00"), place: String(fd.get("place") || "").trim(), channel: String(fd.get("channel") || state.settings.notificationChannel), lead: Number(fd.get("lead") || 0) };
    closeModal();
    const locationText = [data.title, data.content].filter(Boolean).join(', ');
    if (window.PersonalAIIntent?.extractLocationCue(locationText)) {
      const note = saveNoteRecord({ ...data, notify: false }, 'Nota manuale');
      sendChatMessage(locationText, 'text', { sourceDocumentId: note.id, channel: data.notify ? data.channel : undefined });
    } else saveNoteRecord(data, 'Nota manuale');
    return;
  }
  if (form.dataset.form === 'note-edit') {
    event.preventDefault();
    const fd = new FormData(form);
    const doc = documentById(form.dataset.id);
    if (!doc) { toast('La nota non è più presente.'); return; }
    doc.title = String(fd.get('title') || '').trim();
    doc.displayName = doc.title;
    doc.notes = String(fd.get('content') || '').trim();
    doc.excerpt = doc.notes || doc.title;
    for (const task of state.tasks.filter(item => String(item.sourceDocumentId) === String(doc.id))) task.description = doc.notes || 'Promemoria collegato a una nota.';
    persistState();
    closeModal();
    state.screen = 'archive';
    render();
    toast('Nota e promemoria collegato aggiornati.');
    return;
  }
  if (form.dataset.form === 'task-list') {
    event.preventDefault();
    const name = String(new FormData(form).get('name') || '').trim();
    if (!name) return;
    const existing = reminderListNames().find(item => item.toLocaleLowerCase('it-IT') === name.toLocaleLowerCase('it-IT'));
    if (existing) { toast('Esiste già un elenco con questo nome.'); return; }
    state.taskLists = [...new Set([...(state.taskLists || []), name])];
    state.taskListView = 'list:' + name;
    state.screen = 'tasks';
    persistState();
    closeModal();
    render();
    toast('Elenco creato.');
    return;
  }
  if (form.dataset.form === 'quick-task') {
    event.preventDefault();
    const title = String(new FormData(form).get('title') || '').trim();
    if (!title) return;
    const category = String(form.dataset.category || 'Personale');
    const hasDue = ['smart:today', 'smart:scheduled'].includes(form.dataset.view);
    const task = { id: Date.now(), title, description: '', due: DEMO_TODAY, hasDue, time: 'Senza orario', category, priority: hasDue ? 'Programmata' : 'Da fare', recurring: false, done: false, flagged: form.dataset.view === 'smart:flagged', notificationActive: false };
    state.tasks.unshift(task);
    persistState();
    render();
    toast('Promemoria aggiunto.');
    return;
  }
  if (form.dataset.form === "voice") {
    event.preventDefault();
    const transcript = String(new FormData(form).get("transcript") || "").trim();
    closeModal();
    sendChatMessage(transcript, "voice");
    return;
  }
  if (form.dataset.form === "photo-info") {
    event.preventDefault();
    const fd = new FormData(form);
    const doc = documentById(form.dataset.id);
    if (!doc) return;
    doc.title = String(fd.get("title")).trim();
    doc.displayName = doc.title;
    const notesValue = fd.get("notes");
    doc.notes = String(notesValue !== null ? notesValue : (fd.get("excerpt") ?? doc.notes ?? "")).trim();
    doc.category = String(fd.get("category") || doc.category || "Documenti");
    doc.documentType = String(fd.get("documentType") || photoDocumentType(doc));
    for (const key of (window.PersonalAIOCR?.fieldKeys || [])) {
      const value = fd.get("structured_" + key);
      if (value !== null) doc[key] = String(value).trim();
      else if (fd.get(key) !== null) doc[key] = String(fd.get(key)).trim();
    }
    const readStructured = (key) => String(fd.get("structured_" + key) ?? fd.get(key) ?? doc[key] ?? "").trim();
    for (const key of ["make","model","plate","policyNumber","policyholder","policyholderTaxCode","insurer","insuranceType","startDate","premium"]) doc[key] = readStructured(key);
    doc.vehicle = [doc.make, doc.model].filter(Boolean).join(" ") || void 0;
    if (doc.documentType === "identity") {
      doc.isIdentity = true;
      doc.title = doc.title || "Carta d’identità";
    }
    const expiry = String(fd.get("structured_expiryDate") ?? fd.get("expiry") ?? (doc.documentType === "identity" ? doc.identityExpiryDate : doc.documentType === "contract" ? doc.contractEndDate : doc.documentType === "invoice" ? doc.dueDate : doc.expiryDate) ?? "");
    if (expiry) doc.expiryDate = expiry;
    else delete doc.expiryDate;
    const extractedSummary = (window.PersonalAIOCR?.fieldKeys || []).map(key => doc[key] ? ((window.PersonalAIOCR.fieldLabels || {})[key] || key) + ": " + doc[key] : "").filter(Boolean).join(" · ");
    doc.excerpt = [extractedSummary, doc.notes, doc.ocrText].filter(Boolean).join(" · ").slice(0, 6000);
    const manuallyIdentifiedInsurance = !!(doc.policyNumber || doc.insurer || doc.insuranceType);
    if (manuallyIdentifiedInsurance) {
      if (!/assicur|polizz/i.test(doc.title + " " + doc.excerpt)) doc.title = "Polizza \xB7 " + doc.title;
      if (doc.category === "Fotografie") doc.category = "Veicoli";
      doc.excerpt = [doc.excerpt, doc.insurer, doc.insuranceType, doc.policyNumber ? "Polizza " + doc.policyNumber : "", doc.vehicle, doc.plate ? "Targa " + doc.plate : "", doc.expiryDate ? "Scadenza " + doc.expiryDate : ""].filter(Boolean).join(" \xB7 ").slice(0, 6e3);
    }
    doc.reviewRequired = false;
    doc.extractionReviewed = true; doc.expiryReviewRequired=false; delete doc.ocrConflicts; delete doc.reviewFields;
    const notify = fd.get("notify") === "on";
    let reminder = state.tasks.find((t) => t.sourceDocumentId === doc.id && !t.done);
    if (notify && expiry) {
      if (!reminder) {
        reminder = { id: Date.now() + 1, done: false, recurring: false, sourceDocumentId: doc.id };
        state.tasks.unshift(reminder);
      }
      Object.assign(reminder, { title: doc.title, description: doc.excerpt || "Promemoria dalla foto salvata.", due: expiry, time: String(fd.get("time") || "09:00"), place: String(fd.get("place") || "").trim(), category: doc.category, priority: "Promemoria", notificationType: String(fd.get("channel") || state.settings.notificationChannel), notificationActive: true });
      void scheduleTaskAlert(reminder);
    } else {
      for (const removed of state.tasks.filter((t) => t.sourceDocumentId === doc.id && !t.done)) cancelReminderAlert(removed.id);
      state.tasks = state.tasks.filter((t) => t.sourceDocumentId !== doc.id || t.done);
    }
    persistState();
    if (manuallyIdentifiedInsurance && state.settings.insuranceAlerts) syncReminderAlerts();
    closeModal();
    state.screen = "archive";
    render();
    toast("Informazioni della foto aggiornate.");
    return;
  }
  if (form.dataset.form === "photo") {
    event.preventDefault();
    await savePhotoRecord(form);
    return;
  }
  if (form.dataset.form === "reminder-details") {
    event.preventDefault();
    const t = state.tasks.find((x) => String(x.id) === String(form.dataset.id));
    if (t) {
      const fd = new FormData(form);
      if (form.dataset.mode === "place") t.place = String(fd.get("place") || "").trim();
      else {
        t.due = String(fd.get("date") || t.due);
        t.time = String(fd.get("time") || "Senza orario");
      }
      persistState();
      closeModal();
      state.screen = "home";
      state.chatStatus = "Promemoria aggiornato";
      render("preserve");
      if (t.notificationActive && t.notificationType) void scheduleTaskAlert(t);
    }
    return;
  }
  if(form.dataset.form==='task'){
   event.preventDefault();const fd=new FormData(form);let task=state.tasks.find(t=>String(t.id)===String(form.dataset.id));
   const channel=String(fd.get('channel')||'none');const time=String(fd.get('time')||'');
   if(channel!=='none'&&(!fd.get('date')||!/^\d{2}:\d{2}$/.test(time))){toast('Scegli giorno e ora per attivare l’avviso.');return;}
   if(!task){task={id:Date.now(),done:false};state.tasks.unshift(task);}
   const hasDue=Boolean(fd.get('date'));
   Object.assign(task,{title:String(fd.get('title')||'').trim(),description:String(fd.get('description')||'').trim()||'Da ricordare.',due:String(fd.get('date')||DEMO_TODAY),hasDue,time:time||'Senza orario',category:String(fd.get('category')||'Personale'),place:String(fd.get('place')||'').trim(),priority:hasDue?'Programmata':'Da fare',recurrence:String(fd.get('recurrence')||''),recurring:!!fd.get('recurrence'),lead:Math.max(0,Number(fd.get('lead')||0)),notificationType:channel==='none'?undefined:channel,notificationActive:channel!=='none',awaitingNotificationChoice:false,flagged:fd.get('flagged')==='on'});
   if(state.taskListView==='overview')state.taskListView='smart:all';
   else if(state.taskListView.startsWith('list:'))state.taskListView='list:'+task.category;
   persistState();cancelReminderAlert(task.id);if(task.notificationActive)void scheduleTaskAlert(task);closeModal();state.screen='tasks';state.taskFilter='da-fare';render();toast('Promemoria salvato.');return;
  }
  if (form.dataset.form === "place") {
    event.preventDefault();
    const fd = new FormData(form);
    state.places.push({ id: Date.now(), name: String(fd.get("name")).trim(), address: String(fd.get("address") || "").trim() || "Indirizzo da aggiungere", kind: "pin", reminder: "Quando ti avvicini", note: String(fd.get("note") || "").trim() || "Il tuo promemoria", active: true });
    persistState();
    closeModal();
    state.screen = "places";
    render();
    toast("Luogo aggiunto e salvato.");
    return;
  }
  if (form.dataset.form === "event") {
    event.preventDefault();
    const fd = new FormData(form);
    const date = String(fd.get("date"));
    const previous = editingCalendarEvent;
    const title = String(fd.get('title') || '').trim();
    if (!title) return;
    if (previous && !events[previous.day]?.includes(previous.item)) {
      toast('L’evento è cambiato. Riaprilo prima di salvarlo.');
      return;
    }
    const allDay = fd.get('allDay') === 'on';
    const time = allDay ? 'Tutto il giorno' : String(fd.get('time'));
    const sourceDocumentId = fd.get('sourceDocumentId') === null ? previous?.item.sourceDocumentId : String(fd.get('sourceDocumentId') || '') || undefined;
    const entry = { ...previous?.item, time, title, allDay, origin: 'manual', sourceDocumentId,
      notes: String(fd.get('notes') || ''), place: String(fd.get('place') || '').trim(),
      color: previous?.item.color || 'green' };
    if (previous) {
      if (previous.day !== date || previous.item.time !== time || Boolean(previous.item.allDay) !== allDay) {
        if (entry.end > entry.start && entry.allDay === previous.item.allDay) {
          if (allDay) entry.days = Math.max(1, Math.round((entry.end - entry.start) / 86400000));
          else entry.durationMs = entry.end - entry.start;
        }
        delete entry.start;
        delete entry.end;
      }
      events[previous.day] = events[previous.day].filter(item => item !== previous.item);
    }
    editingCalendarEvent = null;
    (events[date] ||= []).push(entry);
    persistState();
    state.selectedDate = date;
    state.calendarMonth = isoDate(new Date(dateObj(date).getFullYear(), dateObj(date).getMonth(), 1, 12));
    closeModal();
    state.screen = "calendar";
    render();
    toast(previous ? "Evento aggiornato." : "Evento aggiunto al calendario.");
  }
});
document.addEventListener("input", (event) => {
  if (event.target.id === "archive-search") {
    state.archiveQuery = event.target.value;
    const docs = filteredDocuments();
    const grid = document.getElementById("archive-grid");
    if (grid) grid.innerHTML = docs.length ? docs.map(renderDocCard).join("") : '<div class="list-empty card" style="grid-column:1/-1">' + icon("search") + "Non ho trovato nulla. Prova con un\u2019altra parola.</div>";
    const count = document.getElementById("archive-count");
    if (count) count.textContent = docs.length + " elementi nel tuo archivio";
    grid?.querySelectorAll("[data-icon]").forEach((el) => el.innerHTML = icon(el.dataset.icon));
  }
});
document.addEventListener("change", (event) => {
  const el = event.target;
  if (el.id === 'archive-retention') {
    state.settings.archiveRetentionDays = Number(el.value) || 30;
    const removed = cleanArchiveByRetention();
    persistState();
    if (removed) { closeModal(); render(); toast(removed + ' elementi rimossi secondo il nuovo periodo.'); }
    else toast('Periodo di conservazione aggiornato.');
  }
  if (el.id === "archive-sort") {
    state.sortNewest = el.value === "newest";
    render();
  }
  if (el.id === 'saved-place-picker' && el.value) {
    const place = state.places.find(item => String(item.id) === el.value && hasPlaceCoordinates(item));
    if (place) selectLocationCandidate(null, place);
  }
  if (el.id === 'default-location-radius') {
    state.settings.locationRadiusMeters = Number(el.value);
    persistState();
    render('preserve');
    toast('Raggio predefinito aggiornato.');
  }
  if (el.id === "default-channel") {
    state.settings.notificationChannel = el.value;
    persistState();
    syncReminderAlerts();
    toast("Tipo di avviso predefinito aggiornato.");
  }
  if (el.id === "file-input" && el.files?.length) {
    addLocalDocument(el.files[0]);
    el.value = "";
  }
  if (el.id === "photo-input" && el.files?.length) {
    addLocalDocument(el.files[0], "Fotografie");
    el.value = "";
  }
  if (el.id === "gallery-input" && el.files?.length) {
    importGalleryFiles(el.files);
    el.value = "";
  }
  if (el.id === "note-notify") {
    const box = document.getElementById("note-reminder-fields");
    if (box) box.hidden = !el.checked;
    document.querySelector('#note-form [name="date"]')?.toggleAttribute("required", el.checked);
    document.querySelector('#note-form [name="time"]')?.toggleAttribute("required", el.checked);
  }
  if (el.id === "photo-notify") {
    const box = document.getElementById("photo-reminder-fields");
    if (box) box.hidden = !el.checked;
    document.querySelector('#photo-form [name="expiry"]')?.toggleAttribute("required", el.checked);
  }
  if (el.id === "edit-photo-notify") {
    const box = document.getElementById("edit-photo-reminder-fields");
    if (box) box.hidden = !el.checked;
    document.querySelector('#photo-info-form [name="expiry"]')?.toggleAttribute("required", el.checked);
  }
});
document.addEventListener("input", (event) => {
  if (event.target.matches("#ask-form textarea, #external-search-form textarea")) {
    event.target.style.height = "auto";
    event.target.style.height = Math.min(event.target.scrollHeight, 120) + "px";
  }
});
document.addEventListener("keydown", (event) => {
  if (event.target.matches("#ask-form textarea") && event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    event.target.form?.requestSubmit();
  }
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    state.screen = "external-search";
    render();
    document.querySelector("#external-search-form input")?.focus();
  }
  if (event.key === "Escape" && modal.open) {
    if (state.recording) {
      clearInterval(recordTimer);
      state.recording = false;
    }
    closeModal();
  }
});
if (window.isSecureContext && "serviceWorker" in navigator) navigator.serviceWorker.register("./service-worker.js").catch(() => {
});
window.PersonalAIApp = { state, icon, esc, fmt, cap, documentById, persistState, render, showModal, closeModal, toast, saveMedia, readMedia, dateToday: () => DEMO_TODAY, handleMessage: processHomeCommand, sendChatMessage, appendAssistantReply, syncReminderAlerts, syncNativeLocationAlerts, applyNativeAlarmCompletions, applyWidgetCompletions, documentById };
render();
syncReminderAlerts();

// Gestione tastiera iOS v2: blocca lo scroll della pagina, segue la tastiera e tiene la chat fissa.
(function chatKeyboardV2() {
  const vv = window.visualViewport;
  const root = document.documentElement;
  if (!root?.style || !window.addEventListener) return;
  const isField = (el) => !!el && el.matches && el.matches('textarea, input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]), [contenteditable=true]');
  let baseHeight = window.innerHeight;
  let raf = 0;
  let lastKey = '';
  function apply() {
    raf = 0;
    const h = Math.round(vv ? Math.min(vv.height, window.innerHeight) : window.innerHeight);
    const top = Math.round(vv ? Math.max(0, vv.offsetTop) : 0);
    const editing = isField(document.activeElement);
    if (!editing) baseHeight = Math.max(window.innerHeight, h);
    const open = editing && baseHeight - h > 120;
    const inChat = document.body.classList.contains('chat-home');
    // In chat la pagina non deve mai scorrere: iOS la sposta quando apre la tastiera.
    if (inChat && (window.scrollY || document.documentElement.scrollTop)) window.scrollTo(0, 0);
    const key = h + ':' + top + ':' + open;
    if (key === lastKey) return;
    lastKey = key;
    const history = document.getElementById('chat-history');
    const follow = history && history.scrollHeight - history.clientHeight - history.scrollTop < 120;
    root.style.setProperty('--app-viewport-height', h + 'px');
    root.style.setProperty('--app-viewport-offset-top', top + 'px');
    root.style.setProperty('--app-viewport-bottom', Math.max(0, window.innerHeight - top - h) + 'px');
    document.body.classList.toggle('keyboard-open', open);
    if (history && (follow || open)) {
      history.scrollTop = history.scrollHeight;
      setTimeout(() => { history.scrollTop = history.scrollHeight; }, 260);
    }
  }
  const schedule = () => { if (!raf) raf = requestAnimationFrame(apply); };
  if (vv) { vv.addEventListener('resize', schedule, { passive: true }); vv.addEventListener('scroll', schedule, { passive: true }); }
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('scroll', () => { if (document.body.classList.contains('chat-home') && window.scrollY) window.scrollTo(0, 0); }, { passive: true });
  document.addEventListener('focusin', (e) => { if (isField(e.target)) { schedule(); setTimeout(schedule, 120); setTimeout(schedule, 380); } });
  document.addEventListener('focusout', () => setTimeout(schedule, 60));
  // Impedisce che trascinando header o barra di scrittura si sposti tutta la pagina.
  document.addEventListener('touchmove', (e) => {
    if (!document.body.classList.contains('chat-home')) return;
    if (e.target.closest && e.target.closest('#chat-history, textarea, .modal')) return;
    e.preventDefault();
  }, { passive: false });
  // Campo di testo che cresce con il messaggio (fino a 5 righe).
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (!t.matches || !t.matches('.chat-composer textarea')) return;
    t.style.height = 'auto';
    t.style.height = Math.min(t.scrollHeight, 132) + 'px';
  });
  document.addEventListener('submit', (e) => {
    const t = e.target.querySelector && e.target.querySelector('.chat-composer textarea, textarea');
    if (e.target.id === 'ask-form' && t) setTimeout(() => { t.style.height = ''; }, 0);
  }, true);
  apply();
})();
