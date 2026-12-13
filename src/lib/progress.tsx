import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

interface ProgressState {
  masteredTopics: string[];
  solvedQuestions: string[];
  plannedDays: string[];
  quizBest: number;
}

interface ProgressValue extends ProgressState {
  toggleTopic: (id: string) => void;
  toggleQuestion: (id: string) => void;
  toggleDay: (id: string) => void;
  setQuizBest: (score: number) => void;
  reset: () => void;
  topicProgress: number;
}

const STORAGE_KEY = "dm-studio-progress-v1";

const initial: ProgressState = {
  masteredTopics: [],
  solvedQuestions: [],
  plannedDays: [],
  quizBest: 0,
};

const ProgressContext = createContext<ProgressValue | null>(null);

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      masteredTopics: Array.isArray(parsed.masteredTopics) ? parsed.masteredTopics : [],
      solvedQuestions: Array.isArray(parsed.solvedQuestions) ? parsed.solvedQuestions : [],
      plannedDays: Array.isArray(parsed.plannedDays) ? parsed.plannedDays : [],
      quizBest: typeof parsed.quizBest === "number" ? parsed.quizBest : 0,
    };
  } catch {
    return initial;
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage can be unavailable in private contexts */
    }
  }, [state]);

  const toggle = useCallback((key: "masteredTopics" | "solvedQuestions" | "plannedDays", id: string) => {
    setState((prev) => {
      const exists = prev[key].includes(id);
      return { ...prev, [key]: exists ? prev[key].filter((x) => x !== id) : [...prev[key], id] };
    });
  }, []);

  const value = useMemo<ProgressValue>(
    () => ({
      ...state,
      toggleTopic: (id) => toggle("masteredTopics", id),
      toggleQuestion: (id) => toggle("solvedQuestions", id),
      toggleDay: (id) => toggle("plannedDays", id),
      setQuizBest: (score) => setState((prev) => ({ ...prev, quizBest: Math.max(prev.quizBest, score) })),
      reset: () => setState(initial),
      topicProgress: Math.round((state.masteredTopics.length / 9) * 100),
    }),
    [state, toggle]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
