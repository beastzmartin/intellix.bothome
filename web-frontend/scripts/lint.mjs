import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const blocked = new Set([
  'fetch',
  'axios',
  'XMLHttpRequest',
  'WebSocket',
  'EventSource',
  'sendBeacon',
  'getUserMedia',
  'geolocation',
  'RTCPeerConnection',
  'Worker',
  'SharedWorker',
  'useAuth',
  'useSite',
]);
const errors = [];
let count = 0;
function checkFile(filename) {
  const code = fs.readFileSync(filename, 'utf8');
  const source = ts.createSourceFile(filename, code, ts.ScriptTarget.Latest, true);
  const report = (node, reason) => {
    const pos = source.getLineAndCharacterOfPosition(node.getStart(source));
    errors.push(filename + ':' + (pos.line + 1) + ' ' + reason);
  };
  function visit(node) {
    if (ts.isIdentifier(node) && blocked.has(node.text))
      report(node, 'Disallowed homepage dependency: ' + node.text);
    if (ts.isStringLiteral(node) && node.text === 'use server')
      report(node, 'Server actions are outside the public demo.');
    if (
      ts.isImportDeclaration(node) &&
      /(?:socket\.io|axios|prisma|lib\/(?:api|auth|realtime))/.test(node.moduleSpecifier.text)
    )
      report(node, 'Network-dependent import.');
    ts.forEachChild(node, visit);
  }
  visit(source);
  count++;
}
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (/\.tsx?$/.test(file)) checkFile(file);
  }
}
walk('src');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else console.log('Frontend isolation checks passed in ' + count + ' source files.');
