import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Container } from './ui/Container';
import { Button } from './ui/Button';

interface HeaderProps {
  onOpenCommission: () => void;
  isSubpage?: boolean;
}

const NAV = [
  { label: 'Inicio', hash: '#top' },
  { label: 'Colección', hash: '#coleccion' },
  { label: 'El Oficio', hash: '#oficio' },
  { label: 'Encargos', hash: '#encargo' },
  { label: 'Contacto', hash: '#contacto' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenCommission, isSubpage = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hrefFor = (hash: string) => (isSubpage ? `/${hash}` : hash);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-paper/95 backdrop-blur-md transition-shadow duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'border-ink/8 shadow-[0_8px_30px_rgba(33,29,26,0.05)]'
          : 'border-transparent'
      }`}
    >
      <Container className="flex h-[4.5rem] items-center justify-between lg:h-20">
        <a href={hrefFor('#top')} className="group flex flex-col leading-none">
          <span className="font-serif text-[1.35rem] font-semibold tracking-tight text-ink sm:text-[1.5rem]">
            Yorokobu
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.32em] text-ink/50 group-hover:text-terracotta transition-colors">
            Cerámica
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {NAV.map((item) => (
            <a
              key={item.hash}
              href={hrefFor(item.hash)}
              className="text-[12px] uppercase tracking-[0.18em] text-ink/70 hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button onClick={onOpenCommission} className="px-5 py-2.5 text-[11px]">
            Encargar pieza
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="lg:hidden p-2 text-ink cursor-pointer"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-ink/8 bg-paper">
          <Container className="flex flex-col gap-1 py-6">
            {NAV.map((item) => (
              <a
                key={item.hash}
                href={hrefFor(item.hash)}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm uppercase tracking-[0.16em] text-ink"
              >
                {item.label}
              </a>
            ))}
            <Button
              className="mt-4 w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommission();
              }}
            >
              Encargar pieza
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
};
