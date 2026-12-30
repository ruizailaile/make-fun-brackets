import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const text = readFileSync(inDir + '/' + name, 'utf8');

const closeFor: Record<string, string> = { '(': ')', '[': ']', '{': '}' };
const closers = new Set([')', ']', '}']);

function balanced(line: string): boolean {
  const stack: string[] = [];
  for (const ch of line) {
    if (ch in closeFor) {
      stack.push(closeFor[ch]);
    } else if (closers.has(ch)) {
      if (stack.pop() !== ch) return false;
    }
  }
  return stack.length === 0;
}

// Drop one trailing newline so a final empty segment is not a line,
// while keeping any genuinely blank lines before it.
const lines = text === '' ? [] : text.replace(/\n$/, '').split('\n');

const answer = lines.map((line) => String(balanced(line))).join('\n');
writeFileSync(
  outDir + '/' + name.replace(/\.in$/, '.out'),
  answer === '' ? '' : answer + '\n',
);
