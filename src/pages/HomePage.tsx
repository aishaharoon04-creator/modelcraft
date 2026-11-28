import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Box,
  Check,
  Database,
  GitBranch,
  MessageSquare,
  RotateCcw,
  Users,
} from 'lucide-react';
import { HeroBlobArt } from '@/src/components/HeroBlobArt';
import { DIAGRAMS, DIAGRAM_ORDER } from '@/src/data/diagrams';
import { DiagramId } from '@/src/types/modelcraft';
import { AppView } from '@/src/components/Navbar';
import { useProgress } from '@/src/context/ProgressContext';
import { Button } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';

interface HomePageProps {
  onNavigate: (view: AppView) => void;
}

const DIAGRAM_ICONS: Record<DiagramId, React.ReactNode> = {
  'use-case': <Users className="w-7 h-7 stroke-[1.75]" />,
  class: <Box className="w-7 h-7 stroke-[1.75]" />,
  activity: <GitBranch className="w-7 h-7 stroke-[1.75]" />,
  sequence: <MessageSquare className="w-7 h-7 stroke-[1.75]" />,
  er: <Database className="w-7 h-7 stroke-[1.75]" />,
};

interface HelperAnswers {
  focus: 'users' | 'structure' | 'behavior' | null;
  detail: 'code' | 'database' | 'workflow' | 'timeline' | null;
  timing: 'early' | 'design' | null;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();
  const { progress, completionPercent, resetProgress } = useProgress();

  // 3-question interactive diagram recommender
  const [helper, setHelper] = useState<HelperAnswers>({
    focus: null,
    detail: null,
    timing: null,
  });

  const recommendedDiagram = ((): { id: DiagramId; reason: string } | null => {
    if (!helper.focus || !helper.detail || !helper.timing) return null;
    if (helper.focus === 'users') {
      return {
        id: 'use-case',
        reason:
          'You want to understand who uses the software and what goals they can perform—that is the exact job of a Use Case Diagram.',
      };
    }
    if (helper.focus === 'structure') {
      if (helper.detail === 'database') {
        return {
          id: 'er',
          reason:
            'You are organizing stored records, primary keys, and table relationships—start with an Entity-Relationship (ER) Diagram.',
        };
      }
      return {
        id: 'class',
        reason:
          'You are modeling code objects, attributes, methods, and inheritance—a Class Diagram is your blueprint.',
      };
    }
    // behavior
    if (helper.detail === 'timeline') {
      return {
        id: 'sequence',
        reason:
          'You need to see who talks to whom in strict top-to-bottom message order—choose a Sequence Diagram.',
      };
    }
    return {
      id: 'activity',
      reason:
        'You want to trace step-by-step workflow branches, decisions, and parallel tasks—an Activity Diagram fits best.',
    };
  })();

  const scrollToDiagrams = () => {
    document.getElementById('five-diagrams')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <HeroBlobArt
        onStartLearning={scrollToDiagrams}
        onOpenPlayground={() => onNavigate({ type: 'playground' })}
      />

      {/* Section 1: 5 Diagrams, 5 Questions */}
      <section
        id="five-diagrams"
        className="mx-auto max-w-[1360px] px-4 sm:px-6 py-14"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-wider mb-2">
              Core Curriculum
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              5 Diagrams, 5 Questions
            </h2>
          </div>
          <p className="text-[17px] max-w-md">
            Each diagram exists to answer one simple question. Pick any card to learn it in under 2 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DIAGRAM_ORDER.map((id, idx) => {
            const spec = DIAGRAMS[id];
            const isDone = progress.completedDiagrams.includes(id);

            return (
              <motion.button
                key={id}
                type="button"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => onNavigate({ type: 'diagram', id })}
                className="group text-left rounded-[22px] border-[1.5px] border-black bg-white p-7 flex flex-col justify-between gap-6 hover:bg-black hover:text-white transition-colors duration-150 cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] border-[1.5px] border-current">
                      {DIAGRAM_ICONS[id]}
                    </span>
                    <span className="font-mono text-[13px] font-semibold">
                      {isDone ? (
                        <span className="inline-flex items-center gap-1">
                          <Check className="w-4 h-4" /> Completed
                        </span>
                      ) : (
                        `0${idx + 1}`
                      )}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold tracking-tight group-hover:text-white">
                      {spec.name}
                    </h3>
                    <p className="mt-2 text-[17px] font-medium leading-snug">
                      "{spec.questionAnswered}"
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-current/25 pt-4 text-[14px] font-semibold">
                  <span>{spec.workedSystemTitle} example</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.button>
            );
          })}

          {/* 6th Grid Card: Jump into Mixed Final Quiz */}
          <motion.button
            type="button"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.25 }}
            onClick={() => onNavigate({ type: 'quiz' })}
            className="group text-left rounded-[22px] border-[1.5px] border-black pattern-dots p-3 cursor-pointer"
          >
            <div className="h-full rounded-[16px] border-[1.5px] border-black bg-white p-6 flex flex-col justify-between gap-6 group-hover:bg-black group-hover:text-white transition-colors">
              <div className="space-y-3">
                <span className="font-mono text-[12px] font-bold uppercase tracking-wider">
                  Ready to test yourself?
                </span>
                <h3 className="text-2xl font-bold tracking-tight group-hover:text-white">
                  Mixed Final Quiz
                </h3>
                <p className="text-[16px] leading-relaxed">
                  20 questions mixing multiple choice, spot-the-mistake diagrams, and symbol matching.
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-current/25 pt-4 text-[14px] font-semibold">
                <span>Start 20-question quiz</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </motion.button>
        </div>
      </section>

      {/* Section 2: "Which diagram should I use?" 3-question helper */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 py-12">
        <div className="rounded-[24px] border-[1.5px] border-black bg-white p-6 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black pb-6 mb-8">
            <div>
              <p className="font-mono text-[12px] font-semibold uppercase tracking-wider mb-1">
                Interactive Decision Helper
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Which diagram should I use?
              </h2>
              <p className="mt-1 text-[16px]">
                Answer 3 quick questions and we will point you to the right model.
              </p>
            </div>
            {(helper.focus || helper.detail || helper.timing) && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setHelper({ focus: null, detail: null, timing: null })}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset helper
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Q1 */}
            <div className="space-y-3">
              <div className="font-mono text-[12px] font-bold uppercase">
                1. What are you trying to explain?
              </div>
              <div className="space-y-2">
                {[
                  { val: 'users' as const, label: 'Who uses the system & features' },
                  { val: 'structure' as const, label: 'Data, code classes, or tables' },
                  { val: 'behavior' as const, label: 'Step-by-step flow or messages' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setHelper((h) => ({ ...h, focus: opt.val }))}
                    className={cn(
                      'w-full rounded-[14px] border-[1.5px] border-black px-4 py-3 text-left text-[15px] font-medium transition-colors cursor-pointer',
                      helper.focus === opt.val
                        ? 'bg-black text-white font-semibold'
                        : 'bg-white text-black hover:bg-black hover:text-white'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Q2 */}
            <div className="space-y-3">
              <div className="font-mono text-[12px] font-bold uppercase">
                2. What matters most right now?
              </div>
              <div className="space-y-2">
                {[
                  { val: 'code' as const, label: 'Classes, methods & inheritance' },
                  { val: 'database' as const, label: 'Database tables & primary keys' },
                  { val: 'workflow' as const, label: 'Decisions, branches & parallel work' },
                  { val: 'timeline' as const, label: 'Exact message order over time' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setHelper((h) => ({ ...h, detail: opt.val }))}
                    className={cn(
                      'w-full rounded-[14px] border-[1.5px] border-black px-4 py-3 text-left text-[15px] font-medium transition-colors cursor-pointer',
                      helper.detail === opt.val
                        ? 'bg-black text-white font-semibold'
                        : 'bg-white text-black hover:bg-black hover:text-white'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Q3 */}
            <div className="space-y-3">
              <div className="font-mono text-[12px] font-bold uppercase">
                3. Where are you in the project?
              </div>
              <div className="space-y-2">
                {[
                  { val: 'early' as const, label: 'Early requirements / planning' },
                  { val: 'design' as const, label: 'Software / database design' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setHelper((h) => ({ ...h, timing: opt.val }))}
                    className={cn(
                      'w-full rounded-[14px] border-[1.5px] border-black px-4 py-3 text-left text-[15px] font-medium transition-colors cursor-pointer',
                      helper.timing === opt.val
                        ? 'bg-black text-white font-semibold'
                        : 'bg-white text-black hover:bg-black hover:text-white'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Result card */}
              <div className="pt-2">
                {recommendedDiagram ? (
                  <div className="rounded-[16px] border-[1.5px] border-black bg-black text-white p-5 space-y-3">
                    <div className="font-mono text-[11px] uppercase tracking-wider">
                      Recommended Diagram
                    </div>
                    <div className="text-xl font-bold">
                      {DIAGRAMS[recommendedDiagram.id].name}
                    </div>
                    <p className="text-[14px] leading-relaxed">
                      {recommendedDiagram.reason}
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        onNavigate({ type: 'diagram', id: recommendedDiagram.id })
                      }
                    >
                      Open {DIAGRAMS[recommendedDiagram.id].shortName} Guide
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="rounded-[16px] border-[1.5px] border-dashed border-black p-5 text-[14px]">
                    Select all 3 answers to see your recommended diagram.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Progress Dashboard */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 py-12">
        <div className="rounded-[24px] border-[1.5px] border-black bg-white p-6 sm:p-10 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black pb-6">
            <div>
              <p className="font-mono text-[12px] font-semibold uppercase tracking-wider mb-1">
                Your Progress
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Progress Dashboard
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="font-mono text-[15px] tabular-nums">
                Completed: <strong>{progress.completedDiagrams.length}/5</strong> ({completionPercent}%)
              </div>
              <div className="font-mono text-[15px] tabular-nums">
                Best Streak: <strong>{progress.bestStreak}</strong>
              </div>
              <Button size="sm" variant="outline" onClick={resetProgress}>
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Completion per Diagram */}
            <div className="space-y-4">
              <h3 className="text-[18px] font-bold">Completion by Diagram</h3>
              <div className="space-y-3">
                {DIAGRAM_ORDER.map((id) => {
                  const done = progress.completedDiagrams.includes(id);
                  return (
                    <div key={id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-[14px] font-medium">
                        <span>{DIAGRAMS[id].name}</span>
                        <span className="font-mono text-[13px] font-bold tabular-nums">
                          {done ? '100%' : '0%'}
                        </span>
                      </div>
                      <div className="h-4 w-full rounded-full border-[1.5px] border-black pattern-dots overflow-hidden">
                        <div
                          className="h-full bg-black transition-all duration-300"
                          style={{ width: done ? '100%' : '0%' }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quiz Scores Bar Chart (Strict B&W) */}
            <div className="space-y-4">
              <h3 className="text-[18px] font-bold">Quiz Scores</h3>
              <div className="space-y-3">
                {[
                  ...DIAGRAM_ORDER.map((id) => ({
                    key: id,
                    label: `${DIAGRAMS[id].shortName} Mini Quiz`,
                  })),
                  { key: 'mixed-final', label: 'Mixed Final Quiz (20 Qs)' },
                ].map((item) => {
                  const rec = progress.quizScores[item.key];
                  const pct = rec ? Math.round((rec.score / rec.total) * 100) : 0;
                  return (
                    <div key={item.key} className="space-y-1.5">
                      <div className="flex items-center justify-between text-[14px] font-medium">
                        <span>{item.label}</span>
                        <span className="font-mono text-[13px] font-bold tabular-nums">
                          {rec ? `${rec.score}/${rec.total} (${pct}%)` : 'Not taken'}
                        </span>
                      </div>
                      <div className="h-4 w-full rounded-full border-[1.5px] border-black bg-white overflow-hidden">
                        <div
                          className="h-full bg-black transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
