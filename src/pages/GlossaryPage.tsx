import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { GLOSSARY_ITEMS } from '@/src/data/glossary';
import { DIAGRAMS, DIAGRAM_ORDER } from '@/src/data/diagrams';
import { DiagramId } from '@/src/types/modelcraft';
import { AppView } from '@/src/components/Navbar';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/src/components/ui/tooltip';
import { cn } from '@/src/lib/utils';

interface GlossaryPageProps {
  onNavigate: (view: AppView) => void;
}

export const GlossaryPage: React.FC<GlossaryPageProps> = ({ onNavigate }) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'general' | DiagramId>('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((item) => {
      const matchCat = filter === 'all' || item.diagramId === filter;
      const matchQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.shortDef.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [search, filter]);

  return (
    <TooltipProvider delayDuration={150}>
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 pt-8 pb-24 space-y-8">
        <div className="border-b border-black pb-6">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-wider mb-1">
            Quick Definitions
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Modeling Glossary
          </h1>
          <p className="mt-2 text-[17px]">
            Plain-English definitions for every symbol and Software Engineering term. Hover any term card for quick recall.
          </p>
        </div>

        {/* Search + Category Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative w-full md:max-w-md">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search terms (e.g., Multiplicity, Fork, Lifeline)..."
              className="w-full rounded-[14px] border-[1.5px] border-black bg-white pl-11 pr-4 py-2.5 text-[15px]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={cn(
                'rounded-[12px] border-[1.5px] border-black px-3 py-1.5 text-[13px] font-semibold cursor-pointer transition-colors',
                filter === 'all'
                  ? 'bg-black text-white'
                  : 'bg-white text-black hover:bg-black hover:text-white'
              )}
            >
              All ({GLOSSARY_ITEMS.length})
            </button>
            {DIAGRAM_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                className={cn(
                  'rounded-[12px] border-[1.5px] border-black px-3 py-1.5 text-[13px] font-semibold cursor-pointer transition-colors',
                  filter === id
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-black hover:text-white'
                )}
              >
                {DIAGRAMS[id].shortName}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setFilter('general')}
              className={cn(
                'rounded-[12px] border-[1.5px] border-black px-3 py-1.5 text-[13px] font-semibold cursor-pointer transition-colors',
                filter === 'general'
                  ? 'bg-black text-white'
                  : 'bg-white text-black hover:bg-black hover:text-white'
              )}
            >
              General
            </button>
          </div>
        </div>

        {/* Glossary Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-[20px] border-[1.5px] border-dashed border-black p-12 text-center">
            <p className="font-bold text-[18px]">No terms match "{search}"</p>
            <p className="text-[15px] mt-1">Try searching for Actor, Visibility, Swimlane, or Primary Key.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <div className="rounded-[20px] border-[1.5px] border-black bg-white p-6 flex flex-col justify-between gap-4 hover:shadow-[4px_4px_0px_#000000] transition-shadow">
                    <div className="space-y-2.5">
                      <div className="font-mono text-[12px] font-bold uppercase tracking-wider">
                        {item.diagramId === 'general'
                          ? 'General SE'
                          : DIAGRAMS[item.diagramId].name}
                      </div>
                      <h2 className="text-[20px] font-bold leading-snug">
                        {item.term}
                      </h2>
                      <p className="text-[15.5px] leading-relaxed">
                        {item.shortDef}
                      </p>
                    </div>

                    <div className="border-t border-black pt-3 flex items-center justify-between gap-2 text-[13px]">
                      <span className="font-mono truncate">
                        e.g., {item.example}
                      </span>
                      {item.diagramId !== 'general' && (
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({
                              type: 'diagram',
                              id: item.diagramId as DiagramId,
                            })
                          }
                          className="inline-flex items-center gap-1 font-bold underline underline-offset-4 shrink-0 cursor-pointer"
                        >
                          Guide <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <strong>{item.term}:</strong> {item.shortDef}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        )}
      </div>
    </TooltipProvider>
  );
};
