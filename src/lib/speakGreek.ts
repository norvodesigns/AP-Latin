/**
 * Hearing Greek: the browser's own text-to-speech, with a Greek voice.
 *
 * Phones and computers ship a Modern Greek voice, not an ancient one, so the
 * sounds are modern (η as "ee", β as "v"). They are still the best guide we
 * can give without recordings, and they read every word in the course.
 * Modern voices read monotonic Greek, so the text is simplified first:
 * breathings and iota subscripts go, and every accent becomes an acute.
 */

/** Polytonic Greek as a Modern Greek voice expects it. */
export function monotonic(s: string): string {
  return s
    .normalize('NFD')
    // Grave and circumflex become the acute; the acute stays.
    .replace(/[\u0300\u0342]/g, '\u0301')
    // Breathings, iota subscript, macron, breve, and the coronis go.
    .replace(/[\u0313\u0314\u0345\u0304\u0306\u0343]/g, '')
    .normalize('NFC');
}

/** Whether this browser can speak at all. */
export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

function greekVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => v.lang?.toLowerCase().startsWith('el'));
}

/**
 * Speaks Greek aloud. `rate` below 1 is slower, for single words. Calls
 * `onEnd` when it finishes or is stopped. Returns false if nothing can speak.
 */
export function speakGreek(text: string, opts: { rate?: number; onEnd?: () => void } = {}): boolean {
  if (!canSpeak()) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(monotonic(text));
  u.lang = 'el-GR';
  const voice = greekVoice();
  if (voice) u.voice = voice;
  u.rate = opts.rate ?? 0.9;
  if (opts.onEnd) {
    u.onend = opts.onEnd;
    u.onerror = opts.onEnd;
  }
  synth.speak(u);
  return true;
}

export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel();
}
