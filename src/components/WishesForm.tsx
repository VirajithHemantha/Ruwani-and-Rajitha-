import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useParams } from 'react-router-dom';
import { submitToGoogleSheet } from '../googleSheets';
import { COUPLE_NAMES } from '../weddingConfig';

const MAX_LEN = 500;

export const WishesForm: React.FC = () => {
  const { guestName } = useParams();
  const [name, setName] = useState(guestName?.trim() ?? '');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name');
    if (!message.trim()) return setError('Please write a wish');

    setIsSubmitting(true);
    setError(null);
    try {
      await submitToGoogleSheet('wishes', {
        name: name.trim(),
        message: message.trim(),
        invitedAs: guestName?.trim() ?? '',
        submittedAt: new Date().toISOString(),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('Failed to send your wish. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const glow = { textShadow: '0 0 15px rgba(255,255,255,1), 0 0 8px rgba(255,255,255,0.9)' };

  return (
    <section id="wishes" aria-label="Wishes" className="py-20 sm:py-28 px-6 bg-transparent text-[#91763A]">
      <motion.div
        className="mx-auto max-w-xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-[10px] font-extrabold uppercase tracking-[0.6em] mb-3 font-sans" style={glow}>
          Leave a blessing
        </p>
        <h2 className="font-serif text-4xl sm:text-6xl mb-4" style={{ color: '#91763A', ...glow }}>
          Wishes
        </h2>
        <p className="font-sans text-sm font-bold uppercase tracking-widest mb-10" style={glow}>
          Share your love for {COUPLE_NAMES}
        </p>

        {submitted ? (
          <div className="p-6 border border-[#B8942A]/30 rounded-2xl bg-white/80 backdrop-blur-sm shadow-xl">
            <p className="text-lg font-serif text-[#B8942A] mb-2">Thank you!</p>
            <p className="text-sm font-sans text-[#9E7B22]">Your wishes mean the world to us ❤️</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 items-center w-full max-w-md mx-auto">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              disabled={isSubmitting}
              className="w-full bg-transparent border-b-2 border-[#B8942A]/60 text-center text-[#91763A] pb-3 font-sans font-bold focus:outline-none focus:border-[#B8942A] transition-colors placeholder:text-[#91763A]/60"
              style={{ textShadow: '0 0 10px rgba(255,255,255,0.8)' }}
            />
            <div className="w-full">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, MAX_LEN))}
                placeholder="Write your wishes for the couple…"
                rows={4}
                disabled={isSubmitting}
                className="w-full bg-white/60 backdrop-blur-sm border border-[#B8942A]/50 rounded-2xl p-4 text-[#91763A] font-sans text-sm focus:outline-none focus:border-[#B8942A] transition-colors placeholder:text-[#91763A]/60 resize-none"
              />
              <p className="text-right text-[10px] font-sans opacity-70 mt-1">{message.length}/{MAX_LEN}</p>
            </div>
            {error && <p className="text-red-400 text-xs font-sans -mt-4">{error}</p>}
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-10 py-4 font-sans text-xs uppercase tracking-[0.3em] rounded-full w-full max-w-xs font-semibold transition-all duration-300 hover:opacity-75 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg, #C0C0C0 0%, #B8942A 100%)', color: '#111111', border: '1px solid #C0C0C0' }}
            >
              {isSubmitting ? 'Sending...' : 'Send Wishes'}
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
};
