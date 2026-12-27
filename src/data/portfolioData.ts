export type SectionId =
  | 'about'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'education'
  | 'contact';

export interface NavItem {
  id: SectionId;
  index: string;
  label: string;
  subtitle: string;
  accent: 'lime' | 'ember' | 'chrome';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  technologies?: string[];
  status: string;
  statusTone: 'lime' | 'ember' | 'chrome';
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  highlights?: string[];
  note?: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  organization: string;
  role: string;
  summary: string;
  details: string[];
  focusLabel: string;
  accent: 'lime' | 'ember' | 'chrome';
}

export interface SkillGroup {
  id: 'technical' | 'professional' | 'tools';
  label: string;
  description: string;
  items: { name: string; qualifier?: string }[];
  accent: 'lime' | 'ember' | 'chrome';
}

export interface NoteItem {
  id: string;
  index: string;
  category: string;
  title: string;
  excerpt: string;
  body: string[];
}

export interface CurrentlyItem {
  label: string;
  detail: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Manvi Jain',
    upperName: 'MANVI JAIN',
    location: 'INDIA',
    portraitPath: '/assets/aistudio/photo_58ee303c.JPG',
    secondaryPortraitPath: '/assets/aistudio/sidephoto_6ae60f42.JPG',
    headline: 'Curious Mind. Bold Ideas. Real Impact.',
    identity: 'AI Enthusiast | Research | Marketing | Branding',
    availabilityLabel: 'Open to collaborations & meaningful ideas',
    heroTickerWords: [
      'RESEARCH',
      'TECHNOLOGY',
      'CREATIVITY',
      'INNOVATION',
      'BRANDING',
    ],
    heroBio: [
      "I'm a curious and driven individual with a strong interest in Artificial Intelligence, research, marketing and brand development. I enjoy exploring real-world challenges, understanding people's needs and turning ideas into meaningful solutions.",
      "I believe good innovation starts with asking the right questions. Whether it's researching an opportunity, developing a brand or building technology-driven projects, I enjoy connecting creativity with practical problem-solving.",
    ],
    aboutBio: [
      "I'm a curious and driven individual with a strong interest in Artificial Intelligence, research, marketing and brand development.",
      'I enjoy understanding how people think, identifying everyday challenges and exploring ways technology and creativity can make things better.',
      'From researching opportunities and developing brands to experimenting with technology-driven projects, I enjoy turning ideas into meaningful solutions.',
      "I'm constantly learning, experimenting and looking for opportunities to create something impactful.",
    ],
    aboutPillars: [
      {
        index: '01',
        title: 'Question First',
        body: 'Good innovation begins by listening closely and asking the right questions before jumping to solutions.',
      },
      {
        index: '02',
        title: 'Connect Disciplines',
        body: 'Where artificial intelligence, human insight, marketing, and brand thinking meet real-world execution.',
      },
      {
        index: '03',
        title: 'Build to Learn',
        body: 'Turning research and curiosity into tangible digital projects through continuous experimentation.',
      },
    ],
  },

  navItems: [
    {
      id: 'about',
      index: '01',
      label: 'ABOUT',
      subtitle: 'Curiosity, thinking & direction',
      accent: 'lime',
    },
    {
      id: 'projects',
      index: '02',
      label: 'PROJECTS',
      subtitle: 'Selected digital experiments',
      accent: 'chrome',
    },
    {
      id: 'experience',
      index: '03',
      label: 'EXPERIENCE',
      subtitle: 'Operations, events & research',
      accent: 'ember',
    },
    {
      id: 'skills',
      index: '04',
      label: 'SKILLS',
      subtitle: 'Technical, strategic & creative tools',
      accent: 'lime',
    },
    {
      id: 'education',
      index: '05',
      label: 'EDUCATION',
      subtitle: 'Academic foundation · 2026–2030',
      accent: 'chrome',
    },
    {
      id: 'contact',
      index: '06',
      label: 'CONTACT',
      subtitle: 'Start a conversation',
      accent: 'ember',
    },
  ] as NavItem[],

  projects: [
    {
      id: 'ordexa',
      index: '01',
      title: 'ORDEXA',
      tagline: 'Document to WhatsApp messaging & workflow studio',
      description:
        "A platform I'm developing to solve real-world workflow and document management problems.",
      problem:
        'Managing scattered documents and fragmented everyday workflows slows teams down. Ordexa focuses on bringing structure and clarity to how work and documents move.',
      technologies: ['Firebase', 'Vercel', 'JavaScript'],
      status: 'Deployed / In Development',
      statusTone: 'lime',
      liveUrl: 'https://ordexa-eight.vercel.app/',
      image: '/src/assets/images/project_ordexa_visual_1798391918002.jpg',
      imageAlt:
        'Layered dark obsidian glass planes and brushed chrome sheets accented with electric light representing structured workflow systems',
      accentColor: '#FF5238',
      highlights: [
        'Actively deployed and iterating in development',
        'Focused on practical workflow and document organization',
      ],
    },
    {
      id: 'jain-real-estate',
      index: '02',
      title: 'JAIN REAL ESTATE',
      tagline: 'Property Consultancy & HUDA Experts · Kaithal, Haryana',
      description: 'A digital website project for Jain Real Estate.',
      problem:
        'Establishing a clear, accessible online presence for Jain Real Estate through a dedicated digital website.',
      status: 'Live Website',
      statusTone: 'chrome',
      liveUrl: 'https://jain-real-estate-swart.vercel.app/',
      image: '/src/assets/images/project_realestate_visual_1798391918232.jpg',
      imageAlt:
        'Architectural twilight photograph of a contemporary concrete and glass residence with warm interior glow over calm reflective water',
      accentColor: '#F6F2EA',
      note: 'Technology stack and internal feature specifications are intentionally omitted pending confirmation.',
    },
    {
      id: 'clivio',
      index: '03',
      title: 'CLIVIO',
      tagline: 'AI-powered video clipping & publishing concept',
      description:
        'An AI-powered platform designed to convert long-form video links into multiple short clips or reels, generate captions and automate publishing to YouTube.',
      problem:
        'Repurposing long-form videos into engaging short-form reels with accurate captions and consistent publishing requires hours of repetitive manual effort.',
      status: 'Concept / In Development',
      statusTone: 'ember',
      image: '/src/assets/images/project_clivio_visual_1798391918545.jpg',
      imageAlt:
        'Translucent dark film strips and glass prisms refracting silver and warm light rays representing video transformation',
      accentColor: '#E3C48A',
      highlights: [
        'Designed around long-form link to short-clip conversion',
        'Envisions automated captioning and YouTube publishing flow',
      ],
      note: 'Currently in concept and development — no completion claims made.',
    },
  ] as ProjectItem[],

  experiences: [
    {
      id: 'college-fest',
      index: '01',
      organization: 'College Fest',
      role: 'Stall Management',
      focusLabel: 'Operations & Visitor Engagement',
      summary:
        'Led hands-on stall operations during the college fest, connecting directly with visitors to present offerings and support live sales.',
      details: [
        'Stall operations.',
        'Welcoming and interacting with visitors.',
        'Explaining offerings.',
        'Customer interaction and sales.',
      ],
      accent: 'lime',
    },
    {
      id: 'nykaaland',
      index: '02',
      organization: 'Nykaaland',
      role: 'Zone Manager',
      focusLabel: 'Event Coordination & Crowd Flow',
      summary:
        'Managed on-ground zone readiness, coordinated between brands and teams, and helped keep visitor flow smooth throughout the event.',
      details: [
        'Stall readiness and coordination.',
        'Visitor and crowd management.',
        'Brand coordination.',
        'Supporting smooth event operations.',
      ],
      accent: 'ember',
    },
    {
      id: 'sast',
      index: '03',
      organization: 'SAST',
      role: 'Research Analyst / Member',
      focusLabel: 'Research & Opportunity Exploration',
      summary:
        'Contributed to research initiatives, structured information gathering, and exploratory analysis of emerging opportunities.',
      details: [
        'Research, information gathering and exploring opportunities.',
      ],
      accent: 'chrome',
    },
  ] as ExperienceItem[],

  education: {
    institution: 'Newton School of Technology, Rishihood University',
    degree: 'B.Tech in Computer Science & Artificial Intelligence',
    duration: '2026–2030',
    location: 'India',
    milestones: [
      {
        phase: '2026',
        title: 'Program Commences',
        detail:
          'Beginning undergraduate studies in Computer Science & Artificial Intelligence.',
      },
      {
        phase: 'Focus',
        title: 'Interdisciplinary Exploration',
        detail:
          'Pairing CS & AI foundations with research, marketing, branding, and practical project building.',
      },
      {
        phase: '2030',
        title: 'Expected Graduation',
        detail: 'Completing the four-year B.Tech degree track.',
      },
    ],
  },

  skillGroups: [
    {
      id: 'technical',
      label: 'Technical',
      description: 'Foundational engineering and AI-assisted development capabilities.',
      accent: 'lime',
      items: [
        { name: 'Python', qualifier: 'Beginner' },
        { name: 'AI Tools' },
        { name: 'Firebase' },
        { name: 'Git & GitHub' },
        { name: 'Version Control' },
      ],
    },
    {
      id: 'professional',
      label: 'Professional',
      description: 'People-first communication, brand thinking, and structured problem solving.',
      accent: 'ember',
      items: [
        { name: 'Research' },
        { name: 'Marketing' },
        { name: 'Branding' },
        { name: 'Social Media Management' },
        { name: 'Communication' },
        { name: 'Problem Solving' },
      ],
    },
    {
      id: 'tools',
      label: 'Tools',
      description: 'Everyday creative, research, and AI workspaces.',
      accent: 'chrome',
      items: [
        { name: 'ChatGPT' },
        { name: 'Claude' },
        { name: 'Gemini' },
        { name: 'Canva' },
      ],
    },
  ] as SkillGroup[],

  notes: [
    {
      id: 'asking-questions',
      index: '01',
      category: 'Research & Thinking',
      title: 'Why Asking Better Questions Beats Jumping to Answers',
      excerpt:
        'A brief note on slowing down to understand people’s real friction before picking tools or features.',
      body: [
        'It is tempting to start every project with a feature list or the newest AI tool. In practice, the strongest ideas emerge earlier—when you listen closely to how people actually work and spot where friction quietly piles up.',
        'That question-first habit shapes how I approach research, branding, and digital builds like Ordexa and Clivio.',
      ],
    },
    {
      id: 'live-events',
      index: '02',
      category: 'People & Operations',
      title: 'What Live Crowds Teach You About Communication',
      excerpt:
        'Reflections from stall management and zone coordination at College Fest and Nykaaland.',
      body: [
        'On-ground events leave very little room for overthinking. When visitors arrive quickly, clarity matters more than clever words—welcoming people well, explaining an offering simply, and coordinating calmly behind the scenes keeps the whole experience smooth.',
        'Those moments carry directly into marketing, content creation, and product thinking.',
      ],
    },
    {
      id: 'ai-and-brand',
      index: '03',
      category: 'AI & Branding',
      title: 'Bridging Practical AI With Memorable Brand Voice',
      excerpt:
        'Why technology feels meaningful when paired with human curiosity and clear identity.',
      body: [
        'Tools like ChatGPT, Claude, and Gemini make it faster than ever to explore concepts, draft ideas, and prototype workflows. What makes a project stand out is still human taste—deciding what problem matters and presenting it with clarity and personality.',
      ],
    },
  ] as NoteItem[],

  currentlyExploring: [
    {
      label: 'Building',
      detail: 'Ordexa (Live / Iterating) & Clivio (Concept / Development)',
    },
    {
      label: 'Studying',
      detail: 'B.Tech in Computer Science & Artificial Intelligence · 2026–2030',
    },
    {
      label: 'Exploring',
      detail: 'AI tools, Python fundamentals, research & brand storytelling',
    },
    {
      label: 'Open To',
      detail: 'Creative collaborations, research projects & learning opportunities',
    },
  ] as CurrentlyItem[],

  hobbies: [
    'Skating',
    'Roll Ball',
    'Content Creation',
    'Exploring AI Tools',
    'Researching',
  ],

  interests: [
    'Artificial Intelligence',
    'Entrepreneurship',
    'Technology',
    'Brand Development',
    'Innovation',
  ],

  strengths: [
    'Creativity',
    'Quick Learning',
    'Teamwork',
    'Time Management',
    'Adaptability',
  ],

  contact: {
    headline: "Have an idea? Let's make it happen.",
    email: 'i.m.manvijain25@gmail.com',
    phone: '+91 98120 12051',
    phoneHref: 'tel:+919812012051' as string | null,
    github: 'github.com/manvijain25',
    githubHref: 'https://github.com/manvijain25' as string | null,
    linkedin: 'linkedin.com/in/manvi-jain-00b289449',
    linkedinHref: 'https://www.linkedin.com/in/manvi-jain-00b289449/' as string | null,
    // Optional: paste a Formspree or Web3Forms HTTPS endpoint to send messages directly in-page.
    formEndpoint: null as string | null,
  },
};
