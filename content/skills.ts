export type SkillState = 'Building with' | 'Exploring';

export interface SkillItem {
  name: string;
  state: SkillState;
}

export interface SkillProjectLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: SkillItem[];
  usedIn: SkillProjectLink[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    label: 'Programming',
    items: [
      { name: 'Python', state: 'Building with' },
      { name: 'Kotlin', state: 'Building with' },
      { name: 'TypeScript', state: 'Building with' },
      { name: 'SQL', state: 'Building with' },
    ],
    usedIn: [
      { label: 'ORBIT', href: '/projects/orbit' },
      { label: 'RideRentLink', href: '/projects/riderentlink' },
      { label: 'HackConnect', href: '#also-built' },
    ],
  },
  {
    id: 'android-development',
    label: 'Android Development',
    items: [
      { name: 'Jetpack Compose', state: 'Building with' },
      { name: 'Firebase', state: 'Building with' },
      { name: 'CameraX', state: 'Building with' },
      { name: 'Retrofit', state: 'Building with' },
      { name: 'Google ML Kit', state: 'Building with' },
    ],
    usedIn: [
      { label: 'RideRentLink', href: '/projects/riderentlink' },
      { label: 'MLKit Text Recognition App', href: '#also-built' },
    ],
  },
  {
    id: 'ai-machine-learning',
    label: 'AI & Machine Learning',
    items: [
      { name: 'Machine Learning', state: 'Building with' },
      { name: 'Deep Learning (CNNs)', state: 'Building with' },
      { name: 'Local LLMs & Local AI', state: 'Exploring' },
      { name: 'RAG Pipelines', state: 'Exploring' },
      { name: 'Data Analysis & Visualisation', state: 'Exploring' },
    ],
    usedIn: [
      { label: 'ORBIT', href: '/projects/orbit' },
      { label: 'RAG Chatbot', href: '#also-built' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: [
      { name: 'Firebase Firestore', state: 'Building with' },
      { name: 'SQLite', state: 'Building with' },
      { name: 'SQL', state: 'Building with' },
    ],
    usedIn: [
      { label: 'ORBIT', href: '/projects/orbit' },
      { label: 'RideRentLink', href: '/projects/riderentlink' },
    ],
  },
  {
    id: 'developer-tools',
    label: 'Developer Tools',
    items: [{ name: 'Git', state: 'Building with' }],
    usedIn: [
      { label: 'ORBIT', href: '/projects/orbit' },
      { label: 'RideRentLink', href: '/projects/riderentlink' },
    ],
  },
  {
    id: 'software-engineering',
    label: 'Software Engineering',
    items: [
      { name: 'Offline-first Systems', state: 'Exploring' },
      { name: 'Data Science', state: 'Exploring' },
      { name: 'Advanced Computing', state: 'Exploring' },
    ],
    usedIn: [
      { label: 'ORBIT', href: '/projects/orbit' },
      { label: 'HackConnect', href: '#also-built' },
    ],
  },
];
