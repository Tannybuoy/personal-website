'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useVoiceStore } from '@/stores/voiceStore';
import { useSpeechRecognition } from './useSpeechRecognition';
import { useSpeechSynthesis } from './useSpeechSynthesis';
import { detectIntent } from '@/lib/intentDetection';
import { voiceResponses, caseStudies } from '@/data/content';
import { Intent, Section } from '@/types';

// Helper function to scroll to a section
function scrollToSection(section: Section | string): void {
  const element = document.getElementById(section);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function useVoiceController() {
  const {
    status,
    transcript,
    isVoiceEnabled,
    isMuted,
    setIntent,
    setStatus,
    setCurrentSection,
    setSelectedCase,
    setFilteredCategory,
    setTranscript,
  } = useVoiceStore();

  const { isSupported: recognitionSupported, startListening, stopListening } = useSpeechRecognition();
  const { isSupported: synthesisSupported, speak, stop: stopSpeaking } = useSpeechSynthesis();

  const isProcessingRef = useRef(false);

  // Handle navigation commands
  const handleNavigation = useCallback(
    (navigation: { action: string; target?: string }) => {
      switch (navigation.action) {
        case 'stop':
          stopSpeaking();
          setStatus('idle');
          break;

        case 'back':
          // Simple back navigation - scroll to previous section
          window.history.back();
          break;

        case 'scroll':
          if (navigation.target) {
            scrollToSection(navigation.target as Section);
            setCurrentSection(navigation.target as Section);
          }
          break;
      }
      setStatus('idle');
    },
    [setCurrentSection, setStatus, stopSpeaking]
  );

  // Handle detected intent
  const handleIntent = useCallback(
    (intent: Intent, params?: { caseId?: string; category?: string; navigation?: { action: string; target?: string } }) => {
      // Scroll to appropriate section and update state
      switch (intent) {
        case 'overview':
          setCurrentSection('hero');
          scrollToSection('hero');
          if (!isMuted) speak(voiceResponses.overview);
          break;

        case 'case_studies':
          setCurrentSection('work');
          if (params?.category) {
            setFilteredCategory(params.category);
          } else {
            setFilteredCategory(null);
          }
          scrollToSection('work');
          if (!isMuted) speak(voiceResponses.case_studies);
          break;

        case 'case_detail':
          if (params?.caseId) {
            setSelectedCase(params.caseId);
            const caseStudy = caseStudies.find((c) => c.id === params.caseId);
            if (caseStudy && !isMuted) {
              speak(caseStudy.voiceSummary);
            }
          }
          setCurrentSection('work');
          scrollToSection('work');
          break;

        case 'skills':
          setCurrentSection('skills');
          scrollToSection('skills');
          if (!isMuted) speak(voiceResponses.skills);
          break;

        case 'values':
          setCurrentSection('values');
          scrollToSection('values');
          if (!isMuted) speak(voiceResponses.values);
          break;

        case 'navigation':
          if (params?.navigation) {
            handleNavigation(params.navigation);
          }
          break;

        case 'fallback':
        default:
          if (!isMuted) speak(voiceResponses.fallback);
          setStatus('idle');
          break;
      }

      // Reset status after handling (unless speaking)
      if (isMuted || intent === 'fallback') {
        setStatus('idle');
      }
    },
    [isMuted, setCurrentSection, setFilteredCategory, setSelectedCase, setStatus, speak, handleNavigation]
  );

  // Process transcript when it changes and status is 'processing'
  useEffect(() => {
    if (status !== 'processing' || !transcript || isProcessingRef.current) return;

    isProcessingRef.current = true;

    const result = detectIntent(transcript);
    setIntent(result.intent);

    // Handle the intent
    handleIntent(result.intent, result.params);

    isProcessingRef.current = false;
  }, [status, transcript, setIntent, handleIntent]);

  // Manual text input processing
  const processTextInput = useCallback(
    (text: string) => {
      if (!text.trim()) return;

      setTranscript(text);
      setStatus('processing');

      // The useEffect will handle the rest
    },
    [setTranscript, setStatus]
  );

  // Toggle listening
  const toggleListening = useCallback(() => {
    if (status === 'listening') {
      stopListening();
    } else if (status === 'speaking') {
      stopSpeaking();
    } else {
      startListening();
    }
  }, [status, startListening, stopListening, stopSpeaking]);

  // Keyboard shortcut for voice activation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Space + Ctrl to activate voice
      if (e.code === 'Space' && e.ctrlKey && isVoiceEnabled) {
        e.preventDefault();
        toggleListening();
      }

      // Escape to stop
      if (e.code === 'Escape') {
        stopSpeaking();
        stopListening();
        setStatus('idle');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVoiceEnabled, toggleListening, stopSpeaking, stopListening, setStatus]);

  return {
    isSupported: recognitionSupported || synthesisSupported,
    recognitionSupported,
    synthesisSupported,
    toggleListening,
    processTextInput,
    stopSpeaking,
    speak,
  };
}
