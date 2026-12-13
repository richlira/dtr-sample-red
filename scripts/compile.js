// compile: writes dist/greet.txt so the build step has an artifact to check.
import { mkdirSync, writeFileSync } from 'node:fs';
mkdirSync('dist', { recursive: true });
writeFileSync('dist/greet.txt', 'compiled greet 1.1.0\n');
console.log('compiled to dist/greet.txt');
