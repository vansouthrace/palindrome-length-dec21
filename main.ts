// Longest palindromic substring length, one answer per input line.
// Manacher's algorithm with separate odd/even radius arrays: O(n) per line,
// no sentinel characters inserted, so '#', '^', '$' in the input are ordinary.

import * as fs from "node:fs";
import * as path from "node:path";

function longestPalindromeLength(s: string): number {
  const n = s.length;
  if (n < 2) return n;
  // Fast path: a whole-line palindrome (common in generated tests,
  // e.g. 5000 copies of one character) needs no radius arrays at all.
  // The two-pointer scan is O(n) and exits at the first mismatch,
  // so ordinary lines pay almost nothing for this check.
  let lo = 0;
  let hi = n - 1;
  while (lo < hi && s[lo] === s[hi]) {
    lo++;
    hi--;
  }
  if (lo >= hi) return n;

  let best = 1;

  // d1[i] = radius count of odd palindromes centered at i;
  // the longest odd palindrome at i has length 2 * d1[i] - 1.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
    const len = 2 * k - 1;
    if (len > best) best = len;
  }

  // Nothing can beat n - 1 once the whole line itself is ruled out.
  if (best >= n - 1) return best;

  // d2[i] = radius of even palindromes centered between i - 1 and i;
  // the longest even palindrome there has length 2 * d2[i].
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
    const len = 2 * k;
    if (len > best) best = len;
  }

  return best;
}

function solve(content: string): string {
  if (content.length === 0) return "";
  const lines = content.split("\n");
  // A trailing LF terminates the last line; it does not add an extra one.
  if (content.endsWith("\n")) lines.pop();
  const out: string[] = new Array(lines.length);
  for (let i = 0; i < lines.length; i++) {
    out[i] = String(longestPalindromeLength(lines[i]));
  }
  return out.join("\n") + "\n";
}

function main(): void {
  const inputDir = "/input";
  let entries: string[] = [];
  try {
    entries = fs.readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  } catch {
    entries = [];
  }

  if (entries.length > 0) {
    entries.sort();
    const name = entries[0];
    const id = name.slice(0, -".in".length);
    const content = fs.readFileSync(path.join(inputDir, name), "utf8");
    fs.mkdirSync("/output", { recursive: true });
    fs.writeFileSync(path.join("/output", id + ".out"), solve(content));
    return;
  }

  // Local fallback: stdin -> stdout (the grader always provides /input).
  const content = fs.readFileSync(0, "utf8");
  process.stdout.write(solve(content));
}

main();
