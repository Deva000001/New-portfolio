export interface SiteConfig {
  name: string;
  shortName: string;
  degree: string;
  domain: string;
  eyebrowRole: string;
  location: string;
  timezone: string;
  tagline: {
    prefix: string;
    accent: string;
    suffix: string;
  };
  taglineAlt: string;
  heroSupporting: string;
  heroStatus: string;
  email: string;
  emailSubject: string;
  links: {
    linkedin: string;
    github: string;
    instagram: string;
  };
  portrait: {
    src: string;
    alt: string;
    width: number;
    height: number;
    placeholderLabel: string;
  };
  about: {
    headline: string;
    paragraphs: [string, string];
    currently: Array<{
      label: string;
      value: string;
    }>;
  };
  resume: {
    path: string;
    publicFile: string;
    title: string;
    summary: string;
    meta: string;
  };
  contact: {
    headline: string;
  };
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
}

export const siteConfig: SiteConfig = {
  name: 'M. Devanand Rao',
  shortName: 'Dev',
  degree: 'B.Tech Computer Science & Engineering',
  domain: 'https://mdev.co.in',
  eyebrowRole: 'BUILDER',
  location: '[Hyderabad, India]',
  timezone: 'Asia/Kolkata',
  tagline: {
    prefix: 'Curious by default.',
    accent: 'Builder',
    suffix: 'by habit.',
  },
  taglineAlt: 'Building ideas. Exploring technology. Creating my own path.',
  heroSupporting: 'Software, local AI and things I make to figure out how they work.',
  heroStatus: 'Open to AI / ML opportunities',
  email: 'madhavaramdevanandrao@gmail.com',
  emailSubject: "Hello Dev — let's connect",
  links: {
    linkedin: 'www.linkedin.com/in/devanand-madhavaram-30616a300',
    github: 'https://github.com/Deva000001',
    instagram: 'https://instagram.com/devanand_madhavaram',
  },
  portrait: {
    src: '[ADD: portrait photo path /images/portrait.webp]',
    alt: 'Portrait of M. Devanand Rao (Dev)',
    width: 1200,
    height: 1500,
    placeholderLabel: 'Portrait — M. Devanand Rao (4:5)',
  },
  about: {
    headline: 'I learn how systems work by building them myself.',
    paragraphs: [
      'I am M. Devanand Rao — Dev — a Computer Science and Engineering graduate (B.Tech) drawn to artificial intelligence, local and offline-first systems, Android development, and clean software craft.',
      'I build to understand: from local AI assistants and mobile apps to data analytics workflows. Alongside engineering, I enjoy teaching, mentoring student communities, travelling solo, and capturing stories on camera — looking ahead to international opportunities, postgraduate study, AI, data science, and software engineering.',
    ],
    currently: [
      { label: 'Building', value: 'ORBIT (DEV-LOCAL-AI)' },
      { label: 'Learning', value: 'Advanced Machine Learning, Data Science, Natural Language Processing' },
      { label: 'Exploring', value: 'Local AI models & data science' },
    ],
  },
  resume: {
    path: '/resume/Devanand_Madhavaram_CV.pdf',
    publicFile: 'public/resume/Devanand_Madhavaram_CV.pdf',
    title: 'M. Devanand Rao — Curriculum Vitae',
    summary:
      'Computer Science & Engineering graduate (B.Tech) working across AI/ML, software engineering, frontend web development, data analytics, and Android (Kotlin, Jetpack Compose).',
    meta: 'PDF · 2 pages',
  },
  contact: {
    headline: "Got something interesting to build, or a path worth exploring? Let's talk.",
  },
  seo: {
    title: 'Dev (M. Devanand Rao) | Software & AI Builder',
    description:
      'Personal portfolio of M. Devanand Rao (Dev) — Computer Science graduate building software, Android apps, and offline-first local AI systems.',
    ogImage: '[ADD: custom OG share image path /images/og-cover.png]',
  },
};
