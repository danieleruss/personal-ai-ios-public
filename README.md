# Personal AI — prototipo iOS e web

Prototipo mobile-first con interfaccia web locale e target iOS Capacitor. Non usa un backend: note, attività e metadati vengono conservati sul dispositivo.



Prototipo web statico mobile-first per esplorare l’interfaccia di Personal AI. Non usa un backend. Per il riconoscimento di testo stampato integra Tesseract.js e modelli italiano/inglese serviti localmente; il browser non invia le immagini a un servizio remoto. La dettatura opzionale può usare il servizio vocale scelto dal browser.

## Aprire il prototipo

Apri l’app tramite il server locale incluso: `node scripts/serve.cjs`, poi visita `http://127.0.0.1:4173`. Al primo accesso compare una configurazione per nome, fuso orario e preferenze degli avvisi. In Home puoi scattare una foto o scegliere singole immagini senza collegare la galleria; il testo viene letto automaticamente sul dispositivo. L’eventuale selezione della raccolta galleria richiede una scelta esplicita separata.

Su smartphone l’interfaccia usa una barra inferiore con Home, Archivio, Promemoria, Calendario e Profilo; la ricerca è sempre nell’intestazione e Luoghi si apre dalla Home. Tutte le pagine condividono ora la tipografia di sistema, la palette blu e grigio, le barre traslucide e le sezioni a righe ispirate a iOS. Promemoria conserva riepiloghi, elenchi e azioni dedicati.

Note, promemoria ed eventi sono collegati nell’archivio locale: una nota può avere il proprio promemoria, un evento può essere collegato a una nota e Personal AI può cercare note, promemoria e calendario insieme. Dalla chat puoi aggiungere un appuntamento direttamente al Calendario; se manca il giorno o l’ora, Personal AI te li chiede. Su iPhone, Profilo → Sincronizzazione Apple collega Calendario e Promemoria dopo il consenso iOS: legge gli eventi da un anno indietro a due anni avanti, i promemoria attivi nelle liste modificabili e quelli completati negli ultimi 30 giorni; le raccolte di sola lettura e le serie ricorrenti restano escluse. I nuovi elementi creati qui vanno nelle raccolte “Personal AI”, mentre le modifiche a elementi esistenti restano nella raccolta originale. Una nota può essere inviata a Note Apple dal menu Condividi; Note Apple non viene sincronizzata automaticamente. I dati restano locali e non si sincronizzano da soli tra dispositivi.

Le risorse OCR sono già incluse in `vendor/tesseract`. Per rigenerarle dopo aver aggiornato le dipendenze: `npm install` e `npm run vendor:ocr`. L’avvio da `file://` non consente sempre al browser di creare il worker OCR: usa il server locale. Note, attività, preferenze e metadati restano nel `localStorage`; le immagini originali vengono conservate in `IndexedDB` nel browser corrente. I dati non si sincronizzano tra dispositivi e possono essere cancellati dalle impostazioni del browser.

## App iOS e installazione da Windows

È stato aggiunto un progetto iOS Capacitor in `ios/`, con bridge per dettatura e voce Apple, OCR Vision, avvisi locali, file privati ed esportazione tramite Condividi. Esegui `npm run ios:prepare` per rigenerarlo. La guida [IOS-INSTALLAZIONE.md](IOS-INSTALLAZIONE.md) descrive compilazione cloud e installazione personale da Windows, oltre al percorso TestFlight. La compilazione Swift e la firma non sono eseguibili su questo PC Windows.

## Installazione web di prova su iPhone

Questo progetto fornisce una **PWA installabile**, non un pacchetto nativo `.ipa`. Per aggiungerla alla schermata Home dell’iPhone, pubblica questa cartella su un hosting statico HTTPS, apri l’indirizzo in Safari, quindi scegli **Condividi → Aggiungi alla schermata Home**. `localhost` funziona solo sul computer che esegue il server e non rende il sito raggiungibile dall’iPhone. Dopo la prima apertura il service worker conserva la shell dell’interfaccia per l’uso offline.

La PWA è un riferimento installabile per provare layout, navigazione e interazioni. La sua versione browser non usa notifiche locali affidabili a app chiusa, sveglie di sistema, accesso in background alla galleria, account o sincronizzazione. Il nuovo target iOS usa le API native descritte nella guida; per distribuirlo occorre completare compilazione e firma.

## Verifiche automatiche

Con Node.js installato, esegui `npm test`. La suite controlla avvio e configurazione, parsing dei documenti, collegamento di pagine assicurative, creazione e ricerca di promemoria/note, completamento e persistenza locale, manifest PWA, icone, service worker, contrasto e adattatori nativi. `npm run test:ui` verifica viste e modali in entrambi i temi a quattro dimensioni; `npm run test:flows` prova i flussi principali e il reload a tre dimensioni. Questi due comandi richiedono Chrome installato. Il workflow macOS compila Swift per iPhone e avvia WebKit nel simulatore.

## Cosa puoi provare

- Muoviti tra Home, Archivio, Promemoria, Calendario e Profilo; su desktop trovi anche Luoghi nella barra laterale. L’icona di ricerca in alto apre la Ricerca esterna, distinta dalla ricerca dei tuoi ricordi.
- Dalla Home scrivi o detta un comando: “Ricordami di buttare la spazzatura” crea subito un’attività; “Appunta…” salva una nota; una domanda apre la ricerca locale. Le risposte restano dimostrative.
- L’intento viene classificato con parole chiave e data/ora: “devo mangiare alle 5” crea un’attività da fare alle 05:00 e chiede una sola volta il tipo di avviso. “Avvisami quando passo alla Conad” salva un promemoria di prossimità e permette di scegliere un punto trovato, il raggio e il canale.
- Aggiungi una nota dalla Home o dall’Archivio. Puoi collegarle un promemoria con data, ora, luogo, preavviso e avviso; compare in Promemoria e Calendario. Nei dettagli di un evento puoi anche collegare una nota.
- Tocca il pulsante principale del microfono o scrivi nel campo Home. Frasi come “Ricordami di ritirare la bici in officina venerdì alle 17:30 con una sveglia” salvano attività, luogo, data, ora e canale; se il browser non supporta la dettatura, puoi scrivere. Il riconoscimento usa il servizio vocale del browser.
- Apri i documenti per vederne estratto, data e provenienza. Nel filtro “Galleria” trovi separatamente gli elementi importati dalla galleria.
- In Promemoria crea elenchi, completa o riapri le voci e usa Oggi, Programmato, Tutti e Contrassegnati. Puoi chiedere a Personal AI “Quali promemoria ho oggi?” o “Cosa ho in agenda domani?”.
- Cambia il calendario tra giorno, settimana e mese; seleziona una data o aggiungi un evento.
- Cerca un luogo tramite Photon / OpenStreetMap e sceglilo tra i risultati. Il testo digitato viene inviato al servizio per trovare il punto; la posizione attuale viene chiesta soltanto se tocchi il pulsante dedicato. Nel prototipo il controllo GPS funziona mentre l’app è aperta; geofence e notifiche di posizione in background non sono ancora implementati.
- In Profilo → Archivio svuota l’archivio con conferma oppure abilita la pulizia automatica dopo un giorno, una settimana, un mese o un anno. È disattivata per impostazione predefinita.
- Cambia tema chiaro/scuro; la scelta è salvata nel `localStorage` del browser.
- Seleziona una foto o più pagine, oppure scatta dall’app: l’OCR locale legge il testo stampato, propone marca/modello/targa/date quando affidabili e archivia automaticamente gli originali. Su iPhone usa Vision nativo; il prototipo web usa Tesseract. Sull’app iPhone estrae testo anche dai PDF multipagina tramite PDFKit e indicizza file TXT/MD/CSV/JSON/XML. Se i dati sono poco leggibili, puoi rifare o sostituire la pagina oppure correggere/inserire manualmente i campi assicurativi. Pagine con numero polizza o identificativi compatibili vengono unite; se il collegamento è ambiguo, puoi confermarlo con un tocco. Il dettaglio mostra tutte le pagine collegate e il testo riconosciuto.
- Quando parli nella chat, la trascrizione viene inviata automaticamente al termine. Personal AI ripulisce il testo per la lettura, preferisce la migliore voce italiana disponibile nel browser e apre un solo turno di ascolto per una replica; non ripete la stessa richiesta di conferma. La qualità della voce resta quella fornita dal dispositivo/browser.
- Attiva la preferenza per le scadenze assicurative: con una data di scadenza confermata il calendario mostra un avviso 7 giorni prima e uno alla scadenza. Disattivandola, questi avvisi automatici vengono ignorati; il documento resta comunque consultabile.
- Collega la galleria solo dopo il consenso e scegli le foto da importare. Il browser permette una selezione esplicita, non l’accesso automatico o continuo alla galleria in background.
- Gli allegati selezionati restano nel prototipo locale e non sono caricati. Le notifiche web richiedono permesso e pagina aperta; una sveglia nativa e la consegna affidabile a app chiusa richiedono la futura app mobile Expo.

La lettura è ottimizzata per testo stampato: scrittura a mano, fotografie molto inclinate/sfocate e riconoscimento visivo di veicoli possono produrre errori; puoi completare i campi a mano o rifare la foto. Non si pianifica un avviso da una scadenza con affidabilità insufficiente. Il toggle “Scadenze assicurative” controlla gli avvisi estratti dai documenti. La ricerca dei luoghi usa il servizio esterno Photon, mentre il GPS rimane sul dispositivo e viene richiesto con un’azione esplicita; i promemoria di prossimità funzionano solo mentre il prototipo resta aperto, non in background. L’AI conversazionale e le risposte web sintetizzate restano future. La chat mostra la risposta dopo almeno 1,5 secondi. La dettatura e la lettura vocale dipendono dal supporto del dispositivo/browser. Non ci sono login né sincronizzazione: l’account multi-dispositivo resta un requisito prioritario della futura app, insieme all’elaborazione dell’intera galleria solo previo consenso esplicito.

Per palette, tipografia, spaziatura, componenti e riferimenti per Expo, consulta [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

## Requisiti futuri da preservare

La futura app installabile (React Native/Expo) dovrà consentire l’accesso con account personale e la sincronizzazione di note, attività e archivio fra tutti i dispositivi collegati. L’analisi dell’intera galleria richiede consenso esplicito e revocabile; se negato, resta possibile caricare o scattare singole foto. L’OCR stampato nel prototipo è un riferimento locale: la futura app dovrà aggiungere scrittura a mano, riconoscimento visivo dei veicoli, maggiore robustezza su foto difficili, fonte/confidenza e gestione affidabile dello storico. Non sostituire record recenti con dati obsoleti senza verifica.

## File

- `index.html` — shell, navigazione e dialog riutilizzabile.
- `styles.css` e `ios-appearance.css` — componenti, linguaggio visivo condiviso e layout responsive.
- `app.js` — dati dimostrativi, renderer e interazioni locali.
- `document-ocr.js` e `photo-intake.js` — estrazione locale, collegamento pagine, incertezze e anteprime.
- `command-intent.js` — interpretazione locale di promemoria, sveglie, attività, note e archiviazione.
- `vendor/tesseract/` — worker, motore WebAssembly, modelli linguistici e note di licenza.

La Ricerca esterna usa una conversazione dedicata: ogni domanda resta nello storico locale e riceve collegamenti a Google, ChatGPT o ai domini selezionati. Google apre risultati live; ChatGPT si apre separatamente con la domanda pronta da copiare. Puoi scaricare un brief Markdown con la domanda e i collegamenti. Il prototipo non legge le pagine, non genera una risposta web e non crea file di contenuto arbitrario: per risposte sintetizzate e file generati su richiesta servirà in futuro un servizio AI/search collegato, non incluso in questo prototipo.
