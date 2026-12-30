import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input')[0];
const text = readFileSync('/input/' + name, 'utf8');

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

let lines: string[] = [];
if (text !== '') {
  lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
}

const answer = lines.map((line) => String(balanced(line))).join('\n');
writeFileSync(
  '/output/' + name.replace(/\.in$/, '.out'),
  answer === '' ? '' : answer + '\n',
);
