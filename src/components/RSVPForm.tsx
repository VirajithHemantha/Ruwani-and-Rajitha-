import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { Lotus, Reveal, SectionHeading } from './Ornaments';
import { submitToGoogleSheet } from '../googleSheets';
import { WEDDING, formatPhone, telHref } from '../weddingConfig';

export const RSVPForm: React.FC = () => {
  const { guestName } = useParams();
  const [name, setName] = useState(guestName?.trim() ?? '');
  const [guests, setGuests] = useState('1');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRSVP = async (status: 'Accepts' | 'Declines') => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    try {
      await submitToGoogleSheet('rsvp', {
        name: name.trim(),
        status,
        guests: status === 'Accepts' ? Number(guests) : 0,
        invitedAs: guestName?.trim() ?? '',
        submittedAt: new Date().toISOString(),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('Failed to submit RSVP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Half-circle notches where the two ticket halves meet
  const notch = (edge: 'top' | 'bottom'): React.CSSProperties => {
    const y = edge === 'top' ? '0' : '100%';
    const mask = `radial-gradient(circle 16px at 0 ${y}, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 16px at 100% ${y}, #0000 98%, #000) right / 51% 100% no-repeat`;
    return { mask, WebkitMask: mask };
  };

  return (
    <section id="rsvp" aria-label="RSVP" className="relative py-24 sm:py-32 px-5 overflow-hidden text-ink">
      <SectionHeading eyebrow="Kindly respond" title="RSVP" />

      <Reveal className="mx-auto max-w-md text-center drop-shadow-[0_20px_36px_rgba(122,92,30,0.24)]">
        {/* Ticket stub: call us */}
        <div className="bg-[#F7EFDC] rounded-t-3xl px-6 pt-8 pb-7" style={notch('bottom')}>
          <p className="font-elegant italic text-lg mb-4">Kindly respond below or call us</p>
          <div className="grid grid-cols-2 gap-3">
            {[WEDDING.groom, WEDDING.bride].map((person) => (
              <a
                key={person.name}
                href={telHref(person.rsvpPhone)}
                className="flex flex-col items-center gap-1.5 rounded-2xl border border-gold/40 bg-ivory/80 py-4 hover:bg-ivory hover:-translate-y-0.5 transition"
              >
                <Phone className="w-4 h-4 text-gold" strokeWidth={1.5} />
                <span className="text-[10px] uppercase tracking-[0.3em] pl-[0.3em]">{person.name}</span>
                <span className="font-elegant font-semibold text-lg text-gold-deep lining-nums">{formatPhone(person.rsvpPhone)}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Reply half, below the perforation */}
        <div className="relative bg-ivory rounded-b-3xl px-6 sm:px-9 pt-10 pb-10" style={notch('top')}>
          <span className="absolute left-7 right-7 top-0 border-t-2 border-dashed border-gold/50" aria-hidden="true" />

          {submitted ? (
            <div role="status" className="py-6">
              <Lotus className="w-14 h-10 mx-auto text-gold" />
              <p className="font-display text-5xl text-gold-deep mt-3 mb-2">Thank you!</p>
              <p className="font-elegant italic text-lg">Your response has been recorded.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-7 items-center">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                aria-label="Your name"
                className="w-full bg-transparent border-b border-gold/60 text-center font-elegant font-semibold text-xl text-gold-deep pb-2 focus:outline-none focus:border-gold-deep focus:border-b-2 placeholder:text-ink/50 placeholder:italic placeholder:font-normal"
                disabled={isSubmitting}
              />

              <fieldset disabled={isSubmitting}>
                <legend className="mx-auto mb-3 text-[10px] uppercase tracking-[0.3em]">Number of guests</legend>
                <div className="flex justify-center gap-2">
                  {['1', '2', '3', '4', '5', '6'].map((n) => (
                    <label key={n} className="cursor-pointer">
                      <input type="radio" name="guests" value={n} checked={guests === n} onChange={() => setGuests(n)} className="peer sr-only" />
                      <span className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center font-elegant font-semibold text-lg lining-nums transition peer-checked:bg-gold-deep peer-checked:border-gold-deep peer-checked:text-ivory peer-checked:scale-110 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold-deep">
                        {n}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {error && <p role="alert" className="text-red-700 text-xs -mt-3">{error}</p>}

              <div className="flex flex-col gap-3 w-full">
                <button
                  type="button"
                  onClick={() => handleRSVP('Accepts')}
                  disabled={isSubmitting}
                  className="btn-gold w-full py-4 rounded-full text-xs font-semibold uppercase tracking-[0.3em] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Joyfully Accepts'}
                </button>
                <button
                  type="button"
                  onClick={() => handleRSVP('Declines')}
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full border border-gold/50 text-xs font-medium uppercase tracking-[0.3em] hover:bg-gold/10 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Regretfully Declines'}
                </button>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
};
