'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface VoiceVisualizerProps {
  isActive: boolean;
  volume: number;
}

export default function VoiceVisualizer({ isActive, volume }: VoiceVisualizerProps) {
  const bars = Array.from({ length: 5 }, (_, i) => i);

  return (
    <div className="flex items-center justify-center gap-2 h-32">
      {bars.map((i) => (
        <motion.div
          key={i}
          className="w-2 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full"
          animate={{
            height: isActive
              ? `${Math.max(20, Math.min(100, 20 + volume * 80 + Math.random() * 20))}%`
              : '20%',
          }}
          transition={{
            duration: 0.15,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}
