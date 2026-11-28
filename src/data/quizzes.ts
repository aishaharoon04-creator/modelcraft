import { BadgeItem, QuizQuestion } from '@/src/types/modelcraft';
import { DIAGRAMS } from './diagrams';

// 20-question Mixed Final Quiz drawing from all 5 diagrams + synthesis questions
export const MIXED_FINAL_QUIZ: QuizQuestion[] = [
  ...DIAGRAMS['use-case'].miniQuiz.slice(0, 3),
  ...DIAGRAMS['class'].miniQuiz.slice(0, 3),
  ...DIAGRAMS['activity'].miniQuiz.slice(0, 3),
  ...DIAGRAMS['sequence'].miniQuiz.slice(0, 3),
  ...DIAGRAMS['er'].miniQuiz.slice(0, 3),
  {
    id: 'mix-16',
    diagramId: 'use-case',
    type: 'mcq',
    prompt: 'A stakeholder asks: "Who uses our hospital app and what main features can they trigger?" Which diagram answers this best?',
    options: ['Use Case Diagram', 'Sequence Diagram', 'ER Diagram', 'Class Diagram'],
    correctAnswer: 'Use Case Diagram',
    explanation: 'Use Case Diagrams answer "Who uses the system and what can they do?" at a high requirements level.',
  },
  {
    id: 'mix-17',
    diagramId: 'sequence',
    type: 'mcq',
    prompt: 'You need to debug why an API login call times out between App, AuthServer, and Database in exact millisecond order. Which diagram should you draw?',
    options: ['Sequence Diagram', 'ER Diagram', 'Use Case Diagram', 'Class Diagram'],
    correctAnswer: 'Sequence Diagram',
    explanation: 'Sequence Diagrams show who talks to whom in exact chronological order from top to bottom.',
  },
  {
    id: 'mix-18',
    diagramId: 'class',
    type: 'spot-mistake',
    prompt: 'Click the UML mistake in this Inheritance snippet:',
    correctAnswer: 'wrong-arrow-label',
    explanation: 'The hollow inheritance triangle must point FROM the child (Student) TO the parent (Member), never the reverse.',
    spotItems: [
      { id: 'p-member', label: 'Member (Parent)', isMistake: false, x: 185, y: 20, width: 150, height: 48, shape: 'rect' },
      { id: 'wrong-arrow-label', label: 'Triangle points DOWN ▼', isMistake: true, x: 170, y: 92, width: 180, height: 34, shape: 'rect' },
      { id: 'c-student', label: 'Student (Child)', isMistake: false, x: 185, y: 150, width: 150, height: 48, shape: 'rect' },
    ],
    spotConnectors: [
      { x1: 260, y1: 68, x2: 260, y2: 92 },
      { x1: 260, y1: 126, x2: 260, y2: 150 },
    ],
  },
  {
    id: 'mix-19',
    diagramId: 'er',
    type: 'match-symbol',
    prompt: 'In a classic ER diagram, what does an oval with an underlined label mean?',
    symbolPreview: { diagramId: 'er', previewType: 'pk' },
    options: ['Primary Key Attribute', 'Entity Table', 'Many-to-Many Relationship', 'Fork Bar'],
    correctAnswer: 'Primary Key Attribute',
    explanation: 'An underlined attribute oval denotes the Primary Key that uniquely identifies each entity record.',
  },
  {
    id: 'mix-20',
    diagramId: 'activity',
    type: 'tf',
    prompt: 'True or False: In an Activity Diagram, Swimlanes let you see which role (e.g., Customer vs System) owns each action step.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: 'Swimlanes partition actions into columns or rows by actor/component responsibility.',
  },
];

export const BADGES: BadgeItem[] = [
  {
    id: 'first-diagram',
    title: 'First Blueprint',
    description: 'Mark your first diagram lesson as complete.',
    iconKey: 'compass',
  },
  {
    id: 'three-diagrams',
    title: 'System Architect',
    description: 'Complete at least 3 out of 5 modeling diagrams.',
    iconKey: 'layers',
  },
  {
    id: 'all-diagrams',
    title: 'Master Modeler',
    description: 'Complete all 5 Software Engineering diagrams.',
    iconKey: 'award',
  },
  {
    id: 'streak-5',
    title: 'Sharp Eye (5x Streak)',
    description: 'Answer 5 quiz questions correctly in a row.',
    iconKey: 'zap',
  },
  {
    id: 'final-quiz-80',
    title: 'Exam Ready (80%+)',
    description: 'Score 80% or higher on the 20-question Mixed Final Quiz.',
    iconKey: 'code',
  },
];
