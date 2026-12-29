import React from 'react';
import { CheckCircle2, CircleDot, Clock } from 'lucide-react';

export default function ChallengeTracker({ timeline }) {
  if (!timeline || timeline.length === 0) return null;

  return (
    <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-sm">
      <h3 className="font-headline text-sm font-bold text-primary uppercase tracking-wider mb-6">
        Government Resolution Pipeline
      </h3>

      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {timeline.map((item, idx) => {
            const isLast = idx === timeline.length - 1;
            const isCurrent = !item.done && (idx === 0 || timeline[idx - 1]?.done);

            return (
              <div key={item.step} className="relative flex md:flex-col items-start gap-3">
                {/* Horizontal Connector Line for Desktop */}
                {!isLast && (
                  <div
                    className={`hidden md:block absolute top-3.5 left-8 right-[-2rem] h-0.5 z-0 ${
                      item.done ? 'bg-primary' : 'bg-outline-variant/30'
                    }`}
                  />
                )}

                {/* Step Circle */}
                <div className="relative z-10 shrink-0">
                  {item.done ? (
                    <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-sm">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  ) : isCurrent ? (
                    <div className="w-7 h-7 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center ring-4 ring-tertiary-fixed/30 shadow-sm animate-pulse">
                      <CircleDot className="w-4 h-4 text-tertiary-container" />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-surface-container-high text-outline flex items-center justify-center">
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>

                {/* Step Text */}
                <div className="pt-0.5 md:pt-2">
                  <div
                    className={`text-xs font-bold leading-snug ${
                      item.done
                        ? 'text-primary'
                        : isCurrent
                        ? 'text-tertiary-container font-extrabold'
                        : 'text-on-surface-variant/70'
                    }`}
                  >
                    {item.step}
                  </div>
                  <div className="text-[11px] text-on-surface-variant font-medium mt-0.5">
                    {item.date}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
