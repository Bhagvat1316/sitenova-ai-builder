import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Shield } from 'lucide-react';
import { Section, SectionHeader, Button, Card } from '@/components/ui';
import { staggerContainer, fadeIn } from '@/lib/motion';

export const Pricing: React.FC = () => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Starter',
      priceMonthly: 0,
      priceYearly: 0,
      desc: 'Perfect for exploring AI builder generation.',
      features: [
        'AI generation credits: 5 / month',
        'Standard component layouts',
        'SiteNova hosting subdomain',
        'Community support channels',
      ],
      cta: 'Get Started Free',
      popular: false,
    },
    {
      name: 'Pro Builder',
      priceMonthly: 29,
      priceYearly: 24,
      desc: 'Unlock raw styling controls & custom domains.',
      features: [
        'Unlimited AI generation credits',
        'Full custom CSS variable layout edits',
        'Connect custom domains',
        'Priority rendering queue',
        'Export pure HTML / React code templates',
      ],
      cta: 'Upgrade to Pro',
      popular: true,
    },
    {
      name: 'Enterprise',
      priceMonthly: 99,
      priceYearly: 79,
      desc: 'For design teams needing scale and team spaces.',
      features: [
        'Everything in Pro Builder',
        'Multi-user shared workspaces',
        'Advanced analytics dashboard integrations',
        'Dedicated success support team',
        '99.9% uptime SLA protection',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <Section id="pricing">
      {/* Background spotlights */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-[400px] w-full max-w-5xl -translate-x-1/2 opacity-20 blur-[130px] bg-radial from-violet-600 to-transparent" />

      <SectionHeader
        badgeText="Pricing Options"
        badgeIcon={<Shield className="h-3.5 w-3.5 text-violet-400" />}
        titleText="Transparent plans for any scale."
        descriptionText="Choose a plan that fits your builder needs. Upgrade, downgrade, or cancel anytime."
      />

      {/* Toggle Button Billing Period */}
      <div className="flex justify-center pb-12">
        <div className="flex items-center gap-1 rounded-xl bg-slate-900/60 p-1 border border-white/5 backdrop-blur-md">
          <Button
            variant={billingPeriod === 'monthly' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setBillingPeriod('monthly')}
          >
            Monthly
          </Button>
          <Button
            variant={billingPeriod === 'yearly' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setBillingPeriod('yearly')}
          >
            Yearly <span className="text-[10px] text-green-500 font-bold ml-1">-20%</span>
          </Button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <motion.div
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        animate="show"
        className="grid gap-8 md:grid-cols-3 items-stretch"
      >
        {plans.map((plan, idx) => {
          const price = billingPeriod === 'monthly' ? plan.priceMonthly : plan.priceYearly;
          
          return (
            <motion.div
              key={idx}
              variants={fadeIn('up', 0.5)}
              className="flex flex-col"
            >
              <Card
                glow={plan.popular}
                glowColor="violet"
                hoverEffect
                className={`h-full p-8 flex flex-col justify-between text-left relative ${
                  plan.popular ? 'border-violet-500 shadow-xl shadow-violet-500/5' : ''
                }`}
              >
                {/* Visual Popular Tag */}
                {plan.popular && (
                  <div className="absolute top-0 right-8 -translate-y-1/2 rounded-full bg-violet-600 px-3.5 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                    Most Popular
                  </div>
                )}

                {/* Main details */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">{plan.desc}</p>
                  </div>

                  <div className="flex items-baseline text-white">
                    <span className="text-4xl font-extrabold tracking-tight">${price}</span>
                    <span className="text-slate-500 text-xs font-medium ml-1">/ month</span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-3.5 border-t border-white/5 pt-6">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-xs text-slate-300">
                        <Check className="h-4 w-4 shrink-0 text-violet-400 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="mt-8 pt-4">
                  <Button
                    variant={plan.popular ? 'premium' : 'secondary'}
                    size="md"
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
};
