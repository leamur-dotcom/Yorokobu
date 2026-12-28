import React, { useEffect } from 'react';
import { ArrowRight, Check, ChevronRight, Flame, Ruler, Send, Sparkles } from 'lucide-react';
import { CollectionItem } from '../types';
import processImage from '../assets/images/cuerdaseca-proceso.jpg';
import casaBatlloImage from '../assets/images/arquitectura-casa-batlo.jpg';
import { Header } from './Header';
import { CommissionForm } from './CommissionForm';
import { Footer } from './Footer';

interface AzulejosMuralesPageProps {
  item: CollectionItem;
  preselectedItem: CollectionItem | null;
  onSelectItemForCommission: (item: CollectionItem) => void;
  onClearPreselection: () => void;
  onOpenCommission: () => void;
}

export const AzulejosMuralesPage: React.FC<AzulejosMuralesPageProps> = ({
  item,
  preselectedItem,
  onSelectItemForCommission,
  onClearPreselection,
  onOpenCommission,
}) => {
  useEffect(() => {
    document.title = 'Azulejos y Murales a Medida | Yorokobu Cerámica';
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute(
      'content',
      'Diseño y creación de azulejos y murales cerámicos a medida en gres y cuerda seca. Piezas hechas a mano en Barcelona para interiores y exteriores.',
    );
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#211d1a] selection:bg-[#34548d] selection:text-white flex flex-col font-sans">
      <Header onOpenCommission={onOpenCommission} isSubpage />

      <main className="flex-1">
        <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 relative overflow-hidden border-b border-[#211d1a]/10">
          <div className="absolute inset-0 ceramic-texture pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <nav aria-label="Migas de pan" className="flex items-center gap-2 text-xs font-mono text-[#211d1a]/60 mb-8">
              <a href="/#coleccion" className="hover:text-[#c35232]">Colección</a>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#34548d]">Azulejos &amp; Murales a Medida</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#eae4d5] border border-[#211d1a]/15 px-3.5 py-1.5 text-xs font-mono font-medium mb-6">
                  <Sparkles className="w-4 h-4 text-[#c35232]" />
                  Diseño cerámico artesanal · Barcelona
                </span>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-6">
                  Azulejos &amp; Murales <span className="italic text-[#34548d]">a Medida</span>
                </h1>
                <p className="text-base sm:text-lg leading-relaxed text-[#211d1a]/80 max-w-xl mb-8">
                  {item.description}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => onSelectItemForCommission(item)}
                    className="px-6 py-3.5 bg-[#211d1a] hover:bg-[#c35232] text-[#f7f4ed] rounded-xl font-medium transition-colors shadow-md flex items-center gap-2 cursor-pointer"
                  >
                    Cuéntame tu proyecto <ArrowRight className="w-4 h-4" />
                  </button>
                  <a href="#proceso" className="px-2 py-3 text-sm font-medium text-[#34548d] hover:text-[#c35232] underline decoration-dotted underline-offset-4">
                    Conocer el proceso
                  </a>
                </div>
                <p className="mt-6 text-xs font-mono text-[#211d1a]/65">{item.priceFrom} · {item.tag}</p>
              </div>

              <figure className="relative max-w-xl mx-auto w-full">
                <div className="absolute -bottom-3 -right-3 inset-0 rounded-2xl bg-[#34548d] border-2 border-[#211d1a]" />
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#211d1a] bg-[#eae4d5] shadow-xl">
                  <img src={item.image} alt="Mural cerámico hecho a mano con técnica de cuerda seca" className="w-full h-full object-cover" />
                  <figcaption className="absolute bottom-4 left-4 right-4 rounded-xl border border-[#211d1a]/15 bg-[#f7f4ed]/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm font-medium">Una pieza diseñada para tu espacio</span>
                    <span className="shrink-0 px-2 py-1 rounded bg-[#c35232] text-white font-mono text-[10px] uppercase">Hecho a mano</span>
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-white/40 border-b border-[#211d1a]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-mono text-[#c35232] uppercase tracking-widest font-semibold mb-2">Pieza por pieza</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">Cerámica pensada para el lugar donde vivirá</h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#211d1a]/75">{item.longDescription}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
              <div className="p-5 rounded-2xl bg-[#eae4d5]/60 border border-[#211d1a]/15">
                <Ruler className="w-5 h-5 text-[#d99138] mb-3" />
                <h3 className="font-serif font-bold mb-1">Formato flexible</h3>
                <p className="text-xs leading-relaxed text-[#211d1a]/70">{item.dimensions}</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#eae4d5]/60 border border-[#211d1a]/15">
                <Flame className="w-5 h-5 text-[#c35232] mb-3" />
                <h3 className="font-serif font-bold mb-1">Gres de alta temperatura</h3>
                <p className="text-xs leading-relaxed text-[#211d1a]/70">Cocción a {item.firingTemp}</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#eae4d5]/60 border border-[#211d1a]/15">
                <Sparkles className="w-5 h-5 text-[#34548d] mb-3" />
                <h3 className="font-serif font-bold mb-1">Diseño personalizado</h3>
                <p className="text-xs leading-relaxed text-[#211d1a]/70">Boceto previo y esmaltes minerales definidos para cada proyecto.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center" id="proceso">
              <div className="rounded-2xl overflow-hidden border-2 border-[#211d1a] aspect-[4/3] bg-[#eae4d5]">
                <img src={processImage} alt="Proceso artesanal de decoración cerámica con cuerda seca" className="w-full h-full object-cover" />
              </div>
              <div className="lg:px-4">
                <p className="text-xs font-mono text-[#34548d] uppercase tracking-widest font-semibold mb-2">Del dibujo al horno</p>
                <h2 className="font-serif text-3xl font-bold mb-5">Un proceso cuidado en cada detalle</h2>
                <ul className="space-y-3">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed">
                      <Check className="w-4 h-4 text-[#486e58] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex items-center gap-4">
                  <img src={casaBatlloImage} alt="Detalle de mural cerámico en un espacio arquitectónico" className="w-20 h-20 rounded-xl object-cover border border-[#211d1a]/20" />
                  <p className="text-xs leading-relaxed text-[#211d1a]/70 max-w-xs">Cada encargo empieza con una conversación sobre el espacio, las medidas y la idea que quieres llevar a la cerámica.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16 bg-[#211d1a] text-[#f7f4ed]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-xs font-mono text-[#d99138] uppercase tracking-widest font-semibold mb-3">Tu espacio, tu diseño</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">¿Tienes una pared esperando su mural?</h2>
            <p className="text-sm sm:text-base text-[#f7f4ed]/75 max-w-2xl mx-auto mb-7">Cuéntame dónde irá, qué medidas tienes y qué te gustaría ver. Prepararemos una propuesta para empezar.</p>
            <button
              onClick={() => onSelectItemForCommission(item)}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#c35232] hover:bg-[#d99138] text-white rounded-xl font-medium transition-colors cursor-pointer"
            >
              Solicitar una propuesta <Send className="w-4 h-4" />
            </button>
          </div>
        </section>

        <section className="scroll-mt-28">
          <CommissionForm
            preselectedItem={preselectedItem}
            onClearPreselection={onClearPreselection}
          />
        </section>
      </main>

      <Footer isSubpage />
    </div>
  );
};
