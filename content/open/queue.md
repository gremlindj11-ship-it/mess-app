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
