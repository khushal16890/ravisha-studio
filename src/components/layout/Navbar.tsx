import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Wordmark } from '../ui/Wordmark';
import { Button } from '../ui/Button';
import { getWhatsAppUrl } from '../../config/siteConfig';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 border-b ${
        scrolled
          ? 'bg-[#2A1B17]/95 backdrop-blur-md border-[#D8C4A5]/20 shadow-[0_12px_32px_-22px_rgba(0,0,0,0.8)]'
          : 'bg-[#2A1B17] border-[#F7F1E8]/10'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-6">
        <Wordmark />

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-link text-sm font-medium tracking-wide transition-colors duration-200 py-1 ${
                  isActive
                    ? 'text-[#D8C4A5]'
                    : 'text-[#F7F1E8]/85 hover:text-[#D8C4A5]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Button to="/contact" variant="primary" size="sm">
            Let&apos;s Talk
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-[0.5rem] border border-[#D8C4A5]/30 text-[#F7F1E8] hover:text-[#D8C4A5] hover:border-[#D8C4A5] transition-[color,border-color,transform] duration-300 active:scale-95"
        >
          <span className="relative h-5 w-5" aria-hidden="true">
            <Menu
              className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                mobileOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
              }`}
            />
            <X
              className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                mobileOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div className="overflow-hidden">
        <div className="border-t border-[#D8C4A5]/20 bg-[#2A1B17] px-4 py-5 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-3 px-3.5 rounded-[0.5rem] text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#49372E] text-[#D8C4A5]'
                      : 'text-[#F7F1E8] hover:bg-[#49372E]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-[#F7F1E8]/10 grid grid-cols-1 gap-2.5">
              <Button to="/contact" variant="primary" size="md" className="w-full">
                Let&apos;s Talk
              </Button>
              <Button
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="md"
                className="w-full"
              >
                <MessageCircle className="h-4 w-4 text-[#D8C4A5]" aria-hidden="true" />
                WhatsApp Us
              </Button>
            </div>
          </nav>
        </div>
        </div>
      </div>
    </header>
  );
}
