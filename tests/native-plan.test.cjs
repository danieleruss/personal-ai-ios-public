const test=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');
const {zonedDateTimeMs,buildReminderPlan,planNotifications,planAlarms,nextOccurrences}=require('../native/notification-plan.cjs');
const {createAlertSynchronizer}=require('../native/alert-sync.cjs');
test('iOS proximity rules require background-capable authorization and distinguish arrival from departure',()=>{
 const swift=fs.readFileSync(path.join(__dirname,'../native/ios/PersonalAIPlugin.swift'),'utf8');
 assert.match(swift,/status == \.authorizedAlways \? records\.filter/);
 assert.match(swift,/region\.notifyOnEntry = !record\.isExitBoundary/);
 assert.match(swift,/region\.notifyOnExit = record\.isExitBoundary/);
 assert.match(swift,/didExitRegion/);
 assert.match(swift,/didStartMonitoringFor[\s\S]*?requestState\(for: region\)/);
 assert.match(swift,/didDetermineState state: CLRegionState[\s\S]*?state == \.inside/);
});
test('timed AlarmKit snooze uses the native five-minute countdown while place alarms wait for the next crossing',()=>{
 const swift=fs.readFileSync(path.join(__dirname,'../native/ios/PersonalAIPlugin.swift'),'utf8');
 assert.match(swift,/secondaryButtonBehavior: locationBased \? \.custom : \.countdown/);
 assert.match(swift,/Alarm\.CountdownDuration\(preAlert: nil, postAlert: 5 \* 60\)/);
 assert.match(swift,/secondaryIntent: locationBased \? SnoozePersonalAIAlarmIntent[\s\S]*?: nil/);
 assert.match(swift,/guard locationBased else \{ return \}[\s\S]*?try AlarmManager\.shared\.stop\(id: id\)/);
 assert.match(swift,/locationBased \? "Rimanda alla prossima volta" : "Rimanda 5 min"/);
 assert.match(swift,/ids\.forEach\(PersonalAIWidgetData\.complete\)/);
 assert.match(swift,/try\? PersonalAIAlarmCompletionStore\.append\(ids\)/);
 const widget=fs.readFileSync(path.join(__dirname,'../ios/App/WidgetExtension/PersonalAIWidgetIntents.swift'),'utf8');
 assert.ok(widget.indexOf('defaults.set(pending, forKey: pendingCompletionsKey)') < widget.indexOf('defaults.data(forKey: remindersKey)'));
 assert.match(swift,/pendingWidgetCompletions/);
 assert.match(swift,/ackWidgetCompletions/);
 const runtime=fs.readFileSync(path.join(__dirname,'../native/runtime.js'),'utf8');
 assert.match(runtime,/applyWidgetCompletions\(result\.taskIds, 'alarm-or-widget'\)[\s\S]*?await native\.flushState\(\)[\s\S]*?await native\.ackWidgetCompletions/);
 assert.match(runtime,/window\.setInterval\(\(\) => \{[\s\S]*?applyPendingWidgetCompletions\(\)[\s\S]*?\}, 3000\)/);
});
test('native wall clock handles DST and midnight independently of computer zone',()=>{
 assert.equal(zonedDateTimeMs('2026-11-06','00:00','Europe/Rome'),Date.parse('2026-11-05T23:00:00Z'));
 assert.equal(zonedDateTimeMs('2027-03-28','02:30','Europe/Rome'),null);
 assert.equal(zonedDateTimeMs('2026-11-06','25:00','Europe/Rome'),null);
});
test('native reminders respect choice, pre-alert, recurrence and uncertain policies',()=>{
 const now=Date.parse('2026-11-06T08:00Z');const task={id:1,title:'Farmaco',due:'2026-11-06',time:'12:00',notificationType:'alarm',recurring:true,lead:15};
 const state={timezone:'Europe/Rome',settings:{reminders:true,insuranceAlerts:true},tasks:[task]};
 let plan=buildReminderPlan(state,[{id:'bad',expiryDate:'2027-01-01',expiryReviewRequired:true}],now);
 assert.ok(plan.items.length>2);assert.equal(plan.items[0].at,Date.parse('2026-11-06T10:45Z'));
 assert.equal(planNotifications(plan.items,now).length,0);assert.ok(planAlarms(plan.items,now).length>0);
 const alarms=planAlarms(plan.items,now);
 assert.deepEqual(alarms.find(alarm=>alarm.key.endsWith(':lead')).taskIds,[]);
 assert.deepEqual(alarms.find(alarm=>!alarm.key.endsWith(':lead')).taskIds,['1']);
 task.awaitingNotificationChoice=true;assert.equal(buildReminderPlan(state,[],now).items.length,0);
 task.awaitingNotificationChoice=false;state.settings.reminders=false;assert.equal(buildReminderPlan(state,[],now).items.length,0);
});
test('active location alarms remain a valid source while snoozed and while the app is closed',()=>{
 const state={timezone:'Europe/Rome',settings:{reminders:true},tasks:[{id:'geo-1',title:'Compra il pane',locationTrigger:true,notificationActive:true,notificationType:'alarm'}]};
 const plan=buildReminderPlan(state,[],Date.parse('2026-11-06T08:00Z'));
 assert.deepEqual(plan.activeSources,['task:geo-1']);
 assert.deepEqual(plan.items,[]);
 state.tasks[0].done=true;
 assert.deepEqual(buildReminderPlan(state,[],Date.parse('2026-11-06T08:00Z')).activeSources,[]);
});
test('a past-due timed task remains active until its snoozed alarm is stopped',()=>{
 const state={timezone:'Europe/Rome',settings:{reminders:true},tasks:[{id:'time-1',title:'Chiama il medico',due:'2026-11-05',time:'08:00',notificationActive:true,notificationType:'alarm',done:false}]};
 const now=Date.parse('2026-11-06T10:00:00Z');
 const plan=buildReminderPlan(state,[],now);
 assert.deepEqual(plan.activeSources,['task:time-1']);
 assert.deepEqual(plan.items,[]);
 state.tasks[0].done=true;
 assert.deepEqual(buildReminderPlan(state,[],now).activeSources,[]);
});
test('monthly reminders preserve end-of-month intent',()=>{
 const values=nextOccurrences({due:'2027-01-31',time:'09:00',recurrence:'monthly'},Date.parse('2027-01-01'), 'Europe/Rome',3);
 assert.deepEqual(values.map(v=>v.date),['2027-01-31','2027-02-28','2027-03-31']);
});
test('synchronization removes obsolete reminders and preserves unrelated test notifications',async()=>{
 const calls=[];let pending=[{id:2147483647},{id:123,extra:{personalAIReminder:true}}];
 const sync=createAlertSynchronizer({now:()=>0,notificationPermission:async()=> 'granted',notifications:{getPending:async()=>({notifications:pending}),cancel:async v=>calls.push(v),schedule:async()=>{}},alarmBridge:{syncAlarms:async()=>({supported:false,permission:'unsupported',scheduled:[]})}});
 await sync.synchronize([]);assert.deepEqual(calls[0].notifications,[{id:123}]);
});

test('daily digest uses the chosen timezone and can be disabled without touching tasks',()=>{
 const now=Date.parse('2026-11-06T08:00Z');const state={timezone:'Europe/Rome',settings:{reminders:true,daily:true,digestTime:'08:00'},tasks:[]};
 const plan=buildReminderPlan(state,[],now);
 assert.equal(plan.items[0].at,Date.parse('2026-11-07T07:00Z'));
 assert.equal(plan.items[0].source,'daily-digest');
 state.settings.daily=false;assert.equal(buildReminderPlan(state,[],now).items.length,0);
});

test('changing an existing reminder cancels its old schedule before scheduling the new time',async()=>{
 const calls=[];const source={id:'x',at:10000,title:'Farmaco',channel:'push'};let pending=[];
 const sync=createAlertSynchronizer({now:()=>0,notificationPermission:async()=> 'granted',notifications:{getPending:async()=>({notifications:pending}),cancel:async args=>calls.push(['cancel',args]),schedule:async args=>{calls.push(['schedule',args]);pending=args.notifications;}},alarmBridge:{syncAlarms:async()=>({supported:true,permission:'granted',scheduled:[]})}});
 await sync.synchronize([source]);await sync.synchronize([{...source,at:20000}]);
 assert.deepEqual(calls.map(call=>call[0]),['schedule','cancel','schedule']);
 assert.equal(calls[2][1].notifications[0].schedule.at.getTime(),20000);
});
