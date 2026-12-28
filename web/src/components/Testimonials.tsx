import React from 'react';
import { TESTIMONIALS } from '../data/homeContent';
import { Container } from './ui/Container';
import { SectionHeader } from './ui/SectionHeader';

export const Testimonials: React.FC = () => {
  return (
    <section className="bg-sand/40 py-24 sm:py-32">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Clientes"
          title="Piezas que ya tienen casa"
          description="Voces de quienes encargaron un mural, un retrato o un rótulo. Ejemplos representativos mientras reunimos más testimonios."
        />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote key={item.name} className="flex flex-col border-t border-ink/15 pt-8">
              <p className="font-serif text-xl leading-relaxed text-ink">“{item.quote}”</p>
              <footer className="mt-8">
                <cite className="not-italic text-sm font-medium text-ink">{item.name}</cite>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-ink/45">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
};
