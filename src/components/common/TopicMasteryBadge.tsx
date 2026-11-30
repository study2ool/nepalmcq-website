import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  CircleDashed,
  TrendingUp,
  Trophy,
} from "lucide-react";
import type { ComputedTopicMastery, TopicMasteryStatus } from "../../utils/atlasProgress";

interface TopicMasteryBadgeProps {
  mastery: ComputedTopicMastery;
  size?: "sm" | "md";
}

const BADGE_CONFIG: Record<
  TopicMasteryStatus,
  {
    label: string;
    className: string;
    barClass: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  mastered: {
    label: "Mastered",
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200/90 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/80",
    barClass: "bg-emerald-500 dark:bg-emerald-400",
    icon: Trophy,
  },
  proficient: {
    label: "Proficient",
    className:
      "bg-amber-50 text-amber-700 border-amber-200/90 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/80",
    barClass: "bg-amber-500 dark:bg-amber-400",
    icon: TrendingUp,
  },
  needs_revision: {
    label: "Needs Revision",
    className:
      "bg-rose-50 text-rose-700 border-rose-200/90 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/80",
    barClass: "bg-rose-500 dark:bg-rose-400",
    icon: AlertTriangle,
  },
  studied: {
    label: "Studied",
    className:
      "bg-sky-50 text-sky-700 border-sky-200/90 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/80",
    barClass: "bg-sky-500 dark:bg-sky-400",
    icon: CheckCircle2,
  },
  unstarted: {
    label: "Not Started",
    className:
      "bg-slate-100 text-slate-500 border-slate-200/80 dark:bg-slate-800/80 dark:text-slate-400 dark:border-slate-700/80",
    barClass: "bg-slate-300 dark:bg-slate-700",
    icon: CircleDashed,
  },
};

export const TopicMasteryBadge: React.FC<TopicMasteryBadgeProps> = ({
  mastery,
  size = "sm",
}) => {
  const cfg = BADGE_CONFIG[mastery.status];
  const Icon = cfg.icon;
  const textSize = size === "md" ? "text-xs px-2.5 py-1" : "text-[11px] px-2 py-0.5";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border font-semibold whitespace-nowrap shrink-0 tabular-nums ${textSize} ${cfg.className}`}
      title={
        mastery.accuracy !== null
          ? `${cfg.label}: ${mastery.correct}/${mastery.attempted} MCQs (${mastery.accuracy}%)`
          : mastery.studied
            ? "Chapter notes reviewed"
            : "Chapter not yet studied"
      }
    >
      <Icon className={size === "md" ? "w-3.5 h-3.5 shrink-0" : "w-3 h-3 shrink-0"} />
      <span>{cfg.label}</span>
      {mastery.accuracy !== null && (
        <span className="font-mono font-bold">· {mastery.accuracy}%</span>
      )}
    </span>
  );
};

export const TopicProgressMeter: React.FC<{ mastery: ComputedTopicMastery }> = ({
  mastery,
}) => {
  const cfg = BADGE_CONFIG[mastery.status];
  const fillPercent =
    mastery.accuracy !== null
      ? Math.max(8, mastery.accuracy)
      : mastery.studied
        ? 100
        : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <TopicMasteryBadge mastery={mastery} size="sm" />
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
          {mastery.attempted > 0
            ? `${mastery.correct}/${mastery.attempted} MCQs`
            : mastery.studied
              ? "Notes read"
              : "0 MCQs"}
        </span>
      </div>
      <div
        className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${cfg.barClass}`}
          style={{ width: `${fillPercent}%` }}
        />
      </div>
    </div>
  );
};
