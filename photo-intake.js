(function installPhotoIntake(global) {
  'use strict';

  const app = global.PersonalAIApp;
  if (!app || !global.PersonalAIOCR) return;

  const original = {
    addLocalDocument: global.addLocalDocument,
    importGalleryFiles: global.importGalleryFiles,
    handleAction: global.handleAction,
    insuranceAnswer: global.insuranceAnswer,
    insuranceForVehicle: global.insuranceForVehicle,
    openDocModal: global.openDocModal,
    closeModal: global.closeModal
  };

  let workerPromise = null;
  let previewUrls = [];
  let previewGeneration = 0;
  let replacement = null;
  let operation = 0;
  let activeFile = 0;
  let activeTotal = 1;
  let pendingBatch = null;
  let processingQueue = Promise.resolve();
  let deferredBatchSave = Promise.resolve();
  const esc = app.esc;
  const icon = app.icon;
  const OCR = global.PersonalAIOCR;

  function asset(path) { return new URL(path, global.location.href).href; }
  function safeText(value) { return esc(String(value || '')); }
  function revokePreviews() {
    previewGeneration++;
    for (const url of previewUrls) URL.revokeObjectURL(url);
    previewUrls = [];
  }

  function photoPicker(id) {
    const input = document.getElementById(id);
    if (input) input.click();
    else app.toast('Selettore foto non disponibile.');
  }

  async function captureNativePhoto(source = 'Foto scattata con Personal AI', replaceTarget = null) {
    try {
      const result = await global.PersonalAINative.takePhoto();
      if (!result || result.cancelled) return;
      const bytes = Uint8Array.from(atob(result.base64 || ''), character => character.charCodeAt(0));
      if (!bytes.length) throw new Error('La fotocamera non ha restituito una foto.');
      const file = new File([bytes], result.fileName || ('PersonalAI-' + Date.now() + '.jpg'), { type: result.mimeType || 'image/jpeg', lastModified: Date.now() });
      await processPhotoFiles([file], { source, replace: replaceTarget });
    } catch (error) {
      app.toast(error?.message || 'Non riesco ad aprire la fotocamera. Puoi scegliere una foto dal dispositivo.');
      photoPicker('photo-input');
    }
  }

  function openPhotoModal() {
    app.showModal(
      '<div class="modal-kicker">' + icon('camera') + ' Foto e documenti</div>' +
      '<h2 id="modal-title">Aggiungi una foto.</h2>' +
      '<p class="modal-intro">Leggo automaticamente testo e dati utili sul dispositivo. Le immagini non vengono caricate online.</p>' +
      '<div class="photo-intake-actions">' +
      '<button class="btn btn-primary" type="button" data-action="take-photo">' + icon('camera') + ' Scatta una foto</button>' +
      '<button class="btn" type="button" data-action="choose-photos">' + icon('image') + ' Scegli foto o pagine</button>' +
      '</div>' +
      '<div class="photo-consent-note">Per aggiungere singole foto non serve collegare la galleria. La raccolta completa resta separata e richiede una scelta esplicita.</div>' +
      '<div class="modal-actions"><button class="btn" data-action="close-modal">Chiudi</button></div>'
    );
  }

  function statusMarkup(title, detail, progress = 0) {
    return '<div class="modal-kicker">' + icon('spark') + ' Lettura sul dispositivo</div>' +
      '<h2 id="modal-title">' + safeText(title) + '</h2>' +
      '<p class="modal-intro" id="ocr-status-copy">' + safeText(detail) + '</p>' +
      '<div class="ocr-progress-track" role="progressbar" aria-label="Avanzamento lettura foto" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(progress * 100) + '"><span id="ocr-progress-bar" style="transform:scaleX(' + Math.max(0.02, Math.min(1, progress)) + ')"></span></div>' +
      '<p class="ocr-progress-label" id="ocr-progress-label">' + Math.round(progress * 100) + '% · Puoi attendere qui.</p>';
  }

  function showProgress(title, detail, progress = 0) {
    app.showModal(statusMarkup(title, detail, progress));
  }

  function displayModal(html) {
    const dialog = document.getElementById('modal');
    const content = document.getElementById('modal-content');
    if (dialog?.open && content) {
      content.innerHTML = html;
      content.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
      return;
    }
    app.showModal(html);
  }

  function updateProgress(title, detail, progress) {
    const heading = document.getElementById('modal-title');
    const copy = document.getElementById('ocr-status-copy');
    const bar = document.getElementById('ocr-progress-bar');
    const label = document.getElementById('ocr-progress-label');
    const track = document.querySelector('.ocr-progress-track');
    if (!heading || !copy || !bar || !label) return;
    heading.textContent = title;
    copy.textContent = detail;
    bar.style.transform = 'scaleX(' + Math.max(0.02, Math.min(1, progress)) + ')';
    label.textContent = Math.round(progress * 100) + '% · La foto resta su questo dispositivo.';
    if (track) track.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
  }

  function getWorker() {
    if (!global.Tesseract?.createWorker) return Promise.reject(new Error('Motore OCR non disponibile in questa pagina.'));
    if (!workerPromise) {
      workerPromise = global.Tesseract.createWorker(['ita', 'eng'], 1, {
        workerPath: asset('./vendor/tesseract/worker.min.js'),
        corePath: asset('./vendor/tesseract/core/tesseract-core-lstm.wasm.js'),
        langPath: asset('./vendor/tesseract/lang'),
        cacheMethod: 'write',
        gzip: true,
        logger(message) {
          const progress = Number(message.progress);
          if (!Number.isFinite(progress)) return;
          const step = message.status === 'recognizing text' ? 'Sto leggendo il testo' : 'Preparo la lettura della foto';
          updateProgress(step, 'Tutto avviene nel browser; il primo avvio può richiedere qualche secondo.', (activeFile + progress) / activeTotal);
        }
      }).then(async worker => {
        await worker.setParameters({ tessedit_pageseg_mode: '11', preserve_interword_spaces: '1', user_defined_dpi: '300' });
        return worker;
      }).catch(error => { workerPromise = null; throw error; });
    }
    return workerPromise;
  }

  async function prepareImage(file) {
    if (global.PersonalAINative?.isNative) return file;
    if (typeof global.createImageBitmap !== 'function' || typeof document.createElement !== 'function') return file;
    let bitmap;
    try { bitmap = await global.createImageBitmap(file, { imageOrientation: 'from-image' }); }
    catch { bitmap = await global.createImageBitmap(file); }
    try {
      const scale = Math.min(2, 3000 / Math.max(bitmap.width, bitmap.height), Math.max(1, 1800 / bitmap.width));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext('2d', { willReadFrequently: true });
      if (!context) return file;
      context.filter = 'grayscale(1) contrast(1.18) brightness(1.03)';
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      return canvas;
    } finally { bitmap.close?.(); }
  }

  const fingerprintCache = new WeakMap();
  async function fileFingerprint(file) {
    if (file && typeof file === 'object' && fingerprintCache.has(file)) return fingerprintCache.get(file);
    const pending = (async () => {
      if (global.crypto?.subtle && typeof file?.arrayBuffer === 'function') {
        try {
          const bounded = file.size > 24 * 1024 * 1024 && typeof file.slice === 'function';
          const bytes = bounded ? await new Blob([file.slice(0, 65536), file.slice(-65536), String(file.size)]).arrayBuffer() : await file.arrayBuffer();
          const digest = await global.crypto.subtle.digest('SHA-256', bytes);
          return (bounded ? 'sample-sha256:' : 'sha256:') + Array.from(new Uint8Array(digest)).map(value => value.toString(16).padStart(2, '0')).join('');
        } catch { /* File metadata remains an available fallback. */ }
      }
      return 'metadata:' + [String(file?.name || '').trim().toLocaleLowerCase('it-IT'), file?.size || 0, file?.lastModified || 0].join(':');
    })();
    if (file && typeof file === 'object') fingerprintCache.set(file, pending);
    return pending;
  }

  function setDocFields(doc, extraction, pages) {
    const fields = extraction.fields || {};
    const keys = OCR.fieldKeys || ['make', 'model', 'plate', 'policyNumber', 'insurer', 'insuranceType', 'startDate', 'expiryDate', 'premium', 'identityNumber', 'identitySurname', 'identityGivenName', 'identityBirthDate', 'identityBirthPlace', 'identityGender', 'identityNationality', 'identityIssueDate', 'identityExpiryDate', 'identityTaxCode'];
    const manual = doc.extractionReviewed === true;
    const manualTitle = manual ? doc.title : '';
    const manualExcerpt = manual ? doc.excerpt : '';
    const previousConfidence = { ...(doc.fieldConfidence || {}) };
    const previousOverall = Number(doc.ocrConfidence) || 0;
    const retainedConfidence = {};
    const trusted = key => (Number(extraction.confidence?.[key]) || 0) >= 70 && (Number(extraction.overallConfidence) || 0) >= 60 && !extraction.conflicts?.[key];
    for (const key of keys) {
      const previousTrusted = doc[key] && (manual || (Number(previousConfidence[key]) >= 70 && previousOverall >= 60));
      if (manual && doc[key]) { retainedConfidence[key] = 100; continue; }
      if (trusted(key) && fields[key]) doc[key] = fields[key];
      else if (previousTrusted) retainedConfidence[key] = Number(previousConfidence[key]) || 100;
      else doc[key] = '';
    }
    doc.ocrPages = pages;
    doc.ocrText = fields.ocrText || '';
    const accountName = String(app.state.profileName || '').trim();
    const normalizeName = value => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('it-IT').replace(/\s+/g, ' ').trim();
    if (!doc.ownerName && accountName && normalizeName(doc.ocrText).includes(normalizeName(accountName))) doc.ownerName = accountName;
    doc.vehicle = [doc.make, doc.model].filter(Boolean).join(' ');
    doc.documentType = fields.documentType || (fields.isIdentity ? 'identity' : fields.isInsurance ? 'insurance' : fields.isVehicleRegistration ? 'vehicleRegistration' : fields.isInvoice ? 'invoice' : fields.isContract ? 'contract' : 'general');
    doc.isIdentity = !!fields.isIdentity; doc.isInsurance = !!fields.isInsurance; doc.isVehicleRegistration = !!fields.isVehicleRegistration; doc.isInvoice = !!fields.isInvoice; doc.isContract = !!fields.isContract;
    doc.ocrConfidence = Object.keys(retainedConfidence).length ? Math.max(previousOverall, Number(extraction.overallConfidence) || 0) : Number(extraction.overallConfidence) || 0;
    doc.fieldConfidence = { ...(extraction.confidence || {}), ...retainedConfidence };
    doc.ocrConflicts = extraction.conflicts || {};
    doc.expiryReviewRequired = !!extraction.conflicts?.expiryDate;
    doc.reviewFields = [...(extraction.lowConfidence || [])];
    if ((Number(extraction.overallConfidence) || 0) < 60 && !doc.reviewFields.includes('testo poco leggibile')) doc.reviewFields.push('testo poco leggibile');
    doc.reviewRequired = doc.reviewFields.length > 0;
    doc.extractionReviewed = manual;
    doc.extractedAt = new Date().toISOString();
    if (fields.isInsurance || /polizza|assicur/i.test(doc.title || '')) {
      doc.title = manualTitle || 'Polizza' + (doc.vehicle ? ' · ' + doc.vehicle : '') + (doc.plate ? ' · ' + doc.plate : '');
      doc.type = 'Fotografia'; doc.category = 'Veicoli'; doc.kind = 'paper-sage'; doc.stamp = 'POLIZZA';
      doc.excerpt = manualExcerpt || [doc.insurer, doc.insuranceType, doc.vehicle, doc.plate ? 'Targa ' + doc.plate : '', doc.policyNumber ? 'Polizza ' + doc.policyNumber : '', doc.startDate ? 'Decorrenza ' + doc.startDate : '', doc.expiryDate ? 'Scadenza ' + doc.expiryDate : '', doc.premium ? 'Premio € ' + doc.premium : '', fields.ocrText].filter(Boolean).join(' · ').slice(0, 6000);
    } else if (fields.isIdentity) {
      doc.title = manualTitle || 'Carta d’identità' + (doc.identitySurname ? ' · ' + doc.identitySurname : '') + (doc.identityGivenName ? ' ' + doc.identityGivenName : '');
      doc.type = 'Fotografia'; doc.category = 'Documenti personali'; doc.kind = 'paper-blue'; doc.stamp = 'IDENTITÀ';
      doc.excerpt = manualExcerpt || [doc.identityNumber ? 'Numero ' + doc.identityNumber : '', doc.identitySurname ? 'Cognome ' + doc.identitySurname : '', doc.identityGivenName ? 'Nome ' + doc.identityGivenName : '', doc.identityBirthDate ? 'Nato/a il ' + doc.identityBirthDate : '', doc.identityBirthPlace ? 'Luogo di nascita ' + doc.identityBirthPlace : '', doc.identityGender ? 'Sesso ' + doc.identityGender : '', doc.identityNationality ? 'Cittadinanza ' + doc.identityNationality : '', doc.identityIssueDate ? 'Emessa il ' + doc.identityIssueDate : '', doc.identityExpiryDate ? 'Scadenza ' + doc.identityExpiryDate : '', doc.identityTaxCode ? 'Codice fiscale ' + doc.identityTaxCode : '', fields.ocrText].filter(Boolean).join(' · ').slice(0, 6000);
    } else if (fields.isVehicleRegistration) {
      doc.title = manualTitle || 'Libretto' + (doc.plate ? ' · ' + doc.plate : '') + (doc.vehicle ? ' · ' + doc.vehicle : '');
      doc.type = 'Documento veicolo'; doc.category = 'Veicoli'; doc.kind = 'paper-blue'; doc.stamp = 'LIBRETTO';
      doc.excerpt = manualExcerpt || [['Proprietario',doc.ownerName],['Targa',doc.plate],['Marca',doc.make],['Modello',doc.model],['Numero telaio',doc.vin],['Prima immatricolazione',doc.vehicleFirstRegistration],['Categoria',doc.vehicleClass],['Cilindrata',doc.displacement],['Potenza',doc.power],['Alimentazione',doc.fuel],['Posti',doc.seats],['Ultima revisione',doc.lastRevisionDate],['Esito revisione',doc.lastRevisionResult]].filter(([,v])=>v).map(([k,v])=>k+' '+v).concat(fields.ocrText||[]).join(' · ').slice(0,6000);
    } else if (fields.isInvoice) {
      doc.title = manualTitle || (fields.isInvoice ? 'Fattura' : 'Ricevuta') + (doc.invoiceNumber ? ' · ' + doc.invoiceNumber : ''); doc.type='Documento'; doc.category='Documenti'; doc.kind='paper-sage'; doc.stamp='FATTURA';
      doc.excerpt=manualExcerpt||[['Numero',doc.invoiceNumber],['Fornitore',doc.supplier],['Cliente',doc.customer],['Data',doc.issueDate],['Scadenza',doc.dueDate],['Totale',doc.totalAmount],['Partita IVA',doc.vatNumber]].filter(([,v])=>v).map(([k,v])=>k+' '+v).concat(fields.ocrText||[]).join(' · ').slice(0,6000);
    } else if (fields.isContract) {
      doc.title=manualTitle||'Contratto'+(doc.contractNumber?' · '+doc.contractNumber:''); doc.type='Documento'; doc.category='Documenti'; doc.kind='paper-blue'; doc.stamp='CONTRATTO';
      doc.excerpt=manualExcerpt||[['Numero',doc.contractNumber],['Parti',doc.contractParty],['Inizio',doc.contractStartDate],['Scadenza',doc.contractEndDate],['Importo',doc.contractAmount]].filter(([,v])=>v).map(([k,v])=>k+' '+v).concat(fields.ocrText||[]).join(' · ').slice(0,6000);
    } else if (fields.isMedical) {
      doc.title=manualTitle||'Documento sanitario'+(doc.patientName?' · '+doc.patientName:''); doc.type='Documento sanitario'; doc.category='Salute'; doc.kind='paper-blue'; doc.stamp='SALUTE';
      doc.excerpt=manualExcerpt||[['Numero referto',doc.medicalDocumentNumber],['Paziente',doc.patientName],['Struttura',doc.healthProvider],['Data esame',doc.examDate],['Diagnosi',doc.diagnosis],['Terapia',doc.treatment],['Farmaci',doc.medication],['Controllo',doc.followUpDate]].filter(([,v])=>v).map(([k,v])=>k+' '+v).concat(fields.ocrText||[]).join(' · ').slice(0,6000);
    } else {
      doc.title = manualTitle || (doc.vehicle ? 'Foto · ' + doc.vehicle : (pages[0]?.name || 'Foto salvata').replace(/\.[^.]+$/, ''));
      doc.type = 'Fotografia'; doc.category = doc.vehicle ? 'Veicoli' : 'Fotografie'; doc.kind = 'paper-blue'; doc.stamp = 'FOTO';
      doc.excerpt = manualExcerpt || fields.ocrText || 'La foto è stata conservata. Non ho letto abbastanza testo; puoi rifarla o aggiungerne una più nitida.';
    }
    if (!doc.expiryDate) delete doc.expiryDate;
    doc.size = pages.length + (pages.length === 1 ? ' pagina · foto' : ' pagine · foto');
    doc.fingerprint = pages[0]?.fingerprint || '';
  }

  function docExtraction(doc) {
    const confidence = doc.extractionReviewed ? Object.fromEntries(['policyNumber','plate','startDate','expiryDate'].map(key => [key, 100])) : doc.fieldConfidence || {};
    return { fields: doc, confidence, overallConfidence: doc.extractionReviewed ? 100 : Number(doc.ocrConfidence) || 0, conflicts: doc.ocrConflicts || {} };
  }
  function sameDocument(doc, extraction) { return OCR.samePolicyTerm(docExtraction(doc), extraction); }

  function updateInsuranceSettings(extraction, doc) {
    if (doc?.expiryReviewRequired || !extraction.fields?.isInsurance || !extraction.fields?.expiryDate) return;
    const confidence = Number(extraction.confidence?.expiryDate ?? extraction.overallConfidence) || 0;
    if (confidence < 70 || (Number(extraction.overallConfidence) || 0) < 60 || !app.state.settings.insuranceAlerts || !app.state.settings.reminders) return;
    if (typeof app.syncReminderAlerts === 'function') app.syncReminderAlerts();
  }

  async function saveExtractedPage(file, extraction, source, replace, preferredDocId = null) {
    const state = app.state;
    const fingerprint = await fileFingerprint(file);
    let doc = replace ? state.documents.find(item => item.id === replace.docId) : preferredDocId ? state.documents.find(item => item.id === preferredDocId) : state.documents.find(item => item.ocrPages?.some(existing => existing.fingerprint === fingerprint));
    if (!doc && !replace) {
      const candidates = state.documents.filter(item => sameDocument(item, extraction));
      if (candidates.length === 1) doc = candidates[0];
    }
    if (!replace && doc?.ocrPages?.some(existing => existing.fingerprint === fingerprint)) {
      return { doc, extraction: OCR.mergeExtractions(doc.ocrPages.map(item => item.extraction)), isNew: false, duplicate: true };
    }
    const key = 'photo-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    const page = { mediaKey: key, name: file.name || 'Foto', fingerprint, extraction };
    let storageError = null;
    // Store the new file before replacing references or touching the old original.
    try { await app.saveMedia(file, key); }
    catch (error) { storageError = error; }
    if (storageError && doc) return { doc, extraction: OCR.mergeExtractions((doc.ocrPages || []).map(item => item.extraction)), isNew: false, storageError, replacementRejected: true };
    const isNew = !doc;
    if (isNew) {
      doc = { id: key, date: app.dateToday(), savedAt: new Date().toISOString(), createdAt: Date.now(), source, type: 'Fotografia', category: 'Fotografie', kind: 'paper-blue', stamp: 'FOTO', mediaKey: key, ocrPages: [] };
      state.documents.unshift(doc);
    }
    if (replace && doc && !doc.ocrPages) doc.ocrPages = doc.mediaKey ? [{ mediaKey: doc.mediaKey, name: doc.title, fingerprint: 'legacy:' + doc.id, extraction: OCR.parseDocument(doc.ocrText || doc.excerpt || '', doc.ocrConfidence || 0) }] : [];
    const previousPage = replace && doc.ocrPages?.[replace.pageIndex];
    if (previousPage) {
      doc.previousPages = [...(doc.previousPages || []), { ...previousPage, archivedAt: new Date().toISOString() }];
      doc.ocrPages[replace.pageIndex] = page;
    } else doc.ocrPages = [...(doc.ocrPages || []), page];
    const merged = OCR.mergeExtractions(doc.ocrPages.map(item => item.extraction));
    // A replacement with conflicting reliable dates must be reviewed before alerts.
    if (previousPage && doc.expiryDate && extraction.fields?.expiryDate && doc.expiryDate !== extraction.fields.expiryDate && Number(extraction.confidence?.expiryDate) >= 70) {
      merged.conflicts = { ...(merged.conflicts || {}), expiryDate: [doc.expiryDate, extraction.fields.expiryDate] };
      merged.confidence.expiryDate = Math.min(69, Number(merged.confidence.expiryDate) || 0);
      merged.lowConfidence = [...new Set([...(merged.lowConfidence || []), 'scadenza discordante'])];
    }
    setDocFields(doc, merged, doc.ocrPages);
    doc.source = doc.ocrPages.length > 1 ? source + ' · ' + doc.ocrPages.length + ' pagine collegate' : source;
    doc.mediaKey = doc.ocrPages[0]?.mediaKey || key;
    if (storageError) {
      doc.mediaUnavailable = true; page.mediaUnavailable = true;
      doc.storageNote = 'Il dispositivo non ha conservato il file originale. I dati riconosciuti sono salvati; conserva anche la foto originale.';
    } else { delete doc.mediaUnavailable; delete doc.storageNote; }
    app.persistState();
    if (!storageError) updateInsuranceSettings(merged, doc);
    return { doc, extraction: merged, isNew, storageError };
  }
  function photoSummary(doc, extraction, isNew, count) {
    const fields = { ...(extraction.fields || {}), vehicle: doc.vehicle, plate: doc.plate, policyNumber: doc.policyNumber, expiryDate: doc.expiryDate, insurer: doc.insurer };
    const missing = extraction.lowConfidence || [];
    const confidence = Number(extraction.overallConfidence) || 0;
    const title = fields.isInsurance ? 'Ho letto una polizza.' : (fields.ocrText?.length > 30 ? 'Ho letto questa foto.' : 'La foto è poco leggibile.');
    const facts = [
      fields.vehicle && '<span><b>Veicolo</b>' + safeText(fields.vehicle) + '</span>',
      fields.plate && '<span><b>Targa</b>' + safeText(fields.plate) + '</span>',
      fields.policyNumber && '<span><b>Polizza</b>' + safeText(fields.policyNumber) + '</span>',
      fields.expiryDate && '<span><b>Scadenza</b>' + safeText(new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(fields.expiryDate + 'T12:00:00'))) + '</span>',
      fields.insurer && '<span><b>Compagnia</b>' + safeText(fields.insurer) + '</span>'
    ].filter(Boolean).join('');
    const review = doc.reviewRequired || missing.length || confidence < 60;
    const copy = review
      ? '<div class="ocr-review-warning"><strong>Alcuni dati potrebbero non essere corretti.</strong><span>' + safeText(missing.length ? 'Da controllare: ' + missing.join(', ') + '.' : 'La foto è mossa o poco nitida; prova con più luce e tieni il foglio piatto.') + '</span></div>'
      : '<p class="ocr-success-note">Dati letti automaticamente. Puoi sempre correggerli in seguito.</p>';
    const docAction = '<button type="button" class="btn btn-primary" data-action="doc-open" data-id="' + safeText(doc.id) + '">Apri in Archivio' + (doc.ocrPages?.length > 1 ? ' · ' + doc.ocrPages.length + ' pagine' : '') + '</button>';
    const retry = '<button type="button" class="btn" data-action="retry-camera" data-id="' + safeText(doc.id) + '" data-page="0">' + icon('camera') + ' Rifai la foto</button><button type="button" class="btn" data-action="retry-upload" data-id="' + safeText(doc.id) + '" data-page="0">Ricarica foto</button>';
    const manualReview = '<button type="button" class="btn" data-action="edit-photo-info" data-id="' + safeText(doc.id) + '">' + (review ? 'Verifica · Inserisci o correggi i dati' : 'Verifica i dati estratti') + '</button>';
    const footer = '<div class="modal-actions">' + (review ? retry : '') + manualReview + docAction + '<button type="button" class="btn" data-action="close-modal">Fatto</button></div>';
    const content = document.getElementById('modal-content');
    const namingForm = '<form class="photo-title-form" data-form="photo-title" data-id="' + safeText(doc.id) + '"><label for="photo-title-' + safeText(doc.id) + '">Nome per ritrovarla in chat</label><div><input id="photo-title-' + safeText(doc.id) + '" name="title" value="' + safeText(doc.displayName || doc.title || '') + '" maxlength="100" required/><button class="btn btn-small" type="submit">Salva nome</button></div><small>Per esempio: CV di ' + safeText(app.state.profileName || 'me') + ' o Assicurazione Toyota.</small></form>';
    const alertAction = doc.expiryDate ? '<button type="button" class="btn" data-action="edit-photo-info" data-id="' + safeText(doc.id) + '">' + icon('bell') + ' Configura avviso</button>' : '';
    if (content) displayModal('<div class="modal-kicker">' + icon('check') + ' Salvato in Archivio</div><h2 id="modal-title">' + title + '</h2>' +
      '<p class="modal-intro">' + safeText(doc.mediaUnavailable ? 'Ho salvato i dati riconosciuti, ma il file originale non è stato conservato.' : 'Ho conservato ' + count + ' foto in Archivio' + (doc.ocrPages?.length > 1 ? ', unite nello stesso documento.' : '.') + (isNew ? '' : ' Il documento già presente è stato aggiornato.')) + '</p>' +
      (facts ? '<div class="ocr-extracted-facts">' + facts + '</div>' : '') + copy +
      (doc.storageNote ? '<p class="ocr-review-warning">' + safeText(doc.storageNote) + '</p>' : '') +
      namingForm + '<p class="photo-consent-note">Elaborazione eseguita nel browser. Nessun server ha ricevuto le immagini.</p>' + (alertAction ? '<div class="modal-actions">' + alertAction + '</div>' : '') + footer);
  }

  function resultError(title, detail, file) {
    const name = safeText(file?.name || 'La foto');
    displayModal('<div class="modal-kicker">' + icon('alert') + ' Lettura non completata</div><h2 id="modal-title">' + safeText(title) + '</h2><p class="modal-intro">' + safeText(detail) + '</p><div class="preview-detail"><span class="source-thumb">' + icon('image') + '</span><div><strong>' + name + '</strong><span>La foto non è stata inviata online.</span></div></div><div class="modal-actions"><button class="btn" data-action="close-modal">Annulla</button><button class="btn" data-action="retry-camera">' + icon('camera') + ' Riprova con la fotocamera</button><button class="btn btn-primary" data-action="retry-upload">Scegli un’altra foto</button></div>');
  }

  async function preserveUnreadablePhoto(file, source) {
    const key = 'photo-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    const doc = { id: key, title: file.name || 'Foto da rivedere', type: 'Fotografia', category: 'Fotografie', date: app.dateToday(), savedAt: new Date().toISOString(), createdAt: Date.now(), source: source + ' · lettura da rivedere', kind: 'paper-blue', stamp: 'FOTO', excerpt: 'Non sono riuscito a leggere il testo. Prova a rifare la foto con più luce, tenendo il documento piatto e ben centrato.', size: Math.max(1, Math.round(file.size / 1024)) + ' KB', mediaKey: key, reviewRequired: true, reviewFields: ['testo poco leggibile'], ocrPages: [{ mediaKey: key, name: file.name || 'Foto', fingerprint: await fileFingerprint(file), extraction: OCR.parseDocument('', 0) }] };
    try { await app.saveMedia(file, key); }
    catch { doc.mediaUnavailable = true; doc.storageNote = 'Il browser non ha conservato il file originale. Selezionalo di nuovo dopo aver corretto il problema di archiviazione.'; }
    app.state.documents.unshift(doc);
    return doc;
  }

  async function savePageGroups(groups, pages, source) {
    const saved = [];
    const failed = [];
    for (const group of groups) {
      let groupDocId = null;
      for (const item of group.pages || []) {
        const local = pages.find(page => page.fingerprint === item.fingerprint);
        if (!local) continue;
        const outcome = await saveExtractedPage(local.file, item.extraction || local.extraction, source, null, groupDocId);
        if (outcome.replacementRejected) failed.push(outcome);
        groupDocId = outcome.doc.id;
        if (!saved.includes(outcome.doc)) saved.push(outcome.doc);
      }
    }
    app.persistState();
    if (failed.length) {
      displayModal('<div class="modal-kicker">' + icon('alert') + ' Spazio sul dispositivo</div><h2 id="modal-title">Non ho aggiunto la nuova foto.</h2><p class="modal-intro">Il salvataggio del file non è riuscito. Il documento e gli originali già presenti sono rimasti intatti. Libera spazio o riprova.</p><div class="modal-actions"><button class="btn" data-action="close-modal">Chiudi</button><button class="btn btn-primary" data-action="retry-upload-batch">Riprova</button></div>');
      return saved;
    }
    if (saved.length === 1) {
      const doc = saved[0];
      const extraction = OCR.mergeExtractions(doc.ocrPages.map(item => item.extraction));
      app.persistState();
      updateInsuranceSettings(extraction, doc);
      showPhotoResult(doc, extraction, pages.length, true);
    } else {
      app.state.screen = 'archive';
      app.render();
      const uncertain = saved.find(doc => doc.reviewRequired);
      if (uncertain) {
        const count = saved.filter(doc => doc.reviewRequired).length;
        displayModal('<div class="modal-kicker">' + icon('alert') + ' Controllo delle foto</div><h2 id="modal-title">Ho conservato tutte le foto.</h2><p class="modal-intro">' + safeText(count + (count === 1 ? ' immagine richiede' : ' immagini richiedono') + ' una lettura migliore. È già nell’Archivio: puoi aprirla e rifare o sostituire la foto.') + '</p><div class="modal-actions"><button class="btn" data-action="close-modal">Più tardi</button><button class="btn btn-primary" data-action="doc-open" data-id="' + safeText(uncertain.id) + '">Rivedi la foto</button></div>');
      } else app.toast(saved.length + ' elementi salvati in Archivio.');
    }
    return saved;
  }

  function askToGroupPages(insuranceGroup, possiblePageGroup, pages, source) {
    pendingBatch = { insuranceGroup, possiblePageGroup, pages, source };
    const vehicle = insuranceGroup.extraction.fields.vehicle;
    displayModal('<div class="modal-kicker">' + icon('file-text') + ' Controllo delle pagine</div><h2 id="modal-title">Ho trovato una possibile pagina collegata.</h2><p class="modal-intro">Una foto sembra una polizza' + (vehicle ? ' per ' + safeText(vehicle) : '') + ', ma non leggo abbastanza bene i dati della seconda per collegarla con certezza.</p><div class="ocr-review-warning"><strong>Vuoi unirle nello stesso documento?</strong><span>Le hai selezionate insieme. Se sono documenti diversi, scegli di tenerle separate.</span></div><div class="modal-actions"><button class="btn" data-action="close-modal">Decido dopo</button><button class="btn" data-action="separate-photo-pages">Salva separate</button><button class="btn btn-primary" data-action="group-photo-pages">Sì, è la stessa polizza</button></div>');
  }

  async function resolvePageGrouping(groupTogether) {
    const batch = pendingBatch;
    pendingBatch = null;
    if (!batch) return;
    const groups = groupTogether
      ? [{ pages: [...batch.insuranceGroup.pages, ...batch.possiblePageGroup.pages] }]
      : [batch.insuranceGroup, batch.possiblePageGroup];
    closeModal();
    await savePageGroups(groups, batch.pages, batch.source);
  }

  function processPhotoFiles(input, options = {}) {
    const files = Array.from(input || []);
    const requestOptions = { ...options, replace: options.replace || replacement || null };
    replacement = null;
    const request = processingQueue.then(() => performPhotoFiles(files, requestOptions));
    processingQueue = request.catch(() => {});
    return request;
  }

  async function performPhotoFiles(input, options = {}) {
    await deferredBatchSave;
    if (pendingBatch) await resolvePageGrouping(false);
    const allFiles = Array.from(input || []).filter(Boolean);
    const pdfs = allFiles.filter(file => file.type === 'application/pdf' || /\.pdf$/i.test(file.name || ''));
    const images = allFiles.filter(file => String(file.type || '').startsWith('image/'));
    const unsupported = allFiles.filter(file => !pdfs.includes(file) && !images.includes(file));
    if (unsupported.length) {
      for (const file of unsupported) {
        if (/^(text\/|application\/(json|xml))/.test(file.type) || /\.(txt|md|csv|json|xml)$/i.test(file.name || '')) {
          try {
            const text = (await file.text()).trim();
            const key = 'file-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
            await app.saveMedia(file, key);
            const doc = { id:key, title:file.name || 'Documento di testo', type:'Documento', category:'Importati', date:app.dateToday(), savedAt:new Date().toISOString(), createdAt:Date.now(), source:'File aggiunto dal dispositivo', kind:'paper-blue', stamp:'TESTO', excerpt:text || 'Il file non contiene testo leggibile.', ocrText:text, size:Math.max(1,Math.round(file.size/1024))+' KB', mediaKey:key, reviewRequired:!text };
            app.state.documents.unshift(doc);
          } catch { app.toast('Non sono riuscito a leggere o conservare ' + (file.name || 'il file') + '.'); }
        } else original.addLocalDocument(file, 'Importati');
      }
    }
    if (pdfs.length) {
      const native = global.PersonalAINative;
      if (!native?.isNative || typeof native.recognizePDF !== 'function') {
        for (const file of pdfs) original.addLocalDocument(file, 'Importati');
        app.toast('Il PDF è stato conservato. La lettura automatica del PDF è disponibile nell’app iPhone.');
      } else {
        for (const file of pdfs) {
          try {
            showProgress('Leggo il documento.', file.name || 'PDF selezionato', 0.08);
            const result = await native.recognizePDF(file);
            const pages = result.pages || [];
            const text = pages.map(page => page.text || '').filter(Boolean).join('\n\n');
            const extraction = OCR.parseDocument(text, pages.length ? pages.reduce((sum,page)=>sum+(Number(page.confidence)||0),0)/pages.length : 0, pages.flatMap(page=>page.blocks||[]));
            const fields = extraction.fields || {};
            const key = 'pdf-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
            await app.saveMedia(file, key);
            const identitySummary = [fields.identityNumber ? 'Numero documento ' + fields.identityNumber : '', fields.identitySurname ? 'Cognome ' + fields.identitySurname : '', fields.identityGivenName ? 'Nome ' + fields.identityGivenName : '', fields.identityBirthDate ? 'Nato/a il ' + fields.identityBirthDate : '', fields.identityBirthPlace ? 'Luogo di nascita ' + fields.identityBirthPlace : '', fields.identityGender ? 'Sesso ' + fields.identityGender : '', fields.identityNationality ? 'Cittadinanza ' + fields.identityNationality : '', fields.identityIssueDate ? 'Emessa il ' + fields.identityIssueDate : '', fields.identityExpiryDate ? 'Scadenza ' + fields.identityExpiryDate : '', fields.identityTaxCode ? 'Codice fiscale ' + fields.identityTaxCode : '', text].filter(Boolean).join(' · ').slice(0, 6000);
            const structuredSummary = (OCR.fieldKeys||[]).map(field => fields[field] ? (OCR.fieldLabels?.[field]||field) + ': ' + fields[field] : '').filter(Boolean).join(' · ');
            const structuredData = Object.fromEntries((OCR.fieldKeys||[]).map(field=>[field,fields[field]||'']));
            const doc = {
              id:key,
              title: fields.isInsurance ? 'Polizza' + (fields.vehicle ? ' · '+fields.vehicle : '') + (fields.plate ? ' · '+fields.plate : '') : fields.isIdentity ? 'Carta d’identità' + (fields.identitySurname ? ' · '+fields.identitySurname : '') + (fields.identityGivenName ? ' '+fields.identityGivenName : '') : (file.name || 'Documento PDF').replace(/\.pdf$/i,''),
              type:'PDF', documentType:fields.documentType||'general', isInsurance:!!fields.isInsurance, isIdentity:!!fields.isIdentity, isVehicleRegistration:!!fields.isVehicleRegistration, isInvoice:!!fields.isInvoice, isContract:!!fields.isContract, isMedical:!!fields.isMedical,
              category:fields.isInsurance||fields.isVehicleRegistration?'Veicoli':fields.isIdentity?'Documenti personali':fields.isMedical?'Salute':fields.isInvoice||fields.isContract?'Documenti':'Importati', date:app.dateToday(), savedAt:new Date().toISOString(), createdAt:Date.now(), source:'PDF letto sul dispositivo', kind:'paper-blue', stamp:fields.isInsurance?'POLIZZA':fields.isIdentity?'IDENTITÀ':fields.isVehicleRegistration?'LIBRETTO':fields.isInvoice?'FATTURA':fields.isContract?'CONTRATTO':fields.isMedical?'SALUTE':'PDF',
              excerpt:fields.isIdentity?identitySummary:(structuredSummary+' · '+text).trim().replace(/^·\s*/,'').slice(0,6000) || 'PDF conservato; non è stato possibile estrarre testo. Puoi consultare il file originale.', ocrText:text,
              size:Math.max(1,Math.round(file.size/1024))+' KB · '+pages.length+' pagine lette', mediaKey:key, isIdentity:!!fields.isIdentity,
              reviewRequired:!text || extraction.lowConfidence?.length>0, reviewFields:!text?['testo non leggibile']:(extraction.lowConfidence||[]), ocrConfidence:extraction.overallConfidence, fieldConfidence:extraction.confidence,
              make:fields.make||'', model:fields.model||'', vehicle:fields.vehicle||'', plate:fields.plate||'', policyNumber:fields.policyNumber||'', insurer:fields.insurer||'', insuranceType:fields.insuranceType||'', startDate:fields.startDate||'', expiryDate:fields.expiryDate||'', premium:fields.premium||'',
              identityDocumentType:fields.identityDocumentType||'', identityNumber:fields.identityNumber||'', identitySurname:fields.identitySurname||'', identityGivenName:fields.identityGivenName||'', identityBirthDate:fields.identityBirthDate||'', identityBirthPlace:fields.identityBirthPlace||'', identityGender:fields.identityGender||'', identityNationality:fields.identityNationality||'', identityIssueDate:fields.identityIssueDate||'', identityExpiryDate:fields.identityExpiryDate||'', identityTaxCode:fields.identityTaxCode||'', ...structuredData
            };
            app.state.documents.unshift(doc);
            if (doc.expiryDate && app.state.settings.insuranceAlerts && extraction.confidence?.expiryDate>=70) app.syncReminderAlerts();
            else if (!text) app.toast('Il PDF è conservato, ma il testo non è leggibile.');
          } catch (error) { app.toast(error?.message || 'Non sono riuscito a leggere il PDF selezionato.'); }
        }
      }
      app.persistState();
      app.closeModal();
      app.state.screen='archive';
      app.render();
      app.toast(pdfs.length + (pdfs.length===1?' PDF letto e salvato in Archivio.':' PDF letti e salvati in Archivio.'));
    }
    const files = images;
    if (!files.length) {
      if (unsupported.length) {
        app.persistState();
        app.state.screen='archive';
        app.render();
        if (!pdfs.length) app.toast('File di testo salvati e resi ricercabili nell’Archivio.');
        return;
      }
      if (pdfs.length) return;
      app.toast('Scegli una foto, un PDF o un file di testo.');
      return;
    }
    const task = ++operation;
    pendingBatch = null;
    const replacing = options.replace || null;
    revokePreviews();
    showProgress('Sto preparando le foto.', 'La prima lettura può richiedere qualche secondo.', 0.02);
    const pages = [];
    let worker;
    activeFile = 0;
    activeTotal = files.length;
    try {
      const nativeOCR = global.PersonalAINative?.isNative && typeof global.PersonalAINative.recognizeImage === 'function';
      if (!nativeOCR) worker = await getWorker();
      for (let index = 0; index < files.length; index++) {
        if (task !== operation) return;
        activeFile = index;
        updateProgress('Leggo la pagina ' + (index + 1) + ' di ' + files.length + '.', files[index].name || 'Foto selezionata', (index + 0.05) / files.length);
        let extraction;
        try {
          let firstPass;
          if (nativeOCR) {
            firstPass = await global.PersonalAINative.recognizeImage(files[index]);
            extraction = OCR.parseDocument(firstPass.text, firstPass.confidence, firstPass.blocks);
          } else {
            const image = await prepareImage(files[index]);
            await worker.setParameters({ tessedit_pageseg_mode: '11', preserve_interword_spaces: '1', user_defined_dpi: '300' });
            firstPass = await worker.recognize(image, {}, { blocks: true });
            extraction = OCR.parseDocument(firstPass.data.text, firstPass.data.confidence, firstPass.data.blocks);
          }
          const confidence = nativeOCR ? Number(firstPass.confidence) : Number(firstPass.data.confidence);
          const insuranceDataMissing = extraction.fields.isInsurance && (!extraction.fields.plate || !extraction.fields.expiryDate || !extraction.fields.policyNumber);
          if (!nativeOCR && (confidence < 68 || insuranceDataMissing)) {
            updateProgress('Controllo di nuovo la pagina ' + (index + 1) + '.', 'Sto cercando i dati in un secondo modo per migliorare la lettura.', (index + 0.4) / files.length);
            try {
              await worker.setParameters({ tessedit_pageseg_mode: '3', preserve_interword_spaces: '1', user_defined_dpi: '300' });
              const secondPass = await worker.recognize(image, {}, { blocks: true });
              extraction = OCR.mergeExtractions([extraction, OCR.parseDocument(secondPass.data.text, secondPass.data.confidence, secondPass.data.blocks)]);
            } catch { /* Mantieni il primo passaggio, potenzialmente utile. */ }
          }
        } catch (error) {
          console.warn('Questa pagina non è leggibile dal browser.', error?.message || 'errore di decodifica');
          extraction = OCR.parseDocument('', 0);
        }
        pages.push({ file: files[index], extraction, fingerprint: await fileFingerprint(files[index]) });
      }
    } catch (error) {
      if (task !== operation) return;
      console.warn('Lettura locale della foto non riuscita.', error?.message || 'errore OCR');
      const docs = [];
      for (const file of files) docs.push(await preserveUnreadablePhoto(file, options.source || 'Foto caricata dal dispositivo'));
      app.persistState();
      if (app.state.screen === 'home') { app.state.chatStatus = files.length + (files.length === 1 ? ' foto conservata · lettura da verificare' : ' foto conservate · lettura da verificare'); app.render('preserve'); }
      else { app.state.screen = 'archive'; app.render(); }
      const retryAction = files.length === 1
        ? '<button class="btn btn-primary" data-action="retry-upload" data-id="' + safeText(docs[0].id) + '" data-page="0">Carica un’altra foto</button>'
        : '<button class="btn btn-primary" data-action="retry-upload-batch">Scegli di nuovo le foto</button>';
      displayModal('<div class="modal-kicker">' + icon('alert') + ' Foto conservate</div><h2 id="modal-title">Non riesco a leggere bene il testo.</h2><p class="modal-intro">' + safeText(files.length === 1 ? 'La foto è stata conservata in Archivio, ma il browser non ha potuto leggere abbastanza testo.' : files.length + ' foto sono state conservate in Archivio, ma il browser non ha potuto leggerne il testo.') + ' Prova con più luce, avvicina la fotocamera e tieni il documento piatto.</p><div class="modal-actions"><button class="btn" data-action="close-modal">Più tardi</button><button class="btn" data-action="retry-camera" data-id="' + safeText(docs[0].id) + '" data-page="0">' + icon('camera') + ' Rifai la foto</button>' + retryAction + '<button class="btn" data-action="doc-open" data-id="' + safeText(docs[0].id) + '">Apri in Archivio</button></div>');
      return;
    }

    if (task !== operation || !pages.length) return;
    const source = options.source || 'Foto caricate dal dispositivo';
    let groups = OCR.groupPages(pages.map(item => ({ name: item.file.name, fingerprint: item.fingerprint, extraction: item.extraction })));
    if (replacing && groups.length) {
      const group = groups[0];
      const outcome = await saveExtractedPage(pages[0].file, group.extraction, options.source || 'Foto aggiunta dalla galleria', replacing);
      const doc = outcome.doc;
      if (outcome.replacementRejected) {
        displayModal('<div class="modal-kicker">' + icon('alert') + ' Foto originale conservata</div><h2 id="modal-title">Non ho sostituito la foto.</h2><p class="modal-intro">Il dispositivo non ha salvato la nuova immagine. La pagina originale e i suoi dati sono rimasti intatti.</p><div class="modal-actions"><button class="btn" data-action="close-modal">Chiudi</button><button class="btn btn-primary" data-action="retry-upload" data-id="' + safeText(doc.id) + '" data-page="' + (replacing.pageIndex || 0) + '">Riprova</button></div>');
        return;
      }
      if (doc) {
        app.persistState();
        showPhotoResult(doc, outcome.extraction, pages.length, false);
      }
      return;
    }
    const insurers = groups.filter(group => group.extraction?.fields?.isInsurance);
    const possibleLoosePage = groups.filter(group => !group.extraction?.fields?.isInsurance && String(group.extraction?.fields?.ocrText || '').trim().length > 120);
    if (pages.length > 1 && insurers.length === 1 && possibleLoosePage.length === 1 && groups.length === 2) {
      askToGroupPages(insurers[0], possibleLoosePage[0], pages, source);
      return;
    }
    await savePageGroups(groups, pages, source);
  }

  function showPhotoResult(doc, extraction, count, isNew) {
    if (app.state.screen === 'home') {
      app.state.chatStatus = 'Salvato in Archivio · ' + doc.title;
      app.render('preserve');
    } else if (app.state.screen !== 'archive') {
      app.state.screen = 'archive';
      app.render();
    } else {
      app.render('preserve');
    }
    photoSummary(doc, extraction, isNew, count);
  }

  async function addLocalDocument(file, category) {
    if (file && (String(file.type || '').startsWith('image/') || file.type === 'application/pdf' || /\.(pdf|txt|md|csv|json|xml)$/i.test(file.name || '') || /^(text\/|application\/(json|xml))/.test(file.type || ''))) {
      await processPhotoFiles([file], { source: category === 'Fotografie' ? 'Foto caricata dal dispositivo' : 'Foto allegata dalla chat' });
      return;
    }
    return original.addLocalDocument(file, category);
  }

  async function importGalleryFiles(files) {
    const selected = Array.from(files || []);
    if (!selected.length) return;
    await processPhotoFiles(selected, { source: 'Foto selezionata dalla galleria' });
    app.state.settings.galleryConnected = true;
    app.persistState();
  }

  function openDocModal(id) {
    const doc = app.state.documents.find(item => String(item.id) === String(id));
    if (!doc) return;
    if (!doc.ocrPages?.length && !doc.documentType && !doc.isIdentity && !doc.isInsurance) return original.openDocModal(id);
    revokePreviews();
    const pages = doc.ocrPages || (doc.mediaKey && doc.type === 'Fotografia' ? [{ mediaKey: doc.mediaKey, name: doc.title }] : []);
    const facts = [
      ['Veicolo', doc.vehicle], ['Targa', doc.plate], ['Numero polizza', doc.policyNumber],
      ['Contraente',doc.policyholder], ['Codice fiscale contraente',doc.policyholderTaxCode], ['Compagnia', doc.insurer], ['Tipo', doc.insuranceType], ['Decorrenza', doc.startDate],
      ['Scadenza', doc.expiryDate], ['Premio', doc.premium ? '€ ' + doc.premium : ''],
      ['Nome', doc.identityGivenName], ['Cognome', doc.identitySurname], ['Codice fiscale', doc.identityTaxCode], ['Numero documento', doc.identityNumber], ['Data di nascita', doc.identityBirthDate], ['Luogo di nascita',doc.identityBirthPlace], ['Sesso',doc.identityGender], ['Cittadinanza',doc.identityNationality], ['Data emissione',doc.identityIssueDate], ['Scadenza documento', doc.identityExpiryDate],
      ['Proprietario', doc.ownerName], ['Prima immatricolazione',doc.vehicleFirstRegistration], ['Numero telaio', doc.vin], ['Categoria veicolo',doc.vehicleClass], ['Cilindrata',doc.displacement], ['Potenza',doc.power], ['Alimentazione',doc.fuel], ['Posti',doc.seats], ['Ultima revisione', doc.lastRevisionDate], ['Esito revisione', doc.lastRevisionResult], ['Numero fattura', doc.invoiceNumber], ['Fornitore', doc.supplier], ['Cliente',doc.customer], ['Data fattura',doc.issueDate], ['Scadenza pagamento',doc.dueDate], ['Importo totale', doc.totalAmount ? '€ ' + doc.totalAmount : ''], ['Partita IVA',doc.vatNumber], ['Numero contratto', doc.contractNumber], ['Parti', doc.contractParty], ['Inizio contratto',doc.contractStartDate], ['Fine contratto',doc.contractEndDate], ['Importo contratto',doc.contractAmount], ['Numero referto',doc.medicalDocumentNumber], ['Paziente',doc.patientName], ['Struttura sanitaria',doc.healthProvider], ['Data esame',doc.examDate], ['Diagnosi riportata',doc.diagnosis], ['Terapia riportata',doc.treatment], ['Farmaci riportati',doc.medication], ['Controllo successivo',doc.followUpDate]
    ].filter(([, value]) => value);
    const pageMarkup = pages.map((page, index) => '<article class="ocr-page-card"><div class="ocr-page-label"><strong>Pagina ' + (index + 1) + '</strong><span>' + safeText(page.name || 'Foto del documento') + '</span></div><div class="ocr-page-preview" id="ocr-page-' + index + '"><span class="ocr-page-loading">Apro la foto conservata…</span></div><button type="button" class="btn btn-small" data-action="retry-upload" data-id="' + safeText(doc.id) + '" data-page="' + index + '">Sostituisci questa pagina</button></article>').join('');
    const previousPages = doc.previousPages || [];
    const previousMarkup = previousPages.length ? '<details class="ocr-text-details" id="ocr-previous-pages" data-doc-id="' + safeText(doc.id) + '"><summary>Originali precedenti conservati · ' + previousPages.length + '</summary><div class="ocr-page-list">' + previousPages.map((page,index) => '<article class="ocr-page-card"><div class="ocr-page-label"><strong>Versione precedente ' + (index+1) + '</strong><span>' + safeText(page.name || 'Foto precedente') + '</span></div><div class="ocr-page-preview" id="ocr-old-page-' + index + '"><span class="ocr-page-loading">Apri lo storico per vedere la foto.</span></div></article>').join('') + '</div></details>' : '';
    displayModal('<div class="modal-kicker">' + icon('file-text') + ' Archivio personale</div><h2 id="modal-title">' + safeText(doc.title) + '</h2><p class="modal-intro">' + safeText(doc.source || 'Informazioni salvate') + (pages.length > 1 ? ' · ' + pages.length + ' pagine collegate' : '') + '</p>' +
      (facts.length ? '<dl class="ocr-document-facts">' + facts.map(([label, value]) => '<div><dt>' + safeText(label) + '</dt><dd>' + safeText(value) + '</dd></div>').join('') + '</dl>' : '') +
      (doc.reviewRequired ? '<div class="ocr-review-warning"><strong>Alcuni dati vanno verificati.</strong><span>' + safeText((doc.reviewFields || []).join(', ') || 'La foto potrebbe essere poco leggibile.') + '</span><div class="modal-actions"><button class="btn btn-small" data-action="retry-camera" data-id="' + safeText(doc.id) + '" data-page="0">' + icon('camera') + ' Rifai la foto</button></div></div>' : '') +
      (pages.length ? '<div class="ocr-page-list">' + pageMarkup + '</div>' : '') +
      previousMarkup +
      (doc.ocrText || doc.excerpt ? '<details class="ocr-text-details"><summary>Mostra testo riconosciuto</summary><p>' + safeText(doc.ocrText || doc.excerpt) + '</p></details>' : '') +
      '<p class="photo-consent-note">Dati salvati su questo dispositivo. La sincronizzazione tra dispositivi non è ancora collegata.</p><div class="modal-actions"><button class="btn btn-danger" data-action="delete-doc" data-id="' + safeText(doc.id) + '">Elimina file</button><button class="btn" data-action="edit-photo-info" data-id="' + safeText(doc.id) + '">Verifica / Inserisci o correggi i dati</button><button class="btn" data-action="close-modal">Chiudi</button><button class="btn btn-primary" data-action="ask-about-doc" data-id="' + safeText(doc.id) + '">Chiedi in chat</button></div>');
    loadPagePreviews(pages, 'ocr-page-');
    document.querySelectorAll('#modal-content [data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  }

  function loadPagePreviews(pages, prefix) {
    const generation = previewGeneration;
    for (let index = 0; index < pages.length; index++) {
      const page = pages[index];
      if (!page.mediaKey) continue;
      app.readMedia(page.mediaKey).then(blob => {
        if (generation !== previewGeneration) return;
        const area = document.getElementById(prefix + index);
        if (!area || !document.getElementById('modal')?.open) return;
        if (!blob) { area.textContent = 'Il file originale non è disponibile su questo dispositivo.'; return; }
        const url = URL.createObjectURL(blob); previewUrls.push(url);
        area.innerHTML = '<img src="' + url + '" alt="Pagina ' + (index + 1) + ' del documento" loading="lazy">';
      }).catch(() => {
        if (generation !== previewGeneration) return;
        const area = document.getElementById(prefix + index);
        if (area) area.textContent = 'Il file originale non è disponibile su questo dispositivo.';
      });
    }
  }

  function insuranceAnswer(doc) {
    const pages = doc.ocrPages?.length || (doc.mediaKey ? 1 : 0);
    const due = doc.expiryReviewRequired ? 'da verificare: le date lette non coincidono' : doc.expiryDate ? new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(doc.expiryDate + 'T12:00:00')) : 'non leggibile con certezza';
    const historical = doc.historical || doc.superseded || (doc.expiryDate ? doc.expiryDate < app.dateToday() : false);
    const facts = [
      doc.vehicle && '<p><strong>Veicolo:</strong> ' + safeText(doc.vehicle) + '</p>',
      doc.plate && '<p><strong>Targa:</strong> ' + safeText(doc.plate) + '</p>',
      doc.policyNumber && '<p><strong>Numero polizza:</strong> ' + safeText(doc.policyNumber) + '</p>',
      '<p><strong>Scadenza:</strong> ' + safeText(due) + '</p>',
      doc.insurer && '<p><strong>Compagnia:</strong> ' + safeText(doc.insurer) + '</p>'
    ].filter(Boolean).join('');
    return '<p>' + (historical ? 'Questa è la polizza più recente che ho trovato, ma è storica.' : 'Ho trovato la polizza' + (doc.vehicle ? ' per <strong>' + safeText(doc.vehicle) + '</strong>' : '') + '.') + '</p>' + facts +
      '<p>Fonte: ' + safeText(doc.title) + ' · ' + pages + (pages === 1 ? ' pagina' : ' pagine') + ' collegate in Archivio.</p>' +
      '<button type="button" class="chat-inline-link" data-action="doc-open" data-id="' + safeText(doc.id) + '">Apri documento e tutte le pagine</button>';
  }

  function insuranceForVehicle(query) {
    return original.insuranceForVehicle(query);
  }

  function closeModal() {
    const batch = pendingBatch;
    pendingBatch = null;
    revokePreviews();
    original.closeModal();
    if (batch) deferredBatchSave = savePageGroups([batch.insuranceGroup, batch.possiblePageGroup], batch.pages, batch.source).catch(error => { console.warn('Salvataggio pagine non completato', error); });
  }

  global.openPhotoModal = openPhotoModal;
  global.openPhotoReview = file => processPhotoFiles([file], { source: 'Foto caricata dal dispositivo' });
  global.addLocalDocument = addLocalDocument;
  global.importGalleryFiles = importGalleryFiles;
  global.openDocModal = openDocModal;
  global.insuranceAnswer = insuranceAnswer;
  global.insuranceForVehicle = insuranceForVehicle;
  global.closeModal = closeModal;
  app.closeModal = closeModal;

  const baseHandleAction = global.handleAction;
  global.handleAction = function(action, target) {
    if (action === 'close-modal') { closeModal(); return; }
    if (action === 'select-photo' || action === 'take-photo') {
      closeModal();
      if (action === 'take-photo' && global.PersonalAINative?.isNative && global.PersonalAINative.takePhoto) { void captureNativePhoto('Foto scattata con Personal AI', replacement); replacement = null; }
      else photoPicker('photo-input');
      return;
    }
    if (action === 'choose-photos') { closeModal(); photoPicker('photo-multi-input'); return; }
    if (action === 'retry-camera') {
      replacement = target.dataset.id ? { docId: target.dataset.id, pageIndex: Number(target.dataset.page) || 0 } : null;
      closeModal();
      if (global.PersonalAINative?.isNative && global.PersonalAINative.takePhoto) { const replaceTarget = replacement; replacement = null; void captureNativePhoto('Pagina rifatta con la fotocamera', replaceTarget); }
      else photoPicker('photo-input');
      return;
    }
    if (action === 'retry-upload') { replacement = target.dataset.id ? { docId: target.dataset.id, pageIndex: Number(target.dataset.page) || 0 } : null; closeModal(); photoPicker('photo-single-input'); return; }
    if (action === 'retry-upload-batch') { replacement = null; closeModal(); photoPicker('photo-multi-input'); return; }
    if (action === 'group-photo-pages') return resolvePageGrouping(true);
    if (action === 'separate-photo-pages') return resolvePageGrouping(false);
    if (action === 'doc-open') { openDocModal(target.dataset.id); return; }
    if (action === 'edit-photo-info') { closeModal(); global.openPhotoInfoModal(target.dataset.id); return; }
    if (action === 'ask-about-doc') { const doc = app.state.documents.find(item => String(item.id) === String(target.dataset.id)); if (!doc?.ocrPages?.length) return baseHandleAction(action,target); closeModal(); const question = (/polizz|assicur/i.test(doc.title + ' ' + doc.excerpt) ? 'Cosa sai della polizza ' : 'Cosa sai di ') + (doc.plate || doc.vehicle || doc.title); if (typeof app.sendChatMessage === 'function') app.sendChatMessage(question, 'text'); else app.handleMessage(question, 'text', false); return; }
    return baseHandleAction(action, target);
  };

  document.addEventListener('change', event => {
    if (event.target.id === 'photo-single-input' && event.target.files?.length) {
      const file = event.target.files[0];
      event.target.value = '';
      void processPhotoFiles([file], { source: 'Pagina sostituita dall’utente', replace: replacement });
      return;
    }
    if (event.target.id !== 'photo-multi-input' || !event.target.files?.length) return;
    const files = Array.from(event.target.files);
    event.target.value = '';
    void processPhotoFiles(files, { source: 'Foto caricate dal dispositivo', replace: replacement });
  });
  document.addEventListener('toggle', event => {
    const panel = event.target;
    if (panel?.id !== 'ocr-previous-pages' || !panel.open || panel.dataset.loaded) return;
    const doc = app.state.documents.find(item => String(item.id) === String(panel.dataset.docId));
    if (!doc) return;
    panel.dataset.loaded = 'true';
    loadPagePreviews(doc.previousPages || [], 'ocr-old-page-');
  }, true);

  // Imports made via the explicit whole-library flow remain distinct from single-page uploads.
  const oldGallery = original.importGalleryFiles;
  if (!oldGallery) app.toast('Acquisizione foto pronta.');
})(window);
