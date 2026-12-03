'use strict';
const { planNotifications, planAlarms } = require('./notification-plan.cjs');

function createAlertSynchronizer({ notifications, alarmBridge, notificationPermission, now = Date.now, delay = 150, notificationLimit = 60, onResult = () => {} }) {
  let timer;
  let latest;
  let waiters = [];
  let queue = Promise.resolve();
  const signatures = new Map();

  async function synchronize(items = [], activeSources = []) {
    const result = { notificationKeys: [], alarmKeys: [], errors: [], overflow: { notifications: 0, alarms: 0 } };
    const at = now();
    const future = items.filter(item => Number.isFinite(item.at) && item.at > at);
    const plannedNotifications = planNotifications(future, at).slice(0, notificationLimit);
    const plannedAlarms = planAlarms(future, at);
    result.overflow.notifications = Math.max(0, future.filter(item => item.channel !== 'alarm').length - plannedNotifications.length);
    result.overflow.alarms = Math.max(0, future.filter(item => item.channel === 'alarm').length - plannedAlarms.length);
    try {
      result.notificationPermission = await notificationPermission();
      const desired = result.notificationPermission === 'granted' ? plannedNotifications : [];
      const pending = (await notifications.getPending()).notifications || [];
      const managed = pending.filter(item => item.extra?.personalAIReminder || (item.extra?.personalAIId && item.id !== 2147483647));
      const desiredIds = new Set(desired.map(item => item.id));
      const pendingIds = new Set(managed.map(item => item.id));
      const changed = desired.filter(item => !pendingIds.has(item.id) || signatures.get(item.id) !== JSON.stringify(item));
      const changedIds = new Set(changed.map(item => item.id));
      const removed = managed.filter(item => !desiredIds.has(item.id) || changedIds.has(item.id)).map(({ id }) => ({ id }));
      if (removed.length) await notifications.cancel({ notifications: removed });
      if (changed.length) await notifications.schedule({ notifications: changed });
      signatures.clear();
      for (const item of desired) signatures.set(item.id, JSON.stringify(item));
      result.notificationKeys = desired.map(item => item.extra.personalAIId);
    } catch (error) { result.errors.push({ channel: 'push', message: String(error.message || 'Notifiche non sincronizzate.') }); }
    try {
      const alarms = await alarmBridge.syncAlarms({ alarms: plannedAlarms, activeSources });
      result.alarmPermission = alarms.permission;
      result.alarmSupported = !!alarms.supported;
      result.alarmKeys = alarms.scheduled || [];
      for (const failure of alarms.failures || []) result.errors.push({ channel: 'alarm', ...failure });
    } catch (error) { result.errors.push({ channel: 'alarm', message: String(error.message || 'Sveglie non sincronizzate.') }); }
    onResult(result);
    return result;
  }

  function replace(items, activeSources = []) {
    latest = { items: items.map(item => ({ ...item })), activeSources: [...activeSources] };
    clearTimeout(timer);
    const promise = new Promise(resolve => waiters.push(resolve));
    timer = setTimeout(() => {
      const request = latest;
      const listeners = waiters;
      waiters = [];
      queue = queue.catch(() => {}).then(() => synchronize(request.items, request.activeSources));
      queue.then(result => listeners.forEach(resolve => resolve(result)));
    }, delay);
    return promise;
  }
  return { replace, synchronize };
}
module.exports = { createAlertSynchronizer };
