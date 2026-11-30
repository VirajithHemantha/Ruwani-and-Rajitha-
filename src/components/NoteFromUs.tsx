import React from 'react';
import { motion } from 'motion/react';
import { useParams } from 'react-router-dom';
import { CornerFlourish, Divider, Reveal } from './Ornaments';
import { WEDDING, COUPLE_NAMES } from '../weddingConfig';

// Deep wine highlight for the couple's names
const nameStyle =
  'inline-block px-5 pt-[0.3em] pb-[0.15em] -my-[0.15em] font-display bg-gradient-to-b from-[#A33A55] via-[#7E1F3A] to-[#5C1027] bg-clip-text text-transparent drop-shadow-[0_2px_6px_rgba(126,31,58,0.2)]';

// Twinkling sparkles around the names: [left %, top %, size px, delay s]
const SPARKLES: [number, number, number, number][] = [
  [12, 18, 14, 0], [86, 14, 10, 0.8], [6, 62, 9, 1.6], [92, 58, 15, 0.4],
  [22, 92, 10, 1.2], [78, 90, 12, 2], [50, 2, 9, 2.6],
];

const Sparkle: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 0C10.8 6 14 9.2 20 10C14 10.8 10.8 14 10 20C9.2 14 6 10.8 0 10C6 9.2 9.2 6 10 0Z" fill="url(#sparkle-gold)" />
  </svg>
);

export const NoteFromUs: React.FC = () => {
  const { guestName } = useParams();
  const guest = guestName?.trim();
  return (
    <section aria-label="Invitation" id="note" className="relative py-24 sm:py-32 px-5 overflow-hidden font-elegant italic text-[#5E4A22]">
      {/* Shared gradient for the sparkles */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="sparkle-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF4C9" />
            <stop offset="50%" stopColor="#D9B45A" />
            <stop offset="100%" stopColor="#A88532" />
          </linearGradient>
        </defs>
      </svg>

      <Reveal className="text-center mb-10 sm:mb-14">
        <p className="text-xl sm:text-2xl text-gold-deep halo">With joyful hearts</p>
        <h2 className="font-elegant italic font-medium text-4xl sm:text-5xl text-gold-deep mt-1 mb-4 halo">Our Invitation</h2>
        <Divider />
      </Reveal>

      <Reveal className="relative mx-auto max-w-xl">
        {/* Halo of light behind the card */}
        <div className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.95),rgba(255,248,230,0.6)_55%,transparent)] blur-xl pointer-events-none" aria-hidden="true" />

        {/* Gold-foil frame */}
        <div className="relative rounded-[1.4rem] p-[2px] bg-[linear-gradient(135deg,#F6E7B4,#B8923C_25%,#FFF3CF_50%,#A88532_75%,#F1DDA0)] shadow-[0_30px_70px_-25px_rgba(168,133,50,0.6)]">
          <div className="relative overflow-hidden rounded-[1.3rem] px-7 sm:px-14 pt-16 pb-20 text-center bg-[radial-gradient(ellipse_at_50%_45%,#FFFFFF_0%,#FFFEFA_40%,#FCF5E6_100%)]">
            {/* Inner hairline */}
            <span className="absolute inset-2.5 rounded-[1rem] border border-gold/45 pointer-events-none" aria-hidden="true" />
            <CornerFlourish className="top-4 left-4" />
            <CornerFlourish className="top-4 right-4 rotate-90" />
            <CornerFlourish className="bottom-4 right-4 rotate-180" />
            <CornerFlourish className="bottom-4 left-4 -rotate-90" />

            {/* A soft light glints across the card now and then */}
            <span className="card-glint" aria-hidden="true" />

            <div className="relative text-lg sm:text-xl leading-relaxed">
              <p className="font-semibold text-xl sm:text-2xl text-gold-deep">
                {WEDDING.groom.parents}
                <span className="block font-normal text-[#5E4A22] my-1">together with</span>
                {WEDDING.bride.parents}
              </p>

              <Divider className="my-7" />

              <p className="max-w-sm mx-auto">
                request the honour of the presence of{' '}
                {guest ? (
                  <span className="block my-2 font-semibold text-3xl sm:text-4xl leading-tight text-[#8B0000]">{guest}</span>
                ) : (
                  'you'
                )}{' '}
                to celebrate the wedding of their children
              </p>

              {/* Names on a burst of gold light */}
              <div className="relative my-8 py-4">
                <div
                  className="absolute left-1/2 top-1/2 w-[26rem] h-[26rem] -translate-x-1/2 -translate-y-1/2 opacity-60 animate-[spin_70s_linear_infinite] pointer-events-none"
                  style={{
                    background: 'repeating-conic-gradient(from 0deg, rgba(217,180,90,0.22) 0deg 3deg, transparent 3deg 12deg)',
                    mask: 'radial-gradient(closest-side, #000 20%, transparent 75%)',
                    WebkitMask: 'radial-gradient(closest-side, #000 20%, transparent 75%)',
                  }}
                  aria-hidden="true"
                />
                <div className="absolute inset-x-6 inset-y-8 rounded-full bg-white/80 blur-2xl pointer-events-none" aria-hidden="true" />

                {SPARKLES.map(([left, top, size, delay], i) => (
                  <motion.span
                    key={i}
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ left: `${left}%`, top: `${top}%` }}
                    animate={{ opacity: [0.15, 1, 0.15], scale: [0.6, 1.1, 0.6], rotate: [0, 45, 0] }}
                    transition={{ duration: 2.8, delay, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden="true"
                  >
                    <Sparkle size={size} />
                  </motion.span>
                ))}

                <p className="relative not-italic leading-[1.25]">
                  <span className={`${nameStyle} text-6xl sm:text-7xl`}>{WEDDING.groom.name}</span>
                  <span className="block italic text-3xl text-gold">&amp;</span>
                  <span className={`${nameStyle} text-6xl sm:text-7xl`}>{WEDDING.bride.name}</span>
                </p>
              </div>

              <p className="max-w-sm mx-auto">
                Join us as we celebrate love, laughter and the beginning of a beautiful journey together
              </p>
            </div>
          </div>
        </div>

        {/* Gold monogram seal over the bottom edge */}
        <motion.div
          className="btn-gold absolute left-1/2 -bottom-10 -ml-10 w-20 h-20 rounded-full flex items-center justify-center ring-4 ring-white/80"
          initial={{ scale: 1.8, opacity: 0, rotate: -30 }}
          whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 0.4 }}
          role="img"
          aria-label={COUPLE_NAMES}
        >
          <span className="absolute inset-1.5 rounded-full border border-[#2E2208]/40" aria-hidden="true" />
          <span className="font-semibold text-2xl" aria-hidden="true">
            {WEDDING.groom.name[0]}&amp;{WEDDING.bride.name[0]}
          </span>
        </motion.div>
      </Reveal>
    </section>
  );
};
