import { useCallback, useEffect, useMemo, useState } from "react";
import { useAppSelector } from "../store";
import {
  ATLAS_PROGRESS_UPDATED_EVENT,
  AtlasSubject,
  ComputedTopicMastery,
  TopicProgressEntry,
  buildCbtTopicMasteryMap,
  computeTopicMastery,
  getAtlasProgress,
  markAtlasTopicStudied,
  toggleAtlasTopicStudied,
} from "../utils/atlasProgress";

export function useAtlasProgress(subject: AtlasSubject) {
  const [progressMap, setProgressMap] = useState<
    Record<string, TopicProgressEntry>
  >(() => getAtlasProgress(subject));

  const history = useAppSelector((state) => state.results.history);

  useEffect(() => {
    const sync = () => {
      setProgressMap(getAtlasProgress(subject));
    };

    sync();

    const handleStorage = (e: StorageEvent) => {
      if (!e.key || e.key === "nepal_mcq_atlas_progress_v1") {
        sync();
      }
    };

    window.addEventListener(ATLAS_PROGRESS_UPDATED_EVENT, sync);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener(ATLAS_PROGRESS_UPDATED_EVENT, sync);
      window.removeEventListener("storage", handleStorage);
    };
  }, [subject]);

  const cbtMap = useMemo(
    () =>
      buildCbtTopicMasteryMap(
        history,
        subject === "physics"
          ? "Physics"
          : subject === "chemistry"
            ? "Chemistry"
            : "Computer Science",
      ),
    [history, subject],
  );

  const getMastery = useCallback(
    (topic: { id: string; name: string }): ComputedTopicMastery =>
      computeTopicMastery(topic, progressMap[topic.id], cbtMap),
    [progressMap, cbtMap],
  );

  const markStudied = useCallback(
    (topicId: string, studied = true) => {
      markAtlasTopicStudied(subject, topicId, studied);
    },
    [subject],
  );

  const toggleStudied = useCallback(
    (topicId: string) => toggleAtlasTopicStudied(subject, topicId),
    [subject],
  );

  return {
    progressMap,
    getMastery,
    markStudied,
    toggleStudied,
  };
}
