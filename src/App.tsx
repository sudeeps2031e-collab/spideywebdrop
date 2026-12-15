/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PROGRAMS, type ProgramFile } from './data/programs';
import { filterPrograms } from './utils/programSearch';
import { copyTextToClipboard } from './utils/clipboard';
import { TopBar } from './components/TopBar';
import { ProgramSidebar } from './components/ProgramSidebar';
import { CodeViewer, type ViewerTab } from './components/CodeViewer';

export default function App() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(PROGRAMS[0].id);
  const [activeTab, setActiveTab] = useState<ViewerTab>('code');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const matches = useMemo(() => filterPrograms(PROGRAMS, query), [query]);

  // Keep the active program synced if search narrows to a different subset
  const activeProgram = useMemo<ProgramFile>(() => {
    const selectedInMatches = matches.find((m) => m.program.id === selectedId);
    if (selectedInMatches) return selectedInMatches.program;
    if (matches.length > 0) return matches[0].program;
    return PROGRAMS.find((p) => p.id === selectedId) ?? PROGRAMS[0];
  }, [matches, selectedId]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyProgram = useCallback(async (program: ProgramFile) => {
    const success = await copyTextToClipboard(program.code);
    if (success) {
      setCopiedId(program.id);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
      }, 2200);
    }
  }, []);

  const handleSelectProgram = useCallback((program: ProgramFile) => {
    setSelectedId(program.id);
  }, []);

  const handleClearSearch = useCallback(() => {
    setQuery('');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        query={query}
        onQueryChange={setQuery}
        activeProgram={activeProgram}
        isActiveCopied={copiedId === activeProgram.id}
        onCopyActive={() => handleCopyProgram(activeProgram)}
      />

      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        <ProgramSidebar
          matches={matches}
          totalCount={PROGRAMS.length}
          query={query}
          activeId={activeProgram.id}
          copiedId={copiedId}
          onSelect={handleSelectProgram}
          onCopy={handleCopyProgram}
          onClearSearch={handleClearSearch}
        />

        <CodeViewer
          program={activeProgram}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isCopied={copiedId === activeProgram.id}
          onCopy={() => handleCopyProgram(activeProgram)}
          highlightQuery={query}
        />
      </div>

      <div role="status" aria-live="polite" className="sr-only">
        {copiedId
          ? `Copied code for Program ${
              PROGRAMS.find((p) => p.id === copiedId)?.programNumber ?? ''
            } to clipboard`
          : ''}
      </div>
    </div>
  );
}
