import { Edge, MarkerType, Node } from '@xyflow/react';
import { DiagramId } from '@/src/types/modelcraft';

export type EditorNodeKind =
  | 'actor'
  | 'usecase'
  | 'boundary'
  | 'umlClass'
  | 'actStart'
  | 'actEnd'
  | 'actAction'
  | 'actDecision'
  | 'actFork'
  | 'seqLifeline'
  | 'seqAlt'
  | 'erEntity'
  | 'erAttr'
  | 'erPk'
  | 'erRel';

export interface PaletteItem {
  kind: EditorNodeKind;
  label: string;
  tooltip: string;
  defaultData: Record<string, unknown>;
}

export const PALETTE_BY_DIAGRAM: Record<DiagramId, PaletteItem[]> = {
  'use-case': [
    {
      kind: 'actor',
      label: 'Actor',
      tooltip: 'External user or system interacting with software',
      defaultData: { label: 'Customer', kind: 'actor' },
    },
    {
      kind: 'usecase',
      label: 'Use Case',
      tooltip: 'Oval representing a user goal (Verb + Noun)',
      defaultData: { label: 'Withdraw Cash', kind: 'usecase' },
    },
    {
      kind: 'boundary',
      label: 'System Box',
      tooltip: 'Rectangle boundary around system features',
      defaultData: { label: 'ATM System', kind: 'boundary' },
    },
  ],
  class: [
    {
      kind: 'umlClass',
      label: 'Class Box',
      tooltip: '3-compartment class with Name, Attributes, Methods',
      defaultData: {
        label: 'Book',
        attributes: '-isbn: String\n-title: String',
        methods: '+isAvailable()\n+reserve()',
        kind: 'umlClass',
      },
    },
  ],
  activity: [
    {
      kind: 'actStart',
      label: 'Start Dot',
      tooltip: 'Initial node where workflow begins',
      defaultData: { label: 'Start', kind: 'actStart' },
    },
    {
      kind: 'actAction',
      label: 'Action',
      tooltip: 'Rounded rectangle for one workflow step',
      defaultData: { label: 'Process Step', kind: 'actAction' },
    },
    {
      kind: 'actDecision',
      label: 'Decision',
      tooltip: 'Diamond branching into [yes] or [no]',
      defaultData: { label: 'In stock?', kind: 'actDecision' },
    },
    {
      kind: 'actFork',
      label: 'Fork / Join',
      tooltip: 'Thick bar splitting or joining parallel paths',
      defaultData: { label: 'Parallel Sync', kind: 'actFork' },
    },
    {
      kind: 'actEnd',
      label: 'End Node',
      tooltip: 'Bullseye node marking workflow completion',
      defaultData: { label: 'End', kind: 'actEnd' },
    },
  ],
  sequence: [
    {
      kind: 'seqLifeline',
      label: 'Lifeline',
      tooltip: 'Participant column representing an object over time',
      defaultData: { label: 'Server', kind: 'seqLifeline' },
    },
    {
      kind: 'actAction',
      label: 'Message Step',
      tooltip: 'Action or activation step in the flow',
      defaultData: { label: 'POST /login()', kind: 'actAction' },
    },
    {
      kind: 'seqAlt',
      label: 'Alt Box',
      tooltip: 'If/else conditional fragment container',
      defaultData: { label: 'alt [valid] / [else]', kind: 'seqAlt' },
    },
  ],
  er: [
    {
      kind: 'erEntity',
      label: 'Entity',
      tooltip: 'Rectangle representing a database table',
      defaultData: { label: 'Student', kind: 'erEntity' },
    },
    {
      kind: 'erPk',
      label: 'Primary Key',
      tooltip: 'Underlined oval uniquely identifying rows',
      defaultData: { label: 'student_id', kind: 'erPk' },
    },
    {
      kind: 'erAttr',
      label: 'Attribute',
      tooltip: 'Oval representing a table column',
      defaultData: { label: 'name', kind: 'erAttr' },
    },
    {
      kind: 'erRel',
      label: 'Relationship',
      tooltip: 'Diamond connecting entities (1:N or M:N)',
      defaultData: { label: 'Enrolls', kind: 'erRel' },
    },
  ],
};

export interface EdgePreset {
  id: string;
  label: string;
  edgeLabel: string;
  dashed?: boolean;
  markerEnd?: MarkerType;
}

export const EDGE_PRESETS: Record<DiagramId, EdgePreset[]> = {
  'use-case': [
    { id: 'assoc', label: 'Association', edgeLabel: '', dashed: false },
    { id: 'include', label: '<<include>>', edgeLabel: '<<include>>', dashed: true, markerEnd: MarkerType.ArrowClosed },
    { id: 'extend', label: '<<extend>>', edgeLabel: '<<extend>>', dashed: true, markerEnd: MarkerType.ArrowClosed },
  ],
  class: [
    { id: 'assoc', label: 'Association (1 : 0..*)', edgeLabel: '1 : 0..*', dashed: false },
    { id: 'inherit', label: 'Inheritance', edgeLabel: 'is-a', dashed: false, markerEnd: MarkerType.Arrow },
    { id: 'comp', label: 'Composition', edgeLabel: 'owns', dashed: false, markerEnd: MarkerType.ArrowClosed },
  ],
  activity: [
    { id: 'flow', label: 'Control Flow', edgeLabel: '', dashed: false, markerEnd: MarkerType.ArrowClosed },
    { id: 'yes', label: '[yes] Guard', edgeLabel: '[yes]', dashed: false, markerEnd: MarkerType.ArrowClosed },
    { id: 'no', label: '[no] Guard', edgeLabel: '[no]', dashed: true, markerEnd: MarkerType.ArrowClosed },
  ],
  sequence: [
    { id: 'sync', label: 'Sync Message', edgeLabel: 'call()', dashed: false, markerEnd: MarkerType.ArrowClosed },
    { id: 'async', label: 'Async Message', edgeLabel: 'async()', dashed: false, markerEnd: MarkerType.Arrow },
    { id: 'return', label: 'Return', edgeLabel: 'response', dashed: true, markerEnd: MarkerType.Arrow },
  ],
  er: [
    { id: 'link', label: 'Attribute Link', edgeLabel: '', dashed: false },
    { id: '1n', label: '1:N Cardinality', edgeLabel: '1:N', dashed: false },
    { id: 'mn', label: 'M:N Cardinality', edgeLabel: 'M:N', dashed: false },
  ],
};

export function getExampleGraph(diagramId: DiagramId): { nodes: Node[]; edges: Edge[] } {
  switch (diagramId) {
    case 'use-case':
      return {
        nodes: [
          {
            id: 'b1',
            type: 'boundary',
            position: { x: 250, y: 40 },
            data: { label: 'ATM System', kind: 'boundary' },
            style: { width: 500, height: 520 },
            zIndex: -1,
          },
          { id: 'a1', type: 'actor', position: { x: 40, y: 240 }, data: { label: 'Customer', kind: 'actor' } },
          { id: 'a2', type: 'actor', position: { x: 840, y: 240 }, data: { label: 'Bank', kind: 'actor' } },
          // Child ovals placed relative to parent b1 (x=250, y=40) so world coords match finished SVG (cx=420/630)
          { id: 'u1', type: 'usecase', parentId: 'b1', extent: 'parent', position: { x: 75, y: 58 }, data: { label: 'Insert Card', kind: 'usecase' } },
          { id: 'u2', type: 'usecase', parentId: 'b1', extent: 'parent', position: { x: 75, y: 178 }, data: { label: 'Withdraw Cash', kind: 'usecase' } },
          { id: 'u3', type: 'usecase', parentId: 'b1', extent: 'parent', position: { x: 75, y: 298 }, data: { label: 'Check Balance', kind: 'usecase' } },
          { id: 'u4', type: 'usecase', parentId: 'b1', extent: 'parent', position: { x: 75, y: 418 }, data: { label: 'Print Receipt', kind: 'usecase' } },
          { id: 'u5', type: 'usecase', parentId: 'b1', extent: 'parent', position: { x: 285, y: 118 }, data: { label: 'Verify PIN', kind: 'usecase' } },
        ],
        edges: [
          { id: 'e1', source: 'a1', target: 'u1', sourceHandle: 's-right', targetHandle: 't-left', style: { stroke: '#000', strokeWidth: 2 } },
          { id: 'e2', source: 'a1', target: 'u2', sourceHandle: 's-right', targetHandle: 't-left', style: { stroke: '#000', strokeWidth: 2 } },
          { id: 'e3', source: 'a1', target: 'u3', sourceHandle: 's-right', targetHandle: 't-left', style: { stroke: '#000', strokeWidth: 2 } },
          { id: 'e4', source: 'u5', target: 'a2', sourceHandle: 's-right', targetHandle: 't-left', style: { stroke: '#000', strokeWidth: 2 } },
          { id: 'e5', source: 'u2', target: 'u5', label: '<<include>>', style: { stroke: '#000', strokeWidth: 2, strokeDasharray: '6 5' }, markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'e6', source: 'u4', target: 'u2', sourceHandle: 's-right', targetHandle: 't-top', label: '<<extend>>', style: { stroke: '#000', strokeWidth: 2, strokeDasharray: '6 5' }, markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
        ],
      };

    case 'class':
      return {
        nodes: [
          {
            id: 'c-member',
            type: 'umlClass',
            position: { x: 40, y: 45 },
            data: { label: 'Member', attributes: '-memberId: int\n-name: String', methods: '+borrowBook()\n+returnBook()', kind: 'umlClass' },
          },
          {
            id: 'c-loan',
            type: 'umlClass',
            position: { x: 370, y: 45 },
            data: { label: 'Loan', attributes: '-loanId: int\n-dueDate: Date', methods: '+isOverdue()\n+closeLoan()', kind: 'umlClass' },
          },
          {
            id: 'c-book',
            type: 'umlClass',
            position: { x: 700, y: 45 },
            data: { label: 'Book', attributes: '-isbn: String\n-title: String', methods: '+isAvailable()\n+reserve()', kind: 'umlClass' },
          },
          {
            id: 'c-student',
            type: 'umlClass',
            position: { x: 25, y: 370 },
            data: { label: 'Student', attributes: '-rollNo: String', methods: '+maxBooks()', kind: 'umlClass' },
          },
          {
            id: 'c-teacher',
            type: 'umlClass',
            position: { x: 270, y: 370 },
            data: { label: 'Teacher', attributes: '-dept: String', methods: '+extendLoan()', kind: 'umlClass' },
          },
          {
            id: 'c-librarian',
            type: 'umlClass',
            position: { x: 700, y: 370 },
            data: { label: 'Librarian', attributes: '-staffId: int', methods: '+issueLoan()', kind: 'umlClass' },
          },
        ],
        edges: [
          { id: 'ce1', source: 'c-member', target: 'c-loan', label: '1 : 0..*', style: { stroke: '#000', strokeWidth: 2 } },
          { id: 'ce2', source: 'c-loan', target: 'c-book', label: '0..* : 1', style: { stroke: '#000', strokeWidth: 2 } },
          { id: 'ce3', source: 'c-librarian', target: 'c-loan', label: '1 : 0..*', style: { stroke: '#000', strokeWidth: 2 } },
          { id: 'ce4', source: 'c-student', target: 'c-member', label: 'extends', style: { stroke: '#000', strokeWidth: 2 }, markerEnd: { type: MarkerType.Arrow, color: '#000' } },
          { id: 'ce5', source: 'c-teacher', target: 'c-member', label: 'extends', style: { stroke: '#000', strokeWidth: 2 }, markerEnd: { type: MarkerType.Arrow, color: '#000' } },
        ],
      };

    case 'activity':
      return {
        nodes: [
          { id: 'as', type: 'actStart', position: { x: 249, y: 60 }, data: { label: 'Start', kind: 'actStart' } },
          { id: 'al', type: 'actAction', position: { x: 190, y: 125 }, data: { label: 'Login', kind: 'actAction' } },
          { id: 'asel', type: 'actAction', position: { x: 190, y: 215 }, data: { label: 'Select Item', kind: 'actAction' } },
          { id: 'ad', type: 'actDecision', position: { x: 648, y: 205 }, data: { label: 'In stock?', kind: 'actDecision' } },
          { id: 'af', type: 'actFork', position: { x: 135, y: 325 }, data: { label: 'Fork', kind: 'actFork' } },
          { id: 'apay', type: 'actAction', position: { x: 95, y: 380 }, data: { label: 'Payment', kind: 'actAction' } },
          { id: 'aaddr', type: 'actAction', position: { x: 285, y: 380 }, data: { label: 'Address', kind: 'actAction' } },
          { id: 'aj', type: 'actFork', position: { x: 135, y: 460 }, data: { label: 'Join', kind: 'actFork' } },
          { id: 'aconf', type: 'actAction', position: { x: 650, y: 445 }, data: { label: 'Confirm Order', kind: 'actAction' } },
          { id: 'ae', type: 'actEnd', position: { x: 707, y: 525 }, data: { label: 'End', kind: 'actEnd' } },
        ],
        edges: [
          { id: 'ae1', source: 'as', target: 'al', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'ae2', source: 'al', target: 'asel', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'ae3', source: 'asel', target: 'ad', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'ae4', source: 'ad', target: 'af', label: '[yes]', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'ae5', source: 'af', target: 'apay', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'ae6', source: 'af', target: 'aaddr', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'ae7', source: 'apay', target: 'aj', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'ae8', source: 'aaddr', target: 'aj', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'ae9', source: 'aj', target: 'aconf', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'ae10', source: 'aconf', target: 'ae', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
        ],
      };

    case 'sequence':
      return {
        nodes: [
          { id: 'sl1', type: 'seqLifeline', position: { x: 60, y: 32 }, data: { label: 'User', kind: 'seqLifeline' } },
          { id: 'sl2', type: 'seqLifeline', position: { x: 305, y: 32 }, data: { label: 'App', kind: 'seqLifeline' } },
          { id: 'sl3', type: 'seqLifeline', position: { x: 550, y: 32 }, data: { label: 'Server', kind: 'seqLifeline' } },
          { id: 'sl4', type: 'seqLifeline', position: { x: 795, y: 32 }, data: { label: 'Database', kind: 'seqLifeline' } },
          { id: 'sa1', type: 'seqAlt', position: { x: 260, y: 420 }, data: { label: 'alt [valid] 200 OK / [else] 401 Error', kind: 'seqAlt' } },
        ],
        edges: [
          { id: 'se1', source: 'sl1', target: 'sl2', label: '1. enterCredentials()', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'se2', source: 'sl2', target: 'sl3', label: '2. POST /login', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'se3', source: 'sl3', target: 'sl4', label: '3. findUser(email)', markerEnd: { type: MarkerType.ArrowClosed, color: '#000' } },
          { id: 'se4', source: 'sl4', target: 'sl3', label: '4. userRecord', style: { stroke: '#000', strokeDasharray: '6 4' }, markerEnd: { type: MarkerType.Arrow, color: '#000' } },
          { id: 'se5', source: 'sl3', target: 'sa1', label: '5. evaluate password', style: { stroke: '#000', strokeDasharray: '6 4' }, markerEnd: { type: MarkerType.Arrow, color: '#000' } },
        ],
      };

    case 'er':
      return {
        nodes: [
          { id: 'es', type: 'erEntity', position: { x: 72, y: 260 }, data: { label: 'Student', kind: 'erEntity' } },
          { id: 'epk1', type: 'erPk', position: { x: 76, y: 85 }, data: { label: 'student_id', kind: 'erPk' } },
          { id: 'ea1', type: 'erAttr', position: { x: 20, y: 450 }, data: { label: 'name', kind: 'erAttr' } },
          { id: 'ea1b', type: 'erAttr', position: { x: 170, y: 450 }, data: { label: 'email', kind: 'erAttr' } },
          { id: 'er1', type: 'erRel', position: { x: 256, y: 257 }, data: { label: 'Enrolls', kind: 'erRel' } },
          { id: 'ec', type: 'erEntity', position: { x: 427, y: 260 }, data: { label: 'Course', kind: 'erEntity' } },
          { id: 'epk2', type: 'erPk', position: { x: 431, y: 85 }, data: { label: 'course_id', kind: 'erPk' } },
          { id: 'ea2', type: 'erAttr', position: { x: 442, y: 450 }, data: { label: 'title', kind: 'erAttr' } },
          { id: 'er2', type: 'erRel', position: { x: 612, y: 257 }, data: { label: 'Teaches', kind: 'erRel' } },
          { id: 'et', type: 'erEntity', position: { x: 782, y: 260 }, data: { label: 'Teacher', kind: 'erEntity' } },
          { id: 'epk3', type: 'erPk', position: { x: 786, y: 85 }, data: { label: 'teacher_id', kind: 'erPk' } },
          { id: 'ea3', type: 'erAttr', position: { x: 797, y: 450 }, data: { label: 'name', kind: 'erAttr' } },
        ],
        edges: [
          { id: 'ee1', source: 'epk1', target: 'es' },
          { id: 'ee2', source: 'es', target: 'ea1' },
          { id: 'ee2b', source: 'es', target: 'ea1b' },
          { id: 'ee3', source: 'es', target: 'er1', label: 'M' },
          { id: 'ee4', source: 'er1', target: 'ec', label: 'N' },
          { id: 'ee5', source: 'epk2', target: 'ec' },
          { id: 'ee6', source: 'ec', target: 'ea2' },
          { id: 'ee7', source: 'ec', target: 'er2', label: 'N' },
          { id: 'ee8', source: 'er2', target: 'et', label: '1' },
          { id: 'ee9', source: 'epk3', target: 'et' },
          { id: 'ee10', source: 'et', target: 'ea3' },
        ],
      };
  }
}

export interface DiagramCheckResult {
  passed: boolean;
  summary: string;
  items: Array<{ ok: boolean; message: string }>;
}

export function checkDiagramValidity(
  diagramId: DiagramId,
  nodes: Node[],
  edges: Edge[]
): DiagramCheckResult {
  const items: Array<{ ok: boolean; message: string }> = [];

  if (nodes.length === 0) {
    return {
      passed: false,
      summary: 'Your canvas is currently blank. Drag shapes from the left palette to begin!',
      items: [{ ok: false, message: 'Add at least 2 shapes onto the canvas first.' }],
    };
  }

  if (diagramId === 'use-case') {
    const boundaries = nodes.filter((n) => n.type === 'boundary');
    const actors = nodes.filter((n) => n.type === 'actor');
    const useCases = nodes.filter((n) => n.type === 'usecase');

    items.push({
      ok: boundaries.length >= 1,
      message:
        boundaries.length >= 1
          ? 'System Boundary box is present.'
          : 'Add a System Box rectangle to show what belongs inside your software.',
    });
    items.push({
      ok: actors.length >= 1,
      message:
        actors.length >= 1
          ? `You have ${actors.length} external Actor(s). Keep them outside the System Box.`
          : 'Add at least one Actor stick figure outside the boundary.',
    });
    items.push({
      ok: useCases.length >= 2,
      message:
        useCases.length >= 2
          ? `You placed ${useCases.length} Use Case ovals.`
          : 'Add at least 2 Use Case ovals (Verb + Noun goals) inside the System Box.',
    });
    items.push({
      ok: edges.length >= 1,
      message:
        edges.length >= 1
          ? 'Actors and Use Cases are connected.'
          : 'Drag from an Actor handle to a Use Case oval to connect them.',
    });
  } else if (diagramId === 'class') {
    const classes = nodes.filter((n) => n.type === 'umlClass');
    items.push({
      ok: classes.length >= 2,
      message:
        classes.length >= 2
          ? `You have ${classes.length} Class boxes.`
          : 'Add at least 2 Class boxes so you can model relationships.',
    });
    items.push({
      ok: edges.length >= 1,
      message:
        edges.length >= 1
          ? 'Classes are connected with relationships.'
          : 'Connect at least 2 classes (Association or Inheritance).',
    });
  } else if (diagramId === 'activity') {
    const starts = nodes.filter((n) => n.type === 'actStart');
    const ends = nodes.filter((n) => n.type === 'actEnd');
    const actions = nodes.filter((n) => n.type === 'actAction');
    items.push({
      ok: starts.length >= 1,
      message: starts.length >= 1 ? 'Start dot is present.' : 'Add a solid black Start Dot where the flow begins.',
    });
    items.push({
      ok: actions.length >= 2,
      message: actions.length >= 2 ? `You have ${actions.length} Action steps.` : 'Add at least 2 Action steps.',
    });
    items.push({
      ok: ends.length >= 1,
      message: ends.length >= 1 ? 'End bullseye node is present.' : 'Add an End Node (bullseye) where the flow finishes.',
    });
    items.push({
      ok: edges.length >= 2,
      message: edges.length >= 2 ? 'Steps are connected in sequence.' : 'Connect your Start -> Actions -> End with arrows.',
    });
  } else if (diagramId === 'sequence') {
    const lifelines = nodes.filter((n) => n.type === 'seqLifeline');
    items.push({
      ok: lifelines.length >= 2,
      message:
        lifelines.length >= 2
          ? `You placed ${lifelines.length} participant Lifelines.`
          : 'Add at least 2 Lifelines (e.g., User and Server) across the top.',
    });
    items.push({
      ok: edges.length >= 1,
      message:
        edges.length >= 1
          ? `You have ${edges.length} message arrow(s) between lifelines.`
          : 'Connect one Lifeline to another to send a message.',
    });
  } else if (diagramId === 'er') {
    const entities = nodes.filter((n) => n.type === 'erEntity');
    const pks = nodes.filter((n) => n.type === 'erPk');
    const rels = nodes.filter((n) => n.type === 'erRel');
    items.push({
      ok: entities.length >= 2,
      message: entities.length >= 2 ? `You have ${entities.length} Entities.` : 'Add at least 2 Entity rectangles.',
    });
    items.push({
      ok: pks.length >= 1,
      message: pks.length >= 1 ? 'Primary Key (underlined) is included.' : 'Add an underlined Primary Key oval and link it to an Entity.',
    });
    items.push({
      ok: rels.length >= 1 && edges.length >= 2,
      message:
        rels.length >= 1 && edges.length >= 2
          ? 'Entities are linked through a Relationship diamond.'
          : 'Place a Relationship diamond between two Entities and connect both sides.',
    });
  }

  const passed = items.every((i) => i.ok);
  return {
    passed,
    summary: passed
      ? 'Great job! Your diagram includes all essential building blocks and connections.'
      : 'Almost there—review the checklist below to complete your diagram:',
    items,
  };
}
