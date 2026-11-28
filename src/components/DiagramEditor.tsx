import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  addEdge,
  Background,
  BackgroundVariant,
  Connection,
  Controls,
  Edge,
  Node,
  ReactFlow,
  ReactFlowInstance,
  useEdgesState,
  useNodesState,
} from '@xyflow/react';
import { toPng, toSvg } from 'html-to-image';
import {
  Check,
  CheckCircle2,
  Code2,
  Download,
  Edit3,
  Eye,
  HelpCircle,
  Maximize2,
  Play,
  Plus,
  Redo2,
  RotateCcw,
  Square,
  Table2,
  Trash2,
  Undo2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { DiagramId } from '@/src/types/modelcraft';
import { DIAGRAMS } from '@/src/data/diagrams';
import { CUSTOM_NODE_TYPES } from '@/src/components/editor/CustomNodes';
import {
  checkDiagramValidity,
  DiagramCheckResult,
  EDGE_PRESETS,
  getExampleGraph,
  PALETTE_BY_DIAGRAM,
  PaletteItem,
} from '@/src/components/editor/diagramPresets';
import {
  generateJavaAndPython,
  generateSqlFromEr,
} from '@/src/components/editor/codeGenerators';
import { StaticExampleSvg } from '@/src/components/StaticExampleSvg';
import { Button } from '@/src/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/src/components/ui/tooltip';
import { useProgress } from '@/src/context/ProgressContext';
import { cn } from '@/src/lib/utils';

interface DiagramEditorProps {
  diagramId: DiagramId;
  storagePrefix?: string;
  heightClass?: string;
  defaultBlank?: boolean;
}

interface HistorySnapshot {
  nodes: Node[];
  edges: Edge[];
}

export const DiagramEditor: React.FC<DiagramEditorProps> = ({
  diagramId,
  storagePrefix = 'modelcraft_editor_v2',
  heightClass = 'h-[580px]',
  defaultBlank = true,
}) => {
  const { markExportUsed } = useProgress();
  const storageKey = `${storagePrefix}_${diagramId}`;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [rfInstance, setRfInstance] = useState<ReactFlowInstance | null>(null);

  const loadInitialGraph = useCallback((): { nodes: Node[]; edges: Edge[] } => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.nodes) && Array.isArray(parsed.edges)) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return defaultBlank ? { nodes: [], edges: [] } : getExampleGraph(diagramId);
  }, [diagramId, storageKey, defaultBlank]);

  const initial = loadInitialGraph();
  const [nodes, setNodes, onNodesChange] = useNodesState(initial.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initial.edges);

  const [history, setHistory] = useState<HistorySnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<HistorySnapshot[]>([]);
  const [selectedEdgePreset, setSelectedEdgePreset] = useState(
    EDGE_PRESETS[diagramId][0].id
  );
  const [showHint, setShowHint] = useState(false);
  const [showReferenceOverlay, setShowReferenceOverlay] = useState(false);
  const [checkResult, setCheckResult] = useState<DiagramCheckResult | null>(null);

  // Inline Edit Modal State
  const [editingNode, setEditingNode] = useState<Node | null>(null);
  const [editLabel, setEditLabel] = useState('');
  const [editAttrs, setEditAttrs] = useState('');
  const [editMethods, setEditMethods] = useState('');

  const [editingEdge, setEditingEdge] = useState<Edge | null>(null);
  const [editEdgeLabel, setEditEdgeLabel] = useState('');

  // Code / SQL Modal State
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [codeLang, setCodeLang] = useState<'java' | 'python'>('java');
  const [sqlModalOpen, setSqlModalOpen] = useState(false);

  // Play Animation (Activity / Sequence)
  const [isPlaying, setIsPlaying] = useState(false);

  // Reload graph when switching diagramId
  useEffect(() => {
    const next = loadInitialGraph();
    setNodes(next.nodes);
    setEdges(next.edges);
    setHistory([]);
    setRedoStack([]);
    setSelectedEdgePreset(EDGE_PRESETS[diagramId][0].id);
    setIsPlaying(false);
    setShowHint(false);
    setShowReferenceOverlay(false);
    setCheckResult(null);
  }, [diagramId, loadInitialGraph, setNodes, setEdges]);

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ nodes, edges }));
    } catch {
      // ignore
    }
  }, [nodes, edges, storageKey]);

  const pushHistory = useCallback(() => {
    setHistory((prev) => [...prev.slice(-24), { nodes, edges }]);
    setRedoStack([]);
  }, [nodes, edges]);

  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setRedoStack((r) => [...r, { nodes, edges }]);
    setHistory((h) => h.slice(0, -1));
    setNodes(prev.nodes);
    setEdges(prev.edges);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setHistory((h) => [...h, { nodes, edges }]);
    setRedoStack((r) => r.slice(0, -1));
    setNodes(next.nodes);
    setEdges(next.edges);
  };

  const onConnect = useCallback(
    (connection: Connection) => {
      pushHistory();
      setCheckResult(null);
      const preset =
        EDGE_PRESETS[diagramId].find((p) => p.id === selectedEdgePreset) ??
        EDGE_PRESETS[diagramId][0];
      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            label: preset.edgeLabel || undefined,
            style: {
              stroke: '#000000',
              strokeWidth: 2,
              strokeDasharray: preset.dashed ? '6 5' : undefined,
            },
            markerEnd: preset.markerEnd
              ? { type: preset.markerEnd, color: '#000000' }
              : undefined,
          },
          eds
        )
      );
    },
    [diagramId, selectedEdgePreset, pushHistory, setEdges]
  );

  const addShapeAtPosition = (
    item: PaletteItem,
    position?: { x: number; y: number }
  ) => {
    pushHistory();
    setCheckResult(null);
    const id = `n-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const offset = (nodes.length % 5) * 32;
    const targetPos = position ?? { x: 180 + offset, y: 120 + offset };

    // If dropping a Use Case oval inside an existing System Boundary, attach as child!
    let parentId: string | undefined;
    let extent: 'parent' | undefined;
    let finalPos = targetPos;

    if (item.kind === 'usecase') {
      const boundary = nodes.find((n) => n.type === 'boundary');
      if (boundary) {
        const bw = Number(boundary.style?.width ?? 500);
        const bh = Number(boundary.style?.height ?? 520);
        const insideX =
          targetPos.x >= boundary.position.x &&
          targetPos.x <= boundary.position.x + bw - 190;
        const insideY =
          targetPos.y >= boundary.position.y + 40 &&
          targetPos.y <= boundary.position.y + bh - 64;
        if (insideX && insideY) {
          parentId = boundary.id;
          extent = 'parent';
          finalPos = {
            x: targetPos.x - boundary.position.x,
            y: targetPos.y - boundary.position.y,
          };
        }
      }
    }

    const newNode: Node = {
      id,
      type: item.kind,
      position: finalPos,
      data: { ...item.defaultData },
      ...(parentId ? { parentId, extent } : {}),
      ...(item.kind === 'boundary'
        ? { style: { width: 500, height: 520 }, zIndex: -1 }
        : {}),
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const onDragStart = (event: React.DragEvent, item: PaletteItem) => {
    event.dataTransfer.setData(
      'application/modelcraft-node',
      JSON.stringify(item)
    );
    event.dataTransfer.effectAllowed = 'move';
  };

  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  };

  const onDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const raw = event.dataTransfer.getData('application/modelcraft-node');
    if (!raw || !rfInstance) return;
    const item = JSON.parse(raw) as PaletteItem;
    const pos = rfInstance.screenToFlowPosition({
      x: event.clientX,
      y: event.clientY,
    });
    addShapeAtPosition(item, pos);
  };

  const openNodeEditor = (node: Node) => {
    setEditingNode(node);
    setEditLabel(String(node.data?.label ?? ''));
    setEditAttrs(String(node.data?.attributes ?? ''));
    setEditMethods(String(node.data?.methods ?? ''));
  };

  const saveNodeEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingNode) return;
    pushHistory();
    setNodes((nds) =>
      nds.map((n) =>
        n.id === editingNode.id
          ? {
              ...n,
              data: {
                ...n.data,
                label: editLabel,
                ...(editingNode.type === 'umlClass'
                  ? { attributes: editAttrs, methods: editMethods }
                  : {}),
              },
            }
          : n
      )
    );
    setEditingNode(null);
  };

  const saveEdgeEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEdge) return;
    pushHistory();
    setEdges((eds) =>
      eds.map((ed) =>
        ed.id === editingEdge.id
          ? { ...ed, label: editEdgeLabel || undefined }
          : ed
      )
    );
    setEditingEdge(null);
  };

  const handleEditSelected = () => {
    const selNode = nodes.find((n) => n.selected);
    if (selNode) {
      openNodeEditor(selNode);
      return;
    }
    const selEdge = edges.find((ed) => ed.selected);
    if (selEdge) {
      setEditingEdge(selEdge);
      setEditEdgeLabel(String(selEdge.label ?? ''));
    }
  };

  const handleDeleteSelected = () => {
    const hasSelNode = nodes.some((n) => n.selected);
    const hasSelEdge = edges.some((ed) => ed.selected);
    if (!hasSelNode && !hasSelEdge) return;
    pushHistory();
    setCheckResult(null);
    const deletedIds = new Set(nodes.filter((n) => n.selected).map((n) => n.id));
    setNodes((nds) =>
      nds.filter((n) => !n.selected && (!n.parentId || !deletedIds.has(n.parentId)))
    );
    setEdges((eds) => eds.filter((ed) => !ed.selected));
  };

  const handleLoadExample = () => {
    pushHistory();
    setCheckResult(null);
    const ex = getExampleGraph(diagramId);
    setNodes(ex.nodes);
    setEdges(ex.edges);
    setTimeout(() => rfInstance?.fitView({ padding: 0.14 }), 60);
  };

  const handleClear = () => {
    pushHistory();
    setCheckResult(null);
    setNodes([]);
    setEdges([]);
  };

  const handleCheckDiagram = () => {
    setCheckResult(checkDiagramValidity(diagramId, nodes, edges));
  };

  const handleExportPng = async () => {
    const target = wrapperRef.current?.querySelector('.react-flow') as HTMLElement | null;
    if (!target) return;
    try {
      const dataUrl = await toPng(target, {
        backgroundColor: '#FFFFFF',
        filter: (node) =>
          !node?.classList?.contains('react-flow__controls') &&
          !node?.classList?.contains('react-flow__panel'),
      });
      const a = document.createElement('a');
      a.download = `ModelCraft-${diagramId}.png`;
      a.href = dataUrl;
      a.click();
    } catch {
      // ignore
    }
  };

  const handleExportSvg = async () => {
    const target = wrapperRef.current?.querySelector('.react-flow') as HTMLElement | null;
    if (!target) return;
    try {
      const dataUrl = await toSvg(target, {
        backgroundColor: '#FFFFFF',
        filter: (node) =>
          !node?.classList?.contains('react-flow__controls') &&
          !node?.classList?.contains('react-flow__panel'),
      });
      const a = document.createElement('a');
      a.download = `ModelCraft-${diagramId}.svg`;
      a.href = dataUrl;
      a.click();
    } catch {
      // ignore
    }
  };

  // Play animation across current canvas nodes (Activity / Sequence)
  useEffect(() => {
    if (!isPlaying || nodes.length === 0) return;
    let idx = 0;
    const interval = window.setInterval(() => {
      const targetId = nodes[idx]?.id;
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          data: { ...n.data, activePulse: n.id === targetId },
        }))
      );
      idx++;
      if (idx >= nodes.length) {
        setTimeout(() => {
          setNodes((nds) =>
            nds.map((n) => ({ ...n, data: { ...n.data, activePulse: false } }))
          );
          setIsPlaying(false);
        }, 700);
        window.clearInterval(interval);
      }
    }, 750);

    return () => window.clearInterval(interval);
  }, [isPlaying, nodes.length, setNodes]);

  const palette = PALETTE_BY_DIAGRAM[diagramId];
  const edgePresets = EDGE_PRESETS[diagramId];
  const generatedCode = codeModalOpen
    ? generateJavaAndPython(nodes, edges)
    : { java: '', python: '' };
  const generatedSql = sqlModalOpen
    ? generateSqlFromEr(nodes, edges)
    : { tables: [], sql: '' };

  return (
    <TooltipProvider delayDuration={200}>
      <div className="rounded-[22px] border-[1.5px] border-black bg-white overflow-hidden">
        {/* Instruction Banner */}
        <div className="border-b border-black bg-black text-white px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-[13px] sm:text-[14px] font-semibold tracking-wide">
            1. Drag shapes &nbsp;·&nbsp; 2. Connect them &nbsp;·&nbsp; 3. Double-click to rename
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowReferenceOverlay((v) => !v)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-[10px] border border-white px-3 py-1 text-[12.5px] font-semibold cursor-pointer transition-colors',
                showReferenceOverlay
                  ? 'bg-white text-black'
                  : 'bg-black text-white hover:bg-white hover:text-black'
              )}
            >
              <Eye className="w-3.5 h-3.5" />
              {showReferenceOverlay
                ? 'Hide reference overlay'
                : 'Show finished example as reference'}
            </button>
          </div>
        </div>

        {/* Top Action Toolbar */}
        <div className="border-b border-black p-3 sm:p-4 space-y-3 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Connection Arrow Type */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[12px] font-bold uppercase tracking-wider mr-1">
                Connect as:
              </span>
              {edgePresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedEdgePreset(preset.id)}
                  className={cn(
                    'h-8 rounded-[10px] border-[1.5px] border-black px-2.5 text-[12px] font-mono font-semibold cursor-pointer transition-colors whitespace-nowrap',
                    selectedEdgePreset === preset.id
                      ? 'bg-black text-white'
                      : 'bg-white text-black hover:bg-black hover:text-white'
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Right Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" onClick={handleCheckDiagram}>
                <CheckCircle2 className="w-3.5 h-3.5" />
                Check my diagram
              </Button>
              <Button
                size="sm"
                variant={showHint ? 'default' : 'outline'}
                onClick={() => setShowHint((h) => !h)}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Show hint
              </Button>
              <Button size="sm" variant="outline" onClick={handleLoadExample}>
                <RotateCcw className="w-3.5 h-3.5" />
                Load example
              </Button>
              <Button size="sm" variant="outline" onClick={handleClear}>
                Clear
              </Button>
            </div>
          </div>

          {/* Secondary Toolbar: Edit, Delete, Undo/Redo, Zoom, Export, Generators */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/20">
            <div className="flex flex-wrap items-center gap-1.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button size="sm" variant="outline" onClick={handleEditSelected}>
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit text
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Or double-click any shape or connection line</TooltipContent>
              </Tooltip>

              <Button size="sm" variant="outline" onClick={handleDeleteSelected}>
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={handleUndo}
                disabled={history.length === 0}
                aria-label="Undo"
              >
                <Undo2 className="w-3.5 h-3.5" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleRedo}
                disabled={redoStack.length === 0}
                aria-label="Redo"
              >
                <Redo2 className="w-3.5 h-3.5" />
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={() => rfInstance?.zoomIn()}
                aria-label="Zoom in"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => rfInstance?.zoomOut()}
                aria-label="Zoom out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => rfInstance?.fitView({ padding: 0.14 })}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Fit
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {diagramId === 'class' && (
                <Button
                  size="sm"
                  onClick={() => {
                    markExportUsed();
                    setCodeModalOpen(true);
                  }}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Generate Java / Python
                </Button>
              )}

              {diagramId === 'er' && (
                <Button
                  size="sm"
                  onClick={() => {
                    markExportUsed();
                    setSqlModalOpen(true);
                  }}
                >
                  <Table2 className="w-3.5 h-3.5" />
                  Convert to Tables
                </Button>
              )}

              {(diagramId === 'activity' || diagramId === 'sequence') && (
                <Button
                  size="sm"
                  onClick={() => setIsPlaying((p) => !p)}
                  disabled={nodes.length === 0}
                >
                  {isPlaying ? (
                    <>
                      <Square className="w-3.5 h-3.5" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      Play animation
                    </>
                  )}
                </Button>
              )}

              <Button size="sm" variant="outline" onClick={handleExportPng}>
                <Download className="w-3.5 h-3.5" />
                PNG
              </Button>
              <Button size="sm" variant="outline" onClick={handleExportSvg}>
                <Download className="w-3.5 h-3.5" />
                SVG
              </Button>
            </div>
          </div>

          {showHint && (
            <div className="rounded-[12px] border border-black bg-white px-4 py-2.5 text-[14px]">
              <strong>Hint:</strong> {DIAGRAMS[diagramId].editorHint}
            </div>
          )}

          {checkResult && (
            <div
              className={cn(
                'rounded-[14px] border-[1.5px] border-black p-4',
                checkResult.passed ? 'bg-black text-white' : 'pattern-hatch p-2'
              )}
            >
              <div
                className={cn(
                  !checkResult.passed &&
                    'rounded-[10px] border border-black bg-white p-3.5 text-black'
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-bold text-[15px]">{checkResult.summary}</span>
                  <button
                    type="button"
                    onClick={() => setCheckResult(null)}
                    className="text-[12px] font-mono underline cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
                <ul className="space-y-1 text-[14px]">
                  {checkResult.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      {item.ok ? (
                        <Check className="w-4 h-4 shrink-0" />
                      ) : (
                        <X className="w-4 h-4 shrink-0" />
                      )}
                      <span>{item.message}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Main Workspace: Left Shape Palette + Interactive Canvas */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Palette */}
          <aside className="md:col-span-3 lg:col-span-2 border-b md:border-b-0 md:border-r border-black bg-white p-3 sm:p-4 space-y-2.5">
            <div className="font-mono text-[12px] font-bold uppercase tracking-wider">
              Shapes
            </div>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {palette.map((item) => (
                <Tooltip key={item.kind}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      draggable
                      onDragStart={(e) => onDragStart(e, item)}
                      onClick={() => addShapeAtPosition(item)}
                      className="w-full flex items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-black bg-white px-3.5 py-3 text-left text-[14px] font-bold text-black hover:bg-black hover:text-white transition-colors cursor-grab active:cursor-grabbing"
                    >
                      <span className="truncate">{item.label}</span>
                      <Plus className="w-4 h-4 shrink-0" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>{item.tooltip}</TooltipContent>
                </Tooltip>
              ))}
            </div>
            <p className="text-[12px] leading-snug pt-1 hidden md:block">
              Drag a shape onto the canvas or click to insert.
            </p>
          </aside>

          {/* Interactive React Flow Canvas */}
          <div
            ref={wrapperRef}
            className={cn('md:col-span-9 lg:col-span-10 w-full bg-white relative', heightClass)}
          >
            {/* Ghost Reference Overlay (Static Finished SVG behind canvas) */}
            {showReferenceOverlay && (
              <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center p-6 opacity-20">
                <StaticExampleSvg
                  diagramId={diagramId}
                  showCallouts={false}
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onInit={setRfInstance}
              onDragOver={onDragOver}
              onDrop={onDrop}
              onNodeDoubleClick={(_, node) => openNodeEditor(node)}
              onEdgeDoubleClick={(_, edge) => {
                setEditingEdge(edge);
                setEditEdgeLabel(String(edge.label ?? ''));
              }}
              nodeTypes={CUSTOM_NODE_TYPES}
              fitView
              fitViewOptions={{ padding: 0.14 }}
              deleteKeyCode={['Backspace', 'Delete']}
            >
              <Background
                variant={BackgroundVariant.Dots}
                gap={22}
                size={1.2}
                color="#000000"
              />
              <Controls showInteractive={false} />
            </ReactFlow>

            {nodes.length === 0 && !showReferenceOverlay && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
                <div className="rounded-[18px] border-[1.5px] border-dashed border-black bg-white px-6 py-5 text-center max-w-md">
                  <p className="font-bold text-[16px]">Start with a blank canvas</p>
                  <p className="text-[14px] mt-1">
                    Drag shapes from the left palette, connect their circle handles, or click{' '}
                    <strong>Show finished example as reference</strong> to trace.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer note */}
        <div className="border-t border-black px-4 py-2 text-[12.5px] font-mono flex flex-wrap items-center justify-between gap-2 bg-white">
          <span>Auto-saved to your browser · Drag from circle handles to connect shapes</span>
          <span>Double-click any shape or arrow to rename</span>
        </div>
      </div>

      {/* Inline Node Text Edit Dialog */}
      <Dialog open={Boolean(editingNode)} onOpenChange={(o) => !o && setEditingNode(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Shape Text</DialogTitle>
            <DialogDescription>
              Update the label
              {editingNode?.type === 'umlClass'
                ? ', attributes, and methods'
                : ''}
              .
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={saveNodeEdit} className="space-y-4">
            <div>
              <label className="block text-[14px] font-semibold mb-1.5">
                Name / Label
              </label>
              <input
                type="text"
                value={editLabel}
                onChange={(e) => setEditLabel(e.target.value)}
                className="w-full rounded-[12px] border-[1.5px] border-black px-3.5 py-2 text-[15px]"
                autoFocus
              />
            </div>
            {editingNode?.type === 'umlClass' && (
              <>
                <div>
                  <label className="block text-[14px] font-semibold mb-1.5">
                    Attributes (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editAttrs}
                    onChange={(e) => setEditAttrs(e.target.value)}
                    className="w-full rounded-[12px] border-[1.5px] border-black px-3.5 py-2 font-mono text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-semibold mb-1.5">
                    Methods (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editMethods}
                    onChange={(e) => setEditMethods(e.target.value)}
                    className="w-full rounded-[12px] border-[1.5px] border-black px-3.5 py-2 font-mono text-[13px]"
                  />
                </div>
              </>
            )}
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingNode(null)}
              >
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Inline Edge Label Edit Dialog */}
      <Dialog open={Boolean(editingEdge)} onOpenChange={(o) => !o && setEditingEdge(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Connection Label</DialogTitle>
            <DialogDescription>
              Set the multiplicity, guard condition, stereotype, or message name.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={saveEdgeEdit} className="space-y-4">
            <input
              type="text"
              value={editEdgeLabel}
              onChange={(e) => setEditEdgeLabel(e.target.value)}
              placeholder="e.g. <<include>>, 1 : 0..*, [yes]"
              className="w-full rounded-[12px] border-[1.5px] border-black px-3.5 py-2 font-mono text-[14px]"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingEdge(null)}
              >
                Cancel
              </Button>
              <Button type="submit">Save Label</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Java / Python Code Generator Modal */}
      <Dialog open={codeModalOpen} onOpenChange={setCodeModalOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Generated Code from Your Class Diagram</DialogTitle>
            <DialogDescription>
              Generated directly from the classes, visibility modifiers, and inheritance lines on your canvas.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={codeLang === 'java' ? 'default' : 'outline'}
              onClick={() => setCodeLang('java')}
            >
              Java
            </Button>
            <Button
              size="sm"
              variant={codeLang === 'python' ? 'default' : 'outline'}
              onClick={() => setCodeLang('python')}
            >
              Python
            </Button>
          </div>
          <pre className="max-h-[380px] overflow-auto rounded-[16px] border-[1.5px] border-black bg-black text-white p-4 font-mono text-[13px] leading-relaxed">
            {codeLang === 'java' ? generatedCode.java : generatedCode.python}
          </pre>
        </DialogContent>
      </Dialog>

      {/* ER to Relational Tables & SQL Modal */}
      <Dialog open={sqlModalOpen} onOpenChange={setSqlModalOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Converted Relational Tables & SQL</DialogTitle>
            <DialogDescription>
              Entities, Primary Keys, and 1:N / M:N relationships on your canvas converted into SQL CREATE TABLE statements.
            </DialogDescription>
          </DialogHeader>
          <div className="max-h-[420px] overflow-auto space-y-4">
            {generatedSql.tables.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {generatedSql.tables.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-[12px] border-[1.5px] border-black overflow-hidden"
                  >
                    <div className="bg-black text-white px-3 py-1.5 font-bold text-[13px]">
                      {t.name}
                    </div>
                    <div className="divide-y divide-black">
                      {t.columns.map((c) => (
                        <div
                          key={c.name}
                          className="flex justify-between px-3 py-1.5 font-mono text-[12px]"
                        >
                          <span>{c.name}</span>
                          <span className="font-bold">{c.constraints}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <pre className="rounded-[16px] border-[1.5px] border-black bg-black text-white p-4 font-mono text-[13px] leading-relaxed overflow-x-auto">
              {generatedSql.sql}
            </pre>
          </div>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  );
};
