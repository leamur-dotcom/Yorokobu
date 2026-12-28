import React from 'react';
import { Instagram } from 'lucide-react';
import { Container } from './ui/Container';

interface FooterProps {
  isSubpage?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isSubpage = false }) => {
  const homeLink = (hash: string) => (isSubpage ? `/${hash}` : hash);

  return (
    <footer id="contacto" className="bg-ink text-paper">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href={homeLink('#top')} className="font-serif text-2xl font-semibold tracking-tight">
              Yorokobu Cerámica
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/65">
              Taller de gres y cuerda seca en Barcelona. Piezas únicas, murales a medida y encargos hechos a mano.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-paper/45">Navegación</h4>
            <ul className="mt-5 space-y-3 text-sm text-paper/75">
              <li><a href={homeLink('#coleccion')} className="hover:text-paper">Colección</a></li>
              <li><a href={homeLink('#oficio')} className="hover:text-paper">El Oficio</a></li>
              <li><a href={homeLink('#encargo')} className="hover:text-paper">Encargos</a></li>
              <li><a href="/azulejos-murales-a-medida/" className="hover:text-paper">Azulejos y murales</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-paper/45">Estudio</h4>
            <ul className="mt-5 space-y-3 text-sm text-paper/75">
              <li>Barcelona, Catalunya</li>
              <li>
                <a href="mailto:hola@yorokobuceramica.com" className="hover:text-paper">
                  hola@yorokobuceramica.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/yorokobu.ceramica"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-paper"
                >
                  <Instagram className="h-4 w-4" />
                  @yorokobu.ceramica
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-paper/10 pt-8 text-xs text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Yorokobu Cerámica. Todos los derechos reservados.</p>
          <p>Cerámica artesanal · Cuerda seca · Gres a 1220 °C</p>
        </div>
      </Container>
    </footer>
  );
};
