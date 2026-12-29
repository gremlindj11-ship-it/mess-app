# Open-source writing queue

One topic a row, in order. The writer takes the next rows whose folder does not exist yet (`content/open/<folder>/`).
**Skip any topic that has a `draft/<folder>` branch** (the content line wrote it already; a second set only makes a duplicate). On 30 Nov those are `fit-notes`, `fitness-to-drive` and `notifiable-diseases` (not in the tables below, so don't add them); `aortic-stenosis`, `hyperlipidaemia` and `pulmonary-embolism` came from drafts and are done.
Sources are saved copies in `content/open-sources/<id>.json`. Read them only with `node tools/find-open.mjs show <id>`.
A topic may also use any other saved source that covers it. `hypertension` is done and is the worked example.

## Cardiovascular
| Folder | Topic name in Mess | Saved sources |
|---|---|---|
| atrial-fibrillation | Atrial fibrillation | nhs-atrial-fibrillation, pmc11666470, pmc8744894 |
| atrial-flutter | Atrial flutter | pmc11262378, nhs-supraventricular-tachycardia-svt, nhs-atrial-fibrillation |
| acute-coronary-syndrome | Acute coronary syndrome | nhs-heart-attack, pmc6855329, pmc7408729, nhs-coronary-heart-disease |
| angina | Angina | nhs-angina, pmc7035719, pmc9409871, nhs-coronary-heart-disease |
| heart-failure | Heart failure | nhs-heart-failure, pmc7021648, pmc8898236, pmc6818035 |
| hyperlipidaemia | Hyperlipidaemia | nhs-high-cholesterol, pmc8363437, pmc9324773 |
| aortic-stenosis | Aortic stenosis | pmc8486019, pmc10417789, nhs-heart-valve-disease, nhs-aortic-valve-replacement |
| mitral-regurgitation | Mitral regurgitation | nhs-mitral-valve-problems, pmc11396481, pmc10036770, nhs-heart-valve-disease |
| infective-endocarditis | Infective endocarditis | nhs-endocarditis, pmc7937698, pmc9329978 |
| pericarditis | Pericarditis | nhs-pericarditis, pmc12263481, pmc9683083 |
| aortic-dissection | Aortic dissection | pmc9605578, pmc9602170, pmc8627055 |
| abdominal-aortic-aneurysm | Abdominal aortic aneurysm | nhs-abdominal-aortic-aneurysm, pmc10749949, pmc9506302 |
| peripheral-arterial-disease | Peripheral arterial disease | nhs-peripheral-arterial-disease-pad, pmc9320565, pmc8645843, pmc10284269 |
| deep-vein-thrombosis | Deep vein thrombosis | nhs-deep-vein-thrombosis-dvt, pmc10601227, pmc7286578, pmc9964264 |
| pulmonary-embolism | Pulmonary embolism | nhs-pulmonary-embolism, pmc9504600, pmc9104204, pmc6375098, pmc9964264 |

### Elsewhere in the world: cardiovascular
Saved sources for the fourth required group. Use them for any topic they bear on.
| Saved source | What it covers | Topics it serves |
|---|---|---|
| pmc8878614, pmc7757241 | Rheumatic fever and rheumatic heart disease | mitral-regurgitation, aortic-stenosis, infective-endocarditis, heart-failure, atrial-fibrillation |
| pmc6614205, pmc7218776 | Chagas disease and its heart disease | heart-failure, atrial-fibrillation |
| pmc8510921 | Peripartum cardiomyopathy | heart-failure |

## Next ten: the most-tested conditions not yet written (sources saved 30 Nov)
Stroke's and type 2 diabetes's NHS pages are split over several pages; use them all.
| Folder | Topic name in Mess | Saved sources |
|---|---|---|
| pneumonia | Pneumonia | nhs-pneumonia, pmc7533148, pmc10950989 |
| diabetes-type-2 | Diabetes type 2 | nhs-type-2-diabetes, nhs-type-2-diabetes-symptoms, nhs-type-2-diabetes-understanding-medication, pmc7503727, pmc11445387 |
| diabetic-ketoacidosis | Diabetic ketoacidosis | nhs-diabetic-ketoacidosis, pmc10289692, pmc10416834 |
| stroke | Stroke | nhs-stroke, nhs-stroke-symptoms, nhs-stroke-causes, nhs-stroke-diagnosis, nhs-stroke-treatment, nhs-stroke-recovery, pmc10079392 |
| sepsis | Sepsis | nhs-sepsis, pmc10179263 |
| acute-kidney-injury | Acute kidney injury | nhs-acute-kidney-injury, pmc6346585, pmc9408949 |
| chronic-kidney-disease | Chronic kidney disease | nhs-kidney-disease, pmc10478756 |
| urinary-tract-infection | Urinary tract infection | nhs-urinary-tract-infections-utis, pmc10145414 |
| hypothyroidism | Hypothyroidism | nhs-underactive-thyroid-hypothyroidism, pmc6367787, pmc8528480 |
| iron-deficiency-anaemia | Iron deficiency anaemia | nhs-iron-deficiency-anaemia, pmc9029079, pmc9827648 |

### Elsewhere in the world: next ten
| Saved source | What it covers | Topics it serves |
|---|---|---|
| pmc10341596 | Global burden of community-acquired pneumonia in adults | pneumonia |
| pmc10196933 | Global stroke guidelines compared, by resource level (World Stroke Organization) | stroke |
| pmc11348270 | Global burden of sepsis and septic shock | sepsis |
| pmc11677577 | Chronic kidney disease of unknown cause in rural farming communities | chronic-kidney-disease |
| pmc7098994 | Type 2 diabetes care across Africa. Its file has no single region: end each line with `\| @sub-Saharan Africa` or `\| @LMIC`, exactly as the sentence says | diabetes-type-2 |
| pmc9831712 | Iron deficiency anaemia in adolescents in developing countries | iron-deficiency-anaemia |

No saved Elsewhere source yet for diabetic-ketoacidosis, acute-kidney-injury, urinary-tract-infection or hypothyroidism: leave those items uncovered.

## Epilepsy, statistics and receptors (sources saved 30 Nov, from Sofia's revision list)
Sofia's revision doc lists what to cover. Its tables are from memory and from guidance Mess may not use: **never read it as content or give it to a model.** Write only from the sources below.
| Folder | Topic name in Mess | Saved sources |
|---|---|---|
| epilepsy | Epilepsy (adults and children, including the drugs) | nhs-epilepsy, nhs-sodium-valproate, nhs-lamotrigine, nhs-levetiracetam, nhs-carbamazepine, mhra-valproate-reproductive-risks, pmc12174947, pmc6352402, pmc11070715 |
| febrile-seizure | Febrile seizure | nhs-febrile-seizures, pmc6352402 |
| statistical-tests | Statistical tests (not yet a Mess topic: In practice) | pmc13677108, pmc11333961, pmc11506617 |
| receptor-agonists-and-antagonists | Receptor agonists and antagonists (not yet a Mess topic: In practice) | pmc10941088, pmc6935684, pmc7564766 |

- Drug management for epilepsy comes only from the NHS and MHRA pages (valproate: MHRA). No drug choice, dose or first-line order from a review.
- No open source found for: ethosuximide (no NHS page), a UK first-line choice by seizure type, and a finals-level receptor primer (the three receptor reviews are research-level, so expect most items uncovered). Statistics has no NHS page; the three reviews are general.

### Elsewhere in the world: epilepsy
| Saved source | What it covers | Topics it serves |
|---|---|---|
| pmc13588522 | Taenia solium (pork tapeworm) and neurocysticercosis: how often it causes seizures and how it presents, where it is endemic. Its file has no single region: end each line with `\| @global` or `\| @LMIC` as the sentence says | epilepsy |

## Batch 4: NHS pages for 24 more common topics (sources saved 7 Dec)
NHS website pages only (OGL v3). No review articles or Elsewhere sources are saved yet, so each topic's Elsewhere group, and anything beyond the NHS pages, stays uncovered for now. Treatment lines carry the page's own words; no drug choice or dose beyond what a page says.

| Folder | Topic name in Mess | Saved sources |
|---|---|---|
| tuberculosis | Tuberculosis | nhs-tuberculosis-tb, nhs-tuberculosis-tb-causes, nhs-tuberculosis-tb-diagnosis, nhs-tuberculosis-tb-symptoms, nhs-tuberculosis-tb-treatment |
| cirrhosis | Cirrhosis | nhs-cirrhosis, nhs-cirrhosis-symptoms, nhs-cirrhosis-treatment |
| acute-pancreatitis | Acute pancreatitis | nhs-acute-pancreatitis, nhs-acute-pancreatitis-causes, nhs-acute-pancreatitis-diagnosis, nhs-acute-pancreatitis-symptoms, nhs-acute-pancreatitis-treatment |
| gallstones | Gallstones | nhs-gallstones, nhs-gallstones-causes, nhs-gallstones-diagnosis, nhs-gallstones-symptoms, nhs-gallstones-treatment |
| appendicitis | Appendicitis | nhs-appendicitis, nhs-appendicitis-diagnosis, nhs-appendicitis-symptoms, nhs-appendicitis-treatment |
| inflammatory-bowel-disease | Inflammatory bowel disease | nhs-crohns-disease, nhs-crohns-disease-causes, nhs-crohns-disease-diagnosis, nhs-crohns-disease-symptoms, nhs-crohns-disease-treatment, nhs-inflammatory-bowel-disease, nhs-ulcerative-colitis, nhs-ulcerative-colitis-causes, nhs-ulcerative-colitis-diagnosis, nhs-ulcerative-colitis-treatment |
| coeliac-disease | Coeliac disease | nhs-coeliac-disease, nhs-coeliac-disease-causes, nhs-coeliac-disease-diagnosis, nhs-coeliac-disease-symptoms, nhs-coeliac-disease-treatment |
| hyperthyroidism | Hyperthyroidism | nhs-overactive-thyroid-hyperthyroidism, nhs-overactive-thyroid-hyperthyroidism-causes, nhs-overactive-thyroid-hyperthyroidism-diagnosis, nhs-overactive-thyroid-hyperthyroidism-symptoms, nhs-overactive-thyroid-hyperthyroidism-treatment |
| meningitis | Meningitis | nhs-meningitis, nhs-meningitis-causes, nhs-meningitis-symptoms, nhs-meningitis-treatment |
| subarachnoid-haemorrhage | Subarachnoid haemorrhage | nhs-subarachnoid-haemorrhage, nhs-subarachnoid-haemorrhage-causes, nhs-subarachnoid-haemorrhage-diagnosis, nhs-subarachnoid-haemorrhage-treatment |
| migraine | Migraine | nhs-migraine, nhs-migraine-causes, nhs-migraine-diagnosis, nhs-migraine-symptoms, nhs-migraine-treatment |
| parkinsons-disease | Parkinson's disease | nhs-parkinsons-disease, nhs-parkinsons-disease-causes, nhs-parkinsons-disease-diagnosis, nhs-parkinsons-disease-symptoms, nhs-parkinsons-disease-treatment |
| transient-ischaemic-attack | Transient ischaemic attack | nhs-transient-ischaemic-attack-tia, nhs-transient-ischaemic-attack-tia-causes, nhs-transient-ischaemic-attack-tia-diagnosis, nhs-transient-ischaemic-attack-tia-symptoms, nhs-transient-ischaemic-attack-tia-treatment |
| anaphylaxis | Anaphylaxis | nhs-anaphylaxis, nhs-anaphylaxis-treatment |
| gout | Gout | nhs-gout, nhs-gout-causes, nhs-gout-diagnosis, nhs-gout-symptoms, nhs-gout-treatment |
| rheumatoid-arthritis | Rheumatoid arthritis | nhs-rheumatoid-arthritis, nhs-rheumatoid-arthritis-causes, nhs-rheumatoid-arthritis-diagnosis, nhs-rheumatoid-arthritis-symptoms, nhs-rheumatoid-arthritis-treatment |
| osteoarthritis | Osteoarthritis | nhs-osteoarthritis, nhs-osteoarthritis-symptoms, nhs-osteoarthritis-treatment |
| pre-eclampsia | Pre-eclampsia | nhs-pre-eclampsia, nhs-pre-eclampsia-causes, nhs-pre-eclampsia-diagnosis, nhs-pre-eclampsia-treatment |
| ectopic-pregnancy | Ectopic pregnancy | nhs-ectopic-pregnancy, nhs-ectopic-pregnancy-diagnosis, nhs-ectopic-pregnancy-symptoms, nhs-ectopic-pregnancy-treatment |
| kidney-stones | Kidney stones | nhs-kidney-stones, nhs-kidney-stones-causes, nhs-kidney-stones-diagnosis, nhs-kidney-stones-symptoms, nhs-kidney-stones-treatment |
| gord | GORD | nhs-heartburn-and-acid-reflux, nhs-heartburn-and-acid-reflux-causes, nhs-heartburn-and-acid-reflux-diagnosis, nhs-heartburn-and-acid-reflux-symptoms, nhs-heartburn-and-acid-reflux-treatment |
| diabetes-type-1 | Diabetes type 1 | nhs-type-1-diabetes, nhs-type-1-diabetes-symptoms, nhs-type-1-diabetes-treatment |
| osteoporosis | Osteoporosis | nhs-osteoporosis, nhs-osteoporosis-causes, nhs-osteoporosis-treatment |
| depression | Depression | nhs-depression-in-adults, nhs-depression-in-adults-causes, nhs-depression-in-adults-symptoms, nhs-depression-in-adults-treatment |

Not saved: pneumothorax (the NHS address tried, /conditions/collapsed-lung-pneumothorax/, did not answer).

## Respiratory (re-traced from the old stories: NICE's reply, 26 Nov)
| Folder | Topic name in Mess | Saved sources |
|---|---|---|
| copd | COPD | nhs-copd, pmc8539950 |
| asthma | Asthma | nhs-asthma, pmc6591438, pmc7253669 |
| pleural-effusion | Pleural effusion | pmc9601808, pmc7695997 |
| respiratory-failure | Respiratory failure | pmc6658637, pmc11486880 |

No NHS or GOV.UK page exists for pleural effusion or respiratory failure (27 Nov: both 404), so those two can't pass stage 1 until one is found.
Sofia, 27 Nov: no waiver. Both now have understanding statements from the CC BY reviews (28 Nov); management stays uncovered until a UK source turns up (each extraction-record.md says so).

### Elsewhere in the world: respiratory
Saved sources for the fourth required group. Use them for any topic they bear on.
| Saved source | What it covers | Topics it serves |
|---|---|---|
| pmc13000056 | Tuberculous pleural effusion | pleural-effusion |
| pmc6591438 | Asthma around the world (epidemiology) | asthma |

## Drug classes, for drug-name endings (sources saved 1 Dec)

Folder: `content/open/drug-classes`. One statement per drug: which class the NHS medicine page says it belongs to, quoting that sentence ("Ramipril is a type of medicine called an angiotensin-converting enzyme (ACE) inhibitor"). Nothing else: no uses, doses or side effects in this folder. A page that names no class gets no statement.
Endings are never written as statements. Once two checkers agree the class rows, `tools/drug-endings.mjs` (to come) shows an ending only as a pattern across agreed rows of the same class (two or more drugs sharing it), never as a claim of its own.
Licence: NHS website content, OGL v3 under the NHS website terms (commercial use allowed; no suggestion of NHS endorsement; adapted text carries the OGL statement).
No NHS page found (404 on the common-questions page) for: warfarin, enoxaparin, aspirin, ticagrelor, alteplase, amiodarone, spironolactone, GTN, salbutamol, tiotropium, prednisolone, hydrocortisone, dexamethasone, co-amoxiclav, piperacillin-tazobactam, gentamicin, ceftriaxone, terlipressin, insulin, levothyroxine, calcium gluconate, zoledronic acid, nimodipine, chlordiazepoxide, levodopa, ibuprofen, paracetamol, adrenaline, acetylcysteine, thiamine, clozapine, magnesium sulfate, oxytocin, acetazolamide, co-codamol, buprenorphine, macrogol, beclometasone, budesonide, canagliflozin. Leave those uncovered.
7 Dec: the NHS "about" pages were tried for the 20 saved medicines whose questions page names no class, and for the missing ones. Eight name a class and are saved (`nhs-<drug>-about`: alendronic acid, buprenorphine, clopidogrel, ibuprofen, lithium, low-dose aspirin, salbutamol, thiamine). The NHS has taken down its labetalol, tiotropium and co-careldopa pages. The other pages name no class (allopurinol, carbimazole, colchicine, dapagliflozin, donepezil, empagliflozin, gabapentin, gliclazide, lamotrigine, levetiracetam, mesalazine, metformin, pregabalin, simvastatin, sumatriptan, tamsulosin, paracetamol, co-codamol, beclometasone, budesonide): those need another source that names the class.
7 Dec: MHRA Public Assessment Reports (lay summary only, `mhra-par-<drug>`) are saved for gliclazide, metformin, dapagliflozin, empagliflozin and pregabalin; each names the group the medicine belongs to. Reports were found for lamotrigine, levetiracetam and clopidogrel too, but their lay summaries name no group, so they are not saved. Not found yet (the web search gave a product information file, a report with no lay summary, or a dead address): labetalol, simvastatin, allopurinol, colchicine, gabapentin, sumatriptan, alendronic acid, lithium, carbimazole, donepezil, mesalazine, tamsulosin. Not searched yet: the 40 medicines with no NHS page.

| folder | Mess topic | saved sources |
|---|---|---|
| drug-classes | Drug classes | nhs-aciclovir-questions nhs-alendronic-acid-questions nhs-allopurinol-questions nhs-amlodipine-questions nhs-amoxicillin-questions nhs-apixaban-questions nhs-atenolol-questions nhs-atorvastatin-questions nhs-bisoprolol-questions nhs-candesartan-questions nhs-carbimazole-questions nhs-cetirizine-questions nhs-clarithromycin-questions nhs-clopidogrel-questions nhs-codeine-questions nhs-colchicine-questions nhs-dapagliflozin-questions nhs-diclofenac-questions nhs-digoxin-questions nhs-donepezil-questions nhs-doxycycline-questions nhs-empagliflozin-questions nhs-enalapril-questions nhs-esomeprazole-questions nhs-ferrous-sulfate-questions nhs-fexofenadine-questions nhs-flucloxacillin-questions nhs-furosemide-questions nhs-gabapentin-questions nhs-gliclazide-questions nhs-hydroxocobalamin-questions nhs-hydroxychloroquine-questions nhs-indapamide-questions nhs-irbesartan-questions nhs-labetalol-questions nhs-lamotrigine-questions nhs-lansoprazole-questions nhs-levetiracetam-questions nhs-lisinopril-questions nhs-lithium-questions nhs-lorazepam-questions nhs-losartan-questions nhs-mesalazine-questions nhs-metformin-questions nhs-methotrexate-questions nhs-metoprolol-questions nhs-mirtazapine-questions nhs-morphine-questions nhs-nitrofurantoin-questions nhs-olanzapine-questions nhs-omeprazole-questions nhs-perindopril-questions nhs-phenoxymethylpenicillin-questions nhs-pravastatin-questions nhs-pregabalin-questions nhs-propranolol-questions nhs-ramipril-questions nhs-rosuvastatin-questions nhs-senna-questions nhs-sertraline-questions nhs-simvastatin-questions nhs-sodium-valproate-questions nhs-sumatriptan-questions nhs-tamsulosin-questions nhs-tramadol-questions nhs-trimethoprim-questions nhs-valsartan-questions nhs-alendronic-acid-about nhs-buprenorphine-about nhs-clopidogrel-about nhs-ibuprofen-about nhs-lithium-about nhs-low-dose-aspirin-about nhs-salbutamol-about nhs-thiamine-about mhra-par-gliclazide mhra-par-metformin mhra-par-dapagliflozin mhra-par-empagliflozin mhra-par-pregabalin |

## Second sources for figures (check-numbers.mjs reads these rows)

Saved so a figure in an agreed row can be matched in a second allowed source (content pipeline stage 5). Not for writing new statements unless a topic's writer is told to.

| folder | Mess topic | saved sources |
|---|---|---|
| hypertension | Hypertension | nhs-blood-pressure-test nhs-salt nhs-alcohol-risks nhs-spironolactone nhs-amlodipine-how nhs-indapamide-how nhs-bendroflumethiazide-how pmc11389756 pmc13634295 pmc11533979 pmc13714811 pmc7825668 |
| addisons-disease | Addison's disease | wikipedia-addisons-disease |
| bronchiolitis | Bronchiolitis | wikipedia-bronchiolitis |
| endometriosis | Endometriosis | wikipedia-endometriosis |
| anxiety | Anxiety | wikipedia-anxiety |
| chlamydia | Chlamydia | wikipedia-chlamydia |
| diverticulitis | Diverticulitis | wikipedia-diverticulitis |
| croup | Croup | wikipedia-croup |
| peptic-ulcer | Peptic ulcer | wikipedia-peptic-ulcer |
| miscarriage | Miscarriage | wikipedia-miscarriage |
| kawasaki-disease | Kawasaki disease | wikipedia-kawasaki-disease |
| gonorrhoea | Gonorrhoea | wikipedia-gonorrhoea |
| hypertension | Hypertension | wikipedia-hypertension |
| hyperlipidaemia | Hyperlipidaemia | wikipedia-hyperlipidaemia |
| pulmonary-embolism | Pulmonary embolism | wikipedia-pulmonary-embolism |
| aortic-stenosis | Aortic stenosis | wikipedia-aortic-stenosis |
| atrial-fibrillation | Atrial fibrillation | wikipedia-atrial-fibrillation |
| heart-failure | Heart failure | wikipedia-heart-failure |
| angina | Angina | wikipedia-angina |
| acute-coronary-syndrome | Acute coronary syndrome | wikipedia-acute-coronary-syndrome |
| aortic-dissection | Aortic dissection | wikipedia-aortic-dissection |
| abdominal-aortic-aneurysm | Abdominal aortic aneurysm | wikipedia-abdominal-aortic-aneurysm |
| asthma | Asthma | wikipedia-asthma |
| chronic-kidney-disease | Chronic kidney disease | wikipedia-chronic-kidney-disease |
| infective-endocarditis | Infective endocarditis | wikipedia-infective-endocarditis |
| mitral-regurgitation | Mitral regurgitation | wikipedia-mitral-regurgitation |
| respiratory-failure | Respiratory failure | wikipedia-respiratory-failure |
| sarcoidosis | Sarcoidosis | wikipedia-sarcoidosis |
| stroke | Stroke | wikipedia-stroke |
| systemic-lupus-erythematosus | Systemic lupus erythematosus | wikipedia-lupus |

## Second sources for figures, 25 Dec 2026
Saved sources that repeat a figure another topic was held for (found by script, read once by Claude). Every match waits for the judge.

| Folder | Topic name in Mess | Saved sources |
|---|---|---|
| abdominal-aortic-aneurysm | Abdominal aortic aneurysm (figures) | nhs-abdominal-aortic-aneurysm-screening |
| acute-kidney-injury | Acute kidney injury (figures) | pmc10179263, pmc13135147 |
| acute-pancreatitis | Acute pancreatitis (figures) | pmc13115593, pmc9406704 |
| acute-stress-reaction | Acute stress reaction (figures) | pmc13527836 |
| alcohol-activity-and-diet-advice | Alcohol, activity and diet advice (figures) | govuk-cmo-alcohol, nhs-transient-ischaemic-attack-tia-treatment |
| alcohol-misuse | Alcohol misuse (figures) | nhs-alcohol-misuse-treatment, gov-alcohol-10-medicines, pmc6539562 |
| alendronic-acid | Alendronic acid (figures) | nhs-alendronic-acid-how |
| alteplase | Alteplase (figures) | pmc11091392 |
| aortic-stenosis | Aortic stenosis (figures) | nhs-mitral-valve-problems |
| aspirin | Aspirin (figures) | nhs-low-dose-aspirin-who |
| atorvastatin | Atorvastatin (figures) | nhs-atorvastatin-questions |
| atrial-fibrillation | Atrial fibrillation (figures) | pmc9225082 |
| autonomic-neuropathy | Autonomic neuropathy (figures) | pmc11604676, pmc5533816 |
| b12-deficiency | B12 deficiency (figures) | pmc8471716 |
| cardiac-arrest | Cardiac arrest (figures) | pmc3226361 |
| ceftriaxone | Ceftriaxone (figures) | pmc13509295 |
| cervical-cancer | Cervical cancer (figures) | nhs-vulval-cancer-causes, nhs-cervical-screening |
| children-and-consent | Children and consent (figures) | govuk-confidentiality-code, nhs-consent-to-treatment |
| chlamydia | Chlamydia (figures) | nhs-epididymitis, pmc9224192 |
| chronic-kidney-disease | Chronic kidney disease (figures) | pmc10970506 |
| cirrhosis | Cirrhosis (figures) | pmc12251219 |
| clostridioides-difficile-infection | Clostridioides difficile infection (figures) | pmc13700855 |
| controlled-drugs | Controlled drugs (figures) | mhra-pregabalin-resp |
| covid-19 | COVID-19 (figures) | nhs-covid-19 |
| cystic-fibrosis | Cystic fibrosis (figures) | nhs-cystic-fibrosis-causes |
| deep-vein-thrombosis | Deep vein thrombosis (figures) | nhs-dvt-pregnancy |
| diabetes-type-2 | Diabetes type 2 (figures) | pmc7356684, pmc9572242, pmc11595154 |
| diabetic-ketoacidosis | Diabetic ketoacidosis (figures) | pmc10289692 |
| diabetic-retinopathy | Diabetic retinopathy (figures) | gov-diabetic-eye-screening-programme-overview |
| epilepsy | Epilepsy (figures) | pmc6352402 |
| equality-and-adjustments | Equality and adjustments (figures) | gov-health-disparities-and-health-inequalities-apply, pmc7422602, nhs-kidney-pharmacy-remedies, gov-learning-disabilities-applying-all-our-health, govuk-overprescribing-review |
| essential-tremor | Essential tremor (figures) | pmc7774361 |
| falls | Falls (figures) | bihs-2024-young-onset |
| fitness-to-drive | Fitness to drive (figures) | neurological-disorders-assessing-fitness-to-drive, gov-dvla-appendices |
| fractures | Fractures (figures) | pmc13731475 |
| health-inequalities | Health inequalities (figures) | gov-health-disparities-and-health-inequalities-apply |
| hepatitis | Hepatitis (figures) | pmc12472343 |
| hydroxocobalamin | Hydroxocobalamin (figures) | pmc8471716 |
| idiopathic-intracranial-hypertension | Idiopathic intracranial hypertension (figures) | pmc8307434 |
| iron-deficiency-anaemia | Iron deficiency anaemia (figures) | pmc9827648 |
| irritable-bowel-syndrome | Irritable bowel syndrome (figures) | pmc10644864 |
| kawasaki-disease | Kawasaki disease (figures) | pmc10530964 |
| levothyroxine | Levothyroxine (figures) | pmc5680379 |
| lung-cancer | Lung cancer (figures) | nhs-bowel-cancer-causes |
| magnesium-sulfate | Magnesium sulfate (figures) | pmc6780340 |
| malaria | Malaria (figures) | gov-malaria-migrant |
| menieres-disease | Meniere's disease (figures) | pmc13683429 |
| mental-capacity | Mental capacity (figures) | gov-ipc-diarrhoea, govuk-mca-code, law-ukpga-2025-33 |
| mental-health-act | Mental Health Act (figures) | law-ukpga-2025-33, law-ukpga-2005-9-section-39 |
| mirtazapine | Mirtazapine (figures) | nhs-mirtazapine-questions |
| multiple-myeloma | Multiple myeloma (figures) | pmc11202048 |
| mumps | Mumps (figures) | gov-schools-a-to-z |
| neonatal-jaundice | Neonatal jaundice (figures) | nhs-newborn-jaundice-causes |
| obesity-in-pregnancy | Obesity in pregnancy (figures) | pmc9964264 |
| peripheral-arterial-disease | Peripheral arterial disease (figures) | pmc11908747 |
| peritonitis | Peritonitis (figures) | pmc9917479 |
| pleural-effusion | Pleural effusion (figures) | pmc11130797 |
| polymyalgia-rheumatica | Polymyalgia rheumatica (figures) | nhs-polymyalgia-rheumatica-diagnosis |
| postpartum-haemorrhage | Postpartum haemorrhage (figures) | pmc11451219 |
| pre-eclampsia | Pre-eclampsia (figures) | nhs-pre-eclampsia-causes |
| respiratory-failure | Respiratory failure (figures) | pmc9998250, pmc9648030, pmc11486880, pmc4629769 |
| respiratory-failure-and-arrest | Respiratory arrest and respiratory failure (figures) | pmc9648030, pmc11486880, mhra-benzodiazepines-opioids |
| scarlet-fever | Scarlet fever (figures) | nhs-scarlet-fever |
| screening-programmes | Screening programmes (figures) | gov-bowel-cancer-screening-programme-overview, nhs-diabetic-retinopathy, nhs-type-2-diabetes-understanding-medication, gov-diabetic-eye-screening-programme-overview |
| sepsis | Sepsis (figures) | pmc11277140, pmc11084889, pmc6720037, pmc10179263 |
| septic-arthritis | Septic arthritis (figures) | pmc4053218, pmc7797010 |
| serotonin-syndrome | Serotonin syndrome (figures) | pmc13260176, pmc4941011 |
| statistical-tests | Statistical tests (figures) | pmc13359557, pmc12724097 |
| stroke | Stroke (figures) | pmc7825668 |
| transient-ischaemic-attack | Transient ischaemic attack (figures) | nhs-transient-ischaemic-attack-tia-symptoms |
| travel-health | Travel health (figures) | gov-malaria-migrant |
| upper-gi-bleed | Upper GI bleed (figures) | pmc12387228 |
| vertigo | Vertigo (figures) | pmc13647463, pmc13683429 |
| whooping-cough | Whooping cough (figures) | gov-pertussis-factsheet |
| zoledronic-acid | Zoledronic acid (figures) | gov-bisphosphonates-safety |
| psa-sums | PSA sums rush (figures) | mhra-par-pregabalin, pmc12298487, pmc12328063, pmc11945612, pmc8321897, nhs-co-codamol-how, pmc10605322, pmc12563744, pmc6381801, pmc11843904, pmc5925426, pmc12005956, pmc6004000, pmc4120194, pmc12898709, pmc10603964, pmc11439239, pmc8344968, pmc9760817, pmc11327957, pmc13700855, pmc7096216, pmc11980012, pmc9867198, pmc6480942, pmc11818761, pmc8113698, mhra-pregabalin-resp, mhra-roundup-jun-2026, pmc12165273, pmc8139870, pmc12640676, pmc8761341, pmc12512820, pmc12148406, pmc6947898, pmc11467699, pmc10811429, pmc10792401, pmc13024649, mhra-par-oseltamivir, mhra-oseltamivir-suspension, mhra-par-propranolol, mhra-par-paracetamol-3 |
| psa-rx-round | PSA prescribing round (figures) | pmc8533625, pmc6518419, pmc9736674, gov-malaria-travellers-tablets, mhra-par-oseltamivir, mhra-oseltamivir-suspension, mhra-par-propranolol, mhra-par-paracetamol-3 |
| psa-real-drugs | PSA real drugs (figures) | pmc12563744, pmc12148406, pmc5925426, pmc12005956, pmc11843904, pmc8310704, pmc10244675, pmc11836085, pmc11327957, pmc9456305, pmc11980984, pmc8321897, pmc9245291, pmc6947898, pmc9854763, pmc10179263, pmc12584192, pmc10597714, pmc13415005, pmc7096216, pmc11980012, pmc8113698, pmc12922148, pmc9867198, pmc13774331, gov-bisphosphonates-safety, gov-bisphosphonates-ear, pmc6745992, pmc11162566, pmc9573773, pmc12178830, pmc8567924, pmc5765191, pmc6898951, pmc6337346, pmc11382105, pmc10805424, pmc6480942, pmc10943326, pmc13700855, mhra-par-oseltamivir, mhra-oseltamivir-suspension, mhra-par-propranolol, mhra-par-paracetamol-3 |
