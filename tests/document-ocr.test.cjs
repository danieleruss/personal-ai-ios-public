const test = require('node:test');
const assert = require('node:assert/strict');
const OCR = require('../document-ocr.js');

const policyPage = [
  'Certificato di assicurazione',
  'Polizza n. ZX-90876',
  'Targa AB123CD',
  'Decorrenza dal 02/05/2026 alle 23:59 del 02/05/2027',
  'Yamaha XT 600 E',
  'Premio totale € 340,93',
  'Verti Motoplatinum'
].join('\n');

test('extracts searchable insurance fields from printed Italian text', () => {
  const result = OCR.parseDocument(policyPage, 92);
  assert.equal(result.fields.isInsurance, true);
  assert.equal(result.fields.vehicle, 'Yamaha XT 600 E');
  assert.equal(result.fields.plate, 'AB123CD');
  assert.equal(result.fields.policyNumber, 'ZX-90876');
  assert.equal(result.fields.startDate, '2026-05-02');
  assert.equal(result.fields.expiryDate, '2027-05-02');
  assert.equal(result.fields.premium, '340.93');
  assert.deepEqual(result.lowConfidence, []);
});

test('marks weak or missing insurance fields for review', () => {
  const result = OCR.parseDocument('Polizza\nTarga\nScadenza', 30);
  assert.equal(result.fields.expiryDate, '');
  assert.ok(result.lowConfidence.includes('testo'));
  assert.ok(result.lowConfidence.includes('targa'));
  assert.ok(result.lowConfidence.includes('scadenza'));
});

test('groups two policy pages by policy number, vehicle and expiry', () => {
  const first = OCR.parseDocument(policyPage, 92);
  const second = OCR.parseDocument('Targa AB123CD\nCertificato assicurazione\nValido fino al 02/05/2027\nMake of vehicle Yamaha', 91);
  const groups = OCR.groupPages([
    { fingerprint: 'first', name: 'pagina-uno.jpg', extraction: first },
    { fingerprint: 'second', name: 'pagina-due.jpg', extraction: second }
  ]);
  assert.equal(groups.length, 1);
  assert.equal(groups[0].pages.length, 2);
  assert.equal(groups[0].extraction.fields.plate, 'AB123CD');
  assert.equal(groups[0].extraction.fields.expiryDate, '2027-05-02');
});

test('does not merge the same vehicle when known expiry dates conflict', () => {
  const first = OCR.parseDocument(policyPage, 92);
  const second = OCR.parseDocument('Targa AB123CD\nPolizza QW-44221\nScadenza 02/05/2028\nCertificato assicurazione', 90);
  assert.equal(OCR.groupPages([
    { fingerprint: 'old', extraction: first },
    { fingerprint: 'new', extraction: second }
  ]).length, 2);
});

test('a renewal with the same policy number stays separate from the old term', () => {
  const old = OCR.parseDocument(policyPage, 94);
  const renewal = OCR.parseDocument(policyPage.replace(/2026/g, '2027').replace(/02\/05\/2027$/m, '02/05/2028'), 95);
  assert.equal(OCR.samePolicyTerm(old, renewal), false);
  assert.equal(OCR.groupPages([{extraction:old},{extraction:renewal}]).length, 2);
});

test('birth, purchase and signing dates cannot become an insurance expiry', () => {
  const result = OCR.parseDocument('Polizza ZX-90876\nTarga AB123CD\nNascita 10/04/1980\nData acquisto 13/07/2023\nFirma 02/05/2026', 96);
  assert.equal(result.fields.expiryDate, '');
  assert.ok(result.lowConfidence.includes('scadenza'));
});

test('conflicting dates on one page require review instead of selecting one', () => {
  const result = OCR.parseDocument('Polizza ZX-90876\nScadenza 02/05/2027\nValido fino al 03/05/2027', 96);
  assert.equal(result.fields.expiryDate, '');
  assert.deepEqual(result.conflicts.expiryDate, ['2027-05-02','2027-05-03']);
});

test('extracts identity fields from a synthetic CIE style label layout', () => {
  const result = OCR.parseDocument(['CARTA D’IDENTITÀ','COGNOME / SURNAME','RUSSO','NOME / GIVEN NAMES','DANIELE','NUMERO DOCUMENTO CA12345AB','CODICE FISCALE RSSDNL80A01H294X','DATA DI NASCITA 01/01/1980','SCADENZA 01/01/2030'].join('\n'), 92);
  assert.equal(result.fields.documentType, 'identity');
  assert.equal(result.fields.identitySurname, 'RUSSO');
  assert.equal(result.fields.identityGivenName, 'DANIELE');
  assert.equal(result.fields.identityTaxCode, 'RSSDNL80A01H294X');
  assert.equal(result.fields.identityNumber, 'CA12345AB');
});

test('does not mistake the printed NAME label for the identity holder given name', () => {
  const result = OCR.parseDocument(['CARTA D’IDENTITÀ','COGNOME / SURNAME: RUSSO','NOME / NAME: NAME','DANIELE','NUMERO DOCUMENTO: CA12345AB','CODICE FISCALE: RSSDNL80A01H294X'].join('\n'), 55);
  assert.equal(result.fields.identitySurname, 'RUSSO');
  assert.equal(result.fields.identityGivenName, 'DANIELE');
  assert.notEqual(result.fields.identityGivenName, 'NAME');
});

test('recovers policy number and vehicle details from noisy insurance OCR without inventing a bad expiry', () => {
  const result = OCR.parseDocument(['Certificato di assicurazione','Polizza n°; 2470410','Targa: BY31234','Scade allo: 23.60.4807 BE','DATI ASSICURATIVI BY31234 Yamaha XT 600'].join('\n'), 55);
  assert.equal(result.fields.documentType, 'insurance');
  assert.equal(result.fields.policyNumber, '2470410');
  assert.equal(result.fields.plate, 'BY31234');
  assert.equal(result.fields.make, 'Yamaha');
  assert.equal(result.fields.model, 'XT 600');
  assert.equal(result.fields.expiryDate, '');
  assert.ok(result.lowConfidence.includes('scadenza'));
});

test('reads the expiry from an international insurance card date table with OCR-spaced dates', () => {
  const result = OCR.parseDocument(['Certificato di assicurazione','3. VALID','FROM','TO','Day Month Year Day Month Year','02 05 2026 02 05 2027'].join('\n'), 75);
  assert.equal(result.fields.startDate, '2026-05-02');
  assert.equal(result.fields.expiryDate, '2027-05-02');
});

test('extracts the typed owner and vehicle facts from synthetic registration booklet OCR', () => {
  const result = OCR.parseDocument(['CARTA DI CIRCOLAZIONE','A AB123CD','B 03/06/2018','C.1.1 RUSSO DANIELE','D.1 FIAT','D.3 PANDA','E ZFA12345678901234','J M1','P.1 1242 cm3','P.2 51 kW','P.3 BENZINA','S.1 5','ULTIMA REVISIONE 12/05/2024','ESITO REVISIONE REGOLARE'].join('\n'), 91);
  assert.equal(result.fields.documentType, 'vehicleRegistration');
  assert.equal(result.fields.plate, 'AB123CD');
  assert.equal(result.fields.ownerName, 'RUSSO DANIELE');
  assert.equal(result.fields.make, 'FIAT');
  assert.equal(result.fields.model, 'PANDA');
  assert.equal(result.fields.vin, 'ZFA12345678901234');
  assert.equal(result.fields.lastRevisionDate, '2024-05-12');
});

test('extracts invoice facts without promoting unrelated dates to deadlines', () => {
  const result = OCR.parseDocument(['FATTURA N. 2026/124','FORNITORE: ACME SRL','CLIENTE: RUSSO DANIELE','DATA FATTURA: 04/03/2026','TOTALE DA PAGARE € 120,00'].join('\n'), 90);
  assert.equal(result.fields.documentType, 'invoice');
  assert.equal(result.fields.invoiceNumber, '2026/124');
  assert.equal(result.fields.supplier, 'ACME SRL');
  assert.equal(result.fields.customer, 'RUSSO DANIELE');
  assert.equal(result.fields.issueDate, '2026-03-04');
  assert.equal(result.fields.totalAmount, '120.00');
  assert.equal(result.fields.expiryDate, '');
});

test('extracts contract parties and validity separately from other dates', () => {
  const result = OCR.parseDocument(['CONTRATTO N. AB-1200','LOCATORE: ROSSI MARIO','CONDUTTORE: RUSSO DANIELE','DECORRENZA: 01/01/2026','SCADENZA CONTRATTO: 31/12/2026','CANONE € 800,00'].join('\n'), 90);
  assert.equal(result.fields.documentType, 'contract');
  assert.equal(result.fields.contractNumber, 'AB-1200');
  assert.match(result.fields.contractParty, /ROSSI|RUSSO/);
  assert.equal(result.fields.contractStartDate, '2026-01-01');
  assert.equal(result.fields.contractEndDate, '2026-12-31');
  assert.equal(result.fields.contractAmount, '800,00');
});

test('extracts labeled medical document fields without inventing a diagnosis', () => {
  const result = OCR.parseDocument(['REFERTO N. LAB-2026-10','PAZIENTE: RUSSO DANIELE','STRUTTURA: AMBULATORIO CENTRALE','DATA ESAME: 06/11/2026','DIAGNOSI: controllo periodico','TERAPIA: nessuna','CONTROLLO SUCCESSIVO: 06/11/2027'].join('\n'), 89);
  assert.equal(result.fields.documentType, 'medical');
  assert.equal(result.fields.patientName, 'RUSSO DANIELE');
  assert.equal(result.fields.healthProvider, 'AMBULATORIO CENTRALE');
  assert.equal(result.fields.examDate, '2026-11-06');
  assert.equal(result.fields.diagnosis, 'controllo periodico');
  assert.equal(result.fields.followUpDate, '2027-11-06');
});
