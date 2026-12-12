import type { MetadataRoute } from 'next';
import { featuredProjects } from '@/content/projects';
import { siteConfig } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const projectEntries: MetadataRoute.Sitemap = featuredProjects.map((project) => ({
    url: `${siteConfig.domain}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    {
      url: siteConfig.domain,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...projectEntries,
  ];
}
