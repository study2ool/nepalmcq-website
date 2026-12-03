import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Sparkles,
  X,
  ClipboardCheck,
  Terminal,
} from "lucide-react";
import {
  CS_DOMAINS,
  CS_TOPICS,
  CsDomain,
  CsTopic,
} from "../data/computerScience/topics";
import { CsTopicModal } from "../components/computerScience/CsTopicModal";
import { CsDiagram } from "../components/computerScience/CsDiagram";
import { CsQuickQuizModal } from "../components/computerScience/CsQuickQuizModal";
import { LazyImage } from "../components/common/LazyImage";
import { TopicProgressMeter } from "../components/common/TopicMasteryBadge";
import {
  AtlasProgressSummaryBar,
  MasteryCounts,
  MasteryFilterOption,
} from "../components/common/AtlasProgressSummaryBar";
import { useAtlasProgress } from "../hooks/useAtlasProgress";
import type { ComputedTopicMastery } from "../utils/atlasProgress";
import { useSEO } from "../hooks/useSEO";

const DOMAIN_BADGE_STYLES: Record<CsDomain, string> = {
  "Architecture & Logic":
    "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800",
  "Operating Systems & Web":
    "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/50 dark:text-cyan-300 dark:border-cyan-800",
  "Database & Networking":
    "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
  "C Programming & Pointers":
    "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800",
  "OOP & Software Engineering":
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
  "AI, Cloud & Cyber Law":
    "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800",
};

type GradeFilter = "All" | "Class 11" | "Class 12";
const GRADE_FILTERS: GradeFilter[] = ["All", "Class 11", "Class 12"];

interface TopicCardProps {
  topic: CsTopic;
  mastery: ComputedTopicMastery;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic, mastery }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      to={`/computer-science/${topic.id}`}
      className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all flex flex-col"
    >
      {/* 3D White-Studio CS Image or Vector Schematic */}
      <div className="relative aspect-[16/10] w-full bg-white dark:bg-slate-950/60 border-b border-slate-100 dark:border-slate-800 overflow-hidden flex items-center justify-center">
        {topic.image && !imgError ? (
          <LazyImage
            src={topic.image}
            alt={`${topic.name} – ${topic.domain} 3D visual atlas and syntax notes`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            containerClassName="w-full h-full"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <CsDiagram
            topicId={topic.id}
            variant="concept"
            className="group-hover:scale-[1.03] transition-transform duration-300"
          />
        )}

        <span
          className={`absolute top-3 left-3 z-10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border backdrop-blur-xs ${DOMAIN_BADGE_STYLES[topic.domain]}`}
        >
          {topic.domain}
        </span>

        <span className="absolute top-3 right-3 z-10 px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-900/75 text-white border border-white/15 backdrop-blur-xs">
          {topic.gradeLevel}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {topic.name}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
            {topic.subtitle}
          </p>
          {topic.heroSyntax && (
            <div className="mt-2 inline-flex items-center gap-1 max-w-full px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 text-[11px] font-mono text-slate-700 dark:text-sky-300 truncate">
              <Terminal className="w-3 h-3 shrink-0 text-indigo-500" />
              <span className="truncate">{topic.heroSyntax}</span>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <TopicProgressMeter mastery={mastery} />

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              {topic.concepts.length} concepts · {topic.types.length} constructs
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400">
              <span>Read full note</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export const ComputerScience: React.FC = () => {
  const { topicId } = useParams<{ topicId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [selectedDomain, setSelectedDomain] = useState<"All" | CsDomain>("All");
  const [selectedGrade, setSelectedGrade] = useState<GradeFilter>("All");
  const [selectedStatus, setSelectedStatus] =
    useState<MasteryFilterOption>("All");
  const [searchQuery, setSearchQuery] = useState(
    () => searchParams.get("q") || "",
  );
  const [isPageQuizOpen, setIsPageQuizOpen] = useState(false);
  const { getMastery } = useAtlasProgress("computerScience");

  const selectedTopic = useMemo(
    () => (topicId ? CS_TOPICS.find((t) => t.id === topicId) ?? null : null),
    [topicId],
  );

  const handleCloseTopic = () => {
    navigate("/computer-science");
  };

  const seoConfig = useMemo(() => {
    if (selectedTopic) {
      const rawDesc = `${selectedTopic.subtitle}. ${selectedTopic.whatIsIt}`;
      const description =
        rawDesc.length > 158 ? `${rawDesc.slice(0, 155).trimEnd()}...` : rawDesc;
      const pageUrl = `https://nepalmcq.edu.np/computer-science/${selectedTopic.id}`;
      const conceptNames = selectedTopic.concepts.slice(0, 5).map((c) => c.name);

      return {
        title: `${selectedTopic.name} – Computer Science Atlas, Syntax & Notes`,
        description,
        canonicalPath: `/computer-science/${selectedTopic.id}`,
        ogType: "article" as const,
        image: selectedTopic.image || undefined,
        imageAlt: `${selectedTopic.name} – ${selectedTopic.domain} 3D Atlas, Architecture & Study Notes`,
        keywords: `${selectedTopic.name}, ${selectedTopic.domain}, ${selectedTopic.gradeLevel} Computer Science, ${conceptNames.join(", ")}, NEB Class 11 12 Computer Science, CS01 Notes, C Programming, DBMS, SQL, Networking`,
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
                  name: "Computer Science Atlas & Notes",
                  item: "https://nepalmcq.edu.np/computer-science",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: selectedTopic.name,
                  item: pageUrl,
                },
              ],
            },
            {
              "@type": "LearningResource",
              "@id": `${pageUrl}#resource`,
              url: pageUrl,
              name: `${selectedTopic.name} – Computer Science Notes, Syntax & Diagrams`,
              description,
              inLanguage: "en",
              educationalLevel: `${selectedTopic.gradeLevel} NEB / IOE CS`,
              learningResourceType: "Concept Notes, Syntax & Quick Quiz",
              about: {
                "@type": "Thing",
                name: selectedTopic.domain,
                description: selectedTopic.whatIsIt,
              },
              teaches: selectedTopic.keyPrinciples,
              ...(selectedTopic.image
                ? {
                    primaryImageOfPage: {
                      "@type": "ImageObject",
                      contentUrl: selectedTopic.image,
                      caption: `${selectedTopic.name} – Computer Science Atlas & Schematic Diagrams`,
                    },
                  }
                : {}),
            },
          ],
        },
      };
    }

    return {
      title:
        "Computer Science Atlas, Syntax, Architecture & Notes – NEB Class 11 & 12",
      description: `Explore ${CS_TOPICS.length} comprehensive Computer Science chapters across Architecture, Boolean Logic, OS, Web Tech, DBMS & SQL, Networking, C Programming, OOP, SDLC, and AI/Cloud/Cyber Law with 3D visuals and instant MCQs.`,
      canonicalPath: "/computer-science",
      keywords:
        "NEB Class 11 12 Computer Science notes, Computer architecture, Boolean algebra K-map, Operating system CPU scheduling, HTML CSS JS PHP, DBMS normalization SQL, OSI TCP/IP subnetting, C pointers file handling, OOP C++, SDLC, AI Cloud Cyber Law Nepal",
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
                name: "Computer Science Atlas & Notes",
                item: "https://nepalmcq.edu.np/computer-science",
              },
            ],
          },
          {
            "@type": "CollectionPage",
            "@id": "https://nepalmcq.edu.np/computer-science#collection",
            url: "https://nepalmcq.edu.np/computer-science",
            name: "Computer Science Atlas, Syntax & Study Notes",
            description: `Structured NEB Class 11 & 12 Computer Science (CS01) notes covering hardware, operating systems, web development, DBMS, networking, C programming, OOP, SDLC, emerging technologies, and instant 20-question quizzes across ${CS_TOPICS.length} core chapters.`,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: CS_TOPICS.length,
              itemListElement: CS_TOPICS.map((topic, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: topic.name,
                url: `https://nepalmcq.edu.np/computer-science/${topic.id}`,
                description: topic.subtitle,
              })),
            },
          },
        ],
      },
    };
  }, [selectedTopic]);

  useSEO(seoConfig);

  const baseFilteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CS_TOPICS.filter((topic) => {
      const matchesDomain =
        selectedDomain === "All" || topic.domain === selectedDomain;
      if (!matchesDomain) return false;

      const matchesGrade =
        selectedGrade === "All" ||
        topic.gradeLevel === selectedGrade ||
        topic.gradeLevel === "Class 11 & 12";
      if (!matchesGrade) return false;

      if (!q) return true;
      return (
        topic.name.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q) ||
        topic.domain.toLowerCase().includes(q) ||
        topic.gradeLevel.toLowerCase().includes(q) ||
        (topic.heroSyntax?.toLowerCase().includes(q) ?? false) ||
        topic.whatIsIt.toLowerCase().includes(q) ||
        topic.whereApplied.toLowerCase().includes(q) ||
        topic.purpose.toLowerCase().includes(q) ||
        topic.overview.toLowerCase().includes(q) ||
        topic.architectureAndEdgeNotes.toLowerCase().includes(q) ||
        topic.syntaxAndProtocols.coreSyntaxAndFormulas
          .toLowerCase()
          .includes(q) ||
        topic.syntaxAndProtocols.complexityAndProtocols
          .toLowerCase()
          .includes(q) ||
        topic.syntaxAndProtocols.realWorldApplications
          .toLowerCase()
          .includes(q) ||
        topic.keyMetrics.some(
          (m) =>
            m.label.toLowerCase().includes(q) ||
            m.value.toLowerCase().includes(q),
        ) ||
        topic.howItWorks.some((step) => step.toLowerCase().includes(q)) ||
        topic.types.some(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            (t.syntax?.toLowerCase().includes(q) ?? false) ||
            t.description.toLowerCase().includes(q),
        ) ||
        topic.keyPrinciples.some((p) => p.toLowerCase().includes(q)) ||
        topic.concepts.some(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.explanation.toLowerCase().includes(q) ||
            (c.formula?.toLowerCase().includes(q) ?? false) ||
            (c.examNote?.toLowerCase().includes(q) ?? false),
        ) ||
        topic.commonMistakes.some((m) => m.toLowerCase().includes(q)) ||
        topic.quickFacts.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [selectedDomain, selectedGrade, searchQuery]);

  const overallCounts = useMemo<MasteryCounts>(() => {
    const counts: MasteryCounts = {
      all: CS_TOPICS.length,
      mastered: 0,
      proficient: 0,
      needs_revision: 0,
      studied: 0,
      unstarted: 0,
    };
    for (const topic of CS_TOPICS) {
      counts[getMastery(topic).status] += 1;
    }
    return counts;
  }, [getMastery]);

  const filterCounts = useMemo<MasteryCounts>(() => {
    const counts: MasteryCounts = {
      all: baseFilteredTopics.length,
      mastered: 0,
      proficient: 0,
      needs_revision: 0,
      studied: 0,
      unstarted: 0,
    };
    for (const topic of baseFilteredTopics) {
      counts[getMastery(topic).status] += 1;
    }
    return counts;
  }, [baseFilteredTopics, getMastery]);

  const filteredTopics = useMemo(() => {
    if (selectedStatus === "All") return baseFilteredTopics;
    return baseFilteredTopics.filter(
      (topic) => getMastery(topic).status === selectedStatus,
    );
  }, [baseFilteredTopics, selectedStatus, getMastery]);

  const navTopics = useMemo(() => {
    if (!selectedTopic) return filteredTopics;
    if (filteredTopics.some((t) => t.id === selectedTopic.id)) {
      return filteredTopics;
    }
    return baseFilteredTopics;
  }, [selectedTopic, filteredTopics, baseFilteredTopics]);

  const selectedIndex = selectedTopic
    ? navTopics.findIndex((t) => t.id === selectedTopic.id)
    : -1;

  const handlePrev = () => {
    if (selectedIndex > 0) {
      navigate(`/computer-science/${navTopics[selectedIndex - 1].id}`);
    }
  };

  const handleNext = () => {
    if (selectedIndex >= 0 && selectedIndex < navTopics.length - 1) {
      navigate(`/computer-science/${navTopics[selectedIndex + 1].id}`);
    }
  };

  const quizScopeTitle = useMemo(() => {
    const trimmed = searchQuery.trim();
    const parts: string[] = [];
    if (selectedDomain !== "All") parts.push(selectedDomain);
    if (selectedGrade !== "All") parts.push(selectedGrade);
    if (trimmed) parts.push(`"${trimmed}"`);
    const prefix =
      parts.length > 0 ? parts.join(" · ") : "All Computer Science Chapters";
    return `${prefix} (${filteredTopics.length} ${
      filteredTopics.length === 1 ? "chapter" : "chapters"
    })`;
  }, [searchQuery, selectedDomain, selectedGrade, filteredTopics.length]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8 sm:py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>NEB Class 11 &amp; 12 · CS01 Computer Science Notes</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Computer Science Architecture &amp; Code Atlas
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Click any chapter below to inspect 3D hardware &amp; software
              visuals, interactive architecture schematics, complexity graphs,
              C/SQL/PHP syntax, and high-yield NEB board exam traps.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pointers, SQL, OSI, K-map..."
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

        {/* Filter Controls */}
        <div className="space-y-3">
          {/* Domain Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CS_DOMAINS.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                    active
                      ? "bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500 shadow-xs"
                      : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700"
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>

          {/* Results Count + Grade Level Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Showing{" "}
              <strong className="text-slate-800 dark:text-slate-200">
                {filteredTopics.length}
              </strong>{" "}
              of {CS_TOPICS.length} computer science chapters
            </span>

            <div className="flex items-center gap-1.5">
              {GRADE_FILTERS.map((grade) => {
                const active = selectedGrade === grade;
                return (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => setSelectedGrade(grade)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all border ${
                      active
                        ? "bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900 dark:border-slate-100"
                        : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                    }`}
                  >
                    {grade === "All" ? "All Grades" : grade}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mastery Progress Overview & Status Filters */}
        <AtlasProgressSummaryBar
          subjectLabel="Computer Science"
          overallCounts={overallCounts}
          filterCounts={filterCounts}
          selectedStatus={selectedStatus}
          onSelectStatus={setSelectedStatus}
        />

        {/* Topic Cards Grid */}
        {filteredTopics.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredTopics.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                mastery={getMastery(topic)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {searchQuery
                ? `No computer science chapters matched "${searchQuery}"`
                : "No computer science chapters match the selected mastery filter"}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Try clearing your search or resetting domain, grade &amp; mastery
              status filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedDomain("All");
                setSelectedGrade("All");
                setSelectedStatus("All");
              }}
              className="mt-4 px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Floating Quick Quiz Overlay Button */}
      {!selectedTopic && filteredTopics.length > 0 && (
        <button
          type="button"
          onClick={() => setIsPageQuizOpen(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white shadow-xl shadow-indigo-600/30 border border-indigo-400/30 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          aria-label="Start 20-question Quick Quiz based on displayed computer science notes"
        >
          <ClipboardCheck className="w-5 h-5 shrink-0" />
          <div className="text-left leading-tight">
            <div className="text-xs sm:text-sm font-bold">Quick Quiz</div>
            <div className="text-[10px] font-medium text-indigo-100">
              20 MCQs ·{" "}
              {selectedDomain !== "All"
                ? selectedDomain
                : `${filteredTopics.length} chapters`}
            </div>
          </div>
        </button>
      )}

      {/* Quick Quiz Modal (from Atlas Overview) */}
      <CsQuickQuizModal
        isOpen={isPageQuizOpen}
        onClose={() => setIsPageQuizOpen(false)}
        topics={filteredTopics}
        scopeTitle={quizScopeTitle}
      />

      {/* Note Modal */}
      <CsTopicModal
        topic={selectedTopic}
        onClose={handleCloseTopic}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={selectedIndex > 0}
        hasNext={
          selectedIndex >= 0 && selectedIndex < navTopics.length - 1
        }
        domainBadgeClass={(domain) => DOMAIN_BADGE_STYLES[domain]}
      />
    </div>
  );
};

export default ComputerScience;
