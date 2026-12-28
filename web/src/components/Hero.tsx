import React from 'react';
import { ArrowRight } from 'lucide-react';
import casaBatllo from '../assets/images/arquitectura-casa-batlo.jpg';
import { Button } from './ui/Button';

interface HeroProps {
  onOpenCommission: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCommission }) => {
  return (
    <section id="top" className="relative">
      <div className="relative mt-[4.5rem] h-[calc(100vh-4.5rem)] min-h-[520px] max-h-[880px] overflow-hidden bg-sand lg:mt-20 lg:h-[calc(100vh-5rem)]">
        <img
          src={casaBatllo}
          alt="Mural de cuerda seca Yorokobu Cerámica, inspirado en la Casa Batlló"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/25 to-ink/10" />

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
            <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-paper/80">
              Barcelona · Gres · Cuerda seca
            </p>
            <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-paper sm:text-5xl lg:text-6xl">
              Piezas hechas para quedarse.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/85 sm:text-lg">
              Cerámica hecha a mano con técnica de cuerda seca. Azulejos, murales y objetos únicos, cocidos a 1220 °C.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="#coleccion" variant="inverse">
                Ver colección
                <ArrowRight className="h-4 w-4" />
              </Button>
              <button
                type="button"
                onClick={onOpenCommission}
                className="px-6 py-3 text-[13px] font-medium uppercase tracking-[0.14em] text-paper border border-paper/50 hover:border-paper hover:bg-paper/10 transition-all cursor-pointer"
              >
                Encargar pieza
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
