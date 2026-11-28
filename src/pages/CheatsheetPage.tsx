import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Download, X } from 'lucide-react';
import { DIAGRAMS, DIAGRAM_ORDER } from '@/src/data/diagrams';
import { AppView } from '@/src/components/Navbar';
import { Button } from '@/src/components/ui/button';
import { SymbolPreviewSvg } from '@/src/components/SymbolPreviewSvg';
import {
  downloadAllCheatsheetsPdf,
  downloadDiagramCheatsheetPdf,
} from '@/src/utils/exportPdf';
import { cn } from '@/src/lib/utils';

interface CheatsheetPageProps {
  onNavigate: (view: AppView) => void;
}

export const CheatsheetPage: React.FC<CheatsheetPageProps> = ({ onNavigate }) => {
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'Beginner' | 'Intermediate'>('all');
  const [phaseFilter, setPhaseFilter] = useState<string>('all');

  const phases = useMemo(
    () => Array.from(new Set(DIAGRAM_ORDER.map((id) => DIAGRAMS[id].cheatsheet.sdlcPhase))),
    []
  );

  const filteredComparison = useMemo(() => {
    return DIAGRAM_ORDER.filter((id) => {
      const spec = DIAGRAMS[id];
      const matchDiff =
        difficultyFilter === 'all' || spec.cheatsheet.difficulty === difficultyFilter;
      const matchPhase =
        phaseFilter === 'all' || spec.cheatsheet.sdlcPhase === phaseFilter;
      return matchDiff && matchPhase;
    });
  }, [difficultyFilter, phaseFilter]);

  return (
    <div className="mx-auto max-w-[1260px] px-4 sm:px-6 pt-8 pb-24 space-y-14">
      {/* Header + Download All 5 */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black pb-6">
        <div>
          <p className="font-mono text-[12px] font-semibold uppercase tracking-wider mb-1">
            Exam Revision & Reference
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Printable Cheatsheets
          </h1>
          <p className="mt-2 text-[17px]">
            One clean card per diagram with symbols, rules, do's & don'ts, and a mini example.
          </p>
        </div>

        <Button size="lg" onClick={downloadAllCheatsheetsPdf}>
          <Download className="w-4 h-4" />
          Download all 5 (PDF)
        </Button>
      </div>

      {/* Compare all 5 diagrams Table with Filters */}
      <section className="rounded-[24px] border-[1.5px] border-black bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Compare all 5 diagrams
            </h2>
            <p className="text-[15px] mt-1">
              Quick side-by-side reference for exams and project design reviews.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[12px] font-bold">Difficulty:</span>
              {(['all', 'Beginner', 'Intermediate'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficultyFilter(d)}
                  className={cn(
                    'rounded-[10px] border-[1.5px] border-black px-2.5 py-1 text-[12px] font-semibold cursor-pointer transition-colors',
                    difficultyFilter === d
                      ? 'bg-black text-white'
                      : 'bg-white text-black hover:bg-black hover:text-white'
                  )}
                >
                  {d === 'all' ? 'All' : d}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[12px] font-bold">SDLC:</span>
              <button
                type="button"
                onClick={() => setPhaseFilter('all')}
                className={cn(
                  'rounded-[10px] border-[1.5px] border-black px-2.5 py-1 text-[12px] font-semibold cursor-pointer transition-colors',
                  phaseFilter === 'all'
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-black hover:text-white'
                )}
              >
                All
              </button>
              {phases.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPhaseFilter(p)}
                  className={cn(
                    'rounded-[10px] border-[1.5px] border-black px-2.5 py-1 text-[12px] font-semibold cursor-pointer transition-colors',
                    phaseFilter === p
                      ? 'bg-black text-white'
                      : 'bg-white text-black hover:bg-black hover:text-white'
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-[16px] border-[1.5px] border-black">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="bg-black text-white text-[13px] font-mono uppercase">
                <th className="py-3.5 px-4">Diagram</th>
                <th className="py-3.5 px-4">Purpose</th>
                <th className="py-3.5 px-4">Best SDLC Phase</th>
                <th className="py-3.5 px-4">Key Symbols</th>
                <th className="py-3.5 px-4">Difficulty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black text-[15px]">
              {filteredComparison.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center font-mono text-[14px]">
                    No diagrams match the current filters.
                  </td>
                </tr>
              ) : (
                filteredComparison.map((id) => {
                  const s = DIAGRAMS[id];
                  return (
                    <tr key={id} className="hover:pattern-hatch-subtle">
                      <td className="py-3.5 px-4 font-bold whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onNavigate({ type: 'diagram', id })}
                          className="underline underline-offset-4 hover:opacity-70 cursor-pointer"
                        >
                          {s.name}
                        </button>
                      </td>
                      <td className="py-3.5 px-4">{s.questionAnswered}</td>
                      <td className="py-3.5 px-4 font-mono text-[13px] whitespace-nowrap">
                        {s.cheatsheet.sdlcPhase}
                      </td>
                      <td className="py-3.5 px-4 text-[14px]">
                        {s.cheatsheet.keySymbolsSummary}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[13px] font-bold">
                        {s.cheatsheet.difficulty}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5 Printable Cheatsheet Cards */}
      <section className="space-y-8">
        {DIAGRAM_ORDER.map((id) => {
          const spec = DIAGRAMS[id];
          return (
            <div
              key={id}
              className="rounded-[24px] border-[1.5px] border-black bg-white p-6 sm:p-8 space-y-6"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black pb-5">
                <div>
                  <div className="font-mono text-[12px] uppercase tracking-wider">
                    {spec.cheatsheet.sdlcPhase} · {spec.cheatsheet.difficulty}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                    {spec.name}
                  </h2>
                  <p className="text-[16px] mt-1">{spec.questionAnswered}</p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <Button
                    variant="outline"
                    onClick={() => downloadDiagramCheatsheetPdf(id)}
                  >
                    <Download className="w-4 h-4" />
                    Download this sheet (PDF)
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => onNavigate({ type: 'diagram', id })}
                  >
                    Full Lesson
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Symbols Strip */}
              <div>
                <h3 className="font-mono text-[12px] font-bold uppercase tracking-wider mb-3">
                  Key Symbols
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                  {spec.symbols.map((sym) => (
                    <div
                      key={sym.id}
                      className="rounded-[14px] border border-black p-2.5 text-center"
                    >
                      <SymbolPreviewSvg
                        diagramId={id}
                        previewType={sym.previewType}
                        className="w-full h-14"
                      />
                      <div className="text-[12.5px] font-bold mt-1 leading-tight">
                        {sym.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rules + 3 Do's + 3 Don'ts + Mini Example */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Rules + Mini Example */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-[16px] border-[1.5px] border-black p-4 space-y-2">
                    <h3 className="font-mono text-[12px] font-bold uppercase tracking-wider">
                      Golden Rules
                    </h3>
                    <ul className="space-y-1.5 text-[14.5px]">
                      {spec.cheatsheet.rules.map((r, i) => (
                        <li key={i}>
                          {i + 1}. {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[16px] border border-black pattern-dots p-3">
                    <div className="rounded-[12px] border border-black bg-white p-3.5">
                      <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider mb-1">
                        Mini Example: {spec.workedSystemTitle}
                      </h3>
                      <p className="text-[14px] leading-snug">{spec.howToRead}</p>
                    </div>
                  </div>
                </div>

                {/* 3 Do's & 3 Don'ts */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-[16px] border-[1.5px] border-black bg-black text-white p-5 space-y-3">
                    <h3 className="font-mono text-[13px] font-bold uppercase tracking-wider">
                      3 Do's
                    </h3>
                    <ul className="space-y-2.5 text-[14.5px]">
                      {spec.cheatsheet.dos.map((d, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-4 h-4 shrink-0 mt-1" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[16px] border-[1.5px] border-black pattern-hatch p-2.5">
                    <div className="h-full rounded-[12px] border border-black bg-white p-4 space-y-3">
                      <h3 className="font-mono text-[13px] font-bold uppercase tracking-wider">
                        3 Don'ts
                      </h3>
                      <ul className="space-y-2.5 text-[14.5px]">
                        {spec.cheatsheet.donts.map((d, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <X className="w-4 h-4 shrink-0 mt-1" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
