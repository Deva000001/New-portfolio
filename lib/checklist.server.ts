import fs from 'node:fs';
import path from 'node:path';
import { beyondTiles } from '@/content/beyond';
import { journeyEntries } from '@/content/journey';
import { alsoBuiltProjects, featuredProjects } from '@/content/projects';
import { siteConfig } from '@/content/site';
import { isPlaceholder } from '@/lib/placeholders';
import { resumePdfExists } from '@/lib/resume.server';

export interface ChecklistItem {
  id: string;
  section: string;
  label: string;
  file: string;
  required: boolean;
  filled: boolean;
  currentValue: string;
}

function publicAssetExists(publicRelativePath: string): boolean {
  if (isPlaceholder(publicRelativePath)) return false;
  const normalized = publicRelativePath.replace(/^\/+/, '');
  const fullPath = path.join(/*turbopackIgnore: true*/ process.cwd(), 'public', normalized);
  return fs.existsSync(fullPath);
}

function checkImageEntry(
  id: string,
  section: string,
  label: string,
  file: string,
  src: string,
  required: boolean
): ChecklistItem {
  const valueIsPlaceholder = isPlaceholder(src);
  const exists = !valueIsPlaceholder && publicAssetExists(src);
  return {
    id,
    section,
    label,
    file,
    required,
    filled: exists,
    currentValue: valueIsPlaceholder ? src : exists ? src : `Missing file at /public${src}`,
  };
}

export function getContentChecklist(): ChecklistItem[] {
  const items: ChecklistItem[] = [];

  // Site essentials
  items.push(
    {
      id: 'site.email',
      section: 'Identity & Contact',
      label: 'Primary email address',
      file: 'content/site.ts',
      required: true,
      filled: !isPlaceholder(siteConfig.email),
      currentValue: siteConfig.email,
    },
    {
      id: 'site.location',
      section: 'Identity & Contact',
      label: 'Hero & clock location text',
      file: 'content/site.ts',
      required: true,
      filled: !isPlaceholder(siteConfig.location),
      currentValue: siteConfig.location,
    },
    {
      id: 'site.heroStatus',
      section: 'Identity & Contact',
      label: 'Hero live status text',
      file: 'content/site.ts',
      required: true,
      filled: !isPlaceholder(siteConfig.heroStatus),
      currentValue: siteConfig.heroStatus,
    },
    {
      id: 'site.about.currentlyLearning',
      section: 'About',
      label: 'Currently learning item',
      file: 'content/site.ts',
      required: true,
      filled: !isPlaceholder(siteConfig.about.currently[1]?.value),
      currentValue: siteConfig.about.currently[1]?.value ?? '',
    },
    checkImageEntry(
      'site.portrait',
      'About',
      'Portrait photograph (4:5)',
      'content/site.ts',
      siteConfig.portrait.src,
      true
    ),
    {
      id: 'site.links.linkedin',
      section: 'Socials',
      label: 'LinkedIn profile URL',
      file: 'content/site.ts',
      required: false,
      filled: !isPlaceholder(siteConfig.links.linkedin),
      currentValue: siteConfig.links.linkedin,
    },
    {
      id: 'site.links.github',
      section: 'Socials',
      label: 'GitHub profile URL',
      file: 'content/site.ts',
      required: false,
      filled: !isPlaceholder(siteConfig.links.github),
      currentValue: siteConfig.links.github,
    },
    {
      id: 'site.links.instagram',
      section: 'Socials',
      label: 'Instagram profile URL',
      file: 'content/site.ts',
      required: false,
      filled: !isPlaceholder(siteConfig.links.instagram),
      currentValue: siteConfig.links.instagram,
    },
    checkImageEntry(
      'site.seo.ogImage',
      'SEO',
      'Custom OG share image (optional — dynamic fallback active)',
      'content/site.ts',
      siteConfig.seo.ogImage,
      false
    )
  );

  // Résumé PDF
  const resumeExists = resumePdfExists();
  items.push({
    id: 'resume.pdf',
    section: 'Résumé',
    label: 'Résumé PDF (/public/resume/Devanand_Madhavaram_CV.pdf)',
    file: siteConfig.resume.publicFile,
    required: true,
    filled: resumeExists,
    currentValue: resumeExists
      ? siteConfig.resume.path
      : '[ADD: place Devanand_Madhavaram_CV.pdf in /public/resume/]',
  });

  // Featured projects
  for (const project of featuredProjects) {
    const file = `content/projects/${project.slug}.ts`;
    items.push(
      {
        id: `projects.${project.slug}.status`,
        section: `Project: ${project.title}`,
        label: 'Confirmed project status',
        file,
        required: project.slug === 'orbit',
        filled: !isPlaceholder(project.status),
        currentValue: project.status,
      },
      {
        id: `projects.${project.slug}.role`,
        section: `Project: ${project.title}`,
        label: 'Confirmed project role',
        file,
        required: true,
        filled: !isPlaceholder(project.role),
        currentValue: project.role,
      },
      {
        id: `projects.${project.slug}.timeframe`,
        section: `Project: ${project.title}`,
        label: 'Project timeframe',
        file,
        required: false,
        filled: !isPlaceholder(project.timeframe),
        currentValue: project.timeframe,
      },
      {
        id: `projects.${project.slug}.github`,
        section: `Project: ${project.title}`,
        label: 'GitHub repository URL',
        file,
        required: false,
        filled: !isPlaceholder(project.links.github),
        currentValue: project.links.github,
      },
      {
        id: `projects.${project.slug}.demo`,
        section: `Project: ${project.title}`,
        label: 'Live demo / release URL',
        file,
        required: false,
        filled: !isPlaceholder(project.links.demo),
        currentValue: project.links.demo,
      },
      checkImageEntry(
        `projects.${project.slug}.cover`,
        `Project: ${project.title}`,
        'Cover screenshot (16:10)',
        file,
        project.coverImage.src,
        false
      ),
      ...project.gallery.map((img, idx) =>
        checkImageEntry(
          `projects.${project.slug}.gallery.${idx + 1}`,
          `Project: ${project.title}`,
          `Gallery screenshot ${idx + 1} (16:10)`,
          file,
          img.src,
          false
        )
      ),
      {
        id: `projects.${project.slug}.whatsNext`,
        section: `Project: ${project.title}`,
        label: '"What\'s next" case study section',
        file,
        required: false,
        filled: !isPlaceholder(project.caseStudy.whatsNext),
        currentValue: project.caseStudy.whatsNext,
      }
    );
  }

  // Also built
  for (const item of alsoBuiltProjects) {
    for (const [idx, stackItem] of item.stack.entries()) {
      if (isPlaceholder(stackItem)) {
        items.push({
          id: `alsoBuilt.${item.id}.stack.${idx}`,
          section: `Also Built: ${item.name}`,
          label: 'Tech stack',
          file: 'content/projects/index.ts',
          required: false,
          filled: false,
          currentValue: stackItem,
        });
      }
    }
    items.push({
      id: `alsoBuilt.${item.id}.link`,
      section: `Also Built: ${item.name}`,
      label: 'Project link (GitHub or demo)',
      file: 'content/projects/index.ts',
      required: false,
      filled: !isPlaceholder(item.link),
      currentValue: item.link,
    });
  }

  // Beyond the screen
  for (const tile of beyondTiles) {
    items.push(
      checkImageEntry(
        `beyond.${tile.id}.image`,
        `Beyond: ${tile.title}`,
        'Tile photograph (4:5)',
        'content/beyond.ts',
        tile.image.src,
        false
      )
    );
    if (tile.note !== undefined) {
      items.push({
        id: `beyond.${tile.id}.note`,
        section: `Beyond: ${tile.title}`,
        label: 'Personal note / favourite moment',
        file: 'content/beyond.ts',
        required: false,
        filled: !isPlaceholder(tile.note),
        currentValue: tile.note,
      });
    }
  }

  // Journey dates
  for (const entry of journeyEntries) {
    if (isPlaceholder(entry.date)) {
      items.push({
        id: `journey.${entry.id}.date`,
        section: 'Journey Timeline',
        label: `Date for "${entry.title}"`,
        file: 'content/journey.ts',
        required: false,
        filled: false,
        currentValue: entry.date,
      });
    }
  }

  return items;
}
