'use client';

import { motion } from 'framer-motion';
import { useVoiceController } from '@/hooks/useVoiceController';
import { suggestedPrompts } from '@/data/content';

export function SuggestedPrompts() {
  const { processTextInput } = useVoiceController();

  const handlePromptClick = (promptText: string) => {
    processTextInput(promptText);
  };

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {suggestedPrompts.slice(0, 4).map((prompt, index) => (
        <motion.button
          key={prompt.text}
          onClick={() => handlePromptClick(prompt.text)}
          className="
            px-4 py-2 rounded-full
            bg-white/60 backdrop-blur-sm
            border border-stone-200
            text-sm text-stone-600
            hover:bg-white hover:border-amber-300 hover:text-amber-700
            transition-all duration-200
          "
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {prompt.text}
        </motion.button>
      ))}
    </div>
  );
}
