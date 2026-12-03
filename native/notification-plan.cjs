'use strict';
const MINUTE = 60000;
const DAY = 86400000;
const formatters = new Map();
function formatter(timeZone) {
  if (!formatters.has(timeZone)) formatters.set(timeZone, new Intl.DateTimeFormat('en-GB', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }));
  return formatters.get(timeZone);
}
function localParts(at, timeZone) {
  const parts = {};
  for (const part of formatter(timeZone).formatToParts(at)) if (part.type !== 'literal') parts[part.type] = Number(part.value);
  return parts;
}
function parseDate(date) {
  const match = String(date || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const value = Date.UTC(year, month - 1, day);
  const check = new Date(value);
  return check.getUTCFullYear() === year && check.getUTCMonth() === month - 1 && check.getUTCDate() === day ? { year, month, day, value } : null;
}
function dateString(value) { return new Date(value).toISOString().slice(0, 10); }
function isoDateInZone(at, timeZone = 'Europe/Rome') {
  try { const p = localParts(at, timeZone); return [p.year, String(p.month).padStart(2, '0'), String(p.day).padStart(2, '0')].join('-'); } catch { return null; }
}
// Resolve wall-clock time independently of the host timezone. Missing DST times
// are rejected; for an autumn repeated time the first occurrence is deterministic.
function zonedDateTimeMs(date, time, timeZone = 'Europe/Rome') {
  const d = parseDate(date);
  const match = String(time || '').match(/^(\d{1,2}):(\d{2})$/);
  if (!d || !match) return null;
  const hour = Number(match[1]); const minute = Number(match[2]);
  if (hour > 23 || minute > 59) return null;
  const wall = d.value + hour * 3600000 + minute * MINUTE;
  try {
    const offsets = new Set([-36, -12, 0, 12, 36].map(delta => {
      const probe = wall + delta * 3600000;
      const p = localParts(probe, timeZone);
      return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - probe;
    }));
    const candidates = [...offsets].map(offset => wall - offset).filter(at => {
      const p = localParts(at, timeZone);
      return p.year === d.year && p.month === d.month && p.day === d.day && p.hour === hour && p.minute === minute;
    });
    return candidates.length ? Math.min(...candidates) : null;
  } catch { return null; }
}
function recurrenceFor(task) {
  const value = String(task.recurrence || '').toLowerCase();
  return ['daily', 'weekdays', 'weekly', 'monthly'].includes(value) ? value : task.recurring ? 'daily' : '';
}
function nextOccurrences(task, now, timeZone, max = 64) {
  const due = parseDate(task.due);
  if (!due || task.hasDue === false) return [];
  const recurrence = recurrenceFor(task);
  if (!recurrence) {
    const at = zonedDateTimeMs(task.due, task.time, timeZone);
    return at !== null && at > now ? [{ date: task.due, at }] : [];
  }
  const today = parseDate(isoDateInZone(now, timeZone));
  if (!today) return [];
  const result = [];
  const start = Math.max(due.value, today.value);
  for (let value = start, count = 0; count < 370 && result.length < max; value += DAY, count++) {
    const date = new Date(value);
    const weekday = date.getUTCDay();
    const elapsed = Math.round((value - due.value) / DAY);
    if (recurrence === 'weekly' && elapsed % 7 !== 0) continue;
    if (recurrence === 'weekdays' && (weekday === 0 || weekday === 6)) continue;
    if (recurrence === 'monthly') {
      const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
      if (date.getUTCDate() !== Math.min(due.day, last)) continue;
    }
    const iso = dateString(value);
    const at = zonedDateTimeMs(iso, task.time, timeZone);
    if (at !== null && at > now) result.push({ date: iso, at });
  }
  return result;
}
function trustedExpiry(doc) {
  if (!doc || !parseDate(doc.expiryDate) || doc.expiryReviewRequired || doc.historical || doc.superseded) return false;
  if (!doc.reviewRequired || doc.extractionReviewed) return true;
  return Number(doc.fieldConfidence?.expiryDate) >= 70 && Number(doc.ocrConfidence) >= 60;
}
function buildReminderPlan(state, policies = [], now = Date.now()) {
  const items = []; const issues = []; const activeSources = [];
  const settings = state.settings || {};
  const timeZone = state.timezone || 'Europe/Rome';
  if (!settings.reminders) return { items, issues, activeSources, timeZone };
  if (!isoDateInZone(now, timeZone)) return { items, activeSources, timeZone, issues: [{ code: 'timezone', message: 'Fuso orario non valido. Rivedi le impostazioni.' }] };
  if (settings.daily && /^\d{2}:\d{2}$/.test(settings.digestTime || '')) {
    const digest = { due: isoDateInZone(now,timeZone), time:settings.digestTime, recurrence:'daily' };
    for(const occurrence of nextOccurrences(digest,now,timeZone,30)) {
      const dueTasks=(state.tasks||[]).filter(t=>!t.done&&t.due<=occurrence.date);
      items.push({id:'digest:'+occurrence.date,source:'daily-digest',at:occurrence.at,title:'La tua giornata',body:dueTasks.length+' attività da completare. Apri Personal AI per il riepilogo.',channel:'push'});
    }
  }
  for (const task of state.tasks || []) {
    if (task.locationTrigger) {
      if (!task.done && task.notificationActive !== false && task.notificationType === 'alarm') activeSources.push('task:' + task.id);
      continue;
    }
    if (task.done || task.notificationActive === false || !['push', 'alarm'].includes(task.notificationType)) continue;
    const source = 'task:' + task.id;
    if (task.awaitingNotificationChoice) { issues.push({ id: task.id, code: 'channel', message: 'Scegli il tipo di avviso.' }); continue; }
    if (task.hasDue === false || !parseDate(task.due) || !/^\d{1,2}:\d{2}$/.test(String(task.time || ''))) { issues.push({ id: task.id, code: 'time', message: 'Imposta giorno e ora per attivare l’avviso.' }); continue; }
    if (task.notificationType === 'alarm') activeSources.push(source);
    const occurrences = nextOccurrences(task, now, timeZone);
    if (!occurrences.length) {
      const at = zonedDateTimeMs(task.due, task.time, timeZone);
      issues.push({ id: task.id, code: at === null ? 'invalid-time' : 'past', message: at === null ? 'L’orario non esiste o non è valido nel fuso scelto.' : 'La data dell’avviso è passata.' });
    }
    const repeating = !!recurrenceFor(task);
    for (const occurrence of occurrences) {
      const id = repeating ? 'task:' + task.id + ':' + occurrence.date : task.id;
      const main = { id, source, taskId: String(task.id), at: occurrence.at, title: String(task.title || 'Promemoria'), body: task.place ? 'Promemoria · ' + task.place : 'È il momento del tuo promemoria.', channel: task.notificationType };
      items.push(main);
      const lead = Math.min(525600, Math.max(0, Number(task.lead) || 0));
      if (lead && main.at - lead * MINUTE > now) items.push({ ...main, taskId: null, id: String(id) + ':lead', at: main.at - lead * MINUTE, title: 'Tra poco · ' + main.title, body: 'Preavviso di ' + lead + ' minuti' + (task.place ? ' · ' + task.place : '') });
    }
  }
  if (settings.insuranceAlerts) for (const doc of policies) {
    if (!trustedExpiry(doc)) continue;
    const source = 'insurance:' + doc.id;
    const channel = settings.notificationChannel === 'alarm' ? 'alarm' : 'push';
    if (channel === 'alarm') activeSources.push(source);
    const expiry = parseDate(doc.expiryDate);
    for (const [suffix, offset, title] of [['pre', -7, 'Controlla il rinnovo'], ['due', 0, 'Scadenza assicurativa']]) {
      const due = dateString(expiry.value + offset * DAY);
      const at = zonedDateTimeMs(due, '09:00', timeZone);
      if (at !== null && at > now) items.push({ id: 'insurance-' + doc.id + '-' + suffix, source, at, title: title + ' · ' + (doc.vehicle || doc.title), body: 'Dal documento assicurativo confermato in Archivio.', channel });
    }
  }
  items.sort((a, b) => a.at - b.at || String(a.id).localeCompare(String(b.id)));
  return { items, issues, activeSources: [...new Set(activeSources)], timeZone };
}
function hash(value, seed = 2166136261) { let result = seed; for (const char of String(value)) result = Math.imul(result ^ char.charCodeAt(0), 16777619); return result >>> 0; }
function stableUUID(value) {
  const hex = [2166136261, 2246822519, 3266489917, 668265263].map(seed => hash(value, seed).toString(16).padStart(8, '0')).join('');
  return hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-5' + hex.slice(13, 16) + '-8' + hex.slice(17, 20) + '-' + hex.slice(20);
}
function futureUnique(items, now) {
  const candidates = new Map();
  for (const item of items || []) if (Number.isFinite(item.at) && item.at > now) candidates.set(String(item.id), item);
  return [...candidates.values()].sort((a, b) => a.at - b.at || String(a.id).localeCompare(String(b.id)));
}
function planNotifications(items, now = Date.now()) {
  const used = new Set();
  return futureUnique(items, now).filter(item => item.channel !== 'alarm').slice(0, 60).map(item => {
    let id = hash(item.id) % 2147483646 + 1;
    while (used.has(id)) id = id % 2147483646 + 1;
    used.add(id);
    return { id, title: String(item.title || 'Personal AI'), body: String(item.body || 'Hai un promemoria.'), schedule: { at: new Date(item.at) }, sound: 'default', extra: { personalAIId: String(item.id), personalAIReminder: true, source: String(item.source || '') } };
  });
}
function planAlarms(items, now = Date.now()) {
  return futureUnique(items, now).filter(item => item.channel === 'alarm').slice(0, 60).map(item => ({ id: stableUUID('personal-ai:' + item.id), key: String(item.id), source: String(item.source || ''), taskIds: item.taskId == null ? [] : [String(item.taskId)], at: item.at / 1000, title: String(item.title || 'Promemoria') }));
}
module.exports = { zonedDateTimeMs, isoDateInZone, nextOccurrences, trustedExpiry, buildReminderPlan, planNotifications, planAlarms, stableUUID };
