export interface BeyondTileData {
  id: string;
  index: string;
  title: string;
  caption: string;
  note?: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    placeholderLabel: string;
  };
}

export const beyondTiles: BeyondTileData[] = [
  {
    id: 'travel',
    index: '01',
    title: 'Travel',
    caption: 'Solo-travelled 13+ states across India; exploring new places and cultures.',
    image: {
      src: '[ADD: Travel photo /images/beyond/travel.webp]',
      alt: 'Solo travel photography across India',
      width: 1000,
      height: 1250,
      placeholderLabel: 'Travel — 13+ States Solo (4:5)',
    },
  },
  {
    id: 'formula-1',
    index: '02',
    title: 'Formula 1',
    caption: 'A Formula 1 fan drawn to the pace, strategy, and telemetry.',
    note: '[ADD: favourite Formula 1 team or moment]',
    image: {
      src: '[ADD: Formula 1 photo /images/beyond/f1.webp]',
      alt: 'Formula 1 inspiration visual',
      width: 1000,
      height: 1250,
      placeholderLabel: 'Formula 1 — Paddock & Pace (4:5)',
    },
  },
  {
    id: 'guitar',
    index: '03',
    title: 'Guitar',
    caption: 'Learning guitar away from the keyboard.',
    image: {
      src: '[ADD: Guitar photo /images/beyond/guitar.webp]',
      alt: 'Learning acoustic or electric guitar',
      width: 1000,
      height: 1250,
      placeholderLabel: 'Guitar — Learning (4:5)',
    },
  },
  {
    id: 'content-creation',
    index: '04',
    title: 'Content creation',
    caption: 'Travel reels and video editing.',
    image: {
      src: '[ADD: Content creation photo /images/beyond/content.webp]',
      alt: 'Travel reels and video editing workflow',
      width: 1000,
      height: 1250,
      placeholderLabel: 'Content Creation — Reels & Edits (4:5)',
    },
  },
  {
    id: 'teaching-community',
    index: '05',
    title: 'Teaching & community',
    caption:
      'Enjoys teaching, volunteering, and helping students learn and grow; managed a student community of 500+ members around Italian learning and university applications.',
    image: {
      src: '[ADD: Community & teaching photo /images/beyond/community.webp]',
      alt: 'Teaching and student community events',
      width: 1000,
      height: 1250,
      placeholderLabel: 'Teaching & Community — 500+ Members (4:5)',
    },
  },
];
