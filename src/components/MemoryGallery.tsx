import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Images from public folder (Vite serves public/ at /). Tries .jpeg first, then .jpg, .png.
const IMAGE_BASES = ['img-1', 'img-2', 'img-3'];
const IMAGE_EXTENSIONS = ['.jpeg', '.jpg', '.png'];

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
  possibleSrcs: string[];
  caption: string;
  index: number;
  gradient: string;
}

const MemoryFrame: React.FC<MemoryFrameProps> = ({ possibleSrcs, caption, index, gradient }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const showPlaceholder = !loaded || errored;
  const src = possibleSrcs[currentIdx];

  const handleError = useCallback(() => {
    if (currentIdx < possibleSrcs.length - 1) {
      setLoaded(false);
      setErrored(false);
      setCurrentIdx((i) => i + 1);
    } else {
      setErrored(true);
    }
  }, [currentIdx, possibleSrcs.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: FRAME_TILTS[index] }}
      transition={{
        type: 'spring',
        damping: 22,
        stiffness: 150,
        delay: 0.5 + index * 0.2,
      }}
      whileHover={{ scale: 1.03, rotate: 0, y: -6 }}
      whileTap={{ scale: 0.98 }}
      className="relative cursor-pointer touch-manipulation flex-shrink-0 w-[min(85vw,280px)] snap-center"
      onClick={() => setRevealed((r) => !r)}
    >
      {/* Polaroid-style frame: mobile-first sizing */}
      <div
        className="relative rounded-lg overflow-hidden bg-white/95 p-1.5 pb-6 sm:p-2 sm:pb-8 shadow-[0_6px_24px_rgba(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.1)] sm:shadow-[0_8px_32px_rgba(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.1)]"
        style={{
          boxShadow: revealed
            ? '0 12px 48px rgba(255, 77, 109, 0.25), 0 0 0 1px rgba(255,255,255,0.15)'
            : undefined,
        }}
      >
        <div className="w-full max-w-[min(100%,280px)] min-h-[140px] rounded overflow-hidden bg-white/10 relative">
          {/* Placeholder: only when loading or error */}
          {showPlaceholder && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center text-white/40 z-[0]"
              style={{ background: gradient }}
            >
              <span className="text-2xl sm:text-4xl mb-1 sm:mb-2">💕</span>
              <span className="text-[10px] sm:text-xs font-medium text-center">Our moment</span>
            </div>
          )}
          {/* Image: try each URL until one loads */}
          <img
            key={src}
            src={src}
            alt={`Memory ${index + 1}`}
            className={`block w-full h-auto max-w-full object-contain transition-opacity duration-500 z-[1] relative ${
              showPlaceholder ? 'opacity-0' : 'opacity-100'
            }`}
            onLoad={() => setLoaded(true)}
            onError={handleError}
            loading="lazy"
          />
        </div>
        {/* Caption area (polaroid bottom) */}
        <AnimatePresence>
          {revealed ? (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-2 sm:left-2 sm:right-2 text-center text-xs sm:text-sm text-romantic-red/90 font-medium"
            >
              {caption}
            </motion.p>
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute bottom-1.5 left-0 right-0 sm:bottom-2 text-center text-white/30 text-[10px] sm:text-xs"
            >
              Tap to reveal 💝
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

function getPossibleUrls(base: string): string[] {
  return IMAGE_EXTENSIONS.map((ext) => `/${base}${ext}`);
}

export const MemoryGallery: React.FC = () => {
  return (
    <div className="w-full overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory pb-2 -mx-1 px-1 [scrollbar-width:thin]">
      <div className="flex flex-nowrap gap-4 sm:gap-6 md:gap-8 items-start justify-start min-w-min">
        {IMAGE_BASES.map((base, i) => (
          <MemoryFrame
            key={base}
            possibleSrcs={getPossibleUrls(base)}
            caption={CAPTIONS[i]}
            index={i}
            gradient={FALLBACK_GRADIENTS[i]}
          />
        ))}
      </div>
    </div>
  );
};
