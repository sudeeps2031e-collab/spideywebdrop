import { useEffect, useRef } from 'react';
import { Check, Copy, Search, X } from 'lucide-react';
import type { ProgramFile } from '../data/programs';

interface TopBarProps {
  query: string;
  onQueryChange: (next: string) => void;
  activeProgram: ProgramFile;
  isActiveCopied: boolean;
  onCopyActive: () => void;
}

export function TopBar({
  query,
  onQueryChange,
  activeProgram,
  isActiveCopied,
  onCopyActive,
}: TopBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-14 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
      <a
        href="#main-content"
        className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded"
      >
        C Lab Archive
      </a>

      <div
        role="search"
        className="relative flex-1 max-w-xl min-w-0"
      >
        <label htmlFor="program-search" className="sr-only">
          Search programs by number, filename, topic, or code
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
        />
        <input
          ref={inputRef}
          id="program-search"
          type="text"
          role="searchbox"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search programs 7–12, filenames (e.g. pro 8), or code..."
          autoComplete="off"
          className="w-full h-9 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              onQueryChange('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search query"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        ) : (
          <span
            aria-hidden="true"
            className="hidden sm:inline-block pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400"
          >
            /
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onCopyActive}
        aria-label={`Quick copy code for Program ${activeProgram.programNumber}`}
        className={`h-9 px-3.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
          isActiveCopied
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
            : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
        }`}
      >
        {isActiveCopied ? (
          <>
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
            <span className="hidden sm:inline">Copy Program {activeProgram.programNumber}</span>
            <span className="sm:hidden">Copy</span>
          </>
        )}
      </button>
    </header>
  );
}
