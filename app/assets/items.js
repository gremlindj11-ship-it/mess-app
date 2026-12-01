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
  "cards": []
 }
};
