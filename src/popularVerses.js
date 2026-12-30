// Curated list mirroring the "Popular Verses" section on the real
// bhagavadgita.io homepage. Kept as static text (rather than fetching each
// verse individually from the API on page load) so the homepage stays fast;
// clicking a card still navigates to the real, API-backed verse detail page.
export const POPULAR_VERSES = [
  { chapter: 2, verse: 47, theme: 'Karma Yog', blurb: "Emphasizes performing one's duty without attachment to the results." },
  { chapter: 4, verse: 7, theme: 'Avatar Vani', blurb: 'Krishna declares He incarnates whenever righteousness declines.' },
  { chapter: 4, verse: 8, theme: 'Avatar Vani', blurb: 'Explains the purpose of His incarnations: to protect the good and destroy the wicked.' },
  { chapter: 18, verse: 66, theme: 'Moksha', blurb: 'Urges surrender to Krishna, abandoning all other forms of dharma, for liberation.' },
  { chapter: 2, verse: 20, theme: 'Sankhya Yog', blurb: 'Describes the soul as eternal, neither born nor dying.' },
  { chapter: 3, verse: 9, theme: 'Karma Yog', blurb: 'Work should be done as a sacrifice, to avoid bondage.' },
  { chapter: 6, verse: 5, theme: 'Dhyana Yog', blurb: "One must elevate oneself by one's own mind, not degrade oneself." },
  { chapter: 2, verse: 14, theme: 'Sankhya Yog', blurb: 'Teaches about the temporary nature of pleasure and pain.' },
  { chapter: 9, verse: 22, theme: 'Bhakti Yog', blurb: 'For devoted worshippers, Krishna provides and preserves their needs.' },
  { chapter: 11, verse: 32, theme: 'Vishvarupa Darshana Yog', blurb: 'Krishna reveals Himself as Time, the destroyer of worlds.' },
  { chapter: 6, verse: 6, theme: 'Dhyana Yog', blurb: 'The mind can be one\u2019s friend or enemy.' },
  { chapter: 16, verse: 21, theme: 'Daivasura Sampad Vibhaga Yog', blurb: 'Desire, anger, and greed are the three gates to self-destruction.' },
];
