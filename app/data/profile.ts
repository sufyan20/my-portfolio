// All the text on the site lives here. Edit this file to change the content.

export const profile = {
  name: 'Sufyan Sharif',
  role: 'Full-Stack Developer · AI Integration',
  intro:
    'I’m a full-stack developer with 7+ years of experience building web applications, SaaS products and APIs for clients in Switzerland and Germany, from the first line of code to deployment on the server, with domains and SSL set up. My deepest expertise is marketing software: for 5 years I have helped build myls.ch, where I design the APIs, the platform integrations and the AI features.',
  location: 'Croatia · working remotely (digital nomad)',
  timezone: 'CET (UTC+1)',
  availability: 'Open to remote projects and full-time roles',
  photo: '/sufyan.jpg',
  email: 'writetosufyan@gmail.com',
  whatsapp: {
    display: '+385 95 887 3992',
    url: 'https://wa.me/385958873992',
  },
  // Words that rotate in the hero headline.
  rotatingWords: ['web applications', 'SaaS platforms', 'AI-powered tools', 'marketing software'],
  links: {
    github: 'https://github.com/sufyan20',
    linkedin: '', // add your LinkedIn URL here; the button stays hidden while empty
  },
  cv: '', // e.g. '/sufyan-sharif-cv.pdf' after you put the file in /public
}

// value is the number that counts up; suffix is shown after it.
export const stats = [
  { value: 7, suffix: '+', label: 'years as a full-stack developer' },
  { value: 5, suffix: '', label: 'years on myls.ch' },
  { value: 12, suffix: '+', label: 'platform APIs integrated' },
  { value: 4000, suffix: '+', label: 'commits shipped at myls' },
]

// Shown in the moving strip under the hero.
export const platforms = [
  'Google Business Profile', 'Apple Business Connect', 'Facebook', 'Instagram', 'TikTok',
  'LinkedIn', 'X (Twitter)', 'Threads', 'Bing Places', 'TripAdvisor', 'WordPress', 'OpenAI', 'Google Gemini',
]

// `featured: true` marks the specialty card.
export const services = [
  {
    icon: 'layers',
    title: 'Web apps & SaaS',
    text: 'Complete products from idea to launch: customer apps, admin panels, multi-tenant and white-label SaaS, with clean Laravel backends and fast Nuxt/Vue frontends.',
  },
  {
    icon: 'plug',
    title: 'APIs & integrations',
    text: 'REST APIs, OAuth, webhooks, queues and background jobs, and reliable sync with third-party services such as Google, Apple, Meta, TikTok and LinkedIn.',
  },
  {
    icon: 'sparkles',
    title: 'AI integration',
    text: 'OpenAI and Gemini built into real products: AI audits, smart replies, content drafts and assistants, with usage tracking and cost control.',
  },
  {
    icon: 'megaphone',
    title: 'Marketing platforms',
    featured: true,
    text: 'My specialty: listing sync, social posting, review management and reporting for local businesses and agencies, the way I built them at myls.ch.',
  },
  {
    icon: 'chart',
    title: 'Dashboards & internal tools',
    text: 'Admin control centers, reports and charts, billing and license flows, and the internal tools a growing team needs.',
  },
  {
    icon: 'server',
    title: 'Deployment & hosting',
    text: 'I take your app live: server setup, domains and DNS, SSL certificates, environment config and automatic deployments, so you get a finished product, not just code.',
  },
]

export const caseStudy = {
  name: 'myls.ch',
  company: 'myls AG, Switzerland',
  period: '2022 – today',
  url: 'https://myls.ch',
  screenshot: { src: '/work/myls.webp', width: 1200, height: 750 },
  summary:
    'myls is an all-in-one local marketing platform for Swiss businesses and agencies. It keeps a business’s data in sync across the big directories and maps, publishes social posts, gathers reviews and uses AI to help owners reply and get found. It runs in German, French, Italian and English, and resellers sell it under their own brand.',
  role:
    'Core full-stack developer from the early days to today. I built and maintain large parts of the old and the new backend, the customer app and the admin Control Center, and I lead much of the AI and platform work.',
  modules: [
    { title: 'Listing sync', text: 'Google, Apple, Bing, Facebook, Cylex and more, kept in sync from one profile.' },
    { title: 'Social posting', text: 'Facebook, Instagram, TikTok, LinkedIn, X, Threads, Google and WordPress.' },
    { title: 'Review management', text: 'Google, Facebook and TripAdvisor reviews, AI reply suggestions, review widgets and flyers.' },
    { title: 'AI visibility audit', text: 'Asks OpenAI and Gemini how they see a business and turns it into a clear report.' },
    { title: 'Menus & products', text: 'Menus and product lists, with AI drafts, published to Google.' },
    { title: 'Insights & reports', text: 'Google Business Profile metrics and reports customers can share.' },
    { title: 'White-label resellers', text: 'Agencies run the app on their own domains, with their own icons and branding.' },
    { title: 'Control Center', text: 'Admin app for support, billing, licenses, resellers and system status.' },
  ],
  stack: ['Laravel', 'PHP', 'PostgreSQL', 'MySQL', 'Nuxt 4', 'Vue 3', 'Tailwind CSS', 'Pinia', 'OpenAI', 'Gemini', 'REST & OAuth', 'Queues & cron jobs'],
}

export const experience = [
  {
    role: 'Full-Stack Developer',
    company: 'myls AG (myls.ch)',
    place: 'Switzerland · Remote',
    period: 'Jan 2022 – today',
    points: [
      'Built the integrations with 12+ platforms: OAuth, listing sync, posting and reviews.',
      'Brought AI into the product: visibility audits with OpenAI and Gemini, AI review replies, content and menu drafts.',
      'Helped move the platform from the old Laravel + Vue stack to a new Laravel API and Nuxt 4 apps.',
      'Built white-label support so resellers run the app on their own domains from one deployment.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'projectdocu GmbH (projectdocu.com)',
    place: 'Mülheim an der Ruhr, Germany · Remote',
    period: '', // TODO: add the dates, e.g. 'Mar 2021 – Dec 2022'
    points: [
      'Worked on ProjectDocu, a SaaS platform for construction site documentation used by engineering offices, experts and project managers.',
      'Built features for its web portal, which works together with Android and iOS apps: photo documentation, construction diary, defect lists and PDF reports.',
      'Worked directly with the German client to turn requirements into working features.',
    ],
    url: 'https://projectdocu.com',
    screenshot: { src: '/work/projectdocu.webp', width: 1030, height: 507 },
  },
  {
    role: 'Laravel & Vue/Nuxt.js Developer',
    company: 'Schuja GmbH',
    place: 'Mülheim an der Ruhr, Germany',
    period: 'Aug 2019 – Jan 2022',
    points: [
      'Designed and built new features and modules with Laravel and Vue.js / Nuxt.js.',
      'Worked with cross-functional teams to define, design and deliver features on tight deadlines.',
      'Named Employee of the Month (December 2020) for my work in Vue.js development.',
    ],
  },
]

export const skills = [
  { group: 'Backend', items: ['PHP', 'Laravel', 'REST APIs', 'OAuth 2.0', 'Queues & jobs', 'PostgreSQL', 'MySQL'] },
  { group: 'Frontend', items: ['Vue 3', 'Nuxt 4', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Pinia', 'Chart.js'] },
  { group: 'AI', items: ['OpenAI API', 'Google Gemini', 'Prompt design', 'AI agents & MCP', 'Claude Code'] },
  { group: 'Platforms', items: ['Google Business Profile', 'Apple Business Connect', 'Meta (Facebook & Instagram)', 'TikTok', 'LinkedIn', 'X & Threads'] },
  { group: 'Deployment & DevOps', items: ['Linux servers', 'Domains & DNS', 'SSL certificates', 'CI/CD', 'Vercel', 'Environment & secrets'] },
  { group: 'Tools', items: ['Git', 'GitLab', 'GitHub', 'Vitest', 'PHPUnit', 'Zoho Sprints'] },
]

// From the degree, transcript and certificates in the education PDF.
export const education = {
  degree: 'Master of Computer Science (MCS)',
  focus: 'Software Engineering & Computer Science',
  school: 'Virtual University of Pakistan',
  faculty: 'Faculty of Computer Science and Information Technology',
  period: 'Fall 2017 – Spring 2020',
  awarded: 'Degree conferred February 2021',
  note: 'A 2-year, 72-credit master’s program taught and examined in English, ending with a 6-credit final software project.',
  highlights: [
    { title: 'Software engineering', items: ['Software Engineering I & II', 'Object-Oriented Programming', 'Final Project (CS619)'] },
    { title: 'Computer science core', items: ['Data Structures', 'Fundamentals of Algorithms', 'Theory of Automata', 'Discrete Mathematics'] },
    { title: 'Data & web', items: ['Database Management Systems', 'Data Warehousing', 'Web Design and Development'] },
    { title: 'Systems & AI', items: ['Artificial Intelligence', 'Operating Systems', 'Computer Networks', 'Computer Architecture'] },
  ],
}

export const testimonial = {
  quote:
    'His ability to deliver high-quality, scalable solutions under tight deadlines was truly remarkable.',
  author: 'Schuja Ahmed',
  title: 'Founder & Manager, Schuja GmbH',
}
