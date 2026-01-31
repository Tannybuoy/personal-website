'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useVoiceController } from '@/hooks/useVoiceController';

export function TextInput() {
  const [input, setInput] = useState('');
  const { processTextInput } = useVoiceController();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      processTextInput(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <motion.input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a question..."
        className="
          flex-1 px-4 py-3 rounded-xl
          bg-white/80 backdrop-blur-sm
          border border-stone-200
          text-stone-800 placeholder-stone-400
          focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent
          transition-all duration-200
        "
        whileFocus={{ scale: 1.01 }}
      />
      <motion.button
        type="submit"
        className="
          px-6 py-3 rounded-xl
          bg-amber-500 text-white font-medium
          hover:bg-amber-600
          focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2
          transition-colors duration-200
          disabled:opacity-50 disabled:cursor-not-allowed
        "
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        disabled={!input.trim()}
      >
        Ask
      </motion.button>
    </form>
  );
}
