import test from 'node:test';
import assert from 'node:assert/strict';
import { PROGRAMS } from '../data/programs';
import {
  filterPrograms,
  getLineCount,
  tokenizeCLine,
} from './programSearch';

test('catalog contains exactly the 6 requested programs ordered 7 to 12', () => {
  assert.equal(PROGRAMS.length, 6);
  assert.deepEqual(
    PROGRAMS.map((p) => p.programNumber),
    [7, 8, 9, 10, 11, 12]
  );
});

test('program 8(2).pdf is mapped to Program 8 and pro 8.pdf is mapped to Program 9', () => {
  const prog8 = PROGRAMS.find((p) => p.programNumber === 8);
  const prog9 = PROGRAMS.find((p) => p.programNumber === 9);

  assert.ok(prog8);
  assert.equal(prog8.originalFileName, 'program 8(2).pdf');
  assert.equal(prog8.pdfUrl, '/assets/aistudio/program_8__2__af520e18.pdf');
  assert.match(prog8.code, /struct node/);

  assert.ok(prog9);
  assert.equal(prog9.originalFileName, 'pro 8.pdf');
  assert.equal(prog9.pdfUrl, '/assets/aistudio/pro_8_12d580d5.pdf');
  assert.match(prog9.code, /Machine Part Management System/);
});

test('search finds exact program numbers, original filenames, topics, and code', () => {
  assert.equal(filterPrograms(PROGRAMS, '').length, 6);

  const byNum8 = filterPrograms(PROGRAMS, '8');
  assert.equal(byNum8[0].program.programNumber, 8);

  const byFile82 = filterPrograms(PROGRAMS, 'program 8(2)');
  assert.equal(byFile82.length, 1);
  assert.equal(byFile82[0].program.programNumber, 8);

  const byPro8 = filterPrograms(PROGRAMS, 'pro 8');
  assert.equal(byPro8[0].program.programNumber, 9);

  const byProgram9 = filterPrograms(PROGRAMS, 'program 9');
  assert.equal(byProgram9.length, 1);
  assert.equal(byProgram9[0].program.programNumber, 9);

  const byDfs = filterPrograms(PROGRAMS, 'dfs');
  assert.equal(byDfs.length, 1);
  assert.equal(byDfs[0].program.programNumber, 12);

  const byCodeToken = filterPrograms(PROGRAMS, 'infixToPostfix');
  assert.equal(byCodeToken.length, 1);
  assert.equal(byCodeToken[0].program.programNumber, 7);
  assert.equal(byCodeToken[0].reason, 'code');
  assert.ok((byCodeToken[0].codeLineMatch ?? 0) > 0);

  const noResults = filterPrograms(PROGRAMS, 'nonexistent_xyz_999');
  assert.equal(noResults.length, 0);
});

test('C syntax tokenizer is 100% lossless across every line of all 6 programs', () => {
  for (const program of PROGRAMS) {
    assert.ok(getLineCount(program.code) >= 75);
    for (const line of program.code.split('\n')) {
      const rebuilt = tokenizeCLine(line)
        .map((token) => token.value)
        .join('');
      assert.equal(rebuilt, line);
    }
  }
});
