import React from 'react';

export default function Button({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size = 'md', // 'sm' | 'md' | 'lg'
  className = '',
  loading = false,
  disabled = false,
  icon: Icon,
  iconRight: IconRight,
  type = 'button',
  onClick,
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants = {
    primary: 'bg-primary text-on-primary hover:bg-primary-container focus:ring-primary shadow-sm hover:shadow-md active:scale-[0.98]',
    secondary: 'bg-secondary text-on-secondary hover:bg-secondary/90 focus:ring-secondary shadow-sm hover:shadow-md active:scale-[0.98]',
    outline: 'bg-transparent border-2 border-secondary text-secondary hover:bg-secondary-fixed/30 focus:ring-secondary active:scale-[0.98]',
    outlineEmerald: 'bg-transparent border-2 border-primary text-primary hover:bg-primary-fixed/30 focus:ring-primary active:scale-[0.98]',
    tertiary: 'bg-tertiary text-on-tertiary hover:bg-tertiary-container focus:ring-tertiary active:scale-[0.98]',
    ghost: 'bg-transparent text-on-surface hover:bg-surface-container active:scale-[0.98]',
    danger: 'bg-error text-on-error hover:bg-error/90 focus:ring-error shadow-sm active:scale-[0.98]'
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 min-h-[36px] gap-1.5',
    md: 'text-sm px-5 py-2.5 min-h-[44px] gap-2',
    lg: 'text-base px-7 py-3.5 min-h-[48px] gap-2.5'
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4 text-current" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}

      <span>{children}</span>

      {!loading && IconRight ? <IconRight className="w-4 h-4 shrink-0" /> : null}
    </button>
  );
}
