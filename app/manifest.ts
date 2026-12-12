import type { MetadataRoute } from 'next';
import { siteConfig } from '@/content/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.shortName} (${siteConfig.name})`,
    short_name: siteConfig.shortName,
    description: siteConfig.seo.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#EDEAE2',
    theme_color: '#11110F',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
