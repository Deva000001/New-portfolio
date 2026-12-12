import { projects, type Project } from '@/content/projects';

export interface SkillItem {
  name: string;
  status?: 'using' | 'exploring';
}

export interface SkillProject {
  id: string;
  name: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: Array<SkillItem & { usedIn: SkillProject[] }>;
  usedIn: SkillProject[];
}

interface SkillGroupDefinition {
  id: string;
  label: string;
  items: SkillItem[];
}

const skillGroupDefinitions: SkillGroupDefinition[] = [
  {
    id: 'programming',
    label: 'Programming',
    items: [
      { name: 'Python' },
      { name: 'Kotlin' },
      { name: 'TypeScript' },
      { name: 'React' },
      { name: 'SQL', status: 'exploring' },
    ],
  },
  {
    id: 'android-development',
    label: 'Android Development',
    items: [
      { name: 'Jetpack Compose' },
      { name: 'Firebase Firestore' },
      { name: 'CameraX' },
      { name: 'Google ML Kit' },
    ],
  },
  {
    id: 'ai-machine-learning',
    label: 'AI & Machine Learning',
    items: [
      { name: 'Local LLMs' },
      { name: 'Qwen 2.5 Coder 3B & 7B' },
      { name: 'Machine Learning', status: 'exploring' },
      { name: 'Deep Learning (CNNs)', status: 'exploring' },
      { name: 'RAG Pipelines', status: 'exploring' },
      { name: 'Data Analysis & Visualisation', status: 'exploring' },
      { name: 'Natural Language Processing', status: 'exploring' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: [{ name: 'SQLite' }, { name: 'Firebase Firestore' }, { name: 'Firebase' }],
  },
  {
    id: 'developer-tools',
    label: 'Developer Tools',
    items: [
      { name: 'Git', status: 'exploring' },
      { name: 'Android Studio', status: 'exploring' },
      { name: 'VS Code', status: 'exploring' },
    ],
  },
  {
    id: 'software-engineering',
    label: 'Software Engineering',
    items: [
      { name: 'Offline-first Systems', status: 'exploring' },
      { name: 'Mobile App Development', status: 'exploring' },
      { name: 'Web Development', status: 'exploring' },
      { name: 'Data Science', status: 'exploring' },
      { name: 'Software Architecture', status: 'exploring' },
    ],
  },
];

function normalizeTag(value: string): string {
  return value.trim().toLocaleLowerCase('en');
}

function matchesProject(item: SkillItem, project: Project): boolean {
  if (project.status === 'pending') return false;
  const skillName = normalizeTag(item.name);
  return project.tags.some((tag) => normalizeTag(tag) === skillName);
}

export const skillGroups: SkillGroup[] = skillGroupDefinitions.map((group) => {
  const items = group.items.map((item) => ({
    ...item,
    usedIn: projects.filter((project) => matchesProject(item, project)),
  }));
  const usedIn = projects.filter(
    (project) => project.status !== 'pending' && items.some((item) => matchesProject(item, project))
  );

  return {
    ...group,
    items,
    usedIn: usedIn.map(({ id, name }) => ({ id, name })),
  };
});
