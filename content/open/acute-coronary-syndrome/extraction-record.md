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

Rows rewritten by Claude (new rows, see below): 24-43

Claude wrote rows 24 to 43, so Claude cannot check them; Gemini and Qwen check them through the "Gemini fact check" Action. Earlier rows are unchanged. Sources were read only through `find-open.mjs show` on saved copies:

| Short name | Source | Licence |
|---|---|---|
| A | NHS website: Angina | OGL-UK-3.0 |
| C | NHS website: Overview - Coronary heart disease | OGL-UK-3.0 |
| E | Importance of ECG in the Diagnosis of Acute Pericarditis and Myocardial Infarction: A Review Article | CC-BY-3.0 |
| P | NHS website: Pericarditis | OGL-UK-3.0 |
| B | Acute Coronary Syndrome, Antiplatelet Therapy, and Bleeding: A Clinical Perspective | CC-BY-4.0 |

After review on #257 (same day): row 38 no longer uses E's pericarditis ECG sentence, which calls PR-segment depression rare while E elsewhere calls it the most widely presented feature; row 38 now comes from P instead. Rows 27 and 34 now carry the 999 advice from the same NHS page next to the 111 advice, so the 111 advice never reads as the answer for emergency symptoms.

What was left out on purpose: E has several garbled sentences (the reperfusion timing sentence, the Q wave and T wave tables) and a simple convex-versus-concave rule for telling MI from pericarditis; none of these were used. No drug regimen, dose or treatment timing was taken from E or B; from B only its opening sentences (dual antiplatelet therapy is the cornerstone, and it raises bleeding risk). The NHS angina 111 advice is kept as NHS urgent advice and is not relabelled as unstable angina, because no saved source defines unstable angina.

Still uncovered: the meaning and spectrum of acute coronary syndrome, a definition of unstable angina, electrical and mechanical effects of injured myocardium, formal risk assessment, and recognition and access to care where resources are short (item 38). These need new open sources, which this container cannot search (Europe PMC is blocked).
