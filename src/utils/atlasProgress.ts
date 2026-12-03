import type { QuizResult } from "../types/results";

export type AtlasSubject = "physics" | "chemistry" | "computerScience";

export type TopicMasteryStatus =
  | "mastered"
  | "proficient"
  | "needs_revision"
  | "studied"
  | "unstarted";

export interface TopicProgressEntry {
  studied: boolean;
  studiedAt?: number;
  attempted: number;
  correct: number;
  quizzesCompleted: number;
  updatedAt: number;
}

export interface ComputedTopicMastery {
  status: TopicMasteryStatus;
  studied: boolean;
  attempted: number;
  correct: number;
  accuracy: number | null;
  quizzesCompleted: number;
}

interface AtlasProgressStore {
  physics: Record<string, TopicProgressEntry>;
  chemistry: Record<string, TopicProgressEntry>;
  computerScience: Record<string, TopicProgressEntry>;
}

const STORAGE_KEY = "nepal_mcq_atlas_progress_v1";
export const ATLAS_PROGRESS_UPDATED_EVENT =
  "nepal-mcq-atlas-progress-updated";

function emptyStore(): AtlasProgressStore {
  return {
    physics: {},
    chemistry: {},
    computerScience: {},
  };
}

function readStore(): AtlasProgressStore {
  if (typeof window === "undefined") return emptyStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as Partial<AtlasProgressStore>;
    return {
      physics:
        parsed.physics && typeof parsed.physics === "object"
          ? parsed.physics
          : {},
      chemistry:
        parsed.chemistry && typeof parsed.chemistry === "object"
          ? parsed.chemistry
          : {},
      computerScience:
        parsed.computerScience && typeof parsed.computerScience === "object"
          ? parsed.computerScience
          : {},
    };
  } catch {
    return emptyStore();
  }
}

function writeStore(store: AtlasProgressStore): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new CustomEvent(ATLAS_PROGRESS_UPDATED_EVENT));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getAtlasProgress(
  subject: AtlasSubject,
): Record<string, TopicProgressEntry> {
  return readStore()[subject];
}

export function markAtlasTopicStudied(
  subject: AtlasSubject,
  topicId: string,
  studied = true,
): void {
  if (!topicId) return;
  const store = readStore();
  const prev = store[subject][topicId];
  const now = Date.now();

  if (prev && prev.studied === studied) {
    return;
  }

  store[subject][topicId] = {
    studied,
    studiedAt: studied ? (prev?.studiedAt ?? now) : prev?.studiedAt,
    attempted: prev?.attempted ?? 0,
    correct: prev?.correct ?? 0,
    quizzesCompleted: prev?.quizzesCompleted ?? 0,
    updatedAt: now,
  };

  writeStore(store);
}

export function toggleAtlasTopicStudied(
  subject: AtlasSubject,
  topicId: string,
): boolean {
  const store = readStore();
  const prev = store[subject][topicId];
  const nextStudied = !(prev?.studied ?? false);
  const now = Date.now();

  store[subject][topicId] = {
    studied: nextStudied,
    studiedAt: nextStudied ? now : prev?.studiedAt,
    attempted: prev?.attempted ?? 0,
    correct: prev?.correct ?? 0,
    quizzesCompleted: prev?.quizzesCompleted ?? 0,
    updatedAt: now,
  };

  writeStore(store);
  return nextStudied;
}

export function recordAtlasQuizAnswer(
  subject: AtlasSubject,
  topicId: string,
  isCorrect: boolean,
): void {
  if (!topicId) return;
  const store = readStore();
  const prev = store[subject][topicId];
  const now = Date.now();

  store[subject][topicId] = {
    studied: true,
    studiedAt: prev?.studiedAt ?? now,
    attempted: (prev?.attempted ?? 0) + 1,
    correct: (prev?.correct ?? 0) + (isCorrect ? 1 : 0),
    quizzesCompleted: prev?.quizzesCompleted ?? 0,
    updatedAt: now,
  };

  writeStore(store);
}

export function markAtlasQuizCompleted(
  subject: AtlasSubject,
  topicIds: string[],
): void {
  if (topicIds.length === 0) return;
  const store = readStore();
  const now = Date.now();
  const uniqueIds = Array.from(new Set(topicIds.filter(Boolean)));

  for (const topicId of uniqueIds) {
    const prev = store[subject][topicId];
    store[subject][topicId] = {
      studied: true,
      studiedAt: prev?.studiedAt ?? now,
      attempted: prev?.attempted ?? 0,
      correct: prev?.correct ?? 0,
      quizzesCompleted: (prev?.quizzesCompleted ?? 0) + 1,
      updatedAt: now,
    };
  }

  writeStore(store);
}

function normalizeTopicKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function buildCbtTopicMasteryMap(
  history: QuizResult[],
  subjectName: "Physics" | "Chemistry" | "Computer Science",
): Map<string, { attempted: number; correct: number }> {
  const map = new Map<string, { attempted: number; correct: number }>();

  for (const result of history) {
    if (
      result.config.subject !== "All Subjects" &&
      result.config.subject !== subjectName
    ) {
      continue;
    }

    let usedQuestionResults = false;
    if (result.questionResults && result.questionResults.length > 0) {
      for (const qr of result.questionResults) {
        if (!qr.question || qr.question.subject !== subjectName) continue;
        if (qr.status === "unattempted") continue;
        const key = normalizeTopicKey(qr.question.topic || "");
        if (!key) continue;

        usedQuestionResults = true;
        const curr = map.get(key) ?? { attempted: 0, correct: 0 };
        curr.attempted += 1;
        if (qr.isCorrect) curr.correct += 1;
        map.set(key, curr);
      }
    }

    if (!usedQuestionResults && result.topicBreakdown) {
      for (const tb of result.topicBreakdown) {
        if (tb.subject !== subjectName || tb.attempted <= 0) continue;
        const key = normalizeTopicKey(tb.topic || "");
        if (!key) continue;

        const curr = map.get(key) ?? { attempted: 0, correct: 0 };
        curr.attempted += tb.attempted;
        curr.correct += tb.correct;
        map.set(key, curr);
      }
    }
  }

  return map;
}

export function computeTopicMastery(
  topic: { id: string; name: string },
  entry: TopicProgressEntry | undefined,
  cbtMap: Map<string, { attempted: number; correct: number }>,
): ComputedTopicMastery {
  const normId = normalizeTopicKey(topic.id);
  const normName = normalizeTopicKey(topic.name);

  let cbtAttempted = 0;
  let cbtCorrect = 0;

  for (const [key, val] of cbtMap.entries()) {
    if (
      key === normId ||
      key === normName ||
      (normName.length >= 6 &&
        (key.includes(normName) || normName.includes(key)))
    ) {
      cbtAttempted += val.attempted;
      cbtCorrect += val.correct;
    }
  }

  const attempted = (entry?.attempted ?? 0) + cbtAttempted;
  const correct = (entry?.correct ?? 0) + cbtCorrect;
  const studied = Boolean(entry?.studied || attempted > 0);
  const accuracy =
    attempted > 0 ? Math.round((correct / attempted) * 100) : null;

  let status: TopicMasteryStatus = "unstarted";
  if (accuracy !== null) {
    if (accuracy >= 80) status = "mastered";
    else if (accuracy >= 50) status = "proficient";
    else status = "needs_revision";
  } else if (studied) {
    status = "studied";
  }

  return {
    status,
    studied,
    attempted,
    correct,
    accuracy,
    quizzesCompleted: entry?.quizzesCompleted ?? 0,
  };
}
