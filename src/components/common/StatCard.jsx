import React from 'react';

export default function StatCard({
  icon: Icon,
  value,
  label,
  subtext,
  iconColor = 'text-secondary',
  bgColor = 'bg-surface-container-lowest',
  className = ''
}) {
  return (
    <div
      className={`flex flex-col items-center text-center p-6 ${bgColor} rounded-2xl shadow-soft border border-outline-variant/30 hover:shadow-hover hover:-translate-y-0.5 transition-all duration-300 ${className}`}
    >
      {Icon && (
        <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center mb-3">
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
      )}
      <div className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-1 tracking-tight">
        {value}
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-0.5 font-body">
        {label}
      </p>
      {subtext && (
        <span className="text-[11px] text-on-surface-variant/70 font-medium">
          {subtext}
        </span>
      )}
    </div>
  );
}
