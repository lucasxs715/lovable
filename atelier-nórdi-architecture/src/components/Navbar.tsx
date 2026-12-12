import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NAV_LINKS } from '../data/atelierData';

interface NavbarProps {
  onNavigateContact: () => void;
}

export function Navbar({ onNavigateContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#F5F0E8]/95 text-[#111111] backdrop-blur-md border-b border-[#111111]/10'
            : 'bg-gradient-to-b from-[#111111]/65 to-transparent text-[#FFFFFF]'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-4 md:px-12 md:py-5">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="font-display text-xl md:text-2xl font-medium tracking-[0.18em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B]"
          >
            ATELIER NÓRDI
          </a>

          {/* Zone 2: Minimalist Single-Line Navigation */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.08em] uppercase"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="editorial-underline whitespace-nowrap shrink-0 py-1 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onNavigateContact}
              className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B] ${
                scrolled
                  ? 'bg-[#111111] text-[#FFFFFF] hover:bg-[#2B2926]'
                  : 'border border-[#FFFFFF]/60 bg-[#111111]/30 text-[#FFFFFF] backdrop-blur-sm hover:bg-[#FFFFFF] hover:text-[#111111]'
              }`}
            >
              Contato
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A58B]"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação móvel"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111] px-6 py-6 text-[#F5F0E8] md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-4">
              <span className="font-display text-xl tracking-[0.18em] uppercase">
                ATELIER NÓRDI
              </span>
              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center text-[#F5F0E8] cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav aria-label="Links móveis" className="flex flex-col gap-6 py-8">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="flex items-baseline gap-4 font-display text-3xl text-[#F5F0E8] transition-colors hover:text-[#B9A58B]"
                >
                  <span className="text-xs font-sans tracking-[0.2em] text-[#B9A58B] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#faq');
                }}
                className="flex items-baseline gap-4 font-display text-3xl text-[#F5F0E8] transition-colors hover:text-[#B9A58B]"
              >
                <span className="text-xs font-sans tracking-[0.2em] text-[#B9A58B] tabular-nums">
                  06
                </span>
                <span>Dúvidas</span>
              </a>
            </nav>

            <div className="border-t border-[#FFFFFF]/15 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateContact();
                }}
                className="w-full bg-[#B9A58B] px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#111111] transition-colors hover:bg-[#F5F0E8] cursor-pointer"
              >
                Iniciar Seu Projeto
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
