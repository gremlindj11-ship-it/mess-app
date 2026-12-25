# How AI model families do as independent checkers in Mess

Mess (messmed.co.uk) is a free study site for medical students. Claude writes every statement, story, question and card from an exact quote in an open source; nothing goes live until two checkers from two other model families have read it as it stands and agreed, and each checker run has planted faults mixed in that it must catch. This file is made from those reads by `node tools/case-study.mjs` and grows as Mess does. Raw data: checker-study.csv, checker-study-agreement.csv, checker-study-disputes.csv and checker-scorecard.csv (run by run).

From 191 checker runs and 8125 verdicts.

## Per family

| kind | family | planted caught | runs | items read | agreed | disputed | tokens per item |
|---|---|---|---|---|---|---|---|
| cards | gemini | 286 of 286 (100%) | 62 | 657 | 642 (98%) | 15 | 443 |
| cards | qwen | 172 of 174 (99%) | 44 | 606 | 542 (89%) | 64 | 508 |
| cards | llama | 11 of 11 (100%) | 2 | 41 | 40 (98%) | 1 | 301 |
| claims | gemini | 223 of 223 (100%) | 194 | 1879 | 1850 (98%) | 29 | - |
| claims | qwen | 946 of 952 (99%) | 147 | 1879 | 1832 (97%) | 47 | - |
| claims | gpt | - | - | 35 | 35 (100%) | 0 | - |
| claims | llama | 3 of 3 (100%) | 2 | 26 | 20 (77%) | 6 | - |
| questions | gemini | 154 of 165 (93%) | 62 | 329 | 328 (100%) | 1 | 1092 |
| questions | qwen | 97 of 97 (100%) | 39 | 219 | 209 (95%) | 10 | 952 |
| questions | llama | 39 of 39 (100%) | 13 | 128 | 128 (100%) | 0 | 849 |
| questions | nemotron | 11 of 11 (100%) | 3 | 43 | 43 (100%) | 0 | 1020 |
| second sources | gemini | 9 of 9 (100%) | 1 | 35 | 9 (26%) | 26 | - |
| second sources | qwen | 6 of 6 (100%) | 1 | 23 | 7 (30%) | 16 | - |
| second sources | llama | 8 of 9 (89%) | 1 | 0 | 0 (-) | 0 | - |
| story wording | gemini | 130 of 130 (100%) | 124 | 1040 | 1037 (100%) | 3 | - |
| story wording | qwen | 591 of 602 (98%) | 118 | 898 | 895 (100%) | 3 | - |
| story wording | llama | 44 of 47 (94%) | 37 | 174 | 161 (93%) | 13 | - |
| story wording | nemotron | 10 of 10 (100%) | 2 | 57 | 54 (95%) | 3 | - |
| story wording | gpt | - | - | 56 | 56 (100%) | 0 | - |

## Agreement between families

Items both families read in the same wording. "Only A said yes" counts items A agreed and B disputed.

| kind | A | B | both read | same verdict | only A said yes | only B said yes |
|---|---|---|---|---|---|---|
| cards | gemini | qwen | 601 | 535 (89%) | 63 | 3 |
| cards | gemini | llama | 41 | 40 (98%) | 1 | 0 |
| claims | gemini | qwen | 1853 | 1788 (96%) | 43 | 22 |
| claims | gemini | gpt | 35 | 35 (100%) | 0 | 0 |
| claims | gpt | qwen | 35 | 35 (100%) | 0 | 0 |
| claims | gemini | llama | 26 | 17 (65%) | 6 | 3 |
| questions | gemini | qwen | 217 | 208 (96%) | 9 | 0 |
| questions | gemini | llama | 126 | 126 (100%) | 0 | 0 |
| questions | gemini | nemotron | 43 | 43 (100%) | 0 | 0 |
| questions | nemotron | qwen | 42 | 42 (100%) | 0 | 0 |
| questions | llama | qwen | 29 | 29 (100%) | 0 | 0 |
| questions | llama | nemotron | 19 | 19 (100%) | 0 | 0 |
| second sources | gemini | qwen | 9 | 5 (56%) | 4 | 0 |
| story wording | gemini | qwen | 875 | 870 (99%) | 2 | 3 |
| story wording | gemini | llama | 171 | 158 (92%) | 13 | 0 |
| story wording | gemini | nemotron | 56 | 54 (96%) | 2 | 0 |
| story wording | nemotron | qwen | 56 | 54 (96%) | 0 | 2 |
| story wording | gemini | gpt | 25 | 25 (100%) | 0 | 0 |
| story wording | gpt | qwen | 25 | 25 (100%) | 0 | 0 |
| story wording | llama | qwen | 20 | 17 (85%) | 0 | 3 |

## Disputes

237 disputes, each with the checker's own reason, are in checker-study-disputes.csv.
