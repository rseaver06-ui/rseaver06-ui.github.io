// Estimates hours spent on a project from its git commit times.
// Usage: node tools/estimate-hours.mjs /path/to/project-repo
// Method: commits less than 90 minutes apart count as one work session;
// each session counts from first to last commit plus 30 minutes of lead-in.
// The repo needs real history (not a --depth 1 clone): run `git fetch --depth=1000` first if needed.
import { execFileSync } from 'node:child_process';

const dir = process.argv[2];
if (!dir) { console.error('Usage: node tools/estimate-hours.mjs /path/to/repo'); process.exit(1); }
const GAP = 90 * 60, LEAD = 30 * 60;
const ts = execFileSync('git', ['-C', dir, 'log', '--format=%at'], { encoding: 'utf8' })
  .trim().split('\n').filter(Boolean).map(Number).sort((a, b) => a - b);
if (!ts.length) { console.error('No commits found.'); process.exit(1); }
const sessions = [[ts[0], ts[0]]];
for (const t of ts.slice(1)) {
  const s = sessions[sessions.length - 1];
  if (t - s[1] <= GAP) s[1] = t; else sessions.push([t, t]);
}
const hours = sessions.reduce((a, [s, e]) => a + (e - s + LEAD), 0) / 3600;
const iso = t => new Date(t * 1000).toISOString().slice(0, 7);
console.log(JSON.stringify({
  commits: ts.length, sessions: sessions.length,
  hours: Math.round(hours * 10) / 10, hours_basis: 'commits',
  started: iso(ts[0]), updated: iso(ts[ts.length - 1])
}, null, 2));
