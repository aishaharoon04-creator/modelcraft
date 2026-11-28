import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { DIAGRAMS, DIAGRAM_ORDER } from '@/src/data/diagrams';
import { DiagramId } from '@/src/types/modelcraft';
import { DiagramEditor } from '@/src/components/DiagramEditor';
import { AppView } from '@/src/components/Navbar';
import { Button } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';

interface PlaygroundPageProps {
  initialDiagram?: DiagramId;
  onNavigate: (view: AppView) => void;
}

export const PlaygroundPage: React.FC<PlaygroundPageProps> = ({
  initialDiagram = 'use-case',
  onNavigate,
}) => {
  const [activeId, setActiveId] = useState<DiagramId>(initialDiagram);

  return (
    <div className="mx-auto max-w-[1360px] px-4 sm:px-6 pt-8 pb-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black pb-6">
        <div>
          <p className="font-mono text-[12px] font-semibold uppercase tracking-wider mb-1">
            Interactive Modeling Studio
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Diagram Playground
          </h1>
          <p className="mt-1 text-[17px]">
            Build, connect, edit, animate, generate code/SQL, and export PNG or SVG.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => onNavigate({ type: 'diagram', id: activeId })}
        >
          <BookOpen className="w-4 h-4" />
          Open {DIAGRAMS[activeId].shortName} Guide
        </Button>
      </div>

      {/* Diagram Type Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        {DIAGRAM_ORDER.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveId(id)}
            className={cn(
              'rounded-[14px] border-[1.5px] border-black px-4 py-2 text-[15px] font-semibold cursor-pointer transition-colors whitespace-nowrap',
              activeId === id
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-black hover:text-white'
            )}
          >
            {DIAGRAMS[id].name}
          </button>
        ))}
      </div>

      <DiagramEditor
        diagramId={activeId}
        storagePrefix="modelcraft_playground_v2"
        heightClass="h-[600px]"
        defaultBlank={false}
      />
    </div>
  );
};
