import { orbitProject } from './orbit';
import { riderentlinkProject } from './riderentlink';
import type { AlsoBuiltItem, Project } from './types';

export type { AlsoBuiltItem, Project, ProjectImage } from './types';

export const featuredProjects: Project[] = [orbitProject, riderentlinkProject];

export function getProjectBySlug(slug: string): Project | undefined {
  return featuredProjects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = featuredProjects.findIndex((project) => project.slug === slug);
  if (index === -1) return featuredProjects[0]!;
  return featuredProjects[(index + 1) % featuredProjects.length]!;
}

export const alsoBuiltProjects: AlsoBuiltItem[] = [
  {
    id: 'rag-chatbot',
    name: 'RAG Chatbot',
    stack: ['[ADD: RAG chatbot stack]'],
    status: 'In progress',
    summary: 'Retrieval-augmented generation chatbot currently under active exploration.',
    link: '[ADD: RAG chatbot repository or demo URL]',
  },
  {
    id: 'mlkit-text-recognition',
    name: 'MLKit Text Recognition App',
    stack: ['Kotlin', 'Google ML Kit', 'CameraX'],
    status: 'Built',
    summary: 'Android application for on-device text extraction directly from the camera feed.',
    link: '[ADD: MLKit Text Recognition repository URL]',
  },
  {
    id: 'hackconnect',
    name: 'HackConnect',
    stack: ['React', 'TypeScript', 'Firebase'],
    status: 'Built',
    summary: 'Web platform for hackathon discovery, event hosting, and team formation.',
    link: '[ADD: HackConnect repository or demo URL]',
  },
];
