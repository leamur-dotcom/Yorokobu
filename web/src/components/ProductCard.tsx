import React from 'react';
import { CollectionItem } from '../types';

interface ProductCardProps {
  item: CollectionItem;
  onView: (item: CollectionItem) => void;
  onCommission: (item: CollectionItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ item, onView, onCommission }) => {
  const isAzulejos = item.category === 'azulejos';
  const isMascotas = item.category === 'mascotas';
  const whatsappMessage = `Hola, me interesa encargar ${item.title} por ${item.priceFrom}.`;
  const whatsappUrl = `https://wa.me/34645488042?text=${encodeURIComponent(whatsappMessage)}`;

  const media = (
    <div className={`relative w-full ${isMascotas ? 'aspect-square' : 'aspect-[4/5]'} overflow-hidden bg-sand`}>
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
      {item.badge && (
        <span className="absolute left-4 top-4 bg-paper/95 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-ink">
          {item.badge}
        </span>
      )}
    </div>
  );

  return (
    <article className="group flex h-full flex-col">
      {isAzulejos ? (
        <a href="/azulejos-murales-a-medida/" className="block">
          {media}
        </a>
      ) : (
        <button type="button" onClick={() => onView(item)} className="block text-left cursor-pointer">
          {media}
        </button>
      )}

      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[11px] uppercase tracking-[0.2em] text-ink/45">{item.categoryLabel}</p>
        <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-ink">
          {isAzulejos ? (
            <a href="/azulejos-murales-a-medida/" className="transition-colors hover:text-terracotta">
              {item.title}
            </a>
          ) : (
            item.title
          )}
        </h3>
        <p className={`mt-2 ${isMascotas ? 'line-clamp-3' : 'line-clamp-2'} text-sm leading-relaxed text-ink/65`}>
          {item.description}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <span className="text-[13px] tracking-wide text-ink">{item.priceFrom}</span>
          {isMascotas ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-ink px-3 py-2 text-center text-[11px] uppercase tracking-[0.18em] text-paper transition-colors hover:bg-terracotta"
            >
              Encargar por WhatsApp
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onCommission(item)}
              className="cursor-pointer text-[11px] uppercase tracking-[0.18em] text-terracotta transition-colors hover:text-ink"
            >
              Encargar
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
