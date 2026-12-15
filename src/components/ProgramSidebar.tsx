import { Check, Copy, Download } from 'lucide-react';
import type { ProgramFile } from '../data/programs';
import { getLineCount, type SearchMatch } from '../utils/programSearch';

interface ProgramSidebarProps {
  matches: SearchMatch[];
  totalCount: number;
  query: string;
  activeId: string;
  copiedId: string | null;
  onSelect: (program: ProgramFile) => void;
  onCopy: (program: ProgramFile) => void;
  onClearSearch: () => void;
}

export function ProgramSidebar({
  matches,
  totalCount,
  query,
  activeId,
  copiedId,
  onSelect,
  onCopy,
  onClearSearch,
}: ProgramSidebarProps) {
  return (
    <aside
      aria-label="Program files"
      className="w-full lg:w-84 xl:w-92 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col"
    >
      <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-2">
        <div className="text-xs font-medium text-slate-600 tabular-nums">
          {query.trim()
            ? `Showing ${matches.length} of ${totalCount} files`
            : `${totalCount} Lab Programs (7–12)`}
        </div>
        {query.trim() && (
          <button
            type="button"
            onClick={onClearSearch}
            className="text-xs font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
          >
            Reset filter
          </button>
        )}
      </div>

      {matches.length === 0 ? (
        <div
          data-testid="empty-search-state"
          className="p-6 text-center flex flex-col items-center justify-center gap-3"
        >
          <p className="text-sm font-medium text-slate-900">
            No files match &ldquo;{query}&rdquo;
          </p>
          <p className="text-xs text-slate-500 max-w-[24ch] leading-relaxed">
            Try a program number (7–12), a filename like pro 8 or program 8(2), or a topic like BST or DFS.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-1 h-9 px-4 rounded-lg text-xs font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            Clear search
          </button>
        </div>
      ) : (
        <nav
          aria-label="C Lab Program List"
          className="divide-y divide-slate-100 max-h-[34vh] overflow-y-auto lg:max-h-none lg:overflow-visible"
        >
          {matches.map(({ program, reason, codeLineMatch }) => {
            const isSelected = program.id === activeId;
            const isCopied = copiedId === program.id;
            const lineCount = getLineCount(program.code);

            return (
              <div
                key={program.id}
                data-testid={`program-item-${program.programNumber}`}
                className={`group flex items-start gap-2 px-4 py-3 lg:py-3.5 transition-colors ${
                  isSelected
                    ? 'bg-blue-50/80 ring-1 ring-inset ring-blue-200/80'
                    : 'bg-white hover:bg-slate-50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(program)}
                  aria-current={isSelected ? 'page' : undefined}
                  className="flex-1 min-w-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded"
                >
                  <div className="flex items-center gap-1.5 text-xs tabular-nums">
                    <span
                      className={`font-semibold ${
                        isSelected ? 'text-blue-700' : 'text-slate-900'
                      }`}
                    >
                      Program {String(program.programNumber).padStart(2, '0')}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono text-slate-500 truncate">
                      {program.originalFileName}
                    </span>
                  </div>

                  <div
                    className={`mt-1 text-sm font-semibold leading-snug ${
                      isSelected ? 'text-slate-950' : 'text-slate-800'
                    }`}
                  >
                    {program.title}
                  </div>

                  <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 tabular-nums">
                    <span className="truncate">{program.topic}</span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="whitespace-nowrap shrink-0">
                      {reason === 'code' && codeLineMatch
                        ? `Code match on line ${codeLineMatch}`
                        : `${lineCount} lines`}
                    </span>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0 pt-0.5">
                  <button
                    type="button"
                    onClick={() => onCopy(program)}
                    aria-label={`Copy code for Program ${program.programNumber}`}
                    title={`Copy Program ${program.programNumber} code`}
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                      isCopied
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/70'
                    }`}
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>

                  <a
                    href={program.pdfUrl}
                    download={program.downloadPdfName}
                    aria-label={`Download PDF for Program ${program.programNumber}`}
                    title={`Download ${program.originalFileName}`}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </nav>
      )}
    </aside>
  );
}
