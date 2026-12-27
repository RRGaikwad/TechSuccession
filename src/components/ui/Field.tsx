import React from 'react';

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

export function Field({ id, label, required = false, error, hint, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {required && <span className="text-cobalt ml-1" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-grey">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-red-700 font-medium">
          {error}
        </p>
      )}
    </div>
  );
}

export const fieldInputClasses =
  'w-full min-h-[44px] px-3.5 py-2.5 bg-surface border border-line rounded-md text-ink text-base placeholder:text-grey/70 transition-colors duration-150 focus:outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 disabled:opacity-60';
