import React from 'react';

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export function Chip({ selected = false, className = '', type = 'button', ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={`inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm font-medium rounded-md border transition-colors duration-150 cursor-pointer ${
        selected
          ? 'bg-ink text-paper border-ink'
          : 'bg-surface text-ink border-line hover:border-ink'
      } ${className}`}
      {...props}
    />
  );
}
