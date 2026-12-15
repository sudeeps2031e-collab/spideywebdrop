import type { ProgramFile } from '../data/programs';

export type MatchReason = 'number' | 'filename' | 'title' | 'topic' | 'code';

export interface SearchMatch {
  program: ProgramFile;
  reason: MatchReason;
  codeLineMatch?: number;
}

export function getLineCount(code: string): number {
  if (!code) return 0;
  return code.split('\n').length;
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/\s+/g, ' ').trim();
}

export function filterPrograms(
  programs: ProgramFile[],
  rawQuery: string
): SearchMatch[] {
  const query = normalize(rawQuery);
  if (!query) {
    return programs.map((program) => ({ program, reason: 'number' }));
  }

  const scored: Array<{ match: SearchMatch; score: number }> = [];

  for (const program of programs) {
    const numStr = String(program.programNumber);
    const primaryNumForms = [
      numStr,
      `0${numStr}`,
      `program ${numStr}`,
      `program${numStr}`,
      `prog ${numStr}`,
      `p${numStr}`,
      `#${numStr}`,
    ];
    const secondaryNumForms = [`pro ${numStr}`, `pro${numStr}`];

    const fileLower = normalize(program.originalFileName);
    const fileStem = fileLower.replace(/\.pdf$/, '');
    const fileCompact = fileLower.replace(/\s+/g, '');
    const fileStemCompact = fileStem.replace(/\s+/g, '');
    const queryCompact = query.replace(/\s+/g, '');
    const isExactNumeric = /^\d+$/.test(query);

    if (
      !isExactNumeric &&
      (fileLower === query ||
        fileStem === query ||
        fileCompact === queryCompact ||
        fileStemCompact === queryCompact)
    ) {
      scored.push({ match: { program, reason: 'filename' }, score: 110 });
      continue;
    }

    if (primaryNumForms.some((form) => form === query)) {
      scored.push({ match: { program, reason: 'number' }, score: 100 });
      continue;
    }

    if (
      !isExactNumeric &&
      (fileLower.includes(query) || fileCompact.includes(queryCompact))
    ) {
      scored.push({ match: { program, reason: 'filename' }, score: 95 });
      continue;
    }

    if (secondaryNumForms.some((form) => form === query)) {
      scored.push({ match: { program, reason: 'number' }, score: 90 });
      continue;
    }

    if (
      normalize(program.title).includes(query) ||
      normalize(program.shortTitle).includes(query)
    ) {
      scored.push({ match: { program, reason: 'title' }, score: 80 });
      continue;
    }

    if (
      normalize(program.topic).includes(query) ||
      normalize(program.summary).includes(query) ||
      program.keywords.some((kw) => normalize(kw).includes(query))
    ) {
      scored.push({ match: { program, reason: 'topic' }, score: 70 });
      continue;
    }

    if (
      [...primaryNumForms, ...secondaryNumForms].some((form) =>
        form.includes(query)
      )
    ) {
      scored.push({ match: { program, reason: 'number' }, score: 65 });
      continue;
    }

    // Fallback: search inside the C source code lines
    const lines = program.code.split('\n');
    const matchedLineIdx = lines.findIndex((line) =>
      line.toLowerCase().includes(query)
    );
    if (matchedLineIdx !== -1) {
      scored.push({
        match: {
          program,
          reason: 'code',
          codeLineMatch: matchedLineIdx + 1,
        },
        score: 50,
      });
    }
  }

  return scored
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.match.program.programNumber - b.match.program.programNumber;
    })
    .map((entry) => entry.match);
}

export type CodeTokenType =
  | 'preprocessor'
  | 'keyword'
  | 'type'
  | 'string'
  | 'comment'
  | 'number'
  | 'plain';

export interface CodeToken {
  type: CodeTokenType;
  value: string;
}

const C_KEYWORDS = new Set([
  'if',
  'else',
  'for',
  'while',
  'do',
  'switch',
  'case',
  'default',
  'break',
  'continue',
  'return',
  'sizeof',
  'typedef',
  'struct',
]);

const C_TYPES = new Set([
  'int',
  'char',
  'void',
  'float',
  'double',
  'long',
  'short',
  'unsigned',
  'signed',
  'const',
  'NULL',
]);

export function tokenizeCLine(line: string): CodeToken[] {
  const trimmedStart = line.trimStart();
  if (trimmedStart.startsWith('#')) {
    return [{ type: 'preprocessor', value: line }];
  }

  const tokens: CodeToken[] = [];
  let i = 0;

  while (i < line.length) {
    // Line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    // String or character literal
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\' && j + 1 < line.length) {
          j += 2;
        } else if (line[j] === quote) {
          j += 1;
          break;
        } else {
          j += 1;
        }
      }
      tokens.push({ type: 'string', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier / keyword / type
    if (/[A-Za-z_]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) {
        j += 1;
      }
      const word = line.slice(i, j);
      if (C_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', value: word });
      } else if (C_TYPES.has(word)) {
        tokens.push({ type: 'type', value: word });
      } else {
        tokens.push({ type: 'plain', value: word });
      }
      i = j;
      continue;
    }

    // Numeric literal
    if (/[0-9]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[0-9.]/.test(line[j])) {
        j += 1;
      }
      tokens.push({ type: 'number', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Plain character / punctuation / whitespace
    let j = i + 1;
    while (
      j < line.length &&
      !/[A-Za-z0-9_"'/]/.test(line[j])
    ) {
      j += 1;
    }
    tokens.push({ type: 'plain', value: line.slice(i, j) });
    i = j;
  }

  return tokens;
}
