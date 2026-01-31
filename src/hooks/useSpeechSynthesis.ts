'use client';

import { useCallback, useEffect, useRef, useState, useMemo } from 'react';
import { useVoiceStore } from '@/stores/voiceStore';

// Check support outside of component
function checkSpeechSynthesisSupport(): boolean {
  if (typeof window === 'undefined') return false;
  return !!window.speechSynthesis;
}

export function useSpeechSynthesis() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const { setStatus, isMuted, status } = useVoiceStore();

  // Compute support synchronously
  const isSupported = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return checkSpeechSynthesisSupport();
  }, []);

  // Initialize and get available voices
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    loadVoices();

    // Voices might load asynchronously
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  // Get a natural-sounding voice
  const getPreferredVoice = useCallback((): SpeechSynthesisVoice | null => {
    if (voices.length === 0) return null;

    // Prefer natural/premium voices
    const preferredVoices = [
      'Samantha', // macOS
      'Google US English', // Chrome
      'Microsoft Zira', // Windows
      'Alex', // macOS
    ];

    for (const name of preferredVoices) {
      const voice = voices.find((v) =>
        v.name.includes(name) && v.lang.startsWith('en')
      );
      if (voice) return voice;
    }

    // Fallback to any English voice
    const englishVoice = voices.find((v) => v.lang.startsWith('en'));
    return englishVoice || voices[0];
  }, [voices]);

  const speak = useCallback(
    (text: string) => {
      if (!isSupported || isMuted || !text) return;

      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utteranceRef.current = utterance;

      const voice = getPreferredVoice();
      if (voice) {
        utterance.voice = voice;
      }

      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      utterance.onstart = () => {
        setStatus('speaking');
      };

      utterance.onend = () => {
        if (status === 'speaking') {
          setStatus('idle');
        }
      };

      utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event);
        setStatus('idle');
      };

      window.speechSynthesis.speak(utterance);
    },
    [isSupported, isMuted, getPreferredVoice, setStatus, status]
  );

  const stop = useCallback(() => {
    if (isSupported) {
      window.speechSynthesis.cancel();
      setStatus('idle');
    }
  }, [isSupported, setStatus]);

  const pause = useCallback(() => {
    if (isSupported) {
      window.speechSynthesis.pause();
    }
  }, [isSupported]);

  const resume = useCallback(() => {
    if (isSupported) {
      window.speechSynthesis.resume();
    }
  }, [isSupported]);

  return {
    isSupported,
    speak,
    stop,
    pause,
    resume,
    voices,
  };
}
