export interface TemplateMetadata {
  id: string;
  title: string;
  description: string;
  category: 'Portfolio' | 'SaaS' | 'Agency' | 'Resume' | 'Startup' | 'Personal Branding';
  image: string; // Gradient class configuration
  featured: boolean;
  likes: number;
  componentsCount: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  author: string;
  theme: string;
  tags: string[];
}

export const mockTemplatesMetadata: TemplateMetadata[] = [
  {
    id: 'tpl-saas',
    title: 'Quantum SaaS Platform',
    description: 'A premium layout suited for high-growth SaaS startups. Features glowing velvet accents, custom grids, user quotes, and conversion CTA cards.',
    category: 'SaaS',
    image: 'from-slate-950 via-slate-900 to-violet-950/20',
    featured: true,
    likes: 142,
    componentsCount: 4,
    difficulty: 'Intermediate',
    author: 'SiteNova Core',
    theme: 'Dark Mode - Neon Purple',
    tags: ['SaaS', 'Framer', 'AI', 'Analytics', 'Conversion'],
  },
  {
    id: 'tpl-portfolio',
    title: 'Aether Artist Portfolio',
    description: 'Visual grid layout engineered for digital artists, designers, and creative directors. Focuses on minimal branding and typography.',
    category: 'Portfolio',
    image: 'from-slate-950 via-slate-900 to-fuchsia-950/20',
    featured: false,
    likes: 89,
    componentsCount: 3,
    difficulty: 'Beginner',
    author: 'Voxel Design',
    theme: 'Glassmorphism - Fuchsia Accent',
    tags: ['Portfolio', 'Minimalist', 'Creative', 'Agency', 'Interactive'],
  },
  {
    id: 'tpl-agency',
    title: 'Vanguard Creative Agency',
    description: 'An aggressive, high-converting blueprint layout for digital marketing agencies, SEO consultancies, and developers.',
    category: 'Agency',
    image: 'from-slate-950 via-rose-950/15 to-slate-950',
    featured: true,
    likes: 210,
    componentsCount: 4,
    difficulty: 'Advanced',
    author: 'SiteNova Core',
    theme: 'Crimson Glow - High Contrast',
    tags: ['Agency', 'SEO', 'Consulting', 'Vercel', 'Corporate'],
  },
  {
    id: 'tpl-resume',
    title: 'Nexus Executive Resume',
    description: 'Clean resume format designed to summarize developer job histories, technology stacks, and professional highlights.',
    category: 'Resume',
    image: 'from-slate-950 via-slate-900 to-slate-950',
    featured: false,
    likes: 67,
    componentsCount: 2,
    difficulty: 'Beginner',
    author: 'Resume Labs',
    theme: 'Minimalist Slate Theme',
    tags: ['CV', 'Resume', 'Minimalist', 'Personal', 'Executive'],
  },
  {
    id: 'tpl-startup',
    title: 'Atlas Startup Platform',
    description: 'A launchpad layout designed to announce new mobile applications, hardware platforms, or micro-SaaS products.',
    category: 'Startup',
    image: 'from-slate-950 via-emerald-950/10 to-slate-950',
    featured: false,
    likes: 120,
    componentsCount: 3,
    difficulty: 'Intermediate',
    author: 'SiteNova Core',
    theme: 'Emerald Forest - Tech Glow',
    tags: ['Startup', 'App Launch', 'Product Hunt', 'Beta', 'Glow'],
  },
  {
    id: 'tpl-branding',
    title: 'Iris Personal Branding',
    description: 'A high-impact single page layout for content creators, influencers, writers, and public speakers.',
    category: 'Personal Branding',
    image: 'from-slate-950 via-slate-900 to-fuchsia-950/20',
    featured: false,
    likes: 54,
    componentsCount: 3,
    difficulty: 'Beginner',
    author: 'Iris Design',
    theme: 'Fuchsia Glow - Personal Profile',
    tags: ['Branding', 'Creator', 'Newsletter', 'Link-in-bio', 'Speaker'],
  },
];
