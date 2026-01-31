'use client';

import { motion } from 'framer-motion';
import { useVoiceStore } from '@/stores/voiceStore';
import { useVoiceController } from '@/hooks/useVoiceController';

export function VoiceButton() {
  const { status, isVoiceEnabled } = useVoiceStore();
  const { toggleListening, isSupported, recognitionSupported } = useVoiceController();

  if (!isSupported || !recognitionSupported || !isVoiceEnabled) {
    return null;
  }

  const isListening = status === 'listening';
  const isSpeaking = status === 'speaking';
  const isProcessing = status === 'processing';

  return (
    <motion.button
      onClick={toggleListening}
      className={`
        relative flex items-center justify-center
        w-14 h-14 rounded-full
        transition-colors duration-200
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500
        ${isListening
          ? 'bg-red-500 text-white'
          : isSpeaking
          ? 'bg-amber-500 text-white'
          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
        }
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isListening ? 'Stop listening' : isSpeaking ? 'Stop speaking' : 'Start voice input'}
    >
      {/* Microphone icon */}
      {!isListening && !isSpeaking && !isProcessing && (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
          />
        </svg>
      )}

      {/* Listening animation */}
      {isListening && (
        <div className="flex items-center gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1 bg-white rounded-full"
              animate={{
                height: ['12px', '24px', '12px'],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
      )}

      {/* Speaking animation */}
      {isSpeaking && (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
          />
        </svg>
      )}

      {/* Processing spinner */}
      {isProcessing && (
        <motion.div
          className="w-6 h-6 border-2 border-stone-300 border-t-stone-700 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Pulse ring when listening */}
      {isListening && (
        <motion.div
          className="absolute inset-0 rounded-full bg-red-500"
          initial={{ opacity: 0.5, scale: 1 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </motion.button>
  );
}
