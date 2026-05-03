import { readFileSync } from 'fs';

const env = Object.fromEntries(
  readFileSync('.env', 'utf8')
    .split('\n')
    .filter(l => l && !l.startsWith('#'))
    .map(l => l.split('='))
);

console.log(`\n  mita test template running!`);
console.log(`  APP_NAME = ${env.APP_NAME ?? '(not set)'}`);
console.log(`  Listening on http://localhost:3000\n`);
