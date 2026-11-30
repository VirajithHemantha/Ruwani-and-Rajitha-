import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { CornerFlourish, Lotus, Reveal, SectionHeading } from './Ornaments';
import { WEDDING, formatPhone, telHref, whatsappHref } from '../weddingConfig';

// RSVP by WhatsApp or a phone call (no form).
export const RSVPForm: React.FC = () => {
  return (
    <section id="rsvp" aria-label="RSVP" className="relative py-24 sm:py-32 px-5 overflow-hidden text-ink">
      <SectionHeading eyebrow="Kindly respond" title="RSVP" />

      <Reveal className="mx-auto max-w-lg">
        <div className="paper relative overflow-hidden rounded-3xl px-5 sm:px-10 pt-12 pb-10 text-center">
          <CornerFlourish className="top-3 left-3" />
          <CornerFlourish className="top-3 right-3 rotate-90" />

          <Lotus className="w-12 h-8 mx-auto text-gold" />
          <p className="mt-3 font-elegant italic text-xl sm:text-2xl text-gold-deep max-w-xs mx-auto leading-snug">
            Kindly let us know if you can join us
          </p>
          <p className="mt-1 font-elegant italic text-lg">by WhatsApp or a call</p>

          <div className="mt-8 grid grid-cols-2 divide-x divide-dashed divide-gold/50">
            {[WEDDING.groom, WEDDING.bride].map((person) => (
              <div key={person.name} className="px-2 sm:px-5 flex flex-col items-center">
                <p className="font-display text-4xl sm:text-5xl text-gold-deep leading-none">{person.name}</p>
                <p className="mt-2 mb-5 font-elegant font-semibold text-lg lining-nums">{formatPhone(person.rsvpPhone)}</p>

                <div className="w-full max-w-[11rem] flex flex-col gap-2.5">
                  <a
                    href={whatsappHref(person.rsvpPhone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${person.name}`}
                    className="btn-gold inline-flex items-center justify-center gap-2 rounded-full py-3 text-[11px] font-semibold uppercase tracking-[0.18em]"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={2} />
                    WhatsApp
                  </a>
                  <a
                    href={telHref(person.rsvpPhone)}
                    aria-label={`Call ${person.name}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full py-3 border border-gold/60 bg-ivory/70 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep hover:bg-gold/10 transition"
                  >
                    <Phone className="w-4 h-4" strokeWidth={2} />
                    Call
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};
