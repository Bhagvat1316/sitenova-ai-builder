import type { NodeSchema } from '@/store/builder';

const saasSchema: NodeSchema[] = [
  {
    id: 'Hero-saas-1',
    type: 'HeroSection',
    props: {
      title: 'Build Premium Products at Lightning Speed',
      subtitle: 'The modern SaaS workbench that compiles template elements to optimized, SEO-ready code files instantly.',
      ctaText: 'Deploy Platform Free',
      ctaLink: '#',
      align: 'center',
      paddingY: 'py-24',
      bgGradient: 'from-slate-950 via-slate-900 to-violet-950/20',
      textColor: 'text-slate-100',
    },
  },
  {
    id: 'Features-saas-2',
    type: 'FeaturesSection',
    props: {
      title: 'Speed, Refactored',
      subtitle: 'Built on dynamic JSON schemas, allowing real-time canvas configuration edits.',
      paddingY: 'py-20',
      bgGradient: 'from-slate-950 to-slate-900',
      features: [
        { title: 'Extreme Speed', description: 'Under 1s load times on Edge CDNs.', icon: 'Activity' },
        { title: 'Visual Handles', description: 'Reorder template components with clean mouse drag grips.', icon: 'Move' },
        { title: 'AI Generators', description: 'Generate mock structures using custom NLP design prompts.', icon: 'Sparkles' },
      ],
    },
  },
  {
    id: 'Testimonials-saas-3',
    type: 'TestimonialsSection',
    props: {
      title: 'What Product Leads are Saying',
      paddingY: 'py-20',
      bgGradient: 'from-slate-950 via-violet-950/10 to-slate-950',
      testimonials: [
        { quote: 'We launched our staging documentation links in minutes. Zero bloated code packages.', author: 'Aria Cross', role: 'DevOps Lead at Arc', avatar: 'AC' },
        { quote: 'The drag-and-drop handles are incredibly responsive. Excellent spring actions.', author: 'John Doe', role: 'Product Architect', avatar: 'JD' },
      ],
    },
  },
  {
    id: 'CTA-saas-4',
    type: 'CTASection',
    props: {
      title: 'Ready to ship your next workspace?',
      description: 'Click below to spin up a custom template build in under 30 seconds.',
      ctaText: 'Start Building Free',
      ctaLink: '#',
      bgGradient: 'from-violet-950/20 to-slate-950',
      paddingY: 'py-16',
    },
  },
];

const portfolioSchema: NodeSchema[] = [
  {
    id: 'Hero-port-1',
    type: 'HeroSection',
    props: {
      title: 'Design is intelligence made visible.',
      subtitle: 'Welcome to my digital gallery. Inspect my recent design projects, layout prototypes, and artistic works below.',
      ctaText: 'View Gallery Projects',
      ctaLink: '#',
      align: 'left',
      paddingY: 'py-32',
      bgGradient: 'from-slate-950 via-slate-900 to-fuchsia-950/20',
      textColor: 'text-slate-100',
    },
  },
  {
    id: 'Features-port-2',
    type: 'FeaturesSection',
    props: {
      title: 'Selected Works',
      subtitle: 'A grid showcase of creative branding, UI mockups, and layout structures.',
      paddingY: 'py-20',
      bgGradient: 'from-slate-950 to-slate-900',
      features: [
        { title: 'Branding Layouts', description: 'Minimalist vectors and premium dark themes.', icon: 'Layers' },
        { title: 'Interaction Design', description: 'Curated spring timing rules using Framer Motion.', icon: 'Activity' },
        { title: 'AI Visualizations', description: 'Stable diffusion prototypes rendered inline.', icon: 'Sparkles' },
      ],
    },
  },
  {
    id: 'CTA-port-3',
    type: 'CTASection',
    props: {
      title: 'Let\'s create something remarkable together.',
      description: 'Get in touch for contract designs, freelance layouts, or design consultations.',
      ctaText: 'Shoot Me an Email',
      ctaLink: 'mailto:aether@sitenova.ai',
      bgGradient: 'from-violet-950/20 to-slate-950',
      paddingY: 'py-24',
    },
  },
];

const agencySchema: NodeSchema[] = [
  {
    id: 'Hero-agency-1',
    type: 'HeroSection',
    props: {
      title: 'We Engineer Digital Growth Outlets',
      subtitle: 'A full-service digital agency building high-performance startup layouts, backend systems, and brand designs.',
      ctaText: 'Schedule Discovery Call',
      ctaLink: '#',
      align: 'center',
      paddingY: 'py-24',
      bgGradient: 'from-slate-950 via-rose-950/15 to-slate-950',
      textColor: 'text-slate-100',
    },
  },
  {
    id: 'Features-agency-2',
    type: 'FeaturesSection',
    props: {
      title: 'Our Core Capabilities',
      subtitle: 'From brand positioning to responsive web architecture design patterns.',
      paddingY: 'py-20',
      bgGradient: 'from-slate-950 to-slate-900',
      features: [
        { title: 'SEO Rankings', description: 'Static layouts optimized for Google PageSpeed scores.', icon: 'Globe' },
        { title: 'Edge Deployment', description: 'Deploy global sites to Cloudflare Nodes in seconds.', icon: 'Cpu' },
        { title: 'Clean Architectures', description: 'Zero boilerplate React components.', icon: 'Code' },
      ],
    },
  },
  {
    id: 'Testimonials-agency-3',
    type: 'TestimonialsSection',
    props: {
      title: 'What Our Clients Say',
      paddingY: 'py-20',
      bgGradient: 'from-slate-950 via-violet-950/10 to-slate-950',
      testimonials: [
        { quote: 'Vanguard tripled our organic website leads in less than two months. Unbelievable pace.', author: 'Dianne Vance', role: 'VP Growth at Arc', avatar: 'DV' },
        { quote: 'Their JSON rendering engine generates extremely readable grid pages.', author: 'Sam Jenkins', role: 'Principal Designer', avatar: 'SJ' },
      ],
    },
  },
  {
    id: 'CTA-agency-4',
    type: 'CTASection',
    props: {
      title: 'Ready to scale your organic channels?',
      description: 'Book your slot now to audit your technical performance scores.',
      ctaText: 'Get Started Instantly',
      ctaLink: '#',
      bgGradient: 'from-violet-950/20 to-slate-950',
      paddingY: 'py-16',
    },
  },
];

const resumeSchema: NodeSchema[] = [
  {
    id: 'Hero-res-1',
    type: 'HeroSection',
    props: {
      title: 'Hi, I\'m Marcus. I build web engines.',
      subtitle: 'Senior Frontend Engineer specializing in high-performance React architectures, Zustand states, and CSS variables.',
      ctaText: 'Download CV Document',
      ctaLink: '#',
      align: 'left',
      paddingY: 'py-20',
      bgGradient: 'from-slate-950 via-slate-900 to-slate-950',
      textColor: 'text-slate-100',
    },
  },
  {
    id: 'Features-res-2',
    type: 'FeaturesSection',
    props: {
      title: 'Core Technology Stack',
      subtitle: 'Libraries, tools, and processes I utilize to deliver clean frontend structures.',
      paddingY: 'py-20',
      bgGradient: 'from-slate-950 to-slate-900',
      features: [
        { title: 'React & TS', description: 'Type-safe React layouts using strict verbatim imports.', icon: 'Code' },
        { title: 'Zustand store', description: 'Clean reactive selectors with minimal render paths.', icon: 'Cpu' },
        { title: 'CSS Layouts', description: 'Fluid utility grids and clean theme tokens.', icon: 'Layers' },
      ],
    },
  },
];

const startupSchema: NodeSchema[] = [
  {
    id: 'Hero-startup-1',
    type: 'HeroSection',
    props: {
      title: 'The Edge Console is finally here.',
      subtitle: 'Control layout structures, state trees, and API endpoints from a single unified workspace.',
      ctaText: 'Get Early Access Beta',
      ctaLink: '#',
      align: 'center',
      paddingY: 'py-24',
      bgGradient: 'from-slate-950 via-emerald-950/10 to-slate-950',
      textColor: 'text-slate-100',
    },
  },
  {
    id: 'Features-startup-2',
    type: 'FeaturesSection',
    props: {
      title: 'Pioneering Speed Metrics',
      subtitle: 'Everything you need to launch a production-grade layout landing page.',
      paddingY: 'py-20',
      bgGradient: 'from-slate-950 to-slate-900',
      features: [
        { title: 'Global Coverage', description: 'Staged automatically on CDN Edge caches.', icon: 'Globe' },
        { title: 'Direct Editing', description: 'Real-time property inputs inspector sidebar.', icon: 'Settings' },
        { title: 'Zero Bloat', description: 'Fully optimized JS script sizes.', icon: 'Cpu' },
      ],
    },
  },
  {
    id: 'CTA-startup-3',
    type: 'CTASection',
    props: {
      title: 'Claim your staging workspace subdomain.',
      description: 'Spin up a website builder layout project and publish static files today.',
      ctaText: 'Claim Free Link',
      ctaLink: '#',
      bgGradient: 'from-violet-950/20 to-slate-950',
      paddingY: 'py-20',
    },
  },
];

const brandingSchema: NodeSchema[] = [
  {
    id: 'Hero-brand-1',
    type: 'HeroSection',
    props: {
      title: 'I Teach Startups How to Communicate.',
      subtitle: 'Helping founders draft messaging guidelines, outline pitch copy, and publish landing page structures.',
      ctaText: 'Read My Newsletter',
      ctaLink: '#',
      align: 'left',
      paddingY: 'py-24',
      bgGradient: 'from-slate-950 via-slate-900 to-fuchsia-950/20',
      textColor: 'text-slate-100',
    },
  },
  {
    id: 'Testimonials-brand-2',
    type: 'TestimonialsSection',
    props: {
      title: 'Success Stories',
      paddingY: 'py-20',
      bgGradient: 'from-slate-950 via-violet-950/10 to-slate-950',
      testimonials: [
        { quote: 'Iris re-designed our elevator pitch. We raised our Seed round three weeks later.', author: 'Dave Miller', role: 'Founder of Bloom', avatar: 'DM' },
      ],
    },
  },
  {
    id: 'CTA-brand-3',
    type: 'CTASection',
    props: {
      title: 'Subscribe to Weekly Design Hacks',
      description: 'Get actionable landing page templates and copy recommendations directly in your inbox.',
      ctaText: 'Join 14k Readers',
      ctaLink: '#',
      bgGradient: 'from-violet-950/20 to-slate-950',
      paddingY: 'py-16',
    },
  },
];

const schemaRegistry: Record<string, NodeSchema[]> = {
  'tpl-saas': saasSchema,
  'tpl-portfolio': portfolioSchema,
  'tpl-agency': agencySchema,
  'tpl-resume': resumeSchema,
  'tpl-startup': startupSchema,
  'tpl-branding': brandingSchema,
};

// Simulate dynamic lazy load import chunk resolving (250ms latency)
export async function loadTemplateSchema(id: string): Promise<NodeSchema[]> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return schemaRegistry[id] || [];
}
