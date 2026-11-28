import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
} from 'lucide-react';
import { DIAGRAMS, DIAGRAM_ORDER } from '@/src/data/diagrams';
import { DiagramId } from '@/src/types/modelcraft';
import { AppView } from '@/src/components/Navbar';
import { Button } from '@/src/components/ui/button';
import { SymbolPreviewSvg } from '@/src/components/SymbolPreviewSvg';
import { WorkedExampleDiagram } from '@/src/components/WorkedExampleDiagram';
import { MistakeCard } from '@/src/components/MistakeCard';
import { DiagramEditor } from '@/src/components/DiagramEditor';
import { QuizEngine } from '@/src/components/QuizEngine';
import { useProgress } from '@/src/context/ProgressContext';
import { downloadDiagramCheatsheetPdf } from '@/src/utils/exportPdf';
import { cn } from '@/src/lib/utils';

interface DiagramPageProps {
  diagramId: DiagramId;
  onNavigate: (view: AppView) => void;
}

export const DiagramPage: React.FC<DiagramPageProps> = ({
  diagramId,
  onNavigate,
}) => {
  const spec = DIAGRAMS[diagramId];
  const { progress, toggleDiagramComplete } = useProgress();
  const isCompleted = progress.completedDiagrams.includes(diagramId);

  const [activeSymbolId, setActiveSymbolId] = useState<string | null>(null);

  useEffect(() => {
    setActiveSymbolId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [diagramId]);

  const highlightedIds =
    spec.symbols.find((s) => s.id === activeSymbolId)?.highlightIds ?? [];

  const currentIdx = DIAGRAM_ORDER.indexOf(diagramId);
  const nextDiagramId =
    DIAGRAM_ORDER[(currentIdx + 1) % DIAGRAM_ORDER.length];

  return (
    <article className="mx-auto max-w-[1160px] px-4 sm:px-6 pt-8 pb-24 space-y-16">
      {/* Top Breadcrumb & Title */}
      <header className="space-y-4 border-b border-black pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="inline-flex items-center gap-2 text-[14px] font-semibold hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            All 5 Diagrams
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {DIAGRAM_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate({ type: 'diagram', id })}
                className={cn(
                  'rounded-[10px] border-[1.5px] border-black px-3 py-1 text-[13px] font-medium cursor-pointer transition-colors',
                  id === diagramId
                    ? 'bg-black text-white font-semibold'
                    : 'bg-white text-black hover:bg-black hover:text-white'
                )}
              >
                {DIAGRAMS[id].shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2">
          <p className="font-mono text-[13px] uppercase tracking-wider">
            Diagram 0{currentIdx + 1} · {spec.cheatsheet.sdlcPhase}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-1">
            {spec.name}
          </h1>
          <p className="mt-3 text-[19px] font-medium">
            Question it answers: "{spec.questionAnswered}"
          </p>
        </div>
      </header>

      {/* 1. "In simple words" box */}
      <section className="space-y-4" aria-labelledby="sec-simple">
        <h2 id="sec-simple" className="text-2xl font-bold tracking-tight">
          1. In simple words
        </h2>
        <div className="rounded-[22px] border-[1.5px] border-black bg-white p-6 sm:p-8 space-y-4">
          <p className="text-[19px] sm:text-[21px] font-semibold leading-snug">
            {spec.simpleDefinition}
          </p>
          <div className="rounded-[16px] border-[1.5px] border-black pattern-dots p-3">
            <div className="rounded-[12px] border border-black bg-white p-4">
              <span className="font-mono text-[12px] font-bold uppercase tracking-wider block mb-1">
                Real-life analogy
              </span>
              <p className="text-[16px] leading-relaxed">{spec.realLifeAnalogy}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHORT NOTES box (5 bullets max) */}
      <section className="space-y-4" aria-labelledby="sec-notes">
        <h2 id="sec-notes" className="text-2xl font-bold tracking-tight">
          2. Short notes
        </h2>
        <div className="rounded-[22px] border-[1.5px] border-black bg-white p-6 sm:p-8">
          <ul className="space-y-3.5 text-[17px]">
            <li>
              <strong>Purpose:</strong> {spec.shortNotes.purpose}
            </li>
            <li>
              <strong>When to use:</strong> {spec.shortNotes.whenToUse}
            </li>
            <li>
              <strong>Main parts:</strong> {spec.shortNotes.mainParts}
            </li>
            <li>
              <strong>One golden rule:</strong> {spec.shortNotes.goldenRule}
            </li>
            <li>
              <strong>One common mistake:</strong> {spec.shortNotes.commonMistake}
            </li>
          </ul>
        </div>
      </section>

      {/* 3. "Learn the symbols" */}
      <section className="space-y-4" aria-labelledby="sec-symbols">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="sec-symbols" className="text-2xl font-bold tracking-tight">
            3. Learn the symbols
          </h2>
          <p className="text-[14px] font-mono">
            Hover or tap any symbol to highlight it in the worked example below
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {spec.symbols.map((sym) => {
            const active = activeSymbolId === sym.id;
            return (
              <button
                key={sym.id}
                type="button"
                onMouseEnter={() => setActiveSymbolId(sym.id)}
                onMouseLeave={() => setActiveSymbolId(null)}
                onClick={() =>
                  setActiveSymbolId((prev) => (prev === sym.id ? null : sym.id))
                }
                className={cn(
                  'text-left rounded-[20px] border-[1.5px] border-black p-5 transition-colors cursor-pointer space-y-3',
                  active ? 'bg-black text-white' : 'bg-white text-black hover:border-black'
                )}
              >
                <div className="rounded-[14px] border border-black bg-white p-2 text-black">
                  <SymbolPreviewSvg
                    diagramId={diagramId}
                    previewType={sym.previewType}
                    className="w-full h-24"
                  />
                </div>
                <div>
                  <h3 className={cn('text-[18px] font-bold', active ? 'text-white' : 'text-black')}>
                    {sym.name}
                  </h3>
                  <p className="mt-1 text-[15px] leading-snug">{sym.meaning}</p>
                  <p className="mt-2 font-mono text-[12.5px] opacity-85">
                    Example: {sym.example}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. "Worked example, step by step" */}
      <section className="space-y-4" aria-labelledby="sec-worked">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="sec-worked" className="text-2xl font-bold tracking-tight">
            4. Worked example, step by step
          </h2>
          <span className="font-mono text-[13px]">
            System: <strong>{spec.workedSystemTitle}</strong>
          </span>
        </div>

        <WorkedExampleDiagram spec={spec} highlightedIds={highlightedIds} />
      </section>

      {/* 5. "Common mistakes" (3 before/after cards) */}
      <section className="space-y-4" aria-labelledby="sec-mistakes">
        <h2 id="sec-mistakes" className="text-2xl font-bold tracking-tight">
          5. Common mistakes
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {spec.mistakes.map((m) => (
            <MistakeCard key={m.id} mistake={m} />
          ))}
        </div>
      </section>

      {/* 6. "Now you try" (Interactive React Flow Editor) */}
      <section className="space-y-4" aria-labelledby="sec-editor">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="sec-editor" className="text-2xl font-bold tracking-tight">
            6. Now you try
          </h2>
          <p className="text-[14px] font-mono">
            Blank canvas by default · Build from scratch or toggle the reference overlay
          </p>
        </div>

        <DiagramEditor diagramId={diagramId} defaultBlank />
      </section>

      {/* 7. "Mini quiz" (5 questions) */}
      <section className="space-y-4" aria-labelledby="sec-quiz">
        <h2 id="sec-quiz" className="text-2xl font-bold tracking-tight">
          7. Mini quiz
        </h2>
        <QuizEngine
          quizId={diagramId}
          title={`${spec.shortName} Mini Quiz`}
          questions={spec.miniQuiz}
        />
      </section>

      {/* 8. "Download cheatsheet" & "Mark as complete" */}
      <section
        aria-label="Lesson completion and cheatsheet download"
        className="rounded-[24px] border-[1.5px] border-black bg-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <h2 className="text-2xl font-bold">Finished with {spec.name}?</h2>
          <p className="text-[16px]">
            Save the 1-page printable PDF cheatsheet or mark this diagram complete.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="outline"
            onClick={() => downloadDiagramCheatsheetPdf(diagramId)}
          >
            <Download className="w-4 h-4" />
            Download cheatsheet
          </Button>

          <Button
            variant={isCompleted ? 'outline' : 'default'}
            onClick={() => toggleDiagramComplete(diagramId)}
          >
            <Check className="w-4 h-4" />
            {isCompleted ? 'Completed (Click to undo)' : 'Mark as complete'}
          </Button>

          <Button
            variant="outline"
            onClick={() => onNavigate({ type: 'diagram', id: nextDiagramId })}
          >
            Next: {DIAGRAMS[nextDiagramId].shortName}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </article>
  );
};
