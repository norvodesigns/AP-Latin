'use client';

import { useEffect, useState } from 'react';
import { canSpeak, speakGreek, stopSpeaking } from '@/lib/speakGreek';

/**
 * A small "hear it" button for a Greek word or line. Hidden where the
 * browser has no speech at all.
 */
export default function SpeakButton({
  text,
  label = 'Hear it',
  rate,
  size = 'sm',
}: {
  text: string;
  label?: string;
  rate?: number;
  size?: 'sm' | 'md';
}) {
  const [ok, setOk] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setOk(canSpeak());
    return () => stopSpeaking();
  }, []);
  if (!ok) return null;
  const px = size === 'md' ? 20 : 16;
  return (
    <button
      type="button"
      className="squish inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1"
      style={{ borderColor: 'var(--rule-strong)', color: playing ? 'var(--accent)' : 'var(--fg-muted)', fontFamily: 'var(--font-sans)', fontSize: '0.75rem' }}
      aria-label={playing ? 'Stop' : label}
      onClick={() => {
        if (playing) {
          stopSpeaking();
          setPlaying(false);
          return;
        }
        if (speakGreek(text, { rate, onEnd: () => setPlaying(false) })) setPlaying(true);
      }}
    >
      <svg width={px} height={px} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H2v6h4l5 4V5z" />
        {playing ? <path d="M16 9v6M20 9v6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
      </svg>
      <span>{playing ? 'Stop' : label}</span>
    </button>
  );
}
