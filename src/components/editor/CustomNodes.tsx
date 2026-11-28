import React from 'react';
import { Handle, NodeProps, Position } from '@xyflow/react';
import { cn } from '@/src/lib/utils';

type NodeData = {
  label?: string;
  attributes?: string;
  methods?: string;
  activePulse?: boolean;
};

const MultiHandles = () => (
  <>
    <Handle type="target" position={Position.Top} id="t-top" />
    <Handle type="target" position={Position.Left} id="t-left" />
    <Handle type="source" position={Position.Right} id="s-right" />
    <Handle type="source" position={Position.Bottom} id="s-bottom" />
  </>
);

export const ActorNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div
      className={cn(
        'w-[120px] flex flex-col items-center px-2 py-2 bg-white border-[1.5px] border-transparent rounded-[12px]',
        d.activePulse && 'border-black bg-black text-white'
      )}
    >
      <MultiHandles />
      <svg width="64" height="82" viewBox="0 0 64 82" fill="none">
        <circle cx="32" cy="18" r="14" stroke="currentColor" strokeWidth="2.2" />
        <line x1="32" y1="32" x2="32" y2="56" stroke="currentColor" strokeWidth="2.2" />
        <line x1="8" y1="42" x2="56" y2="42" stroke="currentColor" strokeWidth="2.2" />
        <line x1="32" y1="56" x2="14" y2="78" stroke="currentColor" strokeWidth="2.2" />
        <line x1="32" y1="56" x2="50" y2="78" stroke="currentColor" strokeWidth="2.2" />
      </svg>
      <span className="text-[16px] font-bold mt-1 whitespace-nowrap">
        {d.label || 'Actor'}
      </span>
    </div>
  );
};

export const UseCaseNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div
      className={cn(
        'w-[190px] h-[64px] px-4 rounded-full border-[2px] border-black bg-white text-black flex items-center justify-center text-center text-[15px] font-semibold',
        d.activePulse && 'bg-black text-white'
      )}
    >
      <MultiHandles />
      <span className="leading-tight">{d.label || 'Use Case'}</span>
    </div>
  );
};

export const BoundaryNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div className="w-full h-full rounded-[14px] border-[2px] border-black bg-white/60 pointer-events-auto">
      <div className="border-b-[1.5px] border-black py-2.5 px-4 text-center text-[18px] font-bold font-['Space_Grotesk'] bg-white rounded-t-[12px]">
        {d.label || 'System Boundary'}
      </div>
    </div>
  );
};

export const UmlClassNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  const attrs = (d.attributes ?? '-id: int').split('\n').filter(Boolean);
  const methods = (d.methods ?? '+run()').split('\n').filter(Boolean);
  return (
    <div
      className={cn(
        'min-w-[215px] border-[2px] border-black bg-white text-black',
        d.activePulse && 'ring-4 ring-black'
      )}
    >
      <MultiHandles />
      <div className="border-b-[1.5px] border-black px-4 py-2 text-center font-bold text-[16px] bg-black text-white">
        {d.label || 'ClassName'}
      </div>
      <div className="border-b-[1.5px] border-black px-4 py-2.5 font-mono text-[14px] space-y-0.5">
        {attrs.map((a, idx) => (
          <div key={idx}>{a}</div>
        ))}
      </div>
      <div className="px-4 py-2.5 font-mono text-[14px] space-y-0.5">
        {methods.map((m, idx) => (
          <div key={idx}>{m}</div>
        ))}
      </div>
    </div>
  );
};

export const ActStartNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div
      className={cn(
        'w-8 h-8 rounded-full bg-black border-2 border-black flex items-center justify-center',
        d.activePulse && 'ring-4 ring-black ring-offset-2'
      )}
      title="Start Node"
    >
      <MultiHandles />
    </div>
  );
};

export const ActEndNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div
      className={cn(
        'w-9 h-9 rounded-full bg-white border-[2.5px] border-black flex items-center justify-center',
        d.activePulse && 'ring-4 ring-black ring-offset-2'
      )}
      title="End Node"
    >
      <MultiHandles />
      <div className="w-4 h-4 rounded-full bg-black" />
    </div>
  );
};

export const ActActionNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div
      className={cn(
        'min-w-[150px] px-5 py-2.5 rounded-[14px] border-[2px] border-black text-center text-[15px] font-semibold transition-colors',
        d.activePulse ? 'bg-black text-white' : 'bg-white text-black'
      )}
    >
      <MultiHandles />
      {d.label || 'Action'}
    </div>
  );
};

export const ActDecisionNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div className="relative w-[154px] h-[82px] flex items-center justify-center">
      <MultiHandles />
      <svg viewBox="0 0 154 82" className="absolute inset-0 w-full h-full" fill="none">
        <polygon
          points="77,2 152,41 77,80 2,41"
          fill={d.activePulse ? '#000000' : '#FFFFFF'}
          stroke="#000000"
          strokeWidth="2.2"
        />
      </svg>
      <span
        className={cn(
          'relative z-10 text-[15px] font-bold text-center px-5',
          d.activePulse ? 'text-white' : 'text-black'
        )}
      >
        {d.label || 'Condition?'}
      </span>
    </div>
  );
};

export const ActForkNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div
      className={cn(
        'w-[260px] h-[10px] rounded-[2px] bg-black',
        d.activePulse && 'ring-4 ring-black ring-offset-2'
      )}
      title={d.label || 'Fork / Join Bar'}
    >
      <MultiHandles />
    </div>
  );
};

export const SeqLifelineNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div className="flex flex-col items-center">
      <MultiHandles />
      <div
        className={cn(
          'min-w-[140px] px-5 py-2.5 border-[2px] border-black rounded-[8px] text-center text-[16px] font-bold transition-colors',
          d.activePulse ? 'bg-black text-white' : 'bg-white text-black'
        )}
      >
        {d.label || 'Participant'}
      </div>
      <div className="w-0 h-[360px] border-l-[2px] border-dashed border-black" />
    </div>
  );
};

export const SeqAltNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div
      className={cn(
        'min-w-[340px] border-[2px] border-black bg-white p-4 rounded-[8px]',
        d.activePulse && 'bg-black text-white'
      )}
    >
      <MultiHandles />
      <div className="font-mono text-[14px] font-bold">{d.label || 'alt [valid] / [else]'}</div>
    </div>
  );
};

export const ErEntityNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div
      className={cn(
        'min-w-[145px] px-5 py-4 border-[2px] border-black text-center text-[16px] font-bold',
        d.activePulse ? 'bg-black text-white' : 'bg-white text-black'
      )}
    >
      <MultiHandles />
      {d.label || 'Entity'}
    </div>
  );
};

export const ErAttrNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div className="min-w-[116px] px-5 py-2.5 rounded-full border-[2px] border-black bg-white text-black text-center font-mono text-[15px]">
      <MultiHandles />
      {d.label || 'attribute'}
    </div>
  );
};

export const ErPkNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div className="min-w-[138px] px-5 py-2.5 rounded-full border-[2px] border-black bg-white text-black text-center font-mono text-[15px] font-bold underline">
      <MultiHandles />
      {d.label || 'id'}
    </div>
  );
};

export const ErRelNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as NodeData;
  return (
    <div className="relative w-[132px] h-[76px] flex items-center justify-center">
      <MultiHandles />
      <svg viewBox="0 0 132 76" className="absolute inset-0 w-full h-full" fill="none">
        <polygon points="66,2 130,38 66,74 2,38" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      </svg>
      <span className="relative z-10 text-[15px] font-bold text-black text-center px-4">
        {d.label || 'Relates'}
      </span>
    </div>
  );
};

export const CUSTOM_NODE_TYPES = {
  actor: ActorNode,
  usecase: UseCaseNode,
  boundary: BoundaryNode,
  umlClass: UmlClassNode,
  actStart: ActStartNode,
  actEnd: ActEndNode,
  actAction: ActActionNode,
  actDecision: ActDecisionNode,
  actFork: ActForkNode,
  seqLifeline: SeqLifelineNode,
  seqAlt: SeqAltNode,
  erEntity: ErEntityNode,
  erAttr: ErAttrNode,
  erPk: ErPkNode,
  erRel: ErRelNode,
};
