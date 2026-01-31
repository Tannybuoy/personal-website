'use client';

import { motion } from 'framer-motion';
import { VoiceButton } from './VoiceButton';
import { TextInput } from './TextInput';
import { TranscriptDisplay } from './TranscriptDisplay';
import { SuggestedPrompts } from './SuggestedPrompts';
import { VoiceStatus } from './VoiceStatus';
import { useVoiceStore } from '@/stores/voiceStore';
import { useVoiceController } from '@/hooks/useVoiceController';

export function VoiceControlPanel() {
  const { isVoiceEnabled, isMuted, setVoiceEnabled, setMuted, error } = useVoiceStore();
  const { recognitionSupported, synthesisSupported } = useVoiceController();

  return (
    <motion.div
      className="w-full max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* Main prompt area */}
      <div className="text-center mb-6">
        <p className="text-stone-600 mb-2">
          You can type or say something like
        </p>
        <p className="text-xl text-stone-800 font-medium">
          &ldquo;Show me your product work&rdquo;
        </p>
      </div>

      {/* Input area */}
      <div className="flex items-center gap-4 justify-center mb-4">
        <div className="flex-1 max-w-md">
          <TextInput />
        </div>
        {recognitionSupported && (
          <VoiceButton />
        )}
      </div>

      {/* Voice status */}
      <div className="flex justify-center mb-4">
        <VoiceStatus />
      </div>

      {/* Transcript display */}
      <TranscriptDisplay />

      {/* Error message */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm text-center"
        >
          {error}
        </motion.div>
      )}

      {/* Suggested prompts */}
      <div className="mt-6">
        <p className="text-xs text-stone-500 text-center mb-3 uppercase tracking-wider">
          Try asking
        </p>
        <SuggestedPrompts />
      </div>

      {/* Voice settings */}
      <div className="mt-8 flex items-center justify-center gap-6 text-sm text-stone-500">
        {recognitionSupported && (
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isVoiceEnabled}
              onChange={(e) => setVoiceEnabled(e.target.checked)}
              className="rounded border-stone-300 text-amber-500 focus:ring-amber-500"
            />
            Voice input
          </label>
        )}
        {synthesisSupported && (
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={!isMuted}
              onChange={(e) => setMuted(!e.target.checked)}
              className="rounded border-stone-300 text-amber-500 focus:ring-amber-500"
            />
            Voice responses
          </label>
        )}
      </div>

      {/* Keyboard shortcut hint */}
      {recognitionSupported && isVoiceEnabled && (
        <p className="mt-4 text-xs text-stone-400 text-center">
          Tip: Press <kbd className="px-1.5 py-0.5 bg-stone-100 rounded text-stone-600">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 bg-stone-100 rounded text-stone-600">Space</kbd> to activate voice
        </p>
      )}
    </motion.div>
  );
}
