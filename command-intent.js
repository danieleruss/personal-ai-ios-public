'use strict';

const words = {
  alarm: ['sveglia', 'svegliami', 'mettimi la sveglia', 'imposta sveglia', 'timer', 'countdown', 'allarme'],
  reminder: ['ricordami', 'ricorda', 'avvisami', 'avvisami quando', 'notificami', 'promemoria', 'non dimenticare', 'scadenza', 'entro il'],
  event: ['appuntamento', 'appuntamenti', 'riunione', 'riunioni', 'visita', 'visite', 'evento', 'eventi', 'incontro', 'incontri', 'pranzo', 'cena', 'conferenza', 'partita', 'calendario', 'agenda'],
  task: ['da fare', 'devo', 'bisogna', 'compra', 'comprare', 'lista della spesa', 'task', 'attività', 'attivita', 'prenotare', 'pagare', 'ritirare', 'chiamare', 'completare', 'portare', 'fare'],
  note: ['nota', 'appunto', 'annota', 'appunta', 'scrivi', 'segna', 'memo', 'idea', 'ricorda che', 'tieni a mente', 'riflessione', 'spunto'],
  archive: ['archivia', 'conserva', 'metti in cartella', 'allega', 'documento', 'fattura', 'ricevuta', 'contratto', 'scansione', 'referto', 'pdf', 'foto', 'backup']
};

function extractLocationCue(input) {
  const text = String(input || '').replace(/\s+/g, ' ').trim();
  const arrivalVerbs = String.raw`(?:sono|passo|transito|vado|arrivo|entro|torno|raggiungo|parcheggio|mi\s+(?:trovo|fermo|avvicino))`;
  const exitVerbs = String.raw`(?:esco|esci|esce|usciamo|uscite|lascio|lasci|lascia|lasciamo|parto|parti|parte|partiamo|vado\s+via|vai\s+via|mi\s+allontano)`;
  const prepositions = String.raw`(?:(?:proprio\s+)?(?:davanti\s+(?:a|al|allo|alla|all['’]|ai|agli|alle)|di\s+fronte\s+(?:a|al|allo|alla|all['’]|ai|agli|alle)|vicino\s+(?:a|al|allo|alla|all['’]|ai|agli|alle)|nei\s+pressi\s+di|all['’]ingresso\s+di|dall['’]|dalla|dallo|dalle|dagli|dai|dal|da|di|nell['’]|nella|nello|nelle|negli|nei|nel|in|all['’]|alla|allo|alle|agli|ai|al|a|sull['’]|sulla|sullo|sulle|sugli|sui|sul))`;
  const placeEnd = String.raw`(?=$|[,;.!?]|\s+(?:per\s+(?:comprare|prendere|ritirare|pagare|fare|consegnare)|con\s+(?:un[ao]?\s+)?(?:notifica|sveglia)|devo|e\s+poi|ricordami|avvisami|notificami|segnami)\b)`;
  const lead = String.raw`\b(?:quando|qunado|qunando|appena|se|mentre|non\s+appena)\s+`;
  // “Esco di casa” and “lascio casa” are departure boundaries; ordinary
  // movement verbs such as “vado alla Conad” remain arrival boundaries.
  const exitPattern = new RegExp(lead + exitVerbs + String.raw`\s+(?:` + prepositions + String.raw`\s+)?(.+?)` + placeEnd, 'iu');
  const exitMatch = text.match(exitPattern);
  const arrivalPattern = new RegExp(lead + arrivalVerbs + String.raw`\s+` + prepositions + String.raw`(?:\s+|(?<=['’]))(.+?)` + placeEnd, 'iu');
  const match = exitMatch || text.match(arrivalPattern);
  if (!match) return null;
  const query = match[1].trim().replace(/^(?:il|lo|la|l['’]|i|gli|le)\s+/iu, '').replace(/\s+/g, ' ');
  if (query.length < 2 || /^(?:dormire|letto|incontro|riunione)$/iu.test(query)) return null;
  return { query, phrase: match[0], direction: exitMatch ? 'exit' : 'enter' };
}

function hasPhrase(text, phrases) {
  return phrases.some(phrase => {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    return new RegExp(`(?:^|[^\\p{L}\\p{N}])${escaped}(?=$|[^\\p{L}\\p{N}])`, 'iu').test(text);
  });
}

function classifyCommand(input, { hasDate = false, hasTime = false, hasFile = false } = {}) {
  const text = String(input || '').trim().toLocaleLowerCase('it-IT');
  const locationCue = extractLocationCue(input);
  if (hasFile || (!locationCue && hasPhrase(text, words.archive))) return { kind: 'archive', alert: hasDate || hasTime ? 'notification' : null, location: false };
  const hasAlarmWord = hasPhrase(text, words.alarm);
  const hasReminderWord = hasPhrase(text, words.reminder);
  const explicitReminder = hasPhrase(text, ['ricordami', 'avvisami', 'notificami', 'promemoria', 'non dimenticare', 'scadenza']) || /\bricorda\s+(?:di|a)\b/iu.test(text);
  const explicitEventCommand = /^(?:per favore\s+)?(?:aggiungi|crea|inserisci|registra|metti|segna|appunta|prenota|programma)\b/iu.test(text) &&
    (hasPhrase(text, words.event) || hasPhrase(text, ['calendario', 'agenda'])) && !explicitReminder;
  const isLocation = !!locationCue;
  if (isLocation) return { kind: 'reminder', alert: hasAlarmWord ? 'alarm' : 'notification', location: true, locationQuery: locationCue.query, locationMode: locationCue.direction };
  if (explicitEventCommand) return { kind: 'event', alert: null, location: false };
  if (hasPhrase(text, ['nota', 'appunto', 'annota', 'appunta', 'scrivi', 'memo', 'idea', 'riflessione', 'spunto', 'ricorda che', 'tieni a mente']) && !explicitReminder) return { kind: 'note', alert: null, location: false };
  if (hasAlarmWord) return { kind: 'reminder', alert: 'alarm', location: isLocation, locationQuery: locationCue?.query || '' };
  if (hasPhrase(text, words.event) && !explicitReminder) return { kind: 'event', alert: null, location: false };
  if (hasReminderWord || hasDate || hasTime || isLocation) return { kind: 'reminder', alert: 'notification', location: isLocation, locationQuery: locationCue?.query || '' };
  if (hasPhrase(text, words.task)) return { kind: 'task', alert: null, location: isLocation, locationQuery: locationCue?.query || '' };
  if (hasPhrase(text, words.note)) return { kind: 'note', alert: null, location: false, locationQuery: '' };
  return { kind: 'note', alert: null, location: false, locationQuery: '' };
}

if (typeof module !== 'undefined' && module.exports) module.exports = { words, classifyCommand, extractLocationCue };
if (typeof window !== 'undefined') window.PersonalAIIntent = { words, classifyCommand, extractLocationCue };
