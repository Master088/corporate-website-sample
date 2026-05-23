export interface Service {
  id: number;
  num: string;
  icon: string;
  name: string;
  desc: string;
  tags: string[];
}

export interface TeamMember {
  id: number;
  initials: string;
  name: string;
  role: string;
  bio: string;
}

export interface Project {
  id: number;
  category: string;
  title: string;
  year: string;
  outcome: string;
  color: string;
  accentColor: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  title: string;
  company: string;
}

export interface ProcessStep {
  num: string;
  name: string;
  desc: string;
}

export interface BlogPost {
  id: number;
  category: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
}
