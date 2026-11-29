import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Sparkles,
  X,
  ClipboardCheck,
} from "lucide-react";
import {
  BODY_SYSTEMS,
  BodySystem,
  HUMAN_BODY_PARTS,
  HumanBodyPart,
} from "../data/humanBody/organs";
import { OrganDetailModal } from "../components/humanBody/OrganDetailModal";
import { AnatomyDiagram } from "../components/humanBody/AnatomyDiagram";
import { AnatomyQuickQuizModal } from "../components/humanBody/AnatomyQuickQuizModal";
import { LazyImage } from "../components/common/LazyImage";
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

interface OrganCardProps {
  organ: HumanBodyPart;
}

const OrganCard: React.FC<OrganCardProps> = ({ organ }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      to={`/human-body/${organ.id}`}
      className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all flex flex-col"
    >
      {/* Image or Precision Anatomical SVG Diagram */}
      <div className="relative aspect-[16/10] w-full bg-slate-50 dark:bg-slate-950/60 border-b border-slate-100 dark:border-slate-800 overflow-hidden flex items-center justify-center">
        {organ.image && !imgError ? (
          <LazyImage
            src={organ.image}
            alt={`${organ.name} – ${organ.system} 3D anatomical atlas and diagram`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            containerClassName="w-full h-full"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <AnatomyDiagram
            organId={organ.id}
            variant="primary"
            className="group-hover:scale-[1.03] transition-transform duration-300"
          />
        )}

        <span
          className={`absolute top-3 left-3 z-10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border backdrop-blur-xs ${SYSTEM_BADGE_STYLES[organ.system]}`}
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

        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
          <span className="text-slate-500 dark:text-slate-400">
            {organ.parts.length} parts · {organ.types.length} types
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400">
            <span>Read full note</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export const HumanBody: React.FC = () => {
  const { organId } = useParams<{ organId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [selectedSystem, setSelectedSystem] = useState<"All" | BodySystem>(
    "All",
  );
  const [searchQuery, setSearchQuery] = useState(
    () => searchParams.get("q") || "",
  );
  const [isPageQuizOpen, setIsPageQuizOpen] = useState(false);

  const selectedOrgan = useMemo(
    () =>
      organId
        ? HUMAN_BODY_PARTS.find((o) => o.id === organId) ?? null
        : null,
    [organId],
  );

  const handleCloseOrgan = () => {
    navigate("/human-body");
  };

  const seoConfig = useMemo(() => {
    if (selectedOrgan) {
      const rawDesc = `${selectedOrgan.subtitle}. ${selectedOrgan.whatIsIt}`;
      const description =
        rawDesc.length > 158 ? `${rawDesc.slice(0, 155).trimEnd()}...` : rawDesc;
      const pageUrl = `https://nepalmcq.edu.np/human-body/${selectedOrgan.id}`;
      const partNames = selectedOrgan.parts.slice(0, 5).map((p) => p.name);

      return {
        title: `${selectedOrgan.name} – 3D Anatomy Atlas & Notes`,
        description,
        canonicalPath: `/human-body/${selectedOrgan.id}`,
        ogType: "article" as const,
        image: selectedOrgan.image || undefined,
        imageAlt: `${selectedOrgan.name} – 3D Exploded Anatomical Atlas & Study Notes`,
        keywords: `${selectedOrgan.name}, ${selectedOrgan.system} system, ${selectedOrgan.name} anatomy notes, ${partNames.join(", ")}, 3D anatomy atlas, NEB Class 11 12 Biology, CEE Medical Entrance`,
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://nepalmcq.edu.np/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Human Body Parts",
                  item: "https://nepalmcq.edu.np/human-body",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: selectedOrgan.name,
                  item: pageUrl,
                },
              ],
            },
            {
              "@type": "MedicalWebPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: `${selectedOrgan.name} – Complete 3D Anatomy & Study Notes`,
              description,
              inLanguage: "en",
              educationalLevel: "NEB Grade 11 & 12 / Pre-Medical CEE",
              mainEntity: {
                "@type": "AnatomicalStructure",
                name: selectedOrgan.name,
                description: selectedOrgan.whatIsIt,
                bodyLocation: selectedOrgan.location,
                partOfSystem: {
                  "@type": "AnatomicalSystem",
                  name: `${selectedOrgan.system} System`,
                },
                subStructure: selectedOrgan.parts.map((part) => ({
                  "@type": "AnatomicalStructure",
                  name: part.name,
                  description: part.function,
                })),
                associatedPathophysiology:
                  selectedOrgan.clinicalConditions.join(" | "),
              },
              ...(selectedOrgan.image
                ? {
                    primaryImageOfPage: {
                      "@type": "ImageObject",
                      contentUrl: selectedOrgan.image,
                      caption: `${selectedOrgan.name} – 3D Anatomical Exploration & Labeled Schematic`,
                    },
                  }
                : {}),
            },
          ],
        },
      };
    }

    return {
      title: "Human Body Parts & 3D Anatomy Atlas – Notes & Diagrams",
      description:
        `Explore ${HUMAN_BODY_PARTS.length} human body organs with 3D exploded-view anatomical atlases, labeled schematics, functions, parts, and NEB/CEE clinical biology notes.`,
      canonicalPath: "/human-body",
      keywords:
        "human body parts, 3D anatomy atlas, human organs notes, brain, heart, lungs, kidneys, liver, stomach, pancreas, skeleton, muscles, skin, thyroid, pituitary, lymphatic system, nose, mouth teeth tongue, male female reproductive system, NEB Biology Grade 11 12, CEE entrance",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://nepalmcq.edu.np/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Human Body Parts & 3D Anatomy Atlas",
                item: "https://nepalmcq.edu.np/human-body",
              },
            ],
          },
          {
            "@type": "CollectionPage",
            "@id": "https://nepalmcq.edu.np/human-body#collection",
            url: "https://nepalmcq.edu.np/human-body",
            name: "Human Body Parts & 3D Anatomy Atlas",
            description:
              `Structured anatomy study notes, physiological mechanisms, clinical correlations, 3D exploded-view medical atlases, and labeled diagrams for ${HUMAN_BODY_PARTS.length} major human organs and systems.`,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: HUMAN_BODY_PARTS.length,
              itemListElement: HUMAN_BODY_PARTS.map((organ, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: organ.name,
                url: `https://nepalmcq.edu.np/human-body/${organ.id}`,
                description: organ.subtitle,
              })),
            },
          },
          {
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What human body organs and systems are covered in the Nepal MCQ Anatomy Atlas?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: `The atlas covers ${HUMAN_BODY_PARTS.length} major organs and systems across Nervous (Brain, Spinal Cord), Cardiovascular (Heart, Blood Vessels), Respiratory (Lungs), Digestive (Mouth, Teeth & Tongue, Stomach, Liver, Gallbladder, Pancreas, Intestines), Urinary (Kidneys, Urinary Bladder), Endocrine & Immune (Pituitary Gland & Hypothalamus, Thyroid, Adrenal Glands, Spleen, Lymphatic System & Thymus), Sensory (Eyes, Ears, Nose & Olfactory System), Musculoskeletal & Integumentary (Skin, Skeletal System, Muscular System), and Reproductive (Male & Female Reproductive Systems).`,
                },
              },
              {
                "@type": "Question",
                name: "What study details are included for each body part?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Every organ note includes what it is, anatomical location, core purpose, step-by-step physiological mechanism, subtypes/divisions, key functions, sub-parts breakdown, clinical conditions, exam quick facts, plus 3D exploded-view anatomical atlases and labeled schematic diagrams.",
                },
              },
            ],
          },
        ],
      },
    };
  }, [selectedOrgan]);

  useSEO(seoConfig);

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
        organ.whatIsIt.toLowerCase().includes(q) ||
        organ.location.toLowerCase().includes(q) ||
        organ.purpose.toLowerCase().includes(q) ||
        organ.overview.toLowerCase().includes(q) ||
        organ.howItWorks.some((step) => step.toLowerCase().includes(q)) ||
        organ.types.some(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q),
        ) ||
        organ.keyFunctions.some((fn) => fn.toLowerCase().includes(q)) ||
        organ.parts.some(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.function.toLowerCase().includes(q) ||
            (p.location?.toLowerCase().includes(q) ?? false) ||
            (p.clinicalNote?.toLowerCase().includes(q) ?? false),
        ) ||
        organ.clinicalConditions.some((c) => c.toLowerCase().includes(q)) ||
        organ.quickFacts.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [selectedSystem, searchQuery]);

  const selectedIndex = selectedOrgan
    ? filteredOrgans.findIndex((o) => o.id === selectedOrgan.id)
    : -1;

  const handlePrev = () => {
    if (selectedIndex > 0) {
      navigate(`/human-body/${filteredOrgans[selectedIndex - 1].id}`);
    }
  };

  const handleNext = () => {
    if (selectedIndex >= 0 && selectedIndex < filteredOrgans.length - 1) {
      navigate(`/human-body/${filteredOrgans[selectedIndex + 1].id}`);
    }
  };

  const quizScopeTitle = useMemo(() => {
    const trimmed = searchQuery.trim();
    if (trimmed && selectedSystem !== "All") {
      return `${selectedSystem} · "${trimmed}" (${filteredOrgans.length} parts)`;
    }
    if (trimmed) {
      return `Search: "${trimmed}" (${filteredOrgans.length} ${
        filteredOrgans.length === 1 ? "part" : "parts"
      })`;
    }
    if (selectedSystem !== "All") {
      return `${selectedSystem} System (${filteredOrgans.length} ${
        filteredOrgans.length === 1 ? "part" : "parts"
      })`;
    }
    return `All Human Body Parts (${filteredOrgans.length})`;
  }, [searchQuery, selectedSystem, filteredOrgans.length]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8 sm:py-12 pb-24">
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
              Click any organ or body part below to study structured notes
              covering what it is, purpose, how it works, types, functions,
              parts, and clinical exam facts.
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

      {/* Floating Quick Quiz Overlay Button */}
      {!selectedOrgan && filteredOrgans.length > 0 && (
        <button
          type="button"
          onClick={() => setIsPageQuizOpen(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white shadow-xl shadow-indigo-600/30 border border-indigo-400/30 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          aria-label="Start 20-question Quick Quiz based on displayed body notes"
        >
          <ClipboardCheck className="w-5 h-5 shrink-0" />
          <div className="text-left leading-tight">
            <div className="text-xs sm:text-sm font-bold">Quick Quiz</div>
            <div className="text-[10px] font-medium text-indigo-100">
              20 MCQs ·{" "}
              {selectedSystem !== "All"
                ? selectedSystem
                : `${filteredOrgans.length} parts`}
            </div>
          </div>
        </button>
      )}

      {/* Quick Quiz Modal (from Atlas Overview) */}
      <AnatomyQuickQuizModal
        isOpen={isPageQuizOpen}
        onClose={() => setIsPageQuizOpen(false)}
        organs={filteredOrgans}
        scopeTitle={quizScopeTitle}
      />

      {/* Note Modal */}
      <OrganDetailModal
        organ={selectedOrgan}
        onClose={handleCloseOrgan}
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
