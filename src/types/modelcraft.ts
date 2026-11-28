export type DiagramId = 'use-case' | 'class' | 'activity' | 'sequence' | 'er';

export type QuestionType = 'mcq' | 'tf' | 'spot-mistake' | 'match-symbol';

export interface SymbolItem {
  id: string;
  name: string;
  meaning: string;
  example: string;
  highlightIds: string[]; // IDs of elements in worked example SVG to highlight
  previewType: string;
}

export interface WorkedStep {
  stepNumber: number;
  title: string;
  explanation: string;
  revealIds: string[]; // Element IDs revealed up to this step
  calloutX: number;
  calloutY: number;
}

export interface MistakeExample {
  id: string;
  title: string;
  wrongLabel: string;
  correctLabel: string;
  explanation: string;
  diagramType: DiagramId;
  variant: number;
}

export interface SpotMistakeItem {
  id: string;
  label: string;
  isMistake: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  shape: 'rect' | 'oval' | 'diamond' | 'line' | 'actor';
  subLabel?: string;
}

export interface QuizQuestion {
  id: string;
  diagramId: DiagramId;
  type: QuestionType;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  // For 'spot-mistake' interactive diagram questions:
  spotItems?: SpotMistakeItem[];
  spotConnectors?: Array<{ x1: number; y1: number; x2: number; y2: number; dashed?: boolean; label?: string }>;
  // For 'match-symbol' questions:
  symbolPreview?: {
    diagramId: DiagramId;
    previewType: string;
  };
}

export interface DiagramSpec {
  id: DiagramId;
  name: string;
  shortName: string;
  questionAnswered: string;
  oneLineSummary: string;
  simpleDefinition: string;
  realLifeAnalogy: string;
  shortNotes: {
    purpose: string;
    whenToUse: string;
    mainParts: string;
    goldenRule: string;
    commonMistake: string;
  };
  howToRead: string;
  workedSystemTitle: string;
  symbols: SymbolItem[];
  workedSteps: WorkedStep[];
  mistakes: MistakeExample[];
  miniQuiz: QuizQuestion[];
  cheatsheet: {
    sdlcPhase: string;
    difficulty: 'Beginner' | 'Intermediate';
    keySymbolsSummary: string;
    dos: [string, string, string];
    donts: [string, string, string];
    rules: string[];
  };
  editorHint: string;
}

export interface GlossaryItem {
  id: string;
  term: string;
  diagramId: DiagramId | 'general';
  shortDef: string;
  example: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'compass' | 'layers' | 'zap' | 'code' | 'award';
}
