export interface JourneyEntry {
  id: string;
  sector: string;
  date: string;
  title: string;
  description: string;
  isNextChapter?: boolean;
}

export const journeyEntries: JourneyEntry[] = [
  {
    id: 'btech-gnitc',
    sector: 'SEC 01',
    date: '2022 — 2026',
    title: 'B.Tech Computer Science and Engineering — GNITC, Ibrahimpatnam',
    description:
      'Completed undergraduate engineering studies in Computer Science and Engineering, building software projects alongside coursework.',
  },
  {
    id: 'android-learning',
    sector: 'SEC 02',
    date: '[ADD: Android learning date]',
    title: 'Started building for Android with Kotlin & Jetpack Compose',
    description:
      'Explored native Android development through projects including RideRentLink and on-device text recognition with CameraX and Google ML Kit.',
  },
  {
    id: 'student-community',
    sector: 'SEC 03',
    date: '[ADD: community leadership date]',
    title: 'Community leadership — 500+ student members',
    description:
      'Managed a student community of 500+ members centred on Italian learning and university applications, alongside teaching and volunteering.',
  },
  {
    id: 'spruko-technologies',
    sector: 'SEC 04',
    date: '2024 — 2025',
    title: 'Frontend Web Developer — Spruko Technologies, Hyderabad',
    description: 'Worked as a Frontend Web Developer at Spruko Technologies in Hyderabad.',
  },
  {
    id: 'ijsrem-publication',
    sector: 'SEC 05',
    date: '2025',
    title: 'Published research paper — IJSREM (NCFT-2025)',
    description:
      'Published "Privacy Concerns in Android Applications: An Overview of Risks and Solutions" in IJSREM, Special Edition Vol. 09 (NCFT-2025).',
  },
  {
    id: 'persevex-trainee',
    sector: 'SEC 06',
    date: '2025 — 2026',
    title: 'Data Analytics Trainee — Persevex, Bengaluru',
    description:
      'Trained in data analytics at Persevex, strengthening foundations in data analysis and visualisation.',
  },
  {
    id: 'orbit-build',
    sector: 'SEC 07',
    date: '[ADD: ORBIT start date]',
    title: 'Started ORBIT (DEV-LOCAL-AI)',
    description:
      'Began building a personal offline-first local AI assistant with local model integration, streaming responses, SQLite memory, and local project indexing.',
  },
  {
    id: 'next-chapter',
    sector: 'NEXT',
    date: '2026 —',
    title: 'Next chapter',
    description:
      'Open to international opportunities, postgraduate study, and roles across AI, data science, and software engineering.',
    isNextChapter: true,
  },
];
