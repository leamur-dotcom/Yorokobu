import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse';

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-ink text-paper hover:bg-terracotta border border-ink hover:border-terracotta',
  secondary:
    'bg-transparent text-ink border border-ink/25 hover:border-ink hover:bg-ink hover:text-paper',
  ghost:
    'bg-transparent text-ink border-b border-ink/30 rounded-none px-0 hover:border-terracotta hover:text-terracotta',
  inverse:
    'bg-paper text-ink border border-paper hover:bg-terracotta hover:text-paper hover:border-terracotta',
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  className = '',
}) => {
  const classes = `inline-flex items-center justify-center gap-2 px-6 py-3 text-[13px] font-medium tracking-[0.14em] uppercase transition-all duration-300 cursor-pointer ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
};
