import {
  Activity,
  CheckCircle2,
  Cpu,
  FileCheck2,
  Lock,
  Package,
  ShieldCheck,
  Sparkles,
  Users
} from 'lucide-react';

/**
 * Renders an architectural system preview graphic tailored to each verified
 * project (used in place of fabricated stock photos or invented screenshots).
 */
export function ProjectPreview({ kind }) {
  if (kind === 'grading') {
    return (
      <div className="relative h-48 sm:h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-obsidian-850 to-slate-950 border border-slate-800 p-4 flex flex-col justify-between text-slate-200">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-electric-400">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-400" />
            SYSTEM ARCHITECTURE
          </span>
          <span>RBAC · REST API</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-auto">
          <div className="rounded-lg bg-obsidian-900/90 border border-slate-700/70 p-2.5">
            <Users className="w-4 h-4 text-electric-400 mb-1.5" aria-hidden="true" />
            <p className="text-[11px] font-semibold text-white">Student Portal</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Submit &amp; Track</p>
          </div>
          <div className="rounded-lg bg-electric-500/10 border border-electric-500/40 p-2.5">
            <FileCheck2 className="w-4 h-4 text-electric-300 mb-1.5" aria-hidden="true" />
            <p className="text-[11px] font-semibold text-white">Node REST API</p>
            <p className="text-[10px] text-electric-200/80 mt-0.5">Auth &amp; Rubrics</p>
          </div>
          <div className="rounded-lg bg-obsidian-900/90 border border-slate-700/70 p-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 mb-1.5" aria-hidden="true" />
            <p className="text-[11px] font-semibold text-white">Teacher Panel</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Grade &amp; Analytics</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-slate-800/90 pt-2">
          <span>React + Vite Client</span>
          <span>MongoDB Persistence</span>
        </div>
      </div>
    );
  }

  if (kind === 'vaccine') {
    return (
      <div className="relative h-48 sm:h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-obsidian-850 to-slate-950 border border-slate-800 p-4 flex flex-col justify-between text-slate-200">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            HEALTHCARE WORKFLOW
          </span>
          <span>PHP · MySQL</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-auto">
          <div className="rounded-lg bg-obsidian-900/90 border border-slate-700/70 p-2.5">
            <ShieldCheck className="w-4 h-4 text-electric-400 mb-1.5" aria-hidden="true" />
            <p className="text-[11px] font-semibold text-white">Citizen Auth</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Validated Signup</p>
          </div>
          <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/35 p-2.5">
            <Activity className="w-4 h-4 text-emerald-400 mb-1.5" aria-hidden="true" />
            <p className="text-[11px] font-semibold text-white">Scheduling</p>
            <p className="text-[10px] text-emerald-200/80 mt-0.5">Slot Allocation</p>
          </div>
          <div className="rounded-lg bg-obsidian-900/90 border border-slate-700/70 p-2.5">
            <FileCheck2 className="w-4 h-4 text-indigoGlow-400 mb-1.5" aria-hidden="true" />
            <p className="text-[11px] font-semibold text-white">Admin Console</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Dose Records</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-slate-800/90 pt-2">
          <span>Real-Time Validation</span>
          <span>Relational Schema</span>
        </div>
      </div>
    );
  }

  if (kind === 'parcel') {
    return (
      <div className="relative h-48 sm:h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-obsidian-850 to-slate-950 border border-slate-800 p-4 flex flex-col justify-between text-slate-200">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-indigoGlow-400">
            <span className="h-1.5 w-1.5 rounded-full bg-indigoGlow-400" />
            CAMPUS LOGISTICS
          </span>
          <span>Django · OTP Auth</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-auto">
          <div className="rounded-lg bg-obsidian-900/90 border border-slate-700/70 p-2.5">
            <Package className="w-4 h-4 text-electric-400 mb-1.5" aria-hidden="true" />
            <p className="text-[11px] font-semibold text-white">Intake Log</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Parcel Registry</p>
          </div>
          <div className="rounded-lg bg-indigoGlow-500/10 border border-indigoGlow-400/35 p-2.5">
            <Sparkles className="w-4 h-4 text-indigoGlow-400 mb-1.5" aria-hidden="true" />
            <p className="text-[11px] font-semibold text-white">Alert Engine</p>
            <p className="text-[10px] text-indigoGlow-200/80 mt-0.5">Student Notify</p>
          </div>
          <div className="rounded-lg bg-obsidian-900/90 border border-slate-700/70 p-2.5">
            <Lock className="w-4 h-4 text-emerald-400 mb-1.5" aria-hidden="true" />
            <p className="text-[11px] font-semibold text-white">6-Digit OTP</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Verified Pickup</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-slate-800/90 pt-2">
          <span>Django Backend</span>
          <span>Secure Handoff</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 sm:h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-obsidian-850 to-slate-950 border border-slate-800 p-4 flex flex-col justify-between text-slate-200">
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span className="inline-flex items-center gap-1.5 text-blue-400">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
          AI INSIGHTS PIPELINE
        </span>
        <span>Python · NLP</span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 my-auto">
        <div className="rounded-lg bg-obsidian-900/90 border border-slate-700/70 p-2.5">
          <Users className="w-4 h-4 text-slate-300 mb-1.5" aria-hidden="true" />
          <p className="text-[11px] font-semibold text-white">Review Corpus</p>
          <p className="text-[10px] text-slate-400 mt-0.5">Raw Feedback</p>
        </div>
        <div className="rounded-lg bg-electric-500/10 border border-electric-500/40 p-2.5">
          <Cpu className="w-4 h-4 text-electric-400 mb-1.5" aria-hidden="true" />
          <p className="text-[11px] font-semibold text-white">Analysis Engine</p>
          <p className="text-[10px] text-electric-200/80 mt-0.5">Theme Scoring</p>
        </div>
        <div className="rounded-lg bg-obsidian-900/90 border border-slate-700/70 p-2.5">
          <Sparkles className="w-4 h-4 text-indigoGlow-400 mb-1.5" aria-hidden="true" />
          <p className="text-[11px] font-semibold text-white">Insights</p>
          <p className="text-[10px] text-slate-400 mt-0.5">Actionable View</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-slate-800/90 pt-2">
        <span>Python Pipeline</span>
        <span>Customer Intelligence</span>
      </div>
    </div>
  );
}
