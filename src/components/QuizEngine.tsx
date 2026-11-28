import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Flame,
  RotateCcw,
  X,
} from 'lucide-react';
import { QuizQuestion } from '@/src/types/modelcraft';
import { Button } from '@/src/components/ui/button';
import { SymbolPreviewSvg } from '@/src/components/SymbolPreviewSvg';
import { useProgress } from '@/src/context/ProgressContext';
import { cn } from '@/src/lib/utils';

interface QuizEngineProps {
  quizId: string;
  title: string;
  questions: QuizQuestion[];
  showTimerToggle?: boolean;
}

interface AnswerRecord {
  question: QuizQuestion;
  selected: string;
  isCorrect: boolean;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  quizId,
  title,
  questions,
  showTimerToggle = false,
}) => {
  const { recordQuizScore } = useProgress();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [finished, setFinished] = useState(false);
  const [reviewWrongOnly, setReviewWrongOnly] = useState(false);

  // Optional Timer
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Reset when quizId changes
  useEffect(() => {
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setRecords([]);
    setStreak(0);
    setMaxStreak(0);
    setFinished(false);
    setReviewWrongOnly(false);
    setElapsedSeconds(0);
  }, [quizId]);

  useEffect(() => {
    if (!timerEnabled || finished) return;
    const t = window.setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [timerEnabled, finished]);

  const current = questions[index];

  const handleSelectAndSubmit = (answer: string) => {
    if (submitted || !current) return;
    setSelected(answer);
    setSubmitted(true);
    const isCorrect = answer === current.correctAnswer;
    const nextStreak = isCorrect ? streak + 1 : 0;
    const nextMaxStreak = Math.max(maxStreak, nextStreak);
    setStreak(nextStreak);
    setMaxStreak(nextMaxStreak);
    setRecords((prev) => [...prev, { question: current, selected: answer, isCorrect }]);
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      const correctCount = records.filter((r) => r.isCorrect).length;
      recordQuizScore(quizId, correctCount, questions.length, maxStreak);
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setSubmitted(false);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setRecords([]);
    setStreak(0);
    setMaxStreak(0);
    setFinished(false);
    setReviewWrongOnly(false);
    setElapsedSeconds(0);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  if (finished) {
    const score = records.filter((r) => r.isCorrect).length;
    const wrongRecords = records.filter((r) => !r.isCorrect);
    const pct = Math.round((score / questions.length) * 100);

    return (
      <div className="rounded-[22px] border-[1.5px] border-black bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black pb-5">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-wider">Quiz Complete</p>
            <h3 className="text-2xl sm:text-3xl font-bold mt-1">{title}</h3>
          </div>
          <div className="rounded-[16px] bg-black text-white px-5 py-3 text-center">
            <div className="font-mono text-2xl font-bold tabular-nums">
              {score} / {questions.length}
            </div>
            <div className="text-[12px] font-mono">{pct}% Score</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 text-[15px] font-mono">
          <span>Best streak: <strong>{maxStreak}</strong></span>
          {timerEnabled && (
            <span>Time: <strong>{formatTime(elapsedSeconds)}</strong></span>
          )}
          <span>Mistakes: <strong>{wrongRecords.length}</strong></span>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button onClick={handleRestart}>
            <RotateCcw className="w-4 h-4" />
            Retake Quiz
          </Button>
          {wrongRecords.length > 0 && (
            <Button
              variant={reviewWrongOnly ? 'default' : 'outline'}
              onClick={() => setReviewWrongOnly((v) => !v)}
            >
              {reviewWrongOnly
                ? 'Hide Wrong Answers'
                : `Review Wrong Answers (${wrongRecords.length})`}
            </Button>
          )}
        </div>

        {reviewWrongOnly && wrongRecords.length > 0 && (
          <div className="space-y-4 pt-2 border-t border-black">
            <h4 className="font-bold text-[18px]">Review Wrong Answers</h4>
            {wrongRecords.map((rec, i) => (
              <div
                key={rec.question.id}
                className="rounded-[16px] border-[1.5px] border-black pattern-hatch p-3"
              >
                <div className="rounded-[12px] border border-black bg-white p-4 space-y-2">
                  <p className="font-bold text-[15px]">
                    {i + 1}. {rec.question.prompt}
                  </p>
                  <div className="flex flex-wrap gap-4 text-[13px] font-mono">
                    <span className="inline-flex items-center gap-1">
                      <X className="w-3.5 h-3.5" /> Your answer: {rec.selected}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold">
                      <Check className="w-3.5 h-3.5" /> Correct: {rec.question.correctAnswer}
                    </span>
                  </div>
                  <p className="text-[14px] leading-relaxed">{rec.question.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (!current) return null;

  const isCorrect = submitted && selected === current.correctAnswer;

  return (
    <div className="rounded-[22px] border-[1.5px] border-black bg-white p-6 sm:p-8 space-y-6">
      {/* Header Meta */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black pb-4">
        <div>
          <span className="font-mono text-[12px] uppercase tracking-wider">
            {title} · Question {index + 1} of {questions.length}
          </span>
        </div>

        <div className="flex items-center gap-4 font-mono text-[13px]">
          <span className="inline-flex items-center gap-1.5 font-bold tabular-nums">
            <Flame className="w-4 h-4" />
            Streak: {streak}
          </span>
          {showTimerToggle && (
            <button
              type="button"
              onClick={() => setTimerEnabled((t) => !t)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-black px-2.5 py-1 text-[12px] font-semibold cursor-pointer',
                timerEnabled ? 'bg-black text-white' : 'bg-white text-black'
              )}
            >
              <Clock className="w-3.5 h-3.5" />
              {timerEnabled ? formatTime(elapsedSeconds) : 'Timer: Off'}
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2.5 w-full rounded-full border border-black overflow-hidden bg-white">
        <div
          className="h-full bg-black transition-all duration-300"
          style={{ width: `${((index + (submitted ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      {/* Prompt */}
      <div className="space-y-4">
        <div className="font-mono text-[12px] font-semibold uppercase tracking-wider">
          {current.type === 'mcq' && 'Multiple Choice'}
          {current.type === 'tf' && 'True / False'}
          {current.type === 'match-symbol' && 'Match Symbol to Name'}
          {current.type === 'spot-mistake' && 'Spot the Mistake in This Diagram'}
        </div>
        <h4 className="text-[20px] font-bold leading-snug">{current.prompt}</h4>
      </div>

      {/* Match Symbol Visual */}
      {current.type === 'match-symbol' && current.symbolPreview && (
        <div className="max-w-xs rounded-[16px] border-[1.5px] border-black bg-white p-4">
          <SymbolPreviewSvg
            diagramId={current.symbolPreview.diagramId}
            previewType={current.symbolPreview.previewType}
            className="w-full h-24"
          />
        </div>
      )}

      {/* Spot the Mistake Interactive SVG */}
      {current.type === 'spot-mistake' && current.spotItems && (
        <div className="rounded-[16px] border-[1.5px] border-black bg-white p-4 overflow-x-auto">
          <p className="text-[13px] font-mono mb-3">
            Click directly on the element in the diagram that breaks modeling rules:
          </p>
          <svg viewBox="0 0 540 235" className="w-full min-w-[440px] max-w-2xl h-auto">
            {current.spotConnectors?.map((c, idx) => (
              <g key={idx}>
                <line
                  x1={c.x1}
                  y1={c.y1}
                  x2={c.x2}
                  y2={c.y2}
                  stroke="#000"
                  strokeWidth="1.8"
                  strokeDasharray={c.dashed ? '5 4' : undefined}
                />
                {c.label && (
                  <text
                    x={(c.x1 + c.x2) / 2}
                    y={(c.y1 + c.y2) / 2 - 8}
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="JetBrains Mono"
                    fontWeight="700"
                  >
                    {c.label}
                  </text>
                )}
              </g>
            ))}

            {current.spotItems.map((item) => {
              const isChosen = selected === item.id;
              const fill =
                submitted && item.isMistake
                  ? '#000000'
                  : isChosen
                    ? '#000000'
                    : '#FFFFFF';
              const textFill =
                (submitted && item.isMistake) || isChosen ? '#FFFFFF' : '#000000';

              return (
                <g
                  key={item.id}
                  onClick={() => handleSelectAndSubmit(item.id)}
                  className={submitted ? 'cursor-default' : 'cursor-pointer'}
                >
                  {item.shape === 'rect' && (
                    <rect
                      x={item.x}
                      y={item.y}
                      width={item.width}
                      height={item.height}
                      rx="8"
                      fill={fill}
                      stroke="#000"
                      strokeWidth="2"
                    />
                  )}
                  {item.shape === 'oval' && (
                    <ellipse
                      cx={item.x + item.width / 2}
                      cy={item.y + item.height / 2}
                      rx={item.width / 2}
                      ry={item.height / 2}
                      fill={fill}
                      stroke="#000"
                      strokeWidth="2"
                    />
                  )}
                  {item.shape === 'diamond' && (
                    <polygon
                      points={`${item.x + item.width / 2},${item.y} ${item.x + item.width},${item.y + item.height / 2} ${item.x + item.width / 2},${item.y + item.height} ${item.x},${item.y + item.height / 2}`}
                      fill={fill}
                      stroke="#000"
                      strokeWidth="2"
                    />
                  )}
                  {item.shape === 'actor' && (
                    <g>
                      <rect
                        x={item.x}
                        y={item.y}
                        width={item.width}
                        height={item.height}
                        rx="8"
                        fill={fill}
                        stroke="#000"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                      <circle cx={item.x + item.width / 2} cy={item.y + 18} r="7" stroke={textFill} strokeWidth="1.8" fill="none" />
                      <line x1={item.x + item.width / 2} y1={item.y + 25} x2={item.x + item.width / 2} y2={item.y + 44} stroke={textFill} strokeWidth="1.8" />
                      <line x1={item.x + item.width / 2 - 12} y1={item.y + 33} x2={item.x + item.width / 2 + 12} y2={item.y + 33} stroke={textFill} strokeWidth="1.8" />
                    </g>
                  )}
                  <text
                    x={item.x + item.width / 2}
                    y={
                      item.shape === 'actor'
                        ? item.y + item.height - 14
                        : item.subLabel
                          ? item.y + 26
                          : item.y + item.height / 2 + 4
                    }
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill={textFill}
                  >
                    {item.label}
                  </text>
                  {item.subLabel && (
                    <text
                      x={item.x + item.width / 2}
                      y={item.y + 54}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono"
                      fill={textFill}
                    >
                      {item.subLabel.split('\n')[0]}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* Standard Options for MCQ, TF, Match-Symbol */}
      {current.options && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {current.options.map((opt) => {
            const isOptionSelected = selected === opt;
            const isOptionCorrect = opt === current.correctAnswer;
            return (
              <button
                key={opt}
                type="button"
                disabled={submitted}
                onClick={() => handleSelectAndSubmit(opt)}
                className={cn(
                  'rounded-[14px] border-[1.5px] border-black px-4 py-3.5 text-left text-[15px] font-medium transition-colors flex items-center justify-between gap-3',
                  !submitted && 'bg-white text-black hover:bg-black hover:text-white cursor-pointer',
                  submitted && isOptionCorrect && 'bg-black text-white font-bold',
                  submitted && isOptionSelected && !isOptionCorrect && 'pattern-hatch text-black font-bold',
                  submitted && !isOptionSelected && !isOptionCorrect && 'bg-white text-black opacity-55'
                )}
              >
                <span>{opt}</span>
                {submitted && isOptionCorrect && <Check className="w-4 h-4 shrink-0" />}
                {submitted && isOptionSelected && !isOptionCorrect && (
                  <X className="w-4 h-4 shrink-0 bg-white rounded-full p-0.5" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Instant Feedback Banner (Zero Red/Green — Solid vs Hatch + Icons + Bold Text) */}
      {submitted && (
        <div
          className={cn(
            'rounded-[16px] border-[1.5px] border-black p-4',
            isCorrect ? 'bg-black text-white' : 'pattern-hatch p-2.5'
          )}
        >
          <div className={cn(!isCorrect && 'rounded-[12px] border border-black bg-white p-4 text-black')}>
            <div className="flex items-center gap-2 font-bold text-[16px] mb-1">
              {isCorrect ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Correct</span>
                </>
              ) : (
                <>
                  <X className="w-5 h-5" />
                  <span>Incorrect</span>
                </>
              )}
            </div>
            <p className="text-[15px] leading-relaxed">{current.explanation}</p>
            <div className="mt-4">
              <Button
                size="sm"
                variant={isCorrect ? 'outline' : 'default'}
                onClick={handleNext}
              >
                {index + 1 >= questions.length ? 'See Results' : 'Next Question'}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
