#!/usr/bin/env node
// greet: prints a greeting. Renamed in 1.1.0: --name became --who.
const args = process.argv.slice(2);
let who = 'world';
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--who') { who = args[++i] ?? who; continue; }
  if (a === '--help' || a === '-h') { console.log('usage: greet [--who NAME]'); process.exit(0); }
  console.error(`greet: unknown option '${a}'`);
  console.error('usage: greet [--who NAME]');
  process.exit(2);
}
console.log(`Hello, ${who}!`);
