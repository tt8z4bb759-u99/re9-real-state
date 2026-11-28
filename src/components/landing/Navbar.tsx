import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { RE9_CONTACT } from '@/utils/formatters';

const NAV_LINKS = [
  { label: 'INICIO', href: '#inicio' },
  { label: 'INMUEBLES', href: '#inmuebles' },
  { label: 'NOSOTROS', href: '#nosotros' },
  { label: 'CONTACTO', href: '#contacto' },
] as const;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href === '#inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between gap-6">
          {/* Official RE9 Logo */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#inicio');
            }}
            className="flex shrink-0 items-center focus:outline-none"
            aria-label="RE9 Tres Ríos Real Estate — Inicio"
          >
            <BrandLogo variant="light" className="h-12 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-9 lg:flex"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#2B2B2B] transition-colors duration-200 hover:text-[#C68B2C]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Primary Amber CTA */}
          <div className="hidden items-center lg:flex">
            <a
              href="#vender"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#vender');
              }}
              className="inline-flex items-center justify-center rounded-lg bg-[#C68B2C] px-5 py-2.5 font-heading text-xs font-semibold tracking-wide text-white shadow-sm transition-colors duration-200 hover:bg-[#B07922]"
            >
              Vender mi propiedad
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-[#2B2B2B] transition-colors hover:border-[#C68B2C] hover:text-[#C68B2C] lg:hidden"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#1E1E1E]/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col justify-between bg-white p-6 text-[#2B2B2B] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                  <BrandLogo variant="light" className="h-10 w-auto" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-[#2B2B2B]"
                    aria-label="Cerrar menú móvil"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1" aria-label="Menú móvil">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="rounded-lg px-3 py-3.5 font-heading text-sm font-semibold uppercase tracking-[0.12em] text-[#2B2B2B] transition-colors hover:bg-[#F8F9FA] hover:text-[#C68B2C]"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 border-t border-neutral-200 pt-5">
                <a
                  href="#vender"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#vender');
                  }}
                  className="flex w-full items-center justify-center rounded-lg bg-[#C68B2C] px-5 py-3 font-heading text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B07922]"
                >
                  Vender mi propiedad
                </a>
                <p className="text-center text-xs leading-relaxed text-[#666666]">
                  {RE9_CONTACT.address}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
