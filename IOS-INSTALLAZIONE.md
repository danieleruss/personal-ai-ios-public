# Personal AI su iPhone, partendo da Windows

**Installazione sospesa su richiesta dell’utente.** Non avviare AltServer, firma, certificati o installazione finché non arriva un nuovo via libera. Le istruzioni sotto restano un riferimento per quel momento.

Il progetto iOS si trova in `ios/App/App.xcodeproj`. Usa Capacitor 8 e include l’interfaccia dentro l’app: non serve un sito pubblicato per aprirla. Il pacchetto `releases/Personal-AI-iOS-progetto.zip` contiene sorgenti e configurazione, **non è un file installabile sull’iPhone**.

La precedente [beta 1.0](https://github.com/danieleruss/personal-ai-ios/releases/tag/ios-beta-1.0) non contiene la revisione attuale. Il lavoro revisionato è sul ramo `review-mobile`; consulta [REVISIONE-FUNZIONALE.md](REVISIONE-FUNZIONALE.md) e il file di continuità per la build verificata. Un IPA non firmato richiede successivamente la firma personale o un percorso TestFlight.

## Il percorso adatto al tuo caso

Hai un PC Windows, un account GitHub e nessuna iscrizione Apple Developer. Il percorso preparato è:

1. Caricare il progetto in un repository **privato** del tuo account GitHub.
2. Aprire **Actions → Personal AI - iPhone → Run workflow**. Il workflow usa un Mac cloud standard, esegue i test, compila per iPhone e avvia l’app su un simulatore. Usa la quota GitHub Actions del tuo piano; controlla la disponibilità prima di avviare una build.
3. Al termine, nella stessa esecuzione scaricare **Artifacts → Personal-AI-iPhone**. Dentro ci sono `Personal-AI-unsigned.ipa` e una schermata del simulatore. Il file IPA deve ancora essere firmato per il tuo dispositivo.
4. Installare AltServer sul PC e AltStore Classic sull’iPhone seguendo la [guida ufficiale Windows](https://faq.altstore.io/altstore-classic/how-to-install-altstore-windows). Servono un Apple Account gratuito, il collegamento iniziale USB e la Modalità sviluppatore sull’iPhone. Inserisci le credenziali soltanto nel flusso dell’app di firma.
5. Aprire l’IPA da **My Apps → +** di AltStore. AltStore lo firma per il tuo iPhone e installa Personal AI con la sua icona.

Con l’account gratuito la firma scade dopo **7 giorni** e va rinnovata tramite AltStore/AltServer; sono consentite al massimo tre app installate con questo metodo. Vedi [limiti e rinnovo ufficiali](https://faq.altstore.io/altstore-classic/your-altstore). È un’installazione personale di sviluppo: non fornisce un link pubblico che qualunque iPhone possa installare.

## Per distribuire con un link TestFlight

Serve l’iscrizione [Apple Developer Program](https://developer.apple.com/programs/) e una build firmata caricata in App Store Connect. La revisione beta e la distribuzione TestFlight sono passaggi successivi; il workflow attuale non carica nulla su App Store Connect e non contiene certificati Apple.

## Funzioni adattate a iPhone

- Dettatura con Speech di iOS e risposta con AVSpeechSynthesizer. Il motore preferisce la voce italiana con qualità più alta installata sul dispositivo. Se disponibile usa riconoscimento sul dispositivo; altrimenti iOS può ricorrere al servizio Apple.
- Lettura delle foto con Apple Vision sul dispositivo, mantenendo il collegamento delle pagine assicurative e il percorso per correggere dati incerti. Non viene promessa una lettura certa di ogni foto o manoscritto.
- Fotocamera e selezione delle foto tramite i selettori di sistema; vengono elaborate soltanto le immagini scelte. La scansione completa e continua della galleria resta da sviluppare.
- Notifiche locali programmate in iOS, anche ad app chiusa, secondo permessi, Full immersion e impostazioni suoni. Sveglie di sistema tramite AlarmKit su iOS 26+, dopo consenso dedicato; non vengono aggiunte all’app Orologio. Nei sistemi precedenti la sveglia segnala l’incompatibilità e permette di scegliere una notifica. Il planner conserva i prossimi 60 avvisi per canale, ricalcolati alla riapertura e alle modifiche; ricorrenze e riepiloghi hanno una coda finita. Firma personale, autorizzazione AlarmKit e suono reale restano da provare sul dispositivo, dopo il via libera.
- Metadati salvati atomicamente e originali conservati nei file privati dell’app. Disinstallare l’app elimina i dati locali; account e sincronizzazione tra dispositivi sono ancora da implementare.
- Esportazione dei file tramite il pannello iOS **Condividi**, con **Salva su File**. Le ricerche esterne si aprono nel browser di sistema; non è stato aggiunto un backend AI.

## Comandi di sviluppo

Con Node.js 22 o successivo:

```sh
npm ci
npm test
npm run ios:prepare
npm run ios:package
```

`ios:prepare` compila le risorse web, sincronizza i plugin e applica permessi, icona, dichiarazioni privacy e codice Swift. È ripetibile su Windows. La compilazione Swift e la creazione dell’IPA richiedono Xcode 26+ su macOS, localmente oppure nel workflow GitHub.

I sorgenti canonici del bridge sono `native/ios/PersonalAIPlugin.swift`; lo script li include nel file AppDelegate già appartenente al target Xcode. Modifica il sorgente in `native`, poi riesegui `ios:prepare`. Non modificare `ios/App/App/public` o `dist` a mano.

## Stato della consegna

La [build finale di revisione](https://github.com/danieleruss/personal-ai-ios/actions/runs/42269705330), commit `7f55c3b`, ha superato 57 test JavaScript, compilazione Swift iPhone con AlarmKit e avvio nel simulatore. L’audit locale ha verificato 272 viste fra Chrome e WebKit; i flussi principali sono passati a tre dimensioni in entrambi. Il pacchetto conclusivo è nella [release privata di revisione](https://github.com/danieleruss/personal-ai-ios/releases/tag/ios-review-1.1). L’IPA è privo di firma personale; nessuna prova sul telefono dell’utente è stata eseguita. Non rinominare l’archivio sorgenti in `.ipa`.
