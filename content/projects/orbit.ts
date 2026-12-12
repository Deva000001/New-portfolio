import type { Project } from './types';

export const orbitProject: Project = {
  index: '01',
  slug: 'orbit',
  title: 'ORBIT',
  codeName: 'DEV-LOCAL-AI',
  tagline: 'A personal, offline-first local AI assistant built to explore local model engineering.',
  oneLiner:
    'Offline-first local AI assistant with Fast and Deep switching, Qwen 2.5 Coder 3B & 7B support, streaming responses, SQLite memory, and local project indexing.',
  role: '[CONFIRM: Creator & Sole Developer]',
  status: '[CONFIRM: In development]',
  timeframe: '[ADD: ORBIT timeframe, e.g. 2025 – Present]',
  stack: ['Local LLMs', 'Qwen 2.5 Coder 3B & 7B', 'SQLite', 'Python'],
  links: {
    github: '[ADD: ORBIT GitHub repository URL]',
    demo: '[ADD: ORBIT live demo or release URL]',
  },
  coverImage: {
    src: '[ADD: ORBIT cover screenshot /images/projects/orbit-cover.webp]',
    alt: 'ORBIT local AI assistant interface preview',
    width: 1600,
    height: 1000,
    placeholderLabel: 'ORBIT (DEV-LOCAL-AI) — Interface Preview (16:10)',
  },
  gallery: [
    {
      src: '[ADD: ORBIT gallery image 1 /images/projects/orbit-1.webp]',
      alt: 'ORBIT streaming response and Fast / Deep mode view',
      width: 1600,
      height: 1000,
      placeholderLabel: 'ORBIT — Streaming & Mode Switching Slot (16:10)',
    },
    {
      src: '[ADD: ORBIT gallery image 2 /images/projects/orbit-2.webp]',
      alt: 'ORBIT local project indexing and SQLite memory architecture',
      width: 1600,
      height: 1000,
      placeholderLabel: 'ORBIT — Local Indexing & Memory Slot (16:10)',
    },
  ],
  caseStudy: {
    whyBuilt:
      'I wanted an AI coding and thinking assistant that runs entirely on my own machine without relying on cloud round-trips. Building ORBIT started as a way to understand local AI model integration from the inside out — how models respond, persist context, and work directly alongside local files.',
    howItWorks: [
      'ORBIT is designed around an offline-first experience where local AI models run on-device rather than sending prompts to external servers.',
      'It integrates local models including Qwen 2.5 Coder 3B and 7B, and provides Fast and Deep model switching so workflows can shift between quick responses and deeper reasoning modes.',
      'Responses stream incrementally to the interface while conversations and state are stored in SQLite-based persistence and memory.',
      'A local project indexing and search layer lets ORBIT look up relevant context across local project files.',
    ],
    whatLearning:
      'Working on ORBIT has deepened my practical understanding of local LLM behaviour, responsive streaming interfaces, SQLite state persistence, and how to structure local indexing so an offline assistant stays useful on real codebases.',
    whatsNext: '[ADD: next milestones and planned iterations for ORBIT]',
  },
};
