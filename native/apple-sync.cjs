'use strict';
const { zonedDateTimeMs, isoDateInZone } = require('./notification-plan.cjs');

const clock = /^\d{2}:\d{2}$/;
const date = /^\d{4}-\d{2}-\d{2}$/;
const text = value => String(value ?? '');
const linkedNoteMarker = '\n\n— Nota collegata da Personal AI —\n';
const same = (a, b) => Object.keys(a).length === Object.keys(b).length &&
  Object.keys(a).every(key => a[key] === b[key]);

function project(kind, row, day, zone) {
  if (kind === 'reminders') {
    const due = row.hasDue !== false && date.test(row.due) ? row.due : '';
    return { title: text(row.title), notes: text(row.description), due,
      time: due && clock.test(row.time) ? row.time : '', done: Boolean(row.done) };
  }
  const allDay = row.allDay === true;
  const start = row.start ?? zonedDateTimeMs(day, allDay ? '00:00' : row.time, zone);
  if (start === null) return null;
  const nextDay = new Date(Date.parse(day + 'T00:00:00Z') + (row.days || 1) * 86400000).toISOString().slice(0, 10);
  const end = row.end > start ? row.end : allDay ? zonedDateTimeMs(nextDay, '00:00', zone) : start + (row.durationMs || 3600000);
  return { title: text(row.title), notes: text(row.notes), place: text(row.place), start, end, allDay };
}

// The Apple side wins simultaneous edits. A disabled or unavailable store never
// enters this function, so loss of permission can't look like mass deletion.
function reconcile(local, remote, previous) {
  const result = { pulls: [], pushes: [] };
  const keys = new Set([...local.keys(), ...remote.keys(), ...previous.keys()]);
  for (const key of keys) {
    const current = local.get(key), apple = remote.get(key), old = previous.get(key);
    if (apple?.readOnly || current?.readOnly || (!apple && old?.readOnly)) continue;
    if (!apple) {
      if (old && current) result.pulls.push({ key, remove: true });
      else if (!old && current) result.pushes.push({ key, fields: current.fields });
    } else if (!current) {
      if (!old || !same(old.fields, apple.fields)) result.pulls.push(apple);
      else result.pushes.push({ key, nativeId: apple.nativeId, expected: apple.revision, remove: true });
    } else if (!same(current.fields, apple.fields)) {
      if (!old || !same(old.fields, apple.fields)) result.pulls.push(apple);
      else result.pushes.push({ key, nativeId: apple.nativeId, expected: apple.revision, fields: current.fields });
    }
  }
  return result;
}

function rows(kind, state, events, makeKey) {
  const local = new Map();
  function add(row, day, readOnly = false) {
    const fields = project(kind, row, day, state.timezone);
    if (readOnly || !fields || !fields.title.trim()) {
      if (row.appleKey) local.set(row.appleKey, { readOnly: true });
      return;
    }
    if (!row.appleKey) row.appleKey = makeKey();
    local.set(row.appleKey, { fields, row, day });
  }
  if (kind === 'reminders') {
    for (const task of state.tasks) {
      if (Number(task.id) >= 1 && Number(task.id) <= 7) continue;
      add(task, undefined, Boolean(task.recurring || task.recurrence));
    }
  } else {
    for (const [day, items] of Object.entries(events)) {
      for (const event of items) if (event.origin !== 'demo') {
        const note = state.documents?.find(doc => String(doc.id) === String(event.sourceDocumentId) && doc.type === 'Nota');
        const editableNotes = text(event.notes).split(linkedNoteMarker)[0].trimEnd();
        const notes = note
          ? [editableNotes, linkedNoteMarker + [note.title, note.notes || note.excerpt].filter(Boolean).join('\n')].filter(Boolean).join('')
          : editableNotes;
        add({ ...event, notes }, day);
      }
    }
  }
  return local;
}

function applyPull(kind, update, current, state, events, today) {
  if (kind === 'reminders') {
    if (update.remove) {
      state.tasks = state.tasks.filter(task => task !== current?.row);
      return;
    }
    const f = update.fields;
    const task = current?.row || { id: 'ios-' + encodeURIComponent(update.key), appleKey: update.key,
      category: 'Promemoria iOS', priority: 'Programmata', notificationActive: false, recurring: false };
    Object.assign(task, { title: f.title, description: f.notes, due: f.due || today,
      time: f.time || 'Senza orario', hasDue: Boolean(f.due), done: f.done,
      priority: f.done ? 'Completata' : f.due && f.due < today ? 'In ritardo' : 'Programmata' });
    if (!current) state.tasks.unshift(task);
    return;
  }
  if (current) events[current.day] = events[current.day].filter(item => item !== current.row);
  if (update.remove) return;
  const f = update.fields;
  const day = isoDateInZone(f.start, state.timezone);
  if (!day) return;
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: state.timezone, hour: '2-digit',
    minute: '2-digit', hourCycle: 'h23' }).format(new Date(f.start));
  (events[day] ||= []).push({ ...(current?.row || {}), appleKey: update.key, origin: 'manual', color: current?.row?.color || 'blue',
    readOnly: Boolean(update.readOnly),
    title: f.title, notes: f.notes, place: f.place, time: f.allDay ? 'Tutto il giorno' : time,
    start: f.start, end: f.end, allDay: f.allDay });
}

module.exports = { project, rows, reconcile, applyPull };
