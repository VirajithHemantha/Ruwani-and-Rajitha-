// Single source of truth for this wedding's details.
// Every component (and the /admin link generator) reads from here.

export const WEDDING = {
  groom: {
    name: 'Rajitha',
    parents: 'Mr. & Mrs. Weerarathna',
    rsvpPhone: '0752164456',
  },
  bride: {
    name: 'Ruwani',
    parents: 'Mr. & Mrs. Premasiri',
    rsvpPhone: '0715885404',
  },

  // 21 January 2027, 9:00 AM Sri Lanka time
  date: new Date('2027-01-21T09:00:00+05:30'),
  dateLong: 'Thursday, 21st of January 2027',
  dateShort: '21/01/2027',
  dateDots: '21 . 01 . 2027',
  time: '9.00 AM onwards',
  poruwaTime: '9.30 AM',

  venue: {
    hotel: "Earl's Regent Hotel",
    hall: 'Regent Ballroom',
    city: 'Kandy',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent("Earl's Regent Hotel, 40/1 Deveni Rajasinghe Mawatha, Kandy"),
  },
} as const;

/** "Rajitha & Ruwani" */
export const COUPLE_NAMES = `${WEDDING.groom.name} & ${WEDDING.bride.name}`;

/** Format a Sri Lankan mobile number for display: 0752164456 -> 075 216 4456 */
export const formatPhone = (p: string) => p.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3');

/** tel: link in international format: 0752164456 -> tel:+94752164456 */
export const telHref = (p: string) => `tel:+94${p.replace(/^0/, '')}`;

/** WhatsApp chat link: 0752164456 -> https://wa.me/94752164456?text=... */
export const whatsappHref = (p: string) =>
  `https://wa.me/94${p.replace(/^0/, '')}?text=${encodeURIComponent(`Hi! RSVP for ${COUPLE_NAMES}'s wedding`)}`;
