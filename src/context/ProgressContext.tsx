import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DiagramId } from '@/src/types/modelcraft';
import { DIAGRAM_ORDER } from '@/src/data/diagrams';

export interface QuizScoreRecord {
  score: number;
  total: number;
  updatedAt: string;
}

export interface ProgressState {
  completedDiagrams: DiagramId[];
  quizScores: Record<string, QuizScoreRecord>; // keyed by diagramId or 'mixed-final'
  bestStreak: number;
  usedCodeOrSqlExport: boolean;
}

const DEFAULT_PROGRESS: ProgressState = {
  completedDiagrams: [],
  quizScores: {},
  bestStreak: 0,
  usedCodeOrSqlExport: false,
};

const STORAGE_KEY = 'modelcraft_progress_v1';

interface ProgressContextValue {
  progress: ProgressState;
  toggleDiagramComplete: (id: DiagramId) => void;
  markDiagramComplete: (id: DiagramId) => void;
  recordQuizScore: (quizId: string, score: number, total: number, streakAchieved: number) => void;
  markExportUsed: () => void;
  resetProgress: () => void;
  completionPercent: number;
  unlockedBadges: string[];
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      return {
        completedDiagrams: Array.isArray(parsed.completedDiagrams) ? parsed.completedDiagrams : [],
        quizScores: parsed.quizScores ?? {},
        bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
        usedCodeOrSqlExport: Boolean(parsed.usedCodeOrSqlExport),
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues
    }
  }, [progress]);

  const toggleDiagramComplete = (id: DiagramId) => {
    setProgress((prev) => {
      const exists = prev.completedDiagrams.includes(id);
      return {
        ...prev,
        completedDiagrams: exists
          ? prev.completedDiagrams.filter((d) => d !== id)
          : [...prev.completedDiagrams, id],
      };
    });
  };

  const markDiagramComplete = (id: DiagramId) => {
    setProgress((prev) => {
      if (prev.completedDiagrams.includes(id)) return prev;
      return {
        ...prev,
        completedDiagrams: [...prev.completedDiagrams, id],
      };
    });
  };

  const recordQuizScore = (quizId: string, score: number, total: number, streakAchieved: number) => {
    setProgress((prev) => {
      const existing = prev.quizScores[quizId];
      const shouldReplace = !existing || score / total >= existing.score / existing.total;
      return {
        ...prev,
        bestStreak: Math.max(prev.bestStreak, streakAchieved),
        quizScores: {
          ...prev.quizScores,
          [quizId]: shouldReplace
            ? { score, total, updatedAt: new Date().toISOString() }
            : existing,
        },
      };
    });
  };

  const markExportUsed = () => {
    setProgress((prev) => ({ ...prev, usedCodeOrSqlExport: true }));
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  const completionPercent = useMemo(() => {
    const diagramShare = (progress.completedDiagrams.length / DIAGRAM_ORDER.length) * 100;
    return Math.round(diagramShare);
  }, [progress.completedDiagrams]);

  const unlockedBadges = useMemo(() => {
    const badges: string[] = [];
    if (progress.completedDiagrams.length >= 1) badges.push('first-diagram');
    if (progress.completedDiagrams.length >= 3) badges.push('three-diagrams');
    if (progress.completedDiagrams.length >= 5) badges.push('all-diagrams');
    if (progress.bestStreak >= 5) badges.push('streak-5');
    const mixed = progress.quizScores['mixed-final'];
    if (mixed && mixed.total > 0 && mixed.score / mixed.total >= 0.8) {
      badges.push('final-quiz-80');
    }
    return badges;
  }, [progress]);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        toggleDiagramComplete,
        markDiagramComplete,
        recordQuizScore,
        markExportUsed,
        resetProgress,
        completionPercent,
        unlockedBadges,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
