import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'whatsapp' | 'ghost';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-cobalt text-white hover:bg-cobalt-hover border border-cobalt',
  secondary: 'bg-transparent text-ink hover:bg-ink hover:text-paper border border-ink',
  whatsapp: 'bg-whatsapp text-white hover:bg-whatsapp-hover border border-whatsapp',
  ghost: 'bg-transparent text-ink hover:text-cobalt border border-transparent',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({ variant = 'primary', className = '', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`} {...props} />;
}

interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
}

export function ButtonLink({ variant = 'primary', className = '', ...props }: ButtonLinkProps) {
  return <a className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`} {...props} />;
}
