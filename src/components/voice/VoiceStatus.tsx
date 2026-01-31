'use client';

import { motion } from 'framer-motion';
import { useVoiceStore } from '@/stores/voiceStore';

const statusConfig = {
  idle: {
    text: 'Ready',
    color: 'bg-stone-400',
    textColor: 'text-stone-500',
  },
  listening: {
    text: 'Listening',
    color: 'bg-red-500',
    textColor: 'text-red-600',
  },
  processing: {
    text: 'Processing',
    color: 'bg-amber-500',
    textColor: 'text-amber-600',
  },
  speaking: {
    text: 'Speaking',
    color: 'bg-green-500',
    textColor: 'text-green-600',
  },
};

export function VoiceStatus() {
  const { status, isVoiceEnabled } = useVoiceStore();

  if (!isVoiceEnabled) return null;

  const config = statusConfig[status];

  return (
    <div className="flex items-center gap-2">
      <motion.div
        className={`w-2 h-2 rounded-full ${config.color}`}
        animate={status !== 'idle' ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.5, repeat: status !== 'idle' ? Infinity : 0 }}
      />
      <span className={`text-xs font-medium ${config.textColor}`}>
        {config.text}
      </span>
    </div>
  );
}
