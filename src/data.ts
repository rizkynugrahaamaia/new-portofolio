const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
export const asset = (path: string) => `${base}${path}`;

export const profile = {
  name: 'Rizky Nugraha Amaia',
  role: 'Full Stack Web Developer',
  location: 'Makassar, Indonesia',
  email: 'kikiamaia1994@gmail.com',
  phoneDisplay: '0852 4255 8379',
  whatsapp:
    'https://wa.me/6285242558379?text=' +
    encodeURIComponent('Hi Rizky, I saw your portfolio and would like to discuss a project.'),
  linkedin: 'https://www.linkedin.com/in/rizkyna2703/',
  github: 'https://github.com/rizkynugrahaamaia',
  cv: asset('professional-cv.pdf'),
  photo: asset('myprofile.jpg'),
};

export type Experience = {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  points?: string[];
};

export const experiences: Experience[] = [
  {
    role: 'Full Stack Web Developer',
    company: 'PT Bahana Cipta Technology',
    type: 'Full-time',
    period: 'Oct 2026 – Present',
    location: 'Makassar · On-site',
    points: [
      'Building a container-terminal gate-out system end to end: QR gate scanning, transactions, payment confirmation and admin reporting.',
      'Working across a TanStack Start frontend and a customised PocketBase (Go) backend with real-time updates.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'BSS Parking',
    type: 'Full-time',
    period: 'Feb 2026 – Sep 2026',
    location: 'Makassar · On-site',
    points: [
      'Developed the off-street parking dashboard: tariff settings, membership packages, location settings and database backup.',
      'Refactored shared table components into a reusable data-table used across the dashboard.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Pijar Indonesia',
    type: 'Contract',
    period: 'Feb 2023 – Oct 2024',
    location: 'Jakarta · Remote',
  },
  {
    role: 'Frontend Developer',
    company: 'PT Xsis Mitra Utama',
    type: 'Contract',
    period: 'Dec 2019 – Feb 2023',
    location: 'Jakarta · Hybrid',
  },
  {
    role: 'Back End Developer',
    company: 'PT Digital Niaga Solusindo',
    type: 'Contract',
    period: 'Apr 2019 – Jun 2019',
    location: 'Tangerang · On-site',
  },
];

export type Project = {
  title: string;
  tagline: string;
  description: string;
  image?: string;
  stack: string[];
  live?: string;
  source?: string;
  context?: string;
};

export const featuredProjects: Project[] = [
  {
    title: 'Container Gate-Out System',
    tagline: 'Terminal operations · Bahana Cipta Technology',
    description:
      'Gate-out platform for a container terminal. Officers scan QR codes at the gate, confirm transactions and payments, and admins monitor activity in real time and export PDF / Excel reports.',
    stack: ['TanStack Start', 'React 19', 'oRPC', 'PocketBase (Go)', 'Supabase', 'Pusher'],
    context: 'Company project',
  },
  {
    title: 'Jadwal Pelayanan',
    tagline: 'Worship band scheduling for a church',
    description:
      'Coordinators build a monthly schedule on a board with auto-fill and conflict warnings. Musicians confirm attendance, request swaps and receive push notifications on their phones. In daily use by the congregation.',
    image: asset('projects/jadwal-pelayanan.webp'),
    stack: ['TanStack Start', 'React 19', 'PocketBase', 'Web Push', 'Tailwind CSS'],
    live: 'https://worship.konasgkii.com',
  },
  {
    title: 'Konas Dashboard',
    tagline: 'Event registration & attendance',
    description:
      'Platform for participant registration, QR attendance scanning, voting and real-time monitoring for formal and non-formal events.',
    image: asset('projects/konas.webp'),
    stack: ['React', 'React Query', 'Tailwind CSS', 'Express', 'Sequelize'],
    live: 'https://konas-web.vercel.app/login',
    source: 'https://github.com/rizkynugrahaamaia/konas-web',
  },
  {
    title: 'GKII Tamalanrea',
    tagline: 'Church website & building-fund campaign',
    description:
      'Bilingual (ID / EN) church website with history, gallery and articles, plus a donation campaign for the new church building and an admin area to manage content.',
    image: asset('projects/gkii-tamalanrea.webp'),
    stack: ['Next.js', 'TypeScript', 'next-intl', 'NextAuth', 'Tailwind CSS'],
  },
];

export const moreProjects: Project[] = [
  {
    title: "Pa'ssura",
    tagline: 'Digital wedding invitations for Toraja ceremonies',
    description:
      'Invitation platform with themed templates, an invitation editor, RSVP and guest-wish dashboard, and online ordering.',
    image: asset('projects/passura.webp'),
    stack: ['TanStack Start', 'PocketBase', 'Tailwind CSS'],
  },
  {
    title: 'Cahaya Timur',
    tagline: 'Company website for a coachbuilder',
    description:
      'Company profile for a Makassar bus, minibus and mining-vehicle body builder, with services, portfolio and WhatsApp enquiries.',
    image: asset('projects/cahaya-timur.webp'),
    stack: ['Next.js', 'TypeScript', 'Material UI'],
    live: 'https://cahaya-timur.vercel.app/',
    source: 'https://github.com/rizkynugrahaamaia/cahaya-timur',
  },
  {
    title: 'Product Showcase',
    tagline: 'Product landing page',
    description: 'Landing page presenting a product’s features, benefits and visuals to engage potential customers.',
    image: asset('projects/product-showcase.webp'),
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    live: 'https://korea-portofolio.vercel.app/',
    source: 'https://github.com/rizkynugrahaamaia/korea-portofolio',
  },
];

export const skillGroups = [
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'TanStack Start', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Material UI', 'React Query'],
  },
  {
    title: 'Backend & Data',
    items: ['Node.js', 'Express', 'PocketBase', 'Supabase', 'Sequelize', 'REST / oRPC', 'Web Push'],
  },
  {
    title: 'Tools & Delivery',
    items: ['Git & GitHub', 'Vite', 'Vercel', 'Linux VPS deploy', 'Responsive UI', 'SEO basics'],
  },
];
