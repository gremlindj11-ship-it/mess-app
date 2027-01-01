Writer: GPT (through Codex), 2026-11-25

# Acute coronary syndrome: open-source extraction record

The 36-item checklist was completed before source reading. GPT wrote these draft statements and therefore cannot check them. Independent checkers must assess them before agreement.

| Short name | Source | Licence | Updated |
|---|---|---|---|
| N | NHS website: Heart attack | OGL-UK-3.0 | 2026-03-31 |
| R | Assessment and Treatment of Patients With Type 2 Myocardial Infarction and Acute Nonischemic Myocardial Injury | CC-BY-4.0 | 2019-08-16 |
| B (read only) | Acute Coronary Syndrome, Antiplatelet Therapy, and Bleeding: A Clinical Perspective | CC-BY-4.0 | 2020-07-01 |
| C (read only) | NHS website: Overview - Coronary heart disease | OGL-UK-3.0 | 2024-01-17 |

All source reading used `find-open.mjs show` on saved copies; no internet or fetching. N and C were read throughout. R was read in blocks 1–20 and 23–38, covering its opening taxonomy and investigation sections, with selected later diagnostic sentences viewed through the same tool. B was read through block 12 and selected matching sentences. Its treatment recommendations were not extracted. All management, drug names, the aspirin dose and emergency instructions in the statements come from N. R contributes definitions, mechanisms, presentation and diagnostic interpretation, not treatment instructions, drug thresholds or numeric diagnostic cut-offs. The numerical troponin definition was left out under the conservative reading of the threshold restriction.

## Uncovered and incomplete checklist items

The saved material selected here covers the heart-attack component and the distinction between infarction and other myocardial injury; it does not supply a complete acute-coronary-syndrome taxonomy. Heart attack was not silently equated with every acute coronary syndrome. Definitions of unstable angina and the full ST-elevation/non-ST-elevation pathway, comparisons with stable angina and other life-threatening chest-pain causes, formal acute risk scores, detailed reperfusion timing, and a complete immediate-complication/resuscitation pathway remain gaps. No specialist antithrombotic regimen or drug dose was imported from either non-UK review. Detailed post-event risk-factor changes and why particular ECG patterns differ remain incomplete. See generated `coverage.md` for exact checklist items.

Every alternative diagnostic criterion and emergency branch remains in its statement. The waiting-for-help advice retains the aspirin-allergy restriction, the chair alternative, the angina/available-spray condition and the combined unresponsive-and-not-breathing CPR trigger. Quote text is copied by script; this technical validation is not clinical fact checking.

2026-11-27 — Added Elsewhere in the world items 37–38 before source reading. The queue table lists no source for this topic, so no source was read and no statement was added; both new items remain wholly uncovered. Existing statements and row numbers are unchanged.

## New rows written by Claude (BUILD chat, 6 Dec 2026)

Rows rewritten by Claude (new rows, see below): 24-49

Claude wrote rows 24 to 49, so Claude cannot check them; Gemini and Qwen check them through the "Gemini fact check" Action. Earlier rows are unchanged. Sources were read only through `find-open.mjs show` on saved copies:

| Short name | Source | Licence |
|---|---|---|
| A | NHS website: Angina | OGL-UK-3.0 |
| C | NHS website: Overview - Coronary heart disease | OGL-UK-3.0 |
| E | Importance of ECG in the Diagnosis of Acute Pericarditis and Myocardial Infarction: A Review Article | CC-BY-3.0 |
| P | NHS website: Pericarditis | OGL-UK-3.0 |
| B | Acute Coronary Syndrome, Antiplatelet Therapy, and Bleeding: A Clinical Perspective | CC-BY-4.0 |
| Y | Acute Coronary Syndromes: State-of-the-Art Diagnosis, Management, and Secondary Prevention (Yuan et al. 2025, pmc12787086) | CC-BY-4.0 |
| G | Cardiac biomarkers of acute coronary syndrome: from history to high-sensitivity cardiac troponin (Garg et al. 2017, pmc5329082) | CC-BY-4.0 |
| O | Acute Coronary Syndrome in the Older Patient (García-Blas et al. 2021, pmc8467899) | CC-BY-4.0 |

After review on #257 (same day): row 38 no longer uses E's pericarditis ECG sentence, which calls PR-segment depression rare while E elsewhere calls it the most widely presented feature; row 38 now comes from P instead. Rows 27 and 34 now carry the 999 advice from the same NHS page next to the 111 advice, so the 111 advice never reads as the answer for emergency symptoms.

What was left out on purpose: E has several garbled sentences (the reperfusion timing sentence, the Q wave and T wave tables) and a simple convex-versus-concave rule for telling MI from pericarditis; none of these were used. No drug regimen, dose or treatment timing was taken from E or B; from B only its opening sentences (dual antiplatelet therapy is the cornerstone, and it raises bleeding risk). The NHS angina 111 advice is kept as NHS urgent advice and is not relabelled as unstable angina, because no saved source defines unstable angina.

Rows 44 to 49 (6 Dec, after Y, G and O were saved by the save-sources Action; licences read from each article): the spectrum from unstable angina to STEMI (Y), risk stratification and the GRACE score (Y), free-wall rupture, AV block and arrhythmias after inferior MI with PR depression (E), why troponin rises in shock, myocarditis, pulmonary embolus and Tako-tsubo as well as MI (G), rapid rule-in and rule-out (G), and an individualised, not default, invasive approach for older patients with NSTEMI (Y, which reports the 2024 SENIOR-RITA trial). O's 2021 conclusion that an invasive strategy should not be denied to older patients was dropped after review on #259: the newer trial in Y did not find a benefit on its main outcome. O is saved but not cited. Left out on purpose: Y's 2025 trial results, timing windows and LDL targets (specialist detail, and the numbers would be held), its cardiogenic-shock device sentences, and its inequity sentence (b64), which is about race and income in high-income systems, not care where resources are short.

Still uncovered after rows 44 to 49: a definition of unstable angina (Y only names it as part of the spectrum), the electrical and mechanical effects of injured myocardium in general, and recognition and access to care where resources are limited.

Earlier note. Still uncovered: the meaning and spectrum of acute coronary syndrome, a definition of unstable angina, electrical and mechanical effects of injured myocardium, formal risk assessment, and recognition and access to care where resources are short (item 38). These need new open sources, which this container cannot search (Europe PMC is blocked).

- 7 Dec 2026 — GPT (Codex) wrote the story plan, story, questions and cards from the agreed rows, so GPT cannot check them.

## Added 21 Dec 2026 (finals-level facts)

Rows rewritten by Claude (new rows, see below): 50-77

Claude wrote these, so Claude cannot check them. Rows 50 to 77 come from pmc12787086 only. Left out on purpose: single-trial figures and ejection-fraction cut-offs for beta-blockers.
