import React, { Suspense } from 'react';
import { Navbar, Hero } from '@/components/landing';

// Lazy load below-the-fold heavy sections for initial load speed & code-splitting
const AIGeneratorShowcase = React.lazy(() =>
  import('@/components/landing/AIGeneratorShowcase').then((m) => ({ default: m.AIGeneratorShowcase }))
);
const BuilderShowcase = React.lazy(() =>
  import('@/components/landing/BuilderShowcase').then((m) => ({ default: m.BuilderShowcase }))
);
const TemplatesSection = React.lazy(() =>
  import('@/components/landing/TemplatesSection').then((m) => ({ default: m.TemplatesSection }))
);
const ResponsivePreview = React.lazy(() =>
  import('@/components/landing/ResponsivePreview').then((m) => ({ default: m.ResponsivePreview }))
);
const FeaturesGrid = React.lazy(() =>
  import('@/components/landing/FeaturesGrid').then((m) => ({ default: m.FeaturesGrid }))
);
const Testimonials = React.lazy(() =>
  import('@/components/landing/Testimonials').then((m) => ({ default: m.Testimonials }))
);
const Pricing = React.lazy(() =>
  import('@/components/landing/Pricing').then((m) => ({ default: m.Pricing }))
);
const FAQ = React.lazy(() =>
  import('@/components/landing/FAQ').then((m) => ({ default: m.FAQ }))
);
const CTA = React.lazy(() =>
  import('@/components/landing/CTA').then((m) => ({ default: m.CTA }))
);
const Footer = React.lazy(() =>
  import('@/components/landing/Footer').then((m) => ({ default: m.Footer }))
);

// Consistent, zero-layout-shift fallback loader matching dark glass theme
const SectionFallback = () => (
  <div className="py-24 bg-slate-950 min-h-[350px] border-t border-white/5 flex items-center justify-center">
    <div className="h-6 w-6 rounded-full border-2 border-slate-800 border-t-violet-500 animate-spin" />
  </div>
);

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-slate-950 font-sans antialiased text-slate-100 selection:bg-violet-600/30 selection:text-white overflow-x-hidden">
      {/* Immediately interactive layout frame */}
      <Navbar />
      <Hero />

      {/* Streamed below-the-fold content */}
      <Suspense fallback={<SectionFallback />}>
        <AIGeneratorShowcase />
        <BuilderShowcase />
        <TemplatesSection />
        <ResponsivePreview />
        <FeaturesGrid />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
        <Footer />
      </Suspense>
    </div>
  );
}
