import React, { useState } from 'react';
import { DeveloperProfile } from '../types.ts';
import { Menu, X, FileText, Lock } from 'lucide-react';

interface NavbarProps {
  profile: DeveloperProfile;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenHireMe: () => void;
  onOpenResume: () => void;
  onOpenAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  activeSection,
  onNavigate,
  onOpenHireMe,
  onOpenResume,
  onOpenAdmin
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Work', href: '#work' },
    { name: 'Projects', href: '#projects' },
    { name: 'Companies', href: '#straten' },
  ];

  const handleLinkClick = (href: string) => {
    onNavigate(href.replace('#', ''));
    setMobileMenuOpen(false);
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <header className={`sticky top-0 z-40 w-full transition-colors ${scrolled || mobileMenuOpen ? 'bg-cream border-b border-ink' : 'border-b border-transparent'}`}>
      <div className="mx-auto flex h-20 max-w-[1300px] items-center justify-between gap-4 px-5 sm:px-8">
        
        {/* Brand Logo: Ted Khalwale */}
        <a 
          href="#home" 
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="shrink-0"
        >
          <img src="/brand/logo.webp" alt={`${profile.name}, home`} width={432} height={122} className="h-9 sm:h-14 xl:h-16 w-auto" />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-12 text-base xl:text-xl text-ink" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '') || (link.href === '#home' && activeSection === '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`relative py-1 transition-colors hover:text-indigo-600`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute -bottom-1 inset-x-0 h-2 bg-[url(/brand/underline.webp)] bg-[length:100%_100%]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              className="hidden sm:inline-flex p-3 text-ink border border-tag hover:bg-tag hover:text-cream transition-colors cursor-pointer"
              title="Admin CMS Portal"
              aria-label="Admin Portal Login"
            >
              <Lock className="w-6 h-6" strokeWidth={1.5} />
            </button>
          )}

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenHireMe();
            }}
            className="btn-tag max-[359px]:hidden px-3 sm:px-7 py-2 sm:py-3 text-tag border border-ink hover:bg-ink hover:text-cream transition-colors cursor-pointer whitespace-nowrap"
          >
            Get In Touch
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2.5 text-ink cursor-pointer border border-ink"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation Drawer & Backdrop */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-20 z-30 bg-slate-900/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-40 lg:hidden border-b border-ink bg-cream px-5 pt-3 pb-6 space-y-1 animate-fade-in">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '') || (link.href === '#home' && activeSection === '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`flex items-center justify-between px-3.5 py-2.5 font-display text-2xl transition-colors ${
                    isActive
                      ? 'bg-ink text-cream'
                      : 'text-ink hover:text-indigo-600'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="text-tag">✗</span>}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full inline-flex justify-center items-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Curriculum Vitae</span>
              </button>

              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdmin();
                  }}
                  className="w-full inline-flex justify-center items-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Admin CMS Login</span>
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </header>
  );
};
