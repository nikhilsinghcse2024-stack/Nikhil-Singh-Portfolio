// ============================================================================
// EDITABLE PORTFOLIO CONTENT
// Update any text, links, or placeholders in this single file.
// ============================================================================

export type PastelTone = 'peach' | 'lavender' | 'mint' | 'butter';

export interface NavItem {
  label: string;
  href: string;
}

export interface ImpactStat {
  id: string;
  index: string;
  value: number;
  suffix: string;
  label: string;
  caption: string;
}

export interface ExperienceItem {
  id: string;
  dateRange: string;
  company: string;
  subline: string;
  role: string;
  summary: string;
  bullets: string[];
  link?: {
    label: string;
    url: string;
  };
}

export interface SkillGroup {
  id: string;
  label: string;
  title: string;
  description: string;
  items: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  indexLabel: string;
  date: string;
  readTime: string;
  title: string;
  summary: string;
  paragraphs: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  tag: 'PROJECT' | 'VENTURE';
  name: string;
  description: string;
  chips: string[];
  liveUrl: string | null;
  // PLACEHOLDER: Add a path like "/screenshots/sawaari.png" when ready.
  screenshotPlaceholder: string;
}

export interface SiteContent {
  brandName: string;
  navLinks: NavItem[];
  hero: {
    locationEyebrow: string;
    headlineLines: string[];
    intro: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    ghostText: string;
  };
  tickerKeywords: string[];
  about: {
    heading: string;
    subtitle: string;
    label: string;
    leadHeading: string;
    paragraph: string;
    highlightedPhrases: string[];
    infoCells: Array<{
      label: string;
      value: string;
    }>;
  };
  impact: {
    heading: string;
    subtitle: string;
    stats: ImpactStat[];
  };
  experience: {
    heading: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  skills: {
    heading: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  blog: {
    heading: string;
    subtitle: string;
    posts: BlogPost[];
  };
  projects: {
    heading: string;
    subtitle: string;
    items: ProjectItem[];
  };
  contact: {
    heading: string;
    subtitle: string;
    email: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappDisplay: string;
    whatsappHref: string;
    location: string;
    socials: Array<{
      label: string;
      handle: string;
      url: string | null;
      placeholderNote?: string;
    }>;
  };
  footer: {
    copyright: string;
    backToTopLabel: string;
  };
}

export const SITE_CONTENT: SiteContent = {
  brandName: 'NIKHIL SINGH',
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    locationEyebrow: 'AGRA, INDIA · B.TECH CSE · FOUNDER',
    headlineLines: [
      'Full-Stack Web Developer',
      'AI Automation',
      'Influencer Marketing',
    ],
    intro:
      "I'm Nikhil. I build things for the Web, Grow brands online and care about getting the details right.",
    primaryCta: { label: 'See my projects', href: '#projects' },
    secondaryCta: {
      label: 'View résumé',
      href: '/assets/aistudio/Resume___Mr.Nikhil_Singh_12ef9d99.pdf',
    },
    ghostText: 'BUILD SHIP GROW',
  },

  tickerKeywords: [
    'FULL-STACK WEB',
    'AI AUTOMATION',
    'INFLUENCER MARKETING',
    'BRAND STRATEGY',
    'COMMUNITY BUILDING',
    'UI/UX DESIGN',
    'CRM & ANALYTICS',
  ],

  about: {
    heading: 'ABOUT',
    subtitle: 'A student, a founder and a builder from Agra.',
    label: '01 / WHO I AM',
    leadHeading: 'Building products and brands people actually use.',
    paragraph:
      "I'm Nikhil, a Computer Science student from Agra who likes building things from scratch and watching people use them. I'm drawn to the space where code, design and marketing meet, because a good product still needs the right story to reach people.",
    highlightedPhrases: [
      'building things from scratch',
      'code, design and marketing',
    ],
    infoCells: [
      { label: 'EDUCATION', value: 'B.Tech CSE (Core), 5th semester' },
      { label: 'UNIVERSITY', value: 'Sharda University, Agra' },
      { label: 'BASED IN', value: 'Agra, India' },
      {
        label: 'CURRENTLY',
        value: "Building Upscale Creators Co. , Bottle's up, Sawaari and Karen Ai.",
      },
    ],
  },

  impact: {
    heading: 'IMPACT',
    subtitle: "Numbers from the communities and brands I've built.",
    stats: [
      {
        id: 'reach',
        index: '01',
        value: 13,
        suffix: 'L+',
        label: 'Community reach',
        caption: 'Shardagram Agra, Instagram',
      },
      {
        id: 'interactions',
        index: '02',
        value: 40,
        suffix: 'K+',
        label: 'Interactions',
        caption: 'Shardagram Agra, Instagram',
      },
      {
        id: 'creators',
        index: '03',
        value: 26,
        suffix: '+',
        label: 'Creators onboarded',
        caption: 'Upscale Creators Co.',
      },
      {
        id: 'brands',
        index: '04',
        value: 30,
        suffix: '+',
        label: 'Brands served',
        caption: "Bottle's Up, Agra",
      },
    ],
  },

  experience: {
    heading: 'EXPERIENCE',
    subtitle: 'The teams, communities and brands that taught me the most.',
    items: [
      {
        id: 'upscale',
        dateRange: 'JAN 2026 - PRESENT',
        company: 'Upscale Creators Co.',
        subline: 'Agra · Noida · Delhi',
        role: 'Founder',
        summary: 'Influencer marketing agency and creative growth studio.',
        bullets: [
          'Onboarded 26+ creators into the agency network.',
          'Run creator campaigns, branding, websites and digital growth for client brands.',
        ],
        link: {
          label: 'Visit site',
          url: 'https://upscalecreatorsco.lovable.app',
        },
      },
      {
        id: 'bottles-up',
        dateRange: 'JUL 2026 - PRESENT',
        company: "Bottle's Up",
        subline: 'Agra',
        role: 'Co-founder',
        summary: 'Custom-label water bottle brand.',
        bullets: [
          "Supply water bottles carrying each client's own label and branding to 30+ big brands in Agra, including Bhagat Halwai, Mahendra's Institute and Namaste Chai.",
          'Lead branding, website, marketing strategy and customer experience.',
        ],
        link: {
          label: 'Visit site',
          url: 'https://bottlesup.lovable.app',
        },
      },
      {
        id: 'shardagram',
        dateRange: 'SEP 2026 - PRESENT',
        company: 'Shardagram Agra',
        subline: 'Sharda University Agra · Community',
        role: 'Founder',
        summary: 'Instagram Community of Sharda University, Agra (@shardagram.agra).',
        bullets: [
          'Grew the community to 13 lakh+ reach and 40K+ interactions.',
          'Create reels, stories and posts that drive student engagement and event awareness.',
          'Monetize the page through paid collaborations with brands and event organisers.',
        ],
      },
    ],
  },

  skills: {
    heading: 'SKILLS',
    subtitle: "Skills I've put to work in real projects, not just certificates.",
    groups: [
      {
        id: 'build',
        label: 'BUILD',
        title: 'Software & design',
        description: 'From idea to a live product students actually use.',
        items: ['Software Engineering', 'Full-stack Web Development', 'UI/UX Design'],
      },
      {
        id: 'ai-systems',
        label: 'AI & SYSTEMS',
        title: 'AI & automation',
        description: 'Assistants, automation and the dashboards behind them.',
        items: ['AI and Automation', 'CRM and Analytics'],
      },
      {
        id: 'grow',
        label: 'GROW',
        title: 'Marketing & brand',
        description: 'Creators, communities and brands that people remember.',
        items: [
          'Influencer Marketing',
          'Brand Strategy',
          'Community Building',
          'Social Media Growth',
        ],
      },
    ],
  },

  blog: {
    heading: 'BLOG',
    subtitle: 'Notes from building things between lectures.',
    posts: [
      {
        id: 'post-01',
        slug: 'sawaari-campus-rides',
        indexLabel: 'POST / 01',
        date: '20 Nov 2026',
        readTime: '2 min read',
        title: 'Why I built a ride-sharing app only for my campus',
        summary:
          'Sawaari started with one daily problem: getting to college. Here is why I limited it to one campus and one community.',
        paragraphs: [
          'Every morning, students travel the same routes to campus, and many seats go empty. Sawaari lets students publish and book rides on bikes, scooters and cars.',
          'I limited sign-in to university email accounts, so every ride stays inside a community people already trust.',
          "The lesson: don't start by building for everyone. Start with one community and one daily problem, and make it work properly before you grow.",
        ],
      },
      {
        id: 'post-02',
        slug: 'creator-agency-systems',
        indexLabel: 'POST / 02',
        date: '05 Nov 2026',
        readTime: '2 min read',
        title: 'Running a creator agency: systems beat hustle',
        summary:
          "Onboarding 26+ creators taught me that clarity scales and chaos doesn't. How clear briefs and simple systems keep campaigns on track.",
        paragraphs: [
          "A creator network is easy to start and hard to run. At Upscale Creators Co., every campaign begins with the brand's goal, then the right creators, then a simple plan with clear deliverables.",
          'Creators perform better when they know exactly what is expected, and brands trust you more when updates are on time. Good systems matter more than big promises.',
        ],
      },
      {
        id: 'post-03',
        slug: 'student-community-reach',
        indexLabel: 'POST / 03',
        date: '22 Oct 2026',
        readTime: '2 min read',
        title: 'What 13 lakh reach taught me about student communities',
        summary:
          'Real students, steady reels and one rule: be useful first. What 13 lakh+ reach and 40K+ interactions taught me.',
        paragraphs: [
          'Shardagram Agra grew to 13 lakh+ reach and 40K+ interactions by staying close to what students actually care about: events, updates and campus life.',
          'Three things worked. Post consistently, make reels that feel like students made them, and only partner with brands students would genuinely use. Reach gets attention, but trust is what keeps a community coming back.',
        ],
      },
      {
        id: 'post-04',
        slug: 'custom-label-bottles-branding',
        indexLabel: 'POST / 04',
        date: '08 Oct 2026',
        readTime: '2 min read',
        title: 'Why custom-label bottles make small brands look big',
        summary:
          'The best branding sits on things customers touch every day. How a simple label turns a water bottle into a small billboard.',
        paragraphs: [
          "At Bottle's Up, every bottle carries the client's own label and branding. For a restaurant, institute or cafe, the bottle becomes a small billboard on every table. Customers see your brand, not a generic bottle.",
          'We supply 30+ brands in Agra, and the pattern is clear: small, everyday details build a premium feel faster than big promises.',
        ],
      },
      {
        id: 'post-05',
        slug: 'karen-ai-roadmaps',
        indexLabel: 'POST / 05',
        date: '15 Sept 2026',
        readTime: '2 min read',
        title: "Why I'm building Karen AI: roadmaps beat to-do lists",
        summary:
          'An assistant should plan your goals, not just list your tasks. The idea behind Karen AI: goal, roadmap, daily schedule.',
        paragraphs: [
          "Most to-do apps list tasks but never tell you what matters. I'm building Karen AI to support your whole day: it plans your schedule, helps generate leads for whatever you are chasing, and turns any goal into a roadmap.",
          "The idea is simple: goal, then roadmap, then daily schedule. I'm learning from it every week as a student who also runs ventures.",
        ],
      },
    ],
  },

  projects: {
    heading: 'PROJECTS',
    subtitle: "Products and ventures I've built from scratch.",
    items: [
      {
        id: 'sawaari',
        number: '01',
        tag: 'PROJECT',
        name: 'Sawaari',
        description:
          'A live campus ride-sharing app that Sharda University students use daily. Publish and book rides on bikes, scooters and cars.',
        chips: ['Ride sharing', 'Bikes · Scooters · Cars', 'University email login'],
        // PLACEHOLDER: Add live Sawaari URL when you want to link it publicly.
        liveUrl: null,
        screenshotPlaceholder: 'Project screenshot — add image path in content.ts',
      },
      {
        id: 'karen-ai',
        number: '02',
        tag: 'PROJECT',
        name: 'Karen AI',
        description:
          'An AI assistant for your whole day: it plans your schedule, generates leads and turns any goal into a roadmap.',
        chips: ['AI assistant', 'Roadmaps', 'Lead generation'],
        // PLACEHOLDER: Add live Karen AI URL when ready.
        liveUrl: null,
        screenshotPlaceholder: 'Project screenshot — add image path in content.ts',
      },
      {
        id: 'upscale-venture',
        number: '03',
        tag: 'VENTURE',
        name: 'Upscale Creators Co.',
        description:
          'Influencer marketing agency and creative growth studio with 26+ creators onboarded.',
        chips: ['Influencer marketing', 'Branding', 'Websites'],
        liveUrl: 'https://upscalecreatorsco.lovable.app',
        screenshotPlaceholder: 'Project screenshot — add image path in content.ts',
      },
      {
        id: 'bottles-up-venture',
        number: '04',
        tag: 'VENTURE',
        name: "Bottle's Up",
        description:
          "Custom-label water bottles supplied to 30+ big brands in Agra, each with the client's own branding.",
        chips: ['Custom labels', 'Private label', '30+ brands'],
        liveUrl: 'https://bottlesup.lovable.app',
        screenshotPlaceholder: 'Project screenshot — add image path in content.ts',
      },
    ],
  },

  contact: {
    heading: 'GET IN TOUCH',
    subtitle: 'Open to product collaborations, brand campaigns, and conversations.',
    email: 'mr.nikhil0988@gmail.com',
    phoneDisplay: '+91-9217415104',
    phoneHref: 'tel:+919217415104',
    whatsappDisplay: '+91-8630950759',
    whatsappHref: 'https://wa.me/918630950759',
    location: 'Agra, India',
    socials: [
      {
        label: 'Instagram',
        handle: '@shardagram.agra',
        url: 'https://instagram.com/shardagram.agra',
      },
      {
        // PLACEHOLDER: Replace url: null with your LinkedIn URL (e.g. "https://linkedin.com/in/...")
        label: 'LinkedIn',
        handle: 'Add LinkedIn URL in content.ts',
        url: null,
        placeholderNote: 'Placeholder',
      },
    ],
  },

  footer: {
    copyright: '© 2026 Nikhil Singh · Agra, India',
    backToTopLabel: 'BACK TO TOP ↑',
  },
};
