# Pericarditis from open sources only: record (27 Nov 2026)

Writer: GPT (through Codex, 27 Nov 2026). GPT therefore cannot be a checker here.

## Sources (saved copies in `content/open-sources/`)

| Short name | Source | Licence | Updated |
|---|---|---|---|
| N1 | NHS website, Pericarditis (`nhs-pericarditis`) | OGL-UK-3.0 | 17 Jul 2023 |
| A | Wassif et al., Autoimmune Pericarditis: Diagnosis and New Therapeutics, Current Cardiology Reports (`pmc12263481`) | CC-BY-4.0 | 15 Jul 2025 |
| E | Importance of ECG in the Diagnosis of Acute Pericarditis and Myocardial Infarction: A Review Article, Cureus (`pmc9683083`) | CC-BY-3.0 | 24 Oct 2022 |

## What was kept from a model

- `find-open.mjs show` hid the sentences set aside in the saved copies.

## How it was written

- The 43-item checklist in `coverage.csv` was written before opening the saved sources. All 21 statements name the sentence addresses from which `check-open.mjs --fill` copied their quotes.
- The NHS copy supplies treatment and urgent chest pain advice. The reviews support the autoimmune, imaging and ECG statements. The tamponade finding from a Japanese inpatient cohort retains that setting.

## Not covered by anything found

See `coverage.md` and the `p` markers in `statements.src.txt`. Gaps include the clinical combination used to diagnose acute pericarditis, post-injury causes, tamponade signs and filling effects, troponin, interpretation when there is no effusion, and why a rub or widespread ECG changes occur. The NHS copy did not cover exercise advice, admission, drainage or surgery, or management in pregnancy or kidney failure. The saved material did not give usable statements about tuberculous pericarditis in endemic or low-resource settings.
2026-11-30 — Reworded rows 10, 16, 20 and 22 after reading both checkers: supplied pericarditis naming and laboratory context while retaining the source’s estimated-sedimentation-rate term; narrowed row 16 to sudden chest pain lasting more than 15 minutes with all 999, hospital, no-driving and operator-advice steps, without assuming how other bullet features combine; restored echocardiography context and removed the extra pericardial-disease label; and kept the ECG comparison direction without adding can; no independent checker was rerun.

- 7 Dec 2026 — GPT (Codex) wrote the story plan, story, questions and cards from the agreed rows, so GPT cannot check them.

Rows added by Claude, 22 Dec 2026: 23-40. Claude wrote these rows and therefore cannot check them.

Sources: pmc11264016 (saved for this batch), pmc9683083 and pmc12263481 (already used here), and pmc11266805 (obstructive shock, for tamponade only). Left out on purpose: medicine doses and lengths of treatment, the length of the symptom-free gap that defines recurrence, percentages, and echocardiographic cut-offs. The NHS row on colchicine (row 14) describes a GP adding it later; the reviews give it from the start with an anti-inflammatory. Both are kept as their sources state them, and no question sets one against the other.
