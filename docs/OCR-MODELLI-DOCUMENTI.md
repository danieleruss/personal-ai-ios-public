# Modelli di lettura documenti

Questi schemi descrivono i campi tipici da estrarre. I test usano solo testo sintetico: non vengono salvate nel repository carte d’identità, polizze o altri documenti con dati personali.

## Tipi e campi

- **Carta d’identità / CIE:** nome, cognome, numero documento, codice fiscale, nascita e luogo di nascita, sesso, cittadinanza, emissione e scadenza.
- **Polizza assicurativa:** numero polizza, contraente e relativo codice fiscale quando stampato, compagnia, tipo di copertura, veicolo, targa, decorrenza, scadenza e premio.
- **Libretto / Documento Unico:** targa (A), prima immatricolazione (B), intestatario (C.1.1), marca (D.1), modello/nome commerciale (D.3), telaio (E), categoria (J), cilindrata (P.1), potenza (P.2), alimentazione (P.3), posti (S.1). La revisione è acquisita solo se è presente un’etichetta o un certificato che la dichiara esplicitamente; non viene dedotta dall’immatricolazione.
- **Fattura / ricevuta:** numero, fornitore, cliente, data, scadenza pagamento, totale e partita IVA.
- **Contratto:** numero, parti, decorrenza, termine e importo.
- **Documento sanitario:** numero referto, paziente, struttura, data esame, diagnosi, terapia, farmaci e controllo successivo. Il testo sanitario estratto è presentato come riportato sul documento, senza interpretazione o diagnosi aggiuntiva.
- **Altro:** conserva il testo OCR e consente di correggerlo; le informazioni prive di etichetta riconoscibile non vengono promosse a campi certi.

## Qualità e correzione

L’estrazione attuale combina OCR locale con regole deterministiche per etichette e codici. Il punteggio è un indicatore di leggibilità, non una garanzia di correttezza. Se un campo manca, è incerto o conflittuale viene segnalato. La scheda archivio offre sempre **Verifica / Inserisci o correggi i dati**; le correzioni vengono conservate localmente e usate dalla ricerca della chat.

La chat risponde al campo richiesto e, quando è indicata una persona, filtra il documento per nome/cognome. In caso di dato assente non lo inventa. Le fonti restano associate alla risposta e apribili dall’Archivio.

## Riferimenti pubblici per la struttura dei campi

- Ministero dell’Interno, [Caratteristiche della CIE](https://www.cartaidentita.interno.gov.it/cose-la-carta/caratteristiche-del-documento/): dati anagrafici e zona leggibile a macchina secondo ICAO 9303.
- Ministero delle Infrastrutture e dei Trasporti, [Documento Unico di Circolazione e di Proprietà](https://www.mit.gov.it/node/17026) e [documentazione tecnica del Documento Unico](https://www.mit.gov.it/documentazione/documento-unico).
- IVASS, [guida RC Auto](https://www.ivass.it/consumatori/imparaconivass/guide/Guida_3_RC_Auto_versione_web.pdf?language_id=3): terminologia e significato di contraente, premio e decorrenza.
- IVASS, [guida per capire le assicurazioni](https://www.ivass.it/consumatori/imparaconivass/guide/Guida_1_Capire_le_assicurazioni_Web_interattivo.pdf): lettura della decorrenza e delle scadenze.

## Limiti attuali

Non è un modello addestrato sui documenti né un servizio AI remoto: è una base locale verificabile. Layout particolari, manoscrittura, scansioni inclinate, timbri o foto sfocate possono produrre campi mancanti o errati; per questo la revisione manuale è sempre disponibile. I promemoria legati a date possono essere pianificati solo quando l’utente verifica il dato e configura l’avviso.
