import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, FileText, Layers, PenTool, Search } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import { DIAGRAMS, DIAGRAM_ORDER } from '@/src/data/diagrams';
import { GLOSSARY_ITEMS } from '@/src/data/glossary';
import { AppView } from '@/src/components/Navbar';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (view: AppView) => void;
}

interface SearchResult {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  action: () => void;
  icon: React.ReactNode;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const allItems = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [];

    DIAGRAM_ORDER.forEach((id) => {
      const d = DIAGRAMS[id];
      items.push({
        id: `diag-${id}`,
        category: 'Diagram Guide',
        title: d.name,
        subtitle: d.questionAnswered,
        icon: <Layers className="w-4 h-4 shrink-0" />,
        action: () => {
          onNavigate({ type: 'diagram', id });
          onOpenChange(false);
        },
      });
      items.push({
        id: `play-${id}`,
        category: 'Interactive Editor',
        title: `${d.shortName} Playground`,
        subtitle: `Build & export ${d.name} diagrams`,
        icon: <PenTool className="w-4 h-4 shrink-0" />,
        action: () => {
          onNavigate({ type: 'playground', initialDiagram: id });
          onOpenChange(false);
        },
      });
    });

    items.push({
      id: 'page-quiz',
      category: 'Practice',
      title: 'Mixed Final Quiz (20 Questions)',
      subtitle: 'Test all 5 diagrams, earn badges, review mistakes',
      icon: <FileText className="w-4 h-4 shrink-0" />,
      action: () => {
        onNavigate({ type: 'quiz' });
        onOpenChange(false);
      },
    });

    items.push({
      id: 'page-cheatsheet',
      category: 'Reference',
      title: 'Cheatsheets & SDLC Comparison',
      subtitle: 'Printable cards & PDF downloads for all 5 diagrams',
      icon: <FileText className="w-4 h-4 shrink-0" />,
      action: () => {
        onNavigate({ type: 'cheatsheet' });
        onOpenChange(false);
      },
    });

    GLOSSARY_ITEMS.forEach((g) => {
      items.push({
        id: `gloss-${g.id}`,
        category: 'Glossary',
        title: g.term,
        subtitle: g.shortDef,
        icon: <BookOpen className="w-4 h-4 shrink-0" />,
        action: () => {
          onNavigate({ type: 'glossary' });
          onOpenChange(false);
        },
      });
    });

    return items;
  }, [onNavigate, onOpenChange]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [allItems, query]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 overflow-hidden max-w-xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Search ModelCraft</DialogTitle>
          <DialogDescription>
            Jump to any diagram lesson, interactive playground, quiz, cheatsheet, or glossary term.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-3 border-b-[1.5px] border-black px-5 py-4 pr-14">
          <Search className="w-5 h-5 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search diagrams, symbols, glossary terms..."
            className="w-full bg-white text-[16px] text-black placeholder:text-black/50 focus:outline-none"
          />
        </div>

        <div className="max-h-[380px] overflow-y-auto p-3 space-y-1.5">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-[15px]">
              No matching topics found for "{query}".
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="w-full flex items-center justify-between gap-3 rounded-[14px] border-[1.5px] border-transparent px-4 py-3 text-left hover:border-black hover:bg-black hover:text-white transition-colors cursor-pointer group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-1">{item.icon}</div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[12px] font-mono opacity-80">
                      <span>{item.category}</span>
                    </div>
                    <div className="font-semibold text-[15px] truncate">
                      {item.title}
                    </div>
                    <div className="text-[13px] opacity-80 truncate">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
