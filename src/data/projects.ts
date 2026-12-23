export interface ProjectSlide {
  label: string;
  caption: string;
  // Drop screenshot into public/images/ and set e.g. '/images/webapp-1.jpg'
  image?: string;
  alt: string;
}

export interface ProjectSlot {
  id: string;
  code: string;
  category: string;
  title: string;
  tagline: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  slides: ProjectSlide[];
}

export const projectSlots: ProjectSlot[] = [
  {
    id: 'web-app',
    code: '01',
    category: 'Web App',
    title: 'Web Application',
    tagline: 'Short 1-line summary once uploaded.',
    tags: ['Web App', 'Frontend', 'Backend'],
    slides: [
      {
        label: '16:10 · Overview',
        caption: 'Main landing page or primary dashboard screen',
        alt: 'Web application main screen placeholder',
      },
      {
        label: '16:10 · Key Feature',
        caption: 'Core workflow or interactive feature view',
        alt: 'Web application feature view placeholder',
      },
      {
        label: '16:10 · Mobile View',
        caption: 'Responsive layout preview on smaller screens',
        alt: 'Web application mobile layout placeholder',
      },
    ],
  },
  {
    id: 'mobile-app',
    code: '02',
    category: 'Mobile App',
    title: 'Mobile App',
    tagline: 'Short 1-line summary once uploaded.',
    tags: ['Mobile App', 'UI Flow', 'Prototype'],
    slides: [
      {
        label: '16:10 · App Screens',
        caption: 'Key app screens side by side',
        alt: 'Mobile app main screens placeholder',
      },
      {
        label: '16:10 · User Flow',
        caption: 'Primary task flow or interactive screen sequence',
        alt: 'Mobile app workflow placeholder',
      },
      {
        label: '16:10 · Detail View',
        caption: 'Secondary screen, profile, or results view',
        alt: 'Mobile app detail screen placeholder',
      },
    ],
  },
];
