/* Mess-made cards and questions, agreed items only, by topic: { "<topic>": { order: "students", questions: [...], cards: [...] } },
   each item as in content/open/<topic>/questions.json and cards.json, except that each question's options are in the order students
   see (tools/check-questions.mjs order()), not the stored key-first order. order: "students" says so; without it the app shows no questions.
   Written by tools/build-items.mjs, never by hand: an item is here only when two checkers who didn't write it agreed its current wording
   (tools/check-questions.mjs, tools/check-cards.mjs). Calculation questions are left out. Read by app/js/steps.js. */
const ITEMS = {
 "Angina": {
  "order": "students",
  "questions": [
   {
    "id": "angina-cold-trigger",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How angina feels",
    "stem": "A man notices that chest tightness sometimes starts during exercise. He asks what else can bring on an angina episode.",
    "task": "Which situation is a recognised trigger?",
    "options": [
     {
      "t": "Resting after angina pain begins",
      "role": "elsewhere",
      "rows": [
       5,
       8
      ],
      "why": "The emergency advice for diagnosed angina uses whether pain has stopped after a few minutes of rest. Cold temperatures are a recognised trigger."
     },
     {
      "t": "Going outside in cold weather",
      "role": "key",
      "rows": [
       5
      ]
     },
     {
      "t": "Taking a prescribed nitrate",
      "role": "elsewhere",
      "rows": [
       5,
       14
      ],
      "why": "Glyceryl trinitrate may be used to treat an angina attack. Cold temperatures are a recognised trigger."
     }
    ],
    "idea": "Exercise, stress, emotion and cold temperatures often trigger angina. Sometimes there is no obvious trigger."
   },
   {
    "id": "angina-oxygen-supply",
    "kind": "why",
    "answer_first": true,
    "story_step": "Why blood supply falls short",
    "stem": "A woman develops her usual angina during physical activity.",
    "task": "What is the typical mechanism behind this episode?",
    "options": [
     {
      "t": "Too little oxygen reaches the heart muscle for its needs",
      "role": "key",
      "rows": [
       12,
       20
      ]
     },
     {
      "t": "More blood reaches the heart muscle than it needs",
      "role": "do not",
      "rows": [
       12,
       20
      ],
      "why": "In angina the heart does not receive enough blood. During activity, oxygen supply can fall short of the heart muscle's needs."
     },
     {
      "t": "A decrease in the heart muscle's need for oxygen",
      "role": "do not",
      "rows": [
       20
      ],
      "why": "In angina the oxygen supplied to the heart muscle falls short of its needs. A fall in demand is not the shortfall described."
     }
    ],
    "idea": "Angina typically follows activity or physiological stress, when myocardial oxygen supply is relatively deficient and ischaemia results."
   },
   {
    "id": "angina-coronary-spasm",
    "kind": "why",
    "answer_first": true,
    "story_step": "Why blood supply falls short",
    "stem": "A patient has angina at rest during the night. The episodes are short and respond to a nitrate.",
    "task": "Which mechanism best accounts for this pattern?",
    "options": [
     {
      "t": "Coronary narrowing due only to build-up of fatty deposits",
      "role": "elsewhere",
      "rows": [
       12,
       21,
       22,
       24
      ],
      "why": "Coronary heart disease can narrow the vessels with fatty deposits. Vasospastic angina is characterised by transient vasoconstriction and can occur with or without atherosclerosis."
     },
     {
      "t": "An increase in blood flow through the coronary arteries",
      "role": "elsewhere",
      "rows": [
       15,
       21,
       24
      ],
      "why": "Improving blood flow is an aim of procedures such as angioplasty. In vasospastic angina, reversible coronary vasoconstriction instead leads to ischaemia."
     },
     {
      "t": "Transient, reversible narrowing from coronary vasoconstriction",
      "role": "key",
      "rows": [
       21,
       24
      ]
     }
    ],
    "idea": "Vasospastic angina involves transient, reversible coronary vasoconstriction and myocardial ischaemia. Its variable pattern includes non-exertional episodes at night or early in the morning that respond to nitrates."
   },
   {
    "id": "angina-persistent-chest-pain",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When chest symptoms need help",
    "stem": "A man with diagnosed angina has chest pain that continues after a few minutes of rest and his angina medicine.",
    "task": "What should he do now?",
    "options": [
     {
      "t": "Call NHS 111 for advice",
      "role": "elsewhere",
      "rows": [
       8,
       9
      ],
      "why": "NHS 111 is advised for symptoms that come and go or for diagnosed angina that is worsening, more frequent, longer-lasting or starts at rest. Ongoing pain after rest or medicine needs 999."
     },
     {
      "t": "Drive himself to A&E",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "The advice is to call 999 and follow the call-handler's instructions. He should not drive himself to A&E."
     },
     {
      "t": "Call 999 immediately",
      "role": "key",
      "rows": [
       8
      ]
     }
    ],
    "idea": "Chest pain that persists after a few minutes of rest or angina medicine in someone with diagnosed angina could be a heart attack. Call 999 immediately and do not drive yourself to A&E."
   },
   {
    "id": "angina-more-frequent-episodes",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When chest symptoms need help",
    "stem": "A woman with diagnosed angina has more frequent episodes. Her discomfort has settled and she has no chest pain now.",
    "task": "How should she seek help for the change?",
    "options": [
     {
      "t": "Call 999 for an ambulance now",
      "role": "elsewhere",
      "rows": [
       8,
       9
      ],
      "why": "Call 999 for ongoing chest pain after rest or angina medicine, or other emergency features. Her current concern is an increase in frequency."
     },
     {
      "t": "Call NHS 111 or use 111 online",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Arrange a routine cardiology visit",
      "role": "elsewhere",
      "rows": [
       9,
       10
      ],
      "why": "A GP refers someone with suspected angina to a cardiologist. NHS 111 is advised for more frequent episodes in someone with diagnosed angina."
     }
    ],
    "idea": "Get help from NHS 111 if diagnosed angina becomes more frequent, worse, longer-lasting or occurs at rest."
   },
   {
    "id": "angina-relieving-an-attack",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What treatment aims to do",
    "stem": "A patient with angina is reviewing the roles of her medicines.",
    "task": "Which medicine is used to relieve an attack?",
    "options": [
     {
      "t": "Glyceryl trinitrate",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "Low-dose aspirin",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Low-dose aspirin may reduce the risk of heart attack or stroke. Glyceryl trinitrate is used to treat an angina attack."
     },
     {
      "t": "A beta blocker",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Beta blockers are examples of medicines that may reduce the chance of an attack. Glyceryl trinitrate is used to treat an attack."
     }
    ],
    "idea": "Glyceryl trinitrate may be used to treat an attack. Other medicines may be used to reduce the chance of attacks or lower the risk of heart attack or stroke."
   },
   {
    "id": "angina-statin-purpose",
    "kind": "why",
    "answer_first": true,
    "story_step": "What treatment aims to do",
    "stem": "A person with angina is offered a statin as part of longer-term treatment.",
    "task": "What is the aim of offering this medicine?",
    "options": [
     {
      "t": "Relieve chest discomfort during an attack",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Glyceryl trinitrate is used for an attack. A statin may be used to reduce heart attack or stroke risk."
     },
     {
      "t": "Reduce the chance of an angina attack",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Medicines such as beta blockers may be used to reduce the chance of an attack. A statin may reduce the risk of heart attack or stroke."
     },
     {
      "t": "Reduce the risk of a heart attack or stroke",
      "role": "key",
      "rows": [
       14,
       16
      ]
     }
    ],
    "idea": "Angina means a higher risk of heart attack or stroke. A statin is one medicine that may be used to reduce that risk."
   },
   {
    "id": "angina-procedure-purpose",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What treatment aims to do",
    "stem": "A specialist discusses procedures with a person with angina. The aim is to increase blood flow to the heart.",
    "task": "Which procedure has this aim?",
    "options": [
     {
      "t": "Magnetic resonance imaging",
      "role": "elsewhere",
      "rows": [
       11,
       15
      ],
      "why": "MRI is one investigation that may be used for angina. Coronary artery bypass is one procedure that may improve blood flow."
     },
     {
      "t": "Coronary artery bypass",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "A diagnostic angiogram",
      "role": "elsewhere",
      "rows": [
       11,
       15
      ],
      "why": "An angiogram may be used to investigate angina. Coronary artery bypass is one procedure that may improve blood flow."
     }
    ],
    "idea": "Coronary artery bypass or coronary angioplasty may sometimes be recommended to increase blood flow to the heart."
   },
   {
    "id": "angina-controlled-activities",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What treatment aims to do",
    "stem": "A woman whose angina symptoms are well controlled asks about exercising and having sex.",
    "task": "What advice is appropriate in this situation?",
    "options": [
     {
      "t": "She can usually continue both activities",
      "role": "key",
      "rows": [
       18
      ]
     },
     {
      "t": "She can usually exercise but should avoid sex",
      "role": "do not",
      "rows": [
       18
      ],
      "why": "When symptoms are well controlled, most activities can usually continue, including sex."
     },
     {
      "t": "She can usually have sex but should avoid exercise",
      "role": "do not",
      "rows": [
       18
      ],
      "why": "When symptoms are well controlled, most activities can usually continue, including exercise."
     }
    ],
    "idea": "When angina symptoms are well controlled, most activities, including exercise and sex, can usually continue."
   }
  ],
  "cards": []
 },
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
      "t": "Call 999 for an ambulance",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "Drive herself to A&E straight away",
      "role": "do not",
      "rows": [
       15
      ],
      "why": "The NHS advice is to call 999 and not to drive yourself to A&E."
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
    "id": "af-treat-the-cause",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Why it happens",
    "stem": "A woman develops atrial fibrillation, and tests show an overactive thyroid that is driving it.",
    "task": "What can improve her AF symptoms?",
    "options": [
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
     },
     {
      "t": "Treating the condition behind it",
      "role": "key",
      "rows": [
       10,
       13
      ]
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
 "Chronic kidney disease": {
  "order": "students",
  "questions": [
   {
    "id": "ckd-meaning",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What chronic kidney disease means",
    "stem": "Someone is told their test results show chronic kidney disease.",
    "task": "What does this diagnosis mean?",
    "options": [
     {
      "t": "A brief change in kidney function that then resolves",
      "role": "do not",
      "rows": [
       2
      ],
      "why": "Chronic kidney disease is a long-term condition in which the kidneys do not work as well as they should."
     },
     {
      "t": "A long-term reduction in how well the kidneys work",
      "role": "key",
      "rows": [
       2
      ]
     },
     {
      "t": "Kidney failure that already needs dialysis",
      "role": "elsewhere",
      "rows": [
       2,
       17,
       18
      ],
      "why": "Dialysis may be needed in advanced CKD. Most people with CKD manage it with medicines and regular check-ups."
     }
    ],
    "idea": "Chronic kidney disease means the kidneys do not work as well as they should over the long term. It covers more than kidney failure."
   },
   {
    "id": "ckd-blood-pressure-mechanism",
    "kind": "why",
    "answer_first": true,
    "story_step": "What can damage the kidneys",
    "stem": "A man with long-standing high blood pressure develops chronic kidney disease.",
    "task": "How can the high blood pressure damage his kidneys?",
    "options": [
     {
      "t": "By putting strain over time on small kidney blood vessels",
      "role": "key",
      "rows": [
       6
      ]
     },
     {
      "t": "By exposing the kidney filters to excess glucose",
      "role": "elsewhere",
      "rows": [
       6,
       7
      ],
      "why": "Excess blood glucose can damage the filters in diabetes. High blood pressure can strain the kidneys' small blood vessels over time."
     },
     {
      "t": "By depositing fat in the vessels supplying the kidneys",
      "role": "elsewhere",
      "rows": [
       6,
       8
      ],
      "why": "Fatty deposits are a mechanism linked to high cholesterol. High blood pressure puts strain on small vessels within the kidneys."
     }
    ],
    "idea": "High blood pressure can contribute to CKD by putting strain on the kidneys' small vessels over time and preventing the kidneys from working properly."
   },
   {
    "id": "ckd-blocked-flow",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What can damage the kidneys",
    "stem": "A patient has chronic kidney disease due to repeated blockage of urine flow.",
    "task": "Which finding in the history could account for that blockage?",
    "options": [
     {
      "t": "A history of kidney infection",
      "role": "elsewhere",
      "rows": [
       9,
       12
      ],
      "why": "Kidney infection is a possible cause of CKD. Recurrent stones are specifically listed as a cause of a blockage of urine flow."
     },
     {
      "t": "Kidney stones that keep coming back",
      "role": "key",
      "rows": [
       12
      ]
     },
     {
      "t": "An inherited cystic kidney condition",
      "role": "elsewhere",
      "rows": [
       11,
       12
      ],
      "why": "An inherited polycystic kidney condition can cause CKD. Recurrent kidney stones are a possible explanation for the blockage in this case."
     }
    ],
    "idea": "Blockages of urine flow can lead to CKD. Repeated kidney stones or an enlarged prostate can account for this type of damage."
   },
   {
    "id": "ckd-medicine-cause",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What can damage the kidneys",
    "stem": "A clinician reviews a patient's long-term medication history when chronic kidney disease is found.",
    "task": "Which exposure can contribute to the kidney disease?",
    "options": [
     {
      "t": "Treatment to lower high blood pressure",
      "role": "elsewhere",
      "rows": [
       13,
       17
      ],
      "why": "Medicines for high blood pressure are part of CKD care. Long-term regular use of certain medicines such as NSAIDs can cause CKD."
     },
     {
      "t": "Treatment to lower high cholesterol",
      "role": "elsewhere",
      "rows": [
       13,
       17
      ],
      "why": "Medicines for high cholesterol can be part of CKD care. Long-term regular use of certain medicines such as NSAIDs can cause CKD."
     },
     {
      "t": "Regular use of an NSAID over a long period",
      "role": "key",
      "rows": [
       13
      ]
     }
    ],
    "idea": "Long-term regular use of certain medicines, including NSAIDs and lithium, can cause CKD."
   },
   {
    "id": "ckd-early-detection",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it is found",
    "stem": "A patient feels well. Tests performed for another reason suggest a kidney problem.",
    "task": "What does feeling well mean in this setting?",
    "options": [
     {
      "t": "Blood in the urine is needed before kidney disease is possible",
      "role": "do not",
      "rows": [
       3,
       4
      ],
      "why": "Blood in the urine can occur in more advanced kidney disease. Early kidney disease may be found on blood or urine tests without symptoms."
     },
     {
      "t": "Early kidney disease usually causes swelling before it is found",
      "role": "do not",
      "rows": [
       3,
       4
      ],
      "why": "Early kidney disease usually has no symptoms. Swelling can occur in more advanced kidney disease."
     },
     {
      "t": "Early kidney disease can be found before symptoms occur",
      "role": "key",
      "rows": [
       3,
       5
      ]
     }
    ],
    "idea": "Early kidney disease usually has no symptoms. A blood or urine test done for another reason may be how a possible kidney problem is first found."
   },
   {
    "id": "ckd-persistent-symptoms",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How it is found",
    "stem": "A woman with persistent tiredness and swollen ankles thinks her symptoms might be due to kidney disease.",
    "task": "What action is advised?",
    "options": [
     {
      "t": "Wait until she also notices blood in her urine",
      "role": "do not",
      "rows": [
       4
      ],
      "why": "Blood in the urine is one possible symptom. Persistent symptoms thought to be caused by kidney disease are a reason to see a GP."
     },
     {
      "t": "Dismiss them because early kidney disease often has no symptoms",
      "role": "do not",
      "rows": [
       3,
       4
      ],
      "why": "Early kidney disease often has no symptoms. Persistent or worrying symptoms that might be due to kidney disease should be discussed with a GP."
     },
     {
      "t": "See a GP to discuss the symptoms",
      "role": "key",
      "rows": [
       4
      ]
     }
    ],
    "idea": "More advanced kidney disease can cause tiredness and swollen ankles, feet or hands. People should see a GP about persistent or worrying symptoms they think could be due to kidney disease."
   },
   {
    "id": "ckd-anaemia-erythropoietin",
    "kind": "why",
    "answer_first": true,
    "story_step": "What else kidney disease affects",
    "stem": "A patient with chronic kidney disease develops anaemia. The team considers the role of the failing kidneys.",
    "task": "Which change in hormone production can contribute to the anaemia?",
    "options": [
     {
      "t": "Excess erythropoietin production by the failing kidneys",
      "role": "do not",
      "rows": [
       21
      ],
      "why": "Erythropoietin synthesis can be inappropriately low in CKD-associated anaemia."
     },
     {
      "t": "Inappropriately low erythropoietin production",
      "role": "key",
      "rows": [
       21
      ]
     },
     {
      "t": "Abnormal parathyroid hormone metabolism",
      "role": "elsewhere",
      "rows": [
       16,
       21
      ],
      "why": "Parathyroid hormone abnormalities can be part of CKD-mineral bone disorder. Low erythropoietin synthesis can contribute to anaemia."
     }
    ],
    "idea": "Inappropriately low erythropoietin production by failing kidneys contributes to anaemia in CKD, along with other factors such as iron deficiency, inflammation and uraemic toxins."
   },
   {
    "id": "ckd-mineral-bone-manifestations",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What else kidney disease affects",
    "stem": "A patient with chronic kidney disease has abnormalities of phosphate metabolism and bone mineralisation as well as vascular calcification.",
    "task": "Which complication accounts for this combination?",
    "options": [
     {
      "t": "CKD-mineral bone disorder",
      "role": "key",
      "rows": [
       16
      ]
     },
     {
      "t": "Left ventricular hypertrophy",
      "role": "elsewhere",
      "rows": [
       15,
       16
      ],
      "why": "Left ventricular hypertrophy can occur early in CKD and is a risk factor for heart failure. The mineral, bone and vascular abnormalities belong to CKD-mineral bone disorder."
     },
     {
      "t": "CKD-associated anaemia",
      "role": "elsewhere",
      "rows": [
       16,
       21
      ],
      "why": "Factors such as low erythropoietin synthesis contribute to CKD-associated anaemia. The combination here is described in CKD-mineral bone disorder."
     }
    ],
    "idea": "CKD-mineral bone disorder can involve abnormal mineral metabolism, bone changes or calcification in vessels or other soft tissues."
   },
   {
    "id": "ckd-dialysis-purpose",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How care changes with severity",
    "stem": "A clinician discusses treatment options with a person who has advanced chronic kidney disease.",
    "task": "Which treatment replicates some kidney functions?",
    "options": [
     {
      "t": "A course of dialysis",
      "role": "key",
      "rows": [
       17
      ]
     },
     {
      "t": "Medicine to lower cholesterol",
      "role": "elsewhere",
      "rows": [
       17
      ],
      "why": "Cholesterol medicines treat an associated problem. Dialysis replicates some kidney functions."
     },
     {
      "t": "Medicine to lower blood pressure",
      "role": "elsewhere",
      "rows": [
       17
      ],
      "why": "Blood pressure medicines treat an associated problem. Dialysis replicates some kidney functions."
     }
    ],
    "idea": "Dialysis may be needed in advanced chronic kidney disease. It replicates some of the kidneys' functions."
   },
   {
    "id": "ckd-progression",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How care changes with severity",
    "stem": "A patient who has recently learnt they have chronic kidney disease asks if they are likely to progress to kidney failure.",
    "task": "What should the clinician say?",
    "options": [
     {
      "t": "Most people manage it with medicines and regular check-ups",
      "role": "key",
      "rows": [
       18
      ]
     },
     {
      "t": "Regular medication is expected to cure the disease",
      "role": "do not",
      "rows": [
       17,
       18
      ],
      "why": "CKD has no cure. Treatment can ease symptoms and prevent worsening."
     },
     {
      "t": "Most people progress to kidney failure despite treatment",
      "role": "do not",
      "rows": [
       18
      ],
      "why": "Only a small proportion of people with CKD progress to kidney failure."
     }
    ],
    "idea": "Most people with CKD can control it with medicine and regular check-ups. Around 2 in 100 progress to kidney failure."
   }
  ],
  "cards": []
 },
 "Deep vein thrombosis": {
  "order": "students",
  "questions": [
   {
    "id": "deep-vein-thrombosis-01",
    "kind": "why",
    "answer_first": true,
    "story_step": "How a clot can form",
    "stem": "A clinician considers how slowed venous flow can contribute to a clot.",
    "task": "Which part of Virchow’s triad does this illustrate?",
    "options": [
     {
      "t": "Endothelial injury",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Injury to the vessel lining is a different component of the triad."
     },
     {
      "t": "Hypercoagulability",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Hypercoagulability concerns clotting tendency. The change in the scenario is slowing of blood flow."
     },
     {
      "t": "Blood flow stasis",
      "role": "key",
      "rows": [
       4
      ]
     }
    ],
    "idea": "Blood flow stasis is one of the three components of Virchow’s triad."
   },
   {
    "id": "deep-vein-thrombosis-02",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How a clot can form",
    "stem": "A patient who has previously had DVT asks which contraceptive pill is among the listed risk factors.",
    "task": "Which exposure is identified?",
    "options": [
     {
      "t": "Hormone replacement therapy",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "HRT is listed as a risk factor, but it is not the contraceptive pill named."
     },
     {
      "t": "An oestrogen vaginal ring",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "The vaginal ring is also listed, but it is a different contraceptive method."
     },
     {
      "t": "The combined contraceptive pill",
      "role": "key",
      "rows": [
       12
      ]
     }
    ],
    "idea": "The combined contraceptive pill is one of the listed oestrogen-containing risk factors."
   },
   {
    "id": "deep-vein-thrombosis-03",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it can show",
    "stem": "A clinician asks a patient with suspected leg DVT about throbbing pain.",
    "task": "Which distribution is typical?",
    "options": [
     {
      "t": "Both calves or thighs equally",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Pain rarely affects both legs."
     },
     {
      "t": "One arm with a local clot",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "An arm clot sometimes causes local symptoms. The question concerns leg DVT."
     },
     {
      "t": "One calf or thigh",
      "role": "key",
      "rows": [
       5
      ]
     }
    ],
    "idea": "The pain usually affects one leg and is usually felt in the calf or thigh."
   },
   {
    "id": "deep-vein-thrombosis-04",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it can show",
    "stem": "A person with brown skin has new painful leg swelling and a clinician suspects DVT.",
    "task": "Which additional finding can be harder to see?",
    "options": [
     {
      "t": "A change in skin colour",
      "role": "key",
      "rows": [
       6
      ]
     },
     {
      "t": "Swelling of superficial veins",
      "role": "elsewhere",
      "rows": [
       6
      ],
      "why": "Swollen veins can occur, but the statement identifies colour changes as harder to see."
     },
     {
      "t": "Swelling of the affected leg",
      "role": "elsewhere",
      "rows": [
       5,
       6
      ],
      "why": "Swelling can occur, but the reduced visibility described in the statement concerns skin colour changes."
     }
    ],
    "idea": "Red, blue or darkened skin around the painful area can be harder to see on brown or black skin."
   },
   {
    "id": "deep-vein-thrombosis-05",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it can show",
    "stem": "A patient with a confirmed DVT has erythema over the affected area.",
    "task": "Which condition can DVT occasionally resemble because of the erythema?",
    "options": [
     {
      "t": "Post-thrombotic syndrome",
      "role": "elsewhere",
      "rows": [
       22
      ],
      "why": "Ongoing leg swelling and pain after DVT can signal risk of post-thrombotic syndrome. Erythema is described as a reason DVT may mimic cellulitis."
     },
     {
      "t": "Cellulitis",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Pulmonary embolism",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Pulmonary embolism can follow a clot travelling to the lungs. Cellulitis is the mimic described for erythema."
     }
    ],
    "idea": "DVT can occasionally mimic cellulitis by causing erythema."
   },
   {
    "id": "deep-vein-thrombosis-06",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When to get help",
    "stem": "A person with a painful swollen calf suspects DVT. They have neither chest pain nor shortness of breath.",
    "task": "What help does the advice recommend?",
    "options": [
     {
      "t": "An urgent GP appointment or NHS 111",
      "role": "key",
      "rows": [
       16
      ]
     },
     {
      "t": "Call 999 or go to A&E immediately",
      "role": "elsewhere",
      "rows": [
       17
      ],
      "why": "The emergency advice quoted applies when DVT symptoms are accompanied by chest pain or shortness of breath."
     },
     {
      "t": "Wait for a routine GP appointment",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "The advice is to seek an urgent GP appointment or NHS 111."
     }
    ],
    "idea": "Suspected DVT needs an urgent GP appointment or help from NHS 111."
   },
   {
    "id": "deep-vein-thrombosis-08",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How ultrasound looks for a clot",
    "stem": "A sonographer performs complete duplex ultrasound for suspected acute DVT.",
    "task": "Which length of vein is compressed in this protocol?",
    "options": [
     {
      "t": "From the inguinal ligament to the ankle",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "From the inguinal ligament to the knee",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "The compression extends to the ankle."
     },
     {
      "t": "From the knee to the ankle only",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "The compression starts at the inguinal ligament."
     }
    ],
    "idea": "Complete duplex ultrasound compresses the deep veins from the inguinal ligament to the ankle."
   },
   {
    "id": "deep-vein-thrombosis-09",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What can follow a DVT",
    "stem": "An ultrasound report localises a DVT and the clinician considers its potential to embolise.",
    "task": "Which isolated site is associated with greater risk?",
    "options": [
     {
      "t": "The posterior tibial vein",
      "role": "elsewhere",
      "rows": [
       3
      ],
      "why": "It is one of the distal calf veins."
     },
     {
      "t": "The popliteal vein",
      "role": "key",
      "rows": [
       3
      ]
     },
     {
      "t": "The anterior tibial vein",
      "role": "elsewhere",
      "rows": [
       3
      ],
      "why": "It is one of the distal calf veins."
     }
    ],
    "idea": "Proximal DVT is far more likely to embolise than DVT confined to the distal calf veins."
   },
   {
    "id": "deep-vein-thrombosis-10",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What can follow a DVT",
    "stem": "A patient continues to have leg swelling and pain despite anticoagulation for DVT.",
    "task": "Which later problem are they at risk of?",
    "options": [
     {
      "t": "A presentation mimicking cellulitis",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "DVT can mimic cellulitis through erythema. Persistent pain and swelling despite anticoagulation is linked to risk of post-thrombotic syndrome."
     },
     {
      "t": "Post-thrombotic syndrome",
      "role": "key",
      "rows": [
       22
      ]
     },
     {
      "t": "A pulmonary embolism explaining the persistent swelling",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Pulmonary embolism is clot travel to the lungs. The agreed statement on persistent symptoms identifies risk of post-thrombotic syndrome."
     }
    ],
    "idea": "People with persistent leg pain and swelling despite anticoagulation are at risk of post-thrombotic syndrome."
   }
  ],
  "cards": []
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
 "Hyperlipidaemia": {
  "order": "students",
  "questions": [
   {
    "id": "lipids-total-cholesterol",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What the lipid result means",
    "stem": "A patient reads the lipid results on her blood test.",
    "task": "Which result gives the overall amount of cholesterol in the blood?",
    "options": [
     {
      "t": "HDL cholesterol",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "HDL cholesterol is one of the measurements on the test. Total cholesterol gives the overall amount."
     },
     {
      "t": "Non-HDL",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Non-HDL cholesterol is the difference between total cholesterol and HDL cholesterol."
     },
     {
      "t": "Total cholesterol",
      "role": "key",
      "rows": [
       4
      ]
     }
    ],
    "idea": "Total cholesterol gives the overall amount in the blood. Non-HDL cholesterol is the difference between that total and HDL cholesterol."
   },
   {
    "id": "lipids-foam-cell",
    "kind": "why",
    "answer_first": true,
    "story_step": "Why LDL exposure matters",
    "stem": "LDL enters the artery lining and monocytes enter the space beneath it.",
    "task": "Which process produces foam cells?",
    "options": [
     {
      "t": "An atherosclerotic plaque ruptures",
      "role": "elsewhere",
      "rows": [
       9,
       10
      ],
      "why": "Plaque rupture can cause an ischaemic or thrombotic event. Foam cells form when macrophages take up modified LDL."
     },
     {
      "t": "Macrophages take up modified LDL particles",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "LDL passes through dysfunctional endothelium",
      "role": "elsewhere",
      "rows": [
       8,
       9
      ],
      "why": "Passing through dysfunctional endothelium can cause inflammation. Foam cells form when macrophages take up modified LDL."
     }
    ],
    "idea": "Macrophages that take up modified LDL become foam cells, named for their high cholesterol load."
   },
   {
    "id": "lipids-primary-classification",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Causes and clues",
    "stem": "A patient has a lipid disorder caused by a defect in a single gene.",
    "task": "How is this disorder classified?",
    "options": [
     {
      "t": "Primary dyslipidaemia",
      "role": "key",
      "rows": [
       19,
       24
      ]
     },
     {
      "t": "Secondary dyslipidaemia related to thyroid disease",
      "role": "elsewhere",
      "rows": [
       19,
       24
      ],
      "why": "Thyroid disease can cause secondary dyslipidaemia. The cause identified here is a genetic defect."
     },
     {
      "t": "Secondary dyslipidaemia related to diabetes",
      "role": "elsewhere",
      "rows": [
       19,
       24
      ],
      "why": "Diabetes can cause secondary dyslipidaemia. The cause identified here is a genetic defect."
     }
    ],
    "idea": "A genetic defect causing dyslipidaemia makes it primary. Primary dyslipidaemia can result from one gene or several."
   },
   {
    "id": "lipids-how-to-estimate-risk",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How to assess risk",
    "stem": "A GP reviews a patient's lipid results. The patient also has high blood pressure.",
    "task": "How does the GP estimate cardiovascular disease risk?",
    "options": [
     {
      "t": "Use cholesterol levels alongside clinical risk factors",
      "role": "key",
      "rows": [
       38
      ]
     },
     {
      "t": "Use the cholesterol results in isolation",
      "role": "do not",
      "rows": [
       38
      ],
      "why": "The GP combines cholesterol levels with other factors, including blood pressure."
     },
     {
      "t": "Use the blood pressure reading in isolation",
      "role": "do not",
      "rows": [
       38
      ],
      "why": "Blood pressure contributes to the estimate alongside cholesterol levels and other factors."
     }
    ],
    "idea": "Cholesterol levels contribute to the estimate alongside age, blood pressure and other health conditions."
   },
   {
    "id": "lipids-dietary-fat",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When treatment changes",
    "stem": "A patient with high cholesterol asks about changing the types of fat she eats.",
    "task": "Which change is advised to reduce cholesterol?",
    "options": [
     {
      "t": "Cut out both saturated and unsaturated fat",
      "role": "do not",
      "rows": [
       44
      ],
      "why": "Foods with unsaturated fat can still be eaten when reducing cholesterol."
     },
     {
      "t": "Reduce unsaturated fat and keep foods with saturated fat",
      "role": "do not",
      "rows": [
       44
      ],
      "why": "The advice is to cut down on fatty food, especially food with saturated fat. Foods with unsaturated fat can still be eaten."
     },
     {
      "t": "Reduce saturated fat and keep foods with unsaturated fat",
      "role": "key",
      "rows": [
       44
      ]
     }
    ],
    "idea": "The advice is to cut down on fatty food, especially food with saturated fat. Foods with unsaturated fat can still be eaten."
   },
   {
    "id": "lipids-established-cvd",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When treatment changes",
    "stem": "A patient with established cardiovascular disease asks about starting a medicine to lower cholesterol and reduce the risk of a heart attack or stroke.",
    "task": "Which medicine may be offered as her initial treatment?",
    "options": [
     {
      "t": "Atorvastatin",
      "role": "key",
      "rows": [
       54,
       55
      ]
     },
     {
      "t": "Ezetimibe",
      "role": "elsewhere",
      "rows": [
       54,
       55,
       66,
       76
      ],
      "why": "Ezetimibe can be used if statins do not work or cannot be taken, or added to a statin as second-line treatment."
     },
     {
      "t": "Evolocumab",
      "role": "elsewhere",
      "rows": [
       54,
       55,
       66,
       71,
       76
      ],
      "why": "Evolocumab is a PCSK9 inhibitor. These follow statin plus ezetimibe if that combination is insufficient or major cardiovascular event risk is high."
     }
    ],
    "idea": "A statin may be offered to someone who already has cardiovascular disease to reduce the risk of a heart attack or stroke."
   },
   {
    "id": "lipids-muscle-pain-review",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Using statins safely",
    "stem": "A woman taking a statin develops muscle pain and thinks it may be a side effect.",
    "task": "What should she do?",
    "options": [
     {
      "t": "Stop taking the statin before seeking advice",
      "role": "do not",
      "rows": [
       59,
       85
      ],
      "why": "Stopping may affect cholesterol levels. The advice is to speak to a doctor or pharmacist first."
     },
     {
      "t": "Speak to a doctor about the symptoms",
      "role": "key",
      "rows": [
       58,
       59
      ]
     },
     {
      "t": "Keep taking it without discussing the symptoms",
      "role": "do not",
      "rows": [
       59
      ],
      "why": "Someone who suspects a side effect should talk to a doctor. The doctor can investigate and may change the dose or prescribe another statin."
     }
    ],
    "idea": "Suspected side effects should prompt a discussion with a doctor, who can check the cause and may change the dose or the statin."
   },
   {
    "id": "lipids-statin-grapefruit",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Using statins safely",
    "stem": "A patient who takes a statin asks about changing his diet.",
    "task": "Which change can increase the medicine's side effects?",
    "options": [
     {
      "t": "Eating less food with saturated fat",
      "role": "elsewhere",
      "rows": [
       44,
       65
      ],
      "why": "Eating less saturated fat is advised to reduce cholesterol. Grapefruit can increase statin side effects."
     },
     {
      "t": "Eating food with unsaturated fat",
      "role": "elsewhere",
      "rows": [
       44,
       65
      ],
      "why": "Foods with unsaturated fat can still be eaten when trying to reduce cholesterol. Grapefruit is the interaction identified here."
     },
     {
      "t": "Drinking grapefruit juice",
      "role": "key",
      "rows": [
       65
      ]
     }
    ],
    "idea": "Grapefruit or grapefruit juice can increase side effects when a person takes a statin."
   },
   {
    "id": "lipids-ezetimibe-absorption",
    "kind": "why",
    "answer_first": true,
    "story_step": "How other medicines work",
    "stem": "A patient starts ezetimibe for high cholesterol.",
    "task": "Which mechanism lowers cholesterol with this medicine?",
    "options": [
     {
      "t": "Blocking cholesterol absorption in the small intestine",
      "role": "key",
      "rows": [
       67
      ]
     },
     {
      "t": "Blocking cholesterol synthesis through ATP citrate lyase",
      "role": "elsewhere",
      "rows": [
       67,
       70
      ],
      "why": "Bempedoic acid inhibits ATP citrate lyase, upstream of HMG-CoA reductase."
     },
     {
      "t": "Blocking cholesterol synthesis through HMG-CoA reductase",
      "role": "elsewhere",
      "rows": [
       50,
       67
      ],
      "why": "Statins inhibit HMG-CoA reductase and block the body's cholesterol synthesis pathway."
     }
    ],
    "idea": "Ezetimibe blocks the intestinal NPC1L1 transporter. Less cholesterol reaches the liver and clearance from the blood increases."
   },
   {
    "id": "lipids-inclisiran-target",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How other medicines work",
    "stem": "A patient starts an injectable lipid-lowering medicine that reduces PCSK9 production by cutting its messenger RNA.",
    "task": "Which medicine has this mechanism?",
    "options": [
     {
      "t": "Alirocumab injection",
      "role": "elsewhere",
      "rows": [
       66,
       71,
       74
      ],
      "why": "Alirocumab is an antibody that blocks PCSK9 binding to liver LDL receptors."
     },
     {
      "t": "Inclisiran injection",
      "role": "key",
      "rows": [
       66,
       74
      ]
     },
     {
      "t": "Evolocumab injection",
      "role": "elsewhere",
      "rows": [
       66,
       71,
       74
      ],
      "why": "Evolocumab is an antibody that blocks PCSK9 binding to liver LDL receptors."
     }
    ],
    "idea": "Inclisiran cuts PCSK9 messenger RNA. This reduces PCSK9 production, increases LDL receptors and lowers circulating LDL cholesterol."
   }
  ],
  "cards": []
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
 },
 "Mitral regurgitation": {
  "order": "students",
  "questions": [
   {
    "id": "mr-stroke-volume",
    "kind": "why",
    "answer_first": true,
    "story_step": "Where the blood goes",
    "stem": "A person has isolated mitral regurgitation. The team measures total left ventricular stroke volume.",
    "task": "Which flows make up that volume?",
    "options": [
     {
      "t": "The forward flow from the ventricle into the aorta alone",
      "role": "do not",
      "rows": [
       2
      ],
      "why": "Total stroke volume also includes regurgitant flow backward through the mitral valve."
     },
     {
      "t": "The backward flow from the ventricle through the mitral valve alone",
      "role": "do not",
      "rows": [
       2
      ],
      "why": "Total stroke volume also includes forward flow into the aorta."
     },
     {
      "t": "Forward flow into the aorta and backward flow through the mitral valve",
      "role": "key",
      "rows": [
       2
      ]
     }
    ],
    "idea": "Total left ventricular stroke volume in isolated mitral regurgitation includes both the blood pumped into the aorta and the blood that leaks back through the mitral valve."
   },
   {
    "id": "mr-normal-ejection-fraction",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Where the blood goes",
    "stem": "A person with mitral regurgitation has a normal ejection fraction. The team considers what this means for left ventricular contraction.",
    "task": "How should the result be interpreted?",
    "options": [
     {
      "t": "It can overestimate left ventricular contractility",
      "role": "key",
      "rows": [
       2
      ]
     },
     {
      "t": "It can underestimate left ventricular contractility",
      "role": "do not",
      "rows": [
       2
      ],
      "why": "Reduced afterload can preserve ejection fraction until advanced disease. The measured fraction can overestimate contractility."
     },
     {
      "t": "It reliably gives the true left ventricular contractility",
      "role": "do not",
      "rows": [
       2
      ],
      "why": "A normal ejection fraction is possible despite overestimation of left ventricular contractility in mitral regurgitation."
     }
    ],
    "idea": "Reduced left ventricular afterload keeps ejection fraction normal or above normal until advanced disease, so ejection fraction can overestimate contractility."
   },
   {
    "id": "mr-atrial-functional",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Why the valve leaks",
    "stem": "A patient with mitral regurgitation has a markedly enlarged left atrium and an enlarged mitral annulus. Left ventricular size and function are preserved.",
    "task": "Which form best fits these findings?",
    "options": [
     {
      "t": "Atrial functional mitral regurgitation",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Primary mitral regurgitation from a leaflet lesion",
      "role": "elsewhere",
      "rows": [
       3,
       9
      ],
      "why": "Primary regurgitation arises from organic leaflet disease. The combination of left atrial and annular enlargement with a preserved ventricle describes the atrial functional form."
     },
     {
      "t": "Ventricular functional mitral regurgitation",
      "role": "elsewhere",
      "rows": [
       8,
       9
      ],
      "why": "Ventricular functional regurgitation involves left ventricular remodelling and dysfunction. Here the left ventricle is preserved."
     }
    ],
    "idea": "Atrial functional mitral regurgitation is the less common functional form. It results from annular enlargement associated with marked left atrial dilatation while left ventricular size and function are preserved."
   },
   {
    "id": "mr-ventricular-tethering",
    "kind": "why",
    "answer_first": true,
    "story_step": "Why the valve leaks",
    "stem": "A patient with functional mitral regurgitation has regional left ventricular remodelling and dysfunction.",
    "task": "Which change explains the leak in this form of regurgitation?",
    "options": [
     {
      "t": "Annular enlargement from marked left atrial dilatation",
      "role": "elsewhere",
      "rows": [
       8,
       9
      ],
      "why": "A larger annulus associated with left atrial dilatation is characteristic of the atrial form when left ventricular size and function are preserved."
     },
     {
      "t": "A defect from a perforated mitral leaflet",
      "role": "elsewhere",
      "rows": [
       3,
       8
      ],
      "why": "A leaflet perforation points to primary disease. Ventricular remodelling and dysfunction can tether the leaflets in the ventricular functional form."
     },
     {
      "t": "Apical tethering of the mitral leaflets",
      "role": "key",
      "rows": [
       4,
       8
      ]
     }
    ],
    "idea": "In ventricular functional mitral regurgitation, regional or global left ventricular remodelling and dysfunction cause apical leaflet tethering, which contributes to incomplete leaflet closure."
   },
   {
    "id": "mr-limited-activity",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What changes with worsening disease",
    "stem": "An older man with mitral regurgitation reports no breathlessness. He does much less in his daily life than before.",
    "task": "How should his report be interpreted?",
    "options": [
     {
      "t": "Reduced activity can hide valve-related breathlessness",
      "role": "key",
      "rows": [
       13
      ]
     },
     {
      "t": "Lack of breathlessness confirms mild regurgitation",
      "role": "do not",
      "rows": [
       13,
       14
      ],
      "why": "Reduced activity can make symptoms hard to recognise. Transthoracic echocardiography is the main imaging test for assessing severity."
     },
     {
      "t": "Lack of breathlessness confirms normal ventricular contraction",
      "role": "do not",
      "rows": [
       2,
       13
      ],
      "why": "A symptom report in someone who limits daily activity does not establish contractility. Even ejection fraction can overestimate contractility in mitral regurgitation."
     }
    ],
    "idea": "Older people can reduce daily activity without reporting complaints. This can make valve-related breathlessness harder to recognise."
   },
   {
    "id": "mr-main-imaging",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How imaging guides assessment",
    "stem": "The team wants to image the valve in a patient with mitral regurgitation to assess its mechanism, severity and likelihood of repair.",
    "task": "Which test is the main one for this assessment?",
    "options": [
     {
      "t": "Cardiac magnetic resonance imaging",
      "role": "elsewhere",
      "rows": [
       14,
       16
      ],
      "why": "Cardiac MRI can give complementary information when quantification by transthoracic echocardiography is suboptimal or inconclusive."
     },
     {
      "t": "Transoesophageal echocardiography",
      "role": "elsewhere",
      "rows": [
       14,
       16
      ],
      "why": "Transoesophageal echocardiography is complementary when transthoracic measurements are suboptimal or inconclusive."
     },
     {
      "t": "Transthoracic echocardiography",
      "role": "key",
      "rows": [
       14
      ]
     }
    ],
    "idea": "Transthoracic echocardiography is the main imaging test to assess mechanism, cause, severity and likelihood of repair in mitral regurgitation."
   },
   {
    "id": "mr-surgery-imaging",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How imaging guides assessment",
    "stem": "Transthoracic echocardiography gives inconclusive measurements in a person with mitral regurgitation. The team is planning surgery and needs a detailed view of the lesions and their mechanism.",
    "task": "Which test offers the greatest advantage for this purpose?",
    "options": [
     {
      "t": "Transoesophageal echocardiography",
      "role": "key",
      "rows": [
       16
      ]
     },
     {
      "t": "Cardiac magnetic resonance imaging",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "Cardiac MRI can provide complementary information. Transoesophageal imaging has the greatest advantage for detailing lesions and mechanisms, especially before surgery."
     },
     {
      "t": "Exercise transthoracic echocardiography",
      "role": "elsewhere",
      "rows": [
       16,
       17
      ],
      "why": "Exercise echocardiography provides information about clinical and haemodynamic tolerance. Detailed lesion assessment for surgery is a particular strength of transoesophageal imaging."
     }
    ],
    "idea": "If transthoracic quantification is suboptimal or inconclusive, transoesophageal echocardiography helps grade severity and assess lesions and mechanisms in detail, especially for surgical planning."
   },
   {
    "id": "mr-repairable-valve",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How care is planned",
    "stem": "A patient has severe mitral regurgitation. The specialist finds that the valve is not seriously damaged.",
    "task": "Which surgical option fits these findings?",
    "options": [
     {
      "t": "Replace it with an artificial valve",
      "role": "elsewhere",
      "rows": [
       20
      ],
      "why": "An artificial valve is an option when the original valve cannot be repaired."
     },
     {
      "t": "Repair the valve",
      "role": "key",
      "rows": [
       20
      ]
     },
     {
      "t": "Replace it with a tissue valve",
      "role": "elsewhere",
      "rows": [
       20
      ],
      "why": "A valve made of human or animal tissue is a replacement option for a valve that cannot be repaired."
     }
    ],
    "idea": "Severe heart valve disease usually needs surgery. A valve that is not seriously damaged can be repaired. Replacement is used when repair is not possible."
   },
   {
    "id": "mr-breathing-emergency",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When to seek urgent or specialist help",
    "stem": "A person with mitral regurgitation is gasping and cannot speak because of breathing difficulty.",
    "task": "What should happen now?",
    "options": [
     {
      "t": "Ask the person to drive to A&E",
      "role": "do not",
      "rows": [
       21
      ],
      "why": "Someone with severe breathing difficulty should not drive themselves to A&E. Call 999 or ask someone to take them."
     },
     {
      "t": "Call 999 for an ambulance",
      "role": "key",
      "rows": [
       21
      ]
     },
     {
      "t": "Arrange a GP assessment",
      "role": "elsewhere",
      "rows": [
       21,
       22
      ],
      "why": "A GP can assess symptoms of heart valve disease and may order tests or refer. Gasping and inability to speak because of breathing difficulty need immediate help."
     }
    ],
    "idea": "Gasping and being unable to speak because of breathing difficulty require immediate help. Call 999 or get someone else to take the person to A&E."
   },
   {
    "id": "mr-pregnancy-advice",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When to seek urgent or specialist help",
    "stem": "A woman with mitral regurgitation is considering pregnancy.",
    "task": "What advice is appropriate as she plans it?",
    "options": [
     {
      "t": "Arrange valve replacement before trying to conceive",
      "role": "do not",
      "rows": [
       20,
       24
      ],
      "why": "A safe pregnancy is usually possible with heart valve disease, though extra monitoring and treatment may be needed. Valve replacement is an option for severe disease when repair is impossible."
     },
     {
      "t": "Seek advice from a heart specialist now",
      "role": "key",
      "rows": [
       24
      ]
     },
     {
      "t": "Wait until pregnant before seeking specialist advice",
      "role": "do not",
      "rows": [
       24
      ],
      "why": "Heart specialist advice is important for people with valve disease who want to become pregnant as well as those who are pregnant."
     }
    ],
    "idea": "Pregnancy can worsen valve symptoms. A safe pregnancy is usually possible, but extra monitoring and treatment may be needed, so seek advice from a heart specialist."
   }
  ],
  "cards": []
 }
};
