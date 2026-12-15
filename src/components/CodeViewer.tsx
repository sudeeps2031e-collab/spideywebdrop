import { useMemo } from 'react';
import { Check, Code2, Copy, Download, FileCode, FileText } from 'lucide-react';
import type { ProgramFile } from '../data/programs';
import { downloadTextFile } from '../utils/clipboard';
import {
  getLineCount,
  tokenizeCLine,
  type CodeTokenType,
} from '../utils/programSearch';

export type ViewerTab = 'code' | 'pdf';

interface CodeViewerProps {
  program: ProgramFile;
  activeTab: ViewerTab;
  onTabChange: (tab: ViewerTab) => void;
  isCopied: boolean;
  onCopy: () => void;
  highlightQuery: string;
}

const TOKEN_CLASSES: Record<CodeTokenType, string> = {
  preprocessor: 'text-violet-300',
  keyword: 'text-sky-300 font-medium',
  type: 'text-teal-300',
  string: 'text-amber-200',
  comment: 'text-slate-400 italic',
  number: 'text-emerald-300',
  plain: 'text-slate-100',
};

export function CodeViewer({
  program,
  activeTab,
  onTabChange,
  isCopied,
  onCopy,
  highlightQuery,
}: CodeViewerProps) {
  const lines = useMemo(() => program.code.split('\n'), [program.code]);
  const lineCount = getLineCount(program.code);
  const normalizedQuery = highlightQuery.trim().toLowerCase();

  return (
    <main
      id="main-content"
      className="flex-1 min-w-0 bg-slate-50 px-4 py-6 sm:px-8 sm:py-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="pb-5 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Program {String(program.programNumber).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-slate-600">
              {program.originalFileName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{program.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{lineCount} lines</span>
          </div>

          <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {program.title}
          </h1>

          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            {program.summary}
          </p>

          {program.mappingNote && (
            <p className="mt-2 text-xs font-medium text-slate-600">
              File order note: {program.mappingNote}.
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="File view mode"
              className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'code'}
                onClick={() => onTabChange('code')}
                className={`h-8 px-3 rounded-md text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  activeTab === 'code'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Source Code</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'pdf'}
                onClick={() => onTabChange('pdf')}
                className={`h-8 px-3 rounded-md text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  activeTab === 'pdf'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Original PDF</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onCopy}
                data-testid="viewer-copy-button"
                className={`h-10 px-4 rounded-lg text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isCopied
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copied Code</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>

              <a
                href={program.pdfUrl}
                download={program.downloadPdfName}
                data-testid="viewer-download-pdf"
                className="h-10 px-4 rounded-lg text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 bg-white text-slate-800 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Download className="w-4 h-4 shrink-0 text-slate-600" aria-hidden="true" />
                <span>Download PDF</span>
              </a>

              <button
                type="button"
                onClick={() => downloadTextFile(program.code, program.downloadCName)}
                data-testid="viewer-download-c"
                className="h-10 px-3.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <FileCode className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
                <span>Download .c</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6">
          {activeTab === 'code' ? (
            <section
              aria-label={`C source code for Program ${program.programNumber}`}
              className="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden"
            >
              <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-slate-300 truncate">
                  {program.downloadCName}
                </span>
                <span className="font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                  C Source · {lineCount} lines
                </span>
              </div>

              <div className="overflow-x-auto py-4">
                <pre
                  data-testid="code-block"
                  className="font-mono text-[13px] sm:text-[13.5px] leading-6 tracking-[0.01em] text-slate-100"
                >
                  <code>
                    {lines.map((line, index) => {
                      const lineNumber = index + 1;
                      const isSearchLineHit =
                        normalizedQuery.length >= 2 &&
                        line.toLowerCase().includes(normalizedQuery);
                      const tokens = tokenizeCLine(line);

                      return (
                        <div
                          key={lineNumber}
                          className={`flex px-4 ${
                            isSearchLineHit
                              ? 'bg-blue-500/20'
                              : 'hover:bg-slate-900/70'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="w-10 shrink-0 select-none text-right pr-4 text-slate-500 tabular-nums"
                          >
                            {lineNumber}
                          </span>
                          <span className="whitespace-pre flex-1">
                            {tokens.length === 0 ? (
                              ' '
                            ) : (
                              tokens.map((token, tokenIdx) => (
                                <span
                                  key={tokenIdx}
                                  className={TOKEN_CLASSES[token.type]}
                                >
                                  {token.value}
                                </span>
                              ))
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </code>
                </pre>
              </div>
            </section>
          ) : (
            <section
              aria-label={`Original PDF for Program ${program.programNumber}`}
              className="rounded-xl bg-white border border-slate-200 overflow-hidden"
            >
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-slate-700 truncate">
                  {program.originalFileName}
                </span>
                <a
                  href={program.pdfUrl}
                  download={program.downloadPdfName}
                  className="text-xs font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0"
                >
                  Save PDF copy
                </a>
              </div>
              <iframe
                data-testid="pdf-iframe"
                src={program.pdfUrl}
                title={`Original PDF for Program ${program.programNumber} (${program.originalFileName})`}
                className="w-full h-[72vh] min-h-[540px] bg-slate-100"
              />
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
