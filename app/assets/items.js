/* Mess-made cards and questions, agreed items only, by topic: { "<topic>": { order: "students", questions: [...], cards: [...] } },
   each item as in content/open/<topic>/questions.json and cards.json, except that each question's options are in the order students
   see (tools/check-questions.mjs order()), not the stored key-first order. order: "students" says so; without it the app shows no questions.
   Written by tools/build-items.mjs, never by hand: an item is here only when two checkers who didn't write it agreed its current wording
   (tools/check-questions.mjs, tools/check-cards.mjs). Calculation questions are left out. Read by app/js/steps.js. */
const ITEMS = {
 "Atrial fibrillation": {
  "order": "students",
  "questions": [
   {
    "id": "af-call-999",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When to call 999",
    "stem": "A woman with atrial fibrillation has a fast, irregular heartbeat right now. Her face has drooped on one side and her speech is slurred.",
    "task": "What should happen now?",
    "options": [
     {
      "t": "Drive herself to A&E straight away",
      "role": "do not",
      "rows": [
       15
      ],
      "why": "The NHS advice is to call 999 and not to drive yourself to A&E."
     },
     {
      "t": "Call 999 for an ambulance",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "Rest and wait for her next specialist appointment",
      "role": "do not",
      "rows": [
       15
      ],
      "why": "A fast or irregular heartbeat with one-sided weakness or difficulty speaking needs a 999 call now."
     }
    ],
    "idea": "A fast or irregular heartbeat with chest pain, breathlessness, fainting, one-sided weakness, sight loss, confusion or difficulty speaking needs a 999 call; do not drive yourself to A&E."
   },
   {
    "id": "af-why-anticoagulant",
    "kind": "why",
    "answer_first": true,
    "story_step": "Why it matters",
    "stem": "A man with paroxysmal atrial fibrillation asks why he is being offered an anticoagulant when his episodes come and go.",
    "task": "Which explanation is most accurate?",
    "options": [
     {
      "t": "AF raises the risk of clots and stroke, whatever its pattern",
      "role": "key",
      "rows": [
       20,
       8
      ]
     },
     {
      "t": "Anticoagulants are given to slow and steady the heart rate",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Medicines such as beta blockers control rate and rhythm; anticoagulants lower the risk of blood clots or stroke."
     },
     {
      "t": "Stroke risk rises only once AF becomes permanent",
      "role": "do not",
      "rows": [
       20
      ],
      "why": "AF increases thromboembolic risk, including ischaemic stroke, regardless of its temporal pattern."
     }
    ],
    "idea": "AF significantly increases the risk of clots and ischaemic stroke whatever its pattern: untreated, stroke risk is five-fold, and one in five strokes is linked to AF."
   },
   {
    "id": "af-which-pattern",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it shows",
    "stem": "A woman has episodes of a racing, fluttering heartbeat that start and stop on their own without any treatment.",
    "task": "Which pattern of atrial fibrillation does this describe?",
    "options": [
     {
      "t": "Persistent atrial fibrillation",
      "role": "elsewhere",
      "rows": [
       5
      ],
      "why": "In persistent AF, symptoms stop after treatment."
     },
     {
      "t": "Permanent atrial fibrillation",
      "role": "elsewhere",
      "rows": [
       5
      ],
      "why": "In permanent AF, symptoms may be present all the time."
     },
     {
      "t": "Paroxysmal atrial fibrillation",
      "role": "key",
      "rows": [
       5
      ]
     }
    ],
    "idea": "Paroxysmal AF starts and stops on its own; persistent AF stops after treatment; permanent AF may give symptoms all the time."
   },
   {
    "id": "af-no-symptoms",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it shows",
    "stem": "At a routine check-up, a man is found to have an irregular pulse. He feels completely well and has noticed no palpitations.",
    "task": "How should his lack of symptoms be read?",
    "options": [
     {
      "t": "Having no symptoms makes AF unlikely here",
      "role": "do not",
      "rows": [
       4
      ],
      "why": "AF sometimes causes no symptoms and is found at a routine check-up or tests for something else."
     },
     {
      "t": "AF can cause no symptoms, so AF is still possible",
      "role": "key",
      "rows": [
       4
      ]
     },
     {
      "t": "Symptoms track the rhythm closely, so it is harmless",
      "role": "do not",
      "rows": [
       21
      ],
      "why": "In intermittent AF, symptoms and heart rhythm correlate poorly."
     }
    ],
    "idea": "AF sometimes causes no symptoms and is found at a routine check or during tests for something else; symptoms and rhythm correlate poorly."
   },
   {
    "id": "af-gp-next",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Tests",
    "stem": "A GP feels an irregular pulse in a woman with palpitations and thinks she could have atrial fibrillation.",
    "task": "What should the GP do?",
    "options": [
     {
      "t": "Arrange electrical cardioversion today",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Cardioversion resets the rhythm and is a treatment option, not the first step when AF is suspected."
     },
     {
      "t": "Book her for ablation straight away",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Ablation is one treatment option for AF, not the first step when AF is only suspected."
     },
     {
      "t": "Refer her to a heart specialist",
      "role": "key",
      "rows": [
       6
      ]
     }
    ],
    "idea": "If a GP thinks a person could have AF, they refer them to a heart specialist, who asks about symptoms, checks the heart rate and arranges tests such as an ECG."
   },
   {
    "id": "af-treat-the-cause",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Why it happens",
    "stem": "A woman develops atrial fibrillation, and tests show an overactive thyroid that is driving it.",
    "task": "What can improve her AF symptoms?",
    "options": [
     {
      "t": "Treating the condition behind it",
      "role": "key",
      "rows": [
       10,
       13
      ]
     },
     {
      "t": "Ablation as the first treatment",
      "role": "elsewhere",
      "rows": [
       9,
       10
      ],
      "why": "Ablation is a treatment option for AF, but when another condition causes AF, treating that condition can improve symptoms."
     },
     {
      "t": "Stopping all physical activity",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "People with AF should be able to continue most usual activities, including exercise."
     }
    ],
    "idea": "AF can be caused by another condition, such as an overactive thyroid, or a medicine; treating the condition or stopping the medicine can improve symptoms."
   },
   {
    "id": "af-exercise-advice",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Treatment",
    "stem": "A keen amateur runner with atrial fibrillation asks whether he can keep exercising.",
    "task": "What is the best advice?",
    "options": [
     {
      "t": "Keep up most activity, avoid intense exercise and rest during symptoms",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Give up all exercise, as any activity can bring on AF",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "People with AF should be able to continue most usual activities, including exercise."
     },
     {
      "t": "Keep training hard, and push on through any palpitations",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "Intense exercise should be avoided, and people should try not to exercise while having AF symptoms."
     }
    ],
    "idea": "People with AF can usually continue most activities, including exercise, but should avoid intense exercise and not exercise while having symptoms; check with their doctor if unsure."
   },
   {
    "id": "af-which-treatment-rate",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Treatment",
    "stem": "A man with atrial fibrillation has a fast heart rate that needs bringing under control with a daily medicine.",
    "task": "Which treatment is used for this?",
    "options": [
     {
      "t": "Electrical cardioversion",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Cardioversion resets the heart rhythm electrically; it is not a daily medicine."
     },
     {
      "t": "A beta blocker",
      "role": "key",
      "rows": [
       8
      ]
     },
     {
      "t": "An anticoagulant",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Anticoagulants lower the risk of blood clots or stroke; they do not control the heart rate."
     }
    ],
    "idea": "In AF, medicines such as beta blockers control the rate and rhythm, and anticoagulants lower the risk of clots and stroke."
   }
  ],
  "cards": [
   {
    "id": "af-what",
    "kind": "recall",
    "front": "What is atrial fibrillation?",
    "back": "A heart rhythm problem in which the heartbeat is not steady.",
    "rows": [
     2
    ],
    "story_step": "What it is"
   },
   {
    "id": "af-system",
    "kind": "recall",
    "front": "In which of the heart's systems does the problem behind atrial fibrillation lie?",
    "back": "The electrical system that makes the heart beat.",
    "rows": [
     12
    ],
    "story_step": "What it is"
   },
   {
    "id": "af-fibrosis-how",
    "kind": "why",
    "front": "How is fibrosis thought to keep atrial fibrillation going?",
    "back": "Extra fibroblasts and matrix break up muscle bundles and gap junctions, slowing conduction and causing blocks.",
    "rows": [
     18
    ],
    "story_step": "What it is"
   },
   {
    "id": "af-inflammation",
    "kind": "why",
    "front": "What does inflammation contribute to in atrial fibrillation?",
    "back": "Structural and electrophysiological atrial remodelling.",
    "rows": [
     19
    ],
    "story_step": "What it is"
   },
   {
    "id": "af-cause-fix",
    "kind": "recall",
    "front": "If another condition or a medicine is causing atrial fibrillation, what can improve symptoms?",
    "back": "Treating that condition or stopping that medicine.",
    "rows": [
     10
    ],
    "story_step": "Why it happens"
   },
   {
    "id": "af-symptoms",
    "kind": "recall",
    "front": "How does the pulse feel in atrial fibrillation?",
    "back": "Irregular.",
    "rows": [
     3
    ],
    "story_step": "How it shows"
   },
   {
    "id": "af-rate-symptom",
    "kind": "recall",
    "front": "Above what heart rate does a fast heartbeat count as a symptom of atrial fibrillation?",
    "back": "100 beats per minute.",
    "rows": [
     3
    ],
    "story_step": "How it shows"
   },
   {
    "id": "af-silent",
    "kind": "trap",
    "front": "How is atrial fibrillation sometimes found when it causes no symptoms?",
    "back": "At a routine check-up or during tests for something else.",
    "rows": [
     4
    ],
    "story_step": "How it shows"
   },
   {
    "id": "af-paroxysmal",
    "kind": "recall",
    "front": "Paroxysmal atrial fibrillation: how do the symptoms behave?",
    "back": "They start and stop on their own.",
    "rows": [
     5
    ],
    "story_step": "How it shows"
   },
   {
    "id": "af-persistent",
    "kind": "recall",
    "front": "In which pattern of atrial fibrillation do symptoms stop after treatment?",
    "back": "Persistent atrial fibrillation.",
    "rows": [
     5
    ],
    "story_step": "How it shows"
   },
   {
    "id": "af-permanent",
    "kind": "recall",
    "front": "Permanent atrial fibrillation: how do the symptoms behave?",
    "back": "They may be present all the time.",
    "rows": [
     5
    ],
    "story_step": "How it shows"
   },
   {
    "id": "af-symptom-trap",
    "kind": "trap",
    "front": "In intermittent atrial fibrillation, how well do symptoms match the heart rhythm?",
    "back": "Poorly: symptoms are non-specific and may come from other conditions.",
    "rows": [
     21
    ],
    "story_step": "How it shows"
   },
   {
    "id": "af-refer",
    "kind": "recall",
    "front": "A GP thinks a person may have atrial fibrillation. Who do they refer them to?",
    "back": "A heart specialist.",
    "rows": [
     6
    ],
    "story_step": "Tests"
   },
   {
    "id": "af-stroke-fold",
    "kind": "recall",
    "front": "Without treatment, by how much does atrial fibrillation raise the risk of ischaemic stroke?",
    "back": "Five-fold.",
    "rows": [
     20
    ],
    "story_step": "Why it matters"
   },
   {
    "id": "af-stroke-share",
    "kind": "recall",
    "front": "What share of strokes is linked to atrial fibrillation?",
    "back": "One in every five.",
    "rows": [
     20
    ],
    "story_step": "Why it matters"
   },
   {
    "id": "af-anticoag",
    "kind": "recall",
    "front": "What are anticoagulants given for in atrial fibrillation?",
    "back": "To lower the risk of blood clots or stroke.",
    "rows": [
     8
    ],
    "story_step": "Treatment"
   },
   {
    "id": "af-ablation",
    "kind": "recall",
    "front": "What does ablation do in atrial fibrillation?",
    "back": "Destroys a section of the heart using burning, freezing or high-energy electrical pulses.",
    "rows": [
     9
    ],
    "story_step": "Treatment"
   },
   {
    "id": "af-cardioversion",
    "kind": "recall",
    "front": "What does electrical cardioversion do?",
    "back": "Resets the heart rhythm.",
    "rows": [
     9
    ],
    "story_step": "Treatment"
   },
   {
    "id": "af-exercise",
    "kind": "recall",
    "front": "Apart from avoiding intense exercise, when should people with atrial fibrillation try not to exercise?",
    "back": "While they are having symptoms.",
    "rows": [
     11
    ],
    "story_step": "Treatment"
   },
   {
    "id": "af-999",
    "kind": "recall",
    "front": "With a fast or irregular heartbeat now, which one-sided symptom means calling 999?",
    "back": "Weakness or numbness on one side of the face or body.",
    "rows": [
     15
    ],
    "story_step": "When to call 999"
   },
   {
    "id": "af-chagas",
    "kind": "why",
    "front": "Which infection causes a hypercoagulable state in chronic Chagas cardiomyopathy?",
    "back": "T. cruzi infection.",
    "rows": [
     24
    ],
    "story_step": "Elsewhere in the world"
   }
  ]
 },
 "Heart failure": {
  "order": "students",
  "questions": [
   {
    "id": "hf-call-999",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When to get help",
    "stem": "A man with heart failure is at home. He is gasping for breath, cannot speak in sentences and his lips look blue-grey.",
    "task": "What should happen now?",
    "options": [
     {
      "t": "Drive himself to A&E straight away",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "The NHS emergency advice is to call 999 and not to drive yourself to A&E."
     },
     {
      "t": "Ask for an urgent GP appointment or contact NHS 111",
      "role": "elsewhere",
      "rows": [
       15
      ],
      "why": "NHS 111 or an urgent GP appointment is for breathlessness lying down or on everyday activity, pink frothy phlegm or sudden weight gain, not severe breathing difficulty with blue or grey lips."
     },
     {
      "t": "Call 999 for an ambulance",
      "role": "key",
      "rows": [
       16
      ]
     }
    ],
    "idea": "Severe breathing difficulty, blue, grey or pale lips or skin, or passing out are emergencies in heart failure: call 999, and do not drive yourself to A&E."
   },
   {
    "id": "hf-urgent-111",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When to get help",
    "stem": "A woman with heart failure has become breathless when lying flat and her weight has gone up suddenly over a few days. She is talking normally and her lips are a normal colour.",
    "task": "What does the NHS advise she do?",
    "options": [
     {
      "t": "Ask for an urgent GP appointment or contact NHS 111",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "Wait and raise it at a cardiac rehabilitation class",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Cardiac rehabilitation is offered to everyone with heart failure, but new breathlessness lying down and sudden weight gain need urgent advice."
     },
     {
      "t": "Call 999 for an ambulance",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "999 is for severe breathing difficulty with gasping or being unable to speak, blue or grey lips or skin, or passing out."
     }
    ],
    "idea": "Breathlessness lying down or on everyday activity, frothy pink phlegm or sudden weight gain in heart failure need an urgent GP appointment or NHS 111."
   },
   {
    "id": "hf-reduced-or-preserved",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What heart failure means",
    "stem": "A man develops heart failure after an acute coronary syndrome. His heart failure is mainly due to systolic dysfunction.",
    "task": "Which type of heart failure does this describe?",
    "options": [
     {
      "t": "Heart failure with preserved ejection fraction",
      "role": "elsewhere",
      "rows": [
       19
      ],
      "why": "Preserved ejection fraction heart failure is mainly diastolic dysfunction, often from comorbidities such as obesity or chronic kidney disease."
     },
     {
      "t": "Heart failure with reduced ejection fraction",
      "role": "key",
      "rows": [
       20
      ]
     },
     {
      "t": "A heart that has stopped pumping altogether",
      "role": "do not",
      "rows": [
       2
      ],
      "why": "Heart failure means the heart cannot pump blood properly, not that it has stopped."
     }
    ],
    "idea": "Reduced ejection fraction heart failure is mainly systolic dysfunction from direct cardiac damage such as an acute coronary syndrome, cardiomyopathy or valve disease."
   },
   {
    "id": "hf-low-bnp-preserved",
    "kind": "why",
    "answer_first": true,
    "story_step": "Tests",
    "stem": "An older woman has breathlessness and swollen ankles. Heart failure with preserved ejection fraction is suspected, but her BNP comes back below the usual diagnostic threshold.",
    "task": "How should this BNP result be read?",
    "options": [
     {
      "t": "It excludes heart failure, so stop looking for it",
      "role": "do not",
      "rows": [
       24
      ],
      "why": "Up to one-third of outpatients with preserved ejection fraction heart failure have BNP below typical diagnostic thresholds."
     },
     {
      "t": "It shows her ventricles are under volume overload",
      "role": "do not",
      "rows": [
       22
      ],
      "why": "BNP is released in response to volume or pressure overload and rises in heart failure, so a low level does not show overload."
     },
     {
      "t": "It does not rule out this kind of heart failure",
      "role": "key",
      "rows": [
       24
      ]
     }
    ],
    "idea": "BNP rises with ventricular volume or pressure overload, but up to one-third of outpatients with preserved ejection fraction heart failure have BNP below typical thresholds."
   },
   {
    "id": "hf-first-step-gp",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Tests",
    "stem": "A GP sees a man with breathlessness on everyday activity and ankle swelling, and suspects heart failure.",
    "task": "What should the GP arrange?",
    "options": [
     {
      "t": "Heart and lung tests, and a cardiologist referral",
      "role": "key",
      "rows": [
       7,
       8
      ]
     },
     {
      "t": "A pacemaker or defibrillator fitted straight away",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "A pacemaker or defibrillator may be fitted later to control heart rate or correct an irregular beat, not as the first step."
     },
     {
      "t": "A referral for heart transplant assessment",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "A transplant may be offered in severe heart failure when treatments are not helping."
     }
    ],
    "idea": "When heart failure is suspected, the doctor arranges tests of how well the heart and lungs work, such as bloods, ECG, echocardiogram and spirometry, and refers to a cardiologist."
   },
   {
    "id": "hf-which-medicine-fluid",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Treatment",
    "stem": "A woman with heart failure has fluid build-up with swollen ankles and tummy.",
    "task": "Which medicine is given mainly to increase urination and reduce fluid build-up?",
    "options": [
     {
      "t": "A beta blocker",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Beta blockers slow the heart so it needs less oxygen."
     },
     {
      "t": "Furosemide",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Candesartan",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Candesartan widens blood vessels so the heart does less work pumping."
     }
    ],
    "idea": "In heart failure, a diuretic such as furosemide increases urination and reduces fluid build-up; candesartan or enalapril widen vessels; beta blockers slow the heart."
   },
   {
    "id": "hf-what-to-tell-patient",
    "kind": "why",
    "answer_first": true,
    "story_step": "Treatment",
    "stem": "A man newly diagnosed with heart failure asks whether it means his heart is about to stop, and whether it can be cured.",
    "task": "Which answer is most accurate?",
    "options": [
     {
      "t": "His heart is not pumping properly; there is no cure, but treatment can keep it stable for years",
      "role": "key",
      "rows": [
       2,
       17
      ]
     },
     {
      "t": "Heart failure is cured in most people if treatment starts early, so long-term follow-up is rarely needed",
      "role": "do not",
      "rows": [
       10
      ],
      "why": "Heart failure currently has no cure; treatment eases symptoms and helps prevent it getting worse."
     },
     {
      "t": "His heart has stopped working properly and is likely to stop soon, so treatment is mainly for comfort",
      "role": "do not",
      "rows": [
       2
      ],
      "why": "Heart failure means the heart cannot pump properly, not that it has stopped or is about to stop."
     }
    ],
    "idea": "Heart failure means the heart cannot pump blood properly, not that it has stopped. There is no cure, but treatment and lifestyle changes can keep it stable for many years."
   },
   {
    "id": "hf-offer-to-everyone",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Living with it",
    "stem": "A woman has just been diagnosed with heart failure. She is stable on medicines and asks what support she should expect.",
    "task": "What should everyone diagnosed with heart failure be offered?",
    "options": [
     {
      "t": "A left ventricular assist device",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "A left ventricular assist device may be offered in severe heart failure."
     },
     {
      "t": "Cardiac rehabilitation",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "Surgery to replace a heart valve",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Valve surgery may be needed only when valves are damaged."
     }
    ],
    "idea": "Everyone diagnosed with heart failure should be offered cardiac rehabilitation: exercise assessment and advice, lifestyle support and support groups."
   },
   {
    "id": "hf-kidneys-two-way",
    "kind": "why",
    "answer_first": true,
    "story_step": "Why it happens",
    "stem": "A man with heart failure also has chronic kidney disease, and each seems to make the other worse.",
    "task": "Which explanation fits best?",
    "options": [
     {
      "t": "Raised BNP injures the kidneys, and kidney disease lowers BNP release",
      "role": "do not",
      "rows": [
       22
      ],
      "why": "BNP rises in heart failure as a mechanism to restore normal haemodynamics; it is not the stated link with the kidneys."
     },
     {
      "t": "The two only coincide through shared risk factors, with no direct link",
      "role": "do not",
      "rows": [
       25
      ],
      "why": "Heart failure can cause kidney disease through venous congestion and hypoperfusion, and kidney dysfunction can worsen heart failure through sodium and fluid retention."
     },
     {
      "t": "Congestion and low output starve the kidneys; failing kidneys retain salt and fluid",
      "role": "key",
      "rows": [
       25
      ]
     }
    ],
    "idea": "Heart failure can harm the kidneys through raised venous pressure and low output; kidney dysfunction worsens heart failure through sodium and fluid retention, inflammation, anaemia and neurohormones."
   }
  ],
  "cards": [
   {
    "id": "hf-not-stopped",
    "kind": "recall",
    "front": "In plain words, what does heart failure mean?",
    "back": "The heart cannot pump blood properly.",
    "rows": [
     2
    ],
    "story_step": "What heart failure means"
   },
   {
    "id": "hf-ref-dysfunction",
    "kind": "recall",
    "front": "Heart failure with reduced ejection fraction: mainly which kind of dysfunction?",
    "back": "Systolic dysfunction.",
    "rows": [
     20
    ],
    "story_step": "What heart failure means"
   },
   {
    "id": "hf-pef-dysfunction",
    "kind": "recall",
    "front": "Heart failure with preserved ejection fraction: mainly which kind of dysfunction?",
    "back": "Diastolic dysfunction.",
    "rows": [
     19
    ],
    "story_step": "What heart failure means"
   },
   {
    "id": "hf-ref-neuro",
    "kind": "why",
    "front": "In reduced ejection fraction heart failure, what is not adequately opposed by natriuretic peptides?",
    "back": "Sympathetic and renin–angiotensin–aldosterone activation.",
    "rows": [
     21
    ],
    "story_step": "What heart failure means"
   },
   {
    "id": "hf-type-stage",
    "kind": "recall",
    "front": "On the NHS website, what does the stage of heart failure describe?",
    "back": "How severe the symptoms are.",
    "rows": [
     9
    ],
    "story_step": "What heart failure means"
   },
   {
    "id": "hf-type",
    "kind": "recall",
    "front": "In heart failure, what does the type describe?",
    "back": "Why the heart pumps less well.",
    "rows": [
     9
    ],
    "story_step": "What heart failure means"
   },
   {
    "id": "hf-iron",
    "kind": "recall",
    "front": "Which condition causing too much iron in the blood is a possible cause of heart failure?",
    "back": "Haemochromatosis.",
    "rows": [
     5
    ],
    "story_step": "Why it happens"
   },
   {
    "id": "hf-symptoms",
    "kind": "recall",
    "front": "When does coughing tend to come on in heart failure?",
    "back": "At night.",
    "rows": [
     3
    ],
    "story_step": "How it shows"
   },
   {
    "id": "hf-older-trap",
    "kind": "trap",
    "front": "In older adults, what can comorbidities do that makes heart failure harder to diagnose?",
    "back": "Mimic the signs of heart failure.",
    "rows": [
     23
    ],
    "story_step": "How it shows"
   },
   {
    "id": "hf-bnp-trigger",
    "kind": "why",
    "front": "What makes ventricular cardiomyocytes release BNP?",
    "back": "Volume or pressure overload.",
    "rows": [
     22
    ],
    "story_step": "Tests"
   },
   {
    "id": "hf-bnp-trap",
    "kind": "trap",
    "front": "What share of outpatients with preserved ejection fraction heart failure may have BNP below typical thresholds?",
    "back": "Up to one-third.",
    "rows": [
     24
    ],
    "story_step": "Tests"
   },
   {
    "id": "hf-furosemide",
    "kind": "recall",
    "front": "What does a diuretic such as furosemide do in heart failure?",
    "back": "Increases urination and reduces fluid build-up.",
    "rows": [
     11
    ],
    "story_step": "Treatment"
   },
   {
    "id": "hf-candesartan",
    "kind": "why",
    "front": "Why are candesartan or enalapril given in heart failure?",
    "back": "They widen blood vessels so the heart does less work pumping.",
    "rows": [
     11
    ],
    "story_step": "Treatment"
   },
   {
    "id": "hf-beta-blocker",
    "kind": "why",
    "front": "On the NHS website, beta blockers in heart failure slow the heart so that it needs less of what?",
    "back": "Oxygen.",
    "rows": [
     11
    ],
    "story_step": "Treatment"
   },
   {
    "id": "hf-devices",
    "kind": "recall",
    "front": "Which devices may be fitted in heart failure to control the rate or correct an irregular beat?",
    "back": "A pacemaker or an implantable cardioverter defibrillator.",
    "rows": [
     12
    ],
    "story_step": "Treatment"
   },
   {
    "id": "hf-severe",
    "kind": "recall",
    "front": "In severe heart failure, which device may be offered to help the heart pump properly?",
    "back": "A left ventricular assist device.",
    "rows": [
     13
    ],
    "story_step": "Treatment"
   },
   {
    "id": "hf-rehab",
    "kind": "recall",
    "front": "On the NHS website, who with heart failure should be offered cardiac rehabilitation?",
    "back": "Everyone diagnosed with heart failure.",
    "rows": [
     14
    ],
    "story_step": "Living with it"
   },
   {
    "id": "hf-palliative",
    "kind": "recall",
    "front": "What does palliative care focus on for anyone with a lifelong incurable illness such as heart failure?",
    "back": "Quality of life.",
    "rows": [
     18
    ],
    "story_step": "Living with it"
   },
   {
    "id": "hf-urgent",
    "kind": "recall",
    "front": "In heart failure, what kind of coughed-up phlegm needs an urgent GP appointment or NHS 111?",
    "back": "Frothy pink phlegm.",
    "rows": [
     15
    ],
    "story_step": "When to get help"
   },
   {
    "id": "hf-emergency",
    "kind": "recall",
    "front": "Someone with heart failure is gasping and cannot speak. Which number should be called?",
    "back": "999.",
    "rows": [
     16
    ],
    "story_step": "When to get help"
   },
   {
    "id": "hf-chagas",
    "kind": "recall",
    "front": "Which disease, endemic to all continental Latin American countries, can cause a cardiomyopathy with heart failure?",
    "back": "Chagas disease.",
    "rows": [
     28
    ],
    "story_step": "Elsewhere in the world"
   },
   {
    "id": "hf-peripartum",
    "kind": "recall",
    "front": "What is peripartum cardiomyopathy?",
    "back": "Idiopathic systolic heart failure at the end of pregnancy or early after birth, with no identifiable cause.",
    "rows": [
     29
    ],
    "story_step": "Elsewhere in the world"
   }
  ]
 },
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
      "t": "Arrange ambulatory or home blood pressure monitoring",
      "role": "key",
      "rows": [
       10,
       11
      ]
     },
     {
      "t": "Start antihypertensive drug treatment",
      "role": "elsewhere",
      "rows": [
       58
      ],
      "why": "The BIHS recommends starting drug treatment after hypertension is confirmed by sustained raised out-of-office readings despite diet and lifestyle advice."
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
      "t": "Masked hypertension",
      "role": "key",
      "rows": [
       14
      ]
     },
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
     }
    ],
    "idea": "The direction of the discrepancy matters: raised blood pressure outside the clinic with normal clinic readings is masked hypertension."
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
      "t": "Plasma aldosterone-renin ratio",
      "role": "elsewhere",
      "rows": [
       29,
       34
      ],
      "why": "The aldosterone-renin ratio screens for primary aldosteronism, while radio-femoral delay and lower leg pressures suggest coarctation."
     },
     {
      "t": "MR angiography or CT of the aorta",
      "role": "key",
      "rows": [
       34
      ]
     }
    ],
    "idea": "Radio-femoral delay and lower leg blood pressure suggest aortic coarctation, for which MR angiography or CT of the aorta is recommended."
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
      "t": "Confirm hypertension with home or ambulatory monitoring before referral",
      "role": "elsewhere",
      "rows": [
       80,
       78
      ],
      "why": "Out-of-office confirmation is required before routine referral, while this presentation calls for emergency or same-day referral."
     },
     {
      "t": "Arrange emergency or same-day referral",
      "role": "key",
      "rows": [
       78,
       85
      ]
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
    "id": "hbp-irregular-pulse",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Measuring it properly",
    "stem": "A man with atrial fibrillation comes for a blood pressure check. The surgery normally uses a semi-automatic monitor.",
    "task": "How should his blood pressure be measured?",
    "options": [
     {
      "t": "On whichever arm gives the lower reading",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "When the arms differ significantly, the arm with the higher readings is used."
     },
     {
      "t": "Manually, by listening with a stethoscope",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "With the semi-automatic monitor, repeated until steady",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "Semi-automatic devices are unreliable in abnormal rhythms such as atrial fibrillation."
     }
    ],
    "idea": "Semi-automatic monitors are unreliable with an irregular rhythm such as atrial fibrillation, so blood pressure is measured manually by auscultation.",
    "writer": "claude"
   },
   {
    "id": "hbp-which-arm",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Measuring it properly",
    "stem": "A woman's blood pressure differs markedly between her two arms at every check.",
    "task": "Which arm should be used for her readings?",
    "options": [
     {
      "t": "The arm with the higher readings",
      "role": "key",
      "rows": [
       5
      ]
     },
     {
      "t": "Each arm in turn, recording the average",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "The higher arm is used, not an average of the two."
     },
     {
      "t": "The arm with the lower readings",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Where the arms differ significantly, the higher arm is used."
     }
    ],
    "idea": "When there is a significant difference between the arms, the arm with the higher measurements is used.",
    "writer": "claude"
   },
   {
    "id": "hbp-white-coat-review",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When clinic and home disagree",
    "stem": "A man has white-coat hypertension: his clinic readings are high but his home readings are normal. He is now on treatment.",
    "task": "How should his treatment be judged?",
    "options": [
     {
      "t": "It needs no follow-up, as the pattern is harmless",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "White-coat hypertension predicts developing sustained hypertension and cardiovascular disease."
     },
     {
      "t": "By clinic readings, as these are the higher ones",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "In white-coat hypertension, out-of-office measurements are always used to evaluate treatment."
     },
     {
      "t": "By out-of-office blood pressure measurements",
      "role": "key",
      "rows": [
       16
      ]
     }
    ],
    "idea": "In white-coat hypertension, treatment is judged on out-of-office readings, and the pattern itself predicts sustained hypertension and cardiovascular disease.",
    "writer": "claude"
   },
   {
    "id": "hbp-nsaid-resistant",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When it won't come down",
    "stem": "A woman with resistant hypertension takes an anti-inflammatory painkiller most days for an old knee injury that has since settled.",
    "task": "What is the first change to make?",
    "options": [
     {
      "t": "Refer her to a hypertension specialist straight away",
      "role": "elsewhere",
      "rows": [
       77
      ],
      "why": "Referral is considered once pseudo-resistance has been excluded and drug and non-drug measures used."
     },
     {
      "t": "Stop the NSAID if it is no longer needed",
      "role": "key",
      "rows": [
       38
      ]
     },
     {
      "t": "Add a fourth-line blood pressure drug",
      "role": "elsewhere",
      "rows": [
       66
      ],
      "why": "A fourth-line drug is added when blood pressure stays raised despite optimal triple therapy, after things that raise it are dealt with."
     }
    ],
    "idea": "NSAIDs lower the efficacy of antihypertensive drugs, so in resistant hypertension they are withdrawn if no longer needed, or the minimum dose is used.",
    "writer": "claude"
   },
   {
    "id": "hbp-fundoscopy",
    "kind": "safety",
    "answer_first": true,
    "story_step": "What it damages, and looking for it",
    "stem": "A man presents with a severely raised blood pressure. His doctor is considering malignant hypertension.",
    "task": "Which examination should be done?",
    "options": [
     {
      "t": "Fundoscopy, dilating the pupils if needed",
      "role": "key",
      "rows": [
       49
      ]
     },
     {
      "t": "Intravenous treatment before any examination",
      "role": "do not",
      "rows": [
       90
      ],
      "why": "Uncomplicated malignant hypertension is safest managed with oral therapy."
     },
     {
      "t": "Home readings first, then a routine referral",
      "role": "elsewhere",
      "rows": [
       80,
       79
      ],
      "why": "Routine referral follows confirmed hypertension; malignant hypertension needs an emergency or same-day referral."
     }
    ],
    "idea": "Retinal changes are key to diagnosing malignant hypertension, so fundoscopy is done in everyone presenting with severely raised blood pressure.",
    "writer": "claude"
   }
  ],
  "cards": [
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
   }
  ]
 }
};
