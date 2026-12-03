import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  ImageIcon,
  BookOpen,
  Layers,
  MapPin,
  AlertCircle,
  Target,
  Cog,
  GitBranch,
  Stethoscope,
  HelpCircle,
  ZoomIn,
  ClipboardCheck,
  Gauge,
  Dna,
  Activity,
} from "lucide-react";
import { BodySystem, HumanBodyPart } from "../../data/humanBody/organs";
import {
  AnatomyDiagram,
  getOrganVisualLabels,
  hasGrossSvgDiagram,
} from "./AnatomyDiagram";
import { AnatomyQuickQuizModal } from "./AnatomyQuickQuizModal";
import { LazyImage } from "../common/LazyImage";
import { AtlasLightbox, LightboxViewTab } from "../common/AtlasLightbox";

type NoteSectionTab =
  | "all"
  | "what"
  | "how"
  | "types"
  | "parts"
  | "clinical";

const SECTION_TABS: Array<{ id: NoteSectionTab; label: string }> = [
  { id: "all", label: "All Notes" },
  { id: "what", label: "What & Purpose" },
  { id: "how", label: "How It Works" },
  { id: "types", label: "Types" },
  { id: "parts", label: "Functions & Parts" },
  { id: "clinical", label: "Clinical & Facts" },
];

interface OrganDetailModalProps {
  organ: HumanBodyPart | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  systemBadgeClass: (system: BodySystem) => string;
}

export const OrganDetailModal: React.FC<OrganDetailModalProps> = ({
  organ,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  systemBadgeClass,
}) => {
  const [imgError, setImgError] = useState(false);
  const [activeTab, setActiveTab] = useState<NoteSectionTab>("all");
  const [visualView, setVisualView] = useState<"primary" | "gross" | "secondary">(
    "primary",
  );
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isQuickQuizOpen, setIsQuickQuizOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setImgError(false);
    setActiveTab("all");
    setVisualView("primary");
    setIsLightboxOpen(false);
    setIsQuickQuizOpen(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [organ?.id]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  useEffect(() => {
    if (!organ) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverscroll = document.body.style.overscrollBehavior;
    const previousHtmlOverscroll =
      document.documentElement.style.overscrollBehavior;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";
    document.documentElement.style.overscrollBehavior = "none";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overscrollBehavior = previousBodyOverscroll;
      document.documentElement.style.overscrollBehavior =
        previousHtmlOverscroll;
    };
  }, [organ]);

  useEffect(() => {
    if (!organ || isQuickQuizOpen || isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onPrev();
      if (e.key === "ArrowRight" && hasNext) onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [organ, isQuickQuizOpen, isLightboxOpen, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!organ) return null;

  const show = (tab: NoteSectionTab) => activeTab === "all" || activeTab === tab;

  const modalContent = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-slate-900/70 backdrop-blur-sm overscroll-none"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="organ-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded-full border ${systemBadgeClass(organ.system)}`}
                >
                  {organ.system} System
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {organ.parts.length} parts · {organ.types.length} types ·{" "}
                  {organ.howItWorks.length} steps
                </span>
              </div>
              <h2
                id="organ-modal-title"
                className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white"
              >
                {organ.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {organ.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors shrink-0"
              aria-label="Close note"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Interactive Section Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {SECTION_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-indigo-600 text-white dark:bg-indigo-500 shadow-xs"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Note Content */}
        <div
          ref={scrollRef}
          className="overflow-y-auto overscroll-contain p-5 sm:p-6 pb-20 space-y-6"
        >
          {/* Multi-Visual Anatomical Gallery (shown in All Notes) */}
          {activeTab === "all" && (() => {
            const hasRaster = Boolean(organ.image && !imgError);
            const showGrossTab = hasRaster && hasGrossSvgDiagram(organ.id);
            const totalViews = showGrossTab ? 3 : 2;
            const { primaryLabel, grossLabel, secondaryLabel } =
              getOrganVisualLabels(organ.id, hasRaster);
            return (
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
                <div className="px-3.5 py-2 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Visual Diagrams ({totalViews} Views)</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setVisualView("primary")}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        visualView === "primary"
                          ? "bg-indigo-600 text-white dark:bg-indigo-500"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {primaryLabel}
                    </button>
                    {showGrossTab && (
                      <button
                        type="button"
                        onClick={() => setVisualView("gross")}
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          visualView === "gross"
                            ? "bg-indigo-600 text-white dark:bg-indigo-500"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                        }`}
                      >
                        {grossLabel}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setVisualView("secondary")}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        visualView === "secondary"
                          ? "bg-indigo-600 text-white dark:bg-indigo-500"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {secondaryLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 transition-colors cursor-pointer"
                      aria-label="Open high-resolution zoom viewer"
                      title="Open high-resolution zoom viewer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Zoom</span>
                    </button>
                  </div>
                </div>

                <div
                  className="relative group cursor-zoom-in"
                  onClick={() => setIsLightboxOpen(true)}
                  title="Click to inspect in full-screen high-resolution zoom"
                >
                  {visualView === "primary" ? (
                    hasRaster ? (
                      <LazyImage
                        src={organ.image}
                        alt={`${organ.name} 3D anatomical atlas`}
                        eager
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        containerClassName="w-full bg-white dark:bg-slate-950 flex items-center justify-center min-h-64 max-h-[430px]"
                        className="w-full object-contain mx-auto max-h-[430px]"
                      />
                    ) : (
                      <div className="max-h-[420px] aspect-[16/10] mx-auto">
                        <AnatomyDiagram organId={organ.id} variant="primary" />
                      </div>
                    )
                  ) : visualView === "gross" ? (
                    <div className="max-h-[420px] aspect-[16/10] mx-auto">
                      <AnatomyDiagram organId={organ.id} variant="primary" />
                    </div>
                  ) : (
                    <div className="max-h-[420px] aspect-[16/10] mx-auto">
                      <AnatomyDiagram organId={organ.id} variant="secondary" />
                    </div>
                  )}

                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900/75 text-white text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-xs">
                    <ZoomIn className="w-3 h-3" />
                    <span>Click to zoom &amp; inspect</span>
                  </span>
                </div>
              </div>
            );
          })()}

          {/* 1. WHAT IT IS, LOCATION & PURPOSE */}
          {show("what") && (
            <section className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-1.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>What Is It?</span>
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {organ.whatIsIt}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-1.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Location (Where)</span>
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {organ.location}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/25 border-y border-r border-emerald-200/70 dark:border-emerald-900/50 p-4 space-y-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5" />
                  <span>Biological Purpose (Why It Exists)</span>
                </h3>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {organ.purpose}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Quick Summary</span>
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {organ.overview}
                </p>
              </div>

              {organ.keyMetrics && organ.keyMetrics.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Gauge className="w-3.5 h-3.5 text-indigo-500" />
                    <span>At-a-Glance Reference Metrics</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {organ.keyMetrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-3.5 py-2.5"
                      >
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          {metric.label}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {organ.embryologyAndHistology && (
                <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/60 dark:bg-purple-950/25 p-4 space-y-1.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                    <Dna className="w-3.5 h-3.5" />
                    <span>Embryology &amp; Microscopic Histology</span>
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {organ.embryologyAndHistology}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* 2. HOW IT WORKS (STEP-BY-STEP MECHANISM) */}
          {show("how") && organ.howItWorks.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 flex items-center gap-1.5">
                <Cog className="w-3.5 h-3.5 text-indigo-500" />
                <span>How It Works (Step-by-Step Process)</span>
              </h3>
              <ol className="space-y-2.5">
                {organ.howItWorks.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 p-3.5"
                  >
                    <span className="w-6 h-6 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* 3. TYPES & CLASSIFICATIONS */}
          {show("types") && organ.types.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5 text-indigo-500" />
                <span>Types &amp; Classifications ({organ.types.length})</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {organ.types.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-1"
                  >
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 4. KEY FUNCTIONS & DETAILED PARTS */}
          {show("parts") && (
            <section className="space-y-6">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-2.5 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Key Functions</span>
                </h3>
                <ul className="space-y-2">
                  {organ.keyFunctions.map((fn, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{fn}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {organ.parts.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-indigo-500" />
                    <span>
                      Parts, Layers &amp; Functions ({organ.parts.length})
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {organ.parts.map((part, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 sm:p-4 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                            {idx + 1}. {part.name}
                          </h4>
                          {part.location && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              <MapPin className="w-3 h-3 text-indigo-400 shrink-0" />
                              <span>{part.location}</span>
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {part.function}
                        </p>
                        {part.clinicalNote && (
                          <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 rounded-lg px-2.5 py-1.5 flex items-start gap-1.5 mt-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <span>
                              <strong>Exam / Clinical Note:</strong>{" "}
                              {part.clinicalNote}
                            </span>
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {organ.bloodSupplyAndInnervation && (
                <div className="rounded-xl border border-rose-200/80 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20 p-4 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    <span>Blood Supply, Venous Drainage &amp; Innervation</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
                    <div className="rounded-lg bg-white/80 dark:bg-slate-900/70 border border-rose-100 dark:border-rose-900/40 p-3 space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        Arterial Supply
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {organ.bloodSupplyAndInnervation.arterialSupply}
                      </p>
                    </div>
                    <div className="rounded-lg bg-white/80 dark:bg-slate-900/70 border border-sky-100 dark:border-sky-900/40 p-3 space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                        Venous Drainage
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {organ.bloodSupplyAndInnervation.venousDrainage}
                      </p>
                    </div>
                    <div className="rounded-lg bg-white/80 dark:bg-slate-900/70 border border-amber-100 dark:border-amber-900/40 p-3 space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Nerve Supply
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {organ.bloodSupplyAndInnervation.nerveSupply}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* 5. CLINICAL CONDITIONS & HIGH-YIELD FACTS */}
          {show("clinical") && (
            <section className="space-y-4">
              {organ.clinicalConditions.length > 0 && (
                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/50 p-4 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <Stethoscope className="w-3.5 h-3.5" />
                    <span>Common Clinical Conditions &amp; Disorders</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {organ.clinicalConditions.map((cond, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-600 dark:text-amber-400 font-bold">
                          •
                        </span>
                        <span>{cond}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Last-Minute High-Yield Exam Facts</span>
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {organ.quickFacts.map((fact, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-indigo-500 font-bold">•</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onPrev}
            disabled={!hasPrev}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
            Use &larr; / &rarr; keys to browse, Esc to close
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Floating Quick Quiz Overlay Button */}
        <button
          type="button"
          onClick={() => setIsQuickQuizOpen(true)}
          className="absolute bottom-16 right-4 sm:right-5 z-20 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400/30 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          aria-label={`Start 20-question Quick Quiz on ${organ.name}`}
        >
          <ClipboardCheck className="w-4 h-4 shrink-0" />
          <span className="text-xs sm:text-sm font-bold leading-none">
            Quick Quiz
          </span>
          <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-white/20 leading-none">
            20 MCQs
          </span>
        </button>
      </div>

      <AnatomyQuickQuizModal
        isOpen={isQuickQuizOpen}
        onClose={() => setIsQuickQuizOpen(false)}
        organs={[organ]}
        scopeTitle={`${organ.name} — ${
          SECTION_TABS.find((t) => t.id === activeTab)?.label || "All Notes"
        }`}
        preferredSection={activeTab}
      />

      {(() => {
        const hasRaster = Boolean(organ.image && !imgError);
        const showGrossTab = hasRaster && hasGrossSvgDiagram(organ.id);
        const { primaryLabel, grossLabel, secondaryLabel } =
          getOrganVisualLabels(organ.id, hasRaster);
        const lightboxViews: LightboxViewTab[] = [
          hasRaster && organ.image
            ? {
                id: "primary",
                label: primaryLabel,
                type: "raster",
                imageSrc: organ.image,
                imageAlt: `${organ.name} 3D anatomical atlas`,
              }
            : {
                id: "primary",
                label: primaryLabel,
                type: "svg",
                aspectRatio: 16 / 10,
                renderSvg: () => (
                  <AnatomyDiagram organId={organ.id} variant="primary" />
                ),
              },
          ...(showGrossTab
            ? [
                {
                  id: "gross",
                  label: grossLabel,
                  type: "svg" as const,
                  aspectRatio: 16 / 10,
                  renderSvg: () => (
                    <AnatomyDiagram organId={organ.id} variant="primary" />
                  ),
                },
              ]
            : []),
          {
            id: "secondary",
            label: secondaryLabel,
            type: "svg",
            aspectRatio: 16 / 10,
            renderSvg: () => (
              <AnatomyDiagram organId={organ.id} variant="secondary" />
            ),
          },
        ];

        return (
          <AtlasLightbox
            isOpen={isLightboxOpen}
            onClose={() => setIsLightboxOpen(false)}
            title={organ.name}
            subtitle={`${organ.system} System · High-Resolution Anatomical Atlas`}
            views={lightboxViews}
            activeViewId={visualView}
            onChangeView={(id) =>
              setVisualView(id as "primary" | "gross" | "secondary")
            }
          />
        );
      })()}
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(modalContent, document.body)
    : modalContent;
};
