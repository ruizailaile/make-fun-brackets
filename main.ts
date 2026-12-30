import * as fs from 'node:fs';
const srcDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const dstDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const [entryName] = fs.readdirSync(srcDir);
const rawText = fs.readFileSync(`${srcDir}/${entryName}`, 'utf8');
const openerToCloser = new Map([['(', ')'], ['[', ']'], ['{', '}']]);
const closerSet = new Set(openerToCloser.values());
const checkLine = (line: string): boolean => {
  const pending: string[] = [];
  for (const symbol of line) {
    const expected = openerToCloser.get(symbol);
    if (expected !== undefined) pending.push(expected);
    else if (closerSet.has(symbol) && pending.pop() !== symbol) return false;
  } return pending.length === 0;
};
const bodyLines = rawText.length === 0 ? [] : rawText.replace(/\n$/, '').split('\n');
const rendered = bodyLines.map((line) => checkLine(line) ? 'true' : 'false').join('\n');
fs.writeFileSync(`${dstDir}/${entryName.replace(/\.in$/, '.out')}`, rendered ? rendered + '\n' : '');
