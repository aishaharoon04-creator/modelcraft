/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ProgressProvider } from '@/src/context/ProgressContext';
import { AppView, Navbar } from '@/src/components/Navbar';
import { CommandPalette } from '@/src/components/CommandPalette';
import { HomePage } from '@/src/pages/HomePage';
import { DiagramPage } from '@/src/pages/DiagramPage';
import { PlaygroundPage } from '@/src/pages/PlaygroundPage';
import { QuizPage } from '@/src/pages/QuizPage';
import { CheatsheetPage } from '@/src/pages/CheatsheetPage';
import { GlossaryPage } from '@/src/pages/GlossaryPage';
import { DIAGRAMS, DIAGRAM_ORDER } from '@/src/data/diagrams';

function ModelCraftShell() {
  const prefersReducedMotion = useReducedMotion();
  const [view, setView] = useState<AppView>({ type: 'home' });
  const [searchOpen, setSearchOpen] = useState(false);

  const navigate = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const viewKey =
      view.type === 'diagram'
        ? `${DIAGRAMS[view.id].name} — ModelCraft`
        : view.type === 'playground'
          ? 'Playground — ModelCraft'
          : view.type === 'quiz'
            ? 'Quiz — ModelCraft'
            : view.type === 'cheatsheet'
              ? 'Cheatsheets — ModelCraft'
              : view.type === 'glossary'
                ? 'Glossary — ModelCraft'
                : 'ModelCraft — Software Engineering System Modeling';
    document.title = viewKey;
  }, [view]);

  const viewKey =
    view.type === 'diagram'
      ? `diagram-${view.id}`
      : view.type === 'playground'
        ? `playground-${view.initialDiagram ?? 'default'}`
        : view.type;

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <Navbar
        currentView={view}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={viewKey}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {view.type === 'home' && <HomePage onNavigate={navigate} />}
            {view.type === 'diagram' && (
              <DiagramPage diagramId={view.id} onNavigate={navigate} />
            )}
            {view.type === 'playground' && (
              <PlaygroundPage
                initialDiagram={view.initialDiagram}
                onNavigate={navigate}
              />
            )}
            {view.type === 'quiz' && <QuizPage />}
            {view.type === 'cheatsheet' && (
              <CheatsheetPage onNavigate={navigate} />
            )}
            {view.type === 'glossary' && <GlossaryPage onNavigate={navigate} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-black bg-white pb-20 md:pb-8 pt-8 px-4 sm:px-6">
        <div className="mx-auto max-w-[1360px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-['Space_Grotesk'] text-[18px] font-bold">
              ModelCraft
            </div>
            <p className="text-[14px] mt-1">
              Visual Software Engineering System Modeling for BS students.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium">
            {DIAGRAM_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate({ type: 'diagram', id })}
                className="hover:underline underline-offset-4 cursor-pointer"
              >
                {DIAGRAMS[id].shortName}
              </button>
            ))}
            <button
              type="button"
              onClick={() => navigate({ type: 'playground' })}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Playground
            </button>
            <button
              type="button"
              onClick={() => navigate({ type: 'quiz' })}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Quiz
            </button>
            <button
              type="button"
              onClick={() => navigate({ type: 'cheatsheet' })}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Cheatsheet
            </button>
            <button
              type="button"
              onClick={() => navigate({ type: 'glossary' })}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Glossary
            </button>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={searchOpen}
        onOpenChange={setSearchOpen}
        onNavigate={navigate}
      />
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <ModelCraftShell />
    </ProgressProvider>
  );
}
