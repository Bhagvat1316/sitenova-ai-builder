import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Globe, Mail, Share2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: 'Product',
      links: [
        { name: 'Features', href: '#features' },
        { name: 'AI Generator', href: '#generator' },
        { name: 'Visual Editor', href: '#builder' },
        { name: 'Templates', href: '#templates' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Press Kit', href: '#' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of Service', href: '#' },
        { name: 'Security Policy', href: '#' },
      ],
    },
  ];

  return (
    <footer className="bg-slate-950 border-t border-white/5 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4 lg:gap-12">
          {/* Logo and About */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="rounded-lg bg-violet-600 p-1.5 transition-transform duration-300 group-hover:scale-105">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                SiteNova
              </span>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed">
              Design, build, and deploy high-fidelity SaaS platforms and portfolios with the power of artificial intelligence.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 text-slate-500 pt-2">
              <a href="#" className="hover:text-white transition-colors">
                <Globe className="h-4 w-4" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Mail className="h-4 w-4" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((col, idx) => (
            <div key={idx} className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      href={link.href}
                      className="text-xs text-slate-500 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500">
          <p>© {new Date().getFullYear()} SiteNova AI, Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Status</a>
            <a href="#" className="hover:text-white">Contact Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
