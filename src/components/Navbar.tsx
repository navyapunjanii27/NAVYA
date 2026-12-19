import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types/agency';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { label: string; page: PageRoute }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Services', page: 'services' },
  { label: 'Our Work', page: 'work' },
  { label: 'Blog', page: 'blog' },
  { label: 'Contact Us', page: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#E9E4DF]/95 backdrop-blur-md border-b border-[#233653]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="focus-visible:outline-none whitespace-nowrap shrink-0"
          aria-label="GROWFLUENCE Home"
        >
          <BrandLogo variant="dark" />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.page;
            return (
              <a
                key={item.page}
                href={`#${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.page);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#233653]'
                    : 'text-[#34343A]/80 hover:text-[#233653]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#D6A078] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-lg bg-[#233653] text-[#E9E4DF] hover:bg-[#192840] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Let&apos;s Talk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#233653]/15 text-[#233653] hover:bg-[#233653]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#E9E4DF] border-t border-[#233653]/10 px-5 py-5">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={`#${item.page}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.page);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#233653]/8 text-[#233653]'
                      : 'text-[#34343A] hover:bg-[#233653]/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('contact')}
              className="mt-3 w-full py-3 px-5 rounded-lg text-sm font-medium bg-[#233653] text-[#E9E4DF] hover:bg-[#192840] transition-colors cursor-pointer"
            >
              Let&apos;s Talk
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
