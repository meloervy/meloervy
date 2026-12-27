export interface MediaItem {
  id: string;
  label: string;
  caption: string;
  ratioHint?: string;
  privacyNote?: string;
  image?: string;
  alt: string;
  width?: number;
  height?: number;
  cardRatio?: '1/1' | '4/3';
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  gallery: MediaItem[];
}

export interface ToolItem {
  name: string;
  icon: string;
  alt: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  photos: MediaItem[];
}

export interface AwardItem {
  title: string;
  event: string;
  year: string;
}

export const profile = {
  fullName: 'Melo Ervy Garcia',
  roleLine: 'IT Support · AI-Native Developer',
  location: 'Pasig City, Metro Manila',
  email: 'meloervy@gmail.com',
  gmailComposeUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=meloervy@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/melo-ervy-garcia-a26332207/',
  githubUrl: 'https://github.com/meloervy',
  logoUrl: '/images/me-icon.svg',
  resumeUrl: '/resume/Melo_Ervy_Garcia_Resume_ITSupport.pdf',
  resumeFilename: 'Melo_Ervy_Garcia_Resume_ITSupport.pdf',
  photoUrl: '/images/headshot.png',
  photoAlt: 'Headshot portrait of Melo Ervy Garcia',
  tagline:
    'BSIT graduate with hands-on experience on IT support, hardware & network troubleshooting, and software development.',
  metrics: [
    { value: '70% → 90%+', label: 'SLA compliance' },
    { value: '20+ / day', label: 'Tickets triaged' },
    { value: 'Cum Laude', label: 'BS Information Technology' },
  ],
};

export const experience: ExperienceItem[] = [
  {
    role: 'IT Support Intern',
    company: 'PHINMA Properties Corp.',
    period: 'Sep – Dec 2025',
    summary:
      'Raised SLA compliance from 70% to 90%+ in Freshservice, handled 20+ daily requests via AnyDesk & on-site, built/upgraded PCs, and set up Linux network monitoring.',
    gallery: [
      {
        id: 'phinma-hardware',
        label: 'Hardware',
        caption: 'PC Builds & RAM Upgrades',
        ratioHint: '4:3 · Photo',
        alt: 'PC assembly and hardware upgrade photo placeholder',
      },
      {
        id: 'phinma-linux',
        label: 'Systems',
        caption: 'Linux Network Monitoring',
        ratioHint: '4:3 · Screenshot',
        privacyNote: 'Blur internal IPs, hostnames, and company details before uploading.',
        alt: 'Linux network monitoring screenshot placeholder',
      },
      {
        id: 'phinma-helpdesk',
        label: 'Support',
        caption: 'Helpdesk & Ticket Workflow',
        ratioHint: '4:3 · Screenshot',
        privacyNote: 'Blur employee names, emails, and ticket IDs before uploading.',
        alt: 'Helpdesk workflow screenshot placeholder',
      },
    ],
  },
];

export const skills: string[] = [
  'Hardware Troubleshooting',
  'PC Assembly & Upgrades',
  'Network Troubleshooting & Infrastructure',
  'Linux Network Monitoring',
  'Windows & Ubuntu Linux',
  'Ticket Triage & SLA Management',
  'Remote Support (AnyDesk)',
  'Printer & Peripherals',
  'End-User Support',
  'Documentation',
];

export const tools: ToolItem[] = [
  {
    name: 'Google Antigravity',
    icon: '/images/antigravity-icon.svg',
    alt: 'Google Antigravity icon',
  },
];

export const education: EducationItem[] = [
  {
    degree: 'BS Information Technology',
    school: 'Rizal Technological University, Boni',
    period: '2022 – 2026',
    photos: [
      {
        id: 'edu-rtu-grad',
        label: 'Graduation',
        caption: 'BS Information Technology — Graduation Portrait (2026)',
        image: '/images/edu-rtu-grad.jpg',
        alt: 'Melo Ervy Garcia graduation portrait at Rizal Technological University',
        width: 1065,
        height: 1600,
      },
      {
        id: 'edu-rtu-cumlaude',
        label: 'Cum Laude',
        caption: 'Cum Laude Recognition — RTU ICS Batch 2025–2026',
        image: '/images/edu-rtu-cumlaude.jpg',
        alt: 'Cum Laude recognition banner for Melo Ervy Garcia, BS IT Batch 2025-2026',
        width: 1080,
        height: 1080,
      },
    ],
  },
  {
    degree: 'TVL — ICT Strand',
    school: 'Arellano University, Pasig',
    period: '2019 – 2021',
    photos: [
      {
        id: 'edu-shs-cert',
        label: 'Honors',
        caption: 'SHS w/ Honors SY 2019-2021',
        image: '/images/edu-shs-cert.jpg',
        alt: 'Melo Ervy Garcia holding Arellano University Academic Excellence certificate and medal',
        width: 1200,
        height: 1600,
      },
      {
        id: 'edu-shs-grad',
        label: 'SHS ICT',
        caption: 'Arellano University — Senior High School ICT Graduation (2021)',
        image: '/images/edu-shs-grad.jpg',
        alt: 'Melo Ervy Garcia Arellano University Senior High School ICT graduation graphic',
        width: 1400,
        height: 791,
        cardRatio: '1/1',
      },
    ],
  },
];

export const awards: AwardItem[] = [
  {
    title: '1st Runner-up',
    event: 'Techedify AI Pitching Contest',
    year: '2024',
  },
  {
    title: 'Awardee',
    event: 'AppCon Mobile App Development Contest',
    year: '2023',
  },
];
