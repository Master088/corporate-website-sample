import type { Service, TeamMember, Project, Testimonial, ProcessStep, BlogPost, Stat, NavItem } from '../types';

export const navItems: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Insights', href: '#insights' },
];

export const stats: Stat[] = [
  { value: 26, suffix: '+', label: 'Years of Excellence' },
  { value: 340, suffix: '+', label: 'Clients Transformed' },
  { value: 48, suffix: 'B', label: 'Value Created ($)' },
  { value: 94, suffix: '%', label: 'Client Retention' },
];

export const services: Service[] = [
  {
    id: 1,
    num: '01',
    icon: '◈',
    name: 'Strategy & Consulting',
    desc: 'We architect transformation at scale — crafting bold strategies that align vision with measurable market impact, delivering clarity in complexity.',
    tags: ['Corporate Strategy', 'Market Entry', 'Turnaround'],
  },
  {
    id: 2,
    num: '02',
    icon: '⬡',
    name: 'Digital Innovation',
    desc: 'From emerging technologies to intelligent systems, we engineer digital products that define categories and disrupt markets before they know it.',
    tags: ['AI Integration', 'Product Design', 'Platform Build'],
  },
  {
    id: 3,
    num: '03',
    icon: '◯',
    name: 'Brand Architecture',
    desc: 'We build brands that command attention and inspire loyalty — from foundational identity to living systems that evolve with your ambition.',
    tags: ['Identity', 'Brand System', 'Communications'],
  },
  {
    id: 4,
    num: '04',
    icon: '▣',
    name: 'Growth Engineering',
    desc: 'Data-driven growth built on deep audience insight, conversion science, and relentless optimization across every touchpoint in the funnel.',
    tags: ['Demand Gen', 'Conversion', 'Analytics'],
  },
  {
    id: 5,
    num: '05',
    icon: '⬟',
    name: 'Experience Design',
    desc: 'Human-centered design at the intersection of beauty and function — creating experiences that feel inevitable, memorable, and profoundly human.',
    tags: ['UX Research', 'Interface Design', 'Prototyping'],
  },
  {
    id: 6,
    num: '06',
    icon: '◇',
    name: 'M&A Advisory',
    desc: 'Strategic guidance through complex transactions — identifying value, structuring deals, and executing with precision to accelerate your growth trajectory.',
    tags: ['Due Diligence', 'Deal Structuring', 'Integration'],
  },
];

export const team: TeamMember[] = [
  {
    id: 1,
    initials: 'AV',
    name: 'Alexander Voss',
    role: 'Chief Executive Officer',
    bio: 'Former McKinsey partner with 20+ years reshaping Fortune 500 strategies across three continents.',
  },
  {
    id: 2,
    initials: 'SR',
    name: 'Sophia Reinholt',
    role: 'Chief Strategy Officer',
    bio: 'PhD in behavioral economics. Architect of our proprietary transformation methodology used globally.',
  },
  {
    id: 3,
    initials: 'MK',
    name: 'Marcus Kai',
    role: 'Chief Technology Officer',
    bio: 'Built engineering teams at Google and Stripe before co-founding two successful AI ventures.',
  },
  {
    id: 4,
    initials: 'LB',
    name: 'Léa Beaumont',
    role: 'Creative Director',
    bio: 'Award-winning designer with work exhibited at MoMA and in collections across 12 countries.',
  },
];

export const projects: Project[] = [
  {
    id: 1,
    category: 'Digital Transformation',
    title: 'Meridian Capital Platform',
    year: '2024',
    outcome: '+340% revenue in 18 months',
    color: '#111827',
    accentColor: 'rgba(201,168,76,0.12)',
  },
  {
    id: 2,
    category: 'Brand Architecture',
    title: 'Solis Global Rebrand',
    year: '2024',
    outcome: '3 new markets entered',
    color: '#0f1520',
    accentColor: 'rgba(201,168,76,0.09)',
  },
  {
    id: 3,
    category: 'Growth Engineering',
    title: 'Lumière Expansion Strategy',
    year: '2023',
    outcome: '$2.4B valuation growth',
    color: '#1a0f0f',
    accentColor: 'rgba(201,168,76,0.10)',
  },
  {
    id: 4,
    category: 'Strategy & Consulting',
    title: 'Quantum Shift Initiative',
    year: '2023',
    outcome: '94% execution velocity',
    color: '#0a1510',
    accentColor: 'rgba(201,168,76,0.08)',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Axiom didn't just consult — they fundamentally reshaped how we think about growth. The results speak for themselves: 340% revenue increase in 18 months.",
    author: 'James Whitfield',
    title: 'CEO',
    company: 'Meridian Capital',
  },
  {
    id: 2,
    quote: 'Working with Axiom was transformative. Their depth of insight and relentless execution gave us the confidence to enter three new markets simultaneously.',
    author: 'Priya Nair',
    title: 'Chief Strategy Officer',
    company: 'Solis Technologies',
  },
  {
    id: 3,
    quote: 'The brand architecture they built has become our most valuable asset. Clients and investors notice the difference immediately. A remarkable team.',
    author: 'François Delacroix',
    title: 'Founder',
    company: 'Lumière Group',
  },
];

export const processSteps: ProcessStep[] = [
  {
    num: '01',
    name: 'Discovery',
    desc: 'We immerse ourselves in your business — understanding goals, challenges, competitive landscape, and the humans at the heart of it all.',
  },
  {
    num: '02',
    name: 'Strategy',
    desc: 'From insight emerges direction. We define the strategic north star and the precise roadmap to reach it, with clarity and conviction.',
  },
  {
    num: '03',
    name: 'Execution',
    desc: 'Strategy without execution is fiction. Our embedded teams work alongside yours to bring the vision to life with rigor and speed.',
  },
  {
    num: '04',
    name: 'Measurement',
    desc: 'We establish clear metrics from day one and relentlessly optimize. Every decision is data-informed, every outcome is accountable.',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    category: 'Strategy',
    title: 'The New Logic of Corporate Transformation',
    date: 'Nov 2024',
    readTime: '8 min read',
    excerpt: 'Why the old playbooks fail and what a modern transformation actually looks like in practice.',
  },
  {
    id: 2,
    category: 'Innovation',
    title: 'Beyond AI Hype: What Actually Moves the Needle',
    date: 'Oct 2024',
    readTime: '6 min read',
    excerpt: 'Separating signal from noise in enterprise AI adoption — a framework for meaningful implementation.',
  },
  {
    id: 3,
    category: 'Growth',
    title: 'Engineering Compounding Growth in Mature Markets',
    date: 'Sep 2024',
    readTime: '10 min read',
    excerpt: 'How the fastest-growing companies in established industries are rewriting the rules of growth.',
  },
];

export const clients: string[] = [
  'Meridian', 'Solis Corp', 'Lumière', 'Quantum', 'Vertex Co',
  'Arcane', 'Helios', 'NovaTech', 'Meridian', 'Solis Corp', 'Lumière', 'Quantum',
];
