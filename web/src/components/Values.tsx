import React from 'react';
import { VALUES } from '../data/homeContent';
import { Container } from './ui/Container';
import { SectionHeader } from './ui/SectionHeader';

export const Values: React.FC = () => {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <Container>
        <SectionHeader
          eyebrow="Por qué Yorokobu"
          title="El valor de lo hecho despacio"
          description="Cuatro compromisos que se ven en cada pieza: las manos, la técnica, la unicidad y el encargo a medida."
        />
        <div className="mt-16 grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <article key={value.number} className="bg-paper px-6 py-10 sm:px-8">
              <span className="font-serif text-4xl text-ink/20">{value.number}</span>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-ink">{value.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">{value.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
};
