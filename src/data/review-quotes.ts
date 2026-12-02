/**
 * Short review quotes for other pages (Reviews Website Brief).
 * Each links to the full review on /reviews/#id — copy is word for word.
 */
export type ReviewQuote = {
  id: string;
  name: string;
  quote: string;
};

const quotes: Record<string, ReviewQuote> = {
  'home-hero': {
    id: 'work-w',
    name: 'Work W.',
    quote: 'The Bond cleaning brisbane Co has helped us recover our full bond!',
  },
  'home-trust': {
    id: 'natasha',
    name: 'Natasha',
    quote: 'The property honestly looked better than what it did when we moved in.',
  },
  'end-of-lease-cleaning-brisbane': {
    id: 'faizan-afzal',
    name: 'Faizan Afzal',
    quote: 'Our agent passed the final inspection first time and we got our full bond back.',
  },
  'carpet-steam-cleaning-brisbane': {
    id: 'arantxa-s',
    name: 'Arantxa S.',
    quote: 'The house was presented to an exceptionally high standard.',
  },
  'oven-cleaning-brisbane': {
    id: 'faizan-afzal',
    name: 'Faizan Afzal',
    quote: 'The oven looked brand new.',
  },
  'house-bond-cleaning-brisbane': {
    id: 'sarowar',
    name: 'Sarowar',
    quote: 'Every room was left spotless, and they paid great attention to detail.',
  },
  contact: {
    id: 'zeeshan-a',
    name: 'Zeeshan A.',
    quote: 'The whole process was easy and the team was very cooperative and responsive.',
  },
};

export const getReviewQuote = (placement: string): ReviewQuote | null => quotes[placement] ?? null;
