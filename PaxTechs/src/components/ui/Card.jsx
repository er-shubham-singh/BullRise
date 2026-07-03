import React from 'react';

export const Card = ({
  children,
  className = '',
  hoverEffect = true,
  padded = true,
  ...props
}) => {
  // Use bg-background-card instead of hardcoded white so it shifts color in dark mode
  const baseClasses = 'bg-background-card rounded-xl border border-border shadow-sm overflow-hidden transition-all duration-300';
  const hoverClasses = hoverEffect ? 'hover:-translate-y-1 hover:shadow-lg hover:border-primary/30' : '';
  const paddingClasses = padded ? 'p-5 sm:p-6 md:p-8' : '';

  return (
    <div
      className={`${baseClasses} ${hoverClasses} ${paddingClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
