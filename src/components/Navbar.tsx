import React from 'react';
import {
  BookOpen,
  CheckSquare,
  FileText,
  Layers,
  PenTool,
  Search,
} from 'lucide-react';
import { useProgress } from '@/src/context/ProgressContext';
import { cn } from '@/src/lib/utils';

export type AppView =
  | { type: 'home' }
  | { type: 'diagram'; id: 'use-case' | 'class' | 'activity' | 'sequence' | 'er' }
  | { type: 'playground'; initialDiagram?: 'use-case' | 'class' | 'activity' | 'sequence' | 'er' }
  | { type: 'quiz' }
  | { type: 'cheatsheet' }
  | { type: 'glossary' };

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenSearch,
}) => {
  const { completionPercent } = useProgress();
  const radius = 12;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (completionPercent / 100) * circumference;

  const isMac =
    typeof navigator !== 'undefined' &&
    /Mac|iPod|iPhone|iPad/.test(navigator.platform);

  const navLinks: Array<{
    key: string;
    label: string;
    active: boolean;
    onClick: () => void;
    icon: React.ReactNode;
  }> = [
    {
      key: 'diagrams',
      label: 'Diagrams',
      active: currentView.type === 'home' || currentView.type === 'diagram',
      onClick: () => onNavigate({ type: 'home' }),
      icon: <Layers className="w-4 h-4" />,
    },
    {
      key: 'playground',
      label: 'Playground',
      active: currentView.type === 'playground',
      onClick: () => onNavigate({ type: 'playground' }),
      icon: <PenTool className="w-4 h-4" />,
    },
    {
      key: 'quiz',
      label: 'Quiz',
      active: currentView.type === 'quiz',
      onClick: () => onNavigate({ type: 'quiz' }),
      icon: <CheckSquare className="w-4 h-4" />,
    },
    {
      key: 'cheatsheet',
      label: 'Cheatsheet',
      active: currentView.type === 'cheatsheet',
      onClick: () => onNavigate({ type: 'cheatsheet' }),
      icon: <FileText className="w-4 h-4" />,
    },
    {
      key: 'glossary',
      label: 'Glossary',
      active: currentView.type === 'glossary',
      onClick: () => onNavigate({ type: 'glossary' }),
      icon: <BookOpen className="w-4 h-4" />,
    },
  ];

  return (
    <>
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-black bg-white">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="font-['Space_Grotesk'] text-[20px] font-bold tracking-tight text-black whitespace-nowrap shrink-0 cursor-pointer"
          >
            ModelCraft
          </button>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <button
                key={link.key}
                type="button"
                onClick={link.onClick}
                className={cn(
                  'relative py-1 text-[15px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-opacity',
                  link.active
                    ? 'text-black font-semibold underline decoration-2 underline-offset-8'
                    : 'text-black hover:underline underline-offset-8'
                )}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Search + Progress Ring */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Open search (Ctrl or Cmd + K)"
              className="inline-flex h-10 items-center gap-2 rounded-[14px] border-[1.5px] border-black bg-white px-3 text-[13px] font-medium text-black hover:bg-black hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden lg:inline font-mono text-[11px] opacity-80">
                {isMac ? '⌘K' : 'Ctrl+K'}
              </kbd>
            </button>

            <div
              className="inline-flex items-center gap-2"
              title={`Overall completion: ${completionPercent}%`}
              aria-label={`Overall completion: ${completionPercent}%`}
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                className="shrink-0"
                aria-hidden="true"
              >
                <circle
                  cx="16"
                  cy="16"
                  r={radius}
                  fill="none"
                  stroke="#000000"
                  strokeWidth="1.5"
                  strokeDasharray="2 3"
                />
                <circle
                  cx="16"
                  cy="16"
                  r={radius}
                  fill="none"
                  stroke="#000000"
                  strokeWidth="3"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  transform="rotate(-90 16 16)"
                />
                <text
                  x="16"
                  y="19"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill="#000000"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {completionPercent}
                </text>
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-black bg-white"
      >
        <div className="grid grid-cols-5 h-14">
          {navLinks.map((link) => (
            <button
              key={link.key}
              type="button"
              onClick={link.onClick}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer transition-colors',
                link.active
                  ? 'bg-black text-white'
                  : 'bg-white text-black hover:bg-black hover:text-white'
              )}
            >
              {link.icon}
              <span className="truncate max-w-full px-1">{link.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </>
  );
};
