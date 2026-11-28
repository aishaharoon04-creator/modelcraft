import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  StepForward,
  Table2,
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { DiagramId, DiagramSpec } from '@/src/types/modelcraft';
import { Button } from '@/src/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import {
  ACTIVITY_TOKEN_POINTS,
  StaticExampleSvg,
} from '@/src/components/StaticExampleSvg';
import { cn } from '@/src/lib/utils';

interface WorkedExampleDiagramProps {
  spec: DiagramSpec;
  highlightedIds: string[];
}

const CALLOUT_LEGENDS: Record<
  DiagramId,
  Array<{ num: number; label: string }>
> = {
  'use-case': [
    { num: 1, label: 'Actor (external user or system)' },
    { num: 2, label: 'System boundary' },
    { num: 3, label: 'Use case (goal oval)' },
    { num: 4, label: '<<include>> = always happens' },
    { num: 5, label: '<<extend>> = sometimes happens' },
  ],
  class: [
    { num: 1, label: '3-part Class box (Name / Data / Methods)' },
    { num: 2, label: 'Visibility (- private, + public)' },
    { num: 3, label: 'Multiplicity (1, 0..*) on association' },
    { num: 4, label: 'Inheritance hollow triangle -> Parent' },
  ],
  activity: [
    { num: 1, label: 'Swimlane (who does each step)' },
    { num: 2, label: 'Start dot (workflow begins)' },
    { num: 3, label: 'Decision diamond with [yes] / [no]' },
    { num: 4, label: 'Fork / Join bar (parallel tasks)' },
    { num: 5, label: 'End bullseye (workflow stops)' },
  ],
  sequence: [
    { num: 1, label: 'Lifeline + activation bar' },
    { num: 2, label: 'Synchronous call (solid filled arrow)' },
    { num: 3, label: 'Return message (dashed arrow)' },
    { num: 4, label: 'Async message (open stick arrow)' },
    { num: 5, label: 'alt frame ([if] / [else] outcomes)' },
  ],
  er: [
    { num: 1, label: 'Entity rectangle (database table)' },
    { num: 2, label: 'Primary Key oval (underlined)' },
    { num: 3, label: 'Attribute oval (column)' },
    { num: 4, label: 'Relationship diamond + cardinality (M:N, 1:N)' },
  ],
};

const HOW_TO_READ_LINES: Record<DiagramId, [string, string, string]> = {
  'use-case': [
    '1. Start with the stick figures outside the box (Customer on the left, Bank on the right) to see who uses the ATM.',
    '2. Follow solid lines into the ovals inside the ATM System boundary to see every goal they can trigger.',
    '3. Read dashed arrows: <<include>> means Verify PIN always runs, while <<extend>> means Print Receipt is optional.',
  ],
  class: [
    '1. Read each 3-part rectangle from top to bottom: Class Name, private (-) attributes, and public (+) methods.',
    '2. Follow horizontal lines between Member, Loan, Book, and Librarian—the numbers (1 and 0..*) tell you how many objects link.',
    '3. Follow the hollow triangle arrow upward from Student and Teacher to see they inherit everything from Member.',
  ],
  activity: [
    '1. Begin at the solid black Start circle in the Customer swimlane and follow the arrows downward.',
    '2. At the "In stock?" diamond in the System lane, take [no] back to Select Item or [yes] forward to checkout.',
    '3. At the thick Fork bar, Payment and Address run in parallel, sync at the Join bar, Confirm Order, and end at the bullseye.',
  ],
  sequence: [
    '1. Read the four participant lifelines across the top from left to right: User, App, Server, and Database.',
    '2. Follow the numbered arrows strictly downward from 1 to 8—lower arrows always happen later in time.',
    '3. Solid arrows are requests, dashed arrows are replies, and the alt box splits [valid password] from [else: invalid].',
  ],
  er: [
    '1. Spot the three rectangular Entities across the middle (Student, Course, Teacher)—these become your database tables.',
    '2. Check the oval attributes around each box; underlined names (student_id, course_id, teacher_id) are unique Primary Keys.',
    '3. Read the diamond relationships and counts: Student to Course is M:N (Enrolls), while Teacher to Course is 1:N (Teaches).',
  ],
};

const SEQUENCE_MSG_COUNT = 8;

export const WorkedExampleDiagram: React.FC<WorkedExampleDiagramProps> = ({
  spec,
  highlightedIds,
}) => {
  const finishedStageRef = useRef<HTMLDivElement>(null);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  // PART 2: Watch it being built step index (1-indexed stepNumber)
  const [buildStepIdx, setBuildStepIdx] = useState(0);
  const [autoPlayBuild, setAutoPlayBuild] = useState(false);

  // Interactive controls inside "Watch it being built"
  const [activityPlaying, setActivityPlaying] = useState(false);
  const [activityIdx, setActivityIdx] = useState<number | null>(null);

  const [seqPlaying, setSeqPlaying] = useState(false);
  const [seqStep, setSeqStep] = useState(SEQUENCE_MSG_COUNT);

  const [showSqlTables, setShowSqlTables] = useState(false);

  useEffect(() => {
    setBuildStepIdx(0);
    setAutoPlayBuild(false);
    setActivityPlaying(false);
    setActivityIdx(null);
    setSeqPlaying(false);
    setSeqStep(SEQUENCE_MSG_COUNT);
    setShowSqlTables(false);
  }, [spec.id]);

  // Auto-play step-by-step builder
  useEffect(() => {
    if (!autoPlayBuild) return;
    const timer = window.setInterval(() => {
      setBuildStepIdx((prev) => {
        if (prev >= spec.workedSteps.length - 1) {
          setAutoPlayBuild(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(timer);
  }, [autoPlayBuild, spec.workedSteps.length]);

  // Activity token animation
  useEffect(() => {
    if (!activityPlaying) return;
    const timer = window.setInterval(() => {
      setActivityIdx((prev) => {
        const cur = prev ?? 0;
        if (cur >= ACTIVITY_TOKEN_POINTS.length - 1) {
          setActivityPlaying(false);
          return cur;
        }
        return cur + 1;
      });
    }, 900);
    return () => window.clearInterval(timer);
  }, [activityPlaying]);

  // Sequence playback
  useEffect(() => {
    if (!seqPlaying) return;
    const timer = window.setInterval(() => {
      setSeqStep((prev) => {
        if (prev >= SEQUENCE_MSG_COUNT) {
          setSeqPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearInterval(timer);
  }, [seqPlaying]);

  const handleDownloadPng = async () => {
    const svgEl = finishedStageRef.current?.querySelector('svg');
    if (!svgEl) return;
    try {
      const dataUrl = await toPng(svgEl as unknown as HTMLElement, {
        backgroundColor: '#FFFFFF',
        pixelRatio: 2,
      });
      const a = document.createElement('a');
      a.download = `ModelCraft-${spec.id}-finished-example.png`;
      a.href = dataUrl;
      a.click();
    } catch {
      // ignore
    }
  };

  const currentBuildStep = spec.workedSteps[buildStepIdx] ?? spec.workedSteps[0];
  const legend = CALLOUT_LEGENDS[spec.id];
  const readLines = HOW_TO_READ_LINES[spec.id];

  return (
    <div className="space-y-12">
      {/* ==================== PART 1: FINISHED EXAMPLE (STATIC SVG) ==================== */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">
              Finished Example: {spec.workedSystemTitle}
            </h3>
            <p className="text-[15px] mt-0.5">
              Static reference diagram — clear, non-overlapping, and ready for revision.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setFullscreenOpen(true)}
            >
              <Maximize2 className="w-4 h-4" />
              Zoom / Fullscreen
            </Button>
            <Button size="sm" onClick={handleDownloadPng}>
              <Download className="w-4 h-4" />
              Download PNG
            </Button>
          </div>
        </div>

        {/* Diagram + Numbered Legend on the Right */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          <div
            ref={finishedStageRef}
            className="xl:col-span-9 rounded-[20px] border-[1.5px] border-black bg-white p-3 sm:p-5 overflow-x-auto"
          >
            <StaticExampleSvg
              diagramId={spec.id}
              highlightedIds={highlightedIds}
              showCallouts
              className="w-full min-w-[680px] h-auto"
            />
          </div>

          {/* Numbered Legend */}
          <div className="xl:col-span-3 rounded-[20px] border-[1.5px] border-black bg-white p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="font-mono text-[12px] font-bold uppercase tracking-wider border-b border-black pb-2">
                Diagram Legend
              </div>
              <ol className="space-y-3">
                {legend.map((item) => (
                  <li key={item.num} className="flex items-start gap-3 text-[15px]">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black text-white font-mono text-[13px] font-bold mt-0.5">
                      {item.num}
                    </span>
                    <span className="leading-snug font-medium">{item.label}</span>
                  </li>
                ))}
              </ol>
            </div>

            {spec.id === 'er' && (
              <Button
                size="sm"
                variant={showSqlTables ? 'default' : 'outline'}
                onClick={() => setShowSqlTables((v) => !v)}
                className="w-full"
              >
                <Table2 className="w-4 h-4" />
                {showSqlTables ? 'Hide SQL Tables' : 'Convert to Tables'}
              </Button>
            )}
          </div>
        </div>

        {/* How to read this diagram (3 simple lines) */}
        <div className="rounded-[20px] border-[1.5px] border-black bg-white p-6 space-y-2">
          <h4 className="font-mono text-[13px] font-bold uppercase tracking-wider">
            How to read this diagram
          </h4>
          <div className="space-y-1.5 text-[16px] leading-relaxed">
            <p>{readLines[0]}</p>
            <p>{readLines[1]}</p>
            <p>{readLines[2]}</p>
          </div>
        </div>

        {/* ER Convert to Tables Panel */}
        {spec.id === 'er' && showSqlTables && (
          <div className="rounded-[20px] border-[1.5px] border-black bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black pb-3">
              <h4 className="text-[20px] font-bold">
                Converted Relational Tables & SQL CREATE Statements
              </h4>
              <span className="font-mono text-[13px]">
                M:N Enrolls resolves into an Enrollment junction table
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  name: 'Teacher',
                  cols: [
                    { col: 'teacher_id', key: 'PK' },
                    { col: 'name', key: '' },
                  ],
                },
                {
                  name: 'Course',
                  cols: [
                    { col: 'course_id', key: 'PK' },
                    { col: 'title', key: '' },
                    { col: 'teacher_id', key: 'FK' },
                  ],
                },
                {
                  name: 'Student',
                  cols: [
                    { col: 'student_id', key: 'PK' },
                    { col: 'name', key: '' },
                    { col: 'email', key: '' },
                  ],
                },
                {
                  name: 'Enrollment (Junction)',
                  cols: [
                    { col: 'student_id', key: 'PK, FK' },
                    { col: 'course_id', key: 'PK, FK' },
                  ],
                },
              ].map((tbl) => (
                <div
                  key={tbl.name}
                  className="rounded-[14px] border-[1.5px] border-black overflow-hidden"
                >
                  <div className="bg-black text-white px-3.5 py-2 font-bold text-[14px]">
                    {tbl.name}
                  </div>
                  <div className="divide-y divide-black">
                    {tbl.cols.map((c) => (
                      <div
                        key={c.col}
                        className="flex items-center justify-between px-3.5 py-2 text-[13px] font-mono"
                      >
                        <span className={c.key.includes('PK') ? 'underline font-bold' : ''}>
                          {c.col}
                        </span>
                        {c.key && <span className="font-bold">{c.key}</span>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <pre className="rounded-[16px] border-[1.5px] border-black bg-black text-white p-4 text-[13px] font-mono overflow-x-auto leading-relaxed">
{`CREATE TABLE Teacher (
  teacher_id INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE Course (
  course_id INT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  teacher_id INT NOT NULL REFERENCES Teacher(teacher_id)
);

CREATE TABLE Student (
  student_id INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL
);

CREATE TABLE Enrollment (
  student_id INT REFERENCES Student(student_id),
  course_id INT REFERENCES Course(course_id),
  PRIMARY KEY (student_id, course_id)
);`}
            </pre>
          </div>
        )}
      </div>

      {/* ==================== PART 2: WATCH IT BEING BUILT ==================== */}
      <div className="rounded-[24px] border-[1.5px] border-black bg-white p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black pb-4">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">
              Watch it being built
            </h3>
            <p className="text-[15px] mt-0.5">
              Step through the exact same diagram one layer at a time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setAutoPlayBuild(false);
                setBuildStepIdx((i) => Math.max(0, i - 1));
              }}
              disabled={buildStepIdx === 0}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setAutoPlayBuild(false);
                setBuildStepIdx((i) =>
                  Math.min(spec.workedSteps.length - 1, i + 1)
                );
              }}
              disabled={buildStepIdx === spec.workedSteps.length - 1}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant={autoPlayBuild ? 'default' : 'outline'}
              onClick={() => {
                if (autoPlayBuild) {
                  setAutoPlayBuild(false);
                } else {
                  if (buildStepIdx >= spec.workedSteps.length - 1) {
                    setBuildStepIdx(0);
                  }
                  setAutoPlayBuild(true);
                }
              }}
            >
              {autoPlayBuild ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Auto-play
                </>
              )}
            </Button>

            {/* Diagram-specific simulation controls */}
            {spec.id === 'activity' && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setAutoPlayBuild(false);
                  setBuildStepIdx(spec.workedSteps.length - 1);
                  setActivityIdx(0);
                  setActivityPlaying(true);
                }}
              >
                <Play className="w-4 h-4" />
                {activityPlaying ? 'Token moving...' : 'Play Token'}
              </Button>
            )}

            {spec.id === 'sequence' && (
              <>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setAutoPlayBuild(false);
                    setBuildStepIdx(spec.workedSteps.length - 1);
                    if (seqStep >= SEQUENCE_MSG_COUNT) setSeqStep(1);
                    setSeqPlaying((p) => !p);
                  }}
                >
                  {seqPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {seqPlaying ? 'Pause Messages' : 'Animate Messages'}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setAutoPlayBuild(false);
                    setBuildStepIdx(spec.workedSteps.length - 1);
                    setSeqPlaying(false);
                    setSeqStep((s) => (s >= SEQUENCE_MSG_COUNT ? 1 : s + 1));
                  }}
                >
                  <StepForward className="w-4 h-4" />
                  Msg {seqStep}/{SEQUENCE_MSG_COUNT}
                </Button>
              </>
            )}

            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setAutoPlayBuild(false);
                setBuildStepIdx(0);
                setActivityPlaying(false);
                setActivityIdx(null);
                setSeqPlaying(false);
                setSeqStep(SEQUENCE_MSG_COUNT);
              }}
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>
        </div>

        {spec.id === 'activity' && activityIdx !== null && (
          <div className="rounded-[12px] border border-black px-4 py-2 font-mono text-[13px] flex justify-between">
            <span>
              Token at: <strong>{ACTIVITY_TOKEN_POINTS[activityIdx].label}</strong>
            </span>
            <span>
              {activityIdx + 1} / {ACTIVITY_TOKEN_POINTS.length}
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Same static SVG, progressively revealing step groups */}
          <div className="lg:col-span-8 rounded-[18px] border border-black bg-white p-3 overflow-x-auto">
            <StaticExampleSvg
              diagramId={spec.id}
              visibleUpToStep={buildStepIdx + 1}
              showCallouts={false}
              activityTokenIndex={activityIdx}
              sequenceMessageLimit={seqStep}
              className="w-full min-w-[600px] h-auto"
            />
          </div>

          {/* Step-by-step explanation list */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-[18px] border-[1.5px] border-black p-5 space-y-2">
              <div className="font-mono text-[12px] font-bold uppercase tracking-wider">
                Step {buildStepIdx + 1} of {spec.workedSteps.length}
              </div>
              <h4 className="text-[20px] font-bold leading-snug">
                {currentBuildStep.title}
              </h4>
              <p className="text-[16px] leading-relaxed">
                {currentBuildStep.explanation}
              </p>
            </div>

            <div className="space-y-1.5">
              {spec.workedSteps.map((st, idx) => (
                <button
                  key={st.stepNumber}
                  type="button"
                  onClick={() => {
                    setAutoPlayBuild(false);
                    setBuildStepIdx(idx);
                  }}
                  className={cn(
                    'w-full flex items-center gap-3 rounded-[12px] border-[1.5px] px-3 py-2 text-left text-[14px] transition-colors cursor-pointer',
                    idx === buildStepIdx
                      ? 'bg-black text-white border-black font-semibold'
                      : 'bg-white text-black border-black/30 hover:border-black'
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[12px] font-bold border',
                      idx === buildStepIdx
                        ? 'bg-white text-black border-white'
                        : 'bg-white text-black border-black'
                    )}
                  >
                    {st.stepNumber}
                  </span>
                  <span className="truncate">{st.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Zoom Modal */}
      <Dialog open={fullscreenOpen} onOpenChange={setFullscreenOpen}>
        <DialogContent className="max-w-6xl w-[95vw] p-6">
          <DialogHeader>
            <DialogTitle>
              {spec.name} — {spec.workedSystemTitle}
            </DialogTitle>
            <DialogDescription>
              {spec.questionAnswered}
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-[16px] border border-black bg-white p-3 overflow-auto max-h-[78vh]">
            <StaticExampleSvg
              diagramId={spec.id}
              showCallouts
              className="w-full min-w-[820px] h-auto"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
