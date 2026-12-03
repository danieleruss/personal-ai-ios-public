# Personal AI — design system

## Revisione mobile prima dell’installazione

Colori e superfici della chat usano token semantici in entrambi i temi; le risposte AI hanno un colore esplicito per evitare eredità dal tema chiaro. Controlli principali e pulsanti dei modali hanno area minima 44×44, i campi su telefoni stretti vanno su una colonna e gli input data/ora possono restringersi senza overflow. La tastiera usa `visualViewport` e safe area. Movimento ridotto disattiva anche ingresso dei dialoghi e scorrimento animato.

L’editor delle attività comprende ricorrenza e preavviso, con filtri Oggi/Prossimi 7 giorni e modifica/rinvio rapidi. Una scelta esplicita “Solo attività” non viene annullata dal semplice inserimento dell’ora. La revisione OCR distingue le informazioni attendibili da quelle discordanti e preserva le correzioni manuali. I dettagli di prova e le funzioni future sono elencati in [REVISIONE-FUNZIONALE.md](REVISIONE-FUNZIONALE.md).

Nel target iPhone le sveglie sono integrate con AlarmKit iOS 26+, con autorizzazione distinta dalle notifiche. I paragrafi sotto che descrivono limiti della PWA si riferiscono al solo browser; non sono il comportamento del bridge iOS.

Il target iPhone aggiunto in `ios/` riutilizza questa interfaccia tramite Capacitor. `native/` contiene gli adattatori per voce, OCR Vision, notifiche e file iOS; la guida operativa è `IOS-INSTALLAZIONE.md`. La futura implementazione React Native/Expo può continuare a usare questo documento come riferimento. Un archivio dei sorgenti non equivale a una build firmata e testata su iPhone.

## Direzione visiva

Un’interfaccia familiare come le app di sistema iOS: fondo grigio raggruppato, superfici chiare, blu di sistema, testo San Francisco, separatori sottili e barre traslucide. Ogni pagina mantiene la propria struttura funzionale dentro lo stesso linguaggio visivo. Le animazioni sono brevi e rispettano `prefers-reduced-motion`.

## Palette

| Token CSS | Chiaro | Scuro | Uso |
| --- | --- | --- | --- |
| `--canvas` | `#F2F2F7` | `#000000` | Sfondo raggruppato |
| `--surface` | `#FFFFFF` | `#1C1C1E` | Schede, modali e compositore |
| `--surface-soft` | `#E5E5EA` | `#2C2C2E` | Sfondi secondari |
| `--ink` | `#1C1C1E` | `#F2F2F7` | Testo principale |
| `--ink-soft` | `#3A3A3C` | `#D1D1D6` | Testo secondario |
| `--muted` | `#6C6C70` | `#A1A1A6` | Metadati |
| `--line` | `#D1D1D6` | `#38383A` | Separatori |
| `--line-strong` | `#B8B8BF` | `#545458` | Bordi dei controlli |
| `--green` (nome storico del token) | `#007AFF` | `#0A84FF` | Navigazione e accenti blu |
| `--action` / `--on-action` | `#007AFF` / bianco | `#0A84FF` / bianco | Pulsante primario |
| `--chat-user-bg` / `--chat-user-ink` | `#D8EBFF` / `#102B45` | `#123B62` / `#F2F2F7` | Messaggio inviato |
| `--chip-bg` / `--chip-ink` | `#E5F1FF` / `#145DA0` | `#17283B` / `#A7D2FF` | Fonti e azioni secondarie |
| `--gold` / `--gold-soft` | `#FF9500` / `#FFF0DC` | `#FF9F0A` / `#392812` | Informazioni da rivedere |
| `--danger` / `--danger-soft` | `#FF3B30` / `#FFE8E6` | `#FF453A` / `#401D1A` | Errore e ritardo |
| `--focus-ring` | `#007AFF` | `#409CFF` | Focus tastiera |

La modalità scura usa token semantici su `body.dark`, con contrasto elevato per testi secondari e pulsanti. L’interruttore Tema è nel topbar e nelle impostazioni. La scelta resta in `localStorage` nel browser.

## Tipografia

- **Titoli, interfaccia e lettura:** font di sistema (`-apple-system`, BlinkMacSystemFont, `Segoe UI`, sans serif), pesi 400–720.
- **Gerarchia di riferimento:** titolo pagina 30–36 px; testo operativo 15–16 px su mobile; descrizioni e fonti almeno 12–13 px; controlli touch con altezza minima di 44 px. Il testo secondario può essere più compatto su desktop.
- Evitare testo lungo in maiuscolo; il maiuscolo con spaziatura è riservato alle etichette di categoria.

## Inserimento rapido

La Home è una chat mobile-first per aggiungere o ritrovare dati, senza pannelli da dashboard. Il microfono è in primo piano; il testo, la fotocamera e gli allegati restano alternative immediate. La risposta dimostrativa appare in chat dopo almeno 1,5 secondi. La ricerca presenta una risposta leggibile, la provenienza e le fonti senza elementi decorativi ingombranti.

## Spaziatura e forma

- Scala base a multipli di 4 px: `4, 8, 12, 16, 20, 24, 32, 48, 64`.
- Spazio tra titolo e contenuto: 20–28 px; tra schede: 12–20 px; padding delle schede: 14–24 px.
- Schede e gruppi: raggio 15–16 px; pannelli e input: 11–16 px; chip: raggio pieno.
- Bordo da 1 px con `--line`; preferire righe separate da un divisore alle ombre.
- Target interattivi consigliati per la ricostruzione mobile: almeno 44 × 44 px, con icone lineari da 16–20 px.

## Componenti riutilizzabili

I renderer attuali sono funzioni piccole e autonome in `app.js`; nella versione React Native possono diventare componenti con props e dati tipizzati.

| Componente web / renderer | Responsabilità | Props RN suggerite |
| --- | --- | --- |
| `composer` / barra di ricerca | Domanda, input vocale, foto, allegato e invio | `value`, `onChange`, `onSubmit`, `onVoice`, `onCamera`, `onAttach` |
| `demo-message` / messaggio AI | Autore, risposta, ora e fonti collegate | `role`, `content`, `timestamp`, `sources` |
| `document-card` / `source-card` | Tipo, anteprima, categoria, data e provenienza | `document`, `onPress` |
| `task-row` / `task-mini` | Stato, testo, scadenza, categoria e ricorrenza | `task`, `onToggle`, `onPress` |
| `due-item` / `event-row` | Data, titolo, luogo e indicatore | `item`, `variant`, `onPress` |
| `nav-item` / `bottom-item` | Sezione, icona, selezione, conteggio | `route`, `label`, `icon`, `active`, `badge`, `onPress` |
| `modal-frame` | Titolo, contenuto, chiusura e azioni | `visible`, `title`, `children`, `actions`, `onDismiss` |
| `btn` / `icon-button` | Azione primaria, secondaria o icon-only | `variant`, `size`, `icon`, `disabled`, `onPress` |
| `switch` / `task-priority` | Preferenze e stato dell’attività | `value`, `label`, `tone`, `onChange` |
| `ocr-progress` / `ocr-review-warning` | Avanzamento lettura, dati non certi e azioni per rifare o inserire i dati | `progress`, `uncertainFields`, `onRetake`, `onReplace`, `onManualEdit` |
| `ocr-page-card` | Anteprima e sostituzione di ogni pagina dello stesso documento | `page`, `index`, `onOpen`, `onReplace` |

Le icone sono SVG inline con tratto uniforme da 1,7 px; per React Native si possono convertire in componenti SVG o in un set iconografico locale equivalente.

## Schermate e navigazione

- **Home:** conversazione unica con storico sopra e compositore fissato in basso; ingresso voce, testo, foto e allegati; status della destinazione dei contenuti. Le domande alla memoria ricevono risposta nella chat, con fonti apribili.
- **Archivio:** ricerca testuale locale, categorie e ordine cronologico. La raccolta “Foto dalla galleria” è un filtro dedicato ai soli elementi importati dalla galleria; le foto aggiunte singolarmente restano nelle altre viste. Le foto assicurative collegate aprono un dettaglio con tutte le pagine originali, dati estratti e testo OCR.
- **Ricerca personale:** domanda in linguaggio naturale, risposta locale dimostrativa, fonti apribili e date di origine.
- **Ricerca esterna:** pagina distinta dalla memoria personale. Permette di scegliere Google, ChatGPT e siti/domini specifici; apre le fonti esterne in schede separate. Non ci sono API o aggregazione automatica nel prototipo.
- **Attività:** liste Da fare, Completate, In ritardo e Ricorrenti; conteggi e creazione manuale. Il controllo circolare completa o riapre una voce.
- **Calendario:** viste giorno, settimana e mese; navigazione per data; agenda giornaliera ed eventi dimostrativi. È possibile aggiungere un evento al calendario.
- **Luoghi:** luoghi personali, promemoria associati e interruttori. La mappa è illustrativa e non usa la posizione del dispositivo. La schermata è raggiungibile dalla scheda Luoghi in Home e dalla navigazione laterale desktop.
- **Profilo:** preferenze dimostrative, tema, privacy, archivio ed esportazione informativa.

Su mobile la barra inferiore contiene cinque voci: Home, Archivio, Attività, Calendario e Profilo. La ricerca rapida rimane nella barra superiore; Luoghi è collegato dalla Home. Su tablet la barra laterale si compatta; su desktop resta espansa.

La prima apertura mostra una configurazione per nome, fuso orario, canale preferito, riepilogo e preferenze facoltative. Quando l’utente scatta o seleziona una singola foto, il prototipo legge automaticamente il testo stampato nel browser e non invia il file a un server. Se la lettura è incerta, la persona può rifare/sostituire la foto oppure aprire una revisione facoltativa dei campi da correggere. La scelta di importare foto dalla galleria resta separata, esplicita e limitata ai file selezionati in quel momento; non c’è scansione continua o in background.

Le note manuali hanno un pannello per avviso singolo: data, ora, luogo, canale push/sveglia e preavviso. L’audio della chat viene inviato al termine della dettatura; la risposta viene ripulita dai controlli e dai separatori grafici, pronunciata con la migliore voce italiana disponibile e seguita da un solo turno di ascolto per una replica. La scelta vocale ambigua usa il canale predefinito, così l’app non ripete la stessa domanda. La qualità della sintesi dipende dalle voci installate nel browser/dispositivo. La dettatura nel pannello vocale invia la frase automaticamente quando il riconoscimento termina. Il promemoria è rappresentato anche in Attività e Calendario. Il toggle assicurazioni, quando attivo, genera una voce 7 giorni prima della scadenza confermata e una alla scadenza; quando è spento, non genera questi avvisi automatici.

## Adattamento React Native / Expo

- Mantenere token semantici come colori, spaziature e raggi in un modulo `theme`, con varianti `light` e `dark`.
- Sostituire la griglia CSS con `Flexbox`, `ScrollView` e `FlatList`; usare `useWindowDimensions` per il passaggio tra barra inferiore e laterale.
- Modellare documenti, attività, eventi e luoghi con tipi distinti; mantenere gli stati vuoti e le etichette accessibili associati ai componenti.
- Conservare i metadati su storage locale cifrato/app-owned nella versione mobile. Richiedere permessi media solo dopo una spiegazione e una scelta esplicita; offrire comunque selezione o scatto manuale delle singole foto se il consenso alla libreria viene negato.
- Collegare il controllo di scadenze solo a date estratte e confermate dall’utente, includere fonte e data di estrazione, e rispettare il toggle globale e quello specifico per categoria.
- Usare `Pressable` con stato focus/pressed, area di tocco ampia, `accessibilityLabel` e feedback aptico leggero dove appropriato.
- Animare ingresso e feedback con `Animated` o Reanimated, rispettando l’impostazione di movimento ridotto del sistema.
- Il prototipo esegue OCR locale del testo stampato con Tesseract.js; la lettura manoscritta e il riconoscimento visivo di veicoli non sono implementati. Notifiche di sistema native, geolocalizzazione e accesso alla galleria in background richiedono la futura app mobile. La dettatura usa l’eventuale servizio del browser.

## Promemoria integrati

La sezione Promemoria adotta su iPhone la gerarchia e i gesti visivi familiari di Promemoria iOS: riepiloghi Oggi/Programmato/Tutti/Contrassegnati, elenchi personali, conteggi, righe con completamento e contrassegno, creazione rapida e sezione completati. La struttura è adattata ai contenuti e alle azioni di Personal AI.

## Linguaggio visivo iOS condiviso

Dal build 22, tutte le pagine usano un sistema visivo comune ispirato alle app di sistema Apple: caratteri nativi, grigio raggruppato, superfici bianche, blu di sistema, separatori sottili, barre traslucide e controlli con area tattile ampia. Archivio adotta righe compatte con anteprima e metadati; Calendario conserva la griglia mese; Home mantiene la conversazione; Luoghi e Profilo usano sezioni raggruppate. La modalità scura applica gli stessi ruoli cromatici. Le regole condivise vivono in `ios-appearance.css`, caricato dopo gli stili base.

Note, promemoria e calendario condividono gli stessi record locali. Una nota può generare un promemoria collegato; il promemoria e l’agenda aprono la nota originale; un evento del calendario può essere associato a una nota. Personal AI consulta l’archivio, i promemoria e gli eventi nelle domande e mostra le fonti salvate. La sincronizzazione Apple usa le raccolte dedicate Personal AI: i dettagli della nota sono copiati nella descrizione del relativo promemoria/evento, mentre il collegamento al record resta gestito da Personal AI.

L’app non usa un backend: i dati restano nel dispositivo e non si sincronizzano da soli tra dispositivi. Apple documenta tag e Smart Lists filtrate per date, luoghi, contrassegni e priorità ([tag](https://support.apple.com/en-euro/guide/iphone/iph474a6685c/ios), [Smart Lists](https://support.apple.com/en-mide/guide/iphone/iphe882772ed/27/ios)).

**Requisito account prioritario:** login per utente e sincronizzazione di archivio, note e attività da ogni dispositivo collegato. Non sviluppare backend senza richiesta successiva; non dimenticare il requisito nella pianificazione.

**Galleria e riconoscimento:** scansione completa solo dopo consenso esplicito e revocabile; se l’utente rifiuta o ignora, caricamento/scatto singolo sempre disponibile. Il prototipo usa OCR locale del testo stampato; può fallire su foto mosse, inclinate e scrittura a mano, quindi mostra incertezze e invita a rifare o sostituire la pagina. Non riconosce visivamente il modello di un veicolo né sincronizza dati. La futura estrazione deve comprendere testo manoscritto, date e modelli/marche di veicoli, mostrare fonte e confidenza, gestire duplicati e storico e non sostituire record validi con quelli obsoleti senza una decisione attendibile. Apple Vision è un riferimento tecnico per OCR on-device ([documentazione](https://developer.apple.com/documentation/vision/recognizing-text-in-images)).

## Animazioni e comportamento touch

- Ingresso schermata: dissolvenza e spostamento verticale molto breve, senza animazioni vistose o persistenti.
- Chat: il nuovo messaggio entra con una piccola curva elastica; lo storico resta in alto e scorre in fondo all’invio e alla risposta. L’indicatore a tre punti segnala la risposta in preparazione.
- Attività: dopo la creazione compare in chat una scheda ricevuta; toccandola si apre Attività e la nuova riga viene portata al centro, evidenziata brevemente e poi torna allo stato normale.
- Controlli: feedback `:active` morbido, durata indicativa 160–220 ms; evitare molle forti su elenchi e testo.
- Rispetto di `prefers-reduced-motion: reduce`: rimuovere gli ingressi e gli spostamenti non essenziali, mantenendo cambi di stato e feedback leggibili.

## PWA e installazione di prova

Il prototipo espone un `manifest.webmanifest`, icone dedicate, viewport con `viewport-fit=cover` e spaziatura `safe-area-inset-*`. Il service worker mette in cache la shell e gli asset per la riapertura offline; worker, modelli e core OCR vengono memorizzati quando il browser li richiede. Per la schermata Home iOS serve pubblicare la cartella su HTTPS e aprirla in Safari; il prototipo non genera un `.ipa` e non equivale a un’app Expo firmata. Notifiche affidabili a app chiusa, sveglie native, account e sincronizzazione richiedono il futuro client mobile e i relativi servizi.

Per avviare l’anteprima locale: `node scripts/serve.cjs`. Per la suite di controlli locale: `node --test tests/prototype.test.cjs`.


La ricerca esterna è accessibile dall’icona di ricerca nel topbar e dalla pagina di ricerca personale; l’archivio conserva la sua ricerca privata separata. L’avatar del topbar visualizza l’iniziale del nome impostato nel profilo.
