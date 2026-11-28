import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Feather {
  id: number;
  x: number;        // start position, vw
  size: number;     // height in px
  tilt: number;     // base angle, deg
  rock: number;     // rocking amplitude, deg
  sway: number;     // side-to-side swing, px
  swayTime: number; // seconds per half swing
  duration: number; // seconds to fall the full screen
  delay: number;
  flip: boolean;
}

// public/feather.png is 188 x 357
const FeatherImage: React.FC<{ f: Feather }> = ({ f }) => (
  <img
    src="/feather.png"
    alt=""
    width={Math.round(f.size * (188 / 357))}
    height={Math.round(f.size)}
    draggable={false}
    style={{
      maxWidth: 'none',
      transform: f.flip ? 'scaleX(-1)' : undefined,
      filter: 'drop-shadow(0 3px 8px rgba(145,118,58,0.35))',
    }}
  />
);

export const FloatingPetals: React.FC = () => {
  const [feathers, setFeathers] = useState<Feather[]>([]);

  useEffect(() => {
    // Two small feathers at a time: one down each side, a few seconds apart.
    setFeathers(
      [10, 80].map((x, i) => ({
        id: i,
        x: x + Math.random() * 6,
        size: Math.random() * 8 + 50,
        tilt: Math.random() * 40 - 20,
        rock: Math.random() * 12 + 18,
        sway: Math.random() * 20 + 20,
        swayTime: Math.random() * 1.5 + 3.5,
        duration: 24,
        delay: i * 6,
        flip: i % 2 === 1,
      })),
    );
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40" aria-hidden="true">
      {feathers.map((f) => (
        // Outer: slow, steady fall
        <motion.div
          key={f.id}
          className="absolute top-0"
          style={{ left: `${f.x}vw` }}
          initial={{ y: '-15vh', opacity: 0 }}
          animate={{ y: '115vh', opacity: [0, 0.95, 0.95, 0] }}
          transition={{
            duration: f.duration,
            repeat: Infinity,
            delay: f.delay,
            ease: 'linear',
            opacity: { duration: f.duration, repeat: Infinity, delay: f.delay, times: [0, 0.1, 0.85, 1] },
          }}
        >
          {/* Inner: pendulum sway — glides sideways while gently rocking */}
          <motion.div
            style={{ transformOrigin: '50% 10%' }}
            animate={{
              x: [-f.sway, f.sway, -f.sway],
              rotate: [f.tilt - f.rock, f.tilt + f.rock, f.tilt - f.rock],
            }}
            transition={{ duration: f.swayTime * 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FeatherImage f={f} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};
