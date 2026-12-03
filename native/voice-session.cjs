'use strict';

function createNativeRecognition(Speech, onError = () => {}) {
  let active = null;
  let sequence = 0;
  class NativeRecognition {
    constructor() { this.lang = 'it-IT'; this.continuous = false; this.interimResults = true; }
    start() {
      if (active) throw new Error('Microfono già in uso');
      this.prefix = this.lastTranscript || '';
      this.segment = '';
      this.stopped = false;
      this.aborted = false;
      this.failed = false;
      active = this;
      this.startSegment();
    }
    startSegment() {
      const session = this.session = String(++sequence);
      Speech.startListening({ session, language: this.lang, continuous: this.continuous }).then(result => {
        if (active !== this || this.session !== session) return;
        if (result?.started === false) this.end();
        else if (this.stopped) return Speech.stopListening({ session });
      }).catch(error => {
        if (active !== this || this.session !== session) return;
        this.failed = true;
        const code = error.code === 'PERMISSION_DENIED' ? 'not-allowed' : 'audio-capture';
        this.onerror?.({ error: code });
        onError(code, this.lastTranscript || '');
        this.end();
      });
    }
    stop() { this.stopped = true; void Speech.stopListening({ session: this.session }).catch(() => this.end()); }
    abort() {
      this.aborted = true;
      if (active === this) active = null;
      void Speech.stopListening({ session: this.session }).catch(() => {});
    }
    end() {
      if (active !== this) return;
      active = null;
      if (!this.aborted) this.onend?.();
    }
  }
  function handleEvent(event) {
    const recognition = active;
    if (!recognition || event.session !== recognition.session) return;
    if (event.type === 'result') {
      recognition.segment = event.text || '';
      recognition.lastTranscript = [recognition.prefix, recognition.segment].filter(Boolean).join(' ').trim();
      recognition.onresult?.({ results: [{ 0: { transcript: recognition.lastTranscript }, isFinal: !!event.final }] });
    }
    if (event.type === 'error') {
      recognition.failed = true;
      recognition.onerror?.({ error: event.error });
      onError(event.error, recognition.lastTranscript || '');
    }
    if (event.type === 'end') {
      if (recognition.continuous && !recognition.stopped && !recognition.aborted && !recognition.failed) {
        recognition.prefix = recognition.lastTranscript || recognition.prefix;
        recognition.segment = '';
        recognition.startSegment();
      } else recognition.end();
    }
  }
  function abortActive() { active?.abort(); }
  return { NativeRecognition, handleEvent, abortActive };
}
module.exports = { createNativeRecognition };
