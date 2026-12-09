import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SectionId } from '../types/navigation';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    section: SectionId,
  ) => {
    event.preventDefault();
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  return (
    <header ref={headerRef} className="relative z-30 w-full">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-6 px-5 py-5 sm:gap-8 sm:px-8 sm:py-6 lg:px-12">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="DEVTECH by Orlan Albarracin — Home"
          className="group inline-flex min-h-[44px] items-center gap-3.5 whitespace-nowrap shrink-0 rounded-md transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B6CEE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
        >
          <img
            src="/assets/logo-devtech.png"
            alt="DEVTECH logo"
            referrerPolicy="no-referrer"
            className="h-9 w-auto shrink-0 object-contain transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
          <span className="flex flex-col justify-center">
            <span className="font-nav text-[17px] sm:text-[18px] font-bold uppercase leading-none tracking-[0.14em] text-white transition-colors duration-150 group-hover:text-[#CBE6E2]">
              DEVTECH
            </span>
            <span className="mt-1 font-nav text-[9.5px] sm:text-[10px] font-semibold uppercase leading-none tracking-[0.18em] text-[#7FD3D8] transition-colors duration-150 group-hover:text-[#A5E6E4]">
              BY ORLAN ALBARRACIN
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-9"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.hash}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative inline-flex min-h-[40px] items-center py-2 font-nav text-[12px] lg:text-[12.5px] font-bold uppercase tracking-[0.11em] whitespace-nowrap shrink-0 rounded-sm transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B7BF6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10] ${
                  isActive
                    ? 'text-white'
                    : 'text-[#A1AAB8] hover:text-[#60A5FA]'
                }`}
              >
                <span className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[1.5px]">
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0.5 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#2B6CEE] to-[#60A5FA] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'scale-x-100 opacity-100 shadow-[0_0_10px_rgba(59,123,246,0.55)]'
                      : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100 group-hover:shadow-[0_0_8px_rgba(96,165,250,0.45)]'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/10 bg-[#101319] p-2.5 text-[#D1D5DB] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-white/25 hover:bg-[#141923] hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B6CEE]"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full border-t border-b border-white/[0.08] bg-[#0B0E15]/95 px-5 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-8 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.hash}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 font-nav text-[13px] font-bold uppercase tracking-[0.11em] whitespace-nowrap transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B7BF6] ${
                      isActive
                        ? 'bg-[#152038] text-white'
                        : 'text-[#A1AAB8] hover:bg-[#131D33]/60 hover:text-[#60A5FA]'
                    }`}
                  >
                    <span className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-[2px] w-5 origin-left rounded-full bg-gradient-to-r from-[#2B6CEE] to-[#60A5FA] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive
                          ? 'scale-x-100 opacity-100 shadow-[0_0_8px_rgba(59,123,246,0.5)]'
                          : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                      }`}
                    />
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
