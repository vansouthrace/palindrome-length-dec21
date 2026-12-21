# Manacher in Linear Time: Longest Palindromic Substring Length

[![Competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![Rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/vansouthrace/palindrome-length-dec21/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![Reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/vansouthrace/palindrome-length-dec21/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Entry for the make.fun bounty **First to Pass: Longest Palindromic Substring**:
https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95

## Task

For every input line, print the length of its longest palindromic
**substring** (a contiguous run of characters). Comparison is exact and
case-sensitive: spaces and punctuation count as ordinary characters, an
empty line answers `0`, and a single character answers `1`.

## I/O contract

- The grader places one file at `/input/<id>.in`; the program reads it and
  writes one integer per line to `/output/<id>.out` (same `<id>`).
  Stdin is closed and stdout is ignored in that mode.
- Lines are LF-separated. A final LF terminates the last line instead of
  adding an extra empty one, while empty lines inside the file are real
  lines and each produce a `0`.
- When `/input` is absent (local runs), the program falls back to reading
  stdin and writing stdout, which makes manual testing trivial.
- Output is deterministic: exactly one integer per input line, each
  followed by a newline.

## Algorithm

Manacher's algorithm, in the two-array form that needs no sentinel
characters:

- `d1[i]` — how many odd-length palindromes are centered at `i`; the
  longest one there spans `2 * d1[i] - 1` characters.
- `d2[i]` — the radius of even-length palindromes centered between
  `i - 1` and `i`; the longest one there spans `2 * d2[i]` characters.

Each pass keeps the rightmost-reaching palindrome found so far and seeds
the next radius from its mirror image, so every character comparison
either extends that frontier or fails once. That is what makes the total
work linear instead of quadratic. Avoiding the classic `^#...#$`
transformation matters here: the input is printable ASCII and may itself
contain `#`, `^`, or `$`, which would collide with sentinels. The radius
arrays are `Int32Array`s, and a quick two-pointer check first catches
whole-line palindromes (such as 5000 copies of one character) without
allocating anything.

## Complexity

- Time: `O(n)` per line, `O(total input size)` overall — comfortably
  inside the limits of 5000 characters per line and 20000 lines.
- Memory: `O(n)` for the two radius arrays of the current line.
- No dependencies; only the Node.js builtins `node:fs` and `node:path`.

## Examples

| Input             | Output | Why                                  |
| ----------------- | ------ | ------------------------------------ |
| `babad`           | `3`    | `bab` (or `aba`)                     |
| `cbbd`            | `2`    | `bb`                                 |
| `forgeeksskeegfor` | `10`  | `geeksskeeg`                         |
| `a`               | `1`    | the character itself                 |
| *(empty line)*    | `0`    | nothing to match                     |
| `Abba`            | `2`    | case-sensitive, so only `bb`         |
| ` aba `           | `5`    | spaces count; the whole line mirrors |

## Edge cases worth noting

- **Repeated characters** (`aaaaa...`, up to the 5000-char line limit) are
  the worst case for naive expand-around-center; here they are the best
  case, answered by the whole-line check or by Manacher's mirror seeding
  in linear time either way.
- **Sentinel-looking input** such as `^#a#^` or `$#$` is handled exactly,
  because no marker characters are ever inserted into the string.
- **Alternating patterns** (`ababab...`) yield `n - 1` for even lengths;
  the odd pass finds that immediately and the even pass is skipped.
- **Blank lines** anywhere in the file are preserved as `0` answers, so
  the output line count always matches the input line count.

## Run locally

```sh
node main.ts < input.txt
```

For example, feeding

```text
babad
cbbd
forgeeksskeegfor
a

Abba
 aba 
```

prints `3`, `2`, `10`, `1`, `0`, `2`, `5`, one per line.

## License

MIT — see [LICENSE](LICENSE).
