/* Mess-made cards and questions, agreed items only, by topic: { "<topic>": { order: "students", questions: [...], cards: [...] } },
   each item as in content/open/<topic>/questions.json and cards.json, except that each question's options are in the order students
   see (tools/check-questions.mjs order()), not the stored key-first order. order: "students" says so; without it the app shows no questions.
   Written by tools/build-items.mjs, never by hand: an item is here only when two checkers who didn't write it agreed its current wording
   (tools/check-questions.mjs, tools/check-cards.mjs). Calculation questions are left out. Read by app/js/steps.js. */
const ITEMS = {
 "Hypertension": {
  "order": "students",
  "questions": [
   {
    "id": "hbp-confirm-raised-reading",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When clinic and home disagree",
    "stem": "An adult has a raised blood pressure at a first clinic visit, with no hypertensive crisis.",
    "task": "What is the next step to establish the diagnosis?",
    "options": [
     {
      "t": "Start antihypertensive drug treatment",
      "role": "elsewhere",
      "rows": [
       58
      ],
      "why": "The BIHS recommends starting drug treatment after hypertension is confirmed by sustained raised out-of-office readings despite diet and lifestyle advice."
     },
     {
      "t": "Arrange ambulatory or home blood pressure monitoring",
      "role": "key",
      "rows": [
       10,
       11
      ]
     },
     {
      "t": "Diagnose hypertension from this clinic pressure",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "A diagnosis should not be made on one occasion unless there is a hypertensive crisis."
     }
    ],
    "idea": "Outside a hypertensive crisis, a single visit is insufficient for diagnosis. Confirm raised blood pressure by ambulatory or home monitoring."
   },
   {
    "id": "hbp-masked-pattern",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "When clinic and home disagree",
    "stem": "An adult has normal clinic blood pressure and raised readings on home monitoring.",
    "task": "Which blood pressure pattern fits best?",
    "options": [
     {
      "t": "Resistant hypertension",
      "role": "elsewhere",
      "rows": [
       74
      ],
      "why": "The BIHS definition of resistant hypertension requires uncontrolled clinic readings as well as confirmed raised out-of-office values and the specified treatment and exclusions."
     },
     {
      "t": "White coat hypertension",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "White coat hypertension has the reverse pattern: high clinic readings and normal home or ambulatory readings."
     },
     {
      "t": "Masked hypertension",
      "role": "key",
      "rows": [
       14
      ]
     }
    ],
    "idea": "The direction of the discrepancy matters: raised blood pressure outside the clinic with normal clinic readings is masked hypertension."
   },
   {
    "id": "hbp-standing-pressure",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Groups that change the plan",
    "stem": "An adult with diabetes feels dizzy on getting out of a chair and has a seated clinic blood pressure recorded.",
    "task": "Which additional blood pressure measurements address the symptom?",
    "options": [
     {
      "t": "Repeat seated measurements at 1-minute intervals",
      "role": "elsewhere",
      "rows": [
       4,
       17
      ],
      "why": "The routine repeat-measurement protocol uses readings at 1-minute intervals, while this presentation calls for comparing lying and standing pressures."
     },
     {
      "t": "Measure lying and after standing for at least 1 minute",
      "role": "key",
      "rows": [
       17
      ]
     },
     {
      "t": "Record morning and evening readings at home",
      "role": "elsewhere",
      "rows": [
       12,
       17
      ],
      "why": "Morning and evening measurements are part of the home monitoring protocol, while postural symptoms specifically call for lying and standing readings."
     }
    ],
    "idea": "Postural symptoms or a risk factor for autonomic neuropathy such as diabetes call for lying and standing measurements, with the standing reading taken after at least 1 minute."
   },
   {
    "id": "hbp-aldosteronism-clue",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Looking for a cause",
    "stem": "An adult with hypertension develops hypokalaemia on a thiazide.",
    "task": "Which secondary cause should be considered for screening?",
    "options": [
     {
      "t": "Phaeochromocytoma or paraganglioma",
      "role": "elsewhere",
      "rows": [
       30,
       28
      ],
      "why": "Headache, palpitations and excessive sweating with paroxysmal or sustained hypertension can suggest these tumours, while thiazide-induced hypokalaemia supports considering screening for primary aldosteronism."
     },
     {
      "t": "Obstructive sleep apnoea",
      "role": "elsewhere",
      "rows": [
       32,
       28
      ],
      "why": "Snoring, daytime sleepiness, raised body mass index or neck circumference and non-dipping ambulatory blood pressure are clues to sleep apnoea, while thiazide-induced hypokalaemia points to considering screening for primary aldosteronism."
     },
     {
      "t": "Primary aldosteronism",
      "role": "key",
      "rows": [
       28
      ]
     }
    ],
    "idea": "Both spontaneous and thiazide-induced hypokalaemia are reasons to consider screening for primary aldosteronism."
   },
   {
    "id": "hbp-radiofemoral-delay",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Looking for a cause",
    "stem": "An adult with hypertension has a radio-femoral delay and lower blood pressure in the legs.",
    "task": "Which investigation best addresses the suspected secondary cause?",
    "options": [
     {
      "t": "Plasma free or urinary fractionated metanephrines",
      "role": "elsewhere",
      "rows": [
       30,
       34
      ],
      "why": "Metanephrine testing investigates suspected phaeochromocytoma or paraganglioma, while the arm and leg findings point to coarctation."
     },
     {
      "t": "MR angiography or CT of the aorta",
      "role": "key",
      "rows": [
       34
      ]
     },
     {
      "t": "Plasma aldosterone-renin ratio",
      "role": "elsewhere",
      "rows": [
       29,
       34
      ],
      "why": "The aldosterone-renin ratio screens for primary aldosteronism, while radio-femoral delay and lower leg pressures suggest coarctation."
     }
    ],
    "idea": "Radio-femoral delay and lower leg blood pressure suggest aortic coarctation, for which MR angiography or CT of the aorta is recommended."
   },
   {
    "id": "hbp-treatment-threshold",
    "kind": "threshold",
    "answer_first": true,
    "story_step": "Starting a drug, and the target",
    "stem": "An adult follows diet and lifestyle advice and records sustained raised home blood pressure.",
    "task": "What is the BIHS minimum sustained home blood pressure threshold for starting antihypertensive drugs, whatever the cardiovascular risk?",
    "options": [
     {
      "t": "135/85 mmHg",
      "role": "key",
      "rows": [
       58
      ]
     },
     {
      "t": "140/90 mmHg",
      "role": "elsewhere",
      "rows": [
       2
      ],
      "why": "140/90 mmHg is the usual threshold for identifying high blood pressure in a reading taken by a healthcare professional, while the question asks about home readings."
     },
     {
      "t": "Above 180/120 mmHg",
      "role": "elsewhere",
      "rows": [
       83
      ],
      "why": "Above 180/120 mmHg calls for urgent assessment, a different decision from starting drug treatment for confirmed hypertension."
     }
    ],
    "idea": "The BIHS uses a sustained out-of-office pressure of 135/85 mmHg or higher despite diet and lifestyle advice to confirm hypertension for this recommendation."
   },
   {
    "id": "hbp-acute-organ-damage",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Severe and emergency",
    "stem": "An adult presents with raised blood pressure and acute pulmonary oedema.",
    "task": "What is the appropriate referral or follow-up action?",
    "options": [
     {
      "t": "Arrange emergency or same-day referral",
      "role": "key",
      "rows": [
       78,
       85
      ]
     },
     {
      "t": "Confirm hypertension with home or ambulatory monitoring before referral",
      "role": "elsewhere",
      "rows": [
       80,
       78
      ],
      "why": "Out-of-office confirmation is required before routine referral, while this presentation calls for emergency or same-day referral."
     },
     {
      "t": "Arrange a routine hypertension specialist referral",
      "role": "elsewhere",
      "rows": [
       78
      ],
      "why": "Routine referral is used for situations such as suspected secondary hypertension, resistant hypertension or complex polypharmacy, while life-threatening target-organ damage requires emergency or same-day referral."
     }
    ],
    "idea": "Acute pulmonary oedema with raised blood pressure is a hypertensive emergency. Life-threatening target-organ damage changes the referral to emergency or same-day."
   },
   {
    "id": "hbp-severe-without-damage",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Severe and emergency",
    "stem": "Urgent assessment finds severe hypertension without life-threatening end-organ damage.",
    "task": "Which approach to lowering blood pressure is appropriate?",
    "options": [
     {
      "t": "Use oral therapy and lower the pressure over days to weeks",
      "role": "key",
      "rows": [
       84
      ]
     },
     {
      "t": "Use intravenous therapy to lower pressure to normal over hours",
      "role": "do not",
      "rows": [
       84,
       88
      ],
      "why": "Severe hypertension without life-threatening end-organ damage calls for oral treatment and reduction over days to weeks."
     },
     {
      "t": "Aim for a partial reduction in mean arterial pressure within 6 to 24 hours",
      "role": "elsewhere",
      "rows": [
       87
      ],
      "why": "A controlled partial fall in mean arterial pressure over the first 6 to 24 hours is the aim in hypertensive emergencies, while this case has no life-threatening end-organ damage."
     }
    ],
    "idea": "In severe hypertension without life-threatening end-organ damage, lower blood pressure over days to weeks using oral therapy."
   }
  ],
  "cards": [
   {
    "id": "hbp-clinic-threshold",
    "kind": "trap",
    "front": "From what blood pressure is a reading taken by a healthcare professional usually considered high?",
    "back": "140/90 mmHg or higher.",
    "rows": [
     2
    ],
    "story_step": "What counts as high"
   },
   {
    "id": "hbp-home-threshold",
    "kind": "trap",
    "front": "From what blood pressure is a home reading usually considered high?",
    "back": "135/85 mmHg or higher.",
    "rows": [
     2
    ],
    "story_step": "What counts as high"
   },
   {
    "id": "hbp-confirm",
    "kind": "recall",
    "front": "How should a diagnosis of hypertension be confirmed after a raised blood pressure reading?",
    "back": "Use ambulatory or home blood pressure monitoring.",
    "rows": [
     10
    ],
    "story_step": "What counts as high"
   },
   {
    "id": "hbp-higher-arm",
    "kind": "recall",
    "front": "Which arm should be used for blood pressure measurements if the readings differ significantly between arms?",
    "back": "Use the arm with the higher measurements.",
    "rows": [
     5
    ],
    "story_step": "Measuring it properly"
   },
   {
    "id": "hbp-abnormal-rhythm",
    "kind": "trap",
    "front": "How should blood pressure be measured in someone with an abnormal heart rhythm such as atrial fibrillation?",
    "back": "Measure manually by auscultation because semi-automatic devices are unreliable in people with abnormal heart rhythms.",
    "rows": [
     9
    ],
    "story_step": "Measuring it properly"
   },
   {
    "id": "hbp-white-coat",
    "kind": "trap",
    "front": "What blood pressure pattern defines white coat hypertension?",
    "back": "High clinic or office pressure with normal ambulatory or home pressure.",
    "rows": [
     13
    ],
    "story_step": "When clinic and home disagree"
   },
   {
    "id": "hbp-masked",
    "kind": "trap",
    "front": "What blood pressure pattern defines masked hypertension?",
    "back": "Normal clinic or office pressure with raised ambulatory or home pressure.",
    "rows": [
     14
    ],
    "story_step": "When clinic and home disagree"
   },
   {
    "id": "hbp-masked-targets",
    "kind": "recall",
    "front": "In masked hypertension, should treatment be guided by clinic targets or by out-of-office targets?",
    "back": "Out-of-office blood pressure targets.",
    "rows": [
     15
    ],
    "story_step": "When clinic and home disagree"
   },
   {
    "id": "hbp-primary-cause",
    "kind": "trap",
    "front": "What distinguishes primary hypertension in terms of a treatable underlying cause?",
    "back": "Primary hypertension has no specific, identifiable underlying cause that can be treated.",
    "rows": [
     19
    ],
    "story_step": "Why it happens"
   },
   {
    "id": "hbp-apnoea-mechanism",
    "kind": "why",
    "front": "How does obstructive sleep apnoea cause night-time blood pressure spikes and sustained daytime hypertension?",
    "back": "Interrupted breathing activates sympathetic nerves.",
    "rows": [
     33
    ],
    "story_step": "Why it happens"
   },
   {
    "id": "hbp-aldosterone-test",
    "kind": "recall",
    "front": "What plasma measurement is used to screen for primary aldosteronism as a cause of hypertension?",
    "back": "The plasma aldosterone–renin ratio.",
    "rows": [
     29
    ],
    "story_step": "Looking for a cause"
   },
   {
    "id": "hbp-aldosterone-potassium",
    "kind": "recall",
    "front": "What should be corrected before measuring the plasma aldosterone–renin ratio to screen for primary aldosteronism?",
    "back": "Hypokalaemia should be corrected.",
    "rows": [
     29
    ],
    "story_step": "Looking for a cause"
   },
   {
    "id": "hbp-coarctation-imaging",
    "kind": "recall",
    "front": "What imaging is recommended for suspected aortic coarctation as a cause of hypertension?",
    "back": "MR angiography or CT of the aorta.",
    "rows": [
     34
    ],
    "story_step": "Looking for a cause"
   },
   {
    "id": "hbp-albuminuria-measure",
    "kind": "recall",
    "front": "What is recommended as a more robust measure of albuminuria than a urine dipstick when assessing possible hypertension-related organ damage?",
    "back": "A formal urinary albumin:creatinine ratio.",
    "rows": [
     46
    ],
    "story_step": "What it damages, and looking for it"
   },
   {
    "id": "hbp-retinal-exam",
    "kind": "recall",
    "front": "What eye examination should all patients presenting with severely raised blood pressure have to assess for malignant hypertension?",
    "back": "Fundoscopy, with a slit lamp and pupil dilation if necessary.",
    "rows": [
     49
    ],
    "story_step": "What it damages, and looking for it"
   },
   {
    "id": "hbp-salt",
    "kind": "recall",
    "front": "To below what daily amount of salt, given as a range in grams (x to y g), should people with hypertension be encouraged to cut their intake?",
    "back": "Less than 5 to 6 g per day.",
    "rows": [
     51
    ],
    "story_step": "Lifestyle, for everyone"
   },
   {
    "id": "hbp-lifestyle",
    "kind": "recall",
    "front": "Which people with hypertension should be offered advice on lifestyle changes?",
    "back": "Lifestyle interventions should be recommended for all people with hypertension.",
    "rows": [
     54
    ],
    "story_step": "Lifestyle, for everyone"
   },
   {
    "id": "hbp-start-drug",
    "kind": "recall",
    "front": "Above what sustained home or ambulatory blood pressure does the British and Irish Hypertension Society recommend starting drugs, whatever the cardiovascular risk?",
    "back": "135/85 mmHg or higher, despite diet and lifestyle advice.",
    "rows": [
     58
    ],
    "story_step": "Starting a drug, and the target"
   },
   {
    "id": "hbp-target-setting",
    "kind": "trap",
    "front": "How do British and Irish Hypertension Society treatment targets compare between clinic readings, a 7-day home average and a daytime ambulatory average?",
    "back": "The society recommends the same target for each of these measurement settings.",
    "rows": [
     72
    ],
    "story_step": "Starting a drug, and the target"
   },
   {
    "id": "hbp-cuff-over-clothing",
    "kind": "trap",
    "front": "How can putting a blood pressure cuff over clothing affect the diagnosis of resistant hypertension?",
    "back": "It may overestimate blood pressure and lead to a false diagnosis of resistant hypertension.",
    "rows": [
     7
    ],
    "story_step": "When it won't come down"
   },
   {
    "id": "hbp-resistant-refer",
    "kind": "recall",
    "front": "What referral should be considered when blood pressure stays above target despite drug and non-drug interventions after confirming resistant hypertension and excluding pseudo-resistance?",
    "back": "Consider referral to a hypertension specialist.",
    "rows": [
     77
    ],
    "story_step": "When it won't come down"
   },
   {
    "id": "hbp-urgent-threshold",
    "kind": "recall",
    "front": "Above what blood pressure does the British and Irish Hypertension Society call for urgent assessment?",
    "back": "Above 180/120 mmHg.",
    "rows": [
     83
    ],
    "story_step": "Severe and emergency"
   },
   {
    "id": "hbp-severe-reduction",
    "kind": "trap",
    "front": "How quickly should blood pressure be lowered in severe hypertension without life-threatening end-organ damage?",
    "back": "Over days to weeks rather than hours.",
    "rows": [
     84
    ],
    "story_step": "Severe and emergency"
   },
   {
    "id": "hbp-organ-damage-referral",
    "kind": "recall",
    "front": "How urgently should an adult with raised blood pressure and life-threatening target-organ damage be referred to secondary care?",
    "back": "Emergency or same-day referral is recommended.",
    "rows": [
     78
    ],
    "story_step": "Severe and emergency"
   },
   {
    "id": "hbp-young-onset-review",
    "kind": "recall",
    "front": "Who should review an adult whose hypertension was diagnosed before age 40?",
    "back": "A hypertension specialist should review them to exclude secondary causes and optimise treatment.",
    "rows": [
     81
    ],
    "story_step": "Groups that change the plan"
   },
   {
    "id": "hbp-postural-target",
    "kind": "trap",
    "front": "Which blood pressure target should guide treatment in someone with postural hypotension?",
    "back": "A standing blood pressure target.",
    "rows": [
     18
    ],
    "story_step": "Groups that change the plan"
   }
  ]
 }
};
