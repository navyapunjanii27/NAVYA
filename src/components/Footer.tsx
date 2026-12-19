import React from 'react';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import type { PageRoute } from '../types/agency';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageRoute, section?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#233653] text-[#E9E4DF] border-t border-[#D6A078]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block mb-4"
            >
              <BrandLogo variant="light" />
            </a>
            <p className="font-display text-base font-medium text-[#D6A078] mb-3">
              Growth, Driven by Strategy.
            </p>
            <p className="text-sm text-[#E9E4DF]/80 leading-relaxed max-w-sm">
              A creative digital growth studio partnering with emerging businesses,
              startups, and independent brands across India and international markets.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-[#E9E4DF] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E9E4DF]/75">
              {(
                [
                  { label: 'Home', page: 'home' },
                  { label: 'About Us', page: 'about' },
                  { label: 'Services', page: 'services' },
                  { label: 'Our Work', page: 'work' },
                  { label: 'Blog', page: 'blog' },
                  { label: 'Contact Us', page: 'contact' },
                ] as { label: string; page: PageRoute }[]
              ).map((item) => (
                <li key={item.page}>
                  <a
                    href={`#${item.page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.page);
                    }}
                    className="hover:text-[#D6A078] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#E9E4DF] mb-4">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E9E4DF]/75">
              {[
                { label: 'Social Media Marketing', id: 'social-media-marketing' },
                { label: 'Branding & Creative Design', id: 'branding-creative-design' },
                { label: 'Website Design', id: 'website-design' },
                { label: 'SEO & Content Strategy', id: 'seo-content-strategy' },
              ].map((service) => (
                <li key={service.id}>
                  <a
                    href={`#services-${service.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services', service.id);
                    }}
                    className="hover:text-[#D6A078] transition-colors"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#E9E4DF] mb-4">
              Connect
            </h3>
            <div className="space-y-3 text-sm text-[#E9E4DF]/80 mb-5">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D6A078] shrink-0" aria-hidden="true" />
                <a
                  href="mailto:hello@growfluence.studio"
                  className="hover:text-[#D6A078] transition-colors"
                >
                  hello@growfluence.studio
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6A078] shrink-0" aria-hidden="true" />
                <span>India · Serving Brands Worldwide</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-[#E9E4DF]/75">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#D6A078] transition-colors"
              >
                Instagram <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#D6A078] transition-colors"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#E9E4DF]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E9E4DF]/65">
          <p>© {year} GROWFLUENCE. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('privacy');
              }}
              className="hover:text-[#D6A078] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('terms');
              }}
              className="hover:text-[#D6A078] transition-colors"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="#admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('admin');
              }}
              className="hover:text-[#D6A078] transition-colors"
            >
              Studio Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
