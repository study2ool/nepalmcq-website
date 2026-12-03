import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  CircleDashed,
  TrendingUp,
  Trophy,
} from "lucide-react";
import type { TopicMasteryStatus } from "../../utils/atlasProgress";

export type MasteryFilterOption = "All" | TopicMasteryStatus;

export interface MasteryCounts {
  all: number;
  mastered: number;
  proficient: number;
  needs_revision: number;
  studied: number;
  unstarted: number;
}

interface AtlasProgressSummaryBarProps {
  subjectLabel: "Physics" | "Chemistry" | "Computer Science";
  overallCounts: MasteryCounts;
  filterCounts: MasteryCounts;
  selectedStatus: MasteryFilterOption;
  onSelectStatus: (status: MasteryFilterOption) => void;
}

export const AtlasProgressSummaryBar: React.FC<
  AtlasProgressSummaryBarProps
> = ({
  subjectLabel,
  overallCounts,
  filterCounts,
  selectedStatus,
  onSelectStatus,
}) => {
  const total = Math.max(1, overallCounts.all);
  const engagedCount = overallCounts.all - overallCounts.unstarted;
  const engagedPercent = Math.round((engagedCount / total) * 100);

  const masteredPct = (overallCounts.mastered / total) * 100;
  const proficientPct = (overallCounts.proficient / total) * 100;
  const revisionPct = (overallCounts.needs_revision / total) * 100;
  const studiedPct = (overallCounts.studied / total) * 100;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3.5 shadow-xs">
      {/* Top Progress Overview */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="space-y-0.5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            {subjectLabel} Chapter Progress
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <strong className="text-slate-800 dark:text-slate-200">
              {engagedCount}
            </strong>{" "}
            of {overallCounts.all} chapters started ({engagedPercent}%) ·{" "}
            <strong className="text-emerald-700 dark:text-emerald-400">
              {overallCounts.mastered}
            </strong>{" "}
            mastered
          </p>
        </div>

        {/* Compact Breakdown Legend */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
            <Trophy className="w-3 h-3" />
            <span>Mastered {overallCounts.mastered}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400">
            <TrendingUp className="w-3 h-3" />
            <span>Proficient {overallCounts.proficient}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400">
            <AlertTriangle className="w-3 h-3" />
            <span>Revision {overallCounts.needs_revision}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400">
            <CheckCircle2 className="w-3 h-3" />
            <span>Studied {overallCounts.studied}</span>
          </span>
        </div>
      </div>

      {/* Multi-segment Progress Bar */}
      <div
        className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex"
        role="progressbar"
        aria-valuenow={engagedPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${subjectLabel} chapter completion: ${engagedPercent}%`}
      >
        {masteredPct > 0 && (
          <div
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${masteredPct}%` }}
            title={`Mastered: ${overallCounts.mastered}`}
          />
        )}
        {proficientPct > 0 && (
          <div
            className="h-full bg-amber-500 transition-all duration-300"
            style={{ width: `${proficientPct}%` }}
            title={`Proficient: ${overallCounts.proficient}`}
          />
        )}
        {revisionPct > 0 && (
          <div
            className="h-full bg-rose-500 transition-all duration-300"
            style={{ width: `${revisionPct}%` }}
            title={`Needs Revision: ${overallCounts.needs_revision}`}
          />
        )}
        {studiedPct > 0 && (
          <div
            className="h-full bg-sky-500 transition-all duration-300"
            style={{ width: `${studiedPct}%` }}
            title={`Studied: ${overallCounts.studied}`}
          />
        )}
      </div>

      {/* Status Filter Controls */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 pt-0.5">
        <button
          type="button"
          onClick={() => onSelectStatus("All")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 tabular-nums transition-colors cursor-pointer ${
            selectedStatus === "All"
              ? "bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900 dark:border-slate-100"
              : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          <span>All Statuses ({filterCounts.all})</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectStatus("mastered")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 tabular-nums transition-colors cursor-pointer ${
            selectedStatus === "mastered"
              ? "bg-emerald-600 text-white border-emerald-600"
              : "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 border-slate-200 dark:border-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
          }`}
        >
          <Trophy className="w-3.5 h-3.5 shrink-0" />
          <span>Mastered ({filterCounts.mastered})</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectStatus("proficient")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 tabular-nums transition-colors cursor-pointer ${
            selectedStatus === "proficient"
              ? "bg-amber-600 text-white border-amber-600"
              : "bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-400 border-slate-200 dark:border-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950/40"
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5 shrink-0" />
          <span>Proficient ({filterCounts.proficient})</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectStatus("needs_revision")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 tabular-nums transition-colors cursor-pointer ${
            selectedStatus === "needs_revision"
              ? "bg-rose-600 text-white border-rose-600"
              : "bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-400 border-slate-200 dark:border-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40"
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          <span>Needs Revision ({filterCounts.needs_revision})</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectStatus("studied")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 tabular-nums transition-colors cursor-pointer ${
            selectedStatus === "studied"
              ? "bg-sky-600 text-white border-sky-600"
              : "bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 border-slate-200 dark:border-slate-800 hover:bg-sky-50 dark:hover:bg-sky-950/40"
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>Studied ({filterCounts.studied})</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectStatus("unstarted")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 tabular-nums transition-colors cursor-pointer ${
            selectedStatus === "unstarted"
              ? "bg-indigo-600 text-white border-indigo-600"
              : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          <CircleDashed className="w-3.5 h-3.5 shrink-0" />
          <span>Not Started ({filterCounts.unstarted})</span>
        </button>
      </div>
    </div>
  );
};
