import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-terracotta">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed text-ink/70 ${align === 'center' ? 'mx-auto max-w-xl' : 'max-w-lg'}`}>
          {description}
        </p>
      )}
    </div>
  );
};
