import React from 'react';
import proceso from '../assets/images/cuerdaseca-proceso.jpg';
import jarron from '../assets/images/escultura-jarron_2.jpg';
import { CRAFT_STEPS } from '../data/homeContent';
import { Container } from './ui/Container';
import { SectionHeader } from './ui/SectionHeader';

export const Craft: React.FC = () => {
  return (
    <section id="oficio" className="border-y border-ink/8 bg-sand/50 py-24 sm:py-32">
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="El oficio"
              title="Cuerda seca: el trazo que guarda el color"
              description="Una técnica tradicional de la Península Ibérica. El cordón de cera impide que los esmaltes se mezclen en el horno y deja una línea oscura, mate, que encuadra cada color."
            />
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/70">
              En Yorokobu ese gesto se hace a mano, sobre gres, en un taller de una sola persona. Por eso cada pieza tarda lo que tiene que tardar: dibujo, cera, esmalte y fuego.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <img
              src={proceso}
              alt="Proceso de cuerda seca en el taller: trazado de cera sobre gres"
              loading="lazy"
              className="h-full min-h-[280px] w-full object-cover"
            />
            <img
              src={jarron}
              alt="Vasija de gres esmaltada con cuerda seca"
              loading="lazy"
              className="mt-10 h-[calc(100%-2.5rem)] min-h-[280px] w-full object-cover sm:mt-16"
            />
          </div>
        </div>

        <ol className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {CRAFT_STEPS.map((step) => (
            <li key={step.number}>
              <span className="font-serif text-3xl text-terracotta/80">{step.number}</span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
};
