# Warning Label v2 — notes

## Entry
> WARNING: May say "I am fine" while visibly on fire. Do not trust the self-report.

- 81 characters, 15 words, 1 line (+ trailing newline = 82 bytes).
- Gate: 1–180 chars, max 25 words, 1 line — PASS.

## Why v2
- v1 ("WARNING: Functions exclusively under threat. Do not offer more time;
  additional time will be spent not working.") — 111 chars, 17 words —
  round 2: #908/2,453, 46.3%. Procrastination angle retired; it did not land.
- v2 angle: the universal "I'm fine" lie. Everyone recognises it in
  themselves, it reads like a real warning label, and "visibly on fire"
  is the surprise image that earns the laugh.

## Advisor rankings (15 finalists)
- Groq gpt-oss-120b: 1. #3 "I'm fine" on fire · 2. #4 sleep/no refunds ·
  3. #5 doomscroll · 4. #2 2009 cringe · 5. #7 "we need to talk" ·
  6. #9 coffee+compliments · 7. #13 expensive version · 8. #10 gym ·
  9. #14 opinions on unwatched films · 10. #11 furniture · 11. #6 shower
  arguments · 12. #1 fridge · 13. #8 terms & conditions · 14. #12 snooze ·
  15. #15 after midnight.
- OpenRouter ernie-5.5-flash-preview: 1. #1 fridge/"Do not restock hope" ·
  2. #5 doomscroll · 3. #6 shower arguments · 4. #3 "I'm fine" on fire ·
  5. #8 terms & conditions · 6. #2 2009 cringe · 7. #4 sleep/no refunds ·
  8. #11 furniture · 9. #14 opinions · 10. #10 gym · 11. #13 expensive
  version · 12. #15 after midnight · 13. #9 coffee · 14. #12 snooze ·
  15. #7 "we need to talk".
- Head-to-head (#3 vs #5 doomscroll): the two #1s differed, so no obvious
  trap. #3 won on the judge's criteria in order — (1) it reads most like
  an actual warning label ("Do not trust the self-report" is a label
  instruction), (3) "visibly on fire" is the bigger surprise laugh.
  #5's doomscroll angle is also the most crowded angle in the field.

## Program
- main.ts reads entry.txt, checks the gate (1–180 chars, ≤25 words, one
  non-blank line), writes to /output via MAKEFUN_OUTPUT_DIR ?? "/output"
  (the Truth v2 lesson: never write to ./out inside the repo — the
  grader's repo is read-only and the program crashes, exit 1).
- Validated locally: MAKEFUN_OUTPUT_DIR=/tmp/out-test node main.ts ->
  "OK: 81 chars, 15 words, 1 line", output byte-identical to entry.txt.
