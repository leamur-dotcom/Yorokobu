import React, { useState } from 'react';
import { COLLECTION_ITEMS } from '../data/ceramics';
import { FEATURED_ITEMS } from '../data/homeContent';
import { CollectionItem } from '../types';
import { Container } from './ui/Container';
import { SectionHeader } from './ui/SectionHeader';
import { Button } from './ui/Button';
import { ProductCard } from './ProductCard';
import { X } from 'lucide-react';

interface FeaturedCollectionProps {
  onSelectItemForCommission: (item: CollectionItem) => void;
}

export const FeaturedCollection: React.FC<FeaturedCollectionProps> = ({
  onSelectItemForCommission,
}) => {
  const [showAll, setShowAll] = useState(false);
  const [activeItem, setActiveItem] = useState<CollectionItem | null>(null);
  const items = showAll ? COLLECTION_ITEMS : FEATURED_ITEMS;

  return (
    <section id="coleccion" className="bg-paper py-24 sm:py-32">
      <Container>
        <div className="mb-14 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Colección"
            title="Piezas destacadas"
            description="Azulejos, retratos, vajilla y vasijas de autor. Todas modeladas y esmaltadas a mano, una por una."
          />
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onView={setActiveItem}
              onCommission={onSelectItemForCommission}
            />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          {showAll ? (
            <Button variant="secondary" href="#encargo">
              Encargar una pieza
            </Button>
          ) : (
            <Button variant="secondary" onClick={() => setShowAll(true)}>
              Ver toda la colección
            </Button>
          )}
        </div>
      </Container>

      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-[2px]">
          <div className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-paper shadow-2xl md:grid-cols-2">
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              className="absolute right-3 top-3 z-10 bg-ink p-2 text-paper hover:bg-terracotta transition-colors cursor-pointer"
              aria-label="Cerrar"
            >
              <X className="h-4 w-4" />
            </button>
            <img src={activeItem.image} alt={activeItem.title} className="h-64 w-full object-cover md:h-full" />
            <div className="flex flex-col p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-ink/45">{activeItem.categoryLabel}</p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">{activeItem.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">{activeItem.longDescription}</p>
              <p className="mt-6 text-sm text-ink">{activeItem.priceFrom}</p>
              <Button
                className="mt-8"
                onClick={() => {
                  const item = activeItem;
                  setActiveItem(null);
                  onSelectItemForCommission(item);
                }}
              >
                Encargar esta pieza
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
