import React, { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  Brain,
  Droplets,
  Eye,
  HeartPulse,
  ImageIcon,
  Search,
  Shield,
  Sparkles,
  Stethoscope,
  Wind,
  X,
} from "lucide-react";
import {
  BODY_SYSTEMS,
  BodySystem,
  HUMAN_BODY_PARTS,
  HumanBodyPart,
} from "../data/humanBody/organs";
import { OrganDetailModal } from "../components/humanBody/OrganDetailModal";
import { useSEO } from "../hooks/useSEO";

const SYSTEM_BADGE_STYLES: Record<BodySystem, string> = {
  Nervous:
    "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800",
  Cardiovascular:
    "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800",
  Respiratory:
    "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800",
  Digestive:
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
  Urinary:
    "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800",
  "Endocrine & Immune":
    "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
  Reproductive:
    "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/50 dark:text-pink-300 dark:border-pink-800",
  Sensory:
    "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800",
  "Musculoskeletal & Integumentary":
    "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-800",
};

function getSystemIcon(system: BodySystem) {
  switch (system) {
    case "Nervous":
      return <Brain className="w-7 h-7" />;
    case "Cardiovascular":
      return <HeartPulse className="w-7 h-7" />;
    case "Respiratory":
      return <Wind className="w-7 h-7" />;
    case "Digestive":
      return <Activity className="w-7 h-7" />;
    case "Urinary":
      return <Droplets className="w-7 h-7" />;
    case "Endocrine & Immune":
      return <Shield className="w-7 h-7" />;
    case "Reproductive":
      return <HeartPulse className="w-7 h-7" />;
    case "Sensory":
      return <Eye className="w-7 h-7" />;
    case "Musculoskeletal & Integumentary":
      return <Stethoscope className="w-7 h-7" />;
  }
}

interface OrganCardProps {
  organ: HumanBodyPart;
  onSelect: (organ: HumanBodyPart) => void;
}

const OrganCard: React.FC<OrganCardProps> = ({ organ, onSelect }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(organ)}
      className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all flex flex-col"
    >
      {/* Image / Graceful Placeholder */}
      <div className="relative aspect-[16/10] w-full bg-slate-100 dark:bg-slate-950/60 border-b border-slate-100 dark:border-slate-800 overflow-hidden flex items-center justify-center">
        {!imgError ? (
          <img
            src={organ.image}
            alt={organ.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 p-4 text-slate-400 dark:text-slate-500">
            <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-indigo-500 dark:text-indigo-400 shadow-xs group-hover:scale-105 transition-transform">
              {getSystemIcon(organ.system)}
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 dark:text-slate-500">
              <ImageIcon className="w-3 h-3" />
              <span>Click to view note</span>
            </span>
          </div>
        )}

        <span
          className={`absolute top-3 left-3 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border backdrop-blur-xs ${SYSTEM_BADGE_STYLES[organ.system]}`}
        >
          {organ.system}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {organ.name}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
            {organ.subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          <span>Read brief note</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </button>
  );
};

export const HumanBody: React.FC = () => {
  const [selectedSystem, setSelectedSystem] = useState<"All" | BodySystem>(
    "All",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrgan, setSelectedOrgan] = useState<HumanBodyPart | null>(
    null,
  );

  useSEO({
    title: "Human Body & Organs Guide – Concise Anatomy Notes",
    description:
      "Explore major human body parts and organs—brain, heart, lungs, kidneys, liver, and more—with concise notes, key functions, and diagrams.",
    canonicalPath: "/human-body",
    keywords:
      "human body parts, human organs notes, anatomy quick revision, brain heart lungs kidneys liver, biology NEB",
  });

  const filteredOrgans = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HUMAN_BODY_PARTS.filter((organ) => {
      const matchesSystem =
        selectedSystem === "All" || organ.system === selectedSystem;
      if (!matchesSystem) return false;
      if (!q) return true;
      return (
        organ.name.toLowerCase().includes(q) ||
        organ.subtitle.toLowerCase().includes(q) ||
        organ.system.toLowerCase().includes(q) ||
        organ.overview.toLowerCase().includes(q) ||
        organ.parts.some(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.function.toLowerCase().includes(q),
        )
      );
    });
  }, [selectedSystem, searchQuery]);

  const selectedIndex = selectedOrgan
    ? filteredOrgans.findIndex((o) => o.id === selectedOrgan.id)
    : -1;

  const handlePrev = () => {
    if (selectedIndex > 0) {
      setSelectedOrgan(filteredOrgans[selectedIndex - 1]);
    }
  };

  const handleNext = () => {
    if (selectedIndex >= 0 && selectedIndex < filteredOrgans.length - 1) {
      setSelectedOrgan(filteredOrgans[selectedIndex + 1]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Human Anatomy Quick Notes</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Human Body Parts
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Click any organ or body part below to view a concise, high-yield
              note with its overview, key functions, and quick facts.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search brain, heart, kidney..."
              className="w-full pl-10 pr-9 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* System Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {BODY_SYSTEMS.map((system) => {
            const active = selectedSystem === system;
            return (
              <button
                key={system}
                type="button"
                onClick={() => setSelectedSystem(system)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                  active
                    ? "bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500 shadow-xs"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700"
                }`}
              >
                {system}
              </button>
            );
          })}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>
            Showing{" "}
            <strong className="text-slate-800 dark:text-slate-200">
              {filteredOrgans.length}
            </strong>{" "}
            of {HUMAN_BODY_PARTS.length} body parts
          </span>
        </div>

        {/* Organ Cards Grid */}
        {filteredOrgans.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredOrgans.map((organ) => (
              <OrganCard
                key={organ.id}
                organ={organ}
                onSelect={setSelectedOrgan}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              No body parts matched "{searchQuery}"
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Try clearing your search or selecting "All" systems.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedSystem("All");
              }}
              className="mt-4 px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Note Modal */}
      <OrganDetailModal
        organ={selectedOrgan}
        onClose={() => setSelectedOrgan(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={selectedIndex > 0}
        hasNext={
          selectedIndex >= 0 && selectedIndex < filteredOrgans.length - 1
        }
        systemBadgeClass={(system) => SYSTEM_BADGE_STYLES[system]}
      />
    </div>
  );
};

export default HumanBody;
