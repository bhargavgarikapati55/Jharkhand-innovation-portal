import React from 'react';

export default function Badge({
  children,
  variant = 'default', // 'default' | 'primary' | 'secondary' | 'warning' | 'success' | 'danger'
  size = 'md', // 'sm' | 'md'
  className = '',
  icon: Icon
}) {
  const variants = {
    default: 'bg-surface-container-high text-on-surface-variant border-outline-variant/40',
    primary: 'bg-primary-fixed/60 text-primary-container border-primary-fixed-dim font-medium',
    secondary: 'bg-secondary-fixed/60 text-secondary border-secondary-fixed-dim font-medium',
    warning: 'bg-tertiary-fixed/60 text-tertiary-container border-tertiary-fixed-dim font-medium',
    success: 'bg-primary-container/15 text-primary border-primary/20 font-medium',
    danger: 'bg-error-container/40 text-error border-error/20 font-medium'
  };

  const sizes = {
    sm: 'text-[11px] px-2.5 py-0.5 rounded-md gap-1',
    md: 'text-xs px-3 py-1 rounded-full gap-1.5'
  };

  return (
    <span
      className={`inline-flex items-center border font-sans tracking-wide ${variants[variant] || variants.default} ${sizes[size] || sizes.md} ${className}`}
    >
      {Icon && <Icon className="w-3 h-3 shrink-0" />}
      <span>{children}</span>
    </span>
  );
}
