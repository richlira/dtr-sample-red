# What Docs That Run should report

| Step | Command | Before the fix | After the fix |
|---|---|---|---|
| 1 | `git clone https://github.com/richlira/dtr-sample-red` | PASS | PASS |
| 2 | `cd dtr-sample-red` | PASS | PASS |
| 3 | `npm run build` | FAIL: `Missing script: "build"` (the script is `compile` now) | PASS as `npm run compile` |
| 4 | `npm test` | PASS | PASS |
| 5 | `node bin/greet.js --name Ada` | FAIL: exit 2, `unknown option '--name'` (the flag is `--who` now) | PASS as `--who Ada` |

The fix touches README.md only. No code changes.
