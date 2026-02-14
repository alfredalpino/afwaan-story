import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart } from './components/Heart';
import { Letter } from './components/Letter';
import { MemoryGallery } from './components/MemoryGallery';
import { RotatingSweetLine } from './components/RotatingSweetLine';

const QUESTIONS = [
  "Will you be my Valentine?",
  "Are you sure?",
  "Really sure??",
  "Think again...",
  "Don't do this to me...",
  "I'm gonna cry...",
  "You're breaking my heart...",
];

const EMOJIS = ['❤️', '🥺', '🤨', '🌹', '😭', '💔', '🥀'];

const SWEET_NUDGES = [
  "Say yes and I'll make today unforgettable ✨",
  "Your smile is all I need today 💕",
  "I've been waiting to ask you all year...",
  "One click and you make me the happiest 🌹",
  "You know you want to... 💖",
  "My heart is already yours — say it back?",
  "Okay, I'll wait. But I'm not giving up on you 💝",
];

const CONFETTI_COLORS = ['#ff4d6d', '#ff85a1', '#c9184a', '#ffb3c1', '#fff0f3'];

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isYes, setIsYes] = useState(false);
  const [moveNo, setMoveNo] = useState(false);
  const confettiIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleNoClick = () => {
    setStep((prev) => Math.min(prev + 1, QUESTIONS.length - 1));
    if (step >= 1) {
      setMoveNo(true);
      const isNarrow = typeof window !== 'undefined' && window.innerWidth < 640;
      const rangeX = isNarrow ? 70 : 180;
      const rangeY = isNarrow ? 50 : 120;
      const newX = Math.random() * rangeX * 2 - rangeX;
      const newY = Math.random() * rangeY * 2 - rangeY;
      setNoButtonPos({ x: newX, y: newY });
    }
  };

  const handleYesClick = useCallback(() => {
    setIsYes(true);

    const duration = 12 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 28, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    confettiIntervalRef.current = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0 && confettiIntervalRef.current) {
        clearInterval(confettiIntervalRef.current);
        confettiIntervalRef.current = null;
        return;
      }
      const particleCount = 45 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.35), y: Math.random() * 0.4 },
        colors: CONFETTI_COLORS,
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.65, 0.9), y: Math.random() * 0.4 },
        colors: CONFETTI_COLORS,
      });
    }, 200);
  }, []);

  useEffect(() => {
    return () => {
      if (confettiIntervalRef.current) {
        clearInterval(confettiIntervalRef.current);
      }
    };
  }, []);

  return (
    <div className="relative w-full min-h-[100dvh] bg-[#0a0a0b] overflow-hidden flex items-center justify-center font-sans">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
        camera={{ position: [0, 0, 8.6], fov: 42 }}
      >
        <fog attach="fog" args={['#0a0a0b', 6, 18]} />
        <PerspectiveCamera makeDefault position={[0, 0, 8.6]} fov={42} />
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[4, 8, 6]}
          intensity={1.2}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-far={20}
          shadow-camera-left={-5}
          shadow-camera-right={5}
          shadow-camera-top={5}
          shadow-camera-bottom={-5}
          shadow-bias={-0.0001}
        />
        <pointLight position={[-3, 4, 4]} intensity={0.6} color="#ffb3c1" />
        <pointLight position={[3, 2, 5]} intensity={0.5} color="#fff0f3" />
        <Environment preset="sunset" />

        <group position={[0, -1.2, 0]} scale={[1.55, 1.55, 1.55]}>
          <Letter isOpen={isOpen} onOpen={() => setIsOpen(true)} />
          {isOpen && (
            <group position={[0, 1.5, -0.1]}>
              <Heart />
            </group>
          )}
        </group>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2 + 0.2}
          minPolarAngle={Math.PI / 2 - 0.4}
          enableDamping
          dampingFactor={0.05}
        />
      </Canvas>

      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-start pt-6 sm:pt-8 md:pt-16">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center overflow-y-auto overflow-x-hidden flex-1 px-3 py-4 sm:px-4 sm:py-6 [&>*]:pointer-events-auto">
          <AnimatePresence mode="wait">
            {isOpen && !isYes && (
              <motion.div
                key="question"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col items-center gap-5 sm:gap-6 md:gap-8 mt-16 sm:mt-20 md:mt-32"
              >
                <motion.h1
                  key={step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-semibold text-white text-center drop-shadow-[0_2px_20px_rgba(0,0,0,0.4)] max-w-[min(90vw,28rem)] px-1"
                >
                  {QUESTIONS[step]} {EMOJIS[step]}
                </motion.h1>

                <div className="flex flex-wrap gap-3 sm:gap-4 items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleYesClick}
                    className="min-h-[44px] min-w-[44px] px-6 py-3.5 sm:px-10 sm:py-4 bg-romantic-red text-white rounded-full text-lg sm:text-xl md:text-2xl font-semibold shadow-[0_0_30px_rgba(255,77,109,0.4)] active:scale-[0.98] transition-transform cursor-pointer border-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-romantic-red focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b] touch-manipulation"
                  >
                    Yes! ❤️
                  </motion.button>

                  <motion.button
                    animate={moveNo ? { x: noButtonPos.x, y: noButtonPos.y } : {}}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    onClick={handleNoClick}
                    className="min-h-[44px] min-w-[44px] px-6 py-3.5 sm:px-8 bg-white/5 text-white/90 border border-white/15 rounded-full text-base sm:text-lg backdrop-blur-md cursor-pointer active:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b] touch-manipulation"
                  >
                    No
                  </motion.button>
                </div>

                <motion.p
                  key={`nudge-${step}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-white/50 text-xs sm:text-sm md:text-base text-center max-w-[85vw] sm:max-w-xs px-2"
                >
                  {SWEET_NUDGES[step]}
                </motion.p>
              </motion.div>
            )}

            {isYes && (
              <motion.div
                key="success"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="flex flex-col items-center gap-4 sm:gap-5 md:gap-8 w-full"
              >
                <motion.h1
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1, type: 'spring', damping: 20 }}
                  className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-romantic-red text-center drop-shadow-[0_0_40px_rgba(255,77,109,0.3)] leading-tight px-2"
                >
                  I love you too
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="w-full max-w-md px-2"
                >
                  <RotatingSweetLine />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-4xl sm:text-5xl"
                >
                  💖
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.85 }}
                  className="font-display text-xl sm:text-2xl md:text-3xl font-semibold text-white/90 mt-2 sm:mt-4"
                >
                  Our moments
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.95 }}
                  className="text-white/50 text-xs sm:text-sm -mt-1 sm:-mt-2 mb-1 sm:mb-2"
                >
                  Tap each photo for a little message
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                  className="w-full flex justify-center mt-1 sm:mt-2 mb-6 sm:mb-8"
                >
                  <MemoryGallery />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4 }}
                  className="text-white/40 text-xs sm:text-sm font-light pb-6 sm:pb-8"
                >
                  Made with love for you 💌
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {!isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-8 sm:bottom-10 md:bottom-12 left-0 right-0 text-center pointer-events-none px-4"
        >
          <p className="text-white/50 text-sm sm:text-base font-medium">
            <span className="inline-block animate-bounce">Open the letter</span>
            <span className="ml-1.5">💌</span>
          </p>
          <p className="text-white/30 text-xs mt-1">There’s something inside for you</p>
        </motion.div>
      )}
    </div>
  );
};

export default App;
