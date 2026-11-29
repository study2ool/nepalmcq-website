import { HUMAN_BODY_PARTS, HumanBodyPart, BODY_SYSTEMS } from "../data/humanBody/organs";

export type QuizSectionScope =
  | "all"
  | "what"
  | "how"
  | "types"
  | "parts"
  | "clinical";

export interface AnatomyMCQ {
  id: string;
  organId: string;
  organName: string;
  sectionLabel: string;
  sectionTag: Exclude<QuizSectionScope, "all">;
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

function maskOrganName(text: string, organName: string): string {
  const clean = normalizeText(text);
  const words = organName
    .replace(/[()]/g, "")
    .split(/[\s,&]+/)
    .filter((w) => w.length > 3);
  let masked = clean;
  for (const word of words) {
    const regex = new RegExp(`\\b${word}\\b`, "gi");
    masked = masked.replace(regex, "this structure");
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
      // Avoid near-identical prefix collisions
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
  organ: HumanBodyPart,
  sectionLabel: string,
  sectionTag: Exclude<QuizSectionScope, "all">,
  question: string,
  correctRaw: string,
  primaryDistractorPool: string[],
  fallbackDistractorPool: string[],
  explanation: string,
): AnatomyMCQ | null {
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
    organId: organ.id,
    organName: organ.name,
    sectionLabel,
    sectionTag,
    question,
    options: combined.map((o) => o.text),
    correctIndex: combined.findIndex((o) => o.isCorrect),
    explanation: normalizeText(explanation),
  };
}

function generateCandidatesForOrgan(
  organ: HumanBodyPart,
  allParts: HumanBodyPart[],
): AnatomyMCQ[] {
  const candidates: AnatomyMCQ[] = [];
  const otherOrgans = allParts.filter((o) => o.id !== organ.id);

  const allPartNames = allParts.flatMap((o) => o.parts.map((p) => p.name));
  const allPartFunctions = allParts.flatMap((o) =>
    o.parts.map((p) => p.function),
  );
  const allPartLocations = allParts
    .flatMap((o) => o.parts.map((p) => p.location || ""))
    .filter(Boolean);
  const allTypeNames = allParts.flatMap((o) => o.types.map((t) => t.name));
  const allTypeDescs = allParts.flatMap((o) =>
    o.types.map((t) => t.description),
  );
  const allKeyFunctions = otherOrgans.flatMap((o) => o.keyFunctions);
  const allQuickFacts = otherOrgans.flatMap((o) => o.quickFacts);

  const parsedConditions = allParts.flatMap((o) =>
    o.clinicalConditions
      .map((raw) => {
        const idx = raw.indexOf(":");
        if (idx === -1) return null;
        return {
          organId: o.id,
          name: raw.slice(0, idx).trim(),
          desc: raw.slice(idx + 1).trim(),
        };
      })
      .filter((x): x is { organId: string; name: string; desc: string } =>
        Boolean(x && x.name && x.desc),
      ),
  );

  // 1. Parts & Functions
  const sameOrganPartNames = organ.parts.map((p) => p.name);
  const sameOrganPartFns = organ.parts.map((p) => p.function);
  const sameOrganPartLocs = organ.parts
    .map((p) => p.location || "")
    .filter(Boolean);

  organ.parts.forEach((part, idx) => {
    const q1 = buildQuestion(
      `${organ.id}-part-name-${idx}`,
      organ,
      "Parts & Layers",
      "parts",
      `In the ${organ.name}, which part or structure performs this role: "${truncateText(part.function, 145)}"?`,
      part.name,
      sameOrganPartNames.filter((n) => n !== part.name),
      allPartNames,
      `${part.name} (${organ.name}): ${part.function}`,
    );
    if (q1) candidates.push(q1);

    const q2 = buildQuestion(
      `${organ.id}-part-fn-${idx}`,
      organ,
      "Parts & Layers",
      "parts",
      `What is the main function of ${part.name} in the ${organ.name}?`,
      part.function,
      sameOrganPartFns.filter((f) => f !== part.function),
      allPartFunctions,
      `${part.name}: ${part.function}`,
    );
    if (q2) candidates.push(q2);

    if (part.location) {
      const qLoc = buildQuestion(
        `${organ.id}-part-loc-${idx}`,
        organ,
        "Parts & Layers",
        "parts",
        `Where is ${part.name} located in relation to the ${organ.name}?`,
        part.location,
        sameOrganPartLocs.filter((l) => l !== part.location),
        allPartLocations,
        `${part.name} is located at: ${part.location}.`,
      );
      if (qLoc) candidates.push(qLoc);
    }

    if (part.clinicalNote) {
      const otherNotes = organ.parts
        .map((p) => p.clinicalNote || "")
        .filter((n) => n && n !== part.clinicalNote);
      const qClin = buildQuestion(
        `${organ.id}-part-clin-${idx}`,
        organ,
        "Clinical Note",
        "clinical",
        `Which exam or clinical note applies specifically to ${part.name} (${organ.name})?`,
        part.clinicalNote,
        otherNotes,
        parsedConditions.map((c) => `${c.name}: ${c.desc}`),
        `Clinical note for ${part.name}: ${part.clinicalNote}`,
      );
      if (qClin) candidates.push(qClin);
    }
  });

  // 2. Types & Classifications
  const sameOrganTypeNames = organ.types.map((t) => t.name);
  const sameOrganTypeDescs = organ.types.map((t) => t.description);

  organ.types.forEach((item, idx) => {
    const q1 = buildQuestion(
      `${organ.id}-type-name-${idx}`,
      organ,
      "Types & Subtypes",
      "types",
      `In the ${organ.name}, which type or classification matches: "${truncateText(item.description, 145)}"?`,
      item.name,
      sameOrganTypeNames.filter((n) => n !== item.name),
      allTypeNames,
      `${item.name}: ${item.description}`,
    );
    if (q1) candidates.push(q1);

    const q2 = buildQuestion(
      `${organ.id}-type-desc-${idx}`,
      organ,
      "Types & Subtypes",
      "types",
      `Which description accurately defines "${item.name}" of the ${organ.name}?`,
      item.description,
      sameOrganTypeDescs.filter((d) => d !== item.description),
      allTypeDescs,
      `${item.name}: ${item.description}`,
    );
    if (q2) candidates.push(q2);
  });

  // 3. How It Works (Mechanism steps)
  organ.howItWorks.forEach((step, idx) => {
    const colonIdx = step.indexOf(":");
    if (colonIdx > 2 && colonIdx < 48) {
      const label = step.slice(0, colonIdx).trim();
      const detail = step.slice(colonIdx + 1).trim();
      const otherStepDetails = organ.howItWorks
        .filter((_, i) => i !== idx)
        .map((s) => {
          const ci = s.indexOf(":");
          return ci > 2 && ci < 48 ? s.slice(ci + 1).trim() : s;
        });

      const qStep = buildQuestion(
        `${organ.id}-how-step-${idx}`,
        organ,
        "How It Works",
        "how",
        `During ${organ.name} physiology, what occurs in "${label}"?`,
        detail,
        otherStepDetails,
        otherOrgans.flatMap((o) => o.howItWorks),
        `${label}: ${detail}`,
      );
      if (qStep) candidates.push(qStep);
    } else {
      const qStepRaw = buildQuestion(
        `${organ.id}-how-raw-${idx}`,
        organ,
        "How It Works",
        "how",
        idx === 0
          ? `Which event represents the initial step in how the ${organ.name} works?`
          : `Which physiological step occurs during the normal operation of the ${organ.name}?`,
        step,
        organ.howItWorks.filter((_, i) => i !== idx),
        otherOrgans.flatMap((o) => o.howItWorks),
        `Step ${idx + 1} of ${organ.name} physiology: ${step}`,
      );
      if (qStepRaw) candidates.push(qStepRaw);
    }
  });

  // 4. Key Functions
  organ.keyFunctions.forEach((fn, idx) => {
    const qFn = buildQuestion(
      `${organ.id}-fn-${idx}`,
      organ,
      "Key Functions",
      "parts",
      `Which of the following is a primary physiological function of the ${organ.name}?`,
      fn,
      allKeyFunctions.filter((f) => !organ.keyFunctions.includes(f)),
      allPartFunctions,
      `Key function of ${organ.name}: ${fn}`,
    );
    if (qFn) candidates.push(qFn);
  });

  // 5. Clinical Conditions
  const ownConditions = parsedConditions.filter((c) => c.organId === organ.id);
  const otherConditions = parsedConditions.filter((c) => c.organId !== organ.id);

  ownConditions.forEach((cond, idx) => {
    const qCondName = buildQuestion(
      `${organ.id}-cond-name-${idx}`,
      organ,
      "Clinical Conditions",
      "clinical",
      `Which disorder affecting the ${organ.name} is described as: "${truncateText(cond.desc, 145)}"?`,
      cond.name,
      ownConditions.filter((c) => c.name !== cond.name).map((c) => c.name),
      otherConditions.map((c) => c.name),
      `${cond.name}: ${cond.desc}`,
    );
    if (qCondName) candidates.push(qCondName);

    const qCondDesc = buildQuestion(
      `${organ.id}-cond-desc-${idx}`,
      organ,
      "Clinical Conditions",
      "clinical",
      `What characterizes ${cond.name} (clinical condition of the ${organ.name})?`,
      cond.desc,
      ownConditions.filter((c) => c.desc !== cond.desc).map((c) => c.desc),
      otherConditions.map((c) => c.desc),
      `${cond.name}: ${cond.desc}`,
    );
    if (qCondDesc) candidates.push(qCondDesc);
  });

  // 6. Quick Facts
  organ.quickFacts.forEach((fact, idx) => {
    const qFact = buildQuestion(
      `${organ.id}-fact-${idx}`,
      organ,
      "High-Yield Facts",
      "clinical",
      `Which high-yield exam fact applies directly to the ${organ.name}?`,
      fact,
      allQuickFacts,
      allKeyFunctions,
      `${organ.name} exam fact: ${fact}`,
    );
    if (qFact) candidates.push(qFact);
  });

  // 7. What Is It, Location, Purpose, System
  const qLoc = buildQuestion(
    `${organ.id}-location`,
    organ,
    "Location",
    "what",
    `Where is the ${organ.name} anatomically located in the human body?`,
    organ.location,
    otherOrgans.map((o) => o.location),
    allPartLocations,
    `${organ.name} location: ${organ.location}`,
  );
  if (qLoc) candidates.push(qLoc);

  const qPurp = buildQuestion(
    `${organ.id}-purpose`,
    organ,
    "Biological Purpose",
    "what",
    `What is the primary biological purpose of the ${organ.name}?`,
    organ.purpose,
    otherOrgans.map((o) => o.purpose),
    allKeyFunctions,
    `Purpose of ${organ.name}: ${organ.purpose}`,
  );
  if (qPurp) candidates.push(qPurp);

  const systemNames = BODY_SYSTEMS.filter((s) => s !== "All") as string[];
  const qSys = buildQuestion(
    `${organ.id}-system`,
    organ,
    "Organ System",
    "what",
    `To which primary body system does the ${organ.name} belong?`,
    organ.system,
    systemNames.filter((s) => s !== organ.system),
    systemNames,
    `${organ.name} is classified under the ${organ.system} System.`,
  );
  if (qSys) candidates.push(qSys);

  if (otherOrgans.length >= 3) {
    const maskedDef = maskOrganName(organ.whatIsIt, organ.name);
    const qWhat = buildQuestion(
      `${organ.id}-whatisit`,
      organ,
      "Identification",
      "what",
      `Which human body part is defined as: "${truncateText(maskedDef, 145)}"?`,
      organ.name,
      otherOrgans.map((o) => o.name),
      allParts.filter((o) => o.id !== organ.id).map((o) => o.name),
      `${organ.name}: ${organ.whatIsIt}`,
    );
    if (qWhat) candidates.push(qWhat);
  }

  // 8. Reference Metrics & Vascular/Neural Supply
  if (organ.keyMetrics && organ.keyMetrics.length > 0) {
    const otherMetrics = otherOrgans.flatMap(
      (o) => o.keyMetrics?.map((m) => m.value) || [],
    );
    organ.keyMetrics.forEach((metric, idx) => {
      const ownOtherValues = organ.keyMetrics!
        .filter((_, i) => i !== idx)
        .map((m) => m.value);
      const qMet = buildQuestion(
        `${organ.id}-metric-${idx}`,
        organ,
        "Reference Metrics",
        "what",
        `Regarding the ${organ.name}, what is the typical reference value for "${metric.label}"?`,
        metric.value,
        ownOtherValues,
        otherMetrics,
        `${organ.name} — ${metric.label}: ${metric.value}.`,
      );
      if (qMet) candidates.push(qMet);
    });
  }

  if (organ.bloodSupplyAndInnervation) {
    const arterialPool = otherOrgans
      .map((o) => o.bloodSupplyAndInnervation?.arterialSupply || "")
      .filter(Boolean);
    const venousPool = otherOrgans
      .map((o) => o.bloodSupplyAndInnervation?.venousDrainage || "")
      .filter(Boolean);
    const nervePool = otherOrgans
      .map((o) => o.bloodSupplyAndInnervation?.nerveSupply || "")
      .filter(Boolean);

    const qArt = buildQuestion(
      `${organ.id}-arterial`,
      organ,
      "Blood Supply",
      "parts",
      `Which describes the arterial blood supply of the ${organ.name}?`,
      organ.bloodSupplyAndInnervation.arterialSupply,
      arterialPool,
      allPartLocations,
      `${organ.name} arterial supply: ${organ.bloodSupplyAndInnervation.arterialSupply}`,
    );
    if (qArt) candidates.push(qArt);

    const qVen = buildQuestion(
      `${organ.id}-venous`,
      organ,
      "Venous Drainage",
      "parts",
      `How does venous blood drain from the ${organ.name}?`,
      organ.bloodSupplyAndInnervation.venousDrainage,
      venousPool,
      allPartLocations,
      `${organ.name} venous drainage: ${organ.bloodSupplyAndInnervation.venousDrainage}`,
    );
    if (qVen) candidates.push(qVen);

    const qNerve = buildQuestion(
      `${organ.id}-nerve`,
      organ,
      "Innervation",
      "parts",
      `Which neural innervation pattern applies to the ${organ.name}?`,
      organ.bloodSupplyAndInnervation.nerveSupply,
      nervePool,
      allPartFunctions,
      `${organ.name} nerve supply: ${organ.bloodSupplyAndInnervation.nerveSupply}`,
    );
    if (qNerve) candidates.push(qNerve);
  }

  return candidates;
}

export function generateAnatomyQuickQuiz(
  displayedOrgans: HumanBodyPart[],
  preferredSection: QuizSectionScope = "all",
  questionCount = 20,
): AnatomyMCQ[] {
  if (displayedOrgans.length === 0) return [];

  const allParts = HUMAN_BODY_PARTS;

  // Build shuffled candidate pools per organ
  const perOrganPools = shuffleArray(displayedOrgans).map((organ) => {
    const allCandidates = generateCandidatesForOrgan(organ, allParts);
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

  const selected: AnatomyMCQ[] = [];
  const usedQuestions = new Set<string>();
  let round = 0;

  // Round-robin across all displayed organs so multi-organ pages cover the full visible set fairly
  while (selected.length < questionCount) {
    let addedInRound = false;
    for (const pool of perOrganPools) {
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
