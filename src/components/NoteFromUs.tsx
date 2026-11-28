import React from 'react';
import { motion } from 'motion/react';
import { useParams } from 'react-router-dom';
import { CornerFlourish, Divider, Mandala, Reveal, SectionHeading } from './Ornaments';
import { WEDDING, COUPLE_NAMES } from '../weddingConfig';

export const NoteFromUs: React.FC = () => {
  const { guestName } = useParams();
  const guest = guestName?.trim();
  return (
    <section aria-label="A note from us" id="note" className="relative py-24 sm:py-32 px-5 overflow-hidden">
      <SectionHeading eyebrow="With joyful hearts" title="A Note From Us" />

      <Reveal className="relative mx-auto max-w-xl">
        <div className="paper relative overflow-hidden rounded-2xl px-7 sm:px-14 pt-16 pb-20 text-center text-ink">
          <Mandala className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] opacity-[0.14]" />
          <CornerFlourish className="top-3 left-3" />
          <CornerFlourish className="top-3 right-3 rotate-90" />
          <CornerFlourish className="bottom-3 right-3 rotate-180" />
          <CornerFlourish className="bottom-3 left-3 -rotate-90" />

          <div className="relative">
            <p className="font-elegant font-semibold text-xl sm:text-2xl leading-relaxed">
              {WEDDING.groom.parents}
              <span className="block font-display font-normal text-2xl text-gold my-1">together with</span>
              {WEDDING.bride.parents}
            </p>

            <Divider className="my-7" />

            <p className="uppercase tracking-[0.18em] text-[11px] sm:text-xs leading-loose max-w-xs sm:max-w-sm mx-auto">
              Request the honour of the presence of{' '}
              {guest ? (
                <span className="block my-2 font-display normal-case tracking-normal text-3xl sm:text-4xl leading-tight text-[#8B0000]">
                  {guest}
                </span>
              ) : (
                'you'
              )}{' '}
              to celebrate the wedding of their children
            </p>

            {/* Couple names, stacked */}
            <p className="my-8 font-display text-gold-deep leading-[1.1]">
              <span className="block text-6xl sm:text-7xl">{WEDDING.groom.name}</span>
              <span className="block text-3xl text-gold my-1">&amp;</span>
              <span className="block text-6xl sm:text-7xl">{WEDDING.bride.name}</span>
            </p>

            <p className="font-elegant italic text-lg sm:text-xl leading-relaxed max-w-sm mx-auto">
              Join us as we celebrate love, laughter and the beginning of a beautiful journey together
            </p>
          </div>
        </div>

        {/* Gold monogram seal over the bottom edge */}
        <motion.div
          className="btn-gold absolute left-1/2 -bottom-10 -ml-10 w-20 h-20 rounded-full flex items-center justify-center"
          initial={{ scale: 1.8, opacity: 0, rotate: -30 }}
          whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 0.4 }}
          role="img"
          aria-label={COUPLE_NAMES}
        >
          <span className="absolute inset-1.5 rounded-full border border-[#2E2208]/40" aria-hidden="true" />
          <span className="font-display text-2xl" aria-hidden="true">
            {WEDDING.groom.name[0]}&amp;{WEDDING.bride.name[0]}
          </span>
        </motion.div>
      </Reveal>
    </section>
  );
};
