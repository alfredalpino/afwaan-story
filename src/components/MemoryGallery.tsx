import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IMAGE_SOURCES = ['/images/photo1.jpg', '/images/photo2.jpg', '/images/photo3.jpg'];

const CAPTIONS = [
  'The day I knew you were the one 💕',
  'Every second with you feels like magic ✨',
  'My favorite place is right next to you 🌹',
];

const FALLBACK_GRADIENTS = [
  'linear-gradient(135deg, #ff4d6d22 0%, #c9184a33 50%, #ff85a122 100%)',
  'linear-gradient(135deg, #ffb3c133 0%, #ff4d6d22 50%, #fff0f322 100%)',
  'linear-gradient(135deg, #c9184a22 0%, #ff85a133 50%, #ff4d6d22 100%)',
];

const FRAME_TILTS = [-4, 2, -2];

interface MemoryFrameProps {
  src: string;
  caption: string;
  index: number;
  gradient: string;
}

const MemoryFrame: React.FC<MemoryFrameProps> = ({ src, caption, index, gradient }) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const showPlaceholder = !loaded || errored;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: FRAME_TILTS[index] }}
      transition={{
        type: 'spring',
        damping: 22,
        stiffness: 150,
        delay: 0.5 + index * 0.2,
      }}
      whileHover={{ scale: 1.03, rotate: 0, y: -6 }}
      className="relative cursor-pointer"
      onClick={() => setRevealed((r) => !r)}
    >
      {/* Polaroid-style frame */}
      <div
        className="relative rounded-lg overflow-hidden bg-white/95 p-2 pb-8 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.1)]"
        style={{
          boxShadow: revealed
            ? '0 12px 48px rgba(255, 77, 109, 0.25), 0 0 0 1px rgba(255,255,255,0.15)'
            : undefined,
        }}
      >
        <div className="aspect-[4/5] w-full min-w-[140px] max-w-[200px] md:min-w-[180px] md:max-w-[260px] rounded overflow-hidden bg-white/10 relative">
          {showPlaceholder ? (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center text-white/40"
              style={{ background: gradient }}
            >
              <span className="text-4xl mb-2">💕</span>
              <span className="text-xs font-medium px-2 text-center">Our moment</span>
            </div>
          ) : null}
          <img
            src={src}
            alt={`Memory ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              showPlaceholder ? 'opacity-0' : 'opacity-100'
            }`}
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
          />
        </div>
        {/* Caption area (polaroid bottom) */}
        <AnimatePresence>
          {revealed ? (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute bottom-2 left-2 right-2 text-center text-sm text-romantic-red/90 font-medium"
            >
              {caption}
            </motion.p>
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute bottom-2 left-0 right-0 text-center text-white/30 text-xs"
            >
              Tap to reveal 💝
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export const MemoryGallery: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 md:gap-8 items-start">
      {IMAGE_SOURCES.map((src, i) => (
        <MemoryFrame
          key={src}
          src={src}
          caption={CAPTIONS[i]}
          index={i}
          gradient={FALLBACK_GRADIENTS[i]}
        />
      ))}
    </div>
  );
};
