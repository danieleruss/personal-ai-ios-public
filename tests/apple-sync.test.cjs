const test = require('node:test');
const assert = require('node:assert/strict');
const { rows, reconcile, applyPull } = require('../native/apple-sync.cjs');

const kind = 'reminders';
const fields = { title: 'Ritirare le chiavi', notes: '', due: '2026-11-12', time: '17:30', done: false };
const item = { key: 'linked', nativeId: 'ios-record', revision: '1', fields };
const index = (...records) => new Map(records.map(record => [record.key, record]));

test('iOS completion updates the existing task and preserves local alert preferences', () => {
  const task = { id: 123456, title: fields.title, due: fields.due, time: fields.time, appleKey: item.key, notificationType: 'alarm' };
  const state = { timezone: 'Europe/Rome', tasks: [task] };
  const local = rows(kind, state, {}, () => 'new-key');
  const completed = { ...item, revision: '2', fields: { ...fields, done: true } };
  const plan = reconcile(local, index(completed), index(item));
  assert.deepEqual(plan.pushes, []);
  applyPull(kind, plan.pulls[0], local.get(item.key), state, {}, fields.due);
  assert.equal(task.done, true);
  assert.equal(task.notificationType, 'alarm');
  assert.deepEqual(reconcile(rows(kind, state, {}, () => ''), index(completed), index(completed)), { pulls: [], pushes: [] });
});

test('Personal AI completion writes with a revision guard and deletion works in both directions', () => {
  const local = index({ key: item.key, fields: { ...fields, done: true } });
  const updated = reconcile(local, index(item), index(item));
  assert.equal(updated.pushes[0].expected, item.revision);
  assert.equal(updated.pushes[0].fields.done, true);
  assert.deepEqual(reconcile(local, index(), index(item)).pulls, [{ key: item.key, remove: true }]);
  assert.equal(reconcile(index(), index(item), index(item)).pushes[0].remove, true);
});

test('concurrent edits favor iOS and recurring series do not generate writes or deletions', () => {
  const local = index({ key: item.key, fields: { ...fields, title: 'Modifica locale' } });
  const changed = { ...item, revision: '2', fields: { ...fields, title: 'Modifica da iOS' } };
  assert.deepEqual(reconcile(local, index(changed), index(item)).pulls, [changed]);
  assert.deepEqual(reconcile(index(), index({ ...item, readOnly: true }), index(item)).pushes, []);
  assert.deepEqual(reconcile(index({ key: item.key, readOnly: true }), index(item), index(item)).pushes, []);
});

test('all-day events and undated reminders survive a round trip without duplicating', () => {
  const state = { timezone: 'Europe/Rome', tasks: [] };
  const events = {};
  const event = { key: 'holiday', fields: { title: 'Vacanza', notes: 'Appunti', place: '', allDay: true,
    start: Date.parse('2026-11-12T00:00:00+01:00'), end: Date.parse('2026-11-13T00:00:00+01:00') } };
  applyPull('events', event, null, state, events, fields.due);
  assert.deepEqual(rows('events', state, events, () => '').get(event.key).fields, event.fields);
  applyPull(kind, { key: 'undated', fields: { ...fields, due: '', time: '' } }, null, state, {}, fields.due);
  assert.equal(state.tasks[0].hasDue, false);
  assert.equal(rows(kind, state, {}, () => '').get('undated').fields.due, '');
});
