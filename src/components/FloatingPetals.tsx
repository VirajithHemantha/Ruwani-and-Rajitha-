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
  tone: [string, string]; // gradient: tip -> base
  flip: boolean;
  depth: 'front' | 'back';
}

// Pearl, ivory and champagne-gold gradients
const TONES: [string, string][] = [
  ['#FFFFFF', '#F4ECDD'],
  ['#FFFDF8', '#EADBB8'],
  ['#FBF6EC', '#DCC28A'],
  ['#FFFFFF', '#E9E1D3'],
];

// Fine barbs along each side give the soft, wispy edge of a real feather.
const barbs = Array.from({ length: 22 }, (_, i) => {
  const t = i / 21;                       // 0 = tip, 1 = base
  const y = 6 + t * 70;                   // along the shaft
  const shaftX = 20 + Math.sin(t * Math.PI) * 1.2;
  const width = Math.sin(Math.PI * (0.08 + t * 0.84)) * 13 + 2; // widest in the middle
  const droop = 6 + t * 4;
  return { y, shaftX, width, droop };
});

const FeatherSvg: React.FC<{ f: Feather }> = ({ f }) => {
  const gid = `feather-grad-${f.id}`;
  const [tip, base] = f.tone;
  return (
    <svg
      width={f.size * 0.5}
      height={f.size}
      viewBox="0 0 40 96"
      fill="none"
      style={{
        transform: f.flip ? 'scaleX(-1)' : undefined,
        filter:
          f.depth === 'back'
            ? 'blur(1.2px) drop-shadow(0 2px 6px rgba(145,118,58,0.18))'
            : 'drop-shadow(0 4px 10px rgba(145,118,58,0.28)) drop-shadow(0 0 6px rgba(255,255,255,0.8))',
      }}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tip} />
          <stop offset="70%" stopColor={tip} stopOpacity="0.95" />
          <stop offset="100%" stopColor={base} />
        </linearGradient>
      </defs>

      {/* Main vane — elongated, slightly asymmetric */}
      <path
        d="M20 3 C 11 14, 6 28, 6.5 44 C 7 58, 12 69, 19.5 78 C 27 69, 32.5 58, 33.5 44 C 34.5 28, 29 14, 20 3 Z"
        fill={`url(#${gid})`}
        fillOpacity="0.95"
      />

      {/* Wispy barbs feathering out past the edge */}
      <g stroke={tip} strokeWidth="0.7" strokeLinecap="round" strokeOpacity="0.85">
        {barbs.map((b, i) => (
          <React.Fragment key={i}>
            <path d={`M${b.shaftX} ${b.y} Q ${b.shaftX - b.width * 0.6} ${b.y + b.droop * 0.4}, ${b.shaftX - b.width - 1.5} ${b.y + b.droop}`} />
            <path d={`M${b.shaftX} ${b.y} Q ${b.shaftX + b.width * 0.6} ${b.y + b.droop * 0.4}, ${b.shaftX + b.width + 1.5} ${b.y + b.droop}`} />
          </React.Fragment>
        ))}
      </g>

      {/* Delicate gold vein lines */}
      <g stroke="#B8942A" strokeOpacity="0.16" strokeWidth="0.45" strokeLinecap="round">
        {barbs.filter((_, i) => i % 2 === 0).map((b, i) => (
          <React.Fragment key={i}>
            <path d={`M${b.shaftX} ${b.y} Q ${b.shaftX - b.width * 0.5} ${b.y + b.droop * 0.35}, ${b.shaftX - b.width * 0.9} ${b.y + b.droop * 0.9}`} />
            <path d={`M${b.shaftX} ${b.y} Q ${b.shaftX + b.width * 0.5} ${b.y + b.droop * 0.35}, ${b.shaftX + b.width * 0.9} ${b.y + b.droop * 0.9}`} />
          </React.Fragment>
        ))}
      </g>

      {/* Natural splits in the vane */}
      <path d="M7.5 38 Q 11 40, 14 42" stroke="white" strokeOpacity="0.95" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M32.5 52 Q 29 53.5, 25.5 55" stroke="white" strokeOpacity="0.95" strokeWidth="1.4" strokeLinecap="round" />

      {/* Downy fluff at the base */}
      <g stroke={tip} strokeOpacity="0.75" strokeWidth="0.6" strokeLinecap="round">
        <path d="M19.5 76 Q 13 79, 10 85" />
        <path d="M19.5 77 Q 15 81, 13.5 88" />
        <path d="M19.5 76 Q 26 79, 29 85" />
        <path d="M19.5 77 Q 24 81, 25.5 88" />
      </g>

      {/* Curved shaft fading into a gold quill */}
      <path
        d="M20 5 C 21 28, 21.2 52, 19.5 78 L 18.8 93"
        stroke="#A68846"
        strokeOpacity="0.7"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const FloatingPetals: React.FC = () => {
  const [feathers, setFeathers] = useState<Feather[]>([]);

  useEffect(() => {
    setFeathers(
      Array.from({ length: 8 }).map((_, i) => {
        const back = i % 3 === 2; // ~1 in 3 drift softly in the background
        return {
          id: i,
          // spread evenly across the screen with a little randomness
          x: (i / 8) * 92 + Math.random() * 8,
          size: back ? Math.random() * 15 + 50 : Math.random() * 30 + 75,
          tilt: Math.random() * 40 - 20,
          rock: Math.random() * 12 + 18,
          sway: Math.random() * 40 + 40,
          swayTime: Math.random() * 1.5 + 3.5,
          duration: back ? Math.random() * 8 + 30 : Math.random() * 10 + 22,
          delay: Math.random() * 20,
          tone: TONES[Math.floor(Math.random() * TONES.length)],
          flip: Math.random() > 0.5,
          depth: back ? 'back' : 'front',
        };
      }),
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
          animate={{ y: '115vh', opacity: [0, f.depth === 'back' ? 0.55 : 0.95, f.depth === 'back' ? 0.55 : 0.95, 0] }}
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
            <FeatherSvg f={f} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};
