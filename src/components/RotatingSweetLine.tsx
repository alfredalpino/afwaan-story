import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LINES = [
  'Forever yours 💕',
  'You make every day brighter ✨',
  'My heart is yours 🌹',
  'Forever isn’t long enough with you',
  'You’re my favorite adventure',
  'Every moment with you is magic 💖',
  'I fall for you more every day',
  'You’re the best thing that’s ever been mine',
  'Together is my favorite place to be',
  'I love you to the moon and back 🌙',
];

const ROTATE_MS = 3500;

export const RotatingSweetLine: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % LINES.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-[2rem] flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className="text-white/85 text-lg md:text-xl max-w-md font-light"
        >
          {LINES[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};
