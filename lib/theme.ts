export const THEME_DEFAULT = 'light' as const;
export const THEME_STORAGE_KEY = 'dev-route-theme';

export type Theme = 'light' | 'dark';

export const THEME_PALETTES = {
  light: {
    background: '#EDEAE2',
    colorScheme: 'light',
  },
  dark: {
    background: '#0B0B0C',
    colorScheme: 'dark',
  },
} as const;
