const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const ocrSource = fs.readFileSync(path.join(root, 'document-ocr.js'), 'utf8');
const intakeSource = fs.readFileSync(path.join(root, 'photo-intake.js'), 'utf8');

function createPhotoApp({ text, confidence = 94, failWorker = false, native } = {}) {
  const storage = new Map();
  const files = new Map();
  const listeners = new Map();
  const classList = { add() {}, remove() {}, toggle() {}, contains() { return false; } };
  const main = { innerHTML: '', focus() {}, querySelectorAll() { return []; } };
  const modalContent = { innerHTML: '', querySelectorAll() { return []; } };
  const modal = { open: false, showModal() { if (this.open) throw new Error('Dialog already open'); this.open = true; }, close() { this.open = false; }, querySelectorAll() { return []; } };
  const taskCount = { textContent: '' };
  const toast = { textContent: '', classList };
  const document = {
    body: { classList },
    visibilityState: 'visible',
    querySelectorAll() { return []; },
    querySelector() { return null; },
    getElementById(id) { return id === 'main' ? main : id === 'modal' ? modal : id === 'modal-content' ? modalContent : id === 'task-count' ? taskCount : id === 'toast' ? toast : null; },
    addEventListener(type, callback) { const list = listeners.get(type) || []; list.push(callback); listeners.set(type, list); }
  };
  const context = {
    document,
    navigator: {},
    location: { href: 'http://127.0.0.1:4173/' },
    isSecureContext: false,
    localStorage: { getItem(key) { return storage.get(key) ?? null; }, setItem(key, value) { storage.set(key, String(value)); }, removeItem(key) { storage.delete(key); } },
    console: { warn() {}, error() {}, log() {} },
    requestAnimationFrame() {},
    setTimeout, clearTimeout, setInterval, clearInterval,
    URL, Intl, Date, Map, Set, Promise, Math,
    Response,
    Tesseract: {
      async createWorker() {
        if (failWorker) throw new Error('OCR worker non disponibile');
        return {
          async setParameters() {},
          async recognize(image) { return { data: { text: typeof text === 'function' ? text(image) : (text || ''), confidence, blocks: null } }; }
        };
      }
    }
  };
  context.window = context;
  if (native) context.PersonalAINative = native;
  vm.createContext(context);
  vm.runInContext(ocrSource, context, { filename: 'document-ocr.js' });
  vm.runInContext(appSource, context, { filename: 'app.js' });
  context.PersonalAIApp.saveMedia = async (file, key) => { files.set(key, file); return true; };
  context.PersonalAIApp.readMedia = async key => files.get(key) || null;
  context.PersonalAIApp.syncReminderAlerts = () => { context.syncCalls = (context.syncCalls || 0) + 1; };
  vm.runInContext(intakeSource, context, { filename: 'photo-intake.js' });
  return { context, storage, files, modal, modalContent };
}

const clearPolicyText = [
  'Certificato di assicurazione',
  'Polizza n. ZX-90876',
  'Targa AB123CD',
  'Decorrenza dal 02/05/2026 alle 23:59 del 02/05/2027',
  'Yamaha XT 600 E',
  'Premio totale € 340,93',
  'Verti Motoplatinum'
].join('\n');
const identityCardText = [
  'CARTA DI IDENTITÀ · IDENTITY CARD',
  'Numero documento / Document No. CA12345AA',
  'Cognome / Surname Rossi',
  'Nome / Given names Maria Elena',
  'Data di nascita / Date of birth 12/04/1987',
  'Luogo di nascita / Place of birth Bologna (BO)',
  'Sesso / Sex F',
  'Cittadinanza / Nationality ITALIANA',
  'Data di emissione / Date of issue 12/04/2020',
  'Data di scadenza / Date of expiry 12/04/2030',
  'Codice fiscale RSSMRA87D52A944X'
].join('\n');

const photo = (name, lastModified = 100) => ({ name, type: 'image/jpeg', size: 80000, lastModified });

test('the iPhone photo flow uses native Vision instead of the web-only Tesseract worker', async () => {
  let recognized = 0;
  const app = createPhotoApp({ native: { isNative:true, async recognizeImage(){ recognized++; return { text:clearPolicyText, confidence:94, blocks:[] }; } } });
  await app.context.addLocalDocument(photo('iphone-policy.jpg'));
  const record = app.context.PersonalAIApp.state.documents.find(item => item.ocrPages?.length);
  assert.equal(recognized, 1);
  assert.equal(record.plate, 'AB123CD');
  assert.equal(record.expiryDate, '2027-05-02');
});

test('an iPhone PDF is OCR-read page by page and its extracted fields are searchable archive data', async () => {
  const app = createPhotoApp({ native: { isNative:true, async recognizePDF(){ return { pageCount:2, pages:[{ text:clearPolicyText, confidence:94, blocks:[] }, { text:'Certificato di assicurazione · Carta internazionale', confidence:89, blocks:[] }] }; } } });
  await app.context.addLocalDocument({ name:'polizza.pdf', type:'application/pdf', size:420000, lastModified:701 });
  const record = app.context.PersonalAIApp.state.documents.find(item => item.type === 'PDF');
  assert.ok(record);
  assert.match(record.ocrText, /Carta internazionale/);
  assert.equal(record.plate, 'AB123CD');
  assert.equal(record.expiryDate, '2027-05-02');
  assert.equal(record.category, 'Veicoli');
  assert.ok(app.files.has(record.mediaKey));
});

test('a vehicle registration PDF is indexed, searchable and exposes a correction editor', async () => {
  const booklet=['CARTA DI CIRCOLAZIONE','A AB123CD','B 03/06/2018','C.1.1 RUSSO DANIELE','D.1 FIAT','D.3 PANDA','E ZFA12345678901234','J M1','P.1 1242 cm3','P.2 51 kW','P.3 BENZINA','S.1 5','ULTIMA REVISIONE 12/05/2024','ESITO REVISIONE REGOLARE'].join('\n');
  const app=createPhotoApp({native:{isNative:true,async recognizePDF(){return {pageCount:1,pages:[{text:booklet,confidence:93,blocks:[]}]};}}});
  await app.context.addLocalDocument({name:'libretto.pdf',type:'application/pdf',size:240000,lastModified:883});
  const doc=app.context.PersonalAIApp.state.documents.find(item=>item.documentType==='vehicleRegistration');
  assert.ok(doc);
  assert.equal(doc.plate,'AB123CD');
  assert.equal(doc.ownerName,'RUSSO DANIELE');
  app.context.PersonalAIApp.handleMessage('Qual è la targa del libretto di Daniele Russo?','text',false);
  assert.match(app.context.PersonalAIApp.state.messages.at(-1).html,/AB123CD/);
  app.context.handleAction('doc-open',{dataset:{id:doc.id}});
  assert.match(app.modalContent.innerHTML,/Verifica \/ Inserisci o correggi i dati/);
  app.context.handleAction('edit-photo-info',{dataset:{id:doc.id}});
  assert.match(app.modalContent.innerHTML,/name="structured_ownerName"/);
  assert.match(app.modalContent.innerHTML,/name="structured_lastRevisionDate"/);
});

test('an identity-card PDF is indexed into personal fields and the assistant answers identity questions', async () => {
  const app = createPhotoApp({ native: { isNative:true, async recognizePDF(){ return { pageCount:2, pages:[{ text:identityCardText, confidence:96, blocks:[] }, { text:'Carta d’identità · pagina 2', confidence:91, blocks:[] }] }; } } });
  await app.context.addLocalDocument({ name:'carta-identita.pdf', type:'application/pdf', size:360000, lastModified:812 });
  const doc = app.context.PersonalAIApp.state.documents.find(item => item.type === 'PDF');
  assert.ok(doc);
  assert.equal(doc.isIdentity, true);
  assert.equal(doc.identityNumber, 'CA12345AA');
  assert.equal(doc.identitySurname, 'Rossi');
  assert.equal(doc.identityGivenName, 'Maria Elena');
  assert.equal(doc.identityBirthDate, '1987-04-12');
  assert.equal(doc.identityBirthPlace, 'Bologna (BO)');
  assert.equal(doc.identityExpiryDate, '2030-04-12');
  assert.equal(doc.identityTaxCode, 'RSSMRA87D52A944X');
  assert.equal(doc.category, 'Documenti personali');
  await app.context.handleAction('edit-photo-info', { dataset: { id: doc.id } });
  assert.match(app.modalContent.innerHTML, /name="structured_identityGivenName"/);
  assert.match(app.modalContent.innerHTML, /name="structured_identityTaxCode"/);
  assert.match(app.modalContent.innerHTML, /name="notes"/);
  assert.doesNotMatch(app.modalContent.innerHTML, /name="structured_(?:make|model|plate)"/);
  app.context.PersonalAIApp.handleMessage('Quali dati contiene la mia carta di identità?', 'text', false);
  const reply = app.context.PersonalAIApp.state.messages.at(-1);
  assert.match(reply.html, /CA12345AA/);
  assert.match(reply.html, /Maria Elena/);
  assert.match(reply.html, /2030-04-12/);
  assert.match(reply.html, /RSSMRA87D52A944X/);
  assert.ok(reply.sources.includes(doc.id));
});

test('a previously uploaded raw identity PDF remains answerable even without precomputed identity fields', () => {
  const app = createPhotoApp();
  const oldDoc = { id:'legacy-cie', title:'documento-personale.pdf', type:'PDF', category:'Importati', excerpt:identityCardText, ocrText:identityCardText, date:'2026-11-08', source:'PDF letto sul dispositivo' };
  app.context.PersonalAIApp.state.documents.unshift(oldDoc);
  app.context.PersonalAIApp.handleMessage('Mi dici il codice fiscale sulla carta di identità?', 'text', false);
  const reply = app.context.PersonalAIApp.state.messages.at(-1);
  assert.match(reply.html, /RSSMRA87D52A944X/);
  assert.doesNotMatch(reply.html, /CA12345AA/);
  assert.match(reply.html, /Codice fiscale/);
  assert.ok(reply.sources.includes(oldDoc.id));
});

test('the assistant answers a requested identity field for the named person only', () => {
  const app = createPhotoApp();
  const danieleText = identityCardText.replaceAll('Rossi','Russo').replaceAll('Maria Elena','Daniele').replace('RSSMRA87D52A944X','RSSDNL80A01H294X');
  app.context.PersonalAIApp.state.documents.unshift(
    {id:'daniele-cie',title:'Carta Daniele Russo',type:'PDF',category:'Documenti personali',documentType:'identity',isIdentity:true,identityGivenName:'Daniele',identitySurname:'Russo',identityTaxCode:'RSSDNL80A01H294X',ocrText:danieleText,excerpt:danieleText,date:'2026-11-08'},
    {id:'maria-cie',title:'Carta Maria Rossi',type:'PDF',category:'Documenti personali',documentType:'identity',isIdentity:true,identityGivenName:'Maria Elena',identitySurname:'Rossi',identityTaxCode:'RSSMRA87D52A944X',ocrText:identityCardText,excerpt:identityCardText,date:'2026-11-08'}
  );
  app.context.PersonalAIApp.handleMessage('Qual è il codice fiscale di Daniele Russo?', 'text', false);
  const reply=app.context.PersonalAIApp.state.messages.at(-1);
  assert.match(reply.html,/RSSDNL80A01H294X/);
  assert.doesNotMatch(reply.html,/RSSMRA87D52A944X/);
  assert.ok(reply.sources.includes('daniele-cie'));
  assert.equal(reply.sources.includes('maria-cie'),false);
});

test('a selected photo is read and indexed automatically with only an optional short naming field', async () => {
  const app = createPhotoApp({ text: clearPolicyText });
  await app.context.addLocalDocument(photo('policy-front.jpg'));
  const record = app.context.PersonalAIApp.state.documents.find(item => item.ocrPages?.length);
  assert.ok(record);
  assert.equal(record.vehicle, 'Yamaha XT 600 E');
  assert.equal(record.plate, 'AB123CD');
  assert.equal(record.policyNumber, 'ZX-90876');
  assert.equal(record.expiryDate, '2027-05-02');
  assert.equal(record.ocrPages.length, 1);
  assert.equal(app.files.size, 1);
  assert.match(app.modalContent.innerHTML, /Salvato in Archivio/);
  assert.doesNotMatch(app.modalContent.innerHTML, /data-form="photo-info"/);
  assert.match(app.modalContent.innerHTML, /data-form="photo-title"/);
  assert.ok(JSON.stringify(JSON.parse(app.storage.get('personal-ai-prototype-v2')).documents).includes('ZX-90876'));
});

test('a multi-photo upload clearly flags unreadable images and opens a direct review path', async () => {
  const app = createPhotoApp({ text: 'Documento personale con testo non nitido. '.repeat(6), confidence: 51 });
  await app.context.importGalleryFiles([photo('personal-a.jpg', 301), photo('personal-b.jpg', 302)]);
  const records = app.context.PersonalAIApp.state.documents.filter(item => item.ocrPages?.length);
  assert.equal(records.length, 2);
  assert.ok(records.every(item => item.reviewRequired));
  assert.match(app.modalContent.innerHTML, /Ho conservato tutte le foto/);
  assert.match(app.modalContent.innerHTML, /Rivedi la foto/);
  assert.match(app.modalContent.innerHTML, /una lettura migliore/);
});

test('the assistant can retrieve the extracted policy and link back to its pages', async () => {
  const app = createPhotoApp({ text: clearPolicyText });
  await app.context.addLocalDocument(photo('policy-front.jpg'));
  app.context.PersonalAIApp.handleMessage('Quando scade la polizza della Yamaha XT 600 E?', 'text', false);
  const reply = app.context.PersonalAIApp.state.messages.at(-1);
  assert.equal(reply.role, 'ai');
  assert.match(reply.html, /2 maggio 2027/i);
  assert.match(reply.html, /Apri documento e tutte le pagine/);
});

test('two clearly matching photos are kept under one policy with both pages', async () => {
  const app = createPhotoApp({ text: clearPolicyText });
  await app.context.importGalleryFiles([photo('policy-page-1.jpg', 101), photo('policy-page-2.jpg', 102)]);
  const records = app.context.PersonalAIApp.state.documents.filter(item => item.ocrPages?.length);
  assert.equal(records.length, 1);
  assert.equal(records[0].ocrPages.length, 2);
  assert.match(app.modalContent.innerHTML, /2 pagine/);
  assert.equal(app.files.size, 2);
  await app.context.handleAction('doc-open', { dataset: { id: records[0].id } });
  assert.equal((app.modalContent.innerHTML.match(/class="ocr-page-card"/g) || []).length, 2);
  assert.match(app.modalContent.innerHTML, /Pagina 2/);
  assert.match(app.modalContent.innerHTML, /data-action="delete-doc"/);
});

test('an ambiguous second page asks once, then links both pages on confirmation', async () => {
  const app = createPhotoApp({ text: file => file.name.startsWith('policy') ? clearPolicyText : 'Dettagli del documento stampati. '.repeat(6) });
  await app.context.importGalleryFiles([photo('policy-page.jpg', 201), photo('other-page.jpg', 202)]);
  assert.match(app.modalContent.innerHTML, /possibile pagina collegata/i);
  assert.equal(app.context.PersonalAIApp.state.documents.filter(item => item.ocrPages?.length).length, 0);
  await app.context.handleAction('group-photo-pages', { dataset: {} });
  const records = app.context.PersonalAIApp.state.documents.filter(item => item.ocrPages?.length);
  assert.equal(records.length, 1);
  assert.equal(records[0].ocrPages.length, 2);
});

test('low-confidence expiry is withheld and cannot schedule an insurance alert', async () => {
  const app = createPhotoApp({ text: clearPolicyText, confidence: 40 });
  app.context.PersonalAIApp.state.settings.insuranceAlerts = true;
  await app.context.addLocalDocument(photo('blurry-policy.jpg'));
  const record = app.context.PersonalAIApp.state.documents.find(item => item.ocrPages?.length);
  assert.equal(record.expiryDate, undefined);
  assert.equal(record.reviewRequired, true);
  assert.match(app.modalContent.innerHTML, /Rifai la foto|da controllare/i);
  assert.match(app.modalContent.innerHTML, /Inserisci o correggi i dati/);
  assert.equal(app.context.syncCalls || 0, 0);
  await app.context.handleAction('doc-open', { dataset: { id: record.id } });
  assert.match(app.modalContent.innerHTML, /Inserisci o correggi/);
  await app.context.handleAction('edit-photo-info', { dataset: { id: record.id } });
  assert.match(app.modalContent.innerHTML, /name="structured_policyNumber"/);
  assert.match(app.modalContent.innerHTML, /name="structured_expiryDate"/);
});

test('if the OCR worker cannot start, selected photos are still saved for retry', async () => {
  const app = createPhotoApp({ failWorker: true });
  await app.context.addLocalDocument(photo('unreadable.jpg'));
  const record = app.context.PersonalAIApp.state.documents.find(item => item.reviewRequired);
  assert.ok(record);
  assert.equal(record.ocrPages.length, 1);
  assert.equal(app.files.size, 1);
  assert.match(app.modalContent.innerHTML, /non ha potuto leggere/i);
  assert.match(app.modalContent.innerHTML, /retry-upload/);
});

test('photo controls include direct camera capture and multi-page selection', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /id="photo-input"[^>]*capture="environment"/);
  assert.match(html, /id="photo-single-input"[^>]*accept="image\/\*"/);
  assert.match(html, /id="photo-multi-input"[^>]*multiple/);
  assert.ok(html.indexOf('photo-intake.js') > html.indexOf('app.js'));
});

test('adding another matching page preserves data corrected by the user', async () => {
  const app = createPhotoApp({text:clearPolicyText});
  await app.context.addLocalDocument(photo('first.jpg',601));
  const record = app.context.PersonalAIApp.state.documents.find(item => item.ocrPages?.length);
  Object.assign(record,{extractionReviewed:true,make:'Yamaha',model:'XT 600 corretto',title:'La mia moto',excerpt:'Dati verificati'});
  app.modal.close();
  await app.context.addLocalDocument(photo('second.jpg',602));
  assert.equal(record.ocrPages.length,2);
  assert.equal(record.model,'XT 600 corretto');
  assert.equal(record.title,'La mia moto');
  assert.equal(record.excerpt,'Dati verificati');
});

test('failure to store an additional page leaves the existing document intact', async () => {
  const app = createPhotoApp({text:clearPolicyText});
  await app.context.addLocalDocument(photo('first.jpg',701));
  const record = app.context.PersonalAIApp.state.documents.find(item => item.ocrPages?.length);
  const originalKey=record.mediaKey;
  app.context.PersonalAIApp.saveMedia=async()=>{throw Error('Spazio esaurito');};
  app.modal.close();
  await app.context.addLocalDocument(photo('second.jpg',702));
  assert.equal(record.ocrPages.length,1);
  assert.equal(record.mediaKey,originalKey);
  assert.equal(record.expiryDate,'2027-05-02');
  assert.equal(app.files.size,1);
});
