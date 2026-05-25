import { lazy } from 'react';
import { sectionSchemas } from '../schema';
import type { ComponentSchema } from '../schema';

// The registry maps a string identifier (from JSON schema) to a lazy-loaded React component
export const componentRegistry: Record<string, React.LazyExoticComponent<any>> = {
  HeroSection: lazy(() => import('@/sections/hero')),
  FeaturesSection: lazy(() => import('@/sections/features')),
  PricingSection: lazy(() => import('@/sections/pricing')),
  ContactSection: lazy(() => import('@/sections/contact')),
  CTASection: lazy(() => import('@/sections/cta')),
  TestimonialsSection: lazy(() => import('@/sections/testimonials')),
};

export const getComponentFromRegistry = (type: string) => {
  return componentRegistry[type] || null;
};

export const getComponentSchema = (type: string): ComponentSchema | null => {
  return sectionSchemas[type] || null;
};

export const getRegisteredComponents = () => {
  return Object.keys(componentRegistry);
};
export type { ComponentSchema };
