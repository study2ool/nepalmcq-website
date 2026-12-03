import {
  CS_DOMAINS,
  CS_TOPICS,
  CsTopic,
} from "../data/computerScience/topics";

export type CsQuizSectionScope =
  | "all"
  | "what"
  | "how"
  | "types"
  | "parts"
  | "clinical";

export interface CsMCQ {
  id: string;
  topicId: string;
  topicName: string;
  sectionLabel: string;
  sectionTag: Exclude<CsQuizSectionScope, "all">;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeText(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function truncateText(text: string, maxLen = 150): string {
  const clean = normalizeText(text);
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 60 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}…`;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function maskTopicName(text: string, topicName: string): string {
  const clean = normalizeText(text);
  const words = topicName
    .replace(/[(),]/g, "")
    .split(/[\s&/–-]+/)
    .filter((w) => w.length > 3);
  let masked = clean;
  for (const word of words) {
    const regex = new RegExp(`\\b${escapeRegExp(word)}\\b`, "gi");
    masked = masked.replace(regex, "this chapter");
  }
  return masked;
}

function pickDistractors(
  correct: string,
  primaryPool: string[],
  fallbackPool: string[],
  count = 3,
): string[] {
  const cleanCorrect = normalizeText(correct).toLowerCase();
  const seen = new Set<string>([cleanCorrect]);
  const chosen: string[] = [];

  const tryAdd = (pool: string[]) => {
    for (const raw of shuffleArray(pool)) {
      const candidate = truncateText(raw, 135);
      const key = candidate.toLowerCase();
      if (!candidate || seen.has(key)) continue;
      if (
        key.slice(0, 32) === cleanCorrect.slice(0, 32) &&
        cleanCorrect.length > 32
      ) {
        continue;
      }
      seen.add(key);
      chosen.push(candidate);
      if (chosen.length >= count) return;
    }
  };

  tryAdd(primaryPool);
  if (chosen.length < count) {
    tryAdd(fallbackPool);
  }
  return chosen;
}

function buildQuestion(
  id: string,
  topic: CsTopic,
  sectionLabel: string,
  sectionTag: Exclude<CsQuizSectionScope, "all">,
  question: string,
  correctRaw: string,
  primaryDistractorPool: string[],
  fallbackDistractorPool: string[],
  explanation: string,
): CsMCQ | null {
  const correct = truncateText(correctRaw, 135);
  if (!correct) return null;

  const distractors = pickDistractors(
    correct,
    primaryDistractorPool,
    fallbackDistractorPool,
    3,
  );
  if (distractors.length < 3) return null;

  const combined = shuffleArray([
    { text: correct, isCorrect: true },
    ...distractors.map((text) => ({ text, isCorrect: false })),
  ]);

  return {
    id,
    topicId: topic.id,
    topicName: topic.name,
    sectionLabel,
    sectionTag,
    question,
    options: combined.map((o) => o.text),
    correctIndex: combined.findIndex((o) => o.isCorrect),
    explanation: normalizeText(explanation),
  };
}

function generateCandidatesForTopic(
  topic: CsTopic,
  allTopics: CsTopic[],
): CsMCQ[] {
  const candidates: CsMCQ[] = [];
  const otherTopics = allTopics.filter((t) => t.id !== topic.id);

  const allConceptNames = allTopics.flatMap((t) => t.concepts.map((c) => c.name));
  const allConceptExplanations = allTopics.flatMap((t) =>
    t.concepts.map((c) => c.explanation),
  );
  const allFormulas = allTopics
    .flatMap((t) => t.concepts.map((c) => c.formula || ""))
    .filter(Boolean);
  const allExamNotes = allTopics
    .flatMap((t) => t.concepts.map((c) => c.examNote || ""))
    .filter(Boolean);

  const allTypeNames = allTopics.flatMap((t) => t.types.map((ty) => ty.name));
  const allTypeDescs = allTopics.flatMap((t) =>
    t.types.map((ty) => ty.description),
  );
  const allTypeSyntax = allTopics
    .flatMap((t) => t.types.map((ty) => ty.syntax || ""))
    .filter(Boolean);
  const allPrinciples = otherTopics.flatMap((t) => t.keyPrinciples);
  const allQuickFacts = otherTopics.flatMap((t) => t.quickFacts);
  const allMistakes = otherTopics.flatMap((t) => t.commonMistakes);

  // 1. Concepts, Syntax & Protocols ("parts" tab)
  const ownConceptNames = topic.concepts.map((c) => c.name);
  const ownConceptExpls = topic.concepts.map((c) => c.explanation);
  const ownFormulas = topic.concepts
    .map((c) => c.formula || "")
    .filter(Boolean);

  topic.concepts.forEach((concept, idx) => {
    const q1 = buildQuestion(
      `${topic.id}-concept-name-${idx}`,
      topic,
      "Core Concepts",
      "parts",
      `In ${topic.name}, which concept or mechanism is described as: "${truncateText(concept.explanation, 145)}"?`,
      concept.name,
      ownConceptNames.filter((n) => n !== concept.name),
      allConceptNames,
      `${concept.name}${concept.formula ? ` (${concept.formula})` : ""}: ${concept.explanation}`,
    );
    if (q1) candidates.push(q1);

    const q2 = buildQuestion(
      `${topic.id}-concept-expl-${idx}`,
      topic,
      "Core Concepts",
      "parts",
      `What does "${concept.name}" specify or accomplish in ${topic.name}?`,
      concept.explanation,
      ownConceptExpls.filter((e) => e !== concept.explanation),
      allConceptExplanations,
      `${concept.name}: ${concept.explanation}`,
    );
    if (q2) candidates.push(q2);

    if (concept.formula) {
      const qForm = buildQuestion(
        `${topic.id}-concept-formula-${idx}`,
        topic,
        "Syntax & Formulas",
        "parts",
        `Which syntax, command, or expression corresponds to "${concept.name}" (${topic.name})?`,
        concept.formula,
        ownFormulas.filter((f) => f !== concept.formula),
        allFormulas,
        `${concept.name}: ${concept.formula} — ${concept.explanation}`,
      );
      if (qForm) candidates.push(qForm);
    }

    if (concept.examNote) {
      const otherNotes = topic.concepts
        .map((c) => c.examNote || "")
        .filter((n) => n && n !== concept.examNote);
      const qNote = buildQuestion(
        `${topic.id}-concept-note-${idx}`,
        topic,
        "NEB Exam Note",
        "clinical",
        `Which high-yield NEB/entrance exam note applies directly to "${concept.name}"?`,
        concept.examNote,
        otherNotes,
        allExamNotes,
        `Exam note for ${concept.name}: ${concept.examNote}`,
      );
      if (qNote) candidates.push(qNote);
    }
  });

  // Key Principles ("parts" tab)
  topic.keyPrinciples.forEach((principle, idx) => {
    const qPrin = buildQuestion(
      `${topic.id}-principle-${idx}`,
      topic,
      "Core Principles",
      "parts",
      `Which foundational computing rule holds true in ${topic.name}?`,
      principle,
      allPrinciples,
      allConceptExplanations,
      `Key principle of ${topic.name}: ${principle}`,
    );
    if (qPrin) candidates.push(qPrin);
  });

  // Syntax & Protocols summary ("parts" tab)
  const qCoreSyntax = buildQuestion(
    `${topic.id}-core-syntax`,
    topic,
    "Core Syntax & Rules",
    "parts",
    `Which summary captures the core syntax, constructs, or formulas of ${topic.name}?`,
    topic.syntaxAndProtocols.coreSyntaxAndFormulas,
    otherTopics.map((t) => t.syntaxAndProtocols.coreSyntaxAndFormulas),
    allFormulas,
    `Core syntax for ${topic.name}: ${topic.syntaxAndProtocols.coreSyntaxAndFormulas}`,
  );
  if (qCoreSyntax) candidates.push(qCoreSyntax);

  const qComplexity = buildQuestion(
    `${topic.id}-complexity-protocols`,
    topic,
    "Complexity & Standards",
    "parts",
    `Which protocols, standards, or complexity specifications govern ${topic.name}?`,
    topic.syntaxAndProtocols.complexityAndProtocols,
    otherTopics.map((t) => t.syntaxAndProtocols.complexityAndProtocols),
    allFormulas,
    `Standards & complexity for ${topic.name}: ${topic.syntaxAndProtocols.complexityAndProtocols}`,
  );
  if (qComplexity) candidates.push(qComplexity);

  const qApps = buildQuestion(
    `${topic.id}-apps`,
    topic,
    "Applications",
    "parts",
    `Which real-world systems or software engineering applications rely directly on ${topic.name}?`,
    topic.syntaxAndProtocols.realWorldApplications,
    otherTopics.map((t) => t.syntaxAndProtocols.realWorldApplications),
    allQuickFacts,
    `Applications of ${topic.name}: ${topic.syntaxAndProtocols.realWorldApplications}`,
  );
  if (qApps) candidates.push(qApps);

  // 2. Types, Commands & Modes ("types" tab)
  const ownTypeNames = topic.types.map((t) => t.name);
  const ownTypeDescs = topic.types.map((t) => t.description);
  const ownTypeSyntax = topic.types.map((t) => t.syntax || "").filter(Boolean);

  topic.types.forEach((item, idx) => {
    const q1 = buildQuestion(
      `${topic.id}-type-name-${idx}`,
      topic,
      "Types & Constructs",
      "types",
      `In ${topic.name}, which construct, mode, or classification matches: "${truncateText(item.description, 145)}"?`,
      item.name,
      ownTypeNames.filter((n) => n !== item.name),
      allTypeNames,
      `${item.name}: ${item.description}`,
    );
    if (q1) candidates.push(q1);

    const q2 = buildQuestion(
      `${topic.id}-type-desc-${idx}`,
      topic,
      "Types & Constructs",
      "types",
      `Which description accurately characterizes "${item.name}" in ${topic.name}?`,
      item.description,
      ownTypeDescs.filter((d) => d !== item.description),
      allTypeDescs,
      `${item.name}: ${item.description}`,
    );
    if (q2) candidates.push(q2);

    if (item.syntax) {
      const q3 = buildQuestion(
        `${topic.id}-type-syntax-${idx}`,
        topic,
        "Construct Syntax",
        "types",
        `Which syntax or pattern represents "${item.name}" in ${topic.name}?`,
        item.syntax,
        ownTypeSyntax.filter((s) => s !== item.syntax),
        allTypeSyntax,
        `${item.name} syntax: ${item.syntax}`,
      );
      if (q3) candidates.push(q3);
    }
  });

  // 3. How It Works ("how" tab)
  topic.howItWorks.forEach((step, idx) => {
    const colonIdx = step.indexOf(":");
    if (colonIdx > 2 && colonIdx < 52) {
      const label = step.slice(0, colonIdx).trim();
      const detail = step.slice(colonIdx + 1).trim();
      const otherStepDetails = topic.howItWorks
        .filter((_, i) => i !== idx)
        .map((s) => {
          const ci = s.indexOf(":");
          return ci > 2 && ci < 52 ? s.slice(ci + 1).trim() : s;
        });

      const qStep = buildQuestion(
        `${topic.id}-how-step-${idx}`,
        topic,
        "Execution Flow",
        "how",
        `In ${topic.name}, what happens during "${label}"?`,
        detail,
        otherStepDetails,
        otherTopics.flatMap((t) => t.howItWorks),
        `${label}: ${detail}`,
      );
      if (qStep) candidates.push(qStep);
    } else {
      const qStepRaw = buildQuestion(
        `${topic.id}-how-raw-${idx}`,
        topic,
        "Execution Flow",
        "how",
        idx === 0
          ? `Which statement represents the opening stage of ${topic.name}?`
          : `Which operational step describes how ${topic.name} works?`,
        step,
        topic.howItWorks.filter((_, i) => i !== idx),
        otherTopics.flatMap((t) => t.howItWorks),
        `Step ${idx + 1} of ${topic.name}: ${step}`,
      );
      if (qStepRaw) candidates.push(qStepRaw);
    }
  });

  // 4. Concept, Scope, Purpose & Key Metrics ("what" tab)
  const qScope = buildQuestion(
    `${topic.id}-where-applied`,
    topic,
    "Computing Scope",
    "what",
    `Where is ${topic.name} primarily applied in computing systems or software development?`,
    topic.whereApplied,
    otherTopics.map((t) => t.whereApplied),
    allTypeDescs,
    `${topic.name} scope: ${topic.whereApplied}`,
  );
  if (qScope) candidates.push(qScope);

  const qPurp = buildQuestion(
    `${topic.id}-purpose`,
    topic,
    "System Purpose",
    "what",
    `What is the primary architectural or computational purpose of ${topic.name}?`,
    topic.purpose,
    otherTopics.map((t) => t.purpose),
    allPrinciples,
    `Purpose of ${topic.name}: ${topic.purpose}`,
  );
  if (qPurp) candidates.push(qPurp);

  const domainNames = CS_DOMAINS.filter((d) => d !== "All") as string[];
  const qDom = buildQuestion(
    `${topic.id}-domain`,
    topic,
    "CS Domain",
    "what",
    `To which primary Computer Science domain does "${topic.name}" belong?`,
    topic.domain,
    domainNames.filter((d) => d !== topic.domain),
    domainNames,
    `${topic.name} belongs to ${topic.domain} (${topic.gradeLevel}).`,
  );
  if (qDom) candidates.push(qDom);

  if (otherTopics.length >= 3) {
    const maskedDef = maskTopicName(topic.whatIsIt, topic.name);
    const qWhat = buildQuestion(
      `${topic.id}-whatisit`,
      topic,
      "Chapter Identification",
      "what",
      `Which Computer Science topic is defined as: "${truncateText(maskedDef, 145)}"?`,
      topic.name,
      otherTopics.map((t) => t.name),
      allTopics.filter((t) => t.id !== topic.id).map((t) => t.name),
      `${topic.name}: ${topic.whatIsIt}`,
    );
    if (qWhat) candidates.push(qWhat);
  }

  if (topic.keyMetrics.length > 0) {
    const otherMetricValues = otherTopics.flatMap((t) =>
      t.keyMetrics.map((m) => m.value),
    );
    topic.keyMetrics.forEach((metric, idx) => {
      const ownOtherValues = topic.keyMetrics
        .filter((_, i) => i !== idx)
        .map((m) => m.value);
      const qMet = buildQuestion(
        `${topic.id}-metric-${idx}`,
        topic,
        "Key Specs & Metrics",
        "what",
        `In ${topic.name}, what is the benchmark specification or value for "${metric.label}"?`,
        metric.value,
        ownOtherValues,
        otherMetricValues,
        `${topic.name} — ${metric.label}: ${metric.value}.`,
      );
      if (qMet) candidates.push(qMet);
    });
  }

  // 5. Common Mistakes & High-Yield Facts ("clinical" tab)
  topic.commonMistakes.forEach((mistake, idx) => {
    const colonIdx = mistake.indexOf(":");
    if (colonIdx > 3 && colonIdx < 52) {
      const trapName = mistake.slice(0, colonIdx).trim();
      const explanation = mistake.slice(colonIdx + 1).trim();
      const qTrap = buildQuestion(
        `${topic.id}-mistake-${idx}`,
        topic,
        "Debugging & Traps",
        "clinical",
        `In ${topic.name}, what is the critical rule to avoid the "${trapName}" mistake?`,
        explanation,
        topic.commonMistakes
          .filter((_, i) => i !== idx)
          .map((m) => {
            const ci = m.indexOf(":");
            return ci > 3 ? m.slice(ci + 1).trim() : m;
          }),
        allMistakes,
        `${trapName}: ${explanation}`,
      );
      if (qTrap) candidates.push(qTrap);
    }
  });

  topic.quickFacts.forEach((fact, idx) => {
    const qFact = buildQuestion(
      `${topic.id}-fact-${idx}`,
      topic,
      "High-Yield Facts",
      "clinical",
      `Which high-yield NEB board revision fact applies directly to ${topic.name}?`,
      fact,
      allQuickFacts,
      allPrinciples,
      `${topic.name} exam fact: ${fact}`,
    );
    if (qFact) candidates.push(qFact);
  });

  return candidates;
}

export function generateCsQuickQuiz(
  displayedTopics: CsTopic[],
  preferredSection: CsQuizSectionScope = "all",
  questionCount = 20,
): CsMCQ[] {
  if (displayedTopics.length === 0) return [];

  const allTopics = CS_TOPICS;

  const perTopicPools = shuffleArray(displayedTopics).map((topic) => {
    const allCandidates = generateCandidatesForTopic(topic, allTopics);
    if (preferredSection === "all") {
      return shuffleArray(allCandidates);
    }
    const preferred = shuffleArray(
      allCandidates.filter((q) => q.sectionTag === preferredSection),
    );
    const remaining = shuffleArray(
      allCandidates.filter((q) => q.sectionTag !== preferredSection),
    );
    return [...preferred, ...remaining];
  });

  const selected: CsMCQ[] = [];
  const usedQuestions = new Set<string>();
  let round = 0;

  while (selected.length < questionCount) {
    let addedInRound = false;
    for (const pool of perTopicPools) {
      if (selected.length >= questionCount) break;
      while (pool.length > 0) {
        const candidate = pool.shift()!;
        const key = candidate.question.toLowerCase();
        if (!usedQuestions.has(key)) {
          usedQuestions.add(key);
          selected.push(candidate);
          addedInRound = true;
          break;
        }
      }
    }
    round += 1;
    if (!addedInRound || round > 30) break;
  }

  return selected.slice(0, questionCount);
}
