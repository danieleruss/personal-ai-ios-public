# Widget Personal AI per iPhone

La prima estensione WidgetKit mostra il prossimo promemoria non completato nei formati Home (piccolo/medio) e Lock Screen (inline, circolare, rettangolare). Il pulsante **Completato** segna l’attività come svolta; quando l’app torna in primo piano, aggiorna anche archivio e pianificazioni. I dettagli del promemoria sono marcati come contenuto sensibile.

## Requisiti e comportamento

- iOS 17 o successivo: il widget usa App Intents per il pulsante interattivo.
- L’app e l’estensione condividono i promemoria tramite App Group `group.it.personalai.memo`; entrambi i target devono essere firmati con il medesimo gruppo abilitato.
- Per aggiungerlo: tieni premuta la Home o la schermata di blocco, scegli **Aggiungi widget**, cerca **Personal AI** e seleziona la dimensione. La schermata di blocco offre i formati inline, circolare e rettangolare.
- Le modifiche fatte nell’app chiedono a WidgetKit di aggiornare la visualizzazione. Il widget prepara anche un aggiornamento successivo dopo 30 minuti, ma iOS decide quando renderlo effettivo e può ritardarlo.
- Un’azione sul Lock Screen può richiedere Face ID, Touch ID o codice prima di essere eseguita. iOS disattiva le azioni dei widget quando il dispositivo è bloccato fino all’autenticazione.
- L’azione widget è una spunta manuale: non equivale a spegnere o rimandare una sveglia AlarmKit.

Apple documenta [l’interattività dei widget](https://developer.apple.com/documentation/widgetkit/adding-interactivity-to-widgets-and-live-activities), [l’aggiornamento delle timeline](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date) e [la condivisione con App Groups](https://developer.apple.com/documentation/xcode/configuring-app-groups).

Prima della distribuzione dell’IPA serve verificare su iPhone che firma, provisioning profile e App Group corrispondano. La compilazione del target non prova da sola l’installazione, l’aggiunta del widget o il comportamento del pulsante sul dispositivo.
