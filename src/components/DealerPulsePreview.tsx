import React from 'react';
import { ArrowRight, Database, FileDown, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Clean architectural visual preview for DealerPulse until project screenshots are uploaded.
 * Clearly labeled as an Architecture Preview so no UI is presented as a fake screenshot.
 */
export const DealerPulsePreview: React.FC = () => {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-[#0c1d38] p-4 text-slate-100 sm:p-5">
      {/* Subtle grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
        aria-hidden="true"
      />

      {/* Top chrome */}
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/30">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-xs font-bold tracking-tight text-white">
            DealerPulse <span className="font-normal text-slate-400">· S4 Sales AI</span>
          </span>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-slate-300">
          Architecture Preview
        </span>
      </div>

      {/* Pipeline flow */}
      <div className="relative my-3 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 backdrop-blur-xs">
          <div className="flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider text-blue-300">
            <Sparkles className="h-2.5 w-2.5" />
            <span>Query</span>
          </div>
          <p className="mt-1 text-[10px] font-semibold leading-tight text-white">
            FordLLM Agent
          </p>
          <p className="mt-0.5 text-[9px] text-slate-400">LangGraph routing</p>
        </div>

        <ArrowRight className="h-3 w-3 text-slate-500" aria-hidden="true" />

        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 backdrop-blur-xs">
          <div className="flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider text-cyan-300">
            <Database className="h-2.5 w-2.5" />
            <span>Data</span>
          </div>
          <p className="mt-1 text-[10px] font-semibold leading-tight text-white">
            BigQuery
          </p>
          <p className="mt-0.5 text-[9px] text-slate-400">Prefetched SQL</p>
        </div>

        <ArrowRight className="h-3 w-3 text-slate-500" aria-hidden="true" />

        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 backdrop-blur-xs">
          <div className="flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider text-teal-300">
            <FileDown className="h-2.5 w-2.5" />
            <span>Output</span>
          </div>
          <p className="mt-1 text-[10px] font-semibold leading-tight text-white">
            Cached PDF
          </p>
          <p className="mt-0.5 text-[9px] text-slate-400">GCP storage</p>
        </div>
      </div>

      {/* Bottom metrics bar */}
      <div className="relative flex items-center justify-between gap-2 rounded-lg border border-teal-400/20 bg-teal-500/10 px-3 py-1.5">
        <div className="flex items-center gap-1.5 text-[10px] font-medium text-teal-200">
          <ShieldCheck className="h-3.5 w-3.5 text-teal-300" />
          <span>Governed analytics · Phoenix observability</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] font-semibold text-white">
          <span className="text-teal-300">−43% ms</span>
          <span className="text-slate-500">|</span>
          <span className="text-blue-300">−50% cost</span>
        </div>
      </div>
    </div>
  );
};
