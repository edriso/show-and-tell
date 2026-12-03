import type { TalkConfig } from '../types'

export default {
  title: 'Would I buy this locket?',
  date: '2026-12-04',
  event: 'NoTambourine · Learn Friday',
  summary:
    'One shopping trip, six checks: search and AI, privacy, A/B testing, performance, accessibility and analytics, each from the shopper’s side.',
  duration: '10 minutes',
  deck: () => import('./Deck'),
  notes: () => import('./Notes'),
  downloads: [
    { label: 'Slides (PDF)', file: 'deck.pdf' },
    { label: 'Notes (PDF)', file: 'notes.pdf' },
  ],
} satisfies TalkConfig
