import React from 'react';
import clsx from 'clsx';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

export function Select({ label, className, id, children, ...props }: SelectProps) {
  const selectId = id || React.useId();
  return (
    <div className={clsx('w-full', className)}>
      {label && (
        <label htmlFor={selectId} className="block text-sm text-muted-foreground mb-1">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className="w-full px-3 py-2.5 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        {...props}
      >
        {children}
      </select>
    </div>
  );
}
