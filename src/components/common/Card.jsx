import React from 'react';

export default function Card({
  children,
  className = '',
  hoverEffect = false,
  glass = true,
  onClick,
  ...props
}) {
  const baseClasses = glass
    ? 'glass-card rounded-2xl p-6 transition-all duration-300'
    : 'bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-sm transition-all duration-300';

  const hoverClasses = hoverEffect
    ? 'hover:-translate-y-1 hover:shadow-hover hover:border-primary/30 cursor-pointer'
    : '';

  return (
    <div
      onClick={onClick}
      className={`${baseClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
