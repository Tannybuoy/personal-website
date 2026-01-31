'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVoiceStore } from '@/stores/voiceStore';
import { useVoiceController } from '@/hooks/useVoiceController';

export function TranscriptDisplay() {
  const { transcript, editableTranscript, status, setEditableTranscript } = useVoiceStore();
  const { processTextInput } = useVoiceController();
  const [isEditing, setIsEditing] = useState(false);

  const showTranscript = transcript && status !== 'idle';

  // Auto-hide after processing completes
  useEffect(() => {
    if (status === 'idle' && transcript) {
      const timer = setTimeout(() => {
        // Clear transcript after a delay
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [status, transcript]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editableTranscript.trim()) {
      processTextInput(editableTranscript);
      setIsEditing(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  return (
    <AnimatePresence>
      {showTranscript && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mt-4 p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-stone-200"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-stone-500 uppercase tracking-wider">
              {status === 'listening' ? 'Listening...' : status === 'processing' ? 'Understanding...' : 'Heard'}
            </span>
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={editableTranscript}
                onChange={(e) => setEditableTranscript(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                autoFocus
              />
              <button
                type="submit"
                className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
              >
                Submit
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-stone-200 text-stone-700 rounded-lg hover:bg-stone-300 transition-colors"
              >
                Cancel
              </button>
            </form>
          ) : (
            <div className="flex items-center justify-between">
              <p className="text-lg text-stone-800">&ldquo;{transcript}&rdquo;</p>
              <button
                onClick={handleEdit}
                className="ml-4 text-sm text-amber-600 hover:text-amber-700 underline"
              >
                Edit
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
