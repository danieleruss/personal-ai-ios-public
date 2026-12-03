(function attachPersonalAiOcr(global) {
  'use strict';
  const makers = ['Mercedes-Benz','Alfa Romeo','Land Rover','Harley-Davidson','Volkswagen','Chevrolet','Mitsubishi','Kawasaki','Aprilia','Triumph','Ducati','Citroen','Citroën','Peugeot','Renault','Nissan','Hyundai','Suzuki','Yamaha','Honda','Toyota','Fiat','Ford','Opel','Audi','BMW','Kia','Volvo','Seat','Skoda','Jeep','Tesla','Piaggio','Lancia','Daihatsu','Mazda','Subaru','Smart'].sort((a,b)=>b.length-a.length);
  const fieldKeys = ['policyNumber','plate','make','model','startDate','expiryDate','insurer','insuranceType','premium','policyholder','policyholderTaxCode','identityNumber','identitySurname','identityGivenName','identityBirthDate','identityBirthPlace','identityGender','identityNationality','identityIssueDate','identityExpiryDate','identityTaxCode','ownerName','vehicleFirstRegistration','vin','vehicleClass','displacement','power','fuel','seats','lastRevisionDate','lastRevisionResult','invoiceNumber','supplier','customer','issueDate','dueDate','totalAmount','vatNumber','contractNumber','contractParty','contractStartDate','contractEndDate','contractAmount','medicalDocumentNumber','patientName','healthProvider','examDate','diagnosis','treatment','medication','followUpDate'];
  const fieldLabels = {policyNumber:'numero polizza',plate:'targa',make:'marca',model:'modello',startDate:'decorrenza',expiryDate:'scadenza',insurer:'compagnia',insuranceType:'copertura',premium:'premio',policyholder:'contraente',policyholderTaxCode:'codice fiscale contraente',identityNumber:'numero documento',identitySurname:'cognome',identityGivenName:'nome',identityBirthDate:'data di nascita',identityBirthPlace:'luogo di nascita',identityGender:'sesso',identityNationality:'cittadinanza',identityIssueDate:'data di emissione',identityExpiryDate:'scadenza documento',identityTaxCode:'codice fiscale',ownerName:'proprietario',vehicleFirstRegistration:'prima immatricolazione',vin:'numero telaio',vehicleClass:'categoria veicolo',displacement:'cilindrata',power:'potenza',fuel:'alimentazione',seats:'posti',lastRevisionDate:'ultima revisione',lastRevisionResult:'esito revisione',invoiceNumber:'numero fattura',supplier:'fornitore',customer:'cliente',issueDate:'data documento',dueDate:'scadenza pagamento',totalAmount:'importo totale',vatNumber:'partita IVA',contractNumber:'numero contratto',contractParty:'parti del contratto',contractStartDate:'inizio contratto',contractEndDate:'fine contratto',contractAmount:'importo contratto',medicalDocumentNumber:'numero referto',patientName:'paziente',healthProvider:'struttura sanitaria',examDate:'data esame',diagnosis:'diagnosi riportata',treatment:'terapia riportata',medication:'farmaci riportati',followUpDate:'controllo successivo'};
  const months = {gennaio:1,febbraio:2,marzo:3,aprile:4,maggio:5,giugno:6,luglio:7,agosto:8,settembre:9,ottobre:10,novembre:11,dicembre:12};
  const normalized = value => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
  const canonical = value => normalized(value).replace(/[^A-Z0-9]/g,'');
  const bounded = value => Math.max(0,Math.min(100,Number(value)||0));

  function isoDate(value) {
    const source=String(value||'').trim();
    let match=source.match(/^(\d{4})-(\d{2})-(\d{2})$/), year,month,day;
    if(match){year=Number(match[1]);month=Number(match[2]);day=Number(match[3]);}
    else {
      match=source.match(/^(\d{1,2})\s*[/.\-\s]\s*(\d{1,2})\s*[/.\-\s]\s*(\d{4})$/);
      if(match){day=Number(match[1]);month=Number(match[2]);year=Number(match[3]);}
      else {
        match=source.toLocaleLowerCase('it-IT').match(/^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/);
        if(!match||!months[match[2]])return '';
        day=Number(match[1]);month=months[match[2]];year=Number(match[3]);
      }
    }
    if(year<1900||year>2199)return '';
    const date=new Date(year,month-1,day,12);
    return date.getFullYear()===year&&date.getMonth()===month-1&&date.getDate()===day?[year,String(month).padStart(2,'0'),String(day).padStart(2,'0')].join('-'):'';
  }

  function collectWords(blocks) {
    const words=[];
    const visit=node=>{
      if(!node||typeof node!=='object')return;
      if(Array.isArray(node)){node.forEach(visit);return;}
      if(Array.isArray(node.words))for(const word of node.words)if(word?.text)words.push({text:word.text,confidence:bounded(word.confidence)});
      for(const [key,value] of Object.entries(node))if(!['words','text','confidence','bbox'].includes(key)&&(Array.isArray(value)||(value&&typeof value==='object')))visit(value);
    };
    visit(blocks);return words;
  }

  function fieldConfidence(value,words,fallback,evidence='') {
    if(!value)return 0;
    if(!words.length)return Math.round(fallback);
    const variants=new Set([canonical(value),canonical(evidence)].filter(Boolean));
    if(/^\d{4}-\d{2}-\d{2}$/.test(value)){const [year,month,day]=value.split('-');variants.add(day+month+year);variants.add(String(Number(day))+String(Number(month))+year);}
    const exact=words.filter(word=>variants.has(canonical(word.text)));
    if(exact.length)return Math.round(Math.min(fallback,Math.max(...exact.map(word=>word.confidence))));
    const tokens=normalized(evidence||value).split(/[^A-Z0-9]+/).filter(Boolean);
    const tokenScores=tokens.map(token=>{const matches=words.filter(word=>canonical(word.text)===token);return matches.length?Math.max(...matches.map(word=>word.confidence)):null;});
    // An unmatched field in a word-level OCR result has no direct evidence.
    if(tokenScores.some(score=>score===null))return Math.round(Math.min(69,fallback));
    return Math.round(Math.min(fallback,...tokenScores));
  }

  function extractVehicle(text) {
    const lines=String(text||'').split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
    const candidates=lines.filter(line=>/\b(?:VEICOLO|DATI ASSICURATIVI|MAKE OF VEHICLE)\b/i.test(line)).concat(lines);
    for(const line of candidates)for(const maker of makers){
      const match=line.match(new RegExp('\\b'+maker.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i'));
      if(!match)continue;
      const make=match[0].replace(/\s+/g,' ').trim();
      const model=line.slice(match.index+match[0].length).split(/\n|\(|\b\d{2,4}\s?cc\b|\b(?:TARGA|IMMATRICOLAZIONE|REGISTRATION|PREMIO|POLIZZA|CILINDRATA)\b|[,;\n]/i)[0].replace(/^\s*[-:·]?\s*/,'').replace(/\s+/g,' ').trim();
      return {make,model:model.slice(0,60),vehicle:[make,model.slice(0,60)].filter(Boolean).join(' ')};
    }
    return {make:'',model:'',vehicle:''};
  }

  function dateFields(text) {
    const pattern=/\b(?:\d{4}-\d{2}-\d{2}|\d{1,2}\s*[/.\-]\s*\d{1,2}\s*[/.\-]\s*(?:19|20|21)\d{2}|\d{1,2}\s+\d{1,2}\s+(?:19|20|21)\d{2}|\d{1,2}\s+(?:gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)\s+(?:19|20|21)\d{2})\b/gi;
    const tokens=[...String(text||'').matchAll(pattern)].map(match=>({raw:match[0],iso:isoDate(match[0]),index:match.index,end:match.index+match[0].length})).filter(token=>token.iso);
    const evidence={},conflicts={};
    const choose=(key,candidates)=>{
      const values=[...new Set(candidates.map(token=>token.iso))];
      if(values.length>1){conflicts[key]=values;return '';}
      if(candidates.length){evidence[key]=candidates[0].raw;return candidates[0].iso;}
      return '';
    };
    const afterLabels=labels=>{
      const candidates=[];
      for(const marker of String(text||'').matchAll(labels)){
        const token=tokens.find(item=>item.index>=marker.index+marker[0].length);
        if(!token||token.index-marker.index>130)continue;
        const gap=text.slice(marker.index+marker[0].length,token.index);
        if((gap.match(/\n/g)||[]).length>1||/nascita|immatricol|acquisto|emissione|firma|pagamento|premio/i.test(gap))continue;
        candidates.push(token);
      }
      return candidates;
    };
    const starts=afterLabels(/\b(?:decorre(?:nza)?|decorrenza|inizio\s+(?:copertura|validit[aà])|valid(?:o|a)?\s+dal|valid\s+from|from)\b/gi);
    const ends=afterLabels(/\b(?:scad(?:e|o|enza|ra|r[aà])|fine\s+(?:copertura|validit[aà])|fino\s+al|valid(?:o|a)?\s+(?:fino\s+)?al|valid\s+(?:to|until)|to|until|termine\s+(?:copertura|polizza))\b/gi);
    // A range can supply the end date only inside the same coverage statement.
    for(const line of String(text||'').split(/\r?\n/)){
      if(!/decorre|copertura|valid|periodo|^\s*(?:dal|from)\b/i.test(line))continue;
      const local=[...line.matchAll(pattern)].map(match=>({raw:match[0],iso:isoDate(match[0]),index:match.index,end:match.index+match[0].length})).filter(token=>token.iso);
      if(local.length!==2||!/\b(?:al|to|fino|del)\b/i.test(line.slice(local[0].end,local[1].index)))continue;
      if(!/\b(?:nascita|immatricol|acquisto|emissione|firma|pagamento)\b/i.test(line)){starts.push(local[0]);ends.push(local[1]);}
    }
    const lines=String(text||'').split(/\r?\n/);
    for(let i=0;i<lines.length;i++){
      if(!/\bVALID(?:ITY)?\b/i.test(lines[i])||!/\b(?:FROM|DAL)\b/i.test(lines.slice(i,i+3).join(' '))||!/\b(?:TO|AL)\b/i.test(lines.slice(i,i+3).join(' ')))continue;
      const region=lines.slice(i,i+9).join('\n');
      const local=[...region.matchAll(pattern)].map(match=>({raw:match[0],iso:isoDate(match[0]),index:match.index,end:match.index+match[0].length})).filter(token=>token.iso);
      if(local.length===2){starts.push(local[0]);ends.push(local[1]);}
    }
    const startDate=choose('startDate',starts);
    let expiryDate=choose('expiryDate',ends);
    if(startDate&&expiryDate&&expiryDate<startDate){conflicts.expiryDate=[expiryDate,startDate];expiryDate='';}
    return {startDate,expiryDate,evidence,conflicts};
  }

  function valueAfterLabel(text, labels, maxChars = 100) {
    const lines=String(text||'').split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
    for(let index=0;index<lines.length;index++){
      const line=lines[index];
      for(const label of labels){
        const match=line.match(label);
        if(!match)continue;
        const remainder=line.slice(match.index+match[0].length).replace(/^\s*[:#\-–|/]+\s*/, '').replace(/^(?:(?:SURNAME|GIVEN\s+NAMES?|FIRST\s+NAME|NAME|PLACE\s+OF\s+BIRTH|DATE\s+OF\s+BIRTH|SEX|NATIONALITY|DOCUMENT(?:\s+NO\.?)?)\b[\s/:,-]*)+/i,'').trim();
        if(remainder && !/^(?:COGNOME|NOME|NAME|SURNAME|GIVEN NAMES|DATA DI NASCITA|LUOGO DI NASCITA|DATE OF BIRTH)$/i.test(remainder))return remainder.slice(0,maxChars).trim();
        const next=lines[index+1]||'';
        if(next && !labels.some(other=>other.test(next)) && !/^(?:CARTA D['’]?IDENTIT[AÀ]|IDENTITY CARD|REPUBBLICA ITALIANA|UNIONE EUROPEA)$/i.test(next))return next.slice(0,maxChars).trim();
      }
    }
    return '';
  }

  function identityDate(text, labels) {
    const datePattern=/(\d{1,2}\s*[/.-]\s*\d{1,2}\s*[/.-]\s*(?:19|20|21)\d{2}|(?:19|20|21)\d{2}\s*[/.-]\s*\d{1,2}\s*[/.-]\s*\d{1,2}|\d{1,2}\s+(?:gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)\s+(?:19|20|21)\d{2})/i;
    for(const label of labels){
      const match=String(text||'').match(new RegExp(label.source+'[^\\n]{0,100}',label.flags.includes('i')?label.flags:label.flags+'i'));
      if(match){const raw=match[0].match(datePattern)?.[0];const date=isoDate(raw);if(date)return {date,evidence:raw};}
    }
    const nextLine=labeledValue(text,labels,100),date=isoDate(nextLine);if(date)return {date,evidence:nextLine};
    return {date:'',evidence:''};
  }

  function extractIdentity(text) {
    const source=String(text||'');
    const upper=normalized(source);
    const isIdentity=/\b(?:CARTA\s+(?:(?:D['’]?\s*)|(?:DI\s+))?IDENTIT[AÀ]|IDENTITY\s+CARD|DOCUMENTO\s+DI\s+IDENTIT[AÀ]|CIE\b|CARTA\s+IDENTITA)\b/.test(upper);
    if(!isIdentity)return {isIdentity:false};
    const identityNumberMatch=upper.match(/(?:NUMERO\s+(?:DEL\s+)?(?:DOCUMENTO|DOCUMENT|CARTA)(?:\s*\/\s*(?:DOCUMENT(?:O)?(?:\s+NO\.?)?|NUMBER))?|DOCUMENT(?:O)?\s*(?:NO\.?|N[°º.]?|NUMBER)|N[°º.]?\s*(?:DOCUMENTO|CARTA)|IDENTITY\s+CARD\s+NO\.?)(?:\s*\/\s*DOCUMENT(?:O)?\s+NO\.?)?\s*[:#\-]?\s*([A-Z]{0,3}\s*\d[A-Z0-9]{4,12}[A-Z0-9]?)/i);
    const identityNumber=(identityNumberMatch?.[1]||'').replace(/\s+/g,'');
    const identitySurname=valueAfterLabel(source,[/\bCOGNOME\s*\/\s*SURNAME\b/i,/\bCOGNOME\b/i,/\bSURNAME\b/i,/\bFAMILY\s+NAME\b/i],60).replace(/^[\s/:,-]*(?:SURNAME|COGNOME)\b[\s/:,-]*/i,'').trim();
    const identityGivenName=valueAfterLabel(source,[/\bNOME\s*\/\s*(?:GIVEN\s+NAMES?|FIRST\s+NAME|NAME)\b/i,/\bNOME\b/i,/\bGIVEN\s+NAMES?\b/i,/\bFIRST\s+NAME\b/i,/\bNAME\b/i],60).replace(/^[\s/:,-]*(?:(?:GIVEN\s+NAMES?|FIRST\s+NAME|NAME|NOME)\b[\s/:,-]*)+/i,'').trim();
    const birthDate=identityDate(source,[/\b(?:DATA\s+DI\s+NASCITA|DATE\s+OF\s+BIRTH|BIRTH\s+DATE|NATO\s+IL|NATA\s+IL)\b/i]);
    const issueDate=identityDate(source,[/\b(?:DATA\s+DI\s+EMISSIONE|EMISSIONE|DATE\s+OF\s+ISSUE|ISSUED\s+ON|RILASCIATA\s+IL)\b/i]);
    const expiryDate=identityDate(source,[/\b(?:DATA\s+DI\s+SCADENZA|SCADENZA|DATE\s+OF\s+EXPIRY|EXPIRY\s+DATE|VALID\s+UNTIL|VALIDA\s+FINO\s+AL)\b/i]);
    const taxCode=(upper.match(/\b[A-Z]{6}[0-9LMNPQRSTUV]{2}[ABCDEHLMPRST][0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{3}[A-Z]\b/)||[])[0]||'';
    const genderRaw=valueAfterLabel(source,[/\bSESSO(?:\s*\/\s*SEX)?\b/i,/\bSEX\b/i],16).toUpperCase();
    const gender=/\b(?:M|MASCHILE|MALE)\b/.test(genderRaw)?'M':/\b(?:F|FEMMINILE|FEMALE)\b/.test(genderRaw)?'F':'';
    const nationality=valueAfterLabel(source,[/\bCITTADINANZA(?:\s*\/\s*NATIONALITY)?\b/i,/\bNATIONALITY\b/i],50).replace(/\s*\/\s*NATIONALITY.*$/i,'');
    const birthPlace=valueAfterLabel(source,[/\b(?:LUOGO\s+DI\s+NASCITA|PLACE\s+OF\s+BIRTH|BIRTH\s+PLACE)\b/i],80);
    return {isIdentity:true,identityDocumentType:'Carta d’identità',identityNumber,identitySurname,identityGivenName,identityBirthDate:birthDate.date,identityBirthPlace:birthPlace,identityGender:gender,identityNationality:nationality,identityIssueDate:issueDate.date,identityExpiryDate:expiryDate.date,identityTaxCode:taxCode,identityEvidence:{identityBirthDate:birthDate.evidence,identityIssueDate:issueDate.evidence,identityExpiryDate:expiryDate.evidence}};
  }

  // Read only values adjacent to known labels/codes. Free-floating OCR words are
  // retained as searchable text but are never promoted to structured facts.
  function labeledValue(text, labels, maxLength=100) {
    const lines=String(text||'').split(/\r?\n/).map(line=>line.replace(/\s+/g,' ').trim()).filter(Boolean);
    const isLabel=value=>{const v=normalized(value).replace(/[:#]+$/,'').trim();return labels.some(label=>{label.lastIndex=0;const m=label.exec(v);return !!m&&m.index===0&&m[0].trim().length===v.length;})||/^(?:DATI PERSONALI|DATI ASSICURATIVI|DATI TECNICI|DATI VEICOLO|DOCUMENTO|CERTIFICATO|UNIONE EUROPEA|REPUBBLICA ITALIANA|TOTALE|DESCRIZIONE|DESCRIZIONE DEL BENE|CONTATTI UTILI)$/i.test(v);};
    for(let i=0;i<lines.length;i++) {
      const line=lines[i];
      for(const label of labels) {
        label.lastIndex=0;
        const match=label.exec(line); if(!match)continue;
        const rest=line.slice(match.index+match[0].length).replace(/^\s*[:#=|–—-]+\s*/,'').trim();
        if(rest && !isLabel(rest) && rest.length<=maxLength)return rest;
        const next=(lines[i+1]||'').trim();
        if(next && !isLabel(next) && next.length<=maxLength)return next;
      }
    }
    return '';
  }
  function labeledDate(text, labels) {
    const value=labeledValue(text,labels,100);
    return isoDate(value) || '';
  }
  function validTaxCode(text) {
    return (normalized(text).match(/\b[A-Z]{6}[0-9LMNPQRSTUV]{2}[ABCDEHLMPRST][0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{3}[A-Z]\b/)||[])[0]||'';
  }
  function documentKind(text, identity, insurance) {
    const upper=normalized(text);
    if(identity.isIdentity)return 'identity';
    if(/CARTA\s+DI\s+CIRCOLAZIONE|DOCUMENTO\s+UNICO|LIBRETTO\s+(?:DI\s+)?CIRCOLAZIONE|REGISTRATION\s+CERTIFICATE/.test(upper))return 'vehicleRegistration';
    if(insurance.isInsurance)return 'insurance';
    if(/FATTURA|RICEVUTA|SCONTRINO|INVOICE|RECEIPT/.test(upper))return 'invoice';
    if(/CONTRATTO|CONTRACT|LOCAZIONE|AFFITTO/.test(upper))return 'contract';
    if(/REFERTO|RICETTA|ESAME\s+CLINICO|CERTIFICATO\s+MEDICO|PRESCRIZIONE|DIMISSIONI\s+OSPEDALIERE/.test(upper))return 'medical';
    return 'general';
  }
  function extractVehicleRegistration(text) {
    const upper=normalized(text);
    const isVehicleRegistration=/CARTA\s+DI\s+CIRCOLAZIONE|DOCUMENTO\s+UNICO|LIBRETTO\s+(?:DI\s+)?CIRCOLAZIONE|REGISTRATION\s+CERTIFICATE/.test(upper);
    if(!isVehicleRegistration)return {isVehicleRegistration:false};
    const plateMatch=upper.match(/(?:\bTARGA\b|^\s*A\s+)(?:\s*[:#.]?\s*)([A-Z]{2}\s*\d{3}\s*[A-Z]{2}|[A-Z0-9]{5,8})\b/im);
    const ownerName=labeledValue(text,[/\b(?:INTESTATARIO|PROPRIETARIO|INTESTATARIO\s+DEL\s+VEICOLO|C\.1\.1)\b/i],100);
    const make=labeledValue(text,[/\b(?:D\.1|MARCA|COSTRUTTORE|MAKE\s+OF\s+VEHICLE)\b/i],60)||extractVehicle(text).make;
    const model=labeledValue(text,[/\b(?:D\.3|MODELLO|COMMERCIAL\s+NAME)\b/i],80)||extractVehicle(text).model;
    const vin=labeledValue(text,[/\b(?:E|NUMERO\s+DI\s+TELAIO|TELAIO|VIN)\b/i],40);
    const firstDate=labeledValue(text,[/^\s*B\b\s*[:#.]?/i,/\b(?:DATA\s+DI\s+PRIMA\s+IMMATRICOLAZIONE|PRIMA\s+IMMATRICOLAZIONE)\b/i],40);
    const revisionDate=labeledDate(text,[/\b(?:ULTIMA\s+REVISIONE|REVISIONE\s+(?:EFFETTUATA|IL|DEL|DATA)|DATA\s+REVISIONE)\b/i]);
    const displacement=labeledValue(text,[/\b(?:P\.1|CILINDRATA)\b/i],30).replace(/\s+/g,' ');
    const power=labeledValue(text,[/\b(?:P\.2|POTENZA)\b/i],30);
    const fuel=labeledValue(text,[/\b(?:P\.3|ALIMENTAZIONE|CARBURANTE)\b/i],30);
    const seats=labeledValue(text,[/\b(?:S\.1|POSTI\s+A\s+SEDERE|NUMERO\s+POSTI)\b/i],20);
    const revisionResult=labeledValue(text,[/\b(?:ESITO\s+(?:DELLA\s+)?REVISIONE|RISULTATO\s+REVISIONE)\b/i],50);
    const registrationDate=isoDate(firstDate);
    const makeKnown=makers.find(item=>new RegExp('\\b'+item.replace(/[.*+?^${}()|[\\]\\]/g,'\\$&')+'\\b','i').test(text));
    return {isVehicleRegistration:true,plate:plateMatch&&/[A-Z]/.test(plateMatch[1])&&/\d/.test(plateMatch[1])?plateMatch[1].replace(/\s/g,''):'',ownerName,make:make||makeKnown||'',model,vin,vehicleFirstRegistration:registrationDate,vehicleClass:labeledValue(text,[/\b(?:J|CATEGORIA|CLASSE\s+VEICOLO)\b/i],30),displacement,power,fuel,seats,lastRevisionDate:revisionDate,lastRevisionResult:revisionResult};
  }
  function extractInvoice(text) {
    const upper=normalized(text),isInvoice=/FATTURA|RICEVUTA|SCONTRINO|INVOICE|RECEIPT/.test(upper);
    if(!isInvoice)return {isInvoice:false};
    const amountMatch=upper.match(/(?:TOTALE\s+(?:DA\s+PAGARE|DOCUMENTO|FATTURA)?|IMPORTO\s+TOTALE|TOTAL\s+DUE|AMOUNT\s+DUE)\D{0,24}(?:€\s*)?([0-9][0-9.,]{1,12})/i);
    let totalAmount=amountMatch?.[1]||'';
    if(/^\d{1,3}(?:\.\d{3})*,\d{2}$/.test(totalAmount))totalAmount=totalAmount.replace(/\./g,'').replace(',','.');else if(/^\d+,\d{2}$/.test(totalAmount))totalAmount=totalAmount.replace(',','.');
    const invoiceMatch=upper.match(/(?:FATTURA|INVOICE|RICEVUTA)\s*(?:N(?:UMERO)?[°º.]?)?\s*[:#-]?\s*([A-Z0-9][A-Z0-9./-]{2,})/i);
    const vat=upper.match(/\b(?:P\.\s*IVA|PARTITA\s+IVA|VAT(?:\s+NO\.?)?)\s*[:#]?\s*([A-Z]{0,2}\s*\d{8,12})\b/i);
    return {isInvoice:true,invoiceNumber:invoiceMatch?.[1]||'',supplier:labeledValue(text,[/\b(?:FORNITORE|CEDENTE\s+PRESTATORE|SUPPLIER)\b/i],100),customer:labeledValue(text,[/\b(?:CLIENTE|DESTINATARIO|CUSTOMER|BILL\s+TO)\b/i],100),issueDate:labeledDate(text,[/\b(?:DATA\s+FATTURA|DATA\s+EMISSIONE|EMESSA\s+IL|ISSUE\s+DATE)\b/i]),dueDate:labeledDate(text,[/\b(?:SCADENZA\s+(?:PAGAMENTO|FATTURA)?|DA\s+PAGARE\s+ENTRO|DUE\s+DATE)\b/i]),totalAmount,vatNumber:vat?.[1]?.replace(/\s/g,'')||''};
  }
  function extractContract(text) {
    const isContract=/CONTRATTO|CONTRACT|LOCAZIONE|AFFITTO/i.test(text); if(!isContract)return {isContract:false};
    const number=String(text).match(/(?:CONTRATTO|CONTRACT)\s*(?:N(?:UMERO)?[°º.]?)?\s*[:#-]?\s*([A-Z0-9][A-Z0-9./-]{2,})/i);
    const amount=String(text).match(/(?:CANONE|CORRISPETTIVO|IMPORTO\s+(?:TOTALE|CONTRATTO))\D{0,20}(?:€\s*)?([0-9][0-9.,]{1,12})/i);
    return {isContract:true,contractNumber:number?.[1]||'',contractParty:labeledValue(text,[/\b(?:PARTI\s+CONTRAENTI|LOCATORE|CONDUTTORE|CONTRAENTE|TRA\s+LE\s+PARTI)\b/i],130),contractStartDate:labeledDate(text,[/\b(?:DECORRENZA|INIZIO\s+(?:DEL\s+)?CONTRATTO|DATA\s+INIZIO)\b/i]),contractEndDate:labeledDate(text,[/\b(?:SCADENZA\s+CONTRATTO|FINE\s+(?:DEL\s+)?CONTRATTO|DATA\s+FINE)\b/i]),contractAmount:amount?.[1]||''};
  }
  function extractMedical(text) {
    const isMedical=/REFERTO|RICETTA|ESAME\s+CLINICO|CERTIFICATO\s+MEDICO|PRESCRIZIONE|DIMISSIONI\s+OSPEDALIERE/.test(normalized(text));
    if(!isMedical)return {isMedical:false};
    const number=String(text).match(/(?:REFERTO|RICETTA|PRESCRIZIONE)\s*(?:N(?:UMERO)?[°º.]?)?\s*[:#-]?\s*([A-Z0-9][A-Z0-9./-]{2,})/i);
    return {isMedical:true,medicalDocumentNumber:number?.[1]||'',patientName:labeledValue(text,[/\b(?:PAZIENTE|ASSISTITO|NOME\s+PAZIENTE)\b/i],100),healthProvider:labeledValue(text,[/\b(?:STRUTTURA|OSPEDALE|AMBULATORIO|LABORATORIO|CENTRO\s+MEDICO)\b/i],100),examDate:labeledDate(text,[/\b(?:DATA\s+(?:ESAME|VISITA|PRESTAZIONE)|ESAME\s+DEL|VISITA\s+DEL)\b/i]),diagnosis:labeledValue(text,[/\b(?:DIAGNOSI|QUESITO\s+DIAGNOSTICO)\b/i],160),treatment:labeledValue(text,[/\b(?:TERAPIA|TRATTAMENTO|INDICAZIONI\s+TERAPEUTICHE)\b/i],160),medication:labeledValue(text,[/\b(?:FARMACO|FARMACI|PRESCRIZIONE\s+FARMACOLOGICA)\b/i],120),followUpDate:labeledDate(text,[/\b(?:CONTROLLO\s+(?:SUCCESSIVO|IL)|PROSSIMA\s+VISITA)\b/i])};
  }

  function extractData(text) {
    const source=String(text||''),upper=normalized(source),dates=dateFields(source);
    const policyMatch=upper.match(/(?:POLIZZA\s*(?:N(?:UMERO)?[°ºO.]*)?|N[°ºO.]?\s*POLIZZA|POLICY\s*(?:NO\.?|NUMBER)?|NUMERO\s*POLIZZA)\s*[;:#.,\-]?\s*([A-Z0-9][A-Z0-9./-]{3,})/i);
    const policyNumber=policyMatch&&/\d/.test(policyMatch[1])?policyMatch[1].replace(/[.,;]+$/,''):'';
    const plateCandidates=[];
    for(const match of upper.matchAll(/(?:\b(?:TARGA|REGISTRATION\s*(?:NO\.?|NUMBER)?|PLATE)\b\s*[:#.;,\-]?\s*|\bDATI\s+ASSICURATIVI\b\s*)([A-Z]{2}\s*\d{4,6}\s*[A-Z]{0,2}|[A-Z]{2}\s*\d{3}\s*[A-Z]{2})\b/gi)){
      const value=match[1].replace(/\s/g,''); if(/[A-Z]/.test(value)&&/\d/.test(value))plateCandidates.push(value);
    }
    const plateRank=value=>/^[A-Z]{2}\d{3}[A-Z]{2}$/.test(value)?100:/^[A-Z]{2}\d{5}$/.test(value)?95:/^[A-Z]{2}\d{4}$/.test(value)?70:value.length;
    const plate=plateCandidates.sort((a,b)=>plateRank(b)-plateRank(a)||b.length-a.length)[0]||'';
    const vehicle=extractVehicle(source);
    const insurer=(source.match(/\b(Verti|24h\s*Assistance|UnipolSai|Unipol|Allianz|Generali|Reale\s*Mutua|Zurich|AXA|Prima\s*Assicurazioni|Linear|Genertel)\b/i)||[])[0]||'';
    const insuranceType=(source.match(/\b(Motoplatinum(?:\s*GOLD)?|RCA|Responsabilit[aà]\s*Civil[e])\b/i)||[])[0]||'';
    const premiumMatch=upper.match(/(?:PREMIO(?:\s+TOTALE)?|TOTALE\s+POLIZZA|PREMIO\s+LORDO|IMPORTO\s+TOTALE)\D{0,24}(?:€\s*)?([0-9][0-9.,]{1,12})/i);
    let premium=premiumMatch?.[1]||'';
    if(/^\d{1,3}(?:\.\d{3})*,\d{2}$/.test(premium))premium=premium.replace(/\./g,'').replace(',','.');
    else if(/^\d{1,3}(?:,\d{3})*\.\d{2}$/.test(premium))premium=premium.replace(/,/g,'');
    else if(/^\d+,\d{2}$/.test(premium))premium=premium.replace(',','.');
    const identity=extractIdentity(source),vehicleRegistration=extractVehicleRegistration(source),invoice=extractInvoice(source),contract=extractContract(source),medical=extractMedical(source);
    const isInsurance=/POLIZZA|ASSICURAZION|INSURANCE|COPERTURA RCA|MOTOPLATINUM/.test(upper);
    const policyholder=labeledValue(source,[/\b(?:CONTRAENTE|CONTRACTING\s+PARTY|POLICYHOLDER)\b/i],100);
    const policyholderTaxCode=validTaxCode(source);
    const {identityEvidence,...identityFields}=identity;
    const fields={isInsurance,policyNumber,plate:vehicleRegistration.plate||plate,...vehicle,...identityFields,...vehicleRegistration,...invoice,...contract,...medical,policyholder,policyholderTaxCode,startDate:dates.startDate,expiryDate:dates.expiryDate,insurer,insuranceType,premium,documentType:documentKind(source,identity,{isInsurance}),ocrText:source.trim()};
    if(vehicleRegistration.isVehicleRegistration){fields.plate=vehicleRegistration.plate||plate;fields.make=vehicleRegistration.make||vehicle.make;fields.model=vehicleRegistration.model||vehicle.model;fields.vehicle=[fields.make,fields.model].filter(Boolean).join(' ');}
    if(identity.isIdentity)fields.identityTaxCode=identity.identityTaxCode||policyholderTaxCode;
    const evidence={...dates.evidence,...(identityEvidence||{}),premium:premiumMatch?.[1]||''};
    return {fields,evidence,conflicts:dates.conflicts};
  }
  function extractFields(text){return extractData(text).fields;}

  function reviewFields(fields,confidence,overallConfidence,conflicts,text) {
    const review=[];
    if(String(text||'').trim().length<30||overallConfidence<35)review.push('testo');
    if(fields.isInsurance)for(const key of ['policyNumber','plate','expiryDate','make','model'])if(!fields[key]||confidence[key]<70||overallConfidence<60)review.push(fieldLabels[key]);
    if(fields.isIdentity)for(const key of ['identityNumber','identitySurname','identityGivenName','identityBirthDate','identityExpiryDate'])if(!fields[key]||confidence[key]<70||overallConfidence<60)review.push(fieldLabels[key]);
    if(fields.isVehicleRegistration)for(const key of ['plate','ownerName','make','model','vin'])if(!fields[key]||confidence[key]<70||overallConfidence<60)review.push(fieldLabels[key]);
    if(fields.isInvoice)for(const key of ['invoiceNumber','supplier','issueDate','totalAmount'])if(!fields[key]||confidence[key]<70||overallConfidence<60)review.push(fieldLabels[key]);
    if(fields.isContract)for(const key of ['contractParty','contractStartDate','contractEndDate'])if(!fields[key]||confidence[key]<70||overallConfidence<60)review.push(fieldLabels[key]);
    if(fields.isMedical)for(const key of ['patientName','examDate'])if(!fields[key]||confidence[key]<70||overallConfidence<60)review.push(fieldLabels[key]);
    for(const key of Object.keys(conflicts||{}))review.push((fieldLabels[key]||key)+' discordante');
    return [...new Set(review)];
  }
  function parseDocument(text,pageConfidence=0,blocks=null) {
    const {fields,evidence,conflicts}=extractData(text),overallConfidence=bounded(pageConfidence),words=collectWords(blocks),confidence={};
    for(const key of fieldKeys)confidence[key]=fieldConfidence(fields[key],words,overallConfidence,evidence[key]);
    return {fields,confidence,overallConfidence,conflicts,fieldEvidence:evidence,lowConfidence:reviewFields(fields,confidence,overallConfidence,conflicts,text)};
  }

  function mergeExtractions(extractions) {
    const list=(extractions||[]).filter(Boolean),fields={isInsurance:list.some(item=>item.fields?.isInsurance),isIdentity:list.some(item=>item.fields?.isIdentity),isVehicleRegistration:list.some(item=>item.fields?.isVehicleRegistration),isInvoice:list.some(item=>item.fields?.isInvoice),isContract:list.some(item=>item.fields?.isContract),isMedical:list.some(item=>item.fields?.isMedical)},confidence={},conflicts={};
    for(const key of fieldKeys){
      const votes=new Map();
      for(const item of list){
        const value=item.fields?.[key];if(!value)continue;
        const normalizedValue=canonical(value),score=Math.min(bounded(item.confidence?.[key]??item.overallConfidence),bounded(item.overallConfidence));
        const prior=votes.get(normalizedValue)||{value,score:0,count:0};
        if(score>=prior.score){prior.value=value;prior.score=score;}
        prior.count++;votes.set(normalizedValue,prior);
      }
      const ranked=[...votes.values()].sort((a,b)=>b.score-a.score||b.count-a.count);
      const strong=ranked.filter(item=>item.score>=70);
      if(strong.length>1)conflicts[key]=strong.map(item=>item.value);
      for(const item of list)if(item.conflicts?.[key])conflicts[key]=[...new Set([...(conflicts[key]||[]),...item.conflicts[key]])];
      fields[key]=ranked[0]?.value||'';
      confidence[key]=ranked.length?Math.round(conflicts[key]?Math.min(69,ranked[0].score):ranked[0].score):0;
    }
    fields.vehicle=[fields.make,fields.model].filter(Boolean).join(' ');
    if(fields.isIdentity)fields.identityDocumentType='Carta d’identità';
    fields.documentType=fields.isIdentity?'identity':fields.isInsurance?'insurance':fields.isVehicleRegistration?'vehicleRegistration':fields.isInvoice?'invoice':fields.isContract?'contract':fields.isMedical?'medical':'general';
    fields.ocrText=[...new Set(list.map(item=>item.fields?.ocrText||'').filter(Boolean))].join('\n\n──────── pagina ────────\n\n');
    const overallConfidence=list.length?Math.max(...list.map(item=>bounded(item.overallConfidence))):0;
    const lowConfidence=reviewFields(fields,confidence,overallConfidence,conflicts,fields.ocrText);
    if(list.some(item=>bounded(item.overallConfidence)<35)&&!lowConfidence.includes('pagina poco leggibile'))lowConfidence.push('pagina poco leggibile');
    return {fields,confidence,overallConfidence,conflicts,lowConfidence};
  }

  function trusted(extraction,key){return !!extraction.fields?.[key]&&bounded(extraction.overallConfidence)>=60&&bounded(extraction.confidence?.[key]??extraction.overallConfidence)>=70&&!extraction.conflicts?.[key];}
  function samePolicyTerm(left,right) {
    for(const key of ['policyNumber','plate','startDate','expiryDate'])if(trusted(left,key)&&trusted(right,key)&&canonical(left.fields[key])!==canonical(right.fields[key]))return false;
    if(trusted(left,'policyNumber')&&trusted(right,'policyNumber')&&canonical(left.fields.policyNumber)===canonical(right.fields.policyNumber))return true;
    return trusted(left,'plate')&&trusted(right,'plate')&&canonical(left.fields.plate)===canonical(right.fields.plate)&&trusted(left,'expiryDate')&&trusted(right,'expiryDate')&&left.fields.expiryDate===right.fields.expiryDate;
  }
  function groupPages(pages) {
    const groups=[];
    for(const page of pages||[]){
      const extraction=page.extraction||page;
      const matching=groups.filter(group=>samePolicyTerm(group.extraction,extraction));
      let group=matching.length===1?matching[0]:null;
      if(!group){group={key:'page:'+groups.length,fields:extraction.fields||{},extraction,pages:[]};groups.push(group);}
      group.pages.push(page);
      group.extraction=mergeExtractions(group.pages.map(item=>item.extraction||item));
      group.fields=group.extraction.fields;
    }
    return groups;
  }

  const api={normalized,isoDate,extractFields,parseDocument,mergeExtractions,groupPages,samePolicyTerm,fieldKeys,fieldLabels};
  global.PersonalAIOCR=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
