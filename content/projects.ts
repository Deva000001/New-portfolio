export type ProjectStatus = 'built' | 'in-development' | 'pending';

export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  status: ProjectStatus;
  githubUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'orbit',
    name: 'ORBIT',
    description:
      'Offline-first local AI assistant with Fast and Deep switching, Qwen 2.5 Coder 3B & 7B support, streaming responses, SQLite memory, and local project indexing.',
    tags: ['Local LLMs', 'Qwen 2.5 Coder 3B & 7B', 'SQLite', 'Python'],
    status: 'in-development',
    // TODO: add repo URL
    githubUrl: undefined,
    featured: true,
  },
  {
    id: 'riderentlink',
    name: 'RideRentLink',
    description: 'Android ride and rental app with live location and document verification.',
    tags: ['Kotlin', 'Jetpack Compose', 'Firebase Firestore'],
    status: 'built',
    // TODO: add repo URL
    githubUrl: undefined,
    featured: true,
  },
  {
    id: 'village-evolution',
    name: 'Village Evolution',
    description:
      'A tiny pixel village where five people with random brains try to learn how not to starve. The best brains are copied, mixed and mutated each generation.',
    tags: ['Python', 'Pygame', 'Neuroevolution', 'Genetic Algorithm'],
    status: 'in-development',
    githubUrl: 'https://github.com/Deva000001/village-evolution',
    featured: true,
  },
  {
    id: 'mlkit-text-recognition',
    name: 'MLKit Text Recognition App',
    description: 'Android application for on-device text extraction directly from the camera feed.',
    tags: ['Kotlin', 'Google ML Kit', 'CameraX'],
    status: 'built',
    // TODO: add repo URL
    githubUrl: undefined,
    featured: false,
  },
  {
    id: 'hackconnect',
    name: 'HackConnect',
    description: 'Web platform for hackathon discovery, event hosting, and team formation.',
    tags: ['React', 'TypeScript', 'Firebase'],
    status: 'built',
    // TODO: add repo URL
    githubUrl: undefined,
    featured: false,
  },
  {
    id: 'rag-chatbot',
    name: 'RAG Chatbot',
    description: 'Retrieval-augmented generation chatbot, planned and not started yet.',
    tags: [],
    status: 'pending',
    // TODO: add repo URL
    githubUrl: undefined,
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const alsoBuiltProjects = projects.filter((project) => !project.featured);
