# Checker scorecard

Planted faults shown to each checker model and how many it let through, from 985 checker runs in mess-app's fact-check Action. A run that lets one through is thrown out whole; this shows the trend. Made by `node tools/scorecard.mjs`.

| task | model | runs | planted | let through | miss rate | last 7 days | flag |
|---|---|---|---|---|---|---|---|
| cards | qwen/qwen3.8-27b | 43 | 172 | 2 | 1% | 1% of 172 | ok |
| cards | gemini-3.5-flash-lite | 35 | 208 | 0 | 0% | 0% of 208 | ok |
| cards | gemini-3.6-flash | 10 | 25 | 0 | 0% | 0% of 25 | ok |
| cards | gemini-3-flash-preview | 7 | 14 | 0 | 0% | 0% of 14 | ok |
| cards | gemini-3.8-flash | 5 | 21 | 0 | 0% | 0% of 21 | ok |
| cards | gemini-3.5-flash | 3 | 10 | 0 | 0% | 0% of 10 | ok |
| cards | @cf/meta/llama-3.3-70b-instruct-fp8-fast | 2 | 11 | 0 | 0% | 0% of 11 | ok |
| cards | gemini-3.1-flash-lite | 1 | 6 | 0 | 0% | 0% of 6 | ok |
| cards | @cf/qwen/qwen3.8-27b | 1 | 2 | 0 | 0% | 0% of 2 | ok |
| cards | gemini-3.7-flash | 1 | 2 | 0 | 0% | 0% of 2 | ok |
| claims | qwen/qwen3.8-27b | 147 | 952 | 6 | 1% | 1% of 952 | ok |
| claims | gemini-3.5-flash-lite | 104 | 116 | 0 | 0% | 0% of 109 | ok |
| claims | gemini-3.6-flash | 38 | 51 | 0 | 0% | 0% of 51 | ok |
| claims | gemini-3.1-flash-lite | 24 | 25 | 0 | 0% | 0% of 25 | ok |
| claims | gemini-3-flash-preview | 9 | 10 | 0 | 0% | 0% of 10 | ok |
| claims | gemini-3.8-flash | 8 | 8 | 0 | 0% | 0% of 8 | ok |
| claims | gemini-3.5-flash | 6 | 7 | 0 | 0% | 0% of 7 | ok |
| claims | gemini-3.7-flash | 5 | 6 | 0 | 0% | 0% of 6 | ok |
| claims | @cf/meta/llama-3.3-70b-instruct-fp8-fast | 2 | 3 | 0 | 0% | 0% of 3 | ok |
| questions | qwen/qwen3.8-27b | 39 | 97 | 0 | 0% | 0% of 85 | ok |
| questions | gemini-3.5-flash-lite | 22 | 64 | 11 | 17% | 100% of 4 | watch |
| questions | gemini-3.6-flash | 19 | 51 | 0 | 0% | 0% of 51 | ok |
| questions | @cf/meta/llama-3.3-70b-instruct-fp8-fast | 13 | 39 | 0 | 0% | 0% of 39 | ok |
| questions | gemini-3.8-flash | 11 | 30 | 0 | 0% | 0% of 27 | ok |
| questions | gemini-3-flash-preview | 6 | 12 | 0 | 0% | 0% of 12 | ok |
| questions | nemotron | 3 | 11 | 0 | 0% | 0% of 11 | ok |
| questions | gemini-3.7-flash | 2 | 4 | 0 | 0% | 0% of 4 | ok |
| questions | gemini-3.5-flash | 2 | 4 | 0 | 0% | 0% of 4 | ok |
| seconds | @cf/meta/llama-3.3-70b-instruct-fp8-fast | 1 | 9 | 1 | 11% | 11% of 9 | watch |
| seconds | gemini-3.7-flash | 1 | 9 | 0 | 0% | 0% of 9 | ok |
| seconds | qwen/qwen3.8-27b | 1 | 6 | 0 | 0% | 0% of 6 | ok |
| story | qwen/qwen3.8-27b | 118 | 602 | 11 | 2% | 2% of 602 | ok |
| story | gemini-3.8-flash | 41 | 47 | 0 | 0% | 0% of 47 | ok |
| story | gemini-3.6-flash | 38 | 40 | 0 | 0% | 0% of 40 | ok |
| story | @cf/meta/llama-3.3-70b-instruct-fp8-fast | 37 | 47 | 3 | 6% | 6% of 47 | ok |
| story | gemini-3.5-flash-lite | 29 | 21 | 0 | 0% | 0% of 21 | ok |
| story | gemini-3-flash-preview | 7 | 9 | 0 | 0% | 0% of 9 | ok |
| story | gemini-3.7-flash | 6 | 7 | 0 | 0% | 0% of 7 | ok |
| story | gemini-3.5-flash | 2 | 4 | 0 | 0% | 0% of 4 | ok |
| story | nemotron | 2 | 10 | 0 | 0% | 0% of 10 | ok |
| story | gemini-3.1-flash-lite | 1 | 2 | 0 | 0% | 0% of 2 | ok |

Runs with no answer (quota or spend limits): 85. Runs that failed for another reason: 48.
