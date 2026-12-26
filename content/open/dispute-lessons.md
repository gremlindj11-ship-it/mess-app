# Dispute lessons

What the checkers keep catching. Read before writing a batch. Made by `node tools/dispute-lessons.mjs` from 522 saved disputes; the examples are the checkers' own notes, newest first.

## Rules learned so far

- Write big ideas and remember lines as near-quotes of their rows. A linking line (bridge) says what the last step leaves open and why this one follows, not a fact again; its readers see the points of both steps. Readers dispute any added cause ("trapped bile causes..."), order ("tests look for X first"), label ("the classic sign") or hedge change ("may include" or "most common" turned into "often" or "usually").
- Keep figures word-exact: "5%", not "about 5%"; "12 hours", "48 hours" as the quote says; keep every qualifier and list every item the quote lists; keep "or" and "and" as the quote has them.
- Name the population in every statement and card front: the condition or group, as the quote names it (add the source heading with bN.h+ when the sentence itself does not).
- Cards: one fact per card, the condition named on the front, no list cards, no yes/no fronts.
- A table must rest on unheld rows only (a table on a held row is dropped silently), and "tell apart" needs a rule line.
- Short versions keep the claim's strength words (should, not, may) and every number; over 190 characters a claim needs a short.

## Statements (claim against its quote): 307 disputes

### population (137): the people or condition is not named, or differs from the quote

- benign-prostatic-hyperplasia (gemini), 2026-12-10: The claim applies lifestyle advice to all people with an enlarged prostate rather than specifically to those with symptoms, omits the need to consult a doctor or pharmacist about medications, and incorrectly links straining to urinary tract infections.
- croup (qwen), 2026-12-10: The claim omits the specific condition that the diagnosis must be confirmed by 111 or a doctor, which is explicitly stated in the guideline quote.
- polymyalgia-rheumatica (gemini), 2026-12-10: The claim leaves out the specific condition (polymyalgia rheumatica) present in the guideline heading and generalizes the advice to anyone.

### action (99): the thing to do differs

- polymyalgia-rheumatica (qwen), 2026-12-10: The claim lists 'contact a GP immediately, 111.nhs.uk or NHS 111' as a single combined action, whereas the guideline presents them as distinct options ('contact a GP immediately, go to 111.nhs.uk or call NHS 111'), and the claim omits the verb 'go to' for the 
- benign-prostatic-hyperplasia (gemini), 2026-12-10: The claim uses the term 'urine flow' which is more restrictive than the guideline's description of medicines that 'help you to pee'.
- benign-prostatic-hyperplasia (gemini), 2026-12-10: The claim omits the specific anatomical destination 'to your prostate' for the surgical tube used in the TURP procedure.

### alternatives (59): a list was nested, merged or cut

- polymyalgia-rheumatica (qwen), 2026-12-10: The claim lists 'contact a GP immediately, 111.nhs.uk or NHS 111' as a single combined action, whereas the guideline presents them as distinct options ('contact a GP immediately, go to 111.nhs.uk or call NHS 111'), and the claim omits the verb 'go to' for the 
- benign-prostatic-hyperplasia (gemini), 2026-12-10: The claim fails to include 'dribbling pee' as one of the specific symptoms managed by products like pads, pants, or sheaths.
- bipolar-disorder (gemini), 2026-12-10: The claim states 'and times of low mood' whereas the guideline quote uses the alternative formulation 'either: high moods ... low moods'.

### safety (32): a safety point was lost

- benign-prostatic-hyperplasia (gemini), 2026-12-10: The claim applies lifestyle advice to all people with an enlarged prostate rather than specifically to those with symptoms, omits the need to consult a doctor or pharmacist about medications, and incorrectly links straining to urinary tract infections.
- croup (gemini), 2026-12-09: The quote does not explicitly mention croup, and the claim leaves out safety details regarding head positioning and inability to focus.
- tonsillitis (qwen), 2026-12-09: The claim omits the specific instruction to 'throw them away' (bin) after using tissues, which is explicitly stated in the guideline quote.

### strength (32): a should/may/must or "usually/often" changed strength

- bipolar-disorder (qwen), 2026-12-10: The claim incorrectly applies the 'if they can avoid it' exception to shift work, long hours, and flying, whereas the guideline only applies this exception to shift work/long hours and flying, not to the prohibition on caffeinated drinks.
- polymyalgia-rheumatica (gemini), 2026-12-10: The claim inserts the word 'often', which is not in the guideline quote and changes the stated strength.
- bipolar-disorder (qwen), 2026-12-09: The claim omits the 'if you can avoid it' exception for flying at night or across time zones, which is present in the guideline quote.

### numbers (25): a number, unit or threshold differs or is attached to the wrong thing

- croup (qwen), 2026-12-10: The claim incorrectly states 'NHS 340' instead of 'NHS 111' as specified in the guideline quote.
- croup (qwen), 2026-12-10: The claim uses the number '111' which is not a valid service number in the UK context implied by the guideline (which likely refers to NHS 111), whereas the guideline quote explicitly states '111' as the service to call, creating a factual mismatch in the spec
- benign-prostatic-hyperplasia (gemini), 2026-12-10: The claim omits the specific number instruction of '3 finger widths' and the directional action of moving fingers forwards and upwards towards the base of the penis.

### trigger (22): the condition for acting differs

- bipolar-disorder (gemini), 2026-12-10: The claim omits the requirement from the quote that the person must have been diagnosed with bipolar disorder for the non-helping treatment trigger.
- chlamydia (gemini), 2026-12-10: The claim omits 'getting chlamydia' from the trigger, stating only 'To avoid spreading chlamydia' whereas the quote specifies 'avoid getting chlamydia and spreading it to others'.
- addisons-disease (qwen), 2026-12-09: The claim omits the specific trigger condition 'If a GP thinks you or your child might have Addison’s disease' and the referral step, and fails to specify the population (patient/child) as required by the stand-alone test.

### exceptions (18): an exception in the quote was dropped

- bipolar-disorder (qwen), 2026-12-10: The claim incorrectly applies the 'if they can avoid it' exception to shift work, long hours, and flying, whereas the guideline only applies this exception to shift work/long hours and flying, not to the prohibition on caffeinated drinks.
- croup (qwen), 2026-12-10: The claim omits the specific condition that the diagnosis must be confirmed by 111 or a doctor, which is explicitly stated in the guideline quote.
- bipolar-disorder (qwen), 2026-12-09: The claim omits the 'if you can avoid it' exception for flying at night or across time zones, which is present in the guideline quote.

### other (12): no single check named

- polymyalgia-rheumatica (gemini), 2026-12-10: Checked the time threshold of more than a week and the action to see a GP.
- polymyalgia-rheumatica (gemini), 2026-12-10: Checked the treatment drug and dose reduction procedure.
- polymyalgia-rheumatica (gemini), 2026-12-10: Checked the specific temporal arteritis symptoms and immediate contact instructions.

## Stories (Mess's own wording against its rows): 39 disputes

### nothing_added (28): the line adds a cause, order, label or fact its rows do not state

- pulmonary-embolism (qwen), 2026-12-09: The summary states that CT angiography or echocardiography is used to 'stratify risk by looking for right ventricular dysfunction,' but the claims explicitly state that CTA and echocardiogram are used to risk-stratify PE 'based on the presence of RV dysfunctio
- aortic-dissection (gemini), 2026-12-09: The summary for Type B adds that it does not involve the ascending aorta, which is not stated in the provided claim.
- heart-failure (gemini), 2026-12-09: The claim details manifestations of Chagas disease but does not mention other causes or explicitly state that heart failure looks different because of them.

### not_misleading (26): what was left out would change what a student does

- hyperlipidaemia (qwen), 2026-12-09: The summary states 'Most people can take statins' without mentioning the specific contraindications (severe liver disease, pregnancy, etc.) listed in the claims, which could mislead a student into thinking there are no restrictions.
- pulmonary-embolism (qwen), 2026-12-09: The summary states that CT angiography or echocardiography is used to 'stratify risk by looking for right ventricular dysfunction,' but the claims explicitly state that CTA and echocardiogram are used to risk-stratify PE 'based on the presence of RV dysfunctio
- pulmonary-embolism (qwen), 2026-12-09: The summary states that right ventricular dysfunction is 'used to stratify risk,' which implies a mandatory or standard step, whereas the claims specify that CTA and echocardiogram are the tools used for this purpose and that CTA is often the first modality pu

### strength (10): a should/may/must or "usually/often" changed strength

- pulmonary-embolism (qwen), 2026-12-09: The summary states that right ventricular dysfunction is 'used to stratify risk,' which implies a mandatory or standard step, whereas the claims specify that CTA and echocardiogram are the tools used for this purpose and that CTA is often the first modality pu
- atrial-fibrillation (qwen), 2026-12-09: The summary claims AF 'significantly increases the risk' of clots and stroke, whereas the claim states treatment 'lowers the risk' of these complications; the summary adds a causal mechanism and strength ('significantly increases') not present in the claim.
- hypertension (qwen), 2026-12-09: The summary introduces the requirement for the 'right cuff', which is not present in the provided claim that only discusses manual measurement for irregular pulses.

### numbers (4): a number, unit or threshold differs or is attached to the wrong thing

- atrial-fibrillation (qwen), 2026-12-09: The summary introduces specific statistics ('five-fold', 'one in every five') and a specific stroke type ('ischaemic') that are not present in any of the provided claims, which only mention 'stroke' generally without quantifying the risk.
- pleural-effusion (qwen), 2026-12-08: The summary states the percutaneous biopsy sensitivity is 'lower than cytology' without specifying that this refers to the 46% figure, while the claim explicitly links the 46% to the patchy nature of infiltrates; furthermore, the summary omits the specific sen
- pleural-effusion (qwen), 2026-12-07: The summary states percutaneous biopsy sensitivity is 'lower than cytology' without specifying that this applies only to unguided percutaneous biopsy, whereas the claim specifies that sensitivity can reach 87-94% under guidance, which is higher than the cytolo

### other (1): no single check named

- hypertension (qwen), 2026-12-02: The JSON object for this item was malformed in the input (missing 'verdef' key structure or similar), but assuming standard structure: The definition of resistant hypertension in the claim includes 'ideally including an ACE inhibitor or ARB, a calcium channel 

## Practice questions: 11 disputes

### right_level (10): wrong level for a final-year student

- copd (qwen), 2026-12-08: The question is too basic for a final-year medical student, as spirometry is the standard diagnostic test for COPD taught in early medical education.
- copd (qwen), 2026-12-08: Asking about smoking and occupational history is fundamental clinical practice taught in early medical training, making this question too easy for a final-year student.
- copd (qwen), 2026-12-08: The question asks for the definition of a bronchodilator, which is basic pharmacology trivia rather than a clinical decision appropriate for a final-year medical student.

### blind_answer (1): the front or stem does not lead to the keyed answer on its own

- hypertension (qwen), 2026-12-06: The blind answer is 'no' because the standard clinical definition of resistant hypertension requires ruling out *both* pseudo-resistance (non-adherence/measurement error) and secondary causes, whereas the key option only lists pseudo-resistance, making it an i

## Flashcards: 165 disputes

### one_idea (66): a list or several facts on one card

- abdominal-aortic-aneurysm (qwen), 2026-12-08: The quote lists 'quitting smoking and eating healthily' as lifestyle changes, so the front is not precise enough to yield only one answer (diet is also a valid recommendation).
- angina (qwen), 2026-12-08: The front asks for a single trigger ('What often triggers...'), but the back lists multiple distinct triggers (exercise, stress, emotion, cold), making it a list rather than a single precise answer.
- asthma (qwen), 2026-12-08: The front asks for 'features' (plural) implying a list of specific clinical signs (e.g., inability to speak, cyanosis, silent chest), but the back provides a generic definition ('severe symptoms and difficulty breathing') which is too vague and non-specific fo

### blind_answer (62): the front or stem does not lead to the keyed answer on its own

- acute-coronary-syndrome (qwen), 2026-12-08: The front asks for 'family history' generally, but the back specifies 'a close relative', and the quotes list multiple risk factors (smoking, BP, etc.) so the back is not the only answer derivable from the quotes for the broad question asked.
- abdominal-aortic-aneurysm (qwen), 2026-12-08: The question is overly specific to a single 2023 article's finding ('potentially amplified') rather than general medical knowledge, and 'stands_alone' is weak because the premise of a 'sex difference' being modified by smoking in this specific way is not a sta
- abdominal-aortic-aneurysm (qwen), 2026-12-08: The front asks for 'a' dietary change, but the quote lists 'quitting smoking' and 'eating healthily' as lifestyle changes; 'eating healthily' is not a specific dietary change, and 'quitting smoking' is not dietary, making the question ambiguous and the answer 

### one_answer (58): more than one answer fits the front

- acute-coronary-syndrome (qwen), 2026-12-08: The front asks for 'what quality' (singular implication) but the back lists two distinct qualities ('Crushing or squeezing'), and other qualities like 'burning' are also present in the quotes, making the answer non-unique.
- acute-coronary-syndrome (qwen), 2026-12-08: The front asks for 'family history' generally, but the back specifies 'a close relative', and the quotes list multiple risk factors (smoking, BP, etc.) so the back is not the only answer derivable from the quotes for the broad question asked.
- acute-coronary-syndrome (qwen), 2026-12-08: The quote states that diagnosis requires 'tests including an electrocardiogram (ECG) and blood tests', so blood tests are also needed to find out if someone is having a heart attack, making the front imprecise for a single answer.

### stands_alone (20): the front does not name the condition or situation

- pericarditis (llama), 2026-12-09: The front does not make sense on its own without the context of the question about the chronic phase of pericardial disease.
- abdominal-aortic-aneurysm (qwen), 2026-12-08: The question is overly specific to a single 2023 article's finding ('potentially amplified') rather than general medical knowledge, and 'stands_alone' is weak because the premise of a 'sex difference' being modified by smoking in this specific way is not a sta
- acute-coronary-syndrome (gemini), 2026-12-08: The front lacks the context of a heart attack, making it fail the stands_alone criterion.

### answer_right (10): the back says more, less or other than the quotes

- acute-coronary-syndrome (qwen), 2026-12-08: The front asks for 'family history' generally, but the back specifies 'a close relative', and the quotes list multiple risk factors (smoking, BP, etc.) so the back is not the only answer derivable from the quotes for the broad question asked.
- aortic-dissection (qwen), 2026-12-08: The quote lists multiple identifiable risk factors (genetic syndrome/MFS, family history, and bicuspid aortic valve), so the back is incomplete and the front allows for multiple correct answers.
- atrial-flutter (qwen), 2026-12-08: The back is incomplete compared to the quotes, which also list congenital heart disease, atrial fibrosis, and cardiomyopathy as common histories.

### worth_knowing (10): trivia

- abdominal-aortic-aneurysm (qwen), 2026-12-08: The question is overly specific to a single 2023 article's finding ('potentially amplified') rather than general medical knowledge, and 'stands_alone' is weak because the premise of a 'sex difference' being modified by smoking in this specific way is not a sta
- aortic-dissection (qwen), 2026-12-08: The statistic (21% left-sided neurological deficits in a specific 2022 cohort of painless dissections) is too granular and niche for a general final-year medical student to be expected to memorize as a standalone fact without context.
- asthma (qwen), 2026-12-08: The front asks for 'features' (plural) implying a list of specific clinical signs (e.g., inability to speak, cyanosis, silent chest), but the back provides a generic definition ('severe symptoms and difficulty breathing') which is too vague and non-specific fo
