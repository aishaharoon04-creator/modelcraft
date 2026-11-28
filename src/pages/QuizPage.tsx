import React, { useState } from 'react';
import { Award, Check, Code2, Compass, Layers, Zap } from 'lucide-react';
import { DIAGRAMS, DIAGRAM_ORDER } from '@/src/data/diagrams';
import { BADGES, MIXED_FINAL_QUIZ } from '@/src/data/quizzes';
import { DiagramId } from '@/src/types/modelcraft';
import { QuizEngine } from '@/src/components/QuizEngine';
import { useProgress } from '@/src/context/ProgressContext';
import { cn } from '@/src/lib/utils';

type SelectedQuiz = 'mixed-final' | DiagramId;

export const QuizPage: React.FC = () => {
  const [selectedQuiz, setSelectedQuiz] = useState<SelectedQuiz>('mixed-final');
  const { progress, unlockedBadges } = useProgress();

  const renderBadgeIcon = (key: 'compass' | 'layers' | 'zap' | 'code' | 'award') => {
    switch (key) {
      case 'compass':
        return <Compass className="w-6 h-6" />;
      case 'layers':
        return <Layers className="w-6 h-6" />;
      case 'zap':
        return <Zap className="w-6 h-6" />;
      case 'code':
        return <Code2 className="w-6 h-6" />;
      case 'award':
        return <Award className="w-6 h-6" />;
    }
  };

  const activeQuestions =
    selectedQuiz === 'mixed-final'
      ? MIXED_FINAL_QUIZ
      : DIAGRAMS[selectedQuiz].miniQuiz;

  const activeTitle =
    selectedQuiz === 'mixed-final'
      ? 'Mixed Final Quiz (All 5 Diagrams)'
      : `${DIAGRAMS[selectedQuiz].name} Quiz`;

  return (
    <div className="mx-auto max-w-[1160px] px-4 sm:px-6 pt-8 pb-24 space-y-12">
      {/* Header */}
      <div className="border-b border-black pb-6">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-wider mb-1">
          Practice & Assessment
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          System Modeling Quizzes
        </h1>
        <p className="mt-2 text-[17px]">
          Test yourself per diagram or take the 20-question Mixed Final Quiz with instant explanations.
        </p>
      </div>

      {/* Quiz Selector */}
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setSelectedQuiz('mixed-final')}
          className={cn(
            'rounded-[14px] border-[1.5px] border-black px-4 py-2.5 text-[14px] font-semibold cursor-pointer transition-colors whitespace-nowrap',
            selectedQuiz === 'mixed-final'
              ? 'bg-black text-white'
              : 'bg-white text-black hover:bg-black hover:text-white'
          )}
        >
          Mixed Final Quiz (20 Qs)
          {progress.quizScores['mixed-final'] && (
            <span className="ml-2 font-mono text-[12px]">
              · {progress.quizScores['mixed-final'].score}/{progress.quizScores['mixed-final'].total}
            </span>
          )}
        </button>

        {DIAGRAM_ORDER.map((id) => {
          const rec = progress.quizScores[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedQuiz(id)}
              className={cn(
                'rounded-[14px] border-[1.5px] border-black px-4 py-2.5 text-[14px] font-semibold cursor-pointer transition-colors whitespace-nowrap',
                selectedQuiz === id
                  ? 'bg-black text-white'
                  : 'bg-white text-black hover:bg-black hover:text-white'
              )}
            >
              {DIAGRAMS[id].shortName} (5 Qs)
              {rec && (
                <span className="ml-2 font-mono text-[12px]">
                  · {rec.score}/{rec.total}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Quiz */}
      <QuizEngine
        quizId={selectedQuiz}
        title={activeTitle}
        questions={activeQuestions}
        showTimerToggle
      />

      {/* Milestone Badges */}
      <section className="space-y-4 pt-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-bold tracking-tight">Milestone Badges</h2>
          <span className="font-mono text-[13px] tabular-nums">
            Unlocked: <strong>{unlockedBadges.length} / {BADGES.length}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {BADGES.map((badge) => {
            const unlocked = unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={cn(
                  'rounded-[20px] border-[1.5px] border-black p-5 flex flex-col justify-between gap-4',
                  unlocked ? 'bg-black text-white' : 'pattern-hatch-subtle bg-white text-black'
                )}
              >
                <div className={cn(!unlocked && 'rounded-[12px] border border-black bg-white p-3.5 h-full flex flex-col justify-between gap-3')}>
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'inline-flex h-11 w-11 items-center justify-center rounded-[12px] border-[1.5px]',
                        unlocked
                          ? 'border-white bg-white text-black'
                          : 'border-black bg-white text-black'
                      )}
                    >
                      {renderBadgeIcon(badge.iconKey)}
                    </span>
                    {unlocked && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold">
                        <Check className="w-3.5 h-3.5" /> Unlocked
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className={cn('font-bold text-[16px]', unlocked ? 'text-white' : 'text-black')}>
                      {badge.title}
                    </h3>
                    <p className="text-[13px] mt-1 leading-snug">{badge.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
