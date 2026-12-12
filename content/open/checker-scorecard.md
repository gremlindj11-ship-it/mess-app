# Checker scorecard

Planted faults shown to each checker model and how many it let through, from 711 checker runs in mess-app's fact-check Action. A run that lets one through is thrown out whole; this shows the trend. Made by `node tools/scorecard.mjs`.

| task | model | runs | planted | let through | miss rate | last 7 days | flag |
|---|---|---|---|---|---|---|---|
| cards | gemini-3.5-flash-lite | 35 | 208 | 0 | 0% | 0% of 208 | ok |
| cards | qwen/qwen3.8-27b | 23 | 132 | 2 | 2% | 2% of 132 | ok |
| cards | gemini-3.8-flash | 2 | 12 | 0 | 0% | 0% of 12 | ok |
| cards | @cf/meta/llama-3.3-70b-instruct-fp8-fast | 2 | 11 | 0 | 0% | 0% of 11 | ok |
| cards | gemini-3.5-flash | 1 | 6 | 0 | 0% | 0% of 6 | ok |
| cards | gemini-3.1-flash-lite | 1 | 6 | 0 | 0% | 0% of 6 | ok |
| cards | gemini-3.6-flash | 1 | 7 | 0 | 0% | 0% of 7 | ok |
| claims | qwen/qwen3.8-27b | 146 | 951 | 6 | 1% | 1% of 951 | ok |
| claims | gemini-3.5-flash-lite | 104 | 116 | 0 | 0% | 0% of 116 | ok |
| claims | gemini-3.6-flash | 38 | 51 | 0 | 0% | 0% of 51 | ok |
| claims | gemini-3.1-flash-lite | 24 | 25 | 0 | 0% | 0% of 25 | ok |
| claims | gemini-3-flash-preview | 9 | 10 | 0 | 0% | 0% of 10 | ok |
| claims | gemini-3.8-flash | 8 | 8 | 0 | 0% | 0% of 8 | ok |
| claims | gemini-3.5-flash | 6 | 7 | 0 | 0% | 0% of 7 | ok |
| claims | gemini-3.7-flash | 5 | 6 | 0 | 0% | 0% of 6 | ok |
| claims | @cf/meta/llama-3.3-70b-instruct-fp8-fast | 2 | 3 | 0 | 0% | 0% of 3 | ok |
| questions | gemini-3.5-flash-lite | 22 | 64 | 11 | 17% | 17% of 64 | watch |
| questions | qwen/qwen3.8-27b | 14 | 40 | 0 | 0% | 0% of 40 | ok |
| questions | @cf/meta/llama-3.3-70b-instruct-fp8-fast | 13 | 39 | 0 | 0% | 0% of 39 | ok |
| questions | gemini-3.6-flash | 8 | 24 | 0 | 0% | 0% of 24 | ok |
| questions | gemini-3.8-flash | 2 | 5 | 0 | 0% | 0% of 5 | ok |
| questions | gemini-3-flash-preview | 1 | 2 | 0 | 0% | 0% of 2 | ok |
| seconds | @cf/meta/llama-3.3-70b-instruct-fp8-fast | 1 | 9 | 1 | 11% | 11% of 9 | watch |
| story | qwen/qwen3.8-27b | 80 | 494 | 8 | 2% | 2% of 494 | ok |
| story | gemini-3.5-flash-lite | 29 | 21 | 0 | 0% | 0% of 21 | ok |
| story | gemini-3.6-flash | 20 | 22 | 0 | 0% | 0% of 22 | ok |
| story | @cf/meta/llama-3.3-70b-instruct-fp8-fast | 13 | 21 | 1 | 5% | 5% of 21 | ok |
| story | gemini-3.8-flash | 9 | 15 | 0 | 0% | 0% of 15 | ok |
| story | gemini-3-flash-preview | 4 | 6 | 0 | 0% | 0% of 6 | ok |
| story | gemini-3.7-flash | 3 | 4 | 0 | 0% | 0% of 4 | ok |
| story | gemini-3.5-flash | 2 | 4 | 0 | 0% | 0% of 4 | ok |
| story | gemini-3.1-flash-lite | 1 | 2 | 0 | 0% | 0% of 2 | ok |

Runs with no answer (quota or spend limits): 51. Runs that failed for another reason: 31.
