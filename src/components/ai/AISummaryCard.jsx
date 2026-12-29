import React from 'react';
import { Sparkles, Hash, Layers } from 'lucide-react';

/**
 * AISummaryCard Component
 * 
 * Displays synthesized AI summary and semantic tags.
 * Designed to connect to Supabase `ai_summary` and `ai_keywords` columns.
 */
export default function AISummaryCard({
  summary = "AI-assisted synthesis highlighting key technical requirements, community impact, and domain feasibility.",
  keywords = ["Agro-tech", "Rural Irrigation", "Renewable Power"],
  className = ""
}) {
  return (
    <div className={`glass-card rounded-2xl p-4 border border-secondary/30 bg-secondary-fixed/20 ${className}`}>
      <div className="flex items-center gap-2 mb-2 text-secondary">
        <Sparkles className="w-4 h-4 text-secondary" />
        <span className="font-headline text-xs font-bold uppercase tracking-wider">
          AI Problem Insights
        </span>
      </div>

      <p className="text-xs text-on-surface leading-relaxed mb-3">
        {summary}
      </p>

      {keywords && keywords.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-bold text-on-surface-variant flex items-center gap-0.5">
            <Hash className="w-3 h-3" /> Keywords:
          </span>
          {keywords.map((kw, i) => (
            <span
              key={i}
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/70 border border-outline-variant/30 text-primary"
            >
              {kw}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
