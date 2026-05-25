import type { ComponentSchema } from './types';

export const heroSectionSchema: ComponentSchema = {
  type: 'HeroSection',
  label: 'Hero Header',
  description: 'Highlight headline, descriptive paragraph, and primary call to action.',
  category: 'Headers',
  fields: [
    {
      name: 'title',
      label: 'Title Headline',
      type: 'text',
      default: 'Build premium websites with SiteNova AI',
      placeholder: 'Enter section heading',
    },
    {
      name: 'subtitle',
      label: 'Description Paragraph',
      type: 'textarea',
      default: 'The ultimate code-free builder for professional startups, creative designers, and developers.',
      placeholder: 'Enter sub-headline text',
    },
    {
      name: 'ctaText',
      label: 'CTA Button Label',
      type: 'text',
      default: 'Get Started Free',
      placeholder: 'e.g. Learn More',
    },
    {
      name: 'ctaLink',
      label: 'CTA Button Link',
      type: 'text',
      default: '#',
      placeholder: 'e.g. /pricing or #',
    },
    {
      name: 'align',
      label: 'Content Alignment',
      type: 'select',
      default: 'center',
      options: [
        { value: 'left', label: 'Left Aligned' },
        { value: 'center', label: 'Center Aligned' },
        { value: 'right', label: 'Right Aligned' },
      ],
    },
    {
      name: 'paddingY',
      label: 'Vertical Padding',
      type: 'select',
      default: 'py-24',
      options: [
        { value: 'py-12', label: 'Compact (py-12)' },
        { value: 'py-20', label: 'Normal (py-20)' },
        { value: 'py-24', label: 'Relaxed (py-24)' },
        { value: 'py-32', label: 'Deep (py-32)' },
      ],
    },
    {
      name: 'bgGradient',
      label: 'Background Theme',
      type: 'select',
      default: 'from-slate-950 via-slate-900 to-violet-950/20',
      options: [
        { value: 'from-slate-950 via-slate-900 to-violet-950/20', label: 'Deep Space' },
        { value: 'from-slate-950 via-slate-900 to-fuchsia-950/20', label: 'Velvet Glow' },
        { value: 'from-slate-950 via-rose-950/15 to-slate-950', label: 'Crimson Rise' },
        { value: 'from-slate-950 via-emerald-950/10 to-slate-950', label: 'Emerald Forest' },
      ],
    },
    {
      name: 'textColor',
      label: 'Text Base Color',
      type: 'select',
      default: 'text-slate-100',
      options: [
        { value: 'text-slate-100', label: 'Off White' },
        { value: 'text-slate-200', label: 'Muted Slate' },
        { value: 'text-white', label: 'Pure White' },
      ],
    },
  ],
};

export const featuresSectionSchema: ComponentSchema = {
  type: 'FeaturesSection',
  label: 'Features Grid',
  description: 'Showcase core product highlights or advantages in a beautiful layout.',
  category: 'Grids',
  fields: [
    {
      name: 'title',
      label: 'Section Heading',
      type: 'text',
      default: 'Engineered for Performance',
    },
    {
      name: 'subtitle',
      label: 'Section Subheading',
      type: 'textarea',
      default: 'SiteNova compiles raw React templates to optimal responsive edge code.',
    },
    {
      name: 'paddingY',
      label: 'Vertical Padding',
      type: 'select',
      default: 'py-20',
      options: [
        { value: 'py-12', label: 'Compact' },
        { value: 'py-20', label: 'Normal' },
        { value: 'py-24', label: 'Relaxed' },
        { value: 'py-32', label: 'Deep' },
      ],
    },
    {
      name: 'bgGradient',
      label: 'Background Theme',
      type: 'select',
      default: 'from-slate-950 to-slate-900',
      options: [
        { value: 'from-slate-950 via-slate-900 to-violet-950/20', label: 'Deep Space' },
        { value: 'from-slate-950 via-slate-900 to-fuchsia-950/20', label: 'Velvet Glow' },
        { value: 'from-slate-950 to-slate-900', label: 'Slate Gradient' },
        { value: 'from-slate-950 via-emerald-950/10 to-slate-950', label: 'Emerald Forest' },
      ],
    },
    {
      name: 'features',
      label: 'Features Card list',
      type: 'list',
      default: [
        { title: 'AI-Powered Generation', description: 'Generate visual layout concepts in seconds from custom design prompts.', icon: 'Sparkles' },
        { title: 'Visual Reordering', description: 'Re-arrange sections and blocks using native drag-and-drop sortable lists.', icon: 'Move' },
        { title: 'Framer Motion Animations', description: 'All interactive shifts use curated springs and fluid timing rules.', icon: 'Activity' },
      ],
      itemFields: [
        { name: 'title', label: 'Feature Title', type: 'text', default: 'New Feature' },
        { name: 'description', label: 'Feature Description', type: 'textarea', default: 'Enter description text here.' },
        {
          name: 'icon',
          label: 'Feature Icon',
          type: 'select',
          default: 'Sparkles',
          options: [
            { value: 'Sparkles', label: 'Sparkles' },
            { value: 'Activity', label: 'Activity' },
            { value: 'Move', label: 'Move' },
            { value: 'Code', label: 'Code' },
            { value: 'Cpu', label: 'Cpu' },
            { value: 'Layers', label: 'Layers' },
            { value: 'Globe', label: 'Globe' },
          ],
        },
      ],
    },
  ],
};

export const ctaSectionSchema: ComponentSchema = {
  type: 'CTASection',
  label: 'Call to Action',
  description: 'Encourage direct signup or marketing landing page click conversions.',
  category: 'Marketing',
  fields: [
    {
      name: 'title',
      label: 'Action Header',
      type: 'text',
      default: 'Ready to ship your next layout?',
    },
    {
      name: 'description',
      label: 'Action Sub-desc',
      type: 'textarea',
      default: 'Start publishing edge staging links to our global cloud directory now.',
    },
    {
      name: 'ctaText',
      label: 'Button Label',
      type: 'text',
      default: 'Generate Structure',
    },
    {
      name: 'ctaLink',
      label: 'Button Redirect link',
      type: 'text',
      default: '#',
    },
    {
      name: 'bgGradient',
      label: 'Background Theme',
      type: 'select',
      default: 'from-violet-950/20 to-slate-950',
      options: [
        { value: 'from-slate-950 via-slate-900 to-violet-950/20', label: 'Deep Space' },
        { value: 'from-violet-950/20 to-slate-950', label: 'Violet Accent' },
        { value: 'from-slate-950 to-slate-900', label: 'Slate Gradient' },
      ],
    },
    {
      name: 'paddingY',
      label: 'Vertical Padding',
      type: 'select',
      default: 'py-16',
      options: [
        { value: 'py-12', label: 'Compact' },
        { value: 'py-16', label: 'Normal' },
        { value: 'py-24', label: 'Relaxed' },
        { value: 'py-32', label: 'Deep' },
      ],
    },
  ],
};

export const testimonialsSectionSchema: ComponentSchema = {
  type: 'TestimonialsSection',
  label: 'Testimonials Quotes',
  description: 'Review cards detailing satisfied developer client quotes.',
  category: 'Marketing',
  fields: [
    {
      name: 'title',
      label: 'Section Heading',
      type: 'text',
      default: 'What creators are saying',
    },
    {
      name: 'paddingY',
      label: 'Vertical Padding',
      type: 'select',
      default: 'py-20',
      options: [
        { value: 'py-12', label: 'Compact' },
        { value: 'py-20', label: 'Normal' },
        { value: 'py-24', label: 'Relaxed' },
      ],
    },
    {
      name: 'bgGradient',
      label: 'Background Theme',
      type: 'select',
      default: 'from-slate-950 via-violet-950/10 to-slate-950',
      options: [
        { value: 'from-slate-950 via-slate-900 to-violet-950/20', label: 'Deep Space' },
        { value: 'from-slate-950 via-violet-950/10 to-slate-950', label: 'Violet Soft' },
        { value: 'from-slate-950 to-slate-900', label: 'Slate Gradient' },
      ],
    },
    {
      name: 'testimonials',
      label: 'Testimonials Grid',
      type: 'list',
      default: [
        {
          quote: 'SiteNova changed our design speed. We went from Figma drafts to live cloud links in minutes.',
          author: 'Sarah Jenkins',
          role: 'Product Lead at Voxel',
          avatar: 'SJ',
        },
        {
          quote: 'The dynamic JSON compiler generates incredibly clean Tailwind grids. Zero bloated code.',
          author: 'Marcus Vance',
          role: 'Frontend Developer',
          avatar: 'MV',
        },
      ],
      itemFields: [
        { name: 'quote', label: 'User Quote text', type: 'textarea', default: 'Quote text' },
        { name: 'author', label: 'Author Name', type: 'text', default: 'Author' },
        { name: 'role', label: 'Author Job/Role', type: 'text', default: 'Role' },
        { name: 'avatar', label: 'Avatar Initials', type: 'text', default: 'A' },
      ],
    },
  ],
};

export const sectionSchemas: Record<string, ComponentSchema> = {
  HeroSection: heroSectionSchema,
  FeaturesSection: featuresSectionSchema,
  CTASection: ctaSectionSchema,
  TestimonialsSection: testimonialsSectionSchema,
};
