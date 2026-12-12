export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  placeholderLabel: string;
}

export interface Project {
  index: string;
  slug: string;
  title: string;
  codeName: string;
  tagline: string;
  oneLiner: string;
  role: string;
  status: string;
  timeframe: string;
  stack: string[];
  links: {
    github: string;
    demo: string;
  };
  coverImage: ProjectImage;
  gallery: ProjectImage[];
  caseStudy: {
    whyBuilt: string;
    howItWorks: string[];
    whatLearning: string;
    whatsNext: string;
  };
}

export interface AlsoBuiltItem {
  id: string;
  name: string;
  stack: string[];
  status: string;
  summary: string;
  link: string;
}
