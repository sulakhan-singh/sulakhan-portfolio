'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

const welcome = 'Hello, I’m Sulakhan Singh, a QA Automation Engineer specializing in Playwright, Selenium, and API testing. I build reliable test frameworks and explore AI-assisted quality engineering. Welcome to my portfolio. Scroll to view my projects below';

type VoiceStatus = 'ready' | 'playing' | 'blocked' | 'failed' | 'unavailable' | 'voice-missing';
const voiceKey = (voice: SpeechSynthesisVoice) => voice.voiceURI || voice.name;
const englishVoices = (voices: SpeechSynthesisVoice[]) => voices.filter(v => /^en(?:[-_]|$)/i.test(v.lang));

function chooseMaleVoice(voices: SpeechSynthesisVoice[]) {
  // The browser does not expose age or gender. Prefer recognizable male voice names.
  const maleName = /\b(male|guy|david|mark|daniel|alex|aaron|arthur|james|brian|ryan|william|thomas|george|matthew|justin|eric|christopher|andrew|rishi|prabhat|kunal|evan|tom|fred)\b/i;
  const score = (v: SpeechSynthesisVoice) =>
    (/(natural|neural|premium|enhanced)/i.test(v.name) ? 16 : 0)
    + (/microsoft|google/i.test(v.name) ? 4 : 0)
    + (/^en[-_]in$/i.test(v.lang) ? 5 : /^en[-_]us$/i.test(v.lang) ? 4 : 0)
    + (v.default ? 1 : 0);
  return englishVoices(voices).filter(v => maleName.test(v.name)).sort((a, b) => score(b) - score(a))[0];
}

export function useWelcomeNarration() {
  const [status, setStatus] = useState<VoiceStatus>('ready');
  const [greeting, setGreeting] = useState(0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState('');
  const selection = useRef('');
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const needsInteraction = useRef(true);
  const speechCue = useRef(0);

  const clearTimers = useCallback(() => {
    if (timer.current !== null) clearTimeout(timer.current);
    if (autoTimer.current !== null) clearTimeout(autoTimer.current);
    timer.current = null;
    autoTimer.current = null;
  }, []);

  const stop = useCallback(() => {
    clearTimers();
    needsInteraction.current = false;
    if (utterance.current && 'speechSynthesis' in window) {
      utterance.current = null;
      window.speechSynthesis.cancel();
    }
    setStatus('ready');
  }, [clearTimers]);

  const start = useCallback((fromInteraction: boolean) => {
    clearTimers();
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      needsInteraction.current = false;
      setStatus('unavailable');
      return;
    }
    if (utterance.current) {
      utterance.current = null;
      window.speechSynthesis.cancel();
    }
    const available = englishVoices(window.speechSynthesis.getVoices());
    setVoices(available);
    const voice = selection.current
      ? available.find(v => voiceKey(v) === selection.current)
      : chooseMaleVoice(available);
    if (!voice) {
      needsInteraction.current = !fromInteraction && available.length === 0;
      setStatus('voice-missing');
      return;
    }
    needsInteraction.current = false;
    // One utterance lets the voice engine deliver a continuous introduction.
    const speech = new SpeechSynthesisUtterance(welcome);
    speech.voice = voice;
    speech.lang = voice.lang;
    speech.rate = 1.02;
    speech.pitch = 0.98;
    const fail = (blocked: boolean) => {
      if (utterance.current !== speech) return;
      clearTimers();
      utterance.current = null;
      needsInteraction.current = blocked && !fromInteraction;
      window.speechSynthesis.cancel();
      setStatus(blocked ? 'blocked' : 'failed');
    };
    speech.onstart = () => {
      if (utterance.current !== speech) return;
      clearTimers();
      needsInteraction.current = false;
      speechCue.current = performance.now();
      setStatus('playing');
      setGreeting(n => n + 1);
    };
    speech.onboundary = () => {
      if (utterance.current === speech) speechCue.current = performance.now();
    };
    speech.onend = () => {
      if (utterance.current !== speech) return;
      clearTimers();
      utterance.current = null;
      setStatus('ready');
    };
    speech.onerror = event => fail(event.error === 'not-allowed');
    utterance.current = speech;
    timer.current = setTimeout(() => fail(false), 8000);
    try { window.speechSynthesis.speak(speech); } catch { fail(false); }
  }, [clearTimers]);

  const play = useCallback(() => start(true), [start]);
  const setVoice = useCallback((key: string) => {
    stop();
    selection.current = key;
    setSelectedVoice(key);
  }, [stop]);

  useEffect(() => {
    const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
    const refresh = () => {
      if (!synth) return;
      const available = englishVoices(synth.getVoices());
      setVoices(available);
      if (needsInteraction.current && (selection.current || chooseMaleVoice(available))) {
        start(false);
      }
    };
    if (synth) {
      synth.getVoices();
      synth.addEventListener?.('voiceschanged', refresh);
    }
    autoTimer.current = setTimeout(() => start(false), 300);
    const onInteraction = (event: Event) => {
      if (!needsInteraction.current) return;
      if (event.target instanceof Element && event.target.closest('[data-voice-control]')) return;
      if (event instanceof KeyboardEvent && (event.repeat || event.key === 'Escape' || event.altKey || event.ctrlKey || event.metaKey)) return;
      start(true);
    };
    window.addEventListener('click', onInteraction, true);
    window.addEventListener('keydown', onInteraction, true);
    return () => {
      clearTimers();
      synth?.removeEventListener?.('voiceschanged', refresh);
      window.removeEventListener('click', onInteraction, true);
      window.removeEventListener('keydown', onInteraction, true);
      if (utterance.current && synth) {
        utterance.current = null;
        synth.cancel();
      }
    };
  }, [start, clearTimers]);

  return { status, greeting, speechCue, voices, selectedVoice, setVoice, voiceKey, play, stop };
}
