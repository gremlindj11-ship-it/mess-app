/* Mess-made cards and questions, agreed items only, by topic: { "<topic>": { order: "students", questions: [...], cards: [...] } },
   each item as in content/open/<topic>/questions.json and cards.json, except that each question's options are in the order students
   see (tools/check-questions.mjs order()), not the stored key-first order. order: "students" says so; without it the app shows no questions.
   Written by tools/build-items.mjs, never by hand: an item is here only when two checkers who didn't write it agreed its current wording
   (tools/check-questions.mjs, tools/check-cards.mjs). Calculation questions are left out. Read by app/js/steps.js. */
const ITEMS = {
 "Abdominal aortic aneurysm": {
  "order": "students",
  "questions": [
   {
    "id": "abdominal-aortic-aneurysm-04",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it is found",
    "stem": "An abdominal aortic aneurysm is found on a test arranged for another condition. The patient feels well.",
    "task": "How does this presentation fit the usual pattern?",
    "options": [
     {
      "t": "An incidental, asymptomatic finding is typical",
      "role": "key",
      "rows": [
       5
      ]
     },
     {
      "t": "An incidental finding usually causes back pain",
      "role": "do not",
      "rows": [
       5,
       6
      ],
      "why": "Pain can sometimes occur with growth. Aneurysms often cause no symptoms."
     },
     {
      "t": "An incidental finding is unusual without symptoms",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Aneurysms are usually found at screening or during other tests and often cause no symptoms."
     }
    ],
    "idea": "Abdominal aortic aneurysms often cause no symptoms and are usually found through screening or other tests."
   },
   {
    "id": "abdominal-aortic-aneurysm-05",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it is found",
    "stem": "A patient with a growing abdominal aortic aneurysm notices a new sensation in the abdomen.",
    "task": "Which sensation is described with aneurysm growth?",
    "options": [
     {
      "t": "A pulsing feeling",
      "role": "key",
      "rows": [
       6
      ]
     },
     {
      "t": "A change in palm colour",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "Pale or grey skin is described among signs of possible rupture. The sensation linked with growth is abdominal pulsing."
     },
     {
      "t": "Pain in the back",
      "role": "elsewhere",
      "rows": [
       6
      ],
      "why": "Back pain can occur with growth. The abdominal sensation described is pulsing."
     }
    ],
    "idea": "A growing aneurysm can sometimes cause a pulsing feeling in the abdomen."
   },
   {
    "id": "abdominal-aortic-aneurysm-07",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What happens during monitoring",
    "stem": "A small abdominal aortic aneurysm is found in a person who smokes.",
    "task": "Which pair of changes may be recommended to help stop it growing?",
    "options": [
     {
      "t": "Stop smoking and eat healthily",
      "role": "key",
      "rows": [
       13
      ]
     },
     {
      "t": "Continue smoking and eat healthily",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Stopping smoking is the change that may be recommended."
     },
     {
      "t": "Stop smoking and keep an unhealthy diet",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Eating healthily is the dietary change described alongside stopping smoking."
     }
    ],
    "idea": "For a small aneurysm, lifestyle changes such as stopping smoking and eating healthily may be recommended to help stop growth."
   },
   {
    "id": "abdominal-aortic-aneurysm-09",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When rupture is suspected",
    "stem": "A patient with a known abdominal aortic aneurysm develops sudden severe abdominal pain.",
    "task": "Which action does the emergency advice recommend?",
    "options": [
     {
      "t": "Wait until the next routine scan",
      "role": "elsewhere",
      "rows": [
       16,
       7
      ],
      "why": "Regular scans are for growth surveillance. Sudden severe pain can indicate a rupture."
     },
     {
      "t": "Arrange a routine medicine review",
      "role": "elsewhere",
      "rows": [
       14,
       7
      ],
      "why": "Blood pressure and cholesterol medicines may be used in AAA care. A suspected rupture requires emergency help."
     },
     {
      "t": "Call 999 for an ambulance",
      "role": "key",
      "rows": [
       7
      ]
     }
    ],
    "idea": "Sudden severe abdominal or back pain can signal rupture. The advice is to call 999."
   },
   {
    "id": "abdominal-aortic-aneurysm-10",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When rupture is suspected",
    "stem": "A patient arrives at hospital with a confirmed ruptured abdominal aortic aneurysm.",
    "task": "Which treatment does rupture require?",
    "options": [
     {
      "t": "Lifestyle changes for a small aneurysm",
      "role": "elsewhere",
      "rows": [
       13,
       17
      ],
      "why": "This approach can be considered for a small aneurysm. It is not the treatment for rupture."
     },
     {
      "t": "Emergency surgery",
      "role": "key",
      "rows": [
       17
      ]
     },
     {
      "t": "Medicines to lower cholesterol alone",
      "role": "elsewhere",
      "rows": [
       14,
       17
      ],
      "why": "Such medicines may sometimes be used in aneurysm care. Rupture needs emergency surgery."
     }
    ],
    "idea": "A ruptured abdominal aortic aneurysm needs emergency surgery."
   }
  ],
  "cards": [
   {
    "id": "abdominal-aortic-aneurysm-01",
    "kind": "recall",
    "front": "What is an abdominal aortic aneurysm?",
    "back": "A swelling in the abdominal aorta.",
    "rows": [
     2
    ],
    "story_step": "How the artery changes"
   },
   {
    "id": "abdominal-aortic-aneurysm-02",
    "kind": "recall",
    "front": "Which artery carries blood from the heart to the abdomen and can develop an abdominal aortic aneurysm?",
    "back": "The aorta.",
    "rows": [
     2
    ],
    "story_step": "How the artery changes"
   },
   {
    "id": "abdominal-aortic-aneurysm-03",
    "kind": "why",
    "front": "What change in the aorta allows an abdominal aortic aneurysm to develop?",
    "back": "The aorta weakens.",
    "rows": [
     4
    ],
    "story_step": "How the artery changes"
   },
   {
    "id": "abdominal-aortic-aneurysm-10",
    "kind": "trap",
    "front": "What symptoms does an abdominal aortic aneurysm often cause before it is detected?",
    "back": "It often causes no symptoms.",
    "rows": [
     5
    ],
    "story_step": "How it is found"
   },
   {
    "id": "abdominal-aortic-aneurysm-11",
    "kind": "recall",
    "front": "Because abdominal aortic aneurysms often cause no symptoms, how are most of them usually found?",
    "back": "At screening, or during tests for another condition.",
    "rows": [
     5
    ],
    "story_step": "How it is found"
   },
   {
    "id": "abdominal-aortic-aneurysm-12",
    "kind": "recall",
    "front": "What type of abdominal sensation may sometimes occur as an abdominal aortic aneurysm grows?",
    "back": "A pulsing feeling in the abdomen.",
    "rows": [
     6
    ],
    "story_step": "How it is found"
   },
   {
    "id": "abdominal-aortic-aneurysm-13",
    "kind": "recall",
    "front": "Where may a growing abdominal aortic aneurysm sometimes cause pain?",
    "back": "The abdomen or back.",
    "rows": [
     6
    ],
    "story_step": "How it is found"
   },
   {
    "id": "abdominal-aortic-aneurysm-14",
    "kind": "recall",
    "front": "What is the main test for finding out whether an abdominal aortic aneurysm is present?",
    "back": "Abdominal ultrasound.",
    "rows": [
     8
    ],
    "story_step": "How it is found"
   },
   {
    "id": "abdominal-aortic-aneurysm-18",
    "kind": "why",
    "front": "Why do abdominal aortic aneurysms usually need regular scans?",
    "back": "They often enlarge, and the scans check whether they are growing.",
    "rows": [
     16
    ],
    "story_step": "What happens during monitoring"
   },
   {
    "id": "abdominal-aortic-aneurysm-19",
    "kind": "recall",
    "front": "What is the most important predictor used in perioperative rupture-risk assessment for abdominal aortic aneurysm?",
    "back": "Aneurysm diameter.",
    "rows": [
     18
    ],
    "story_step": "What happens during monitoring"
   },
   {
    "id": "abdominal-aortic-aneurysm-20",
    "kind": "recall",
    "front": "What pain pattern warrants calling 999 when an abdominal aortic aneurysm rupture is suspected?",
    "back": "Sudden severe abdominal or back pain.",
    "rows": [
     7
    ],
    "story_step": "When rupture is suspected"
   },
   {
    "id": "abdominal-aortic-aneurysm-21",
    "kind": "recall",
    "front": "Which skin colours are listed as possible signs of a ruptured abdominal aortic aneurysm?",
    "back": "Pale or grey skin.",
    "rows": [
     7
    ],
    "story_step": "When rupture is suspected"
   },
   {
    "id": "abdominal-aortic-aneurysm-22",
    "kind": "trap",
    "front": "Where may pale or grey skin be easier to see on brown or black skin during suspected aneurysm rupture?",
    "back": "On the palms or soles.",
    "rows": [
     7
    ],
    "story_step": "When rupture is suspected"
   },
   {
    "id": "abdominal-aortic-aneurysm-23",
    "kind": "recall",
    "front": "Which emergency number should be called for signs of possible abdominal aortic aneurysm rupture?",
    "back": "999.",
    "rows": [
     7
    ],
    "story_step": "When rupture is suspected"
   },
   {
    "id": "abdominal-aortic-aneurysm-24",
    "kind": "recall",
    "front": "What treatment is needed when an abdominal aortic aneurysm ruptures?",
    "back": "Emergency surgery.",
    "rows": [
     17
    ],
    "story_step": "When rupture is suspected"
   }
  ]
 },
 "Acute coronary syndrome": {
  "order": "students",
  "questions": [
   {
    "id": "acs-sba-type2",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How infarction happens",
    "stem": "A 79-year-old woman is admitted with melaena and a haemoglobin of 61 g/L. Two hours later she develops central chest tightness and breathlessness. Her ECG shows new ST depression and serial troponins rise. Coronary angiography after transfusion shows stable narrowing of the coronary arteries with no plaque rupture or thrombus.",
    "task": "What is the most likely diagnosis?",
    "options": [
     {
      "t": "Chronic myocardial injury",
      "role": "elsewhere",
      "rows": [
       8,
       23
      ],
      "why": "Chronic injury shows stable troponin on serial tests; hers rose."
     },
     {
      "t": "Type 2 myocardial infarction",
      "role": "key",
      "rows": [
       7,
       9
      ]
     },
     {
      "t": "Acute non-ischaemic myocardial injury",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "With ischaemic symptoms and ischaemic ECG changes, acute myocardial injury counts as infarction."
     },
     {
      "t": "Type 1 myocardial infarction",
      "role": "elsewhere",
      "rows": [
       6
      ],
      "why": "Type 1 infarction is caused by atherothrombotic plaque rupture or erosion, which angiography did not show."
     }
    ],
    "idea": "Type 2 myocardial infarction comes from an oxygen supply-demand imbalance without atherothrombosis, for example severe anaemia on a background of fixed coronary narrowing."
   },
   {
    "id": "acs-sba-chronic",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How tests distinguish injury",
    "stem": "A 66-year-old man on haemodialysis for kidney failure has a raised high-sensitivity troponin on routine pre-operative bloods. He has no chest pain or breathlessness, and his ECG is unchanged from last year apart from left ventricular hypertrophy. Repeat troponins three and six hours later are almost the same as the first.",
    "task": "What is the most likely explanation for the raised troponin?",
    "options": [
     {
      "t": "Chronic myocardial injury",
      "role": "key",
      "rows": [
       23,
       8
      ]
     },
     {
      "t": "Acute non-ischaemic myocardial injury",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Acute injury shows dynamic troponin changes on serial measurements; his are stable."
     },
     {
      "t": "Type 1 myocardial infarction",
      "role": "elsewhere",
      "rows": [
       6,
       9
      ],
      "why": "Infarction needs acute injury with a dynamic troponin change plus ischaemic symptoms, ECG signs or a new wall-motion abnormality."
     },
     {
      "t": "Type 2 myocardial infarction",
      "role": "elsewhere",
      "rows": [
       7,
       9
      ],
      "why": "Type 2 infarction is acute, with dynamic troponin and signs of ischaemia, which he does not have."
     }
    ],
    "idea": "Chronic myocardial injury is persistently raised troponin without a dynamic rise or fall; left ventricular hypertrophy and chronic kidney disease may contribute."
   },
   {
    "id": "acs-sba-spasm",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What hospital care and recovery can involve",
    "stem": "A 47-year-old man has severe chest pain at rest with a small troponin rise. Angiography shows no plaque disruption. During the test one artery narrows tightly, reproducing his pain, and then opens fully again.",
    "task": "Which treatment is most appropriate for the cause of his pain?",
    "options": [
     {
      "t": "Coronary artery bypass surgery",
      "role": "elsewhere",
      "rows": [
       18,
       58
      ],
      "why": "Bypass surgery takes blood around a blockage; he has spasm, not a fixed blockage."
     },
     {
      "t": "Stent at the site of narrowing",
      "role": "elsewhere",
      "rows": [
       18,
       58
      ],
      "why": "Stents open blocked arteries; his artery opened fully again, and spasm is treated with calcium-channel blockers and nitrates."
     },
     {
      "t": "Calcium-channel blocker and nitrate",
      "role": "key",
      "rows": [
       58,
       57
      ]
     },
     {
      "t": "Conservative care for a dissection",
      "role": "elsewhere",
      "rows": [
       55,
       58
      ],
      "why": "This is the approach for a stable spontaneous dissection, not for vasospasm."
     },
     {
      "t": "Combination nicotine replacement",
      "role": "elsewhere",
      "rows": [
       73,
       58
      ],
      "why": "This helps people who smoke to stop; it does not treat coronary spasm."
     }
    ],
    "idea": "Coronary vasospasm is treated with calcium-channel blockers and nitrates, unlike atherothrombotic acute coronary syndrome."
   },
   {
    "id": "acs-sba-antiplatelet",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What hospital care and recovery can involve",
    "stem": "A 59-year-old man has just had a stent placed for a non-ST-elevation myocardial infarction. He has no history of bleeding or stroke, takes no anticoagulant and has no drug intolerances.",
    "task": "Which antiplatelet treatment is the usual default?",
    "options": [
     {
      "t": "Aspirin and clopidogrel",
      "role": "elsewhere",
      "rows": [
       64
      ],
      "why": "Clopidogrel is reserved for intolerance or where prasugrel or ticagrelor is unsuitable."
     },
     {
      "t": "Aspirin alone",
      "role": "do not",
      "rows": [
       64
      ],
      "why": "The default after a stent for acute coronary syndrome is aspirin plus a potent P2Y12 inhibitor."
     },
     {
      "t": "Clopidogrel alone",
      "role": "do not",
      "rows": [
       64
      ],
      "why": "The default is two antiplatelets, and clopidogrel is reserved for when potent agents are unsuitable."
     },
     {
      "t": "Aspirin and prasugrel",
      "role": "key",
      "rows": [
       64
      ]
     },
     {
      "t": "Prasugrel and ticagrelor",
      "role": "do not",
      "rows": [
       64
      ],
      "why": "Both are P2Y12 inhibitors; one of them is combined with aspirin."
     }
    ],
    "idea": "After a stent for ACS, the default is aspirin plus a potent P2Y12 inhibitor (prasugrel or ticagrelor)."
   },
   {
    "id": "acs-sba-ppi",
    "kind": "safety",
    "answer_first": true,
    "story_step": "What hospital care and recovery can involve",
    "stem": "A 78-year-old woman is going home after a stent for a myocardial infarction. She takes aspirin and ticagrelor. She has had a bleeding gastric ulcer in the past and has mild anaemia.",
    "task": "What is the most appropriate step to reduce her risk of gastrointestinal bleeding?",
    "options": [
     {
      "t": "Stop both antiplatelet drugs",
      "role": "do not",
      "rows": [
       64,
       67
      ],
      "why": "Aspirin plus a P2Y12 inhibitor is the default after a stent; a proton-pump inhibitor is recommended alongside it."
     },
     {
      "t": "Wait and treat only if she bleeds",
      "role": "do not",
      "rows": [
       67
      ],
      "why": "Her ulcer history, anaemia and age mark high risk, so co-therapy is recommended now."
     },
     {
      "t": "Prescribe a calcium-channel blocker",
      "role": "elsewhere",
      "rows": [
       58,
       67
      ],
      "why": "This treats coronary spasm and does not protect against gastrointestinal bleeding."
     },
     {
      "t": "Prescribe a proton-pump inhibitor",
      "role": "key",
      "rows": [
       67
      ]
     },
     {
      "t": "Swap aspirin for prasugrel",
      "role": "do not",
      "rows": [
       64,
       67
      ],
      "why": "This pairs two P2Y12 inhibitors; one is combined with aspirin, with a proton-pump inhibitor added."
     }
    ],
    "idea": "People on dual antiplatelet therapy at high risk of gastrointestinal bleeding should have a proton-pump inhibitor."
   },
   {
    "id": "acs-sba-multivessel",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What hospital care and recovery can involve",
    "stem": "A 67-year-old man has an ST-elevation myocardial infarction. Angiography shows a blocked right coronary artery, which is the culprit, and tight narrowings in two other arteries. He is breathless with crackles at both lung bases.",
    "task": "What is the most appropriate plan for his coronary arteries?",
    "options": [
     {
      "t": "Treat the culprit now and leave the others untreated",
      "role": "do not",
      "rows": [
       62,
       63
      ],
      "why": "Complete revascularisation improves outcomes compared with treating only the culprit."
     },
     {
      "t": "Treat the two narrowed arteries first, then the culprit",
      "role": "do not",
      "rows": [
       63
      ],
      "why": "The culprit lesion is treated acutely; the non-culprit lesions follow."
     },
     {
      "t": "Treat the culprit now and the others before discharge",
      "role": "key",
      "rows": [
       63,
       62
      ]
     },
     {
      "t": "Treat none of them until his breathlessness has settled",
      "role": "do not",
      "rows": [
       63
      ],
      "why": "The culprit lesion is treated acutely; it is the non-culprit lesions that are staged."
     },
     {
      "t": "Treat all three arteries now in a single procedure",
      "role": "do not",
      "rows": [
       63
      ],
      "why": "Staged treatment is supported in most patients, especially with heart-failure symptoms."
     }
    ],
    "idea": "In STEMI with multivessel disease, treat the culprit acutely and stage the other lesions before discharge."
   },
   {
    "id": "acs-sba-shock",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What hospital care and recovery can involve",
    "stem": "A 71-year-old woman is having an acute myocardial infarction. She is drowsy with cold hands, pulse 116/min and blood pressure 76/50 mmHg. Echocardiography shows a poorly contracting left ventricle. She is recognised as being in cardiogenic shock.",
    "task": "What is the central part of her treatment?",
    "options": [
     {
      "t": "Revascularisation once shock settles",
      "role": "do not",
      "rows": [
       76
      ],
      "why": "Prompt revascularisation is central in cardiogenic shock due to infarction, so it should not wait."
     },
     {
      "t": "CT coronary angiography",
      "role": "elsewhere",
      "rows": [
       60,
       76
      ],
      "why": "This is for suspected acute coronary syndrome when the diagnosis is still uncertain; hers is established."
     },
     {
      "t": "Early cardiac rehabilitation",
      "role": "elsewhere",
      "rows": [
       72,
       76
      ],
      "why": "This is a high-value part of secondary prevention after recovery, not a treatment for shock."
     },
     {
      "t": "Conservative management",
      "role": "elsewhere",
      "rows": [
       55,
       76
      ],
      "why": "This suits a stable patient with spontaneous coronary artery dissection, not infarction with shock."
     },
     {
      "t": "Prompt revascularisation",
      "role": "key",
      "rows": [
       76
      ]
     }
    ],
    "idea": "In cardiogenic shock from acute MI, recognise low flow early and revascularise promptly."
   },
   {
    "id": "acs-sba-ctca",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How tests distinguish injury",
    "stem": "A 45-year-old woman has had an episode of chest pain. Her ECG and serial troponins have not settled whether this is an acute coronary syndrome. She is now pain-free and stable, and her pre-test probability of coronary disease is low to intermediate.",
    "task": "Which investigation is most appropriate next?",
    "options": [
     {
      "t": "CT coronary angiography",
      "role": "key",
      "rows": [
       60
      ]
     },
     {
      "t": "Echocardiography",
      "role": "elsewhere",
      "rows": [
       15,
       60
      ],
      "why": "This checks for heart damage after a heart attack; it does not show whether her arteries are obstructed."
     },
     {
      "t": "A single further troponin",
      "role": "elsewhere",
      "rows": [
       13,
       60
      ],
      "why": "Troponin levels cannot accurately tell the causes of myocardial injury apart, and serial tests have already left doubt."
     },
     {
      "t": "Invasive coronary angiography",
      "role": "elsewhere",
      "rows": [
       15,
       60
      ],
      "why": "This finds and may treat a blockage after a heart attack is shown; CT can rapidly rule out obstructive disease at her level of risk."
     },
     {
      "t": "No further investigation",
      "role": "do not",
      "rows": [
       60
      ],
      "why": "CT coronary angiography is recommended when the diagnosis stays uncertain after biomarkers and ECG."
     }
    ],
    "idea": "When ACS remains uncertain after ECG and troponin, CT coronary angiography can rapidly rule out obstructive disease."
   },
   {
    "id": "acs-sba-smoking",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What hospital care and recovery can involve",
    "stem": "A 53-year-old man is recovering from a myocardial infarction. He smokes 20 cigarettes a day and wants to stop. He would like to use nicotine replacement and asks which form works best.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Use willpower without any medicine",
      "role": "do not",
      "rows": [
       73
      ],
      "why": "Evidence-based medicines should be offered to every tobacco user after acute coronary syndrome."
     },
     {
      "t": "Use a patch plus a rapid-acting form",
      "role": "key",
      "rows": [
       73
      ]
     },
     {
      "t": "Use a rapid-acting form on its own",
      "role": "do not",
      "rows": [
       73
      ],
      "why": "Combination nicotine replacement improves long-term abstinence compared with a single form."
     },
     {
      "t": "Use nothing until rehabilitation ends",
      "role": "do not",
      "rows": [
       73,
       72
      ],
      "why": "Stopping smoking is imperative after acute coronary syndrome, so treatment should be offered now."
     },
     {
      "t": "Use a patch on its own",
      "role": "do not",
      "rows": [
       73
      ],
      "why": "A patch plus a rapid-acting form improves long-term abstinence compared with a single form."
     }
    ],
    "idea": "After ACS, offer combination nicotine replacement: a patch plus a rapid-acting form beats a single form."
   }
  ],
  "cards": [
   {
    "id": "acute-coronary-syndrome-01",
    "kind": "recall",
    "front": "In a heart attack (myocardial infarction), what happens to the blood flow to the heart?",
    "back": "It is blocked.",
    "rows": [
     2
    ],
    "story_step": "How infarction happens"
   },
   {
    "id": "acute-coronary-syndrome-02",
    "kind": "recall",
    "front": "What usually prevents enough blood reaching the heart during a heart attack?",
    "back": "A blood clot.",
    "rows": [
     4
    ],
    "story_step": "How infarction happens"
   },
   {
    "id": "acute-coronary-syndrome-03",
    "kind": "why",
    "front": "Why do myocardial cells die in myocardial infarction?",
    "back": "Prolonged myocardial ischaemia deprives the myocardium of adequate oxygen.",
    "rows": [
     5
    ],
    "story_step": "How infarction happens"
   },
   {
    "id": "acute-coronary-syndrome-04",
    "kind": "recall",
    "front": "What plaque events cause type 1 myocardial infarction, a primary coronary arterial event?",
    "back": "Atherothrombotic plaque rupture or erosion.",
    "rows": [
     6
    ],
    "story_step": "How infarction happens"
   },
   {
    "id": "acute-coronary-syndrome-05",
    "kind": "recall",
    "front": "What imbalance causes type 2 myocardial infarction in the absence of atherothrombosis?",
    "back": "An acute imbalance between myocardial oxygen supply and demand.",
    "rows": [
     7
    ],
    "story_step": "How infarction happens"
   },
   {
    "id": "acute-coronary-syndrome-06",
    "kind": "recall",
    "front": "Which two factors can increase myocardial oxygen demand in type 2 infarction?",
    "back": "Tachyarrhythmia or severe hypertension.",
    "rows": [
     7
    ],
    "story_step": "How infarction happens"
   },
   {
    "id": "acute-coronary-syndrome-08",
    "kind": "recall",
    "front": "In a heart attack (myocardial infarction), where may the crushing chest pain spread?",
    "back": "To the arm, neck or jaw.",
    "rows": [
     3
    ],
    "story_step": "How it can present"
   },
   {
    "id": "acute-coronary-syndrome-09",
    "kind": "recall",
    "front": "Which digestive symptoms involving nausea may accompany a heart attack?",
    "back": "Nausea or vomiting.",
    "rows": [
     3
    ],
    "story_step": "How it can present"
   },
   {
    "id": "acute-coronary-syndrome-10",
    "kind": "trap",
    "front": "How can myocardial infarction present with regard to symptoms beyond a typical pattern?",
    "back": "It may have atypical symptoms or no symptoms at all.",
    "rows": [
     10
    ],
    "story_step": "How it can present"
   },
   {
    "id": "acute-coronary-syndrome-12",
    "kind": "recall",
    "front": "Which emergency number should someone call for possible heart attack symptoms such as tight chest pain?",
    "back": "999.",
    "rows": [
     16
    ],
    "story_step": "When to get emergency help"
   },
   {
    "id": "acute-coronary-syndrome-13",
    "kind": "trap",
    "front": "What is the advice about driving yourself to A&E during a possible heart attack?",
    "back": "Do not drive yourself to A&E. Call 999.",
    "rows": [
     16
    ],
    "story_step": "When to get emergency help"
   },
   {
    "id": "acute-coronary-syndrome-14",
    "kind": "recall",
    "front": "Where may pale, blue or grey changes be easier to see on brown or black skin in a possible heart attack?",
    "back": "The palms.",
    "rows": [
     16
    ],
    "story_step": "When to get emergency help"
   },
   {
    "id": "acute-coronary-syndrome-16",
    "kind": "recall",
    "front": "What serial troponin pattern characterises acute myocardial injury?",
    "back": "Dynamic changes across measurements.",
    "rows": [
     8
    ],
    "story_step": "How tests distinguish injury"
   },
   {
    "id": "acute-coronary-syndrome-17",
    "kind": "recall",
    "front": "What serial troponin pattern is typical of chronic myocardial injury?",
    "back": "Stable or minimally changing troponin concentrations.",
    "rows": [
     8
    ],
    "story_step": "How tests distinguish injury"
   },
   {
    "id": "acute-coronary-syndrome-19",
    "kind": "trap",
    "front": "How reliably do dynamic ST-segment changes distinguish type 1 from type 2 infarction?",
    "back": "They cannot reliably distinguish the two types.",
    "rows": [
     12
    ],
    "story_step": "How tests distinguish injury"
   },
   {
    "id": "acute-coronary-syndrome-20",
    "kind": "why",
    "front": "Why can baseline or peak troponin values fail to separate the causes of myocardial injury?",
    "back": "Their ranges overlap between causes.",
    "rows": [
     13
    ],
    "story_step": "How tests distinguish injury"
   },
   {
    "id": "acute-coronary-syndrome-22",
    "kind": "recall",
    "front": "Which test may identify the site of blocked blood flow after initial tests show a heart attack?",
    "back": "A coronary angiogram.",
    "rows": [
     15
    ],
    "story_step": "What hospital care and recovery can involve"
   },
   {
    "id": "acute-coronary-syndrome-23",
    "kind": "recall",
    "front": "What long-term medicine class may be used to lower cholesterol after heart attack?",
    "back": "Statins.",
    "rows": [
     19
    ],
    "story_step": "What hospital care and recovery can involve"
   },
   {
    "id": "acute-coronary-syndrome-24",
    "kind": "recall",
    "front": "After a heart attack (myocardial infarction), what kind of rehabilitation are people usually referred to?",
    "back": "Cardiac rehabilitation.",
    "rows": [
     20
    ],
    "story_step": "What hospital care and recovery can involve"
   }
  ]
 },
 "Acute kidney injury": {
  "order": "students",
  "questions": [
   {
    "id": "aki-silent",
    "kind": "why",
    "answer_first": true,
    "story_step": "Often silent",
    "stem": "A 70-year-old in hospital after surgery feels well, but routine bloods show his creatinine is well above his usual level.",
    "task": "What is the most accurate interpretation?",
    "options": [
     {
      "t": "Possible AKI, even without symptoms",
      "role": "key",
      "rows": [
       5,
       8
      ]
     },
     {
      "t": "Nothing, as he has no symptoms",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Many people with acute kidney injury have no symptoms, particularly when it is mild."
     },
     {
      "t": "Kidney disease he was born with",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "A creatinine above the person's usual value indicates worse kidney function, as in acute kidney injury."
     }
    ],
    "idea": "Many people with acute kidney injury have no symptoms; diagnosis uses a blood test for creatinine, and a level above the usual value means worse function."
   },
   {
    "id": "aki-dialysis",
    "kind": "why",
    "answer_first": true,
    "story_step": "Treat the cause",
    "stem": "A woman with severe acute kidney injury needs dialysis. She asks if it will be for life.",
    "task": "Which answer is most accurate?",
    "options": [
     {
      "t": "Only until her blood pressure settles",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Dialysis helps clean the blood, usually for days or weeks until the kidneys recover."
     },
     {
      "t": "Yes, dialysis is lifelong once started",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Dialysis for severe AKI is usually for just days or weeks until the kidneys recover."
     },
     {
      "t": "Usually days or weeks, till recovery",
      "role": "key",
      "rows": [
       13
      ]
     }
    ],
    "idea": "Severe acute kidney injury may require dialysis, usually for just days or weeks until the kidneys recover."
   },
   {
    "id": "aki-urgent",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Often silent",
    "stem": "A man is passing much less urine than usual, is very thirsty and his ankles are swollen.",
    "task": "What should he do?",
    "options": [
     {
      "t": "Wait a fortnight and see if it passes",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Possible AKI symptoms need an urgent GP appointment or NHS 111."
     },
     {
      "t": "Urgent GP appointment or NHS 111",
      "role": "key",
      "rows": [
       7,
       6
      ]
     },
     {
      "t": "Drink less to rest the kidneys",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Someone who may have acute kidney injury symptoms should seek an urgent GP appointment or NHS 111."
     }
    ],
    "idea": "A person who may have acute kidney injury symptoms, such as much less urine, marked thirst or swollen feet, should seek an urgent GP appointment or NHS 111."
   }
  ],
  "cards": [
   {
    "id": "aki-what",
    "kind": "recall",
    "front": "What is acute kidney injury?",
    "back": "A sudden decline in how well the kidneys work.",
    "rows": [
     2
    ],
    "story_step": "Kidneys that suddenly struggle"
   },
   {
    "id": "aki-creatinine",
    "kind": "recall",
    "front": "Which blood test is used to diagnose acute kidney injury?",
    "back": "Creatinine.",
    "rows": [
     8
    ],
    "story_step": "Tests"
   },
   {
    "id": "aki-specialist",
    "kind": "recall",
    "front": "To which kind of specialist may someone with severe acute kidney injury be referred?",
    "back": "A nephrologist.",
    "rows": [
     11
    ],
    "story_step": "Tests"
   },
   {
    "id": "aki-ckd",
    "kind": "recall",
    "front": "Which long-term condition can acute kidney injury lead to?",
    "back": "Chronic kidney disease.",
    "rows": [
     15
    ],
    "story_step": "Recovery and prevention"
   },
   {
    "id": "aki-urine",
    "kind": "recall",
    "front": "To lower the risk of acute kidney injury, what colour of urine should someone drink enough to pass?",
    "back": "Pale urine.",
    "rows": [
     16
    ],
    "story_step": "Recovery and prevention"
   }
  ]
 },
 "Addison's disease": {
  "order": "students",
  "questions": [
   {
    "id": "add-crisis-999",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Adrenal crisis",
    "stem": "A woman with Addison's disease has vomiting, severe tummy pain and feels very dizzy when she stands. She has just given herself her emergency steroid injection.",
    "task": "What should happen now?",
    "options": [
     {
      "t": "Book a GP appointment for tomorrow",
      "role": "do not",
      "rows": [
       18
      ],
      "why": "Sudden worsening, very dizzy on standing or severe tummy pain need a 999 call."
     },
     {
      "t": "Call 999 as well",
      "role": "key",
      "rows": [
       18,
       19
      ]
     },
     {
      "t": "Wait an hour to see if the injection works",
      "role": "do not",
      "rows": [
       19
      ],
      "why": "She should still call 999 even after giving herself an emergency steroid injection."
     }
    ],
    "idea": "With possible adrenal crisis, call 999, even after giving an emergency steroid injection."
   },
   {
    "id": "add-sick-day",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Replace the hormones, for life",
    "stem": "A man with Addison's disease has flu and a fever. He takes hydrocortisone every day.",
    "task": "What is the best advice about his medicine?",
    "options": [
     {
      "t": "Stop it until the flu has passed",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "Steroid medicine for Addison's should not be stopped suddenly."
     },
     {
      "t": "Keep the same dose; illness makes no difference",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "People with Addison's may need extra medicine when unwell."
     },
     {
      "t": "He may need extra medicine while unwell",
      "role": "key",
      "rows": [
       13
      ]
     }
    ],
    "idea": "People with Addison's disease may need extra medicine when unwell, before surgery or during stressful periods, and must not stop steroids suddenly."
   },
   {
    "id": "add-cause",
    "kind": "why",
    "answer_first": true,
    "story_step": "Glands that stop working",
    "stem": "A student asks what most often causes Addison's disease.",
    "task": "Which answer is most accurate?",
    "options": [
     {
      "t": "The immune system attacking the adrenal glands",
      "role": "key",
      "rows": [
       4
      ]
     },
     {
      "t": "Taking too much steroid medicine",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "The most common cause is the immune system attacking the adrenal glands."
     },
     {
      "t": "A tumour pressing on the adrenal glands",
      "role": "elsewhere",
      "rows": [
       4,
       5
      ],
      "why": "The most common cause is the immune system mistakenly attacking and damaging the adrenal glands."
     }
    ],
    "idea": "The most common cause of Addison's disease is the immune system mistakenly attacking and damaging the adrenal glands."
   }
  ],
  "cards": [
   {
    "id": "add-glands",
    "kind": "recall",
    "front": "Where are the adrenal glands, which do not work properly in Addison's disease?",
    "back": "Above the kidneys.",
    "rows": [
     2
    ],
    "story_step": "Glands that stop working"
   },
   {
    "id": "add-skin",
    "kind": "recall",
    "front": "What change in skin colour can Addison's disease cause?",
    "back": "Areas of skin darker than the surrounding skin.",
    "rows": [
     6
    ],
    "story_step": "Symptoms"
   },
   {
    "id": "add-test",
    "kind": "recall",
    "front": "Which test, with blood samples before and after an injection, may be used for Addison's disease?",
    "back": "A Synacthen test.",
    "rows": [
     9
    ],
    "story_step": "Testing the glands"
   },
   {
    "id": "add-card",
    "kind": "recall",
    "front": "What card should people taking steroids for Addison's disease carry at all times?",
    "back": "A steroid emergency card.",
    "rows": [
     14
    ],
    "story_step": "Replace the hormones, for life"
   },
   {
    "id": "add-crisis-treat",
    "kind": "recall",
    "front": "How is an adrenal crisis usually treated?",
    "back": "With an injection of steroid medicine.",
    "rows": [
     17
    ],
    "story_step": "Adrenal crisis"
   },
   {
    "id": "add-fludro",
    "kind": "recall",
    "front": "Besides hydrocortisone and prednisolone, which medicine may be used for Addison's disease?",
    "back": "Fludrocortisone.",
    "rows": [
     11
    ],
    "story_step": "Replace the hormones, for life"
   }
  ]
 },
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
    "id": "angina-ecg-purpose",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How suspected angina is assessed",
    "stem": "A cardiologist assesses a patient for suspected angina and wants to check the heart's electrical activity.",
    "task": "Which investigation serves this purpose?",
    "options": [
     {
      "t": "An electrocardiogram",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "A cardiac MRI scan",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "MRI is one scan that may be used in investigating angina. An ECG checks electrical activity."
     },
     {
      "t": "A blood oxygen measurement",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Blood oxygen may be measured when investigating suspected angina. An ECG checks electrical activity."
     }
    ],
    "idea": "An ECG checks the heart's electrical activity. It is one of the tests that may be used in investigating angina."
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
  "cards": [
   {
    "id": "angina-other-pain-sites",
    "kind": "recall",
    "front": "Besides the chest, where can sudden angina pain be felt?",
    "back": "The neck, shoulders, jaw or arms.",
    "rows": [
     3
    ],
    "story_step": "How angina feels"
   },
   {
    "id": "angina-pain-quality",
    "kind": "recall",
    "front": "What can angina pain feel like?",
    "back": "Tightness, squeezing, pressure or a dull ache.",
    "rows": [
     4
    ],
    "story_step": "How angina feels"
   },
   {
    "id": "angina-coronary-disease",
    "kind": "why",
    "front": "How does coronary heart disease usually reduce the heart’s blood supply and cause angina?",
    "back": "Fatty deposits narrow or block the blood vessels that supply the heart.",
    "rows": [
     12
    ],
    "story_step": "Why blood supply falls short"
   },
   {
    "id": "angina-oxygen-supply",
    "kind": "why",
    "front": "What does myocardial ischaemia in angina mean for oxygen supply to the heart muscle?",
    "back": "The oxygen supply is too low relative to the heart muscle’s needs.",
    "rows": [
     20
    ],
    "story_step": "Why blood supply falls short"
   },
   {
    "id": "angina-coronary-spasm",
    "kind": "why",
    "front": "What change in the coronary vessels causes myocardial ischaemia in vasospastic angina?",
    "back": "Transient, reversible coronary vasoconstriction.",
    "rows": [
     21
    ],
    "story_step": "Why blood supply falls short"
   },
   {
    "id": "angina-atherosclerosis",
    "kind": "trap",
    "front": "How does the presence or absence of atherosclerosis affect whether vasospastic angina can occur?",
    "back": "Vasospastic angina can occur with or without atherosclerosis.",
    "rows": [
     22
    ],
    "story_step": "Why blood supply falls short"
   },
   {
    "id": "angina-vasospasm-timing",
    "kind": "recall",
    "front": "When does the non-exertional, nitrate-responsive pain of vasospastic angina tend to occur?",
    "back": "At night or early in the morning.",
    "rows": [
     24
    ],
    "story_step": "Why blood supply falls short"
   },
   {
    "id": "angina-silent-ischaemia",
    "kind": "trap",
    "front": "Why might the absence of anginal symptoms fail to indicate a benign prognosis in vasospastic angina?",
    "back": "Many such patients have silent myocardial ischaemia.",
    "rows": [
     25
    ],
    "story_step": "Why blood supply falls short"
   },
   {
    "id": "angina-persistent-pain",
    "kind": "recall",
    "front": "What should someone with diagnosed angina do if chest pain does not stop after a few minutes of rest or angina medicine?",
    "back": "Call 999 immediately.",
    "rows": [
     8
    ],
    "story_step": "When chest symptoms need help"
   },
   {
    "id": "angina-emergency-transport",
    "kind": "trap",
    "front": "What is the advice about driving to A&E when chest pain could be a heart attack and emergency care is needed?",
    "back": "Do not drive yourself to A&E.",
    "rows": [
     8
    ],
    "story_step": "When chest symptoms need help"
   },
   {
    "id": "angina-intermittent-symptoms",
    "kind": "recall",
    "front": "How should someone get help if chest pain or other angina symptoms come and go?",
    "back": "Call NHS 111 or use NHS 111 online.",
    "rows": [
     9
    ],
    "story_step": "When chest symptoms need help"
   },
   {
    "id": "angina-referral",
    "kind": "recall",
    "front": "Which specialist will a GP refer someone to if they think that person may have angina?",
    "back": "A cardiologist.",
    "rows": [
     10
    ],
    "story_step": "How suspected angina is assessed"
   },
   {
    "id": "angina-electrical-activity",
    "kind": "recall",
    "front": "In the assessment of suspected angina, which test checks the heart’s electrical activity?",
    "back": "An ECG.",
    "rows": [
     11
    ],
    "story_step": "How suspected angina is assessed"
   },
   {
    "id": "angina-scans",
    "kind": "recall",
    "front": "Which scans may be used as part of testing for angina?",
    "back": "An angiogram, MRI or CT.",
    "rows": [
     11
    ],
    "story_step": "How suspected angina is assessed"
   },
   {
    "id": "angina-attack-treatment",
    "kind": "recall",
    "front": "Which medicine may be given specifically to treat an angina attack?",
    "back": "Glyceryl trinitrate.",
    "rows": [
     14
    ],
    "story_step": "What treatment aims to do"
   },
   {
    "id": "angina-vascular-risk-medicines",
    "kind": "recall",
    "front": "Which medicines may people with angina receive to reduce the risk of a stroke or heart attack?",
    "back": "Examples are low-dose aspirin and statins.",
    "rows": [
     14
    ],
    "story_step": "What treatment aims to do"
   },
   {
    "id": "angina-revascularisation",
    "kind": "recall",
    "front": "What procedures may sometimes be recommended for angina to increase blood flow to the heart?",
    "back": "Coronary angioplasty or coronary artery bypass.",
    "rows": [
     15
    ],
    "story_step": "What treatment aims to do"
   },
   {
    "id": "angina-why-treat",
    "kind": "why",
    "front": "Why are both treatment and healthy lifestyle changes important for someone who has angina?",
    "back": "Angina means a higher risk of a heart attack or stroke. Both measures can help reduce that risk.",
    "rows": [
     16
    ],
    "story_step": "What treatment aims to do"
   },
   {
    "id": "angina-treated-course",
    "kind": "recall",
    "front": "How should angina symptoms change over time with treatment?",
    "back": "They should improve and may eventually stop.",
    "rows": [
     17
    ],
    "story_step": "What treatment aims to do"
   },
   {
    "id": "angina-continuing-activities",
    "kind": "trap",
    "front": "When can most activities, including exercise and sex, usually continue with angina?",
    "back": "When angina symptoms are well controlled.",
    "rows": [
     18
    ],
    "story_step": "What treatment aims to do"
   }
  ]
 },
 "Anxiety": {
  "order": "students",
  "questions": [
   {
    "id": "gad-sba-first",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Talking therapy first",
    "stem": "A 31-year-old accountant sees her GP. For the past year she has worried most days about her work, her health and her family, and finds the worry hard to control. She sleeps poorly, feels tense and has missed work. The GP diagnoses generalised anxiety disorder. She has had no treatment before.",
    "task": "What is the most appropriate first treatment to offer?",
    "options": [
     {
      "t": "Cognitive behavioural therapy",
      "role": "key",
      "rows": [
       8,
       9
      ]
     },
     {
      "t": "An SSRI antidepressant",
      "role": "elsewhere",
      "rows": [
       8,
       10
      ],
      "why": "An SSRI is the usual medicine for GAD, but a GP will usually advise trying talking therapies before prescribing medicine."
     },
     {
      "t": "A glass of wine to help her relax",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Alcohol should not be used to relieve anxiety, as it contributes to it."
     },
     {
      "t": "Avoiding situations that worry her",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "People with GAD are advised not to avoid situations that make them anxious, but to build up time in them slowly."
     },
     {
      "t": "Community mental health referral",
      "role": "elsewhere",
      "rows": [
       8,
       11
      ],
      "why": "A community mental health team can help plan treatment, but a GP usually advises talking therapies before referring to a specialist."
     }
    ],
    "idea": "For GAD, a GP will usually advise trying talking therapies, usually CBT, before prescribing medicine or referring to a specialist."
   },
   {
    "id": "gad-sba-selfhelp",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Helping yourself",
    "stem": "A 22-year-old student with generalised anxiety disorder is on a waiting list for CBT. He drinks four energy drinks a day to get through lectures, lies awake at night and says his worry feels harder to control than ever.",
    "task": "Which self-help advice is most appropriate for him now?",
    "options": [
     {
      "t": "Use a beer at night to aid sleep",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Alcohol should not be used to relieve anxiety, as it contributes to it."
     },
     {
      "t": "Cut down on caffeine",
      "role": "key",
      "rows": [
       13
      ]
     },
     {
      "t": "Stay away from busy lecture halls",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "He should not avoid situations that make him anxious, but build up time in them slowly to reduce anxiety gradually."
     },
     {
      "t": "Stop CBT plans and start an SSRI",
      "role": "elsewhere",
      "rows": [
       8,
       10
      ],
      "why": "An SSRI is the usual GAD medicine, but talking therapies are usually tried before medicine."
     },
     {
      "t": "Expect his worry to settle in days",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Treatment for GAD can help manage symptoms, but it may take time."
     }
    ],
    "idea": "People with GAD are advised not to use lots of caffeine, which can disrupt sleep and make anxiety harder to control."
   }
  ],
  "cards": [
   {
    "id": "gad-first",
    "kind": "recall",
    "front": "Which talking therapy is usually offered first for generalised anxiety disorder?",
    "back": "Cognitive behavioural therapy (CBT).",
    "rows": [
     8,
     9
    ],
    "story_step": "Talking therapy first"
   },
   {
    "id": "gad-caffeine",
    "kind": "why",
    "front": "Why should people with generalised anxiety disorder avoid lots of caffeine?",
    "back": "Caffeine can disrupt sleep and make anxiety harder to control.",
    "rows": [
     13
    ],
    "story_step": "Helping yourself"
   }
  ]
 },
 "Aortic dissection": {
  "order": "students",
  "questions": [
   {
    "id": "aortic-dissection-01",
    "kind": "why",
    "answer_first": true,
    "story_step": "Where the tear leads",
    "stem": "A patient has an acute aortic dissection with an intimal flap.",
    "task": "Which change produces the flap?",
    "options": [
     {
      "t": "Blood stays within the original aortic lumen",
      "role": "do not",
      "rows": [
       19
      ],
      "why": "The tear allows blood to enter the media."
     },
     {
      "t": "Blood enters the aortic media through a tear",
      "role": "key",
      "rows": [
       19
      ]
     },
     {
      "t": "Blood collects entirely outside the aortic wall",
      "role": "do not",
      "rows": [
       2,
       19
      ],
      "why": "The bleeding described in a dissection is within the wall."
     }
    ],
    "idea": "Blood enters the media through an intimal tear, dividing the vessel into true and false lumens."
   },
   {
    "id": "aortic-dissection-02",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Where the tear leads",
    "stem": "An intimal tear allows blood to enter the media of the aorta.",
    "task": "Which anatomical finding follows?",
    "options": [
     {
      "t": "A flap separates two channels",
      "role": "key",
      "rows": [
       19
      ]
     },
     {
      "t": "The flap unites two channels",
      "role": "do not",
      "rows": [
       19
      ],
      "why": "The flap divides the original vessel."
     },
     {
      "t": "The original channel stays undivided",
      "role": "do not",
      "rows": [
       19
      ],
      "why": "The intimal flap divides the vessel."
     }
    ],
    "idea": "The intimal flap separates true and false lumens."
   },
   {
    "id": "aortic-dissection-03",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How the types differ",
    "stem": "A clinician classifies an aortic dissection as Stanford type A.",
    "task": "Which feature determines the classification?",
    "options": [
     {
      "t": "Involvement of the descending aorta alone",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "The descending distribution is type B."
     },
     {
      "t": "The site where the intimal tear originates",
      "role": "elsewhere",
      "rows": [
       3
      ],
      "why": "Tear origin is the basis of DeBakey classification."
     },
     {
      "t": "Involvement of the ascending aorta",
      "role": "key",
      "rows": [
       3,
       4
      ]
     }
    ],
    "idea": "Ascending aortic involvement defines type A."
   },
   {
    "id": "aortic-dissection-04",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How the types differ",
    "stem": "Imaging shows a dissection of the descending aorta that spares the ascending aorta. The report calls it Stanford type B.",
    "task": "Which DeBakey type corresponds to this classification?",
    "options": [
     {
      "t": "Type II",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "DeBakey type II corresponds to Stanford type A."
     },
     {
      "t": "Type III",
      "role": "key",
      "rows": [
       4
      ]
     },
     {
      "t": "Type I",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "DeBakey type I corresponds to Stanford type A."
     }
    ],
    "idea": "DeBakey type III (IIIa and IIIb) corresponds to Stanford type B."
   },
   {
    "id": "aortic-dissection-06",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it can present",
    "stem": "A patient develops abrupt severe tearing pain in the chest.",
    "task": "Which condition has this classic presentation?",
    "options": [
     {
      "t": "Aortic dissection",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Acute coronary syndrome",
      "role": "elsewhere",
      "rows": [
       17,
       9
      ],
      "why": "The agreed comparison includes acute coronary syndrome as another cause of prominent chest pain. The tearing pattern is described for dissection."
     },
     {
      "t": "Acute pulmonary embolism",
      "role": "elsewhere",
      "rows": [
       17,
       9
      ],
      "why": "The agreed comparison includes pulmonary embolism in the context of D-dimer. The classic tearing pattern is described for dissection."
     }
    ],
    "idea": "Aortic dissection classically presents with acute severe tearing pain in the chest or back."
   }
  ],
  "cards": [
   {
    "id": "aortic-dissection-01",
    "kind": "recall",
    "front": "Which layer tears at the start of aortic dissection?",
    "back": "The intima.",
    "rows": [
     2
    ],
    "story_step": "Where the tear leads"
   },
   {
    "id": "aortic-dissection-02",
    "kind": "recall",
    "front": "Which layer receives blood through the intimal tear in acute aortic dissection?",
    "back": "The media.",
    "rows": [
     19
    ],
    "story_step": "Where the tear leads"
   },
   {
    "id": "aortic-dissection-03",
    "kind": "recall",
    "front": "What divides the original vessel into two lumens in acute aortic dissection?",
    "back": "An intimal flap.",
    "rows": [
     19
    ],
    "story_step": "Where the tear leads"
   },
   {
    "id": "aortic-dissection-04",
    "kind": "recall",
    "front": "What are the two lumens of an acutely dissected aorta called?",
    "back": "The true and false lumens.",
    "rows": [
     19
    ],
    "story_step": "Where the tear leads"
   },
   {
    "id": "aortic-dissection-05",
    "kind": "why",
    "front": "Why does the aortic wall separate after an intimal tear?",
    "back": "Bleeding occurs within the aortic wall.",
    "rows": [
     2
    ],
    "story_step": "Where the tear leads"
   },
   {
    "id": "aortic-dissection-06",
    "kind": "recall",
    "front": "What feature is the basis of the DeBakey classification of aortic dissection?",
    "back": "The site of origin of the intimal tear.",
    "rows": [
     3
    ],
    "story_step": "How the types differ"
   },
   {
    "id": "aortic-dissection-07",
    "kind": "recall",
    "front": "What anatomical feature is the basis of the Stanford classification?",
    "back": "Whether the ascending aorta is involved.",
    "rows": [
     3
    ],
    "story_step": "How the types differ"
   },
   {
    "id": "aortic-dissection-08",
    "kind": "recall",
    "front": "Which DeBakey types correspond to Stanford type A?",
    "back": "Types I and II.",
    "rows": [
     4
    ],
    "story_step": "How the types differ"
   },
   {
    "id": "aortic-dissection-10",
    "kind": "recall",
    "front": "Which region is involved in Stanford type B dissection?",
    "back": "The descending aorta (thoracic and abdominal), not the ascending aorta.",
    "rows": [
     4
    ],
    "story_step": "How the types differ"
   },
   {
    "id": "aortic-dissection-15",
    "kind": "recall",
    "front": "What physiological changes accompany pregnancy, a risk factor for thoracic aortic aneurysms and dissections?",
    "back": "Haemodynamic changes and rapid hormonal alterations.",
    "rows": [
     8
    ],
    "story_step": "Who is at higher risk"
   },
   {
    "id": "aortic-dissection-16",
    "kind": "recall",
    "front": "How does the pain of classic aortic dissection begin?",
    "back": "It has an acute onset.",
    "rows": [
     9
    ],
    "story_step": "How it can present"
   },
   {
    "id": "aortic-dissection-17",
    "kind": "recall",
    "front": "How is the quality of pain classically described in aortic dissection?",
    "back": "Severe and tearing.",
    "rows": [
     9
    ],
    "story_step": "How it can present"
   },
   {
    "id": "aortic-dissection-19",
    "kind": "recall",
    "front": "In type B dissection, where can localised back pain migrate?",
    "back": "To the abdomen.",
    "rows": [
     10
    ],
    "story_step": "How it can present"
   },
   {
    "id": "aortic-dissection-20",
    "kind": "why",
    "front": "What does migration of back pain to the abdomen suggest in type B aortic dissection?",
    "back": "Extension into the distal aorta.",
    "rows": [
     10
    ],
    "story_step": "How it can present"
   },
   {
    "id": "aortic-dissection-24",
    "kind": "recall",
    "front": "Which disease was the exception to the reported higher D-dimer levels in acute dissection than in other prominent causes of chest pain?",
    "back": "Acute pulmonary embolism.",
    "rows": [
     17
    ],
    "story_step": "What tests can miss"
   }
  ]
 },
 "Aortic stenosis": {
  "order": "students",
  "questions": [
   {
    "id": "as-rheumatic-valve",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What narrows the valve",
    "stem": "A woman has aortic stenosis. Calcification along the cusp edges fuses the commissures, leaving a triangular opening in systole.",
    "task": "Which cause does this pattern suggest?",
    "options": [
     {
      "t": "Congenital aortic stenosis",
      "role": "elsewhere",
      "rows": [
       11,
       13
      ],
      "why": "Congenital stenosis is usually discovered at a young age. The combination of cusp-edge calcification, commissural fusion and a triangular systolic opening suggests a rheumatic cause."
     },
     {
      "t": "Rheumatic heart disease",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Dynamic subvalvular obstruction",
      "role": "elsewhere",
      "rows": [
       11,
       50
      ],
      "why": "Dynamic subvalvular obstruction varies through the cardiac cycle and predominates in mid-to-late systole. The finding here is the shape of the fused valve opening."
     }
    ],
    "idea": "Cusp-edge calcification with commissural fusion and a triangular systolic opening suggests a rheumatic cause of aortic stenosis."
   },
   {
    "id": "as-hidden-symptoms",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How it shows",
    "stem": "A patient with severe aortic stenosis reports no symptoms in daily life. She has cut back her activities to avoid breathlessness.",
    "task": "Which test is recommended to uncover symptoms or abnormal blood pressure responses?",
    "options": [
     {
      "t": "Exercise stress echocardiography",
      "role": "key",
      "rows": [
       27,
       45
      ]
     },
     {
      "t": "Computed tomography of the valve",
      "role": "elsewhere",
      "rows": [
       45,
       46
      ],
      "why": "Computed tomography can assess calcification and valve anatomy. Exercise stress echocardiography is recommended when activity restriction may hide symptoms or an abnormal blood pressure response."
     },
     {
      "t": "Cardiac catheterisation to measure pressure",
      "role": "elsewhere",
      "rows": [
       45,
       48
      ],
      "why": "Catheterisation measures pressure directly in rare cases with discordant Doppler echocardiography. The test recommended for apparent absence of symptoms after cutting activity is exercise stress echocardiography."
     }
    ],
    "idea": "People with severe aortic stenosis can seem symptom-free when they limit daily activities. Exercise stress echocardiography is recommended in this situation to expose symptoms or abnormal blood pressure responses."
   },
   {
    "id": "as-diagnostic-test",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What the echo measures",
    "stem": "A woman with a heart murmur is assessed for suspected aortic stenosis.",
    "task": "Which test is most important for assessment?",
    "options": [
     {
      "t": "Heart ultrasound",
      "role": "key",
      "rows": [
       28,
       30
      ]
     },
     {
      "t": "Chest X-ray",
      "role": "elsewhere",
      "rows": [
       28,
       29
      ],
      "why": "A chest X-ray may be part of a heart valve disease assessment. Echocardiography is the most important test for assessing aortic stenosis."
     },
     {
      "t": "Electrocardiogram",
      "role": "elsewhere",
      "rows": [
       28,
       29
      ],
      "why": "An electrocardiogram may be part of a heart valve disease assessment. Echocardiography is the most important test for assessing aortic stenosis."
     }
    ],
    "idea": "Echocardiography is the most important diagnostic tool in the assessment of aortic stenosis."
   },
   {
    "id": "as-first-echo-measurement",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What the echo measures",
    "stem": "A patient with suspected aortic stenosis has an echocardiogram. The operator starts taking measurements after looking at the valve.",
    "task": "Which measurement comes first?",
    "options": [
     {
      "t": "Aortic valve area",
      "role": "elsewhere",
      "rows": [
       32,
       36
      ],
      "why": "Valve area should always be calculated, particularly at very low or very high flow. The first measurement is aortic jet velocity."
     },
     {
      "t": "Mean valve gradient",
      "role": "elsewhere",
      "rows": [
       32,
       35
      ],
      "why": "The mean gradient should always be measured. The first measurement when looking for aortic stenosis is aortic jet velocity."
     },
     {
      "t": "Aortic jet velocity",
      "role": "key",
      "rows": [
       30,
       32
      ]
     }
    ],
    "idea": "The first measurement when looking for aortic stenosis is aortic jet velocity, obtained with continuous-wave Doppler."
   },
   {
    "id": "as-site-of-obstruction",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "When the measurements disagree",
    "stem": "A patient with hypertrophic cardiomyopathy has outflow obstruction that varies through the cardiac cycle. It predominates in mid-to-late systole, with a late velocity peak.",
    "task": "Which pattern does this describe?",
    "options": [
     {
      "t": "Obstruction above the aortic valve",
      "role": "elsewhere",
      "rows": [
       49,
       50
      ],
      "why": "Supravalvular obstruction is another anatomical alternative. Variation through the cardiac cycle with a late peak in this setting points to dynamic subvalvular obstruction."
     },
     {
      "t": "Dynamic subvalvular obstruction",
      "role": "key",
      "rows": [
       49,
       50
      ]
     },
     {
      "t": "Obstruction at the aortic valve",
      "role": "elsewhere",
      "rows": [
       49,
       50
      ],
      "why": "Valvular obstruction is assessed with Doppler and anatomy. The varying, late-peaking pattern in this case is described for dynamic subvalvular obstruction."
     }
    ],
    "idea": "Dynamic subvalvular obstruction is often linked to hypertrophic cardiomyopathy. It varies through the cardiac cycle and prevails in mid-to-late systole, with a late velocity peak."
   },
   {
    "id": "as-mild-follow-up",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When treatment changes",
    "stem": "A patient has mild heart valve disease and reports no symptoms.",
    "task": "What is the usual management approach?",
    "options": [
     {
      "t": "Regular check-ups to look for progression",
      "role": "key",
      "rows": [
       54
      ]
     },
     {
      "t": "Balloon dilation as a bridge to replacement",
      "role": "elsewhere",
      "rows": [
       54,
       66
      ],
      "why": "In adults with aortic stenosis, balloon valvuloplasty is a temporary bridge for high-risk patients needing urgent intervention. Mild valve disease without symptoms usually calls for regular check-ups."
     },
     {
      "t": "Open surgery to replace the affected valve",
      "role": "elsewhere",
      "rows": [
       54,
       55
      ],
      "why": "Surgical aortic valve replacement is the most common treatment for severe calcific aortic stenosis. Mild heart valve disease without symptoms usually calls for regular check-ups."
     }
    ],
    "idea": "People with mild heart valve disease and no symptoms may not need treatment. They usually have regular check-ups to see if the condition worsens."
   },
   {
    "id": "as-replacement-procedure",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How the procedures differ",
    "stem": "A patient with calcific aortic stenosis has a stented valve delivered by catheter and expanded within the native valve.",
    "task": "Which procedure does this describe?",
    "options": [
     {
      "t": "Balloon aortic valvuloplasty",
      "role": "elsewhere",
      "rows": [
       57,
       65
      ],
      "why": "Balloon valvuloplasty inflates a balloon to dilate the native valve opening. The expanded stented valve in this case replaces the native valve."
     },
     {
      "t": "Transcatheter aortic valve replacement",
      "role": "key",
      "rows": [
       57
      ]
     },
     {
      "t": "Surgical aortic valve replacement",
      "role": "elsewhere",
      "rows": [
       55,
       57
      ],
      "why": "Surgical replacement uses open-heart surgery. The calcified leaflets are removed before the valve is replaced."
     }
    ],
    "idea": "Transcatheter aortic valve replacement delivers a stented valve through a catheter and expands it to replace the calcified native valve and its leaflets."
   },
   {
    "id": "as-bleeding-mechanism",
    "kind": "why",
    "answer_first": true,
    "story_step": "Complications and access",
    "stem": "A person with aortic stenosis develops gastrointestinal and skin bleeding.",
    "task": "Which mechanism can contribute to this bleeding pattern?",
    "options": [
     {
      "t": "Tissue damage during valve deployment",
      "role": "elsewhere",
      "rows": [
       71,
       73
      ],
      "why": "Tissue damage during transcatheter valve deployment can cause conduction abnormalities. The bleeding described here can arise partly from acquired von Willebrand syndrome."
     },
     {
      "t": "Chronic left ventricular pressure overload",
      "role": "elsewhere",
      "rows": [
       19,
       73
      ],
      "why": "Untreated left ventricular pressure overload can lead to hypertrophy and long-term overload can eventually lead to heart failure. The bleeding described here can arise partly from acquired von Willebrand syndrome."
     },
     {
      "t": "Acquired von Willebrand syndrome",
      "role": "key",
      "rows": [
       73
      ]
     }
    ],
    "idea": "Aortic stenosis can cause gastrointestinal, skin and mucosal bleeding partly through acquired von Willebrand syndrome, which stems from turbulent flow and is often relieved after valve replacement."
   },
   {
    "id": "as-conduction-mechanism",
    "kind": "why",
    "answer_first": true,
    "story_step": "Complications and access",
    "stem": "A patient develops a conduction abnormality after transcatheter aortic valve replacement for aortic stenosis.",
    "task": "Which mechanism can account for this complication?",
    "options": [
     {
      "t": "Turbulent flow through the narrowed valve",
      "role": "elsewhere",
      "rows": [
       71,
       73
      ],
      "why": "Turbulent flow can lead to acquired von Willebrand syndrome. In this case, the new conduction abnormality follows deployment of a transcatheter valve."
     },
     {
      "t": "Tissue damage during valve deployment",
      "role": "key",
      "rows": [
       71
      ]
     },
     {
      "t": "Thrombosis of a mechanical heart valve",
      "role": "elsewhere",
      "rows": [
       56,
       71
      ],
      "why": "Mechanical valve thrombosis after surgical replacement can cause stroke or heart attack. Tissue damage during transcatheter valve deployment can cause the conduction abnormality described here."
     }
    ],
    "idea": "Tissue damage during deployment can cause a conduction abnormality after transcatheter replacement for aortic stenosis."
   },
   {
    "id": "as-sba-stress-echo",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How it shows",
    "stem": "A 74-year-old man has severe aortic stenosis on echocardiography. He says he has no symptoms. His wife mentions that over the past year he has given up gardening and now rarely walks to the shops.",
    "task": "What is the most appropriate next investigation?",
    "options": [
     {
      "t": "Routine check-ups only",
      "role": "do not",
      "rows": [
       27,
       45
      ],
      "why": "People with severe aortic stenosis often limit activity to avoid symptoms, so they can be wrongly classed as having none."
     },
     {
      "t": "Chest X-ray",
      "role": "elsewhere",
      "rows": [
       29,
       45
      ],
      "why": "A chest X-ray is one test for valve disease, but exercise stress echocardiography is recommended to unmask symptoms."
     },
     {
      "t": "CT of the aortic valve",
      "role": "elsewhere",
      "rows": [
       46
      ],
      "why": "CT assesses calcification and leaflet and annulus anatomy; it does not unmask symptoms."
     },
     {
      "t": "Cardiac catheterisation",
      "role": "elsewhere",
      "rows": [
       48
      ],
      "why": "Catheterisation is used in rare cases where Doppler echocardiography measurements disagree."
     },
     {
      "t": "Exercise stress echocardiography",
      "role": "key",
      "rows": [
       45
      ]
     }
    ],
    "idea": "Severe aortic stenosis can be wrongly classed as asymptomatic when patients limit their activity, so exercise stress echocardiography is recommended to unmask symptoms."
   },
   {
    "id": "as-sba-statin",
    "kind": "why",
    "answer_first": true,
    "story_step": "When treatment changes",
    "stem": "A 68-year-old woman has moderate calcific aortic stenosis and a raised LDL cholesterol. She has read that statins lower cholesterol and asks whether a statin will slow the narrowing of her valve.",
    "task": "What is the most accurate answer?",
    "options": [
     {
      "t": "Yes, they reverse the valve calcification",
      "role": "elsewhere",
      "rows": [
       51
      ],
      "why": "Medicines have not been shown to reverse the calcification process."
     },
     {
      "t": "Yes, if the statin is started early",
      "role": "elsewhere",
      "rows": [
       52
      ],
      "why": "Statins do not slow progression even when given at early stages of calcification."
     },
     {
      "t": "No, statins do not slow its progression",
      "role": "key",
      "rows": [
       52
      ]
     },
     {
      "t": "Only with intensive LDL suppression",
      "role": "elsewhere",
      "rows": [
       52
      ],
      "why": "LDL suppression does not slow the progression of aortic valve calcification."
     },
     {
      "t": "Only if her lipoprotein (a) is high",
      "role": "elsewhere",
      "rows": [
       15,
       51
      ],
      "why": "Lipoprotein (a) is a risk factor, but no medicine has been shown to slow progression."
     }
    ],
    "idea": "In calcific aortic stenosis, statins and LDL lowering do not slow progression, even at early stages; only valve repair or replacement is effective late on."
   },
   {
    "id": "as-sba-bicuspid",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What narrows the valve",
    "stem": "A 44-year-old man has an ejection systolic murmur. Echocardiography shows calcific aortic stenosis with fixed obstruction at the valve. There is no commissural fusion, and the left ventricular outflow tract is normal.",
    "task": "What is the most likely underlying valve anatomy or cause?",
    "options": [
     {
      "t": "Dynamic obstruction from hypertrophic cardiomyopathy",
      "role": "elsewhere",
      "rows": [
       50
      ],
      "why": "Dynamic subvalvular obstruction changes during the cardiac cycle; this obstruction is fixed and at the valve."
     },
     {
      "t": "A bicuspid aortic valve",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Congenital stenosis first found in adulthood",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Congenital aortic stenosis is rarely diagnosed in adults; it is usually found in newborns or young children."
     },
     {
      "t": "Rheumatic heart disease",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Rheumatic aortic stenosis is suggested by commissural fusion with a triangular systolic orifice."
     },
     {
      "t": "A tricuspid valve with age-related calcification",
      "role": "elsewhere",
      "rows": [
       9,
       14
      ],
      "why": "Age-related calcification of a tricuspid valve is typical of older patients; bicuspid valves are much more frequent in younger patients."
     }
    ],
    "idea": "In calcific aortic stenosis, a bicuspid valve is much more frequent in younger patients, and a tricuspid valve in older ones."
   },
   {
    "id": "as-sba-heyde",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Complications and access",
    "stem": "An 81-year-old woman has had three admissions in a year with gastrointestinal bleeding needing transfusion. Upper and lower endoscopy show no ulcer or tumour. She has an ejection systolic murmur, and echocardiography shows severe calcific aortic stenosis. She is otherwise well and keen for treatment.",
    "task": "Which treatment is most likely to stop the bleeding in the long term?",
    "options": [
     {
      "t": "Lifelong oral anticoagulation",
      "role": "do not",
      "rows": [
       63
      ],
      "why": "Anticoagulants increase the risk of bleeding."
     },
     {
      "t": "Aortic valve replacement",
      "role": "key",
      "rows": [
       73,
       55
      ]
     },
     {
      "t": "Native aortic valve repair",
      "role": "elsewhere",
      "rows": [
       68
      ],
      "why": "Valve repair has limited durability, often needs reoperation and has largely fallen out of favour."
     },
     {
      "t": "Balloon aortic valvuloplasty",
      "role": "elsewhere",
      "rows": [
       66
      ],
      "why": "Valvuloplasty gives no long-term improvement because the valve can narrow again; it is a temporary bridge."
     },
     {
      "t": "High-intensity statin therapy",
      "role": "do not",
      "rows": [
       52
      ],
      "why": "Statins do not slow the progression of aortic valve calcification."
     }
    ],
    "idea": "Aortic stenosis can cause gastrointestinal bleeding through acquired von Willebrand syndrome (Heyde's syndrome) from turbulent flow, and this is often relieved once the valve is replaced."
   },
   {
    "id": "as-sba-dynamic",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "When the measurements disagree",
    "stem": "A 34-year-old man has an episode of syncope while playing football. He has a systolic murmur. On echocardiography the aortic cusps are thin and move normally. Continuous-wave Doppler shows an outflow obstruction that varies through the cardiac cycle, with a late peak in the velocity curve in mid-to-late systole.",
    "task": "What is the most likely cause of the obstruction?",
    "options": [
     {
      "t": "Congenital aortic stenosis",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Congenital aortic stenosis is rarely diagnosed in adults and is a valvular obstruction."
     },
     {
      "t": "Bicuspid aortic valve",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "A bicuspid valve is a valvular cause; a late-peaking, changing obstruction points to dynamic subvalvular obstruction."
     },
     {
      "t": "Rheumatic aortic stenosis",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Rheumatic disease causes calcification along cusp edges with commissural fusion and a triangular orifice."
     },
     {
      "t": "Hypertrophic cardiomyopathy",
      "role": "key",
      "rows": [
       50,
       49
      ]
     },
     {
      "t": "Calcific aortic stenosis",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Calcific aortic stenosis thickens and stiffens the cusps; here they are thin and move normally."
     }
    ],
    "idea": "Dynamic subvalvular obstruction, often linked to hypertrophic cardiomyopathy, changes in severity during the cardiac cycle and peaks late in systole; Doppler and outflow-tract anatomy tell valvular from subvalvular obstruction."
   },
   {
    "id": "as-sba-rheumatic",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How the procedures differ",
    "stem": "A 38-year-old woman who grew up in a region where rheumatic fever is common has increasing breathlessness on exertion. Echocardiography shows severe aortic stenosis with commissural fusion and a triangular systolic orifice. She has little valve calcification and no other medical problems.",
    "task": "What is the most appropriate definitive treatment?",
    "options": [
     {
      "t": "Surgical aortic valve replacement",
      "role": "key",
      "rows": [
       78,
       11
      ]
     },
     {
      "t": "Transcatheter aortic valve replacement",
      "role": "elsewhere",
      "rows": [
       78,
       58
      ],
      "why": "In rheumatic aortic valve disease the evidence for TAVR is limited, so SAVR is still the first choice."
     },
     {
      "t": "Native aortic valve repair",
      "role": "elsewhere",
      "rows": [
       68
      ],
      "why": "Valve repair has limited durability and often needs reoperation in the short term."
     },
     {
      "t": "Statin therapy and review",
      "role": "do not",
      "rows": [
       51,
       61
      ],
      "why": "No medicine slows aortic stenosis, and symptomatic severe disease is an indication for valve replacement."
     },
     {
      "t": "Balloon aortic valvuloplasty",
      "role": "elsewhere",
      "rows": [
       66
      ],
      "why": "Valvuloplasty gives no long-term improvement; it is a temporary bridge for high-risk patients."
     }
    ],
    "idea": "In rheumatic aortic valve disease, surgical valve replacement is still the first choice: less calcification, younger patients and limited evidence for TAVR."
   }
  ],
  "cards": [
   {
    "id": "as-stenosis-definition",
    "kind": "recall",
    "front": "What happens to valve opening in heart valve stenosis?",
    "back": "The valve does not open fully.",
    "rows": [
     2
    ],
    "story_step": "What narrows the valve"
   },
   {
    "id": "as-calcification-obstruction",
    "kind": "why",
    "front": "How does valve calcification obstruct flow through the aortic valve?",
    "back": "It restricts leaflet movement and reduces the valve opening area.",
    "rows": [
     17
    ],
    "story_step": "What narrows the valve"
   },
   {
    "id": "as-younger-bicuspid",
    "kind": "recall",
    "front": "Which aortic valve anatomy is much more frequent in younger patients with calcific aortic stenosis?",
    "back": "A bicuspid aortic valve.",
    "rows": [
     9
    ],
    "story_step": "What narrows the valve"
   },
   {
    "id": "as-lv-adaptation",
    "kind": "recall",
    "front": "What structural change can untreated left ventricular pressure overload cause in aortic stenosis?",
    "back": "Left ventricular hypertrophy.",
    "rows": [
     19
    ],
    "story_step": "What pressure overload does"
   },
   {
    "id": "as-hypertrophy-oxygen",
    "kind": "why",
    "front": "What oxygen supply and demand mismatch follows early compensatory hypertrophy in severe aortic stenosis?",
    "back": "Hypertrophy raises the heart muscle's oxygen demand without a matching increase in the coronary capillary network.",
    "rows": [
     20
    ],
    "story_step": "What pressure overload does"
   },
   {
    "id": "as-conservative-velocity-risk",
    "kind": "recall",
    "front": "How does increasing peak velocity relate to the risk of valve-related death or heart failure hospitalisation in conservatively managed severe aortic stenosis?",
    "back": "It was associated with an incrementally higher risk of aortic valve-related death or heart failure hospitalisation.",
    "rows": [
     74
    ],
    "story_step": "What pressure overload does"
   },
   {
    "id": "as-incidental-murmur",
    "kind": "recall",
    "front": "Which finding on listening to the chest can reveal heart valve disease by chance in someone with no symptoms?",
    "back": "A heart murmur.",
    "rows": [
     26
    ],
    "story_step": "How it shows"
   },
   {
    "id": "as-activity-symptom-label",
    "kind": "trap",
    "front": "A person with severe aortic stenosis cuts back on daily activity to avoid breathlessness. What error can that lead to when classifying their symptoms?",
    "back": "They can be mistakenly classed as having no symptoms.",
    "rows": [
     27
    ],
    "story_step": "How it shows"
   },
   {
    "id": "as-exercise-stress-echo",
    "kind": "recall",
    "front": "In severe aortic stenosis, which test is recommended to reveal symptoms or abnormal blood pressure responses in people who seem symptom-free because they limit daily activity?",
    "back": "Exercise stress echocardiography.",
    "rows": [
     45
    ],
    "story_step": "How it shows"
   },
   {
    "id": "as-key-diagnostic-tool",
    "kind": "recall",
    "front": "What is the most important diagnostic tool for assessing aortic stenosis?",
    "back": "Echocardiography.",
    "rows": [
     28
    ],
    "story_step": "What the echo measures"
   },
   {
    "id": "as-first-echo-measurement",
    "kind": "recall",
    "front": "What is the first measurement to make when looking for aortic stenosis with continuous-wave Doppler?",
    "back": "Aortic jet velocity.",
    "rows": [
     32
    ],
    "story_step": "What the echo measures"
   },
   {
    "id": "as-multiple-echo-windows",
    "kind": "why",
    "front": "Why should multiple acoustic windows be used when assessing aortic stenosis severity by echocardiography?",
    "back": "To find the highest velocity.",
    "rows": [
     33
    ],
    "story_step": "What the echo measures"
   },
   {
    "id": "as-calcific-ct",
    "kind": "recall",
    "front": "Which imaging test can show calcification at high resolution and measure leaflet and annulus anatomy in calcific aortic stenosis?",
    "back": "Computed tomography.",
    "rows": [
     46
    ],
    "story_step": "When the measurements disagree"
   },
   {
    "id": "as-catheter-pressure",
    "kind": "recall",
    "front": "In rare cases where Doppler echocardiography measurements disagree in aortic stenosis, what test is used to measure pressure directly?",
    "back": "Cardiac catheterisation.",
    "rows": [
     48
    ],
    "story_step": "When the measurements disagree"
   },
   {
    "id": "as-subvalvular-peak",
    "kind": "recall",
    "front": "When does the Doppler velocity curve peak in dynamic subvalvular obstruction?",
    "back": "Late in systole.",
    "rows": [
     50
    ],
    "story_step": "When the measurements disagree"
   },
   {
    "id": "as-mild-monitoring",
    "kind": "recall",
    "front": "What monitoring do people with mild heart valve disease and no symptoms usually have?",
    "back": "Regular check-ups to see if the condition is getting worse.",
    "rows": [
     54
    ],
    "story_step": "When treatment changes"
   },
   {
    "id": "as-late-effective-treatment",
    "kind": "recall",
    "front": "What is the only effective treatment at late stages of calcific aortic stenosis?",
    "back": "Valve repair or replacement.",
    "rows": [
     53
    ],
    "story_step": "When treatment changes"
   },
   {
    "id": "as-transcatheter-delivery",
    "kind": "recall",
    "front": "How is the replacement valve delivered in transcatheter aortic valve replacement?",
    "back": "A stented valve is delivered through a catheter to the native valve, where it expands.",
    "rows": [
     57
    ],
    "story_step": "How the procedures differ"
   },
   {
    "id": "as-balloon-durability",
    "kind": "trap",
    "front": "Why does balloon aortic valvuloplasty fail to provide long-term improvement in adults with aortic stenosis?",
    "back": "The valve can narrow again.",
    "rows": [
     66
    ],
    "story_step": "How the procedures differ"
   },
   {
    "id": "as-mechanical-anticoagulation",
    "kind": "recall",
    "front": "Which type of replacement heart valve needs lifelong anticoagulants to prevent thrombosis and thromboembolism?",
    "back": "A mechanical heart valve.",
    "rows": [
     63
    ],
    "story_step": "How the procedures differ"
   },
   {
    "id": "as-heyde-mechanism",
    "kind": "why",
    "front": "What feature of blood flow in aortic stenosis gives rise to acquired von Willebrand syndrome in Heyde's syndrome?",
    "back": "Turbulent flow.",
    "rows": [
     73
    ],
    "story_step": "Complications and access"
   },
   {
    "id": "as-dental-endocarditis",
    "kind": "recall",
    "front": "Which dental care measures are likely to help prevent infective endocarditis?",
    "back": "Good dental hygiene and regular dental cleaning.",
    "rows": [
     77
    ],
    "story_step": "Complications and access"
   }
  ]
 },
 "Asthma": {
  "order": "students",
  "questions": [
   {
    "id": "asthma-variable-flow",
    "kind": "why",
    "answer_first": true,
    "story_step": "Why the airways narrow",
    "stem": "A patient with asthma has variable airflow limitation.",
    "task": "Which mechanism explains this variation?",
    "options": [
     {
      "t": "Bronchoconstriction with swelling, mucus and other airway changes",
      "role": "key",
      "rows": [
       3,
       4
      ]
     },
     {
      "t": "Fixed obstruction as the usual starting point for asthma",
      "role": "do not",
      "rows": [
       3,
       4
      ],
      "why": "Airflow limitation in asthma is variable. It can progress to persistent limitation or fixed obstruction in a subset of patients."
     },
     {
      "t": "Bronchoconstriction in isolation from other airway changes",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Bronchoconstriction acts alongside airway oedema, mucus secretion, hyper-responsiveness and remodelling."
     }
    ],
    "idea": "Bronchoconstriction, airway oedema, mucus secretion, airway hyper-responsiveness and airway remodelling combine to produce variable airflow limitation."
   },
   {
    "id": "asthma-night-symptoms",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How symptoms vary",
    "stem": "A child has episodes of wheezing and chest tightness. The clinician considers asthma.",
    "task": "Which timing pattern would fit asthma?",
    "options": [
     {
      "t": "Symptoms come and go and can be worse at night",
      "role": "key",
      "rows": [
       7,
       8
      ]
     },
     {
      "t": "Symptoms reliably improve at night and in the early morning",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "Asthma symptoms may be worse at night and in the early morning."
     },
     {
      "t": "Symptoms remain steady at the same intensity every day",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "Asthma symptoms usually come and go, and their severity can vary."
     }
    ],
    "idea": "Wheezing and chest tightness can occur in asthma. Symptoms usually come and go and may worsen at night or in the early morning."
   },
   {
    "id": "asthma-cold-trigger",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How symptoms vary",
    "stem": "A man with asthma and eczema starts wheezing outside on a cold day. He has relatives with hay fever.",
    "task": "Which detail could trigger this episode?",
    "options": [
     {
      "t": "His history of eczema",
      "role": "elsewhere",
      "rows": [
       9,
       10
      ],
      "why": "A history of eczema can make asthma more likely. Cold air is a possible immediate trigger for symptoms."
     },
     {
      "t": "Exposure to cold air",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Hay fever in relatives",
      "role": "elsewhere",
      "rows": [
       9,
       10
      ],
      "why": "A family history of hay fever can make asthma more likely. Cold air is a possible immediate trigger for symptoms."
     }
    ],
    "idea": "Cold air can trigger asthma symptoms. Allergy in the person or their relatives may make asthma more likely."
   },
   {
    "id": "asthma-home-monitor",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How asthma is assessed",
    "stem": "A GP investigates suspected asthma in a woman. They want her to measure how well her lungs work at home for a few weeks.",
    "task": "Which equipment might she be given for this purpose?",
    "options": [
     {
      "t": "A handheld peak flow meter",
      "role": "key",
      "rows": [
       13
      ]
     },
     {
      "t": "A nebuliser for inhaled treatment",
      "role": "elsewhere",
      "rows": [
       13,
       22
      ],
      "why": "A nebuliser can deliver medicine during hospital treatment for a severe attack. A handheld peak flow meter can be used to measure lung function at home."
     },
     {
      "t": "A kit for a blood test",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "A blood test is sometimes used to check for signs of asthma. The handheld peak flow meter is what can be given to use at home for a few weeks."
     }
    ],
    "idea": "To look for signs of asthma, a person may be given a handheld peak flow meter to use at home for a few weeks to check how well their lungs work."
   },
   {
    "id": "asthma-diagnosis-takes-time",
    "kind": "why",
    "answer_first": true,
    "story_step": "How asthma is assessed",
    "stem": "A patient with breathing problems asks why the diagnosis of suspected asthma can take time.",
    "task": "Which explanation should the clinician give?",
    "options": [
     {
      "t": "Breathing problems have only one cause when asthma is suspected",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "Breathing problems can have different causes, which can add to the time needed to diagnose asthma."
     },
     {
      "t": "Asthma symptoms are constant from one consultation to the next",
      "role": "do not",
      "rows": [
       8,
       14
      ],
      "why": "Asthma symptoms usually come and go. Variation over time is one reason diagnosis can take time."
     },
     {
      "t": "Symptoms can vary over time and have more than one possible cause",
      "role": "key",
      "rows": [
       8,
       14
      ]
     }
    ],
    "idea": "Diagnosis can take time because asthma symptoms often vary and breathing problems can have different causes."
   },
   {
    "id": "asthma-annual-review",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How daily care is planned",
    "stem": "A patient with asthma attends a routine review.",
    "task": "What should regular asthma check-ups include?",
    "options": [
     {
      "t": "Review of home peak flow readings as the sole check",
      "role": "elsewhere",
      "rows": [
       13,
       15
      ],
      "why": "Home peak flow readings can help check for signs of asthma. Regular reviews also check how well treatment works, inhaler use and the action plan."
     },
     {
      "t": "Inhaler use and whether the action plan is current",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "Review of a blood test as the sole check",
      "role": "elsewhere",
      "rows": [
       13,
       15
      ],
      "why": "Blood tests may sometimes be used to check for signs of asthma. Regular reviews check treatment response, inhaler use and the action plan."
     }
    ],
    "idea": "Asthma should be reviewed at least yearly to check how well treatment is working, including inhaler use and whether the asthma action plan is up to date."
   },
   {
    "id": "asthma-mart-purpose",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How daily care is planned",
    "stem": "A patient with asthma discusses an inhaler to use every day for prevention and again when symptoms occur.",
    "task": "Which option uses the same inhaler for both purposes?",
    "options": [
     {
      "t": "An anti-inflammatory reliever for symptoms only",
      "role": "elsewhere",
      "rows": [
       17
      ],
      "why": "An anti-inflammatory reliever can be offered for use when symptoms occur. The inhaler used for both daily prevention and symptom relief is MART."
     },
     {
      "t": "A daily preventer with a separate blue reliever",
      "role": "elsewhere",
      "rows": [
       17
      ],
      "why": "A separate daily preventer and blue reliever may be offered. They are two inhalers with distinct roles."
     },
     {
      "t": "Maintenance and reliever therapy (MART)",
      "role": "key",
      "rows": [
       17
      ]
     }
    ],
    "idea": "A MART inhaler can provide daily prevention and symptom relief. Which regimen is offered depends on symptom severity."
   },
   {
    "id": "asthma-pregnancy-contact",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How daily care is planned",
    "stem": "A woman with asthma finds out she is pregnant and asks about her care.",
    "task": "What should she do about her asthma at this point?",
    "options": [
     {
      "t": "Wait to mention it at her next yearly asthma review",
      "role": "elsewhere",
      "rows": [
       15,
       24
      ],
      "why": "People with asthma should have check-ups at least yearly. Pregnancy is a reason to tell the doctor or midwife that she has asthma."
     },
     {
      "t": "Tell her doctor or midwife that she has asthma",
      "role": "key",
      "rows": [
       24
      ]
     },
     {
      "t": "Wait until she has difficulty breathing before telling her maternity team",
      "role": "do not",
      "rows": [
       24
      ],
      "why": "Someone with asthma should tell a doctor or midwife about it during pregnancy. The advice does not depend on waiting for symptoms."
     }
    ],
    "idea": "Managing asthma during pregnancy helps keep the pregnant person and baby well. Tell the doctor or midwife that the person has asthma."
   },
   {
    "id": "asthma-attack-no-reliever",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When an attack needs emergency help",
    "stem": "A man is having an asthma attack away from home. He has no inhaler with him.",
    "task": "What should happen now?",
    "options": [
     {
      "t": "Wait until his inhaler can be brought to him",
      "role": "do not",
      "rows": [
       21
      ],
      "why": "Having an asthma attack with no inhaler is a reason to call 999."
     },
     {
      "t": "Arrange a routine asthma review",
      "role": "elsewhere",
      "rows": [
       15,
       19,
       21
      ],
      "why": "At-least-yearly review is part of regular asthma care. An asthma attack without an inhaler needs emergency help."
     },
     {
      "t": "Call 999 for emergency help",
      "role": "key",
      "rows": [
       19,
       21
      ]
     }
    ],
    "idea": "Call 999 during an asthma attack if the person has no inhaler, gets worse at any time, or does not improve after the maximum reliever dose."
   },
   {
    "id": "asthma-hospital-treatment",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When an attack needs emergency help",
    "stem": "A patient has a severe asthma attack that does not get better. The hospital team starts treatment.",
    "task": "Which intervention may be part of treatment in hospital?",
    "options": [
     {
      "t": "Oxygen delivered through a mask",
      "role": "key",
      "rows": [
       22
      ]
     },
     {
      "t": "Home peak flow monitoring for a few weeks",
      "role": "elsewhere",
      "rows": [
       13,
       22
      ],
      "why": "Home peak flow monitoring can check for signs of asthma. Oxygen through a mask may be used to treat a severe attack that does not improve."
     },
     {
      "t": "A scheduled check of usual inhaler technique",
      "role": "elsewhere",
      "rows": [
       15,
       22
      ],
      "why": "Checking inhaler use is part of regular asthma follow-up. Hospital treatment of a severe, non-improving attack may include oxygen through a mask."
     }
    ],
    "idea": "Severe attacks that do not improve may need hospital treatment, which may include oxygen through a mask, high-dose medicines through a nebuliser, or steroids as tablets or injections."
   }
  ],
  "cards": [
   {
    "id": "asthma-exposure",
    "kind": "recall",
    "front": "What kind of exposure may contribute to developing inflammatory disease of the airways in asthma?",
    "back": "Exposure to allergens or other environmental irritants.",
    "rows": [
     2
    ],
    "story_step": "Why the airways narrow"
   },
   {
    "id": "asthma-swelling",
    "kind": "why",
    "front": "Why can airway swelling in asthma cause breathing problems?",
    "back": "The swelling narrows the airways.",
    "rows": [
     5
    ],
    "story_step": "Why the airways narrow"
   },
   {
    "id": "asthma-fixed-obstruction",
    "kind": "trap",
    "front": "How can variable airflow limitation change in a subset of people with asthma?",
    "back": "It can progress to persistent airflow limitation or fixed airway obstruction.",
    "rows": [
     4
    ],
    "story_step": "Why the airways narrow"
   },
   {
    "id": "asthma-mixed-sputum",
    "kind": "recall",
    "front": "Which inflammatory cells are found together in sputum in mixed granulocytic asthma in adults?",
    "back": "Eosinophils and neutrophils.",
    "rows": [
     6
    ],
    "story_step": "Why the airways narrow"
   },
   {
    "id": "asthma-time-of-day",
    "kind": "recall",
    "front": "At which times of day may asthma symptoms be worse?",
    "back": "At night and early in the morning.",
    "rows": [
     8
    ],
    "story_step": "How symptoms vary"
   },
   {
    "id": "asthma-childhood-course",
    "kind": "trap",
    "front": "How can asthma change by adolescence or adulthood in someone who had it as a young child?",
    "back": "Asthma is often lifelong, but it sometimes goes away by the teenage years or adulthood.",
    "rows": [
     23
    ],
    "story_step": "How symptoms vary"
   },
   {
    "id": "asthma-first-assessment",
    "kind": "recall",
    "front": "What will a GP or nurse do when first assessing an adult or child with asthma symptoms?",
    "back": "They will ask questions and listen to the chest.",
    "rows": [
     12
    ],
    "story_step": "How asthma is assessed"
   },
   {
    "id": "asthma-peak-flow",
    "kind": "recall",
    "front": "What device may someone use at home for a few weeks to check how well their lungs work when asthma is suspected?",
    "back": "A handheld peak flow meter.",
    "rows": [
     13
    ],
    "story_step": "How asthma is assessed"
   },
   {
    "id": "asthma-review-frequency",
    "kind": "recall",
    "front": "How often should people with asthma have a check-up to see how well treatment is working?",
    "back": "At least yearly.",
    "rows": [
     15
    ],
    "story_step": "How daily care is planned"
   },
   {
    "id": "asthma-action-plan",
    "kind": "recall",
    "front": "When should people with asthma take their written or digital action plan to an appointment?",
    "back": "To every asthma appointment.",
    "rows": [
     16
    ],
    "story_step": "How daily care is planned"
   },
   {
    "id": "asthma-air-use",
    "kind": "recall",
    "front": "How is an anti-inflammatory reliever (AIR) inhaler used when offered for asthma?",
    "back": "It is used for symptoms only.",
    "rows": [
     17
    ],
    "story_step": "How daily care is planned"
   },
   {
    "id": "asthma-mart-use",
    "kind": "recall",
    "front": "How is a maintenance and reliever therapy (MART) inhaler used when offered for asthma?",
    "back": "For daily prevention and symptom relief.",
    "rows": [
     17
    ],
    "story_step": "How daily care is planned"
   },
   {
    "id": "asthma-blue-alone",
    "kind": "trap",
    "front": "What should accompany a blue reliever inhaler when treating asthma with separate inhalers?",
    "back": "A daily preventer. The blue reliever should not be given on its own.",
    "rows": [
     17
    ],
    "story_step": "How daily care is planned"
   },
   {
    "id": "asthma-montelukast",
    "kind": "recall",
    "front": "If inhalers fail to stop asthma symptoms, which tablet that makes breathing easier may be recommended?",
    "back": "Montelukast.",
    "rows": [
     18
    ],
    "story_step": "How daily care is planned"
   },
   {
    "id": "asthma-pregnancy",
    "kind": "recall",
    "front": "Who should a person with asthma tell if they are pregnant?",
    "back": "Their doctor or midwife.",
    "rows": [
     24
    ],
    "story_step": "How daily care is planned"
   },
   {
    "id": "asthma-hospital",
    "kind": "recall",
    "front": "When may someone with a severe asthma attack need hospital treatment?",
    "back": "When the attack does not get better.",
    "rows": [
     22
    ],
    "story_step": "When an attack needs emergency help"
   },
   {
    "id": "asthma-nebuliser",
    "kind": "recall",
    "front": "What device may deliver high doses of medicine in hospital after a severe asthma attack that does not get better?",
    "back": "A nebuliser.",
    "rows": [
     22
    ],
    "story_step": "When an attack needs emergency help"
   }
  ]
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
    "id": "af-sba-thyroid",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Why it happens",
    "stem": "A 36-year-old woman has 3 weeks of palpitations. She has lost weight despite a good appetite, feels hot and sweaty, and has a fine tremor. An ECG shows atrial fibrillation. She is haemodynamically stable with no chest pain or breathlessness.",
    "task": "What is the most appropriate next step?",
    "options": [
     {
      "t": "Blood tests to look for an overactive thyroid",
      "role": "key",
      "rows": [
       13,
       10,
       7
      ]
     },
     {
      "t": "Fitting a pacemaker",
      "role": "elsewhere",
      "rows": [
       9,
       10
      ],
      "why": "A pacemaker is one AF treatment, but a likely underlying cause should be found and treated first."
     },
     {
      "t": "Calling 999 for emergency care",
      "role": "elsewhere",
      "rows": [
       15
      ],
      "why": "999 is for a fast or irregular heartbeat with chest pain, breathlessness, fainting or similar; she is stable."
     },
     {
      "t": "Catheter ablation of the atria",
      "role": "elsewhere",
      "rows": [
       9,
       10
      ],
      "why": "Ablation is one AF treatment, but when AF is caused by another condition, treating that condition can improve symptoms."
     },
     {
      "t": "Reassurance, as AF needs no treatment",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "AF has no cure, but treatment should help manage symptoms and lower the risk of stroke and heart failure."
     }
    ],
    "idea": "AF can be caused by another condition such as an overactive thyroid, and treating that condition can improve symptoms."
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
 "Atrial flutter": {
  "order": "students",
  "questions": [
   {
    "id": "flutter-isthmus-circuit",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How the circuits differ",
    "stem": "A patient has atrial flutter. Electrophysiology mapping shows that the circuit depends on conduction through the cavotricuspid isthmus.",
    "task": "Which diagnosis fits the circuit?",
    "options": [
     {
      "t": "Atypical right atrial flutter",
      "role": "elsewhere",
      "rows": [
       6,
       8
      ],
      "why": "An atypical circuit can be in the right atrium. It does not depend on the cavotricuspid isthmus."
     },
     {
      "t": "Atypical left atrial flutter",
      "role": "elsewhere",
      "rows": [
       6,
       8
      ],
      "why": "An atypical circuit can be in the left atrium. Dependence on the cavotricuspid isthmus characterises typical flutter."
     },
     {
      "t": "Typical atrial flutter",
      "role": "key",
      "rows": [
       6,
       8
      ]
     }
    ],
    "idea": "Typical flutter depends on the cavotricuspid isthmus. Atypical flutter is independent of that structure and can occur in either atrium."
   },
   {
    "id": "flutter-reverse-direction",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How the circuits differ",
    "stem": "Mapping shows clockwise typical atrial flutter in a patient.",
    "task": "How does the wavefront move along the right atrial walls?",
    "options": [
     {
      "t": "It ascends the septal wall and descends the anterolateral wall",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "Ascent along the septal wall and descent along the anterolateral wall describe counterclockwise typical flutter."
     },
     {
      "t": "It descends the septal wall and ascends the anterolateral wall",
      "role": "key",
      "rows": [
       7
      ]
     },
     {
      "t": "It ascends both the septal and the anterolateral walls",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "The wavefront travels in opposite directions on these two walls. Clockwise flutter reverses the counterclockwise pattern."
     }
    ],
    "idea": "Clockwise typical flutter is the less common direction. Its wavefront travels in the reverse direction to counterclockwise flutter."
   },
   {
    "id": "flutter-slow-conduction",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What keeps the rhythm going",
    "stem": "Mapping during typical atrial flutter identifies a slow-conduction zone that is particularly vulnerable to interval-dependent block.",
    "task": "Which structure has this role?",
    "options": [
     {
      "t": "The tricuspid annulus",
      "role": "elsewhere",
      "rows": [
       12,
       13
      ],
      "why": "The tricuspid annulus forms an anterior barrier. The cavotricuspid isthmus is the slow-conduction zone."
     },
     {
      "t": "The crista terminalis",
      "role": "elsewhere",
      "rows": [
       12,
       13
      ],
      "why": "The crista terminalis and its continuation with the Eustachian valve form a posterior barrier. The cavotricuspid isthmus is the slow-conduction zone."
     },
     {
      "t": "The cavotricuspid isthmus",
      "role": "key",
      "rows": [
       13
      ]
     }
    ],
    "idea": "The cavotricuspid isthmus is the slow-conduction zone in the typical atrial flutter circuit, making it vulnerable to interval-dependent conduction block."
   },
   {
    "id": "flutter-excitable-gap",
    "kind": "why",
    "answer_first": true,
    "story_step": "What keeps the rhythm going",
    "stem": "In a reentrant flutter circuit, a wavefront travels through slow-conducting tissue. The atrial tissue it first activates regains excitability.",
    "task": "What is the part that can be depolarised again called?",
    "options": [
     {
      "t": "The excitable gap",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "The slow-conduction zone",
      "role": "elsewhere",
      "rows": [
       13,
       14
      ],
      "why": "Slow conduction gives the first-activated atrial tissue time to recover. The recovered tissue is the excitable gap."
     },
     {
      "t": "The posterior barrier",
      "role": "elsewhere",
      "rows": [
       12,
       14
      ],
      "why": "The crista terminalis and its continuation with the Eustachian valve make up the posterior barrier. The excitable gap is tissue that has recovered."
     }
    ],
    "idea": "Slow conduction gives the initially activated tissue time to regain excitability. Its reactivation allows the impulse to keep propagating."
   },
   {
    "id": "flutter-after-surgery",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Who develops atrial flutter",
    "stem": "A patient is preparing for cardiac surgery and asks about the possibility of atrial flutter.",
    "task": "What should the clinician say about when it can appear?",
    "options": [
     {
      "t": "Around the time of surgery or as a late complication",
      "role": "key",
      "rows": [
       24
      ]
     },
     {
      "t": "Around the time of surgery, with the risk confined to that period",
      "role": "do not",
      "rows": [
       24
      ],
      "why": "Atrial flutter can also appear as a late complication."
     },
     {
      "t": "As a late complication, with the risk confined to that period",
      "role": "do not",
      "rows": [
       24
      ],
      "why": "Atrial flutter can also appear during the perioperative period."
     }
    ],
    "idea": "Atrial flutter can appear during the perioperative period of cardiac surgery or as a late complication."
   },
   {
    "id": "flutter-symptom-mechanism",
    "kind": "why",
    "answer_first": true,
    "story_step": "How it shows and how the ECG helps",
    "stem": "A person with atrial flutter reports palpitations, breathlessness and weakness.",
    "task": "What typically accounts for these symptoms?",
    "options": [
     {
      "t": "An increased ventricular response",
      "role": "key",
      "rows": [
       19
      ]
     },
     {
      "t": "Formation of a surgical scar",
      "role": "elsewhere",
      "rows": [
       9,
       19
      ],
      "why": "An atypical circuit can activate around a surgical scar. The increased ventricular response typically explains the symptoms."
     },
     {
      "t": "Prolongation of the ECG P wave",
      "role": "elsewhere",
      "rows": [
       16,
       19
      ],
      "why": "A long P wave is among the findings thought to reflect atrial remodelling. These symptoms typically result from the increased ventricular response."
     }
    ],
    "idea": "Palpitations, breathlessness and weakness are the main symptoms associated with atrial flutter and typically result from an increased ventricular response."
   },
   {
    "id": "flutter-atrial-ecg-activity",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it shows and how the ECG helps",
    "stem": "An ECG shows an irregular ventricular response in a patient. The team suspects flutter.",
    "task": "Which feature should be used to identify the rhythm?",
    "options": [
     {
      "t": "The regularity of the ventricular rhythm",
      "role": "do not",
      "rows": [
       22
      ],
      "why": "Different degrees of atrioventricular block can give an irregular ventricular rate. Diagnosis should be based on atrial activity."
     },
     {
      "t": "The average ventricular rate",
      "role": "do not",
      "rows": [
       22
      ],
      "why": "Different degrees of atrioventricular block can affect the ventricular rate. Diagnosis should be based on atrial activity."
     },
     {
      "t": "The pattern of atrial activity",
      "role": "key",
      "rows": [
       22
      ]
     }
    ],
    "idea": "Use atrial ECG activity to identify atrial flutter. Different degrees of atrioventricular block can make the ventricular rate irregular."
   },
   {
    "id": "flutter-atypical-delay",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it shows and how the ECG helps",
    "stem": "An ECG is reviewed in a patient with atypical atrial flutter and significantly delayed conduction.",
    "task": "Which pattern of atrial activity may occur with this delay?",
    "options": [
     {
      "t": "Uniform flutter waves preceded by normal P waves",
      "role": "do not",
      "rows": [
       21
      ],
      "why": "The ECG in atypical atrial flutter has uniform flutter waves and absent P waves."
     },
     {
      "t": "Uniform flutter waves with an isoelectric line",
      "role": "key",
      "rows": [
       21
      ]
     },
     {
      "t": "Normal P waves without any flutter waves",
      "role": "do not",
      "rows": [
       21
      ],
      "why": "Atypical atrial flutter shows flutter waves and absent P waves. An isoelectric line may appear if conduction is significantly delayed."
     }
    ],
    "idea": "An isoelectric line can appear in atypical atrial flutter if conduction is significantly delayed. Flutter waves are uniform and P waves are absent."
   },
   {
    "id": "flutter-adverse-event-rate",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What can follow atrial flutter",
    "stem": "A person with atrial flutter asks how adverse-event rates in studies compare with atrial fibrillation and with healthy people without an arrhythmia.",
    "task": "What did previous studies find?",
    "options": [
     {
      "t": "Lower rates than in both atrial fibrillation and healthy people",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Reported rates were lower than with atrial fibrillation but higher than in healthy people without a cardiac arrhythmia."
     },
     {
      "t": "Lower rates than in atrial fibrillation but higher than in healthy people",
      "role": "key",
      "rows": [
       5
      ]
     },
     {
      "t": "Higher rates than in both atrial fibrillation and healthy people",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Reported rates were higher than in healthy people without a cardiac arrhythmia but lower than with atrial fibrillation."
     }
    ],
    "idea": "In previous studies, adverse-event rates in atrial flutter were lower than in atrial fibrillation but higher than in healthy people without cardiac arrhythmias."
   }
  ],
  "cards": [
   {
    "id": "atrial-flutter-anterior-barrier",
    "kind": "recall",
    "front": "What structure forms the anterior barrier of the typical atrial flutter circuit?",
    "back": "The tricuspid annulus.",
    "rows": [
     12
    ],
    "story_step": "What keeps the rhythm going"
   },
   {
    "id": "atrial-flutter-posterior-barrier",
    "kind": "recall",
    "front": "What forms the posterior barrier of the typical atrial flutter circuit?",
    "back": "The crista terminalis and its continuation with the Eustachian valve.",
    "rows": [
     12
    ],
    "story_step": "What keeps the rhythm going"
   },
   {
    "id": "atrial-flutter-excitable-gap",
    "kind": "why",
    "front": "How does passage through slow-conducting tissue let an atrial flutter wavefront reactivate the initial atrial tissue?",
    "back": "The initial atrial tissue has time to regain excitability before the wavefront gets back to it.",
    "rows": [
     14
    ],
    "story_step": "What keeps the rhythm going"
   },
   {
    "id": "atrial-flutter-type-classification",
    "kind": "recall",
    "front": "Which two features are used to classify atrial flutter as typical or atypical?",
    "back": "The ECG characteristics and the circuit sustaining the arrhythmia.",
    "rows": [
     2
    ],
    "story_step": "How the circuits differ"
   },
   {
    "id": "atrial-flutter-typical-isthmus",
    "kind": "recall",
    "front": "Which isthmus does the reentrant circuit originate from in typical atrial flutter?",
    "back": "The cavotricuspid isthmus.",
    "rows": [
     6
    ],
    "story_step": "How the circuits differ"
   },
   {
    "id": "atrial-flutter-atypical-location",
    "kind": "trap",
    "front": "Where can the circuit be in atrial flutter that does not depend on the cavotricuspid isthmus?",
    "back": "In either the right or the left atrium.",
    "rows": [
     8
    ],
    "story_step": "How the circuits differ"
   },
   {
    "id": "atrial-flutter-counterclockwise-septum",
    "kind": "recall",
    "front": "In typical counterclockwise atrial flutter, in which direction does the wavefront travel along the septal wall?",
    "back": "It ascends the septal wall.",
    "rows": [
     7
    ],
    "story_step": "How the circuits differ"
   },
   {
    "id": "atrial-flutter-surgical-timing",
    "kind": "trap",
    "front": "When can atrial flutter occur in relation to cardiac surgery?",
    "back": "During the perioperative period or as a late complication.",
    "rows": [
     24
    ],
    "story_step": "Who develops atrial flutter"
   },
   {
    "id": "atrial-flutter-sports-risk",
    "kind": "recall",
    "front": "What kind of sports participation is a known risk factor for atrial flutter?",
    "back": "Participation in high-intensity sports.",
    "rows": [
     17
    ],
    "story_step": "Who develops atrial flutter"
   },
   {
    "id": "atrial-flutter-main-symptoms",
    "kind": "recall",
    "front": "What are the main symptoms associated with atrial flutter?",
    "back": "Palpitations, dyspnoea and asthenia.",
    "rows": [
     19
    ],
    "story_step": "How it shows and how the ECG helps"
   },
   {
    "id": "atrial-flutter-symptom-response",
    "kind": "why",
    "front": "What usually causes the symptoms associated with atrial flutter?",
    "back": "An increased ventricular response.",
    "rows": [
     19
    ],
    "story_step": "How it shows and how the ECG helps"
   },
   {
    "id": "atrial-flutter-ecg-activity",
    "kind": "trap",
    "front": "Which electrical activity should the ECG diagnosis of atrial flutter be based on?",
    "back": "Atrial activity.",
    "rows": [
     22
    ],
    "story_step": "How it shows and how the ECG helps"
   },
   {
    "id": "atrial-flutter-ventricular-irregularity",
    "kind": "why",
    "front": "Why can the ventricular rate be irregular in atrial flutter?",
    "back": "Different degrees of atrioventricular block can produce irregular ventricular rates.",
    "rows": [
     22
    ],
    "story_step": "How it shows and how the ECG helps"
   },
   {
    "id": "atrial-flutter-atypical-isoelectric",
    "kind": "trap",
    "front": "Under what conduction condition may an isoelectric line appear on the ECG in atypical atrial flutter?",
    "back": "When conduction is significantly delayed.",
    "rows": [
     21
    ],
    "story_step": "How it shows and how the ECG helps"
   },
   {
    "id": "atrial-flutter-ecg-mimic",
    "kind": "trap",
    "front": "Which atrial location can some flutter circuits have despite mimicking the ECG morphology of typical flutter?",
    "back": "The left atrium.",
    "rows": [
     10
    ],
    "story_step": "How it shows and how the ECG helps"
   },
   {
    "id": "atrial-flutter-cardiomyopathy",
    "kind": "recall",
    "front": "Which cardiomyopathy, caused by a fast heart rate, can develop as a complication of atrial flutter?",
    "back": "Tachycardia-induced cardiomyopathy.",
    "rows": [
     23
    ],
    "story_step": "What can follow atrial flutter"
   },
   {
    "id": "atrial-flutter-adverse-events",
    "kind": "recall",
    "front": "In previous studies, how do adverse-event rates in atrial flutter compare with rates in atrial fibrillation?",
    "back": "Previous studies found lower adverse-event rates in atrial flutter than in atrial fibrillation.",
    "rows": [
     5
    ],
    "story_step": "What can follow atrial flutter"
   },
   {
    "id": "atrial-flutter-coexistence",
    "kind": "why",
    "front": "Why is the epidemiology of atrial flutter uncertain?",
    "back": "Atrial flutter and atrial fibrillation can coexist.",
    "rows": [
     3
    ],
    "story_step": "What can follow atrial flutter"
   }
  ]
 },
 "Benign prostatic hyperplasia": {
  "order": "students",
  "questions": [
   {
    "id": "bph-sba-first-med",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Treatment steps up",
    "stem": "A 68-year-old man has a weak, stop-start urine stream and strains to start, and these symptoms have slowly worsened over two years. Lifestyle changes have not helped. Tests show an enlarged prostate with no other cause. He can empty his bladder and wants treatment to help him pee.",
    "task": "What is the most appropriate treatment?",
    "options": [
     {
      "t": "Tamsulosin",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Finasteride",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Finasteride helps stop the prostate growing in those at high risk of their condition getting worse; tamsulosin helps a person pee."
     },
     {
      "t": "A urinary catheter",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "A catheter is used if the bladder cannot be emptied."
     },
     {
      "t": "Oxybutynin",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Oxybutynin is for needing to pee more often or urgently, not a weak flow."
     },
     {
      "t": "TURP",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "TURP is used when medicines have not helped or symptoms are severe."
     }
    ],
    "idea": "Medicines that help a person pee, such as tamsulosin, are used for moderate or severe symptoms of an enlarged prostate."
   },
   {
    "id": "bph-sba-red-flag",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Get it checked",
    "stem": "A 72-year-old man with known prostate enlargement and a weak stream calls because since this morning he has not been able to pass urine at all.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Try lifestyle changes first",
      "role": "elsewhere",
      "rows": [
       6,
       10
      ],
      "why": "Lifestyle changes are for symptoms that cause few problems; not passing urine at all needs urgent help."
     },
     {
      "t": "A routine GP review next month",
      "role": "do not",
      "rows": [
       6
      ],
      "why": "Being unable to pass urine at all needs an urgent GP appointment or NHS 111."
     },
     {
      "t": "Begin bladder training",
      "role": "elsewhere",
      "rows": [
       6,
       13
      ],
      "why": "Bladder training is support for living with an enlarged prostate; not passing urine at all needs urgent help."
     },
     {
      "t": "Start finasteride tablets",
      "role": "elsewhere",
      "rows": [
       6,
       11
      ],
      "why": "Finasteride helps stop the prostate growing; not passing urine at all needs urgent help."
     },
     {
      "t": "Urgent GP or NHS 111 help now",
      "role": "key",
      "rows": [
       6
      ]
     }
    ],
    "idea": "A person with symptoms of an enlarged prostate who cannot pass urine at all should ask for an urgent GP appointment or get help from NHS 111."
   }
  ],
  "cards": [
   {
    "id": "bph-urethra",
    "kind": "why",
    "front": "Why does an enlarged prostate cause problems passing urine?",
    "back": "It can press on the urethra, the tube carrying urine from the bladder.",
    "rows": [
     3
    ],
    "story_step": "A gland that squeezes the urethra"
   },
   {
    "id": "bph-turp",
    "kind": "recall",
    "front": "What is the most common surgery for an enlarged prostate?",
    "back": "Transurethral resection of the prostate (TURP).",
    "rows": [
     12
    ],
    "story_step": "Treatment steps up"
   },
   {
    "id": "bph-cancer",
    "kind": "trap",
    "front": "How does an enlarged prostate affect the risk of prostate cancer?",
    "back": "It does not raise the risk, and it is not caused by prostate cancer.",
    "rows": [
     16
    ],
    "story_step": "A gland that squeezes the urethra"
   }
  ]
 },
 "Bipolar disorder": {
  "order": "students",
  "questions": [
   {
    "id": "bp-stop-meds",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Treatment and staying well",
    "stem": "A man with bipolar disorder has felt well for three months on a medicine he takes every day. He asks if he can stop it now.",
    "task": "What is the right advice?",
    "options": [
     {
      "t": "Halve the dose by himself each week until it is gone",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "Medicine should not be stopped unless a doctor says so, even when feeling better."
     },
     {
      "t": "Stop now, as the mood episode is over",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "People with bipolar disorder should not stop their medicine unless a doctor says so, even if they feel better."
     },
     {
      "t": "Keep taking it unless a doctor says to stop",
      "role": "key",
      "rows": [
       16
      ]
     }
    ],
    "idea": "In bipolar disorder, medicine is not stopped unless a doctor says so, even when the person feels better."
   },
   {
    "id": "bp-hypomania",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "High mood",
    "stem": "A woman with bipolar disorder describes a few days of a mild high: more energy, less need for sleep and racing thoughts, without hallucinations.",
    "task": "What is this mild high mood called?",
    "options": [
     {
      "t": "Mania",
      "role": "elsewhere",
      "rows": [
       5
      ],
      "why": "Mania is the name for a severe high mood; a mild high is hypomania."
     },
     {
      "t": "Hypomania",
      "role": "key",
      "rows": [
       5
      ]
     },
     {
      "t": "A stable time",
      "role": "elsewhere",
      "rows": [
       4,
       6
      ],
      "why": "Stable times are times without symptoms; more energy, less need for sleep and racing thoughts are high mood symptoms."
     }
    ],
    "idea": "A high mood in bipolar disorder is called mania when severe and hypomania when mild."
   },
   {
    "id": "bp-pregnancy",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Treatment and staying well",
    "stem": "A woman with bipolar disorder on long-term medicine tells you she is planning a pregnancy next year.",
    "task": "What should she do?",
    "options": [
     {
      "t": "Talk to her doctor about her medicines",
      "role": "key",
      "rows": [
       17
      ]
     },
     {
      "t": "Carry on as usual and raise it once pregnant",
      "role": "do not",
      "rows": [
       17
      ],
      "why": "Some medicines are not safe in pregnancy, so anyone planning a pregnancy should talk to their doctor."
     },
     {
      "t": "Stop all her medicines when she starts trying",
      "role": "do not",
      "rows": [
       16,
       17
      ],
      "why": "Medicine should not be stopped unless a doctor says so; she should talk to her doctor because some medicines are not safe in pregnancy."
     }
    ],
    "idea": "Some bipolar medicines are not safe in pregnancy, so anyone pregnant or planning a pregnancy should talk to their doctor."
   }
  ],
  "cards": [
   {
    "id": "bp-episode-length",
    "kind": "recall",
    "front": "In bipolar disorder, how long do high or low moods usually last at a time?",
    "back": "A few days or weeks.",
    "rows": [
     4
    ],
    "story_step": "Highs, lows and stable times"
   },
   {
    "id": "bp-mania-name",
    "kind": "recall",
    "front": "In bipolar disorder, what is a severe high mood called?",
    "back": "Mania.",
    "rows": [
     5
    ],
    "story_step": "High mood"
   },
   {
    "id": "bp-specialist",
    "kind": "recall",
    "front": "Which kind of specialist does a GP refer someone to when bipolar disorder is suspected?",
    "back": "A mental health specialist (psychiatrist).",
    "rows": [
     11
    ],
    "story_step": "Getting a diagnosis"
   },
   {
    "id": "bp-parasite",
    "kind": "recall",
    "front": "Which parasite can raise the chance of bipolar disorder?",
    "back": "Toxoplasma gondii.",
    "rows": [
     21
    ],
    "story_step": "What raises the chance"
   },
   {
    "id": "bp-crisis",
    "kind": "recall",
    "front": "When doctors worry a person with bipolar disorder is at risk of suicide, what support at home may they arrange instead of a hospital stay?",
    "back": "Support from a crisis team.",
    "rows": [
     15
    ],
    "story_step": "Treatment and staying well"
   }
  ]
 },
 "Bronchiolitis": {
  "order": "students",
  "questions": [
   {
    "id": "br-999",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When to get help",
    "stem": "A 6-month-old with bronchiolitis is grunting, and his tummy sucks in under his ribs with each breath.",
    "task": "What should his parents do?",
    "options": [
     {
      "t": "Book a routine GP check next week",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "Difficulty breathing, such as grunting or the tummy sucking under the ribs, needs a 999 call."
     },
     {
      "t": "Keep caring for him at home",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "Grunting or the tummy sucking under the ribs is difficulty breathing, and parents should call 999."
     },
     {
      "t": "Call 999 now",
      "role": "key",
      "rows": [
       8
      ]
     }
    ],
    "idea": "In bronchiolitis, difficulty breathing such as grunting or the tummy sucking under the ribs means calling 999."
   },
   {
    "id": "br-high-risk",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Who is at higher risk",
    "stem": "Four babies on a ward round all have bronchiolitis.",
    "task": "Which one is at higher risk of serious illness?",
    "options": [
     {
      "t": "A baby born very prematurely",
      "role": "key",
      "rows": [
       5
      ]
     },
     {
      "t": "A baby born at term with no other conditions",
      "role": "elsewhere",
      "rows": [
       5
      ],
      "why": "Higher risk groups include babies born very prematurely and those with a heart or lung condition or a weakened immune system."
     },
     {
      "t": "A baby whose older sibling had a cold",
      "role": "elsewhere",
      "rows": [
       5
      ],
      "why": "Higher risk groups are babies born very prematurely and those with a heart or lung condition or a weakened immune system."
     }
    ],
    "idea": "Children born very prematurely, or with a heart or lung condition or a weakened immune system, are at higher risk of serious bronchiolitis."
   }
  ],
  "cards": [
   {
    "id": "br-virus",
    "kind": "recall",
    "front": "Which virus usually causes bronchiolitis?",
    "back": "Respiratory syncytial virus (RSV).",
    "rows": [
     4
    ],
    "story_step": "A virus, usually RSV"
   },
   {
    "id": "br-start",
    "kind": "recall",
    "front": "What does bronchiolitis look like at first?",
    "back": "A cold.",
    "rows": [
     6
    ],
    "story_step": "Like a cold at first"
   },
   {
    "id": "br-treatment",
    "kind": "recall",
    "front": "What specific treatment is there for bronchiolitis?",
    "back": "None; it usually gets better on its own at home.",
    "rows": [
     11
    ],
    "story_step": "When to get help"
   },
   {
    "id": "br-smoke",
    "kind": "recall",
    "front": "What exposure raises a child's risk of severe bronchiolitis, so no one should do it around them?",
    "back": "Cigarette smoke.",
    "rows": [
     14
    ],
    "story_step": "Prevention"
   }
  ]
 },
 "Cataracts": {
  "order": "students",
  "questions": [
   {
    "id": "cat-dvla",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Driving",
    "stem": "A man with cataracts in both eyes drives to work. At his eye test his vision now fails the minimum driving standards.",
    "task": "What must he do about driving?",
    "options": [
     {
      "t": "Tell the DVLA about his vision",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Keep driving, as cataracts are very common",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "People with cataracts must tell the DVLA if their vision fails the minimum driving standards."
     },
     {
      "t": "Keep driving until his cataract surgery",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "If vision fails the minimum driving standards, the person must tell the DVLA."
     }
    ],
    "idea": "People with cataracts may still drive if their vision is good enough, but must tell the DVLA if it fails the minimum driving standards."
   },
   {
    "id": "cat-awake",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "The operation and after",
    "stem": "A 76-year-old woman is booked for cataract surgery. She asks whether she will be put to sleep and how long she will stay in hospital.",
    "task": "What is the usual answer?",
    "options": [
     {
      "t": "Local anaesthetic and a week on the ward",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "After cataract surgery the patient should go home the same day."
     },
     {
      "t": "General anaesthetic and an overnight stay",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "Cataract surgery uses local anaesthesia so the patient is awake, and the patient should go home the same day."
     },
     {
      "t": "Local anaesthetic and home the same day",
      "role": "key",
      "rows": [
       7
      ]
     }
    ],
    "idea": "Cataract surgery uses local anaesthesia, so the patient is awake and feels no pain, and should go home the same day."
   },
   {
    "id": "cat-late-cloud",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Complications",
    "stem": "A man had cataract surgery two years ago and his vision improved. Over recent months his vision in that eye has slowly become cloudy again.",
    "task": "What is a possible cause?",
    "options": [
     {
      "t": "The removed cloudy lens growing back",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "In cataract surgery an artificial lens replaces the cloudy one."
     },
     {
      "t": "Posterior capsule opacification",
      "role": "key",
      "rows": [
       16
      ]
     },
     {
      "t": "The dilating drops from the operation",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Dilating drops cause only a few hours of blurred vision after surgery."
     }
    ],
    "idea": "Most cataract surgery complications happen soon after surgery, but vision sometimes clouds months or years later from posterior capsule opacification."
   }
  ],
  "cards": [
   {
    "id": "cat-what",
    "kind": "recall",
    "front": "What part of the eye becomes cloudy in a cataract?",
    "back": "The lens.",
    "rows": [
     2
    ],
    "story_step": "A cloudy lens"
   },
   {
    "id": "cat-only-cure",
    "kind": "recall",
    "front": "What is the only treatment that removes cataracts?",
    "back": "Surgery.",
    "rows": [
     10
    ],
    "story_step": "Deciding on surgery"
   },
   {
    "id": "cat-children",
    "kind": "why",
    "front": "Why do children with cataracts usually have surgery as soon as possible?",
    "back": "To support visual development.",
    "rows": [
     10
    ],
    "story_step": "Deciding on surgery"
   }
  ]
 },
 "Cellulitis": {
  "order": "students",
  "questions": [
   {
    "id": "cell-sba-emergency",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When it is an emergency",
    "stem": "A 71-year-old man with diabetes started antibiotics for cellulitis of his left leg yesterday. His daughter finds him confused, breathing fast and shivering, with cold, clammy skin and purple patches on the leg.",
    "task": "What is the most appropriate action now?",
    "options": [
     {
      "t": "Long-term low-dose antibiotics",
      "role": "elsewhere",
      "rows": [
       10,
       14
      ],
      "why": "Longer-term low-dose antibiotics may reduce recurrent cellulitis; his signs need emergency help now."
     },
     {
      "t": "Put on a compression stocking",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "Compression stockings should be avoided until recovered."
     },
     {
      "t": "Call 999 or go to A&E",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "Raise the leg and take paracetamol",
      "role": "elsewhere",
      "rows": [
       11,
       14
      ],
      "why": "These help recovery alongside antibiotics, but his signs may indicate life-threatening complications."
     },
     {
      "t": "An urgent GP appointment",
      "role": "elsewhere",
      "rows": [
       3,
       14
      ],
      "why": "An urgent GP appointment or NHS 111 is for painful, hot, swollen skin; confusion, fast breathing and purple patches need 999 or A&E."
     }
    ],
    "idea": "Cellulitis with a very high temperature or shivering, rapid heartbeat or breathing, purple patches, confusion or cold clammy skin needs 999 or A&E, as these may indicate life-threatening complications."
   },
   {
    "id": "cell-sba-selfcare",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Antibiotics early",
    "stem": "A 45-year-old woman is starting antibiotic tablets for cellulitis of her right lower leg after a scratch from gardening. Her leg is painful and swollen. She asks what she can do herself to help it recover.",
    "task": "Which advice is most appropriate?",
    "options": [
     {
      "t": "Keep away from her family",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "Cellulitis does not spread from person to person because it affects deeper skin layers."
     },
     {
      "t": "Wear a compression stocking",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "Compression stockings should be avoided until she has recovered."
     },
     {
      "t": "Keep her ankle as still as possible",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "She should move the nearby joint, such as the ankle, regularly to avoid stiffness."
     },
     {
      "t": "Raise the leg on a pillow or chair",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Drink less to reduce the swelling",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "She should drink enough to prevent dehydration."
     }
    ],
    "idea": "Alongside antibiotics, raising the affected part on a pillow or chair helps reduce swelling."
   }
  ],
  "cards": [
   {
    "id": "cell-entry",
    "kind": "recall",
    "front": "How do bacteria usually get in to cause cellulitis?",
    "back": "Through broken or cracked skin, such as a cut or bite.",
    "rows": [
     16
    ],
    "story_step": "Bacteria get in through broken skin"
   },
   {
    "id": "cell-site",
    "kind": "recall",
    "front": "Where on the body does cellulitis occur most often?",
    "back": "The lower limbs.",
    "rows": [
     6
    ],
    "story_step": "Red, hot, swollen skin"
   }
  ]
 },
 "Chlamydia": {
  "order": "students",
  "questions": [
   {
    "id": "chl-no-symptoms",
    "kind": "why",
    "answer_first": true,
    "story_step": "A silent STI",
    "stem": "A 22-year-old man had sex without a condom with a new partner last month. He feels completely well and asks if he needs a chlamydia test.",
    "task": "Which answer is most accurate?",
    "options": [
     {
      "t": "No: only people with symptoms can be tested",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "People without symptoms can still be tested, including with a home self-test kit."
     },
     {
      "t": "Yes: most people with chlamydia have no symptoms",
      "role": "key",
      "rows": [
       5,
       10
      ]
     },
     {
      "t": "No: chlamydia causes obvious discharge",
      "role": "elsewhere",
      "rows": [
       5
      ],
      "why": "Most people with chlamydia have no symptoms, so feeling well does not rule it out."
     }
    ],
    "idea": "Most people with chlamydia have no symptoms, and people without symptoms can still be tested."
   },
   {
    "id": "chl-partners",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Test, treat, test again",
    "stem": "A woman has just tested positive for chlamydia and started antibiotics. She has a regular partner.",
    "task": "What is the best advice about sex?",
    "options": [
     {
      "t": "Her partner needs no test if well",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Current and recent sexual partners need testing."
     },
     {
      "t": "Sex is fine after her first tablet",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "She should avoid sex until she and any partner have finished treatment and tests show the infection has gone."
     },
     {
      "t": "No sex until both are treated and clear",
      "role": "key",
      "rows": [
       14
      ]
     }
    ],
    "idea": "People with chlamydia should avoid sex until they and any partner have finished treatment and tests show the infection has gone."
   },
   {
    "id": "chl-untreated",
    "kind": "why",
    "answer_first": true,
    "story_step": "If it is not treated",
    "stem": "A student asks why it matters to treat chlamydia in someone with a womb, even when there are no symptoms.",
    "task": "Which answer is most accurate?",
    "options": [
     {
      "t": "It can lead to pelvic inflammatory disease and infertility",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "It clears up on its own within weeks",
      "role": "elsewhere",
      "rows": [
       2,
       15
      ],
      "why": "Untreated chlamydia can cause serious health problems, including pelvic inflammatory disease."
     },
     {
      "t": "It mainly causes long-term high blood pressure",
      "role": "elsewhere",
      "rows": [
       15
      ],
      "why": "Untreated chlamydia can lead to pelvic inflammatory disease, which can cause infertility or ectopic pregnancy."
     }
    ],
    "idea": "Untreated chlamydia can lead to pelvic inflammatory disease, which can cause infertility or ectopic pregnancy."
   }
  ],
  "cards": [
   {
    "id": "chl-treat",
    "kind": "recall",
    "front": "What kind of medicine treats chlamydia?",
    "back": "Antibiotics.",
    "rows": [
     2
    ],
    "story_step": "A silent STI"
   },
   {
    "id": "chl-pregnancy",
    "kind": "recall",
    "front": "When can chlamydia in pregnancy pass to the baby?",
    "back": "During birth.",
    "rows": [
     4
    ],
    "story_step": "A silent STI"
   },
   {
    "id": "chl-test",
    "kind": "recall",
    "front": "Which sample can be used to test for chlamydia instead of a swab?",
    "back": "A urine sample.",
    "rows": [
     9
    ],
    "story_step": "Test, treat, test again"
   },
   {
    "id": "chl-pid",
    "kind": "recall",
    "front": "What is pelvic inflammatory disease, a complication of untreated chlamydia?",
    "back": "An infection of the womb, fallopian tubes and ovaries.",
    "rows": [
     15
    ],
    "story_step": "If it is not treated"
   },
   {
    "id": "chl-arthritis",
    "kind": "recall",
    "front": "Which joint problem can untreated chlamydia cause?",
    "back": "Reactive arthritis.",
    "rows": [
     16
    ],
    "story_step": "If it is not treated"
   },
   {
    "id": "chl-toys",
    "kind": "recall",
    "front": "To avoid spreading chlamydia, what should cover a sex toy before someone else uses it?",
    "back": "A new condom, after washing it.",
    "rows": [
     18
    ],
    "story_step": "If it is not treated"
   }
  ]
 },
 "Cholecystitis": {
  "order": "students",
  "questions": [
   {
    "id": "chole-999",
    "kind": "safety",
    "answer_first": true,
    "story_step": "How fast to get help",
    "stem": "A 50-year-old woman has sudden severe upper right tummy pain spreading to her right shoulder, and she keeps vomiting.",
    "task": "What should happen now?",
    "options": [
     {
      "t": "Book a routine GP appointment",
      "role": "do not",
      "rows": [
       6
      ],
      "why": "Sudden severe tummy pain spreading to the back or right shoulder, or with vomiting, needs 999 or A&E."
     },
     {
      "t": "Call 999 or go to A&E",
      "role": "key",
      "rows": [
       6
      ]
     },
     {
      "t": "Try a low-fat diet for a week",
      "role": "do not",
      "rows": [
       6,
       12
      ],
      "why": "These symptoms need 999 or A&E; a low-fat diet may not help."
     }
    ],
    "idea": "Sudden severe tummy pain spreading to the back or right shoulder, or with vomiting or yellow skin or eyes, needs 999 or A&E."
   },
   {
    "id": "chole-cause",
    "kind": "why",
    "answer_first": true,
    "story_step": "A blocked gallbladder",
    "stem": "A student asks what most often causes acute cholecystitis.",
    "task": "Which answer is most accurate?",
    "options": [
     {
      "t": "One large fatty meal",
      "role": "elsewhere",
      "rows": [
       10,
       12
      ],
      "why": "The most common cause is gallstones blocking the gallbladder opening; a low-fat diet may not help prevent it."
     },
     {
      "t": "A virus infecting the liver",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "The most common cause is gallstones completely blocking the gallbladder opening, trapping bile."
     },
     {
      "t": "Gallstones blocking its opening",
      "role": "key",
      "rows": [
       10
      ]
     }
    ],
    "idea": "The most common cause of acute cholecystitis is gallstones completely blocking the gallbladder opening, trapping bile and causing inflammation."
   },
   {
    "id": "chole-acalculous",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "A blocked gallbladder",
    "stem": "A man has gallbladder inflammation, but his scan shows no gallstones.",
    "task": "Which term fits best?",
    "options": [
     {
      "t": "Acalculous cholecystitis",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Gallbladder rupture",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "A rupture of the gallbladder wall is a complication; inflammation without gallstones is acalculous cholecystitis."
     },
     {
      "t": "A gallbladder abscess",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "An abscess is a complication; inflammation without gallstones is acalculous cholecystitis."
     }
    ],
    "idea": "Gallbladder inflammation without gallstones is called acalculous cholecystitis."
   }
  ],
  "cards": [
   {
    "id": "chole-pain-site",
    "kind": "recall",
    "front": "Where is the main pain of acute cholecystitis?",
    "back": "The upper right tummy.",
    "rows": [
     3
    ],
    "story_step": "What it feels like"
   },
   {
    "id": "chole-spread",
    "kind": "recall",
    "front": "Where can the pain of acute cholecystitis spread?",
    "back": "To the back or the right shoulder.",
    "rows": [
     3
    ],
    "story_step": "What it feels like"
   },
   {
    "id": "chole-jaundice",
    "kind": "recall",
    "front": "Which yellowing of the skin and eyes can acute cholecystitis cause?",
    "back": "Jaundice.",
    "rows": [
     4
    ],
    "story_step": "What it feels like"
   },
   {
    "id": "chole-surgery",
    "kind": "recall",
    "front": "What is the operation to remove the gallbladder in acute cholecystitis called?",
    "back": "Cholecystectomy.",
    "rows": [
     8
    ],
    "story_step": "Treated in hospital"
   },
   {
    "id": "chole-where",
    "kind": "recall",
    "front": "Where is acute cholecystitis usually treated?",
    "back": "In hospital.",
    "rows": [
     7
    ],
    "story_step": "Treated in hospital"
   }
  ]
 },
 "Chronic kidney disease": {
  "order": "students",
  "questions": [
   {
    "id": "ckd-blood-pressure-mechanism",
    "kind": "why",
    "answer_first": true,
    "story_step": "What can damage the kidneys",
    "stem": "A man with long-standing high blood pressure develops chronic kidney disease.",
    "task": "How can the high blood pressure damage his kidneys?",
    "options": [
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
      "t": "By putting strain over time on small kidney blood vessels",
      "role": "key",
      "rows": [
       6
      ]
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
      "t": "An inherited cystic kidney condition",
      "role": "elsewhere",
      "rows": [
       11,
       12
      ],
      "why": "An inherited polycystic kidney condition can cause CKD. Recurrent kidney stones are a possible explanation for the blockage in this case."
     },
     {
      "t": "Kidney stones that keep coming back",
      "role": "key",
      "rows": [
       12
      ]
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
      "t": "Regular use of an NSAID over a long period",
      "role": "key",
      "rows": [
       13
      ]
     },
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
      "t": "Early kidney disease can be found before symptoms occur",
      "role": "key",
      "rows": [
       3,
       5
      ]
     },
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
      "t": "See a GP to discuss the symptoms",
      "role": "key",
      "rows": [
       4
      ]
     },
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
      "t": "Abnormal parathyroid hormone metabolism",
      "role": "elsewhere",
      "rows": [
       16,
       21
      ],
      "why": "Parathyroid hormone abnormalities can be part of CKD-mineral bone disorder. Low erythropoietin synthesis can contribute to anaemia."
     },
     {
      "t": "Inappropriately low erythropoietin production",
      "role": "key",
      "rows": [
       21
      ]
     }
    ],
    "idea": "Inappropriately low erythropoietin production by failing kidneys contributes to anaemia in CKD, along with other factors such as iron deficiency, inflammation and uraemic toxins."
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
      "t": "Medicine to lower cholesterol",
      "role": "elsewhere",
      "rows": [
       17
      ],
      "why": "Cholesterol medicines treat an associated problem. Dialysis replicates some kidney functions."
     },
     {
      "t": "A course of dialysis",
      "role": "key",
      "rows": [
       17
      ]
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
   }
  ],
  "cards": [
   {
    "id": "ckd-unknown-cause-early-course",
    "kind": "trap",
    "front": "What is the early symptom pattern in chronic kidney disease of unknown aetiology as kidney function declines?",
    "back": "There are no initial symptoms.",
    "rows": [
     19
    ],
    "story_step": "What chronic kidney disease means"
   },
   {
    "id": "ckd-blood-pressure-mechanism",
    "kind": "why",
    "front": "How can high blood pressure cause chronic kidney disease?",
    "back": "It puts strain on the kidneys’ small blood vessels over time and can stop the kidneys working properly.",
    "rows": [
     6
    ],
    "story_step": "What can damage the kidneys"
   },
   {
    "id": "ckd-diabetes-mechanism",
    "kind": "why",
    "front": "How can diabetes damage the kidneys and cause chronic kidney disease?",
    "back": "Too much glucose in the blood can damage the kidneys’ tiny filters.",
    "rows": [
     7
    ],
    "story_step": "What can damage the kidneys"
   },
   {
    "id": "ckd-cholesterol-mechanism",
    "kind": "why",
    "front": "How can high cholesterol contribute to chronic kidney disease?",
    "back": "Fatty deposits in blood vessels supplying the kidneys can make kidney function more difficult.",
    "rows": [
     8
    ],
    "story_step": "What can damage the kidneys"
   },
   {
    "id": "ckd-inflammation",
    "kind": "recall",
    "front": "What is the term for kidney inflammation that can cause chronic kidney disease?",
    "back": "Glomerulonephritis.",
    "rows": [
     10
    ],
    "story_step": "What can damage the kidneys"
   },
   {
    "id": "ckd-inherited-cysts",
    "kind": "recall",
    "front": "Which inherited condition with cyst growth in the kidneys can cause chronic kidney disease?",
    "back": "Autosomal dominant polycystic kidney disease.",
    "rows": [
     11
    ],
    "story_step": "What can damage the kidneys"
   },
   {
    "id": "ckd-obstruction",
    "kind": "why",
    "front": "What mechanism links recurrent kidney stones or an enlarged prostate with chronic kidney disease?",
    "back": "They can block the flow of urine.",
    "rows": [
     12
    ],
    "story_step": "What can damage the kidneys"
   },
   {
    "id": "ckd-medicines-exposure",
    "kind": "trap",
    "front": "What pattern of lithium or NSAID use can cause chronic kidney disease?",
    "back": "Long-term, regular use.",
    "rows": [
     13
    ],
    "story_step": "What can damage the kidneys"
   },
   {
    "id": "ckd-incidental-testing",
    "kind": "trap",
    "front": "How may early kidney disease come to attention in a person without symptoms?",
    "back": "Blood or urine tests done for another reason may suggest a kidney problem.",
    "rows": [
     3
    ],
    "story_step": "How it is found"
   },
   {
    "id": "ckd-advanced-swelling",
    "kind": "recall",
    "front": "Which parts of the limbs can swell in more advanced kidney disease?",
    "back": "The ankles, feet or hands.",
    "rows": [
     4
    ],
    "story_step": "How it is found"
   },
   {
    "id": "ckd-when-to-see-gp",
    "kind": "recall",
    "front": "When should someone see a GP for symptoms they think could be due to kidney disease?",
    "back": "If the symptoms are persistent or worrying.",
    "rows": [
     4
    ],
    "story_step": "How it is found"
   },
   {
    "id": "ckd-kidney-tests",
    "kind": "recall",
    "front": "Which kinds of sample can be tested to help diagnose chronic kidney disease?",
    "back": "Blood and urine.",
    "rows": [
     5
    ],
    "story_step": "How it is found"
   },
   {
    "id": "ckd-heart-risks",
    "kind": "recall",
    "front": "Which major cardiovascular problems are people with chronic kidney disease at high risk of?",
    "back": "Coronary artery disease, heart failure, arrhythmias and sudden cardiac death.",
    "rows": [
     14
    ],
    "story_step": "What else kidney disease affects"
   },
   {
    "id": "ckd-mineral-and-bone",
    "kind": "recall",
    "front": "Which systemic complication of chronic kidney disease can alter calcium metabolism or bone strength or cause vascular calcification?",
    "back": "CKD–mineral bone disorder.",
    "rows": [
     16
    ],
    "story_step": "What else kidney disease affects"
   },
   {
    "id": "ckd-anaemia-erythropoietin",
    "kind": "why",
    "front": "What change in erythropoietin production by failing kidneys contributes to anaemia in chronic kidney disease?",
    "back": "The kidneys produce inappropriately little erythropoietin.",
    "rows": [
     21
    ],
    "story_step": "What else kidney disease affects"
   },
   {
    "id": "ckd-treatment-severity",
    "kind": "recall",
    "front": "What feature of chronic kidney disease determines which treatment may be needed?",
    "back": "The severity of the condition.",
    "rows": [
     17
    ],
    "story_step": "How care changes with severity"
   },
   {
    "id": "ckd-advanced-treatment",
    "kind": "recall",
    "front": "Which treatments for the loss of kidney function may be needed in advanced chronic kidney disease?",
    "back": "Dialysis or kidney transplant.",
    "rows": [
     17
    ],
    "story_step": "How care changes with severity"
   },
   {
    "id": "ckd-treatment-effect",
    "kind": "trap",
    "front": "What can treatment achieve in chronic kidney disease?",
    "back": "It can relieve symptoms and prevent worsening.",
    "rows": [
     17
    ],
    "story_step": "How care changes with severity"
   }
  ]
 },
 "COPD": {
  "order": "students",
  "questions": [
   {
    "id": "copd-bronchitis-emphysema",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How the airways and lungs change",
    "stem": "In one person with COPD, mucus production narrows the airways. In another, the walls of the tiny air sacs are destroyed.",
    "task": "Which pair of changes does this describe?",
    "options": [
     {
      "t": "Emphysema in the first person and bronchitis in the second",
      "role": "do not",
      "rows": [
       2,
       4,
       5
      ],
      "why": "Bronchitis involves mucus production that narrows the airways. Emphysema involves destruction of the alveoli."
     },
     {
      "t": "The changes in both people are forms of emphysema",
      "role": "do not",
      "rows": [
       2,
       4,
       5
      ],
      "why": "The air sac destruction describes emphysema. The mucus-related airway narrowing describes bronchitis."
     },
     {
      "t": "Bronchitis in the first person and emphysema in the second",
      "role": "key",
      "rows": [
       2,
       4,
       5
      ]
     }
    ],
    "idea": "Bronchitis can narrow the airways by increasing mucus production. Emphysema damages the air sacs and reduces lung function."
   },
   {
    "id": "copd-hyperinflation-diaphragm",
    "kind": "why",
    "answer_first": true,
    "story_step": "Why breathing takes more effort",
    "stem": "A patient with COPD has dynamic hyperinflation and increasing difficulty breathing in.",
    "task": "Which effect of hyperinflation on the diaphragm can contribute?",
    "options": [
     {
      "t": "It puts the diaphragm at a mechanical disadvantage",
      "role": "key",
      "rows": [
       6,
       7
      ]
     },
     {
      "t": "It leaves the diaphragm's function unchanged",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Diaphragm dysfunction results from the mechanical disadvantage created by dynamic hyperinflation."
     },
     {
      "t": "It improves the mechanical advantage of the diaphragm",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Dynamic hyperinflation puts the diaphragm at a mechanical disadvantage and can lead to dysfunction."
     }
    ],
    "idea": "Dynamic hyperinflation makes inspiration harder and puts the diaphragm at a mechanical disadvantage."
   },
   {
    "id": "copd-biomass-exposure",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How COPD is assessed",
    "stem": "A clinician sees a person with COPD in a developing country. The person has no smoking history but has been exposed to biomass.",
    "task": "How should that exposure be interpreted?",
    "options": [
     {
      "t": "It can raise the risk in someone who does not smoke",
      "role": "key",
      "rows": [
       20
      ]
     },
     {
      "t": "It can be a COPD risk factor only in people who smoke",
      "role": "do not",
      "rows": [
       8,
       20
      ],
      "why": "Smoking can increase COPD risk, but biomass exposure can be a risk factor unrelated to smoking in developing countries."
     },
     {
      "t": "It has no role as a COPD risk factor in this setting",
      "role": "do not",
      "rows": [
       20
      ],
      "why": "Biomass exposure can be a risk factor for COPD in developing countries."
     }
    ],
    "idea": "Biomass exposure can be a risk factor for COPD unrelated to smoking in developing countries."
   },
   {
    "id": "copd-symptom-course",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How symptoms and flare-ups show",
    "stem": "A person with persistent phlegmy cough and breathlessness on hills is being assessed for COPD.",
    "task": "Which usual course would fit this condition?",
    "options": [
     {
      "t": "Symptoms begin gradually but then usually resolve",
      "role": "do not",
      "rows": [
       10
      ],
      "why": "Symptoms usually worsen over time. In advanced COPD, breathlessness can become constant."
     },
     {
      "t": "Symptoms begin abruptly and then improve over time",
      "role": "do not",
      "rows": [
       10
      ],
      "why": "COPD symptoms usually develop gradually and get worse over time."
     },
     {
      "t": "Symptoms develop gradually and worsen over time",
      "role": "key",
      "rows": [
       9,
       10
      ]
     }
    ],
    "idea": "COPD can cause breathlessness with activities that used to be easy and a persistent phlegmy cough. Symptoms usually start gradually and worsen."
   },
   {
    "id": "copd-infection-flare",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How symptoms and flare-ups show",
    "stem": "A man with COPD develops a chest infection. During the infection his breathing symptoms become worse than usual.",
    "task": "How does this change fit COPD?",
    "options": [
     {
      "t": "The infection can trigger a flare-up",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "A chest infection excludes a COPD flare-up as the explanation",
      "role": "do not",
      "rows": [
       9,
       11
      ],
      "why": "Chest infections can occur in COPD and can trigger flare-ups."
     },
     {
      "t": "This must be the gradual progression that happens over time",
      "role": "do not",
      "rows": [
       10,
       11
      ],
      "why": "COPD symptoms usually worsen gradually over time. A chest infection can trigger a period of worsening symptoms."
     }
    ],
    "idea": "A COPD flare-up is a period when symptoms may worsen. Chest infection is one possible trigger."
   },
   {
    "id": "copd-more-breathless-help",
    "kind": "safety",
    "answer_first": true,
    "story_step": "What treatment and urgent help can involve",
    "stem": "A woman with COPD becomes more short of breath than usual and asks what to do.",
    "task": "Which action is advised?",
    "options": [
     {
      "t": "Use a chest-infection rescue pack without seeking help",
      "role": "elsewhere",
      "rows": [
       16,
       19
      ],
      "why": "A rescue pack may be provided for a chest infection. Worsened breathlessness is a reason to seek urgent help."
     },
     {
      "t": "Ask for an urgent GP appointment or get help from NHS 111",
      "role": "key",
      "rows": [
       19
      ]
     },
     {
      "t": "Wait to discuss it at the next routine GP appointment",
      "role": "do not",
      "rows": [
       19
      ],
      "why": "Being more short of breath than usual with COPD is a reason for an urgent GP appointment or NHS 111 help."
     }
    ],
    "idea": "A person with COPD who is more short of breath than usual should ask for an urgent GP appointment or get help from NHS 111."
   }
  ],
  "cards": [
   {
    "id": "copd-bronchitis-site",
    "kind": "recall",
    "front": "What part of the respiratory system is inflamed in chronic bronchitis associated with COPD?",
    "back": "The main breathing tubes.",
    "rows": [
     2
    ],
    "story_step": "How the airways and lungs change"
   },
   {
    "id": "copd-emphysema-site",
    "kind": "recall",
    "front": "What lung structures are damaged in emphysema?",
    "back": "The tiny air sacs in the lungs.",
    "rows": [
     2
    ],
    "story_step": "How the airways and lungs change"
   },
   {
    "id": "copd-airflow-reversibility",
    "kind": "trap",
    "front": "How reversible is the airflow limitation that characterises COPD?",
    "back": "It is not fully reversible.",
    "rows": [
     3
    ],
    "story_step": "How the airways and lungs change"
   },
   {
    "id": "copd-mucus-airflow",
    "kind": "why",
    "front": "How does increased mucus production in COPD-related bronchitis affect the airways and airflow?",
    "back": "It narrows the airways and reduces airflow.",
    "rows": [
     4
    ],
    "story_step": "How the airways and lungs change"
   },
   {
    "id": "copd-alveolar-wall-gas-exchange",
    "kind": "why",
    "front": "How does destruction of alveolar walls in emphysema affect gas exchange?",
    "back": "It reduces gas exchange.",
    "rows": [
     5
    ],
    "story_step": "How the airways and lungs change"
   },
   {
    "id": "copd-emphysema-elasticity",
    "kind": "recall",
    "front": "What happens to elastic recoil when alveolar walls are destroyed in emphysema?",
    "back": "Elastic recoil is lost.",
    "rows": [
     5
    ],
    "story_step": "Why breathing takes more effort"
   },
   {
    "id": "copd-diaphragm",
    "kind": "why",
    "front": "How does dynamic hyperinflation contribute to diaphragm dysfunction in COPD?",
    "back": "It puts the diaphragm at a mechanical disadvantage.",
    "rows": [
     7
    ],
    "story_step": "Why breathing takes more effort"
   },
   {
    "id": "copd-cough",
    "kind": "recall",
    "front": "What kind of cough can be a symptom of COPD?",
    "back": "A persistent cough with mucus or phlegm.",
    "rows": [
     9
    ],
    "story_step": "How symptoms and flare-ups show"
   },
   {
    "id": "copd-symptom-time-course",
    "kind": "recall",
    "front": "What is the usual time course for the onset and progression of COPD symptoms?",
    "back": "They usually start gradually and get worse over time.",
    "rows": [
     10
    ],
    "story_step": "How symptoms and flare-ups show"
   },
   {
    "id": "copd-advanced-breathlessness",
    "kind": "trap",
    "front": "How persistent can breathlessness become in advanced COPD?",
    "back": "A person may be short of breath all the time.",
    "rows": [
     10
    ],
    "story_step": "How symptoms and flare-ups show"
   },
   {
    "id": "copd-strong-smell-trigger",
    "kind": "recall",
    "front": "What feature of some cleaning products, hairspray or perfume can trigger a COPD flare-up?",
    "back": "A strong smell.",
    "rows": [
     11
    ],
    "story_step": "How symptoms and flare-ups show"
   },
   {
    "id": "copd-childhood-risk",
    "kind": "trap",
    "front": "Which childhood lung condition is an example of a factor that can make COPD more likely later?",
    "back": "Asthma.",
    "rows": [
     8
    ],
    "story_step": "How COPD is assessed"
   },
   {
    "id": "copd-biomass-risk",
    "kind": "recall",
    "front": "In developing countries, what exposure unrelated to smoking can be a risk factor for COPD?",
    "back": "Biomass exposure.",
    "rows": [
     20
    ],
    "story_step": "How COPD is assessed"
   },
   {
    "id": "copd-history",
    "kind": "recall",
    "front": "Besides smoking, what part of a person's history will a GP ask about when they suspect COPD?",
    "back": "What sort of job the person does.",
    "rows": [
     12
    ],
    "story_step": "How COPD is assessed"
   },
   {
    "id": "copd-other-tests",
    "kind": "recall",
    "front": "Alongside spirometry, which tests may be used to assess someone for COPD?",
    "back": "A chest X-ray and blood tests.",
    "rows": [
     13
    ],
    "story_step": "How COPD is assessed"
   },
   {
    "id": "copd-bronchodilators",
    "kind": "why",
    "front": "What do bronchodilators in inhalers for COPD symptoms do to the airways?",
    "back": "They help widen the airways.",
    "rows": [
     15
    ],
    "story_step": "What treatment and urgent help can involve"
   },
   {
    "id": "copd-rescue-pack",
    "kind": "recall",
    "front": "In COPD, when is a rescue pack of antibiotics and steroids kept at home meant to be used?",
    "back": "If they have a chest infection.",
    "rows": [
     16
    ],
    "story_step": "What treatment and urgent help can involve"
   }
  ]
 },
 "Cushing's syndrome": {
  "order": "students",
  "questions": [
   {
    "id": "cush-sba-steroid",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Treat the cause",
    "stem": "A 58-year-old woman has taken high-dose prednisolone for an inflammatory condition for two years. Over the past months she has gained fat on her tummy and upper back, her arms and legs look thin, her face is red and round, and she bruises easily. Tests confirm Cushing's syndrome caused by her steroid medicine.",
    "task": "What is the most appropriate treatment?",
    "options": [
     {
      "t": "Medicine to block adrenal cortisol",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Medicine to control adrenal cortisol is one treatment, but when steroid medicine is the cause it is gradually cut down."
     },
     {
      "t": "A slow, gradual dose reduction",
      "role": "key",
      "rows": [
       3,
       13
      ]
     },
     {
      "t": "Radiotherapy to the pituitary",
      "role": "elsewhere",
      "rows": [
       4,
       14
      ],
      "why": "Radiotherapy gets rid of a non-cancerous pituitary growth; her Cushing's is caused by steroid medicine."
     },
     {
      "t": "Surgery to remove the pituitary",
      "role": "elsewhere",
      "rows": [
       4,
       14
      ],
      "why": "Pituitary surgery removes a growth in the pituitary gland; her Cushing's is caused by steroid medicine."
     },
     {
      "t": "Surgery to remove both adrenals",
      "role": "elsewhere",
      "rows": [
       14,
       13
      ],
      "why": "Removing the adrenal glands means lifelong hormone replacement; when steroids are the cause, they are gradually cut down."
     }
    ],
    "idea": "Treatment for Cushing's syndrome depends on the cause, and includes gradually cutting down steroid medicine when steroids are the cause."
   },
   {
    "id": "cush-sba-test",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Checking cortisol",
    "stem": "A 42-year-old woman sees her GP with weight gain on her tummy and upper back, stretch marks under her arms, weakness at the tops of her legs and irregular periods. She takes no steroid medicine. The GP suspects Cushing's syndrome.",
    "task": "What is the most appropriate first investigation?",
    "options": [
     {
      "t": "A cortisol level in blood or urine",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Referral for adrenal surgery",
      "role": "elsewhere",
      "rows": [
       14,
       11
      ],
      "why": "Surgery treats a growth in the adrenal glands; first the GP checks the cortisol level."
     },
     {
      "t": "A scan of the brain",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Brain scans are among the further tests an endocrinologist may arrange after high cortisol is found."
     },
     {
      "t": "A scan of the kidneys",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Kidney scans are among the further tests an endocrinologist may arrange after high cortisol is found."
     },
     {
      "t": "Same-day hospital admission",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "People with symptoms of Cushing's syndrome should see a GP, which is non-urgent; the GP first checks cortisol."
     }
    ],
    "idea": "A GP who suspects Cushing's syndrome can arrange a check of the cortisol level in a blood, urine or saliva sample."
   }
  ],
  "cards": [
   {
    "id": "cush-cause",
    "kind": "recall",
    "front": "What is the most common cause of Cushing's syndrome?",
    "back": "Taking high-dose steroid medicine for a long time.",
    "rows": [
     3
    ],
    "story_step": "Too much cortisol"
   },
   {
    "id": "cush-disease",
    "kind": "recall",
    "front": "What is Cushing's syndrome called when the pituitary gland is the cause?",
    "back": "Cushing's disease.",
    "rows": [
     5
    ],
    "story_step": "Too much cortisol"
   },
   {
    "id": "cush-adrenalectomy",
    "kind": "trap",
    "front": "After surgery to remove the adrenal glands, what is needed for life?",
    "back": "Medicines to replace adrenal hormones.",
    "rows": [
     14
    ],
    "story_step": "Treat the cause"
   }
  ]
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
  "cards": [
   {
    "id": "deep-vein-thrombosis-01",
    "kind": "recall",
    "front": "What does deep vein thrombosis (DVT) mean?",
    "back": "A blood clot in a vein, usually in the leg.",
    "rows": [
     2
    ],
    "story_step": "How a clot can form"
   },
   {
    "id": "deep-vein-thrombosis-02",
    "kind": "recall",
    "front": "In Virchow's triad for venous thromboembolism, what is the blood flow element?",
    "back": "Blood flow stasis.",
    "rows": [
     4
    ],
    "story_step": "How a clot can form"
   },
   {
    "id": "deep-vein-thrombosis-03",
    "kind": "recall",
    "front": "Which change in clotting tendency is part of Virchow’s triad?",
    "back": "Hypercoagulability.",
    "rows": [
     4
    ],
    "story_step": "How a clot can form"
   },
   {
    "id": "deep-vein-thrombosis-04",
    "kind": "recall",
    "front": "What vessel lining change is part of Virchow’s triad?",
    "back": "Endothelial dysfunction and injury.",
    "rows": [
     4
    ],
    "story_step": "How a clot can form"
   },
   {
    "id": "deep-vein-thrombosis-05",
    "kind": "recall",
    "front": "How does a previous DVT affect the likelihood of a further DVT?",
    "back": "DVT is more likely.",
    "rows": [
     12
    ],
    "story_step": "How a clot can form"
   },
   {
    "id": "deep-vein-thrombosis-07",
    "kind": "recall",
    "front": "Where is throbbing pain usually felt in leg DVT?",
    "back": "In the calf or thigh.",
    "rows": [
     5
    ],
    "story_step": "How it can show"
   },
   {
    "id": "deep-vein-thrombosis-08",
    "kind": "recall",
    "front": "How many legs are usually affected by swelling in leg DVT?",
    "back": "One leg.",
    "rows": [
     5
    ],
    "story_step": "How it can show"
   },
   {
    "id": "deep-vein-thrombosis-10",
    "kind": "trap",
    "front": "On which skin tones can the colour change of a leg DVT be harder to see?",
    "back": "Brown or black skin.",
    "rows": [
     6
    ],
    "story_step": "How it can show"
   },
   {
    "id": "deep-vein-thrombosis-11",
    "kind": "trap",
    "front": "Where can DVT-like pain, swelling and skin changes occur if a clot is outside the leg?",
    "back": "The arm if the clot is there.",
    "rows": [
     7
    ],
    "story_step": "How it can show"
   },
   {
    "id": "deep-vein-thrombosis-12",
    "kind": "recall",
    "front": "What can sometimes be the only symptom of rare pelvic vein thrombosis?",
    "back": "Pain in the lower abdomen.",
    "rows": [
     8
    ],
    "story_step": "How it can show"
   },
   {
    "id": "deep-vein-thrombosis-13",
    "kind": "why",
    "front": "What feature of DVT can make it resemble cellulitis?",
    "back": "Erythema.",
    "rows": [
     9
    ],
    "story_step": "How it can show"
   },
   {
    "id": "deep-vein-thrombosis-14",
    "kind": "recall",
    "front": "What help is recommended for someone who suspects DVT?",
    "back": "An urgent GP appointment or help from NHS 111.",
    "rows": [
     16
    ],
    "story_step": "When to get help"
   },
   {
    "id": "deep-vein-thrombosis-15",
    "kind": "recall",
    "front": "What help is recommended if DVT symptoms accompany chest pain?",
    "back": "Call 999 or go to A&E.",
    "rows": [
     17
    ],
    "story_step": "When to get help"
   },
   {
    "id": "deep-vein-thrombosis-21",
    "kind": "recall",
    "front": "Which form of DVT is far more likely to embolise than DVT confined to the calf veins?",
    "back": "Proximal DVT.",
    "rows": [
     3
    ],
    "story_step": "What can follow a DVT"
   },
   {
    "id": "deep-vein-thrombosis-22",
    "kind": "recall",
    "front": "Is a DVT in the popliteal vein a proximal or a distal DVT?",
    "back": "Proximal.",
    "rows": [
     3
    ],
    "story_step": "What can follow a DVT"
   },
   {
    "id": "deep-vein-thrombosis-23",
    "kind": "why",
    "front": "How can a DVT cause a pulmonary embolism?",
    "back": "A blood clot can travel to the lungs.",
    "rows": [
     13
    ],
    "story_step": "What can follow a DVT"
   },
   {
    "id": "deep-vein-thrombosis-24",
    "kind": "recall",
    "front": "What syndrome can follow persistent leg swelling and pain despite anticoagulation for DVT?",
    "back": "Post-thrombotic syndrome.",
    "rows": [
     22
    ],
    "story_step": "What can follow a DVT"
   }
  ]
 },
 "Depression": {
  "order": "students",
  "questions": [
   {
    "id": "dep-sba-grief",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Not depression: grief and bipolar",
    "stem": "A 74-year-old woman sees her GP three weeks after her husband died. She feels sad, cries often and misses him, but she still sees friends, looks after her garden and says each week feels a little easier.",
    "task": "What is the most likely explanation?",
    "options": [
     {
      "t": "Grief",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Depression",
      "role": "elsewhere",
      "rows": [
       2,
       9
      ],
      "why": "Depression is low mood lasting weeks or months that affects daily life; her symptoms are improving with time after a loss."
     },
     {
      "t": "Bipolar disorder",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Bipolar disorder includes episodes of excessively high mood (mania), which she does not describe."
     },
     {
      "t": "Postnatal depression",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Postnatal depression occurs after having a baby."
     }
    ],
    "idea": "Grief is a natural response to loss and may include symptoms of depression that usually improve with time."
   },
   {
    "id": "dep-sba-bipolar",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Not depression: grief and bipolar",
    "stem": "A 29-year-old man has had two past episodes of low mood lasting several weeks. His partner now reports a week of excessively high mood, during which he spent his savings and gambled heavily.",
    "task": "What is the most likely diagnosis?",
    "options": [
     {
      "t": "Grief",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Grief is a natural response to loss; he describes no loss and has high mood."
     },
     {
      "t": "Depression",
      "role": "elsewhere",
      "rows": [
       2,
       8
      ],
      "why": "Depression explains his low episodes, but episodes of excessively high mood with harmful behaviour point to bipolar disorder."
     },
     {
      "t": "Postnatal depression",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Postnatal depression occurs after having a baby, and is low mood rather than mania."
     },
     {
      "t": "Bipolar disorder",
      "role": "key",
      "rows": [
       8
      ]
     }
    ],
    "idea": "Bipolar disorder involves episodes of depression and episodes of excessively high mood (mania) that can involve harmful behaviour such as gambling or spending sprees."
   }
  ],
  "cards": [
   {
    "id": "dep-define",
    "kind": "recall",
    "front": "What makes low mood depression rather than a bad week?",
    "back": "It lasts for weeks or months and affects daily life.",
    "rows": [
     2
    ],
    "story_step": "More than a bad week"
   },
   {
    "id": "dep-mania",
    "kind": "trap",
    "front": "Which kind of episode separates bipolar disorder from depression?",
    "back": "Episodes of excessively high mood (mania).",
    "rows": [
     8
    ],
    "story_step": "Not depression: grief and bipolar"
   }
  ]
 },
 "Diabetes type 2": {
  "order": "students",
  "questions": [
   {
    "id": "t2d-sba-first",
    "kind": "next step",
    "story_step": "Medicines",
    "stem": "A 55-year-old man was diagnosed with type 2 diabetes six months ago. Despite changes to his diet and more exercise, his blood glucose remains high. He has no other serious health conditions and takes no regular medicines.",
    "task": "What medicine is he usually offered?",
    "options": [
     {
      "t": "A very strict low-calorie diet alone",
      "role": "elsewhere",
      "rows": [
       16,
       14
      ],
      "why": "Lifestyle change has not been enough, and a very strict diet should be discussed with a professional first."
     },
     {
      "t": "An SGLT2 inhibitor alone",
      "role": "elsewhere",
      "rows": [
       19,
       18
      ],
      "why": "An SGLT2 inhibitor alone is for people who have side effects from metformin."
     },
     {
      "t": "Insulin from the start",
      "role": "elsewhere",
      "rows": [
       21,
       18
      ],
      "why": "Insulin is for people whose diabetes does not improve with metformin or other medicines."
     },
     {
      "t": "A GLP1 agonist first",
      "role": "elsewhere",
      "rows": [
       20,
       18
      ],
      "why": "A GLP1 agonist may be offered to people with obesity if other treatments cannot lower glucose."
     },
     {
      "t": "Metformin together with an SGLT2 inhibitor",
      "role": "key",
      "rows": [
       18,
       14
      ]
     }
    ],
    "idea": "People needing medicine for type 2 diabetes with no other serious conditions are usually offered metformin together with an SGLT2 inhibitor."
   },
   {
    "id": "t2d-sba-sideeffects",
    "kind": "next step",
    "story_step": "Medicines",
    "stem": "A 61-year-old woman started metformin with a second glucose-lowering tablet for type 2 diabetes. She has had to stop the metformin because of side effects. She has no other serious health conditions.",
    "task": "What is the most appropriate treatment now?",
    "options": [
     {
      "t": "Restart metformin at the same dose",
      "role": "do not",
      "rows": [
       19
      ],
      "why": "People with side effects from metformin may be advised to take an SGLT2 inhibitor alone."
     },
     {
      "t": "A GLP1 agonist alone",
      "role": "elsewhere",
      "rows": [
       20,
       19
      ],
      "why": "GLP1 agonists are for people with obesity when other treatments cannot lower glucose."
     },
     {
      "t": "Stop all diabetes medicines",
      "role": "do not",
      "rows": [
       19,
       14
      ],
      "why": "She still needs treatment; an SGLT2 inhibitor alone is the usual option."
     },
     {
      "t": "An SGLT2 inhibitor alone",
      "role": "key",
      "rows": [
       19
      ]
     },
     {
      "t": "Insulin straight away",
      "role": "elsewhere",
      "rows": [
       21,
       19
      ],
      "why": "Insulin is for diabetes that does not improve with metformin or other medicines; she can take an SGLT2 inhibitor alone."
     }
    ],
    "idea": "People who have side effects from metformin may be advised to take an SGLT2 inhibitor alone."
   },
   {
    "id": "t2d-sba-prediabetes",
    "kind": "tell apart",
    "story_step": "Diagnosis and prediabetes",
    "stem": "A 47-year-old man has a blood test at a health check. His glucose is above normal but below the level needed to diagnose diabetes. He has no symptoms.",
    "task": "What does this result most likely show?",
    "options": [
     {
      "t": "Hypoglycaemia",
      "role": "elsewhere",
      "rows": [
       22,
       12
      ],
      "why": "A hypo is blood glucose falling too low; his is above normal."
     },
     {
      "t": "Insulin resistance only",
      "role": "do not",
      "rows": [
       12
      ],
      "why": "Glucose above normal but below the diabetes level is called prediabetes, and it means a greater future risk."
     },
     {
      "t": "Prediabetes",
      "role": "key",
      "rows": [
       12
      ]
     },
     {
      "t": "Type 2 diabetes",
      "role": "do not",
      "rows": [
       12,
       11
      ],
      "why": "His glucose is below the level needed for a diabetes diagnosis."
     },
     {
      "t": "A normal glucose level",
      "role": "do not",
      "rows": [
       12
      ],
      "why": "His glucose is above normal."
     }
    ],
    "idea": "Prediabetes is blood glucose above normal but below the diabetes level, and it means a greater future risk of diabetes."
   },
   {
    "id": "t2d-sba-diet",
    "kind": "safety",
    "story_step": "Lifestyle changes",
    "stem": "A 58-year-old woman with type 2 diabetes takes insulin. She has read about a very strict low-calorie diet that could reverse diabetes and wants to start it next week.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Start an SGLT2 inhibitor with the diet",
      "role": "do not",
      "rows": [
       16,
       18
      ],
      "why": "Medicines should not be added on her own; she should consult a professional first."
     },
     {
      "t": "Speak to a health professional before starting it",
      "role": "key",
      "rows": [
       16,
       22
      ]
     },
     {
      "t": "Stop her insulin before starting the diet",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "She should consult a health professional before the diet, not change her medicines alone."
     },
     {
      "t": "Start it and keep the same insulin dose",
      "role": "do not",
      "rows": [
       16,
       22
      ],
      "why": "A very strict diet may be unsuitable with insulin, and too much insulin can cause a hypo."
     },
     {
      "t": "The diet is unsafe for everyone with diabetes",
      "role": "do not",
      "rows": [
       16,
       14
      ],
      "why": "Lifestyle changes can help; the diet may be unsuitable for some people, so she should get advice first."
     }
    ],
    "idea": "People with type 2 diabetes should consult a health professional before a very strict low-calorie diet, which may be unsuitable for those using insulin or other diabetes medicines."
   }
  ],
  "cards": [
   {
    "id": "t2d-sglt2",
    "kind": "why",
    "front": "How do SGLT2 inhibitors lower blood glucose?",
    "back": "They let excess glucose pass into the urine.",
    "rows": [
     18
    ],
    "story_step": "Medicines"
   },
   {
    "id": "t2d-glp1",
    "kind": "recall",
    "front": "Who may be offered a GLP1 agonist for type 2 diabetes?",
    "back": "People with obesity whose glucose other treatments cannot lower.",
    "rows": [
     20
    ],
    "story_step": "Medicines"
   },
   {
    "id": "t2d-prediabetes",
    "kind": "recall",
    "front": "What is prediabetes?",
    "back": "Blood glucose above normal but below the diabetes level.",
    "rows": [
     12
    ],
    "story_step": "Diagnosis and prediabetes"
   }
  ]
 },
 "Diverticulitis": {
  "order": "students",
  "questions": [
   {
    "id": "div-nsaid",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Tests and treatment",
    "stem": "A woman with diverticular disease asks if she can take ibuprofen or codeine for her tummy pain.",
    "task": "What is the best advice?",
    "options": [
     {
      "t": "Codeine is fine, but avoid ibuprofen",
      "role": "do not",
      "rows": [
       10
      ],
      "why": "Opioids such as codeine can cause constipation and raise the risk of bowel perforation."
     },
     {
      "t": "Ibuprofen is fine, but avoid codeine",
      "role": "do not",
      "rows": [
       10
      ],
      "why": "NSAIDs such as ibuprofen can cause stomach problems and raise the risk of bowel perforation."
     },
     {
      "t": "Avoid both; paracetamol can be used",
      "role": "key",
      "rows": [
       10,
       8
      ]
     }
    ],
    "idea": "People with diverticular disease should not take NSAIDs or opioids such as codeine; painkillers such as paracetamol can help."
   },
   {
    "id": "div-stages",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Three names, three stages",
    "stem": "A 70-year-old has diverticula seen on a scan done for another reason. He has never had any symptoms.",
    "task": "Which term fits best?",
    "options": [
     {
      "t": "Diverticulitis",
      "role": "elsewhere",
      "rows": [
       5
      ],
      "why": "Diverticulitis is infection or inflammation of the bowel with diverticula, with symptoms such as severe pain and fever."
     },
     {
      "t": "Diverticulosis",
      "role": "key",
      "rows": [
       3
      ]
     },
     {
      "t": "Diverticular disease",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Diverticular disease is diverticula with symptoms, such as lower left tummy pain."
     }
    ],
    "idea": "Diverticulosis is having diverticula that cause no symptoms; most people get some diverticula as they get older."
   },
   {
    "id": "div-sepsis",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Complications and emergencies",
    "stem": "A man with diverticulitis becomes confused, breathes fast and has blotchy skin.",
    "task": "What should happen now?",
    "options": [
     {
      "t": "Call 999 or go to A&E",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "Finish his antibiotics and rest",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "Confusion, blotchy skin and fast breathing could be signs of sepsis, which needs 999 or A&E."
     },
     {
      "t": "Book a GP appointment for next week",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "Signs of sepsis need a 999 call or A&E."
     }
    ],
    "idea": "Confusion, pale or blotchy skin, a very high or low temperature, or fast breathing could be sepsis, which needs 999 or A&E."
   }
  ],
  "cards": [
   {
    "id": "div-diverticula",
    "kind": "recall",
    "front": "What are diverticula?",
    "back": "Small bulges or pouches in the bowel wall.",
    "rows": [
     2
    ],
    "story_step": "Pouches in the bowel wall"
   },
   {
    "id": "div-side",
    "kind": "recall",
    "front": "On which side is the tummy pain of diverticular disease usually felt?",
    "back": "The lower left (occasionally the right).",
    "rows": [
     4
    ],
    "story_step": "Three names, three stages"
   },
   {
    "id": "div-laxative",
    "kind": "recall",
    "front": "Which kind of laxative can help the constipation and diarrhoea of diverticular disease?",
    "back": "Bulk-forming laxatives.",
    "rows": [
     8
    ],
    "story_step": "Tests and treatment"
   },
   {
    "id": "div-antibiotics",
    "kind": "recall",
    "front": "When is diverticulitis treated with antibiotics?",
    "back": "When it is caused by infection.",
    "rows": [
     9
    ],
    "story_step": "Tests and treatment"
   },
   {
    "id": "div-fistula",
    "kind": "recall",
    "front": "In diverticulitis, which organ can a fistula connect the bowel to?",
    "back": "Another organ, such as the bladder.",
    "rows": [
     11
    ],
    "story_step": "Complications and emergencies"
   },
   {
    "id": "div-perforation",
    "kind": "recall",
    "front": "Which complication of diverticulitis can cause peritonitis?",
    "back": "Perforation of the bowel.",
    "rows": [
     11
    ],
    "story_step": "Complications and emergencies"
   }
  ]
 },
 "Eating disorders": {
  "order": "students",
  "questions": [
   {
    "id": "ed-arfid",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "The main types",
    "stem": "A 12-year-old girl is brought to her GP because she has lost weight over the past year. Since choking on a piece of meat a year ago she eats only a few soft foods and refuses many others. She says she has no worries about her weight or body shape and wishes she could eat more normally.",
    "task": "What is the most likely diagnosis?",
    "options": [
     {
      "t": "Bulimia",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Bulimia is losing control over how much is eaten, then taking drastic action to avoid weight gain; she describes neither."
     },
     {
      "t": "OSFED",
      "role": "elsewhere",
      "rows": [
       5,
       6
      ],
      "why": "OSFED is for symptoms that do not exactly fit a specific eating disorder; avoiding foods after choking, without weight or shape beliefs, fits ARFID."
     },
     {
      "t": "ARFID",
      "role": "key",
      "rows": [
       6
      ]
     },
     {
      "t": "Binge eating disorder",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Binge eating disorder is eating large amounts until uncomfortably full; she eats very little."
     },
     {
      "t": "Anorexia nervosa",
      "role": "elsewhere",
      "rows": [
       4,
       6
      ],
      "why": "Anorexia is controlling weight by eating too little or over-exercising; her avoidance is not driven by beliefs about weight or shape."
     }
    ],
    "idea": "ARFID is avoiding certain foods or limiting intake, not driven by beliefs about weight or shape; reasons include an upsetting past experience such as choking."
   },
   {
    "id": "ed-bulimia",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "The main types",
    "stem": "A 19-year-old university student sees her GP with tiredness and dizziness. She admits that several times a week she loses control over how much she eats, and afterwards makes herself sick because she is frightened of gaining weight.",
    "task": "What is the most likely diagnosis?",
    "options": [
     {
      "t": "Anorexia nervosa",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Anorexia is controlling weight by eating too little or over-exercising; she loses control over how much she eats, then acts to avoid weight gain."
     },
     {
      "t": "Binge eating disorder",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Binge eating disorder is eating large amounts until uncomfortably full; drastic action to avoid weight gain afterwards points to bulimia."
     },
     {
      "t": "OSFED",
      "role": "elsewhere",
      "rows": [
       4,
       5
      ],
      "why": "OSFED is for symptoms that do not exactly fit a specific eating disorder; losing control then acting to avoid weight gain fits bulimia."
     },
     {
      "t": "Bulimia",
      "role": "key",
      "rows": [
       4
      ]
     },
     {
      "t": "ARFID",
      "role": "elsewhere",
      "rows": [
       6
      ],
      "why": "ARFID is avoiding foods or limiting intake, not driven by beliefs about weight or shape; her fear of gaining weight drives her actions."
     }
    ],
    "idea": "Bulimia is losing control over how much is eaten, then taking drastic action to avoid weight gain."
   }
  ],
  "cards": [
   {
    "id": "ed-who",
    "kind": "recall",
    "front": "Which age groups do eating disorders mostly affect?",
    "back": "Teenagers and young adults.",
    "rows": [
     3
    ],
    "story_step": "Food as a way to cope"
   },
   {
    "id": "ed-main-treatment",
    "kind": "recall",
    "front": "What does treatment for an eating disorder usually include, whatever the type?",
    "back": "A talking therapy.",
    "rows": [
     12
    ],
    "story_step": "Treatment and recovery"
   },
   {
    "id": "ed-bulimia-selfhelp",
    "kind": "recall",
    "front": "For bulimia or binge eating disorder, what kind of programme may treatment include?",
    "back": "A guided self-help programme.",
    "rows": [
     13
    ],
    "story_step": "Treatment and recovery"
   }
  ]
 },
 "Endometriosis": {
  "order": "students",
  "questions": [
   {
    "id": "endo-delay",
    "kind": "why",
    "answer_first": true,
    "story_step": "Why diagnosis takes time",
    "stem": "A 24-year-old has had painful periods for years and was told it was irritable bowel syndrome. She is now found to have endometriosis.",
    "task": "Why is endometriosis often diagnosed late?",
    "options": [
     {
      "t": "It only starts after the age of forty",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "It is commonly diagnosed from puberty to the menopause."
     },
     {
      "t": "Its symptoms resemble other conditions such as IBS",
      "role": "key",
      "rows": [
       10
      ]
     },
     {
      "t": "A single blood test misses it at first",
      "role": "elsewhere",
      "rows": [
       11,
       12
      ],
      "why": "Laparoscopy can confirm the diagnosis; it takes time because symptoms resemble adenomyosis, fibroids, PID and IBS."
     }
    ],
    "idea": "Diagnosing endometriosis can take a long time because its symptoms resemble adenomyosis, fibroids, pelvic inflammatory disease and irritable bowel syndrome."
   },
   {
    "id": "endo-hormones",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Managing it",
    "stem": "A woman with endometriosis wants a baby soon. She asks whether the combined pill could help her pain.",
    "task": "Which advice fits best?",
    "options": [
     {
      "t": "It will help her to get pregnant much sooner",
      "role": "do not",
      "rows": [
       16,
       15
      ],
      "why": "Hormone treatment for endometriosis is not given to someone trying to get pregnant."
     },
     {
      "t": "It will cure her endometriosis for good",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "There is no cure; treatment helps manage symptoms such as pain."
     },
     {
      "t": "It is not given to someone trying to get pregnant",
      "role": "key",
      "rows": [
       16
      ]
     }
    ],
    "idea": "Hormone treatment for endometriosis is not given to someone trying to get pregnant."
   },
   {
    "id": "endo-laparoscopy",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Why diagnosis takes time",
    "stem": "A GP suspects endometriosis after an examination and an ultrasound that looks normal.",
    "task": "Which test can confirm the diagnosis?",
    "options": [
     {
      "t": "Laparoscopy, a camera through a small cut",
      "role": "key",
      "rows": [
       12
      ]
     },
     {
      "t": "A blood test for endometriosis cells",
      "role": "elsewhere",
      "rows": [
       11,
       12
      ],
      "why": "Blood tests may be done, but laparoscopy can confirm the diagnosis."
     },
     {
      "t": "A urine test at the time of a period",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Laparoscopy, a camera passed through a small cut in the tummy, can confirm the diagnosis."
     }
    ],
    "idea": "Laparoscopy, a camera passed through a small cut in the tummy, can confirm endometriosis, and areas may be removed during it."
   }
  ],
  "cards": [
   {
    "id": "endo-what",
    "kind": "recall",
    "front": "In endometriosis, what grows in other parts of the body?",
    "back": "Cells like those lining the womb.",
    "rows": [
     2
    ],
    "story_step": "Womb-like cells in the wrong place"
   },
   {
    "id": "endo-bleed",
    "kind": "why",
    "front": "Why do patches of endometriosis cause symptoms?",
    "back": "They break down and bleed, but the blood cannot leave the body.",
    "rows": [
     4
    ],
    "story_step": "Womb-like cells in the wrong place"
   },
   {
    "id": "endo-chest",
    "kind": "recall",
    "front": "What can endometriosis in the chest cause someone to cough up?",
    "back": "Blood.",
    "rows": [
     7
    ],
    "story_step": "What it causes"
   },
   {
    "id": "endo-lap-remove",
    "kind": "recall",
    "front": "During a laparoscopy for endometriosis, what may doctors be able to do besides look?",
    "back": "Remove areas of endometriosis.",
    "rows": [
     13
    ],
    "story_step": "Why diagnosis takes time"
   },
   {
    "id": "endo-menopause",
    "kind": "recall",
    "front": "What usually happens to endometriosis symptoms after the menopause?",
    "back": "They usually stop, although they can continue.",
    "rows": [
     19
    ],
    "story_step": "Managing it"
   }
  ]
 },
 "Epilepsy": {
  "order": "students",
  "questions": [
   {
    "id": "ep-sba-pregnant",
    "kind": "next step",
    "story_step": "Pregnancy and valproate",
    "stem": "A 27-year-old woman with epilepsy has been seizure-free for two years on an anti-seizure medicine. She does a home pregnancy test because her period is late, and it is positive. She is worried the medicine could harm the baby and asks her GP what to do.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Switch to valproate, which can be started without a specialist",
      "role": "do not",
      "rows": [
       24,
       15
      ],
      "why": "Valproate must not be prescribed to women able to have children unless the Pregnancy Prevention Programme conditions are followed."
     },
     {
      "t": "Halve the dose of the medicine until she sees her specialist",
      "role": "do not",
      "rows": [
       19,
       13
      ],
      "why": "She should keep taking her medicine as prescribed and contact her specialist team straight away for a treatment review."
     },
     {
      "t": "Replace the medicine with a specialist ketogenic diet",
      "role": "elsewhere",
      "rows": [
       16,
       19
      ],
      "why": "A specialist ketogenic diet is rarely needed; she should continue her medicine and have a specialist review."
     },
     {
      "t": "Stop the medicine now and contact her specialist team",
      "role": "do not",
      "rows": [
       19
      ],
      "why": "She should continue her medicine while her specialist team reviews treatment, not stop it on her own."
     },
     {
      "t": "Keep taking the medicine and contact her specialist team straight away",
      "role": "key",
      "rows": [
       19,
       15
      ]
     }
    ],
    "idea": "A person taking epilepsy medicine who finds out they are pregnant should continue taking their medicine and contact their specialist team straight away for a treatment review."
   },
   {
    "id": "ep-sba-driving",
    "kind": "safety",
    "story_step": "Emergencies and driving",
    "stem": "A 42-year-old delivery driver is brought to the emergency department after collapsing at home with stiffening and shaking of all four limbs, witnessed by his partner. He has never had a seizure before. He is now fully recovered and asks whether he can drive his van to work tomorrow.",
    "task": "What is the most appropriate advice about driving?",
    "options": [
     {
      "t": "Keep driving once an anti-seizure medicine is started",
      "role": "do not",
      "rows": [
       17,
       13
      ],
      "why": "Starting a medicine does not lift the rule: after any seizure he must stop driving and tell the DVLA."
     },
     {
      "t": "Drive only with another adult in the van",
      "role": "do not",
      "rows": [
       17
      ],
      "why": "After any seizure he must stop driving and tell the DVLA; a passenger does not make it safe."
     },
     {
      "t": "Keep driving until a specialist confirms epilepsy",
      "role": "do not",
      "rows": [
       17,
       11
      ],
      "why": "Anyone who has had any seizure must stop driving and tell the DVLA, whether or not epilepsy is later diagnosed."
     },
     {
      "t": "Stop driving and tell the DVLA",
      "role": "key",
      "rows": [
       17
      ]
     },
     {
      "t": "Drive only if his EEG is normal",
      "role": "do not",
      "rows": [
       17,
       10
      ],
      "why": "A normal EEG does not change the rule; after any seizure he must stop driving and tell the DVLA."
     }
    ],
    "idea": "Anyone who has had any seizure must stop driving and tell the DVLA; when they can drive again depends on the seizure type and how recently it happened."
   },
   {
    "id": "ep-sba-status",
    "kind": "tell apart",
    "story_step": "Emergencies and driving",
    "stem": "A 19-year-old man with known epilepsy has a generalised seizure with stiffening and jerking in a shopping centre. The jerking stops, but before he wakes up a second seizure starts, followed by a third. He has not regained consciousness between them.",
    "task": "What is the most likely diagnosis?",
    "options": [
     {
      "t": "Atonic seizure",
      "role": "elsewhere",
      "rows": [
       12,
       18
      ],
      "why": "An atonic seizure is a sudden loss of muscle tone with quick recovery, not repeated seizures without recovery."
     },
     {
      "t": "Status epilepticus",
      "role": "key",
      "rows": [
       18
      ]
     },
     {
      "t": "Febrile seizure",
      "role": "elsewhere",
      "rows": [
       5,
       18
      ],
      "why": "Febrile seizures happen in children with fever and differ from epileptic seizures."
     },
     {
      "t": "Focal seizure",
      "role": "elsewhere",
      "rows": [
       12,
       18
      ],
      "why": "A focal seizure causes unusual feelings, sensations or movements; seizures without recovery between them are status epilepticus."
     },
     {
      "t": "Absence seizure",
      "role": "elsewhere",
      "rows": [
       12,
       18
      ],
      "why": "An absence seizure is a brief loss of awareness; repeated seizures without recovery between them is status epilepticus."
     }
    ],
    "idea": "A prolonged seizure, or several seizures without recovery between them, is status epilepticus and needs urgent treatment to prevent brain damage."
   },
   {
    "id": "ep-sba-valproate",
    "kind": "safety",
    "story_step": "Pregnancy and valproate",
    "stem": "A 17-year-old girl has newly diagnosed epilepsy. Her specialist is considering valproate. She is not pregnant and is not planning a pregnancy.",
    "task": "What must happen before valproate can be prescribed for her?",
    "options": [
     {
      "t": "The Pregnancy Prevention Programme conditions are followed",
      "role": "key",
      "rows": [
       24
      ]
     },
     {
      "t": "A trial of a specialist ketogenic diet has failed",
      "role": "elsewhere",
      "rows": [
       16,
       24
      ],
      "why": "A ketogenic diet is rarely needed; the condition for valproate is the Pregnancy Prevention Programme."
     },
     {
      "t": "Vagus nerve stimulation has been tried first",
      "role": "elsewhere",
      "rows": [
       16,
       24
      ],
      "why": "Vagus nerve stimulation is rarely needed; the condition for valproate is the Pregnancy Prevention Programme."
     },
     {
      "t": "Genetic testing shows the cause of her epilepsy",
      "role": "elsewhere",
      "rows": [
       10,
       24
      ],
      "why": "Genetic tests can be part of seizure investigation, but valproate needs the Pregnancy Prevention Programme conditions to be followed."
     },
     {
      "t": "An MRI scan of her brain is reported as normal",
      "role": "elsewhere",
      "rows": [
       10,
       24
      ],
      "why": "Brain imaging can be part of seizure investigation, but it is not the condition for prescribing valproate."
     }
    ],
    "idea": "Women or girls able to have children must not be prescribed valproate unless the Pregnancy Prevention Programme conditions are followed."
   },
   {
    "id": "ep-sba-absence",
    "kind": "tell apart",
    "story_step": "What a seizure looks like",
    "stem": "An 8-year-old girl is brought to her GP because her teacher has noticed brief episodes in class when she stops talking and stares, does not respond to her name, then carries on as if nothing happened. She does not fall or shake, and she has had no fever.",
    "task": "What is the most likely type of seizure?",
    "options": [
     {
      "t": "Atonic seizure",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Atonic seizures cause a sudden loss of muscle tone and possible falls, not brief staring."
     },
     {
      "t": "Focal seizure",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Focal seizures cause unusual feelings, sensations or movements; brief loss of awareness alone fits an absence."
     },
     {
      "t": "Absence seizure",
      "role": "key",
      "rows": [
       12
      ]
     },
     {
      "t": "Febrile seizure",
      "role": "elsewhere",
      "rows": [
       5
      ],
      "why": "Febrile seizures occur in children with fever, and she has had none."
     },
     {
      "t": "Tonic-clonic seizure",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Tonic-clonic seizures cause unconsciousness with stiffness and shaking, which she does not have."
     }
    ],
    "idea": "Absence seizures cause a brief loss of awareness."
   }
  ],
  "cards": [
   {
    "id": "ep-status",
    "kind": "recall",
    "front": "What is a prolonged seizure, or several seizures without recovery between them, called?",
    "back": "Status epilepticus.",
    "rows": [
     18
    ],
    "story_step": "Emergencies and driving"
   },
   {
    "id": "ep-driving",
    "kind": "recall",
    "front": "What must anyone who has had a seizure do about driving?",
    "back": "Stop driving and tell the DVLA.",
    "rows": [
     17
    ],
    "story_step": "Emergencies and driving"
   },
   {
    "id": "ep-pregnant",
    "kind": "trap",
    "front": "What should a person taking epilepsy medicine do if they find out they are pregnant?",
    "back": "Keep taking it and contact their specialist team straight away.",
    "rows": [
     19
    ],
    "story_step": "Pregnancy and valproate"
   },
   {
    "id": "ep-valproate",
    "kind": "recall",
    "front": "Which programme's conditions must be followed before valproate is prescribed to a woman or girl able to have children?",
    "back": "The Pregnancy Prevention Programme.",
    "rows": [
     24
    ],
    "story_step": "Pregnancy and valproate"
   },
   {
    "id": "ep-diagnosis",
    "kind": "why",
    "front": "When is epilepsy usually diagnosed, given a seizure can have other causes?",
    "back": "After more than one seizure, or when tests show a risk of further seizures.",
    "rows": [
     11
    ],
    "story_step": "Not every seizure is epilepsy"
   },
   {
    "id": "ep-absence",
    "kind": "recall",
    "front": "Which seizure type causes a brief loss of awareness?",
    "back": "Absence seizure.",
    "rows": [
     12
    ],
    "story_step": "What a seizure looks like"
   }
  ]
 },
 "Febrile seizure": {
  "order": "students",
  "questions": [
   {
    "id": "fs-sba-cooling",
    "kind": "safety",
    "story_step": "What to do",
    "stem": "An 18-month-old boy with a cold and a high temperature suddenly goes stiff and starts jerking all four limbs at home. His father has called for help and asks what he should do while waiting.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Keep him safe without moving or restraining him",
      "role": "key",
      "rows": [
       7
      ]
     },
     {
      "t": "Drive him straight to A&E",
      "role": "do not",
      "rows": [
       6
      ],
      "why": "A child still seizing needs a 999 call; do not drive to A&E yourself."
     },
     {
      "t": "Hold his arms and legs still",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Carers should not move or restrain the child."
     },
     {
      "t": "Put something in his mouth to protect his tongue",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Nothing should be put in the child's mouth."
     },
     {
      "t": "Undress him and sponge him with cold water",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Carers should not try to cool the child by undressing or sponging with cold water."
     }
    ],
    "idea": "While waiting for help during a febrile seizure, keep the child safe and do not move or restrain them, put anything in their mouth, or try to cool them."
   },
   {
    "id": "fs-sba-epilepsy",
    "kind": "why",
    "story_step": "Afterwards",
    "stem": "A 2-year-old girl had her first febrile seizure during a chest infection. She has recovered fully. Her mother asks whether this means her daughter has epilepsy.",
    "task": "What is the most accurate explanation?",
    "options": [
     {
      "t": "Febrile seizures are an early form of epilepsy",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Febrile seizures differ from epilepsy."
     },
     {
      "t": "A CT scan is needed to rule out a brain cause",
      "role": "elsewhere",
      "rows": [
       16,
       9
      ],
      "why": "In one study a positive CT was rare in children with a normal examination; tests are guided by the cause of the fever."
     },
     {
      "t": "Febrile seizures can be prevented by treating every fever",
      "role": "do not",
      "rows": [
       12
      ],
      "why": "Febrile seizures cannot be prevented."
     },
     {
      "t": "Febrile seizures differ from epilepsy, and later epilepsy is rare",
      "role": "key",
      "rows": [
       13
      ]
     },
     {
      "t": "She will need a medicine to stop further seizures",
      "role": "elsewhere",
      "rows": [
       11,
       8
      ],
      "why": "Most febrile seizures need no treatment; a medicine is prescribed only very rarely, for repeated seizures."
     }
    ],
    "idea": "Febrile seizures differ from epilepsy; the chance of later epilepsy is slightly higher but remains rare."
   },
   {
    "id": "fs-sba-first",
    "kind": "next step",
    "story_step": "In hospital",
    "stem": "A 14-month-old girl had a seizure lasting about a minute at home while she had a fever. She is now awake, a little sleepy and irritable. Her parents have brought her to the emergency department. This is her first seizure.",
    "task": "What is the most appropriate next step?",
    "options": [
     {
      "t": "An urgent CT scan of her head",
      "role": "elsewhere",
      "rows": [
       16,
       8
      ],
      "why": "In one study a positive CT was rare in children with febrile seizures and a normal examination; she needs hospital assessment."
     },
     {
      "t": "Send home without any assessment",
      "role": "do not",
      "rows": [
       8,
       2
      ],
      "why": "After a first febrile seizure the child needs hospital assessment, and a child who has a seizure should still get medical help."
     },
     {
      "t": "Undress her and sponge her with cold water",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Cooling by undressing or sponging is advised against."
     },
     {
      "t": "Start a regular anti-seizure medicine",
      "role": "do not",
      "rows": [
       8,
       11
      ],
      "why": "Most febrile seizures need no treatment; a seizure medicine is prescribed only very rarely, for repeated seizures."
     },
     {
      "t": "Hospital assessment, with a possible brief stay",
      "role": "key",
      "rows": [
       8
      ]
     }
    ],
    "idea": "Most febrile seizures do not need treatment, but after a first febrile seizure the child needs hospital assessment and may need a brief stay."
   }
  ],
  "cards": [
   {
    "id": "fs-first",
    "kind": "recall",
    "front": "What does a child need after a first febrile seizure?",
    "back": "Hospital assessment, and possibly a brief stay.",
    "rows": [
     8
    ],
    "story_step": "In hospital"
   },
   {
    "id": "fs-threshold",
    "kind": "why",
    "front": "Why do some young children have seizures with fever?",
    "back": "They have a lower threshold for convulsions.",
    "rows": [
     14
    ],
    "story_step": "Fever and a lower threshold"
   }
  ]
 },
 "Gestational diabetes": {
  "order": "students",
  "questions": [
   {
    "id": "gdm-sba-next",
    "kind": "next step",
    "story_step": "Lowering blood sugar",
    "stem": "A 32-year-old woman at 28 weeks of pregnancy was diagnosed with gestational diabetes two weeks ago. She has changed her diet and walks daily, but her home blood sugar readings remain above target.",
    "task": "What is the most appropriate next step?",
    "options": [
     {
      "t": "Stop checking her blood sugar at home",
      "role": "do not",
      "rows": [
       15
      ],
      "why": "A testing kit is given so treatment can be monitored."
     },
     {
      "t": "Add tablets or insulin injections",
      "role": "key",
      "rows": [
       16,
       15
      ]
     },
     {
      "t": "Stop the daily walks, as they have not worked",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "Activity still helps lower blood sugar; when diet and activity are not enough, tablets or insulin are added."
     },
     {
      "t": "Wait until after the birth, when it goes away",
      "role": "do not",
      "rows": [
       15,
       18
      ],
      "why": "It usually goes away after birth, but controlling blood sugar now lowers the chance of pregnancy problems."
     },
     {
      "t": "Refer to a diabetes pre-conception clinic",
      "role": "elsewhere",
      "rows": [
       21,
       16
      ],
      "why": "That clinic is for women with diabetes planning a future pregnancy; she needs tablets or insulin now."
     }
    ],
    "idea": "Blood sugar in gestational diabetes may be lowered by diet and activity, with tablets or insulin injections if these are not enough."
   },
   {
    "id": "gdm-sba-after",
    "kind": "next step",
    "story_step": "After the birth",
    "stem": "A 35-year-old woman had gestational diabetes in her first pregnancy two years ago. Her blood sugar was normal after the birth. She now plans to try for another baby.",
    "task": "What is the most appropriate step before she tries to conceive?",
    "options": [
     {
      "t": "Stop all exercise until she is pregnant",
      "role": "do not",
      "rows": [
       16,
       21
      ],
      "why": "Activity helps lower blood sugar; she needs a diabetes check before pregnancy."
     },
     {
      "t": "No checks are needed because it went away",
      "role": "do not",
      "rows": [
       18,
       21
      ],
      "why": "It usually goes away, but she is more likely to get it again and to develop type 2 diabetes, so she should be checked."
     },
     {
      "t": "Get checked for diabetes by her GP",
      "role": "key",
      "rows": [
       21,
       18
      ]
     },
     {
      "t": "Wait for symptoms such as thirst",
      "role": "do not",
      "rows": [
       7,
       21
      ],
      "why": "Gestational diabetes usually causes no symptoms; she should be checked before pregnancy."
     },
     {
      "t": "Start insulin injections now",
      "role": "do not",
      "rows": [
       21,
       16
      ],
      "why": "She first needs checking for diabetes; insulin is for high blood sugar that diet and activity do not control."
     }
    ],
    "idea": "Women who had gestational diabetes and plan another pregnancy should get checked for diabetes by their GP, and anyone with diabetes should be referred to a pre-conception clinic."
   }
  ],
  "cards": [
   {
    "id": "gdm-found",
    "kind": "recall",
    "front": "How are most cases of gestational diabetes found?",
    "back": "By testing blood sugar at screening.",
    "rows": [
     7
    ],
    "story_step": "Usually no symptoms"
   },
   {
    "id": "gdm-next",
    "kind": "recall",
    "front": "What should women who had gestational diabetes do before planning another pregnancy?",
    "back": "Get checked for diabetes by their GP.",
    "rows": [
     21
    ],
    "story_step": "After the birth"
   }
  ]
 },
 "Giant cell arteritis": {
  "order": "students",
  "questions": [
   {
    "id": "gca-steroids-before",
    "kind": "why",
    "answer_first": true,
    "story_step": "Treat before you're sure",
    "stem": "A man with suspected temporal arteritis is started on prednisolone before his biopsy result is back. He asks why they did not wait.",
    "task": "Which explanation is most accurate?",
    "options": [
     {
      "t": "Untreated, it risks loss of vision",
      "role": "key",
      "rows": [
       10
      ]
     },
     {
      "t": "Steroids make the biopsy more accurate",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Steroids are started before diagnosis is confirmed because of the risk of vision loss if it is not treated quickly."
     },
     {
      "t": "Steroids are only needed for one week",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Treatment has a high dose for a few weeks, then a lower dose over a longer time, possibly several years."
     }
    ],
    "idea": "Steroids, usually prednisolone, are started before the diagnosis is confirmed because of the risk of vision loss if it is not treated quickly."
   },
   {
    "id": "gca-vision",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Why can't it wait?",
    "stem": "A woman being assessed for temporal arteritis mentions she has had double vision since yesterday.",
    "task": "Who should see her, and when?",
    "options": [
     {
      "t": "Her GP at the next routine review",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "Vision problems in suspected temporal arteritis need a same-day hospital eye appointment."
     },
     {
      "t": "An optician within the next month",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "With vision problems she should have a same-day appointment with an ophthalmologist in a hospital eye department."
     },
     {
      "t": "An ophthalmologist in hospital, the same day",
      "role": "key",
      "rows": [
       9
      ]
     }
    ],
    "idea": "Someone being assessed for temporal arteritis who has vision problems should be seen the same day by an ophthalmologist in a hospital eye department."
   },
   {
    "id": "gca-stopping",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Staying safe on steroids",
    "stem": "A man on prednisolone for temporal arteritis feels well and wants to stop his tablets today.",
    "task": "What is the best advice?",
    "options": [
     {
      "t": "Stop today, as he feels well",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Stopping a course of steroids suddenly could make him very ill."
     },
     {
      "t": "Don't stop suddenly unless a doctor says so",
      "role": "key",
      "rows": [
       13
      ]
     },
     {
      "t": "Halve the dose each day until he stops",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "The course should not be stopped unless a doctor says so."
     }
    ],
    "idea": "A course of steroids for temporal arteritis should not be stopped suddenly unless a doctor says so, because stopping could make the person very ill."
   }
  ],
  "cards": [
   {
    "id": "gca-what",
    "kind": "recall",
    "front": "Giant cell arteritis is inflammation of which blood vessels?",
    "back": "Arteries, especially those at the temples.",
    "rows": [
     2
    ],
    "story_step": "What is inflamed?"
   },
   {
    "id": "gca-pmr",
    "kind": "recall",
    "front": "Which condition, with pain and stiffness around the shoulders, neck and hips, also develops in some people with temporal arteritis?",
    "back": "Polymyalgia rheumatica.",
    "rows": [
     5
    ],
    "story_step": "How does it show?"
   },
   {
    "id": "gca-risks",
    "kind": "why",
    "front": "Without quick treatment, which two serious problems can temporal arteritis lead to?",
    "back": "Stroke and blindness.",
    "rows": [
     6
    ],
    "story_step": "Why can't it wait?"
   },
   {
    "id": "gca-biopsy",
    "kind": "recall",
    "front": "Which biopsy may be done to look for signs of temporal arteritis?",
    "back": "A temporal artery biopsy, under local anaesthetic.",
    "rows": [
     8
    ],
    "story_step": "Then look for proof"
   },
   {
    "id": "gca-steroid",
    "kind": "recall",
    "front": "Which steroid medicine is usually used to treat temporal arteritis?",
    "back": "Prednisolone.",
    "rows": [
     10
    ],
    "story_step": "Treat before you're sure"
   },
   {
    "id": "gca-ppi",
    "kind": "why",
    "front": "Why may a proton pump inhibitor be given with prednisolone for temporal arteritis?",
    "back": "To lower the risk of indigestion or a stomach ulcer from prednisolone.",
    "rows": [
     14
    ],
    "story_step": "Staying safe on steroids"
   },
   {
    "id": "gca-bisphosphonate",
    "kind": "why",
    "front": "Why may a bisphosphonate be given to someone on prednisolone for temporal arteritis?",
    "back": "To lower the risk of osteoporosis.",
    "rows": [
     15
    ],
    "story_step": "Staying safe on steroids"
   }
  ]
 },
 "Gonorrhoea": {
  "order": "students",
  "questions": [
   {
    "id": "gon-urgent",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Symptoms depend on where it is",
    "stem": "A man who may have gonorrhoea now has a fever, a swollen painful knee and a blotchy rash.",
    "task": "What should he do?",
    "options": [
     {
      "t": "Urgent GP appointment or NHS 111",
      "role": "key",
      "rows": [
       7
      ]
     },
     {
      "t": "Take ibuprofen and rest the knee",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "These symptoms with possible gonorrhoea need urgent help."
     },
     {
      "t": "Wait for his routine sexual health appointment",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Fever, joint pain or swelling, or a rash can signal a more serious infection and need an urgent GP appointment or NHS 111."
     }
    ],
    "idea": "With possible gonorrhoea, eye symptoms, fever, joint pain or swelling, or a rash need an urgent GP appointment or NHS 111, as they can signal a more serious infection."
   },
   {
    "id": "gon-retest",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Test, treat, test again",
    "stem": "A woman had a single dose of antibiotics for gonorrhoea today. She feels better already.",
    "task": "What should happen next?",
    "options": [
     {
      "t": "No more tests are needed after one dose",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "She needs to return about a week later to check the infection has gone."
     },
     {
      "t": "Return about a week later to be tested again",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Repeat the antibiotics every day for a month",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Gonorrhoea is treated with a single dose of antibiotics."
     }
    ],
    "idea": "After treatment for gonorrhoea, a person needs to return about a week later to be tested again to check the infection has gone."
   },
   {
    "id": "gon-partners",
    "kind": "why",
    "answer_first": true,
    "story_step": "Test, treat, test again",
    "stem": "A man with gonorrhoea is worried about telling his recent partners.",
    "task": "Which statement is most accurate?",
    "options": [
     {
      "t": "Partners only need testing if they have symptoms",
      "role": "do not",
      "rows": [
       12,
       3
      ],
      "why": "Current and recent sexual partners need testing; not everyone with gonorrhoea gets symptoms."
     },
     {
      "t": "He must tell each partner himself",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "A sexual health clinic can help him contact them, or contact them itself, without naming him."
     },
     {
      "t": "A clinic can contact partners without naming him",
      "role": "key",
      "rows": [
       12
      ]
     }
    ],
    "idea": "Current and recent partners need testing; a sexual health clinic can contact them without naming the patient."
   }
  ],
  "cards": [
   {
    "id": "gon-symptoms-vagina",
    "kind": "recall",
    "front": "What colour of vaginal discharge may gonorrhoea cause?",
    "back": "Yellow or greenish.",
    "rows": [
     4
    ],
    "story_step": "Symptoms depend on where it is"
   },
   {
    "id": "gon-dose",
    "kind": "recall",
    "front": "How many doses of antibiotics treat gonorrhoea?",
    "back": "A single dose, by injection or tablets.",
    "rows": [
     10
    ],
    "story_step": "Test, treat, test again"
   },
   {
    "id": "gon-before-results",
    "kind": "recall",
    "front": "When can gonorrhoea treatment start, relative to the test results?",
    "back": "Before the results are back.",
    "rows": [
     10
    ],
    "story_step": "Test, treat, test again"
   },
   {
    "id": "gon-conjunctivitis",
    "kind": "why",
    "front": "How does gonococcal conjunctivitis happen?",
    "back": "From touching the eyes after touching infected genital fluid.",
    "rows": [
     14
    ],
    "story_step": "If it is not treated"
   }
  ]
 },
 "Gout": {
  "order": "students",
  "questions": [
   {
    "id": "gout-sba-flare",
    "kind": "next step",
    "story_step": "Treatment and prevention",
    "stem": "A 58-year-old man wakes with sudden severe pain in his right big toe. The joint is hot, swollen and red. He has no fever, feels otherwise well and can eat normally. He has had a similar episode before.",
    "task": "What is the most appropriate first treatment for this flare?",
    "options": [
     {
      "t": "Wait until the pain settles before treating",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Treatment should be sought immediately as a flare starts."
     },
     {
      "t": "Start uric acid-lowering medication alone",
      "role": "elsewhere",
      "rows": [
       9,
       8
      ],
      "why": "Uric acid-lowering medication is for frequent attacks or high uric acid, not to treat a flare."
     },
     {
      "t": "Avoid sugary snacks alone",
      "role": "elsewhere",
      "rows": [
       14,
       8
      ],
      "why": "Healthy choices may reduce later attacks, but the flare itself is treated with an NSAID."
     },
     {
      "t": "Steroid tablets straight away",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Steroid tablets or an injection are offered if pain and swelling do not improve with an NSAID."
     },
     {
      "t": "An NSAID such as ibuprofen",
      "role": "key",
      "rows": [
       8,
       3
      ]
     }
    ],
    "idea": "Gout flares are usually treated with an NSAID such as ibuprofen; steroid tablets or an injection may be offered if pain and swelling do not improve."
   },
   {
    "id": "gout-sba-ult",
    "kind": "safety",
    "story_step": "Treatment and prevention",
    "stem": "A 62-year-old man with gout started uric acid-lowering medication after several flares in a year. Three months later he has had no flares and feels well. He asks whether he can stop the tablets now.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Stop them now that he is well",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "Uric acid-lowering medication should be taken regularly even when symptoms resolve."
     },
     {
      "t": "Take them only during a flare",
      "role": "do not",
      "rows": [
       9,
       8
      ],
      "why": "Flares are treated with an NSAID; uric acid-lowering medication is taken regularly."
     },
     {
      "t": "Keep taking them regularly",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Switch to ibuprofen every day",
      "role": "do not",
      "rows": [
       8,
       9
      ],
      "why": "Ibuprofen treats flares; it does not replace regular uric acid-lowering medication."
     },
     {
      "t": "Halve the dose now he is well",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "Uric acid-lowering medication should be taken regularly even when symptoms resolve."
     }
    ],
    "idea": "Frequent attacks or high uric acid may need uric acid-lowering medication, which should be taken regularly even when symptoms go."
   },
   {
    "id": "gout-sba-infection",
    "kind": "safety",
    "story_step": "A gout flare",
    "stem": "A 70-year-old woman has had a hot, swollen, painful knee for a day. The pain is getting worse, she feels hot and shivery, and she cannot eat because she feels sick.",
    "task": "What is the most important concern?",
    "options": [
     {
      "t": "A typical gout flare",
      "role": "elsewhere",
      "rows": [
       3,
       5
      ],
      "why": "Gout causes a hot swollen joint, but worsening pain, shivers and not eating can mean a joint infection."
     },
     {
      "t": "Kidney stones from high uric acid",
      "role": "elsewhere",
      "rows": [
       15,
       5
      ],
      "why": "Kidney stones are a long-term complication; her picture suggests a joint infection."
     },
     {
      "t": "Tophi from long-term gout",
      "role": "elsewhere",
      "rows": [
       15,
       5
      ],
      "why": "Tophi are hard lumps from repeated untreated attacks, not an acute illness with shivers."
     },
     {
      "t": "A joint infection needing urgent care",
      "role": "key",
      "rows": [
       5
      ]
     },
     {
      "t": "Osteoarthritis of the knee",
      "role": "elsewhere",
      "rows": [
       12,
       5
      ],
      "why": "Osteoarthritis is a gout risk factor, but fever and feeling very unwell suggest infection."
     }
    ],
    "idea": "With sudden joint pain and swelling, worsening pain, a very high temperature, shivers or not eating can mean a joint infection that needs urgent care."
   }
  ],
  "cards": [
   {
    "id": "gout-cause",
    "kind": "why",
    "front": "What causes gout?",
    "back": "Excess uric acid in the blood, which can form crystals around joints.",
    "rows": [
     11
    ],
    "story_step": "Uric acid crystals"
   },
   {
    "id": "gout-toe",
    "kind": "recall",
    "front": "Which joint does gout usually affect?",
    "back": "The big toe.",
    "rows": [
     3
    ],
    "story_step": "A gout flare"
   },
   {
    "id": "gout-tophi",
    "kind": "recall",
    "front": "What are the hard lumps from long-term untreated gout called?",
    "back": "Tophi.",
    "rows": [
     15
    ],
    "story_step": "Long-term damage"
   },
   {
    "id": "gout-steroid",
    "kind": "recall",
    "front": "What may be offered if a gout flare does not improve with an NSAID?",
    "back": "Steroid tablets or an injection.",
    "rows": [
     8
    ],
    "story_step": "Treatment and prevention"
   }
  ]
 },
 "Haemorrhoids": {
  "order": "students",
  "questions": [
   {
    "id": "piles-999",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When to get help",
    "stem": "A man with known piles is passing a lot of blood with large clots, and the bleeding will not stop.",
    "task": "What should he do?",
    "options": [
     {
      "t": "Ask a pharmacist for a cream",
      "role": "do not",
      "rows": [
       9,
       6
      ],
      "why": "Creams ease pain, itching and swelling; heavy bleeding that will not stop needs A&E or 999."
     },
     {
      "t": "Book a non-urgent GP appointment",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "Bleeding that will not stop, a lot of blood or large clots need A&E or 999."
     },
     {
      "t": "Go to A&E or call 999",
      "role": "key",
      "rows": [
       9
      ]
     }
    ],
    "idea": "With piles, bleeding that will not stop, a lot of blood or large clots, or severe pain need A&E or 999."
   },
   {
    "id": "piles-ibuprofen",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Home care first",
    "stem": "A woman with bleeding piles asks which painkiller to avoid.",
    "task": "Which advice fits best?",
    "options": [
     {
      "t": "Take ibuprofen, as it helps bleeding stop",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "People should not take ibuprofen if piles are bleeding."
     },
     {
      "t": "Avoid ibuprofen while piles are bleeding",
      "role": "key",
      "rows": [
       5
      ]
     },
     {
      "t": "Codeine is the best choice for piles",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Codeine can cause constipation, so people with piles should not take it."
     }
    ],
    "idea": "People with piles should not take ibuprofen if piles are bleeding, or codeine, which can cause constipation."
   },
   {
    "id": "piles-urgent",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When to get help",
    "stem": "A man with piles has painless bleeding from his bottom. He has no fever and the bleeding has stopped.",
    "task": "What is the most fitting next step?",
    "options": [
     {
      "t": "Urgent GP appointment or NHS 111",
      "role": "key",
      "rows": [
       8
      ]
     },
     {
      "t": "Call 999 straight away",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "999 or A&E is for bleeding that will not stop, a lot of blood or large clots, or severe pain."
     },
     {
      "t": "Nothing, as painless bleeding is harmless",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "Painless bleeding from the bottom needs an urgent GP appointment or NHS 111."
     }
    ],
    "idea": "With piles, painless bleeding from the bottom, pus leaking, or a high temperature and feeling unwell need an urgent GP appointment or NHS 111."
   }
  ],
  "cards": [
   {
    "id": "piles-what",
    "kind": "recall",
    "front": "What are piles (haemorrhoids)?",
    "back": "Swollen blood vessels inside and around the anus.",
    "rows": [
     2,
     3
    ],
    "story_step": "Swollen blood vessels"
   },
   {
    "id": "piles-blood",
    "kind": "recall",
    "front": "What colour is the blood typically seen after a bowel movement with piles?",
    "back": "Bright red.",
    "rows": [
     4
    ],
    "story_step": "What it feels like"
   },
   {
    "id": "piles-codeine",
    "kind": "why",
    "front": "Why should people with piles avoid codeine painkillers?",
    "back": "Codeine can cause constipation.",
    "rows": [
     5
    ],
    "story_step": "Home care first"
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
      "t": "Call 999 for an ambulance",
      "role": "key",
      "rows": [
       16
      ]
     },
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
      "t": "Wait and raise it at a cardiac rehabilitation class",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Cardiac rehabilitation is offered to everyone with heart failure, but new breathlessness lying down and sudden weight gain need urgent advice."
     },
     {
      "t": "Ask for an urgent GP appointment or contact NHS 111",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "Call 999 for an ambulance",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "999 is for severe breathing difficulty (gasping, choking or being unable to speak), pale, blue or grey lips or skin, or passing out."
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
      "t": "A heart that has stopped pumping altogether",
      "role": "do not",
      "rows": [
       2
      ],
      "why": "Heart failure means the heart cannot pump blood properly, not that it has stopped."
     },
     {
      "t": "Heart failure with reduced ejection fraction",
      "role": "key",
      "rows": [
       20
      ]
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
      "t": "It does not rule out this kind of heart failure",
      "role": "key",
      "rows": [
       24
      ]
     },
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
      "t": "A pacemaker or defibrillator fitted straight away",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "A pacemaker or defibrillator may be fitted later to control heart rate or correct an irregular beat, not as the first step."
     },
     {
      "t": "Heart and lung tests, and a cardiologist referral",
      "role": "key",
      "rows": [
       7,
       8
      ]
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
      "t": "Candesartan",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Candesartan widens blood vessels so the heart does less work pumping."
     },
     {
      "t": "Furosemide",
      "role": "key",
      "rows": [
       11
      ]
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
      "t": "Heart failure is cured in most people if treatment starts early, so long-term follow-up is rarely needed",
      "role": "do not",
      "rows": [
       10
      ],
      "why": "Heart failure currently has no cure; treatment eases symptoms and helps prevent it getting worse."
     },
     {
      "t": "His heart is not pumping properly; there is no cure, but treatment can keep it stable for years",
      "role": "key",
      "rows": [
       2,
       17
      ]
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
      "t": "Surgery to replace a heart valve",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Valve surgery may be needed only when valves are damaged."
     },
     {
      "t": "Cardiac rehabilitation",
      "role": "key",
      "rows": [
       14
      ]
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
      "t": "Congestion and low output starve the kidneys; failing kidneys retain salt and fluid",
      "role": "key",
      "rows": [
       25
      ]
     },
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
     }
    ],
    "idea": "Heart failure can harm the kidneys through raised venous pressure and low output; kidney dysfunction worsens heart failure through sodium and fluid retention, inflammation, anaemia and neurohormones."
   },
   {
    "id": "hf-sba-type",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Why it happens",
    "stem": "A 78-year-old woman with obesity and chronic kidney disease has had increasing breathlessness on exertion and ankle swelling for 4 months. Echocardiography shows a normal ejection fraction with diastolic dysfunction.",
    "task": "What is the most likely diagnosis?",
    "options": [
     {
      "t": "Heart failure with reduced ejection fraction",
      "role": "elsewhere",
      "rows": [
       20
      ],
      "why": "Reduced-ejection-fraction heart failure is predominantly systolic dysfunction from direct cardiac damage."
     },
     {
      "t": "Heart failure with preserved ejection fraction",
      "role": "key",
      "rows": [
       19
      ]
     },
     {
      "t": "Chronic kidney disease alone",
      "role": "elsewhere",
      "rows": [
       25,
       19
      ],
      "why": "Kidney disease can worsen heart failure, but diastolic dysfunction with breathlessness and oedema is heart failure itself."
     },
     {
      "t": "Chronic Chagas cardiomyopathy",
      "role": "elsewhere",
      "rows": [
       28
      ],
      "why": "Chagas disease is endemic to continental Latin America, which nothing in her history suggests."
     },
     {
      "t": "Normal physiological ageing",
      "role": "elsewhere",
      "rows": [
       23,
       19
      ],
      "why": "Reduced exercise tolerance can reflect ageing, but diastolic dysfunction with obesity and kidney disease fits preserved-ejection-fraction heart failure."
     }
    ],
    "idea": "Heart failure with preserved ejection fraction is mainly diastolic dysfunction and often results from comorbidities such as obesity, chronic kidney disease or COPD."
   },
   {
    "id": "hf-sba-bnp",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Tests",
    "stem": "An 81-year-old man has breathlessness and ankle swelling. Echocardiography suggests heart failure with preserved ejection fraction. His NT-proBNP comes back below the usual diagnostic threshold.",
    "task": "How should the NT-proBNP result be interpreted?",
    "options": [
     {
      "t": "It suggests reduced ejection fraction instead",
      "role": "elsewhere",
      "rows": [
       24,
       20
      ],
      "why": "A low BNP is a known limitation in preserved-EF heart failure; reduced EF is systolic dysfunction from cardiac damage."
     },
     {
      "t": "It shows the BNP came from the atria",
      "role": "elsewhere",
      "rows": [
       22
      ],
      "why": "BNP is produced primarily by ventricular cardiomyocytes."
     },
     {
      "t": "It does not exclude preserved-EF heart failure",
      "role": "key",
      "rows": [
       24
      ]
     },
     {
      "t": "It excludes heart failure as the cause",
      "role": "do not",
      "rows": [
       24
      ],
      "why": "Up to one-third of outpatients with preserved-ejection-fraction heart failure may have BNP below typical thresholds."
     },
     {
      "t": "It means his heart failure is already cured",
      "role": "do not",
      "rows": [
       17
      ],
      "why": "Heart failure currently has no cure."
     }
    ],
    "idea": "Up to one-third of outpatients with preserved-ejection-fraction heart failure may have BNP below typical diagnostic thresholds."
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
   }
  ]
 },
 "Hernia": {
  "order": "students",
  "questions": [
   {
    "id": "hernia-sba-strangulation",
    "kind": "safety",
    "story_step": "When to get help",
    "stem": "A 64-year-old man has had a small lump in his groin for months that goes away when he lies down. Since this morning the lump has become painful, his tummy is bloated and he has vomited twice.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Get urgent help from NHS 111",
      "role": "key",
      "rows": [
       11,
       8
      ]
     },
     {
      "t": "Book a routine GP appointment",
      "role": "do not",
      "rows": [
       10,
       11
      ],
      "why": "A routine GP visit suits an uncomplicated hernia; pain, bloating and vomiting need urgent help."
     },
     {
      "t": "Wait, as hernias can improve on their own",
      "role": "do not",
      "rows": [
       3,
       11
      ],
      "why": "Some hernias improve, but pain, bloating and vomiting need urgent help."
     },
     {
      "t": "Take indigestion medicine",
      "role": "elsewhere",
      "rows": [
       12,
       11
      ],
      "why": "Indigestion medicine is for hiatus hernia; his symptoms suggest strangulation."
     },
     {
      "t": "Try to lose weight before surgery",
      "role": "do not",
      "rows": [
       12,
       11
      ],
      "why": "Weight loss is part of hernia treatment, but these symptoms need urgent help."
     }
    ],
    "idea": "Pain in or around a hernia can be a sign of strangulation; pain, a bloated tummy, nausea or vomiting need urgent help from NHS 111."
   },
   {
    "id": "hernia-sba-type",
    "kind": "tell apart",
    "story_step": "A gap in the muscle",
    "stem": "A 52-year-old woman has a lump in her upper thigh, just below the groin crease. It gets bigger when she coughs and she has a heavy, dragging feeling in her leg.",
    "task": "What type of hernia is this most likely to be?",
    "options": [
     {
      "t": "Umbilical hernia",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "An umbilical hernia is under or near the belly button."
     },
     {
      "t": "Femoral hernia",
      "role": "key",
      "rows": [
       4,
       7
      ]
     },
     {
      "t": "Stoma hernia",
      "role": "elsewhere",
      "rows": [
       5
      ],
      "why": "A stoma hernia is under or near a stoma."
     },
     {
      "t": "Hiatus hernia",
      "role": "elsewhere",
      "rows": [
       4,
       7
      ],
      "why": "A hiatus hernia is in the chest and can cause heartburn or reflux."
     },
     {
      "t": "Lumbar hernia",
      "role": "elsewhere",
      "rows": [
       5
      ],
      "why": "A lumbar hernia is in or near the spine."
     }
    ],
    "idea": "A femoral hernia is in the upper thigh near the groin, and a femoral or inguinal hernia can cause a heavy, dragging feeling in the leg."
   },
   {
    "id": "hernia-sba-large",
    "kind": "why",
    "story_step": "Symptoms",
    "stem": "A 75-year-old man has a large bulge in his tummy that has been there for years. It looks uncomfortable, but he says it does not hurt.",
    "task": "What best explains why his large hernia is painless?",
    "options": [
     {
      "t": "It is strangulated",
      "role": "do not",
      "rows": [
       8,
       9
      ],
      "why": "Strangulation causes pain, usually in smaller hernias."
     },
     {
      "t": "It is a hiatus hernia in the chest",
      "role": "do not",
      "rows": [
       7,
       9
      ],
      "why": "A hiatus hernia is in the chest and can cause indigestion; his is a large tummy hernia."
     },
     {
      "t": "It has been repaired with surgery",
      "role": "elsewhere",
      "rows": [
       12,
       9
      ],
      "why": "Surgery repairs a hernia, but his bulge is still present."
     },
     {
      "t": "It has improved on its own",
      "role": "elsewhere",
      "rows": [
       3,
       9
      ],
      "why": "Some hernias improve on their own, but his is still large."
     },
     {
      "t": "The weak muscle is stretched wide",
      "role": "key",
      "rows": [
       9
      ]
     }
    ],
    "idea": "A large hernia may not be painful, even if it looks uncomfortable, because the stretched weak muscle lets it pass through easily."
   }
  ],
  "cards": [
   {
    "id": "hernia-def",
    "kind": "recall",
    "front": "What is a hernia?",
    "back": "Part of an internal organ pushing through a gap or weak area in the muscle.",
    "rows": [
     2
    ],
    "story_step": "A gap in the muscle"
   },
   {
    "id": "hernia-pain",
    "kind": "why",
    "front": "What can pain in or around a hernia be a sign of?",
    "back": "Strangulation.",
    "rows": [
     8
    ],
    "story_step": "Symptoms"
   },
   {
    "id": "hernia-inguinal",
    "kind": "recall",
    "front": "Where is an inguinal hernia?",
    "back": "In the groin, where the leg joins the abdomen.",
    "rows": [
     4
    ],
    "story_step": "A gap in the muscle"
   }
  ]
 },
 "HIV": {
  "order": "students",
  "questions": [
   {
    "id": "hiv-sba-undetectable",
    "kind": "why",
    "story_step": "Treatment",
    "stem": "A 35-year-old man has been taking HIV treatment for two years. His clinic tells him his viral load is now undetectable. He asks whether he can still pass HIV to his partner through sex without a condom.",
    "task": "What is the most accurate answer?",
    "options": [
     {
      "t": "He can pass HIV on only through kissing",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "HIV is not caught from kissing."
     },
     {
      "t": "He can pass HIV on unless he has AIDS",
      "role": "do not",
      "rows": [
       3,
       10
      ],
      "why": "AIDS is a collection of serious illnesses from HIV; with an undetectable viral load he cannot pass HIV on."
     },
     {
      "t": "He can pass HIV on until a home test is negative",
      "role": "do not",
      "rows": [
       18,
       10
      ],
      "why": "A home test does not measure viral load; an undetectable viral load means he cannot pass HIV on."
     },
     {
      "t": "He can still pass HIV on because there is no cure",
      "role": "do not",
      "rows": [
       22,
       10
      ],
      "why": "There is no cure, but someone on effective treatment with an undetectable viral load cannot pass HIV on."
     },
     {
      "t": "He cannot pass HIV on while his viral load stays undetectable",
      "role": "key",
      "rows": [
       10
      ]
     }
    ],
    "idea": "Someone on effective HIV treatment with an undetectable viral load cannot pass HIV on to anyone else."
   },
   {
    "id": "hiv-sba-window",
    "kind": "next step",
    "story_step": "Testing",
    "stem": "A 27-year-old woman had sex without a condom with a new partner two weeks ago and later learned he has HIV. She does a good-quality home HIV test today, which is negative. She feels well.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Have another test in a few weeks",
      "role": "key",
      "rows": [
       20
      ]
     },
     {
      "t": "Have a clinic blood test to confirm HIV",
      "role": "elsewhere",
      "rows": [
       21,
       20
      ],
      "why": "A clinic blood test follows a positive test, not a negative one."
     },
     {
      "t": "Wait for symptoms before testing again",
      "role": "do not",
      "rows": [
       5,
       20
      ],
      "why": "There may be no symptoms for years, so she should not wait for symptoms."
     },
     {
      "t": "No further testing is needed",
      "role": "do not",
      "rows": [
       20
      ],
      "why": "After a possible exposure in the last few weeks, another test a few weeks later may be advised."
     },
     {
      "t": "Go straight to an HIV clinic for treatment",
      "role": "elsewhere",
      "rows": [
       21,
       20
      ],
      "why": "Referral to an HIV clinic follows a confirmed positive result; her test is negative."
     }
    ],
    "idea": "A negative HIV test means no signs of infection were found, but another test a few weeks later may be advised after a possible recent exposure."
   },
   {
    "id": "hiv-sba-positive",
    "kind": "next step",
    "story_step": "Testing",
    "stem": "A 44-year-old man uses a home HIV kit after a friend's advice, and the result is positive. He has no symptoms and phones his GP practice, very anxious, asking what happens next.",
    "task": "What is the most appropriate next step?",
    "options": [
     {
      "t": "Start treatment from the GP today",
      "role": "do not",
      "rows": [
       22,
       21
      ],
      "why": "Treatment options are discussed at a specialist HIV clinic after a positive clinic blood test."
     },
     {
      "t": "A clinic blood test to confirm the result",
      "role": "key",
      "rows": [
       21
      ]
     },
     {
      "t": "Wait until symptoms appear",
      "role": "do not",
      "rows": [
       5,
       21
      ],
      "why": "There may be no symptoms for years; a positive test needs a clinic blood test."
     },
     {
      "t": "Accept the home result as a diagnosis",
      "role": "do not",
      "rows": [
       21
      ],
      "why": "A positive test means he could have HIV and needs a clinic blood test."
     },
     {
      "t": "Repeat the home test in a few weeks",
      "role": "do not",
      "rows": [
       20,
       21
      ],
      "why": "Retesting in a few weeks follows a negative test after possible exposure; a positive test needs a clinic blood test."
     }
    ],
    "idea": "A positive HIV test means the person could have HIV and needs a clinic blood test; if that is also positive, they are referred to an HIV clinic."
   }
  ],
  "cards": [
   {
    "id": "hiv-uu",
    "kind": "recall",
    "front": "Which treatment result means a person with HIV cannot pass it on?",
    "back": "An undetectable viral load on effective treatment.",
    "rows": [
     10
    ],
    "story_step": "Treatment"
   },
   {
    "id": "hiv-positive",
    "kind": "recall",
    "front": "What follows a positive HIV test?",
    "back": "A clinic blood test, then referral to an HIV clinic if that is positive.",
    "rows": [
     21
    ],
    "story_step": "Testing"
   },
   {
    "id": "hiv-repeat",
    "kind": "why",
    "front": "Why may another HIV test be advised a few weeks after a negative one?",
    "back": "A possible exposure in the last few weeks may not show yet.",
    "rows": [
     20
    ],
    "story_step": "Testing"
   },
   {
    "id": "hiv-antenatal",
    "kind": "recall",
    "front": "Which infections are pregnant women routinely tested for at antenatal screening, alongside HIV?",
    "back": "Hepatitis B and syphilis.",
    "rows": [
     19
    ],
    "story_step": "Testing"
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
      "t": "Total cholesterol",
      "role": "key",
      "rows": [
       4
      ]
     },
     {
      "t": "Non-HDL",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Non-HDL cholesterol is the difference between total cholesterol and HDL cholesterol."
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
      "t": "Macrophages take up modified LDL particles",
      "role": "key",
      "rows": [
       9
      ]
     },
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
     },
     {
      "t": "Primary dyslipidaemia",
      "role": "key",
      "rows": [
       19,
       24
      ]
     }
    ],
    "idea": "A genetic defect causing dyslipidaemia makes it primary. Primary dyslipidaemia can result from one gene or several."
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
     },
     {
      "t": "Atorvastatin",
      "role": "key",
      "rows": [
       54,
       55
      ]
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
      "t": "Speak to a doctor about the symptoms",
      "role": "key",
      "rows": [
       58,
       59
      ]
     },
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
    "id": "lipids-atorvastatin-grapefruit",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Using statins safely",
    "stem": "A patient who takes atorvastatin asks about changing their diet.",
    "task": "Which change can increase the chance of the medicine's side effects?",
    "options": [
     {
      "t": "Eating food with unsaturated fat",
      "role": "elsewhere",
      "rows": [
       44,
       90
      ],
      "why": "Foods with unsaturated fat can still be eaten when trying to reduce cholesterol. Too much grapefruit juice is the interaction identified here."
     },
     {
      "t": "Drinking a lot of grapefruit juice",
      "role": "key",
      "rows": [
       90
      ]
     },
     {
      "t": "Eating less food with saturated fat",
      "role": "elsewhere",
      "rows": [
       44,
       90
      ],
      "why": "Eating less saturated fat is advised to reduce cholesterol. Too much grapefruit juice can increase the chance of atorvastatin's side effects."
     }
    ],
    "idea": "People taking atorvastatin should avoid having too much grapefruit juice, as it can increase the chance of side effects."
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
     },
     {
      "t": "Blocking cholesterol absorption in the small intestine",
      "role": "key",
      "rows": [
       67
      ]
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
      "t": "Inclisiran injection",
      "role": "key",
      "rows": [
       66,
       74
      ]
     },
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
   },
   {
    "id": "hl-sba-familial",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Causes and clues",
    "stem": "A 34-year-old man has a routine blood test showing a very high LDL cholesterol. He has yellowish deposits over his Achilles tendons and a grey-white ring around each cornea. His father had a heart attack at 45. He does not drink alcohol, and his thyroid function, glucose and urine dipstick are normal.",
    "task": "What is the most likely cause of his dyslipidaemia?",
    "options": [
     {
      "t": "Excess VLDL from nephrotic syndrome",
      "role": "elsewhere",
      "rows": [
       20,
       29
      ],
      "why": "Nephrotic syndrome can drive excess VLDL production, but his urine is normal and the skin and eye signs suggest a familial cause."
     },
     {
      "t": "Primary (familial) dyslipidaemia",
      "role": "key",
      "rows": [
       29,
       30,
       24
      ]
     },
     {
      "t": "Dyslipidaemia secondary to diabetes",
      "role": "elsewhere",
      "rows": [
       19,
       29
      ],
      "why": "Diabetes causes secondary dyslipidaemia, but his glucose is normal and xanthomas with corneal arcus point to familial hypercholesterolaemia."
     },
     {
      "t": "Dyslipidaemia secondary to thyroid disease",
      "role": "elsewhere",
      "rows": [
       19,
       29
      ],
      "why": "Thyroid disease causes secondary dyslipidaemia, but his thyroid function is normal."
     },
     {
      "t": "Excess VLDL from heavy alcohol use",
      "role": "elsewhere",
      "rows": [
       20,
       29
      ],
      "why": "Alcohol can drive VLDL production, but he does not drink."
     }
    ],
    "idea": "Very high cholesterol with xanthomas and corneal arcus, and a strong family history, points to a primary (familial) dyslipidaemia."
   },
   {
    "id": "hl-sba-pregnancy",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Using statins safely",
    "stem": "A 29-year-old woman with familial hypercholesterolaemia takes atorvastatin 20 mg daily. She tells you she and her partner have started trying for a baby.",
    "task": "What is the most appropriate advice about her statin?",
    "options": [
     {
      "t": "Switch to rosuvastatin for the pregnancy",
      "role": "do not",
      "rows": [
       57,
       54
      ],
      "why": "Rosuvastatin is also a statin, and statins should not be taken when trying to get pregnant."
     },
     {
      "t": "Continue it but avoid grapefruit juice",
      "role": "elsewhere",
      "rows": [
       65,
       57
      ],
      "why": "Grapefruit can increase statin side effects, but the issue here is that statins should not be taken when trying to conceive."
     },
     {
      "t": "She should not take it while trying to conceive",
      "role": "key",
      "rows": [
       57
      ]
     },
     {
      "t": "Continue it, as her cardiovascular risk is high",
      "role": "do not",
      "rows": [
       57
      ],
      "why": "Statins should not be taken by people who are pregnant or trying to get pregnant."
     },
     {
      "t": "Halve the dose until she is pregnant",
      "role": "do not",
      "rows": [
       57
      ],
      "why": "The caution is about taking statins at all when trying to get pregnant, not about the dose."
     }
    ],
    "idea": "Statins should not be taken by people who are pregnant or trying to get pregnant, or of childbearing age and not using contraception."
   },
   {
    "id": "hl-sba-second-line",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How other medicines work",
    "stem": "A 58-year-old man with type 2 diabetes and no history of cardiovascular disease has taken atorvastatin for a year for primary prevention. He takes it every day without side effects and has made the diet and exercise changes advised. His LDL cholesterol is still above the level his GP is aiming for.",
    "task": "Which medicine should be added next?",
    "options": [
     {
      "t": "Inclisiran",
      "role": "elsewhere",
      "rows": [
       66,
       74
      ],
      "why": "Inclisiran is an injection used if statins do not work or cannot be taken; ezetimibe with the statin comes first."
     },
     {
      "t": "An apoC-III inhibitor",
      "role": "elsewhere",
      "rows": [
       77
      ],
      "why": "ApoC-III drugs are a new class aimed at lowering triglycerides in hypertriglyceridaemia."
     },
     {
      "t": "Evolocumab",
      "role": "elsewhere",
      "rows": [
       76,
       73
      ],
      "why": "PCSK9 inhibitors come next when a statin plus ezetimibe is not enough; cost limits their wider use."
     },
     {
      "t": "Ezetimibe",
      "role": "key",
      "rows": [
       76,
       67
      ]
     },
     {
      "t": "Bempedoic acid",
      "role": "elsewhere",
      "rows": [
       66,
       70
      ],
      "why": "Bempedoic acid is used, sometimes with ezetimibe, if statins do not work or cannot be taken."
     }
    ],
    "idea": "Ezetimibe is the second-line treatment in combination with a statin; PCSK9 inhibitors come next if statin plus ezetimibe is not enough or risk is high."
   },
   {
    "id": "hl-sba-muscle",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Using statins safely",
    "stem": "A 66-year-old woman had a myocardial infarction last year. She has taken atorvastatin since then and now reports mild aching in her thighs. She has no weakness, her urine is a normal colour and she wants to stop the tablets because she read that statins damage muscles.",
    "task": "What is the most appropriate next step after checking the cause of her symptoms?",
    "options": [
     {
      "t": "Stop statins and give no lipid-lowering",
      "role": "do not",
      "rows": [
       85,
       84
      ],
      "why": "Stopping statins may affect cholesterol levels; they are usually taken long term to keep heart attack and stroke risk low."
     },
     {
      "t": "Use another statin or a lower dose",
      "role": "key",
      "rows": [
       62,
       59
      ]
     },
     {
      "t": "Add ezetimibe and keep the same dose",
      "role": "elsewhere",
      "rows": [
       76,
       59
      ],
      "why": "Ezetimibe adds LDL lowering but does not address side effects; a doctor may change the statin or the dose."
     },
     {
      "t": "Stop statins and start an apoC-III drug",
      "role": "elsewhere",
      "rows": [
       77
      ],
      "why": "ApoC-III drugs are a new class aimed at lowering triglycerides."
     },
     {
      "t": "Switch straight to evolocumab injections",
      "role": "elsewhere",
      "rows": [
       76
      ],
      "why": "PCSK9 inhibitors come after a statin plus ezetimibe is not enough."
     }
    ],
    "idea": "True statin intolerance is rare in placebo-controlled trials, so another statin or a lower dose can be used in most people at high cardiovascular risk."
   },
   {
    "id": "hl-sba-mechanism",
    "kind": "why",
    "answer_first": true,
    "story_step": "How other medicines work",
    "stem": "A 61-year-old man with raised LDL cholesterol starts a new tablet. His pharmacist explains that it lowers cholesterol by blocking the NPC1L1 sterol transporter, so less cholesterol is absorbed from the small intestine and reaches the liver.",
    "task": "Which medicine has he most likely started?",
    "options": [
     {
      "t": "Ezetimibe",
      "role": "key",
      "rows": [
       67
      ]
     },
     {
      "t": "Alirocumab",
      "role": "elsewhere",
      "rows": [
       71
      ],
      "why": "Alirocumab is a PCSK9 monoclonal antibody that lets more LDL receptors be recycled."
     },
     {
      "t": "Atorvastatin",
      "role": "elsewhere",
      "rows": [
       50
      ],
      "why": "Statins inhibit HMG-CoA reductase and block the body's own cholesterol synthesis."
     },
     {
      "t": "Inclisiran",
      "role": "elsewhere",
      "rows": [
       74
      ],
      "why": "Inclisiran is a small interfering RNA that cuts PCSK9 messenger RNA."
     },
     {
      "t": "Bempedoic acid",
      "role": "elsewhere",
      "rows": [
       70
      ],
      "why": "Bempedoic acid inhibits ATP citrate lyase, upstream of HMG-CoA reductase."
     }
    ],
    "idea": "Ezetimibe blocks the NPC1L1 sterol transporter in the small intestine, lowering cholesterol absorption and increasing clearance from the blood."
   },
   {
    "id": "hl-sba-secondary",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Causes and clues",
    "stem": "A 44-year-old man has two weeks of swelling around his eyes and ankles and frothy urine. Urine dipstick shows 4+ protein. His blood tests show newly raised cholesterol and triglycerides. He has no family history of high cholesterol, no xanthomas, drinks little alcohol and has a normal weight.",
    "task": "What is the most likely cause of his dyslipidaemia?",
    "options": [
     {
      "t": "Excessive alcohol use",
      "role": "elsewhere",
      "rows": [
       20
      ],
      "why": "Alcohol can drive VLDL production, but he drinks little."
     },
     {
      "t": "Obesity",
      "role": "elsewhere",
      "rows": [
       19,
       20
      ],
      "why": "Obesity is a common secondary cause, but his weight is normal."
     },
     {
      "t": "Familial hypercholesterolaemia",
      "role": "elsewhere",
      "rows": [
       29,
       30
      ],
      "why": "Familial disease is suggested by family history and xanthomas, which he does not have."
     },
     {
      "t": "Thyroid disease",
      "role": "elsewhere",
      "rows": [
       19
      ],
      "why": "Thyroid disease is a secondary cause, but heavy proteinuria with oedema points to nephrotic syndrome."
     },
     {
      "t": "Nephrotic syndrome",
      "role": "key",
      "rows": [
       20,
       19
      ]
     }
    ],
    "idea": "Secondary dyslipidaemias are more common than primary ones; nephrotic syndrome is one driver of excessive VLDL production by the liver."
   }
  ],
  "cards": [
   {
    "id": "lipid-non-hdl",
    "kind": "recall",
    "front": "How is non-HDL cholesterol calculated from a cholesterol test?",
    "back": "Subtract HDL cholesterol from total cholesterol.",
    "rows": [
     4
    ],
    "story_step": "What the lipid result means"
   },
   {
    "id": "lipid-ldl-exposure",
    "kind": "why",
    "front": "Which aspects of LDL cholesterol exposure are causally linked to atherosclerotic cardiovascular risk?",
    "back": "How high the LDL level is and how long the person is exposed to it.",
    "rows": [
     11
    ],
    "story_step": "Why LDL exposure matters"
   },
   {
    "id": "lipid-foam-cells",
    "kind": "why",
    "front": "How do macrophages become foam cells after LDL enters the artery lining?",
    "back": "They take up modified LDL particles and accumulate cholesterol.",
    "rows": [
     9
    ],
    "story_step": "Why LDL exposure matters"
   },
   {
    "id": "lipid-plaque-rupture",
    "kind": "recall",
    "front": "What kinds of events can atherosclerotic plaque rupture cause?",
    "back": "Ischaemic or thrombotic events.",
    "rows": [
     10
    ],
    "story_step": "Why LDL exposure matters"
   },
   {
    "id": "lipid-common-type",
    "kind": "recall",
    "front": "Which class of dyslipidaemia occurs more often than familial forms?",
    "back": "Secondary dyslipidaemia.",
    "rows": [
     19
    ],
    "story_step": "Causes and clues"
   },
   {
    "id": "lipid-primary-genetics",
    "kind": "recall",
    "front": "What causes primary dyslipidaemias?",
    "back": "A genetic defect, of a single gene (monogenic) or of several genes (polygenic).",
    "rows": [
     24
    ],
    "story_step": "Causes and clues"
   },
   {
    "id": "lipid-physical-clues",
    "kind": "recall",
    "front": "Which physical findings can occur with very high cholesterol of the kind usually seen in familial hypercholesterolaemia?",
    "back": "Xanthomas and corneal arcus.",
    "rows": [
     29
    ],
    "story_step": "Causes and clues"
   },
   {
    "id": "lipid-asymptomatic-test",
    "kind": "trap",
    "front": "What is needed to find out whether someone without symptoms has high cholesterol?",
    "back": "A blood test.",
    "rows": [
     27
    ],
    "story_step": "Causes and clues"
   },
   {
    "id": "lipid-eating-before-test",
    "kind": "trap",
    "front": "How much difference does eating beforehand make to the levels measured by a cholesterol test?",
    "back": "It makes little difference to the measured levels.",
    "rows": [
     34
    ],
    "story_step": "How to assess risk"
   },
   {
    "id": "lipid-risk-estimate",
    "kind": "recall",
    "front": "Which blood levels does a GP use alongside age, blood pressure and health conditions to estimate cardiovascular risk?",
    "back": "Cholesterol levels.",
    "rows": [
     38
    ],
    "story_step": "How to assess risk"
   },
   {
    "id": "lipid-lifestyle-changes",
    "kind": "recall",
    "front": "Which changes to eating and activity can lower high cholesterol?",
    "back": "Eating healthily and getting more exercise.",
    "rows": [
     43
    ],
    "story_step": "When treatment changes"
   },
   {
    "id": "lipid-reduce-saturated-fat",
    "kind": "recall",
    "front": "Which type of fat should someone especially try to cut down on to reduce cholesterol?",
    "back": "Saturated fat.",
    "rows": [
     44
    ],
    "story_step": "When treatment changes"
   },
   {
    "id": "lipid-medicine-risk",
    "kind": "recall",
    "front": "Apart from an inadequate response to diet and lifestyle changes, what can make cholesterol-lowering medicine necessary?",
    "back": "A high risk of heart attack or stroke.",
    "rows": [
     47
    ],
    "story_step": "When treatment changes"
   },
   {
    "id": "lipid-statins-pregnancy",
    "kind": "trap",
    "front": "What is the advice about taking statins during pregnancy or while trying to become pregnant?",
    "back": "Statins should not be taken in either situation.",
    "rows": [
     57
    ],
    "story_step": "Using statins safely"
   },
   {
    "id": "lipid-ezetimibe",
    "kind": "why",
    "front": "How does ezetimibe reduce cholesterol absorption in the small intestine?",
    "back": "It blocks the NPC1L1 sterol transporter.",
    "rows": [
     67
    ],
    "story_step": "How other medicines work"
   },
   {
    "id": "lipid-bempedoic",
    "kind": "why",
    "front": "Which enzyme does bempedoic acid inhibit to reduce cholesterol synthesis?",
    "back": "ATP citrate lyase.",
    "rows": [
     70
    ],
    "story_step": "How other medicines work"
   },
   {
    "id": "lipid-inclisiran",
    "kind": "why",
    "front": "How does inclisiran reduce PCSK9 production?",
    "back": "Its small interfering RNA cuts PCSK9 messenger RNA.",
    "rows": [
     74
    ],
    "story_step": "How other medicines work"
   },
   {
    "id": "lipid-pcsk9-injection-reaction",
    "kind": "recall",
    "front": "What is the most common adverse effect of monoclonal antibody PCSK9 inhibitors?",
    "back": "An injection site reaction.",
    "rows": [
     72
    ],
    "story_step": "How other medicines work"
   }
  ]
 },
 "Hypertension": {
  "order": "students",
  "questions": [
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
   },
   {
    "id": "htn-sba-severe",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Severe and emergency",
    "stem": "A 58-year-old man has a clinic blood pressure of 196/118 mmHg on repeated readings. He feels well. Fundoscopy is normal, and there is no evidence of acute end-organ damage on examination, ECG or blood tests.",
    "task": "What is the most appropriate management?",
    "options": [
     {
      "t": "Intravenous labetalol to lower BP within hours",
      "role": "do not",
      "rows": [
       84
      ],
      "why": "Without life-threatening end-organ damage, blood pressure should be lowered over days to weeks with oral, not intravenous, therapy."
     },
     {
      "t": "Admission for a hypertensive emergency",
      "role": "elsewhere",
      "rows": [
       85
      ],
      "why": "A hypertensive emergency means progressive life-threatening end-organ damage, which he does not have."
     },
     {
      "t": "Same-day referral for malignant hypertension",
      "role": "elsewhere",
      "rows": [
       49,
       79
      ],
      "why": "Retinal changes are key to diagnosing malignant hypertension, and his fundoscopy is normal."
     },
     {
      "t": "Lifestyle advice alone, with a check in a year",
      "role": "do not",
      "rows": [
       94,
       84
      ],
      "why": "Untreated high blood pressure raises the risk of serious conditions; severe hypertension needs treatment."
     },
     {
      "t": "Oral treatment, lowering BP over days to weeks",
      "role": "key",
      "rows": [
       84
      ]
     }
    ],
    "idea": "Severe hypertension without life-threatening end-organ damage is lowered over days to weeks with oral rather than intravenous therapy."
   },
   {
    "id": "htn-sba-white-coat",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "When clinic and home disagree",
    "stem": "A 46-year-old woman has clinic blood pressures of 158/96 and 162/98 mmHg on two visits. Her home blood pressure monitoring over a week averages within the normal range.",
    "task": "What is the most likely diagnosis?",
    "options": [
     {
      "t": "Primary (essential) hypertension",
      "role": "elsewhere",
      "rows": [
       10,
       13
      ],
      "why": "A raised clinic reading should be confirmed by home or ambulatory monitoring, and hers is normal."
     },
     {
      "t": "Malignant hypertension",
      "role": "elsewhere",
      "rows": [
       86
      ],
      "why": "Malignant hypertension is a severe form with vascular damage, usually in chronic, uncontrolled hypertension."
     },
     {
      "t": "White coat hypertension",
      "role": "key",
      "rows": [
       13
      ]
     },
     {
      "t": "Masked hypertension",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Masked hypertension is a normal clinic blood pressure with a raised home or ambulatory blood pressure, the opposite pattern."
     },
     {
      "t": "Resistant hypertension",
      "role": "elsewhere",
      "rows": [
       7,
       77
      ],
      "why": "Resistant hypertension is blood pressure that stays above target despite treatment; she is not on treatment."
     }
    ],
    "idea": "White coat hypertension is a high clinic blood pressure with a normal home or ambulatory blood pressure."
   },
   {
    "id": "htn-sba-af-cuff",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Measuring it properly",
    "stem": "A 79-year-old woman with atrial fibrillation is being assessed for hypertension. Readings from the semi-automatic machine in clinic vary widely from one minute to the next.",
    "task": "How should her blood pressure be measured?",
    "options": [
     {
      "t": "Manually, with a stethoscope and cuff",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Use the arm with the lower reading",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "If the arms differ significantly, the arm with the higher readings should be used."
     },
     {
      "t": "Diagnose from the single highest reading",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "Hypertension should not be diagnosed on a single occasion, as blood pressure varies markedly."
     },
     {
      "t": "Repeat the semi-automatic reading several times",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Semi-automatic devices are unreliable in abnormal heart rhythms such as atrial fibrillation."
     },
     {
      "t": "Measure over a thin sleeve to save time",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "A cuff placed over clothing may overestimate blood pressure."
     }
    ],
    "idea": "Semi-automatic blood pressure devices are unreliable in abnormal heart rhythms such as atrial fibrillation, so blood pressure should be measured manually."
   },
   {
    "id": "htn-sba-masked",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "When clinic and home disagree",
    "stem": "A 47-year-old man who smokes and has a body mass index of 32 kg/m2 has had normal blood pressure readings at three GP visits. A workplace health check found a raised reading, so he did a week of home monitoring, which averaged 152/96 mmHg using a validated device.",
    "task": "What is the most likely diagnosis?",
    "options": [
     {
      "t": "Isolated systolic hypertension",
      "role": "elsewhere",
      "rows": [
       42
      ],
      "why": "Both his systolic and diastolic home readings are raised."
     },
     {
      "t": "Pseudo-resistant hypertension",
      "role": "elsewhere",
      "rows": [
       76
      ],
      "why": "Pseudo-resistance is apparent treatment failure from inaccurate measurement; he is not on treatment."
     },
     {
      "t": "Masked hypertension",
      "role": "key",
      "rows": [
       14,
       15
      ]
     },
     {
      "t": "White coat hypertension",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "White coat hypertension is the reverse: high clinic readings with normal home or ambulatory readings."
     }
    ],
    "idea": "Masked hypertension is normal clinic blood pressure with raised home or ambulatory pressure; it is more common in men, smokers and people with a higher BMI, and treatment follows out-of-office targets."
   },
   {
    "id": "htn-sba-coarctation",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Looking for a cause",
    "stem": "A 22-year-old man has hypertension confirmed on ambulatory monitoring. He has no symptoms and takes no medicines. On examination there is radio-femoral delay, and his blood pressure is lower in his legs than in his arms. Serum potassium is normal.",
    "task": "What is the most likely underlying cause?",
    "options": [
     {
      "t": "Phaeochromocytoma",
      "role": "elsewhere",
      "rows": [
       30
      ],
      "why": "Phaeochromocytoma is suspected with headaches, palpitations and sweating, which he does not have."
     },
     {
      "t": "Aortic coarctation",
      "role": "key",
      "rows": [
       34
      ]
     },
     {
      "t": "Drug-induced hypertension",
      "role": "elsewhere",
      "rows": [
       36,
       37
      ],
      "why": "He takes no medicines or other substances that affect blood pressure."
     },
     {
      "t": "Obstructive sleep apnoea",
      "role": "elsewhere",
      "rows": [
       33
      ],
      "why": "Sleep apnoea does not explain radio-femoral delay or lower leg blood pressure."
     },
     {
      "t": "Primary hyperaldosteronism",
      "role": "elsewhere",
      "rows": [
       36
      ],
      "why": "Hyperaldosteronism is suggested, for example, by hypokalaemia; his potassium is normal."
     }
    ],
    "idea": "Aortic coarctation is usually asymptomatic; signs include radio-femoral delay and lower blood pressure in the legs, and it is investigated with MR angiography or CT of the aorta."
   },
   {
    "id": "htn-sba-pill",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Groups that change the plan",
    "stem": "A 29-year-old woman has hypertension confirmed on home monitoring. She has taken a combined oral contraceptive pill for six years and wants to keep using hormonal contraception. She has no symptoms and no other medical problems.",
    "task": "What is the most appropriate change to her contraception?",
    "options": [
     {
      "t": "Switch to a progesterone-only pill",
      "role": "key",
      "rows": [
       39,
       40
      ]
     },
     {
      "t": "Keep the combined pill and add amlodipine",
      "role": "elsewhere",
      "rows": [
       36,
       39
      ],
      "why": "The combined pill can cause drug-induced hypertension; changing it deals with the cause."
     },
     {
      "t": "Switch to a higher-oestrogen combined pill",
      "role": "do not",
      "rows": [
       39
      ],
      "why": "The link between combined pills and hypertension is dose-dependent with oestrogen strength."
     },
     {
      "t": "Keep the combined pill and refer same day",
      "role": "elsewhere",
      "rows": [
       79
      ],
      "why": "Same-day referral is for malignant hypertension, hypertensive crisis or pre-eclampsia with severe hypertension."
     }
    ],
    "idea": "Combined oral contraceptives are associated with hypertension in an oestrogen dose-dependent way; this risk is not seen with progesterone-only pills."
   },
   {
    "id": "htn-sba-oedema",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Starting a drug, and the target",
    "stem": "A 63-year-old man started amlodipine 10 mg daily for hypertension two months ago. His home blood pressure is now at target, but he has troublesome swelling of both ankles. Heart, kidney and liver tests are normal.",
    "task": "What is the most appropriate change to his treatment?",
    "options": [
     {
      "t": "Add low-dose hydrochlorothiazide",
      "role": "elsewhere",
      "rows": [
       70
      ],
      "why": "His blood pressure is at target; low-dose thiazides also lack trial evidence of outcome benefit."
     },
     {
      "t": "Switch to lercanidipine",
      "role": "key",
      "rows": [
       69
      ]
     },
     {
      "t": "Add a fourth-line drug",
      "role": "elsewhere",
      "rows": [
       66
      ],
      "why": "A fourth-line drug is for blood pressure still raised despite optimal triple therapy."
     },
     {
      "t": "Switch to a short-acting drug",
      "role": "do not",
      "rows": [
       64
      ],
      "why": "Long-acting drugs are strongly preferred to limit the effect of a missed dose and variability."
     }
    ],
    "idea": "If ankle oedema stops someone tolerating amlodipine, switching to a more lipophilic agent such as lercanidipine or lacidipine may help."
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
   }
  ]
 },
 "Hypothyroidism": {
  "order": "students",
  "questions": [
   {
    "id": "hypo-sba-tft",
    "kind": "tell apart",
    "story_step": "Reading the blood tests",
    "stem": "A 46-year-old woman has tiredness and weight gain. Her blood tests show a TSH above the reference range and a low free T4.",
    "task": "What do these results most likely show?",
    "options": [
     {
      "t": "Normal ageing",
      "role": "elsewhere",
      "rows": [
       16,
       15
      ],
      "why": "Very mild TSH rises in older people may be ageing, but she is 46 with a low free T4."
     },
     {
      "t": "Myxoedema coma",
      "role": "elsewhere",
      "rows": [
       13,
       15
      ],
      "why": "Myxoedema coma is a very rare life-threatening state needing emergency care, not a blood test pattern in a well outpatient."
     },
     {
      "t": "Overt hypothyroidism",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "Subclinical hypothyroidism",
      "role": "elsewhere",
      "rows": [
       15
      ],
      "why": "Subclinical disease has a high TSH with a normal free T4; hers is low."
     },
     {
      "t": "Calcium carbonate effect",
      "role": "elsewhere",
      "rows": [
       17,
       15
      ],
      "why": "Calcium carbonate can lower T4 and raise TSH, but she takes no supplements and has symptoms."
     }
    ],
    "idea": "Overt hypothyroidism has a TSH above the reference range and a low free T4; subclinical disease has a high TSH and normal free T4."
   },
   {
    "id": "hypo-sba-pregnant",
    "kind": "next step",
    "story_step": "Pregnancy and complications",
    "stem": "A 30-year-old woman takes levothyroxine for hypothyroidism. Her TSH has been normal for two years. She has just found out she is pregnant.",
    "task": "What is the most appropriate next step?",
    "options": [
     {
      "t": "Keep the same dose and test after the birth",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "Further tests are needed during pregnancy, and the dose will likely change."
     },
     {
      "t": "Start a calcium carbonate supplement",
      "role": "do not",
      "rows": [
       17,
       14
      ],
      "why": "Calcium carbonate can lower levothyroxine absorption."
     },
     {
      "t": "Refer for emergency hospital treatment",
      "role": "elsewhere",
      "rows": [
       13,
       14
      ],
      "why": "Emergency treatment is for myxoedema coma; she needs GP tests and a dose review."
     },
     {
      "t": "Tell her GP for tests, as her dose will likely change",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "Stop levothyroxine for the pregnancy",
      "role": "do not",
      "rows": [
       14,
       7
      ],
      "why": "Untreated hypothyroidism raises risks in pregnancy; her dose will likely change, not stop."
     }
    ],
    "idea": "People with hypothyroidism who are pregnant should tell their GP; further tests are needed and the levothyroxine dose will likely change."
   },
   {
    "id": "hypo-sba-calcium",
    "kind": "why",
    "story_step": "Replacing the hormone",
    "stem": "A 67-year-old woman has taken a stable dose of levothyroxine for years. Her TSH has risen since she started a calcium carbonate tablet for her bones.",
    "task": "What is the best explanation for her rising TSH?",
    "options": [
     {
      "t": "Too much levothyroxine",
      "role": "elsewhere",
      "rows": [
       8,
       17
      ],
      "why": "An incorrect dose causes side effects, but a rising TSH with calcium suggests reduced absorption."
     },
     {
      "t": "Less levothyroxine is absorbed",
      "role": "key",
      "rows": [
       17
      ]
     },
     {
      "t": "Her thyroid has recovered",
      "role": "do not",
      "rows": [
       17,
       7
      ],
      "why": "Treatment is generally lifelong; the change followed starting calcium carbonate."
     },
     {
      "t": "New Hashimoto disease",
      "role": "elsewhere",
      "rows": [
       9,
       17
      ],
      "why": "Hashimoto disease is the main cause of hypothyroidism, but the timing points to the calcium."
     },
     {
      "t": "Normal ageing",
      "role": "elsewhere",
      "rows": [
       16,
       17
      ],
      "why": "Mild TSH rises can reflect ageing, but her change followed starting calcium carbonate."
     }
    ],
    "idea": "Calcium carbonate is linked to lower T4 and higher TSH; levothyroxine can bind it, lowering its bioavailability."
   }
  ],
  "cards": [
   {
    "id": "hypo-hashimoto",
    "kind": "recall",
    "front": "What is the main cause of hypothyroidism in the UK?",
    "back": "Hashimoto disease.",
    "rows": [
     9
    ],
    "story_step": "A gland that makes too little"
   },
   {
    "id": "hypo-tsh",
    "kind": "why",
    "front": "Why is TSH the most sensitive marker of thyroid status?",
    "back": "It has an inverse relationship with T4 and T3 through negative feedback.",
    "rows": [
     15
    ],
    "story_step": "Reading the blood tests"
   },
   {
    "id": "hypo-levo",
    "kind": "recall",
    "front": "Which tablet replaces the missing hormone in hypothyroidism?",
    "back": "Levothyroxine.",
    "rows": [
     7
    ],
    "story_step": "Replacing the hormone"
   },
   {
    "id": "hypo-coma",
    "kind": "recall",
    "front": "What rare life-threatening state can severe hypothyroidism cause?",
    "back": "Myxoedema coma.",
    "rows": [
     13
    ],
    "story_step": "Pregnancy and complications"
   }
  ]
 },
 "Infective endocarditis": {
  "order": "students",
  "questions": [
   {
    "id": "ie-bloodstream-entry",
    "kind": "why",
    "answer_first": true,
    "story_step": "How the infection reaches the heart",
    "stem": "A patient with endocarditis asks how an organism can reach the heart after dental treatment.",
    "task": "Which route is described in endocarditis?",
    "options": [
     {
      "t": "It enters the bloodstream through the mouth and travels to the heart",
      "role": "key",
      "rows": [
       5
      ]
     },
     {
      "t": "It spreads from mouth to heart without entering the bloodstream",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Organisms can enter the blood through the mouth during a dental procedure and subsequently reach the heart."
     },
     {
      "t": "It begins in the heart and spreads to the mouth before entering blood",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Entry can occur through the mouth. The organism then travels in the blood to the heart."
     }
    ],
    "idea": "Endocarditis usually develops when bacteria or fungi enter the bloodstream through the mouth or skin and travel to the heart."
   },
   {
    "id": "ie-artificial-valve-risk",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Who is at higher risk",
    "stem": "A person with an artificial heart valve asks what it means for their endocarditis risk.",
    "task": "Which explanation is accurate?",
    "options": [
     {
      "t": "The risk is lower in people with an artificial valve",
      "role": "do not",
      "rows": [
       4
      ],
      "why": "People with an artificial heart valve are at higher risk of endocarditis."
     },
     {
      "t": "The risk is the same with or without an artificial valve",
      "role": "do not",
      "rows": [
       4
      ],
      "why": "An artificial heart valve is among the listed factors associated with a higher risk."
     },
     {
      "t": "The risk is higher in people with an artificial valve",
      "role": "key",
      "rows": [
       4
      ]
     }
    ],
    "idea": "Endocarditis risk is higher in people with conditions such as heart valve disease and in those with an artificial valve."
   },
   {
    "id": "ie-symptom-time-course",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How the infection shows",
    "stem": "A clinician assesses someone with possible endocarditis. The person asks how quickly the symptoms can start.",
    "task": "Which description fits the condition?",
    "options": [
     {
      "t": "Symptoms generally start over a few days and cannot take weeks to appear",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "Symptoms often develop slowly over weeks or months."
     },
     {
      "t": "Symptoms take weeks or months to appear and cannot start over a few days",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "Although symptoms often develop slowly, they sometimes appear quickly over a few days."
     },
     {
      "t": "Symptoms often build over weeks or months but can start over a few days",
      "role": "key",
      "rows": [
       14
      ]
     }
    ],
    "idea": "Endocarditis symptoms often develop over weeks or months. Sometimes they appear quickly over a few days."
   },
   {
    "id": "ie-contact-for-symptoms",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How the infection shows",
    "stem": "A woman who previously had endocarditis develops a fever and heavy night sweats. She asks how to get help for a possible recurrence.",
    "task": "Which service should she contact?",
    "options": [
     {
      "t": "999 for an ambulance now",
      "role": "elsewhere",
      "rows": [
       22,
       23
      ],
      "why": "Possible stroke symptoms need an immediate 999 call. For symptoms suggesting endocarditis itself, the advice is to get help from NHS 111."
     },
     {
      "t": "NHS 111 by telephone or online",
      "role": "key",
      "rows": [
       10,
       22,
       25
      ]
     },
     {
      "t": "The routine recovery clinic at her next check-up",
      "role": "elsewhere",
      "rows": [
       20,
       22,
       25
      ],
      "why": "Regular recovery check-ups are needed. Possible symptoms of recurrence need prompt help through NHS 111."
     }
    ],
    "idea": "People who have had endocarditis are more likely to get it again. Get help promptly from NHS 111 if symptoms suggest endocarditis."
   },
   {
    "id": "ie-duke-information",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How doctors investigate",
    "stem": "A clinician applies the modified Duke criteria to a patient with suspected infective endocarditis.",
    "task": "Which information do these criteria combine?",
    "options": [
     {
      "t": "Clinical findings and imaging without microbiology",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Microbiology is part of the criteria. Blood cultures play a main role in diagnosis alongside imaging."
     },
     {
      "t": "Clinical findings, microbiology and imaging",
      "role": "key",
      "rows": [
       3
      ]
     },
     {
      "t": "Clinical findings and microbiology without imaging",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Imaging is part of the criteria. It can show anatomical findings such as vegetations and associated complications."
     }
    ],
    "idea": "The modified Duke criteria combine clinical, microbiological and imaging information. Blood cultures and imaging tests are central to diagnosis."
   },
   {
    "id": "ie-vegetation-emboli",
    "kind": "why",
    "answer_first": true,
    "story_step": "What can go wrong",
    "stem": "A patient with infective endocarditis has a valve vegetation and develops distant emboli.",
    "task": "Which change in the vegetation can cause these emboli?",
    "options": [
     {
      "t": "The vegetation invades the tissue to which it is attached",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Local invasion can destroy valves and impair haemodynamics. Emboli result when fragments of the friable vegetation detach."
     },
     {
      "t": "Continued growth releases bacteria into the blood",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Vegetation growth can cause continuous bacteraemia that seeds distant infections. Emboli result from fragments of the vegetation breaking away."
     },
     {
      "t": "Pieces of the vegetation break away",
      "role": "key",
      "rows": [
       9
      ]
     }
    ],
    "idea": "Pieces of a friable vegetation can detach and cause distant emboli, with substantial effects on function and prognosis."
   },
   {
    "id": "ie-possible-stroke",
    "kind": "safety",
    "answer_first": true,
    "story_step": "What can go wrong",
    "stem": "A person with endocarditis suddenly develops a drooping face and slurred speech.",
    "task": "What should the person with them do now?",
    "options": [
     {
      "t": "Call NHS 111 about the new symptoms",
      "role": "elsewhere",
      "rows": [
       22,
       23
      ],
      "why": "NHS 111 is the route for symptoms of endocarditis itself. Sudden facial weakness and slurred speech are possible stroke symptoms and require an immediate 999 call."
     },
     {
      "t": "Wait until the next scheduled check-up",
      "role": "elsewhere",
      "rows": [
       20,
       23
      ],
      "why": "Scheduled check-ups are needed for recovery monitoring. Possible stroke needs immediate treatment."
     },
     {
      "t": "Call 999 immediately",
      "role": "key",
      "rows": [
       23
      ]
     }
    ],
    "idea": "Stroke can complicate endocarditis. Call 999 immediately for possible stroke symptoms such as facial weakness or slurred speech."
   },
   {
    "id": "ie-recovery-checks",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How recovery and prevention fit together",
    "stem": "A patient recovering from endocarditis asks how the team will make sure that the infection has gone and look for damage.",
    "task": "Which follow-up plan is needed?",
    "options": [
     {
      "t": "Regular checks and blood tests during and after recovery",
      "role": "key",
      "rows": [
       20
      ]
     },
     {
      "t": "Blood tests during recovery but no planned checks afterward",
      "role": "do not",
      "rows": [
       20
      ],
      "why": "Regular checks and blood tests are needed after recovery as well as during it."
     },
     {
      "t": "Assessment only if symptoms of recurrence develop",
      "role": "do not",
      "rows": [
       20,
       25
      ],
      "why": "Possible recurrence needs prompt assessment. Regular checks and blood tests are also needed during and after recovery."
     }
    ],
    "idea": "Regular checks and blood tests during and after recovery make sure infection has gone and look for damage that could cause complications such as heart failure."
   },
   {
    "id": "ie-dental-risk-reduction",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How recovery and prevention fit together",
    "stem": "A person at higher risk of endocarditis asks which dental care can lower their chance of getting it.",
    "task": "What advice should they follow?",
    "options": [
     {
      "t": "Skip dental check-ups unless dental symptoms develop",
      "role": "do not",
      "rows": [
       18
      ],
      "why": "Regular dental check-ups and good care of teeth and gums can reduce endocarditis risk in people at higher risk."
     },
     {
      "t": "Care for teeth and gums and have regular dental check-ups",
      "role": "key",
      "rows": [
       18
      ]
     },
     {
      "t": "Discuss dental procedures with a doctor in place of regular dental checks",
      "role": "do not",
      "rows": [
       18
      ],
      "why": "People at higher risk may be advised to speak to a doctor before procedures. Regular dental check-ups and looking after teeth and gums still help lower the risk."
     }
    ],
    "idea": "People at higher risk can lower their chance of endocarditis by caring for teeth and gums and having regular dental check-ups."
   }
  ],
  "cards": [
   {
    "id": "endocarditis-route-of-entry",
    "kind": "why",
    "front": "How do bacteria or fungi usually reach the heart in endocarditis?",
    "back": "They enter the bloodstream through the mouth or skin and travel to the heart.",
    "rows": [
     5
    ],
    "story_step": "How the infection reaches the heart"
   },
   {
    "id": "endocarditis-implanted-device-risk",
    "kind": "recall",
    "front": "Which two implanted rhythm devices are associated with a higher risk of endocarditis?",
    "back": "A pacemaker or an implantable cardioverter defibrillator.",
    "rows": [
     4
    ],
    "story_step": "Who is at higher risk"
   },
   {
    "id": "endocarditis-prior-transplant-risk",
    "kind": "trap",
    "front": "How does a previous heart transplant affect the risk of endocarditis?",
    "back": "It is associated with a higher risk.",
    "rows": [
     4
    ],
    "story_step": "Who is at higher risk"
   },
   {
    "id": "endocarditis-low-income-organism",
    "kind": "recall",
    "front": "Which group of streptococci remains the most common cause of infective endocarditis in low-income countries?",
    "back": "The oral viridans group.",
    "rows": [
     7
    ],
    "story_step": "Who is at higher risk"
   },
   {
    "id": "endocarditis-low-income-risk-factor",
    "kind": "recall",
    "front": "In low-income countries, which condition is reported as the principal risk factor in two-thirds of infective endocarditis cases?",
    "back": "Rheumatic heart disease.",
    "rows": [
     26
    ],
    "story_step": "Who is at higher risk"
   },
   {
    "id": "endocarditis-painful-lumps",
    "kind": "recall",
    "front": "Where can small, painful lumps appear in endocarditis?",
    "back": "On the fingers or toes.",
    "rows": [
     12
    ],
    "story_step": "How the infection shows"
   },
   {
    "id": "endocarditis-onset",
    "kind": "trap",
    "front": "How quickly can the symptoms of endocarditis develop?",
    "back": "Often over weeks or months, but sometimes over a few days.",
    "rows": [
     14
    ],
    "story_step": "How the infection shows"
   },
   {
    "id": "endocarditis-symptoms-help",
    "kind": "recall",
    "front": "Where should someone get help for symptoms of endocarditis?",
    "back": "NHS 111 online or by calling 111.",
    "rows": [
     22
    ],
    "story_step": "How the infection shows"
   },
   {
    "id": "endocarditis-duke-information",
    "kind": "recall",
    "front": "Which kinds of information are combined in the modified Duke criteria for infective endocarditis?",
    "back": "Clinical, microbiological and imaging information.",
    "rows": [
     3
    ],
    "story_step": "How doctors investigate"
   },
   {
    "id": "endocarditis-diagnostic-tests",
    "kind": "recall",
    "front": "What tests are mainly relied on to diagnose infective endocarditis?",
    "back": "Blood cultures and imaging that can detect anatomical changes such as valve vegetations or associated complications.",
    "rows": [
     3
    ],
    "story_step": "How doctors investigate"
   },
   {
    "id": "endocarditis-right-sided-ct",
    "kind": "recall",
    "front": "In which two settings might pulmonary emboli on chest CT help diagnose right-sided endocarditis?",
    "back": "Native tricuspid valve involvement in people who inject drugs intravenously, or infection associated with a pacemaker.",
    "rows": [
     13
    ],
    "story_step": "How doctors investigate"
   },
   {
    "id": "endocarditis-specialist-referral",
    "kind": "recall",
    "front": "To which specialist is a person usually referred when a doctor suspects endocarditis?",
    "back": "A cardiologist.",
    "rows": [
     24
    ],
    "story_step": "How doctors investigate"
   },
   {
    "id": "endocarditis-distant-infection",
    "kind": "why",
    "front": "How can a growing vegetation in infective endocarditis seed infections at distant sites?",
    "back": "It can cause continuous bacteraemia with a high bacterial load.",
    "rows": [
     9
    ],
    "story_step": "What can go wrong"
   },
   {
    "id": "endocarditis-valve-damage",
    "kind": "why",
    "front": "What can happen when an infective endocarditis vegetation invades the valve to which it is attached?",
    "back": "It can destroy the valve and impair haemodynamics.",
    "rows": [
     9
    ],
    "story_step": "What can go wrong"
   },
   {
    "id": "endocarditis-distal-emboli",
    "kind": "why",
    "front": "What complication can occur when pieces of an infective endocarditis vegetation break away?",
    "back": "Distant emboli.",
    "rows": [
     9
    ],
    "story_step": "What can go wrong"
   },
   {
    "id": "endocarditis-stroke-urgency",
    "kind": "trap",
    "front": "What should someone do immediately if a person with endocarditis develops possible stroke symptoms?",
    "back": "Call 999 immediately.",
    "rows": [
     23
    ],
    "story_step": "What can go wrong"
   },
   {
    "id": "endocarditis-recovery-monitoring",
    "kind": "why",
    "front": "Why are regular check-ups and blood tests needed during and after recovery from endocarditis?",
    "back": "To make sure the infection has gone and check for damage that could lead to complications such as heart failure.",
    "rows": [
     20
    ],
    "story_step": "How recovery and prevention fit together"
   },
   {
    "id": "endocarditis-surgery-proportion",
    "kind": "recall",
    "front": "Roughly what proportion of people with endocarditis need surgery to remove or repair damaged heart tissue or valves?",
    "back": "About half.",
    "rows": [
     21
    ],
    "story_step": "What can go wrong"
   },
   {
    "id": "endocarditis-recurrence-action",
    "kind": "trap",
    "front": "What should someone who has had endocarditis do if they develop symptoms suggesting it has returned?",
    "back": "Seek help quickly.",
    "rows": [
     25
    ],
    "story_step": "How recovery and prevention fit together"
   }
  ]
 },
 "Inflammatory bowel disease": {
  "order": "students",
  "questions": [
   {
    "id": "ibd-urgent",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Flares and remissions",
    "stem": "A 20-year-old with Crohn's disease has had bloody diarrhoea since yesterday.",
    "task": "What is the most fitting next step?",
    "options": [
     {
      "t": "Wait for his next clinic review",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Black or dark red stool or bloody diarrhoea needs urgent GP or NHS 111 help."
     },
     {
      "t": "Stop all his medicines today",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Bloody diarrhoea needs urgent GP or NHS 111 help."
     },
     {
      "t": "Urgent GP appointment or NHS 111",
      "role": "key",
      "rows": [
       5
      ]
     }
    ],
    "idea": "In Crohn's disease, black or dark red stool or bloody diarrhoea needs urgent GP or NHS 111 help."
   },
   {
    "id": "ibd-uc-site",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Crohn's or ulcerative colitis?",
    "stem": "A man has inflammation limited to his colon and rectum, with diarrhoea containing blood and mucus.",
    "task": "Which condition fits best?",
    "options": [
     {
      "t": "Irritable bowel syndrome",
      "role": "elsewhere",
      "rows": [
       2
      ],
      "why": "IBS differs from inflammatory bowel disease."
     },
     {
      "t": "Ulcerative colitis",
      "role": "key",
      "rows": [
       10
      ]
     },
     {
      "t": "Crohn's disease of the mouth",
      "role": "elsewhere",
      "rows": [
       3
      ],
      "why": "Crohn's can affect sites such as the mouth; inflammation of the colon and rectum with bloody diarrhoea fits ulcerative colitis."
     }
    ],
    "idea": "Ulcerative colitis involves inflammation of parts of the colon and rectum, with diarrhoea that may contain blood, mucus or pus."
   }
  ],
  "cards": [
   {
    "id": "ibd-crohns-cure",
    "kind": "recall",
    "front": "What does treatment for Crohn's disease aim to do, given there is no current cure?",
    "back": "Help prevent or manage symptoms.",
    "rows": [
     3
    ],
    "story_step": "Crohn's or ulcerative colitis?"
   },
   {
    "id": "ibd-crohns-cause",
    "kind": "recall",
    "front": "In Crohn's disease, what attacks part of the gut to cause symptoms?",
    "back": "The immune system.",
    "rows": [
     9
    ],
    "story_step": "Two diseases, one name"
   },
   {
    "id": "ibd-crohns-smoking",
    "kind": "recall",
    "front": "Which habit may raise the risk of Crohn's disease?",
    "back": "Smoking.",
    "rows": [
     9
    ],
    "story_step": "Two diseases, one name"
   },
   {
    "id": "ibd-erythema",
    "kind": "recall",
    "front": "In an ulcerative colitis flare, what are swollen red or darker skin patches called?",
    "back": "Erythema nodosum.",
    "rows": [
     11
    ],
    "story_step": "Flares and remissions"
   }
  ]
 },
 "Iron deficiency anaemia": {
  "order": "students",
  "questions": [
   {
    "id": "ida-sba-cause",
    "kind": "next step",
    "story_step": "Blood tests",
    "stem": "A 72-year-old man sees his GP with tiredness and breathlessness on exertion. He takes ibuprofen most days for knee pain. His full blood count and iron studies confirm iron deficiency anaemia. His diet is varied and includes meat and green vegetables.",
    "task": "What is the most appropriate next test to look for the cause?",
    "options": [
     {
      "t": "Repeat full blood count",
      "role": "elsewhere",
      "rows": [
       9,
       6
      ],
      "why": "Repeat blood tests check whether iron returns to normal; they do not look for the cause of blood loss."
     },
     {
      "t": "Faecal immunochemical test",
      "role": "key",
      "rows": [
       6,
       14
      ]
     },
     {
      "t": "Soluble transferrin receptor",
      "role": "elsewhere",
      "rows": [
       20,
       6
      ],
      "why": "This reflects red-cell production and iron deficiency, not its cause."
     },
     {
      "t": "Transferrin saturation",
      "role": "elsewhere",
      "rows": [
       17,
       6
      ],
      "why": "Transferrin saturation measures iron status, not where the iron is being lost."
     },
     {
      "t": "Serum ferritin",
      "role": "elsewhere",
      "rows": [
       16,
       6
      ],
      "why": "Ferritin measures iron stores; the deficiency is already confirmed and the cause needs finding."
     }
    ],
    "idea": "If the reason for iron deficiency anaemia is unclear, tests for the cause can include a faecal immunochemical test for blood in a stool sample, since gastrointestinal bleeding is a common cause."
   },
   {
    "id": "ida-sba-tablets",
    "kind": "next step",
    "story_step": "Treatment",
    "stem": "A 31-year-old woman was started on iron tablets for iron deficiency anaemia caused by heavy periods. Two weeks later she calls the surgery because the tablets make her feel sick and her stools have become darker. She has no abdominal pain and feels otherwise well.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Go to A&E today because of the dark stools",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "Darker stools are a known side effect of iron tablets."
     },
     {
      "t": "Replace the tablets with iron-rich foods alone",
      "role": "elsewhere",
      "rows": [
       11,
       2
      ],
      "why": "Iron-rich foods help when diet contributes, but iron deficiency anaemia is treated with tablets as well as foods."
     },
     {
      "t": "Take the tablets with or soon after food, and keep taking them",
      "role": "key",
      "rows": [
       8
      ]
     },
     {
      "t": "Stop the tablets until the side effects settle",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "The NHS advises continuing iron tablets even if side effects occur; taking them with food can reduce them."
     },
     {
      "t": "Arrange a faecal immunochemical test for the dark stools",
      "role": "elsewhere",
      "rows": [
       6,
       8
      ],
      "why": "Her cause is known (heavy periods), and darker stools are a side effect of iron tablets."
     }
    ],
    "idea": "Iron tablets can cause nausea or darker stools; taking them with or soon after food can reduce side effects, and the NHS advises continuing them."
   },
   {
    "id": "ida-sba-pregnancy",
    "kind": "tell apart",
    "story_step": "Where the iron goes",
    "stem": "A 28-year-old woman who is 24 weeks pregnant feels tired and breathless. Her blood tests show iron deficiency anaemia. She takes no regular medicines and has no bowel symptoms.",
    "task": "What is the most likely cause of her anaemia?",
    "options": [
     {
      "t": "Heavy periods",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Heavy periods are a common cause, but she is pregnant; anaemia in pregnancy most often results from insufficient dietary iron."
     },
     {
      "t": "Bleeding from bowel cancer",
      "role": "elsewhere",
      "rows": [
       14,
       13
      ],
      "why": "Bowel cancer is a less common cause, and in pregnancy diet is the most likely cause."
     },
     {
      "t": "Bleeding from a gastric ulcer",
      "role": "elsewhere",
      "rows": [
       14,
       13
      ],
      "why": "Ulcers can cause iron deficiency through blood loss, but she has no symptoms, and in pregnancy diet is the commonest cause."
     },
     {
      "t": "Not enough iron in her diet",
      "role": "key",
      "rows": [
       13
      ]
     },
     {
      "t": "Bleeding caused by NSAIDs",
      "role": "elsewhere",
      "rows": [
       14,
       13
      ],
      "why": "She takes no medicines; in pregnancy the anaemia most often results from insufficient dietary iron."
     }
    ],
    "idea": "In pregnancy, iron deficiency anaemia most often results from insufficient dietary iron."
   }
  ],
  "cards": [
   {
    "id": "ida-ferritin",
    "kind": "trap",
    "front": "How does inflammation or infection change ferritin?",
    "back": "It can make it misleadingly normal or high.",
    "rows": [
     16
    ],
    "story_step": "Blood tests"
   },
   {
    "id": "ida-tsat",
    "kind": "why",
    "front": "Why may transferrin saturation be more reliable than ferritin with inflammation?",
    "back": "It is less affected by inflammation.",
    "rows": [
     17
    ],
    "story_step": "Blood tests"
   },
   {
    "id": "ida-food",
    "kind": "recall",
    "front": "When should iron tablets be taken to reduce side effects?",
    "back": "With or soon after food.",
    "rows": [
     8
    ],
    "story_step": "Treatment"
   },
   {
    "id": "ida-children",
    "kind": "why",
    "front": "Why must iron tablets be kept away from children?",
    "back": "An overdose can kill a young child.",
    "rows": [
     10
    ],
    "story_step": "Treatment"
   }
  ]
 },
 "Kidney stones": {
  "order": "students",
  "questions": [
   {
    "id": "ks-water",
    "kind": "why",
    "answer_first": true,
    "story_step": "Hard lumps from urine chemicals",
    "stem": "A man who has had a kidney stone asks what he can do to make another less likely.",
    "task": "Which advice is best supported?",
    "options": [
     {
      "t": "Rest in bed as much as possible",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Being inactive or bed-bound makes stones more likely to keep recurring."
     },
     {
      "t": "Drink enough water to stay hydrated",
      "role": "key",
      "rows": [
       12
      ]
     },
     {
      "t": "Eat a high-protein, low-fibre diet",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Stones are more likely to keep recurring in people who eat a high-protein, low-fibre diet."
     }
    ],
    "idea": "People who do not drink enough water are more likely to develop kidney stones, and stones recur more with a high-protein, low-fibre diet or inactivity."
   },
   {
    "id": "ks-pain",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "The pain",
    "stem": "A 40-year-old has pain in his side and lower back that spreads to his groin and comes and goes between severe and mild.",
    "task": "Which condition fits best?",
    "options": [
     {
      "t": "Kidney stones",
      "role": "key",
      "rows": [
       4
      ]
     },
     {
      "t": "Acute cholecystitis",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Kidney stone pain usually starts in the side or lower back and may spread to the groin, fluctuating in severity."
     },
     {
      "t": "Diverticulitis",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "Pain in the side or lower back spreading to the groin and fluctuating fits kidney stones."
     }
    ],
    "idea": "Kidney stone pain usually starts in the side of the abdomen or lower back, may spread to the groin, and may fluctuate between severe and milder pain."
   },
   {
    "id": "ks-large",
    "kind": "why",
    "answer_first": true,
    "story_step": "Treatment",
    "stem": "A woman has a large kidney stone that has not passed on its own.",
    "task": "What is most likely to be needed?",
    "options": [
     {
      "t": "Antibiotics to dissolve the stone",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Larger stones may need a procedure or surgery to break them up or remove them."
     },
     {
      "t": "More fluids and painkillers alone",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Larger stones may require a hospital procedure or surgery to break them up or remove them."
     },
     {
      "t": "A hospital procedure or surgery",
      "role": "key",
      "rows": [
       10
      ]
     }
    ],
    "idea": "Larger kidney stones may require a hospital procedure or surgery to break them up or remove them."
   }
  ],
  "cards": [
   {
    "id": "ks-what",
    "kind": "recall",
    "front": "What are kidney stones?",
    "back": "Hard lumps that form in the kidneys.",
    "rows": [
     2
    ],
    "story_step": "Hard lumps from urine chemicals"
   },
   {
    "id": "ks-cause",
    "kind": "recall",
    "front": "What usually causes kidney stones?",
    "back": "A build-up of chemicals found in urine.",
    "rows": [
     11
    ],
    "story_step": "Hard lumps from urine chemicals"
   },
   {
    "id": "ks-small",
    "kind": "recall",
    "front": "What often happens to small kidney stones?",
    "back": "They may pass in urine without being noticed.",
    "rows": [
     3
    ],
    "story_step": "Hard lumps from urine chemicals"
   },
   {
    "id": "ks-help",
    "kind": "recall",
    "front": "What should a person with symptoms of kidney stones do?",
    "back": "Seek urgent medical help.",
    "rows": [
     6
    ],
    "story_step": "The pain"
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
      "t": "Forward flow into the aorta and backward flow through the mitral valve",
      "role": "key",
      "rows": [
       2
      ]
     },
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
      "t": "It can underestimate left ventricular contractility",
      "role": "do not",
      "rows": [
       2
      ],
      "why": "Reduced afterload can preserve ejection fraction until advanced disease. The measured fraction can overestimate contractility."
     },
     {
      "t": "It can overestimate left ventricular contractility",
      "role": "key",
      "rows": [
       2
      ]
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
      "t": "Primary mitral regurgitation from a leaflet lesion",
      "role": "elsewhere",
      "rows": [
       3,
       9
      ],
      "why": "Primary regurgitation arises from organic leaflet disease. The combination of left atrial and annular enlargement with a preserved ventricle describes the atrial functional form."
     },
     {
      "t": "Atrial functional mitral regurgitation",
      "role": "key",
      "rows": [
       9
      ]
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
      "t": "Apical tethering of the mitral leaflets",
      "role": "key",
      "rows": [
       4,
       8
      ]
     },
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
      "t": "Lack of breathlessness confirms mild regurgitation",
      "role": "do not",
      "rows": [
       13,
       14
      ],
      "why": "Reduced activity can make symptoms hard to recognise. Transthoracic echocardiography is the main imaging test for assessing severity."
     },
     {
      "t": "Reduced activity can hide valve-related breathlessness",
      "role": "key",
      "rows": [
       13
      ]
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
      "t": "Transthoracic echocardiography",
      "role": "key",
      "rows": [
       14
      ]
     },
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
      "t": "Cardiac magnetic resonance imaging",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "Cardiac MRI can provide complementary information. Transoesophageal imaging has the greatest advantage for detailing lesions and mechanisms, especially before surgery."
     },
     {
      "t": "Transoesophageal echocardiography",
      "role": "key",
      "rows": [
       16
      ]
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
      "t": "Replace it with a tissue valve",
      "role": "elsewhere",
      "rows": [
       20
      ],
      "why": "A valve made of human or animal tissue is a replacement option for a valve that cannot be repaired."
     },
     {
      "t": "Repair the valve",
      "role": "key",
      "rows": [
       20
      ]
     }
    ],
    "idea": "Severe heart valve disease usually needs surgery. A valve that is not seriously damaged can be repaired. Replacement is used when repair is not possible."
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
      "t": "Wait until pregnant before seeking specialist advice",
      "role": "do not",
      "rows": [
       24
      ],
      "why": "Heart specialist advice is important for people with valve disease who want to become pregnant as well as those who are pregnant."
     },
     {
      "t": "Seek advice from a heart specialist now",
      "role": "key",
      "rows": [
       24
      ]
     }
    ],
    "idea": "Pregnancy can worsen valve symptoms. A safe pregnancy is usually possible, but extra monitoring and treatment may be needed, so seek advice from a heart specialist."
   },
   {
    "id": "mr-sba-cause",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Why the valve leaks",
    "stem": "A 58-year-old man in the UK has a pansystolic murmur. Transthoracic echocardiography shows primary mitral regurgitation with thickened, redundant, prolapsing leaflets. Left ventricular size and function are normal, and he has no history of rheumatic fever.",
    "task": "What is the most likely cause?",
    "options": [
     {
      "t": "Atrial functional regurgitation",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Atrial functional regurgitation comes from annular enlargement with marked left atrial dilatation, not prolapsing leaflets."
     },
     {
      "t": "Ventricular functional regurgitation",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Ventricular functional regurgitation comes from left ventricular remodelling and dysfunction, and his ventricle is normal."
     },
     {
      "t": "Rheumatic heart disease",
      "role": "elsewhere",
      "rows": [
       7,
       6
      ],
      "why": "Rheumatic disease remains the main cause in low- and middle-income countries; in high-income countries myxomatous degeneration is commonest."
     },
     {
      "t": "Myxomatous degeneration",
      "role": "key",
      "rows": [
       6
      ]
     }
    ],
    "idea": "In high-income countries, the commonest cause of primary mitral regurgitation is myxomatous degeneration (fibroelastic deficiency or Barlow's disease)."
   },
   {
    "id": "mr-sba-atrial",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Why the valve leaks",
    "stem": "A 79-year-old woman has had permanent atrial fibrillation for ten years and now has a pansystolic murmur. Echocardiography shows a markedly dilated left atrium and an enlarged mitral annulus. The leaflets are thin and do not prolapse, and left ventricular size and function are normal.",
    "task": "What is the most likely mechanism of her mitral regurgitation?",
    "options": [
     {
      "t": "Myxomatous degeneration",
      "role": "elsewhere",
      "rows": [
       6
      ],
      "why": "Myxomatous degeneration is a primary leaflet disease; her leaflets are thin and do not prolapse."
     },
     {
      "t": "Rheumatic heart disease",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "Rheumatic disease is the main cause in low- and middle-income countries and affects the leaflets."
     },
     {
      "t": "Ventricular functional regurgitation",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Ventricular functional regurgitation comes from left ventricular remodelling and dysfunction, and her ventricle is normal."
     },
     {
      "t": "Acute chordal rupture",
      "role": "elsewhere",
      "rows": [
       5
      ],
      "why": "Sudden chordal rupture makes mitral regurgitation worsen acutely; her history is long and slow."
     },
     {
      "t": "Atrial functional regurgitation",
      "role": "key",
      "rows": [
       9,
       10
      ]
     }
    ],
    "idea": "Atrial functional mitral regurgitation comes from annular enlargement with marked left atrial dilatation while left ventricular size and function are preserved; loss of the atrial kick in AF has been proposed as a cause."
   }
  ],
  "cards": [
   {
    "id": "mr-stroke-volume",
    "kind": "recall",
    "front": "Which flows make up total left ventricular stroke volume in isolated mitral regurgitation?",
    "back": "Forward flow into the aorta and backward flow through the mitral valve.",
    "rows": [
     2
    ],
    "story_step": "Where the blood goes"
   },
   {
    "id": "mr-afterload",
    "kind": "why",
    "front": "What keeps left ventricular ejection fraction normal or above normal until advanced mitral regurgitation?",
    "back": "Reduced left ventricular afterload.",
    "rows": [
     2
    ],
    "story_step": "Where the blood goes"
   },
   {
    "id": "mr-contractility",
    "kind": "trap",
    "front": "How can ejection fraction and global longitudinal strain misrepresent left ventricular contractility in mitral regurgitation?",
    "back": "They can overestimate left ventricular contractility.",
    "rows": [
     2
    ],
    "story_step": "Where the blood goes"
   },
   {
    "id": "mr-primary-leaflet-abnormality",
    "kind": "recall",
    "front": "What structural feature distinguishes primary mitral regurgitation when classifying the mechanism of valve leakage?",
    "back": "An organic leaflet abnormality.",
    "rows": [
     3
    ],
    "story_step": "Why the valve leaks"
   },
   {
    "id": "mr-closing-and-tethering",
    "kind": "why",
    "front": "What imbalance prevents the leaflets from closing fully in secondary mitral regurgitation?",
    "back": "An imbalance between the leaflet closing forces and tethering.",
    "rows": [
     4
    ],
    "story_step": "Why the valve leaks"
   },
   {
    "id": "mr-ventricular-tethering",
    "kind": "why",
    "front": "How can left ventricular remodelling and dysfunction affect the mitral leaflets in ventricular functional regurgitation?",
    "back": "They cause apical tethering of the mitral leaflets.",
    "rows": [
     8
    ],
    "story_step": "Why the valve leaks"
   },
   {
    "id": "mr-atrial-annulus",
    "kind": "why",
    "front": "What causes atrial functional mitral regurgitation when left ventricular size and function are preserved?",
    "back": "Mitral annular enlargement associated with marked left atrial dilatation.",
    "rows": [
     9
    ],
    "story_step": "Why the valve leaks"
   },
   {
    "id": "mr-high-income-cause",
    "kind": "recall",
    "front": "What is the commonest cause of primary mitral regurgitation in high-income countries?",
    "back": "Myxomatous degeneration due to fibroelastic deficiency or Barlow’s disease.",
    "rows": [
     6
    ],
    "story_step": "Why the valve leaks"
   },
   {
    "id": "mr-rheumatic-cause",
    "kind": "recall",
    "front": "What remains the main cause of mitral regurgitation in low- and middle-income countries?",
    "back": "Rheumatic mitral heart disease.",
    "rows": [
     7
    ],
    "story_step": "Why the valve leaks"
   },
   {
    "id": "mr-atrial-volume-overload",
    "kind": "recall",
    "front": "What type of left atrial overload precedes pressure overload in chronic primary mitral regurgitation?",
    "back": "Volume overload.",
    "rows": [
     11
    ],
    "story_step": "What changes with worsening disease"
   },
   {
    "id": "mr-forward-flow",
    "kind": "why",
    "front": "Why does left ventricular stroke volume need to compensate for the leaking blood in chronic primary mitral regurgitation?",
    "back": "To maintain forward stroke volume.",
    "rows": [
     11
    ],
    "story_step": "What changes with worsening disease"
   },
   {
    "id": "mr-hidden-symptoms",
    "kind": "trap",
    "front": "Why might an older person with mitral regurgitation report few complaints during their initial assessment?",
    "back": "Older people are likely to limit daily activity without reporting complaints at assessment.",
    "rows": [
     13
    ],
    "story_step": "How imaging guides assessment"
   },
   {
    "id": "mr-main-imaging",
    "kind": "recall",
    "front": "What is the main imaging test for assessing mitral regurgitation?",
    "back": "Transthoracic echocardiography.",
    "rows": [
     14
    ],
    "story_step": "How imaging guides assessment"
   },
   {
    "id": "mr-doppler-jet",
    "kind": "recall",
    "front": "What continuous-wave Doppler pattern from a mitral regurgitant jet supports severe regurgitation?",
    "back": "A triangular signal with an early peak and low velocity.",
    "rows": [
     12
    ],
    "story_step": "How imaging guides assessment"
   },
   {
    "id": "mr-exercise-advice",
    "kind": "recall",
    "front": "What advice about strenuous exercise might a care team give someone with heart valve disease?",
    "back": "They may advise avoiding strenuous exercise.",
    "rows": [
     18
    ],
    "story_step": "How care is planned"
   },
   {
    "id": "mr-diuretics",
    "kind": "why",
    "front": "Why might a person with symptomatic or severe heart valve disease need diuretics?",
    "back": "To reduce fluid build-up in the body and lungs.",
    "rows": [
     19
    ],
    "story_step": "How care is planned"
   },
   {
    "id": "mr-repair-versus-replace",
    "kind": "recall",
    "front": "In severe heart valve disease, what is usually done with a valve that is not seriously damaged?",
    "back": "It is repaired with surgery.",
    "rows": [
     20
    ],
    "story_step": "How care is planned"
   },
   {
    "id": "mr-severe-breathing",
    "kind": "recall",
    "front": "What should someone do immediately if they are struggling to breathe, choking, gasping and unable to speak?",
    "back": "Call 999 or go to A&E. Do not drive yourself.",
    "rows": [
     21
    ],
    "story_step": "When to seek urgent or specialist help"
   },
   {
    "id": "mr-primary-care-referral",
    "kind": "recall",
    "front": "Which specialist may a GP refer someone to if they have symptoms of heart valve disease?",
    "back": "A cardiologist.",
    "rows": [
     22
    ],
    "story_step": "When to seek urgent or specialist help"
   }
  ]
 },
 "Multiple sclerosis": {
  "order": "students",
  "questions": [
   {
    "id": "ms-sba-relapses",
    "kind": "next step",
    "story_step": "Medicines",
    "stem": "A 32-year-old woman with relapsing remitting multiple sclerosis has had three relapses in the past year, each with blurred vision or numbness that slowly improved. Between relapses she works full time. Her neurologist wants to reduce how many relapses she has and how serious they are.",
    "task": "Which treatment is most appropriate?",
    "options": [
     {
      "t": "A biological medicine as first choice",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Biological medicines are used if disease-modifying therapies have not worked."
     },
     {
      "t": "A medicine to help improve walking",
      "role": "elsewhere",
      "rows": [
       15,
       14
      ],
      "why": "This eases a symptom; disease-modifying therapies reduce relapses."
     },
     {
      "t": "A disease-modifying therapy",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "A muscle relaxant",
      "role": "elsewhere",
      "rows": [
       15,
       14
      ],
      "why": "Muscle relaxants treat spasms, cramps or stiffness, not the number of relapses."
     },
     {
      "t": "Cognitive behavioural therapy",
      "role": "elsewhere",
      "rows": [
       17,
       14
      ],
      "why": "CBT helps anxiety, depression and fatigue, not relapse frequency."
     }
    ],
    "idea": "Disease-modifying therapies reduce how many relapses there are and how serious they are; biological medicines do the same if they have not worked."
   },
   {
    "id": "ms-sba-type",
    "kind": "tell apart",
    "story_step": "Symptoms that come and go",
    "stem": "A 58-year-old man has had slowly worsening stiffness and difficulty walking over four years. He has never had a relapse, and his symptoms have never improved for a time.",
    "task": "What is the most likely type of multiple sclerosis?",
    "options": [
     {
      "t": "MS in a relapse",
      "role": "elsewhere",
      "rows": [
       6,
       12
      ],
      "why": "A relapse is a flare-up; his course is a slow worsening with no remissions."
     },
     {
      "t": "Relapsing remitting MS",
      "role": "elsewhere",
      "rows": [
       6,
       12
      ],
      "why": "Relapsing remitting MS has flare-ups and remissions; he has had none."
     },
     {
      "t": "MS in a remission phase",
      "role": "elsewhere",
      "rows": [
       6,
       12
      ],
      "why": "His symptoms have never improved for a time, so there has been no remission."
     },
     {
      "t": "Secondary progressive MS",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Secondary progressive MS often follows relapsing remitting MS, and he has never had relapses."
     },
     {
      "t": "Primary progressive MS",
      "role": "key",
      "rows": [
       12
      ]
     }
    ],
    "idea": "Primary progressive MS, which is less common, worsens slowly with no remissions; secondary progressive MS often follows relapsing remitting MS."
   },
   {
    "id": "ms-sba-diagnosis",
    "kind": "why",
    "story_step": "Diagnosis",
    "stem": "A 29-year-old woman has had numbness in her legs and blurred vision in one eye. Her GP thinks she could have multiple sclerosis and refers her to a neurologist. She asks why she cannot just have one test to find out.",
    "task": "What is the best explanation?",
    "options": [
     {
      "t": "There is no single test for MS",
      "role": "key",
      "rows": [
       9,
       10
      ]
     },
     {
      "t": "Her symptoms alone confirm MS",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "These symptoms have many other causes, so they do not definitely mean MS."
     },
     {
      "t": "MS can only be diagnosed after remission",
      "role": "do not",
      "rows": [
       9,
       6
      ],
      "why": "MS is assessed by a neurologist with several tests, whatever the phase."
     },
     {
      "t": "An MRI scan alone confirms MS",
      "role": "do not",
      "rows": [
       9,
       10
      ],
      "why": "MRI is one of several tests; there is no single test for MS."
     },
     {
      "t": "A lumbar puncture alone confirms MS",
      "role": "do not",
      "rows": [
       9,
       10
      ],
      "why": "A lumbar puncture may be one of the tests, but there is no single test."
     }
    ],
    "idea": "There is no single test for MS; a neurologist uses the history and tests such as examination, blood tests, MRI, lumbar puncture and evoked-response tests."
   },
   {
    "id": "ms-sba-fatigue",
    "kind": "next step",
    "story_step": "Support and the future",
    "stem": "A 41-year-old man with multiple sclerosis says his biggest problem is extreme tiredness that stops him getting through the working day, along with low mood. He has had no recent relapse.",
    "task": "Which support is most appropriate for these symptoms?",
    "options": [
     {
      "t": "A course of steroids",
      "role": "elsewhere",
      "rows": [
       14,
       17
      ],
      "why": "Steroids reduce swelling in a relapse; he has had no recent relapse."
     },
     {
      "t": "Fatigue advice and CBT",
      "role": "key",
      "rows": [
       17
      ]
     },
     {
      "t": "A muscle relaxant",
      "role": "elsewhere",
      "rows": [
       15,
       17
      ],
      "why": "Muscle relaxants treat spasms and stiffness, not fatigue and low mood."
     },
     {
      "t": "Home adaptations",
      "role": "elsewhere",
      "rows": [
       17
      ],
      "why": "Home adaptations help movement problems; his problems are fatigue and mood."
     },
     {
      "t": "Mobility equipment",
      "role": "elsewhere",
      "rows": [
       17
      ],
      "why": "Mobility equipment helps movement problems; his problems are fatigue and mood."
     }
    ],
    "idea": "Support for MS symptoms includes advice on managing fatigue and CBT for anxiety, depression and fatigue."
   }
  ],
  "cards": [
   {
    "id": "ms-dmt",
    "kind": "recall",
    "front": "What do disease-modifying therapies do in MS?",
    "back": "Reduce how many relapses there are and how serious they are.",
    "rows": [
     14
    ],
    "story_step": "Medicines"
   },
   {
    "id": "ms-pp",
    "kind": "recall",
    "front": "Which type of MS worsens slowly with no remissions from the start?",
    "back": "Primary progressive MS.",
    "rows": [
     12
    ],
    "story_step": "Symptoms that come and go"
   },
   {
    "id": "ms-test",
    "kind": "trap",
    "front": "How does a neurologist diagnose MS, given there is no single test?",
    "back": "From the symptoms and several tests, such as MRI and lumbar puncture.",
    "rows": [
     9,
     10
    ],
    "story_step": "Diagnosis"
   },
   {
    "id": "ms-biologic",
    "kind": "recall",
    "front": "When are biological medicines used in MS?",
    "back": "If disease-modifying therapies have not worked.",
    "rows": [
     14
    ],
    "story_step": "Medicines"
   }
  ]
 },
 "Parkinson's disease": {
  "order": "students",
  "questions": [
   {
    "id": "pd-diagnosis",
    "kind": "why",
    "answer_first": true,
    "story_step": "Making the diagnosis",
    "stem": "A man asks which test will prove he has Parkinson's disease.",
    "task": "Which answer is most accurate?",
    "options": [
     {
      "t": "A blood test measuring his dopamine level",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "No test is conclusive; it is diagnosed using symptoms, history and detailed examination."
     },
     {
      "t": "A brain scan showing the damaged cells",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "It is diagnosed using symptoms, history and examination, as no test is conclusive."
     },
     {
      "t": "History and examination; no test is conclusive",
      "role": "key",
      "rows": [
       7
      ]
     }
    ],
    "idea": "Parkinson's disease is diagnosed using symptoms, history and detailed examination, as no test is conclusive."
   },
   {
    "id": "pd-drug-cause",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Making the diagnosis",
    "stem": "A woman develops tremor, rigidity and slowness after starting a new tablet for psychosis.",
    "task": "Which explanation fits best?",
    "options": [
     {
      "t": "Parkinsonism caused by the antipsychotic",
      "role": "key",
      "rows": [
       8
      ]
     },
     {
      "t": "A sign that the dose is too low",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Parkinsonism can be caused by medicines such as certain antipsychotics."
     },
     {
      "t": "Parkinson's disease, which it unmasked",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Certain antipsychotics are a rarer cause of parkinsonism, which usually improves after stopping them."
     }
    ],
    "idea": "Parkinsonism (tremor, rigidity and slowness) can be caused by medicines such as certain antipsychotics, usually improving after stopping them."
   },
   {
    "id": "pd-levodopa",
    "kind": "why",
    "answer_first": true,
    "story_step": "Replacing dopamine",
    "stem": "A man with Parkinson's disease asks how levodopa helps his movement.",
    "task": "Which answer is most accurate?",
    "options": [
     {
      "t": "It relaxes the muscles of the limbs",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Levodopa is converted to dopamine in brain nerve cells and usually improves motor problems."
     },
     {
      "t": "Nerve cells in the brain convert it to dopamine",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "It replaces lost nerve cells in the brain",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Levodopa is converted in brain nerve cells to dopamine, which transmits signals for movement."
     }
    ],
    "idea": "Levodopa is converted in brain nerve cells to dopamine, which transmits signals for movement, and usually improves motor problems."
   }
  ],
  "cards": [
   {
    "id": "pd-site",
    "kind": "recall",
    "front": "In Parkinson's disease, where are the lost dopamine-producing nerve cells?",
    "back": "The substantia nigra.",
    "rows": [
     3
    ],
    "story_step": "Losing dopamine"
   },
   {
    "id": "pd-tremor",
    "kind": "recall",
    "front": "In Parkinson's disease, where does the tremor usually start?",
    "back": "In a resting hand.",
    "rows": [
     5
    ],
    "story_step": "Movement symptoms"
   },
   {
    "id": "pd-smell",
    "kind": "recall",
    "front": "Which sense can be lost in Parkinson's disease, sometimes years before other symptoms?",
    "back": "Smell.",
    "rows": [
     6
    ],
    "story_step": "Beyond movement"
   },
   {
    "id": "pd-dbs",
    "kind": "recall",
    "front": "In deep brain stimulation for Parkinson's disease, where is the pulse generator placed?",
    "back": "In the chest wall, like a pacemaker.",
    "rows": [
     12
    ],
    "story_step": "Replacing dopamine"
   },
   {
    "id": "pd-common",
    "kind": "recall",
    "front": "What is the most common form of parkinsonism?",
    "back": "Parkinson's disease.",
    "rows": [
     8
    ],
    "story_step": "Making the diagnosis"
   }
  ]
 },
 "Pelvic inflammatory disease": {
  "order": "students",
  "questions": [
   {
    "id": "pid-sba-emergency",
    "kind": "safety",
    "story_step": "Symptoms",
    "stem": "A 23-year-old woman has had lower tummy pain and unusual vaginal discharge for three days. Today the pain has become sudden and intense, and she has pain under her right ribs and in her right shoulder. She feels faint.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "See her GP in the next few days",
      "role": "do not",
      "rows": [
       8,
       7
      ],
      "why": "GP assessment suits mild symptoms; hers need 999 or A&E now."
     },
     {
      "t": "Take ibuprofen and rest at home",
      "role": "do not",
      "rows": [
       15,
       7
      ],
      "why": "Painkillers ease PID pain, but her symptoms need emergency care."
     },
     {
      "t": "Book a routine sexual health clinic visit",
      "role": "do not",
      "rows": [
       16,
       7
      ],
      "why": "Sexual health referral suits stable PID; sudden intense pain, right shoulder pain and faintness need 999 or A&E."
     },
     {
      "t": "Call 999 or go straight to A&E",
      "role": "key",
      "rows": [
       7
      ]
     },
     {
      "t": "Wait for her partner to be tested first",
      "role": "do not",
      "rows": [
       16,
       7
      ],
      "why": "Partner testing is part of STI care, not a reason to delay emergency care."
     }
    ],
    "idea": "Someone with possible PID should call 999 or go to A&E for severe or worsening pelvic pain, sudden intense lower tummy pain, pain under the right ribs and shoulder, or faintness."
   },
   {
    "id": "pid-sba-cause",
    "kind": "tell apart",
    "story_step": "An infection that climbs",
    "stem": "A 20-year-old woman with pelvic pain, pain during sex and unusual discharge is diagnosed with PID. She has had two new sexual partners this year and does not use condoms.",
    "task": "What is the most likely cause of her PID?",
    "options": [
     {
      "t": "A sexually transmitted infection",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Bacteria after a hysteroscopy",
      "role": "elsewhere",
      "rows": [
       12,
       11
      ],
      "why": "Procedures that open the cervix raise the risk, but she has had none."
     },
     {
      "t": "Bacteria after a coil was fitted",
      "role": "elsewhere",
      "rows": [
       12,
       11
      ],
      "why": "A coil raises the risk of PID from vaginal bacteria, but she has none fitted."
     },
     {
      "t": "Bacteria after a previous birth",
      "role": "elsewhere",
      "rows": [
       12,
       11
      ],
      "why": "A previous birth raises the risk, but her history points to an STI."
     },
     {
      "t": "Bacteria after a miscarriage",
      "role": "elsewhere",
      "rows": [
       12,
       11
      ],
      "why": "A miscarriage can damage the cervix, but her history points to an STI."
     }
    ],
    "idea": "PID is usually caused by sexually transmitted infections such as chlamydia and gonorrhoea, but can also be caused by common vaginal bacteria."
   },
   {
    "id": "pid-sba-sex",
    "kind": "safety",
    "story_step": "Treatment",
    "stem": "A 26-year-old woman has started antibiotics for PID thought to come from an STI. She asks when she can have sex with her regular partner again.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "As soon as her pain has gone away",
      "role": "do not",
      "rows": [
       17
      ],
      "why": "She should wait until both have finished antibiotics, symptoms have gone and tests show the infection has gone."
     },
     {
      "t": "Once her own antibiotics are finished",
      "role": "do not",
      "rows": [
       17
      ],
      "why": "Her partner also needs to finish antibiotics, and tests must show the infection has gone."
     },
     {
      "t": "After her next period has ended",
      "role": "do not",
      "rows": [
       17
      ],
      "why": "Timing depends on finishing antibiotics, symptoms going and clear tests, not her periods."
     },
     {
      "t": "Straight away if they use a condom",
      "role": "do not",
      "rows": [
       17
      ],
      "why": "She is advised to stop having sex until treatment is complete; condoms are advised if she does have sex."
     },
     {
      "t": "When both are treated and tests are clear",
      "role": "key",
      "rows": [
       17,
       16
      ]
     }
    ],
    "idea": "People treated for PID should stop having sex until they and their partners have finished antibiotics, symptoms have gone and tests show the infection has gone."
   }
  ],
  "cards": [
   {
    "id": "pid-cause",
    "kind": "recall",
    "front": "Which infections usually cause PID?",
    "back": "Sexually transmitted infections such as chlamydia and gonorrhoea.",
    "rows": [
     11
    ],
    "story_step": "An infection that climbs"
   },
   {
    "id": "pid-partners",
    "kind": "recall",
    "front": "Who does a sexual health clinic contact when PID is thought to come from an STI?",
    "back": "Recent sexual partners, to ask them to get tested.",
    "rows": [
     16
    ],
    "story_step": "Treatment"
   }
  ]
 },
 "Peptic ulcer": {
  "order": "students",
  "questions": [
   {
    "id": "pu-999",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Urgent or emergency",
    "stem": "A 66-year-old man who takes ibuprofen most days vomits material that looks like ground coffee.",
    "task": "What should happen now?",
    "options": [
     {
      "t": "Call 999 or go to A&E",
      "role": "key",
      "rows": [
       8
      ]
     },
     {
      "t": "Book a GP appointment for this week",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "Vomit that looks like ground coffee needs 999 or A&E."
     },
     {
      "t": "Take an antacid and see how he feels",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "Vomiting blood or vomit like ground coffee needs 999 or A&E straight away."
     }
    ],
    "idea": "Vomiting bright red blood or vomit like ground coffee, or passing black, sticky stools, needs 999 or A&E."
   },
   {
    "id": "pu-causes",
    "kind": "why",
    "answer_first": true,
    "story_step": "Two main causes",
    "stem": "A woman has a stomach ulcer. Her GP wants to find out what caused it.",
    "task": "Which two causes matter most?",
    "options": [
     {
      "t": "Spicy food and a stressful job",
      "role": "elsewhere",
      "rows": [
       3
      ],
      "why": "The main causes are Helicobacter pylori infection and regular use of NSAIDs such as ibuprofen."
     },
     {
      "t": "H pylori infection and NSAIDs such as ibuprofen",
      "role": "key",
      "rows": [
       3
      ]
     },
     {
      "t": "A low-fibre diet and drinking coffee",
      "role": "elsewhere",
      "rows": [
       3
      ],
      "why": "The main causes are H pylori infection and regular use of anti-inflammatory painkillers."
     }
    ],
    "idea": "The main causes of stomach ulcers are Helicobacter pylori infection and regular use of NSAIDs such as ibuprofen."
   },
   {
    "id": "pu-urgent",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Urgent or emergency",
    "stem": "A man with ulcer-type tummy pain has lost weight without trying and finds swallowing difficult.",
    "task": "What is the most fitting next step?",
    "options": [
     {
      "t": "Routine GP visit in a few weeks",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Weight loss without trying or difficult swallowing needs an urgent GP appointment or NHS 111."
     },
     {
      "t": "Buy indigestion tablets from a pharmacy",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "These symptoms need an urgent GP appointment or NHS 111."
     },
     {
      "t": "Urgent GP appointment or NHS 111",
      "role": "key",
      "rows": [
       7
      ]
     }
    ],
    "idea": "With stomach ulcer symptoms, weight loss without trying, difficult or painful swallowing, a lump or repeated vomiting need an urgent GP appointment or NHS 111."
   }
  ],
  "cards": [
   {
    "id": "pu-duodenal",
    "kind": "recall",
    "front": "What is an ulcer in the intestine (rather than the stomach) called?",
    "back": "A duodenal ulcer.",
    "rows": [
     2
    ],
    "story_step": "Two main causes"
   },
   {
    "id": "pu-pain",
    "kind": "recall",
    "front": "When is stomach ulcer pain often worse?",
    "back": "At night.",
    "rows": [
     5
    ],
    "story_step": "What it feels like"
   },
   {
    "id": "pu-breath",
    "kind": "recall",
    "front": "Which breath test may be done for a suspected stomach ulcer?",
    "back": "A breath test for H pylori.",
    "rows": [
     9
    ],
    "story_step": "Find the cause, treat the cause"
   },
   {
    "id": "pu-gastroscopy",
    "kind": "recall",
    "front": "In a gastroscopy for a suspected stomach ulcer, what is passed into the stomach?",
    "back": "A thin, flexible camera tube, through the mouth.",
    "rows": [
     10
    ],
    "story_step": "Find the cause, treat the cause"
   }
  ]
 },
 "Pericarditis": {
  "order": "students",
  "questions": [
   {
    "id": "peri-inflamed-sac",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What becomes inflamed",
    "stem": "A patient with chest pain is told the protective fluid-filled sac around the heart is inflamed.",
    "task": "Which diagnosis names this inflammation?",
    "options": [
     {
      "t": "Acute myocarditis",
      "role": "elsewhere",
      "rows": [
       2,
       21
      ],
      "why": "Acute myocarditis and pericarditis can occur together. Inflammation of the protective sac is called pericarditis."
     },
     {
      "t": "Acute myocardial infarction",
      "role": "elsewhere",
      "rows": [
       2,
       22
      ],
      "why": "An acute myocardial infarction can have ECG changes that resemble acute pericarditis. The inflamed sac described here is pericarditis."
     },
     {
      "t": "Pericarditis",
      "role": "key",
      "rows": [
       2
      ]
     }
    ],
    "idea": "The pericardium is the protective fluid-filled sac around the heart. Inflammation of this sac is called pericarditis."
   },
   {
    "id": "peri-leaning-forward",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How chest pain and other symptoms show",
    "stem": "A patient with pericarditis reports sharp chest pain that is worse when coughing.",
    "task": "Which position tends to ease this pain?",
    "options": [
     {
      "t": "Lying flat on the back",
      "role": "do not",
      "rows": [
       6
      ],
      "why": "Lying down can worsen the pain. Leaning forward can ease it."
     },
     {
      "t": "Lying on the left side",
      "role": "do not",
      "rows": [
       6
      ],
      "why": "Lying down, especially on the left side, can worsen the pain."
     },
     {
      "t": "Leaning forward",
      "role": "key",
      "rows": [
       6
      ]
     }
    ],
    "idea": "Pericarditis pain usually worsens with lying down or coughing and improves on leaning forward."
   },
   {
    "id": "peri-ecg-mimics",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How tests help",
    "stem": "A person has chest pain and ECG abnormalities that resemble acute pericarditis.",
    "task": "How should the tracing be interpreted?",
    "options": [
     {
      "t": "Early repolarisation and acute MI can mimic it",
      "role": "key",
      "rows": [
       22
      ]
     },
     {
      "t": "This pattern establishes acute myocardial infarction by itself",
      "role": "do not",
      "rows": [
       22
      ],
      "why": "Acute myocardial infarction and acute pericarditis can have similar ECG abnormalities, so this pattern alone is not diagnostic of infarction."
     },
     {
      "t": "This pattern appears only in acute pericarditis",
      "role": "do not",
      "rows": [
       22
      ],
      "why": "Early repolarisation and acute myocardial infarction can produce ECG abnormalities that resemble acute pericarditis."
     }
    ],
    "idea": "Acute myocardial infarction and early repolarisation can both have ECG changes that resemble acute pericarditis."
   },
   {
    "id": "peri-cmr-acute-phase",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How tests help",
    "stem": "A patient with acute pericarditis undergoes cardiac magnetic resonance imaging.",
    "task": "What signal pattern is typical in this phase?",
    "options": [
     {
      "t": "Increases in T2-STIR signal and late gadolinium enhancement",
      "role": "key",
      "rows": [
       12
      ]
     },
     {
      "t": "Increased T2-STIR signal and reduced late gadolinium enhancement",
      "role": "do not",
      "rows": [
       12
      ],
      "why": "Both the T2-STIR signal and late gadolinium enhancement are typically increased in the acute phase."
     },
     {
      "t": "Loss of increased T2-STIR signal with late enhancement linked to severity",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "The increased T2-STIR signal disappears in the chronic phase. Late gadolinium enhancement then correlates with severity and outcomes."
     }
    ],
    "idea": "In the acute phase both T2-STIR signal and late gadolinium enhancement are typically increased on cardiac magnetic resonance imaging."
   },
   {
    "id": "peri-colchicine-after-painkillers",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How treatment changes with the cause and response",
    "stem": "A patient has pericarditis. Anti-inflammatory painkillers have not helped, and no bacterial cause is identified.",
    "task": "Which medicine may the GP prescribe at this stage?",
    "options": [
     {
      "t": "Steroids",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Steroids may be prescribed if colchicine is ineffective. Colchicine may be prescribed when anti-inflammatory painkillers have not worked."
     },
     {
      "t": "Colchicine",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "Antibiotics",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Antibiotics may be prescribed if bacterial infection is the cause. Colchicine may be used when anti-inflammatory painkillers are ineffective."
     }
    ],
    "idea": "A GP may prescribe colchicine when anti-inflammatory painkillers do not help or pericarditis keeps recurring."
   },
   {
    "id": "peri-bacterial-treatment",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How treatment changes with the cause and response",
    "stem": "A patient with pericarditis is found to have a bacterial cause. The clinician considers treatment directed at that cause.",
    "task": "Which class of medicine may be used for this purpose?",
    "options": [
     {
      "t": "An anti-inflammatory painkiller",
      "role": "elsewhere",
      "rows": [
       13,
       14
      ],
      "why": "Anti-inflammatory painkillers may ease symptoms such as pain. Antibiotics may be prescribed for a bacterial cause."
     },
     {
      "t": "A steroid",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Steroids may be used if colchicine is ineffective. Antibiotics may be prescribed if bacterial infection causes the pericarditis."
     },
     {
      "t": "An antibiotic",
      "role": "key",
      "rows": [
       14
      ]
     }
    ],
    "idea": "Treatment depends on the cause. Antibiotics may be prescribed if bacterial infection causes pericarditis."
   },
   {
    "id": "peri-constriction-pressure",
    "kind": "why",
    "answer_first": true,
    "story_step": "What can recur or complicate the illness",
    "stem": "An echocardiogram suggests constrictive physiology in a person with pericardial disease. Diastolic filling pressure is increased in both sides of the heart.",
    "task": "What pressure pattern with breathing also fits constriction?",
    "options": [
     {
      "t": "Breathing changes pressure in neither the chest nor the heart",
      "role": "do not",
      "rows": [
       20
      ],
      "why": "In constriction there is dissociation of intrathoracic and intracardiac pressures with respiration, and ventricular dependence with raised filling pressure on both sides."
     },
     {
      "t": "Pressure changes inside the chest and inside the heart are dissociated",
      "role": "key",
      "rows": [
       20
      ]
     },
     {
      "t": "Pressure changes inside the chest and inside the heart remain coupled",
      "role": "do not",
      "rows": [
       20
      ],
      "why": "Constrictive physiology shows dissociation between intrathoracic and intracardiac pressures with respiration."
     }
    ],
    "idea": "Constrictive physiology shows dissociation of intrathoracic and intracardiac pressures with respiration, plus interventricular dependence with increased diastolic filling pressures on both sides."
   }
  ],
  "cards": [
   {
    "id": "pericarditis-inflamed-structure",
    "kind": "recall",
    "front": "What structure is inflamed in pericarditis?",
    "back": "The pericardium, the protective fluid-filled sac around the heart.",
    "rows": [
     2
    ],
    "story_step": "What becomes inflamed"
   },
   {
    "id": "pericarditis-usual-cause",
    "kind": "trap",
    "front": "The exact cause of pericarditis is hard to confirm. What usually causes it?",
    "back": "A viral infection, such as a cold or flu.",
    "rows": [
     4
    ],
    "story_step": "What becomes inflamed"
   },
   {
    "id": "pericarditis-innate-immunity",
    "kind": "why",
    "front": "Which arm of the immune system typically mediates the inflammatory response in acute pericarditis?",
    "back": "Innate immunity.",
    "rows": [
     5
    ],
    "story_step": "What becomes inflamed"
   },
   {
    "id": "pericarditis-autoimmune-timing",
    "kind": "trap",
    "front": "When can pericardial symptoms appear in relation to other systemic manifestations of autoimmune disease?",
    "back": "They sometimes appear before the other systemic manifestations are present.",
    "rows": [
     3
    ],
    "story_step": "What becomes inflamed"
   },
   {
    "id": "pericarditis-pain-quality",
    "kind": "recall",
    "front": "How does the chest pain of pericarditis usually feel?",
    "back": "Sharp or stabbing.",
    "rows": [
     6
    ],
    "story_step": "How chest pain and other symptoms show"
   },
   {
    "id": "pericarditis-pain-relieving-position",
    "kind": "recall",
    "front": "What change in position can ease the chest pain of pericarditis?",
    "back": "Leaning forward.",
    "rows": [
     6
    ],
    "story_step": "How chest pain and other symptoms show"
   },
   {
    "id": "pericarditis-painful-joints",
    "kind": "recall",
    "front": "What joint symptom may accompany pericarditis?",
    "back": "Painful joints.",
    "rows": [
     8
    ],
    "story_step": "How chest pain and other symptoms show"
   },
   {
    "id": "pericarditis-first-imaging",
    "kind": "recall",
    "front": "What is the first-line imaging test for pericardial disease?",
    "back": "Transthoracic echocardiography.",
    "rows": [
     11
    ],
    "story_step": "How tests help"
   },
   {
    "id": "pericarditis-second-imaging",
    "kind": "recall",
    "front": "Which imaging method is a comprehensive second-line test for pericardial disease?",
    "back": "Cardiac magnetic resonance imaging.",
    "rows": [
     12
    ],
    "story_step": "How tests help"
   },
   {
    "id": "pericarditis-acute-mri",
    "kind": "recall",
    "front": "What typically happens to T2-STIR signal and late gadolinium enhancement on cardiac MRI in the acute phase of pericardial disease?",
    "back": "Both typically increase.",
    "rows": [
     12
    ],
    "story_step": "How tests help"
   },
   {
    "id": "pericarditis-colchicine",
    "kind": "recall",
    "front": "Which medicine may a GP prescribe for pericarditis if anti-inflammatory painkillers are ineffective?",
    "back": "Colchicine.",
    "rows": [
     14
    ],
    "story_step": "How treatment changes with the cause and response"
   },
   {
    "id": "pericarditis-steroids",
    "kind": "recall",
    "front": "What might a GP prescribe for pericarditis if colchicine is ineffective?",
    "back": "Steroids.",
    "rows": [
     14
    ],
    "story_step": "How treatment changes with the cause and response"
   },
   {
    "id": "pericarditis-antibiotics",
    "kind": "trap",
    "front": "When might a GP prescribe antibiotics for pericarditis?",
    "back": "If a bacterial infection is the cause.",
    "rows": [
     14
    ],
    "story_step": "How treatment changes with the cause and response"
   },
   {
    "id": "pericarditis-fluid-leak",
    "kind": "recall",
    "front": "What can leak into the pericardial sac when it is inflamed?",
    "back": "Blood or fluid.",
    "rows": [
     2
    ],
    "story_step": "What can recur or complicate the illness"
   },
   {
    "id": "pericarditis-vasculitis-recurrence",
    "kind": "why",
    "front": "How could long-term immunosuppressive treatment in vasculitis increase the risk of acute or recurrent pericarditis?",
    "back": "It might increase exposure to viral infections that could then lead to acute or recurrent pericarditis.",
    "rows": [
     17
    ],
    "story_step": "What can recur or complicate the illness"
   },
   {
    "id": "pericarditis-constriction-pressures",
    "kind": "recall",
    "front": "What happens to the relationship between intrathoracic and intracardiac pressures with respiration in constrictive physiology on echocardiography?",
    "back": "The pressures dissociate with respiration.",
    "rows": [
     20
    ],
    "story_step": "What can recur or complicate the illness"
   },
   {
    "id": "pericarditis-myocarditis-coexistence",
    "kind": "recall",
    "front": "Which other acute heart condition can occur together with acute pericarditis because their causes overlap?",
    "back": "Acute myocarditis.",
    "rows": [
     21
    ],
    "story_step": "What can recur or complicate the illness"
   }
  ]
 },
 "Peripheral arterial disease": {
  "order": "students",
  "questions": [
   {
    "id": "pad-fatty-deposits",
    "kind": "why",
    "answer_first": true,
    "story_step": "Why blood flow falls",
    "stem": "A person with peripheral arterial disease is told they have fatty deposits in their arteries.",
    "task": "How can the deposits affect blood flow to the legs?",
    "options": [
     {
      "t": "They widen arteries and increase flow to the legs",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Atherosclerotic deposits narrow or block arteries and can restrict blood flow to the legs."
     },
     {
      "t": "They narrow arteries but leave flow to the legs unchanged",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Narrowing or blockage caused by fatty deposits restricts blood flow to the legs."
     },
     {
      "t": "They narrow or block arteries and restrict flow",
      "role": "key",
      "rows": [
       2,
       3
      ]
     }
    ],
    "idea": "Atherosclerosis is the build-up of fatty deposits that narrow or block arteries and restrict blood flow to the legs."
   },
   {
    "id": "pad-claudication-pattern",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How leg symptoms differ",
    "stem": "A woman has leg pain when walking. It goes away a few minutes after she stops to rest.",
    "task": "Which presentation fits this pattern?",
    "options": [
     {
      "t": "Chronic limb-threatening ischaemia",
      "role": "elsewhere",
      "rows": [
       5,
       10
      ],
      "why": "Chronic limb-threatening ischaemia refers to rest pain, ulceration or necrosis. This pain goes away with rest."
     },
     {
      "t": "Intermittent claudication",
      "role": "key",
      "rows": [
       4,
       5,
       10
      ]
     },
     {
      "t": "Asymptomatic peripheral arterial disease",
      "role": "elsewhere",
      "rows": [
       4,
       5,
       10
      ],
      "why": "Peripheral arterial disease can be asymptomatic, but this patient has leg pain on walking that improves with rest."
     }
    ],
    "idea": "Exercise-related leg pain in intermittent claudication reflects insufficient oxygen supply to the muscles. The pain improves with rest."
   },
   {
    "id": "pad-rest-pain-and-ulcer",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How leg symptoms differ",
    "stem": "A patient with peripheral arterial disease now has leg pain at rest and a non-healing foot ulcer.",
    "task": "Which category fits these findings?",
    "options": [
     {
      "t": "Asymptomatic peripheral arterial disease",
      "role": "elsewhere",
      "rows": [
       4,
       10
      ],
      "why": "Asymptomatic disease has no symptoms. Rest pain and ulceration fit chronic limb-threatening ischaemia."
     },
     {
      "t": "Intermittent claudication",
      "role": "elsewhere",
      "rows": [
       5,
       10
      ],
      "why": "Intermittent claudication causes pain on walking that eases with rest. Rest pain and ulceration fit chronic limb-threatening ischaemia."
     },
     {
      "t": "Chronic limb-threatening ischaemia",
      "role": "key",
      "rows": [
       7,
       10
      ]
     }
    ],
    "idea": "Chronic limb-threatening ischaemia is the term for peripheral arterial disease with rest pain, ulceration or necrosis."
   },
   {
    "id": "pad-abpi-purpose",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How PAD is assessed",
    "stem": "A GP suspects peripheral arterial disease in someone with leg pain on walking. The GP wants to compare pressures in the arms and ankles.",
    "task": "Which test is used for this purpose?",
    "options": [
     {
      "t": "An examination of the legs alone",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Examining the legs is part of assessment. Comparing arm and ankle pressures is the role of the ankle brachial pressure index test."
     },
     {
      "t": "An ankle brachial pressure index test",
      "role": "key",
      "rows": [
       8
      ]
     },
     {
      "t": "A blood test as part of the assessment",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Blood tests may be arranged during assessment. The ankle brachial pressure index test assesses blood pressure and flow in the arms and ankles."
     }
    ],
    "idea": "The ankle brachial pressure index test may be used to assess pressure and blood flow in the arms and ankles when peripheral arterial disease is suspected."
   },
   {
    "id": "pad-smoking-advice",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What treatment can involve",
    "stem": "A man with peripheral arterial disease smokes and asks what this means for his leg symptoms.",
    "task": "Which advice applies to him?",
    "options": [
     {
      "t": "Avoid smoking only once the pain starts to occur at rest",
      "role": "do not",
      "rows": [
       6,
       11
      ],
      "why": "Rest pain may develop if the disease worsens. The advice to avoid smoking already applies after diagnosis, without waiting for rest pain."
     },
     {
      "t": "Avoid smoking because it can worsen the symptoms",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Continue smoking because it leaves leg symptoms unchanged",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "Smoking can worsen symptoms in people with peripheral arterial disease."
     }
    ],
    "idea": "Smoking can worsen peripheral arterial disease symptoms. People with a diagnosis should avoid smoking."
   },
   {
    "id": "pad-exercise-programme",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What treatment can involve",
    "stem": "A person with peripheral arterial disease discusses an exercise programme with the care team.",
    "task": "How might the programme be carried out?",
    "options": [
     {
      "t": "With professional help or on their own, where possible",
      "role": "key",
      "rows": [
       12
      ]
     },
     {
      "t": "Independently, with no role for professional help",
      "role": "do not",
      "rows": [
       12
      ],
      "why": "A healthcare professional can help with an exercise programme. Some people may be able to do it on their own."
     },
     {
      "t": "Only with professional supervision",
      "role": "do not",
      "rows": [
       12
      ],
      "why": "An exercise programme can be done with professional help, but it may also be possible to do it independently."
     }
    ],
    "idea": "An exercise programme may be part of treatment. It can be done with help from a healthcare professional or, where possible, independently."
   },
   {
    "id": "pad-surgery-purpose",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What treatment can involve",
    "stem": "A specialist discusses an operation to widen a narrowed artery in a person with peripheral arterial disease.",
    "task": "What is the aim of this procedure?",
    "options": [
     {
      "t": "Improve blood flow to the affected leg",
      "role": "key",
      "rows": [
       13
      ]
     },
     {
      "t": "Remove the affected leg to address severe pain",
      "role": "elsewhere",
      "rows": [
       13,
       14
      ],
      "why": "Amputation may be needed for severe pain when other treatments have not helped. Widening or unblocking an artery aims to improve blood flow."
     },
     {
      "t": "Address the higher risk of heart attack and stroke directly",
      "role": "elsewhere",
      "rows": [
       13,
       16
      ],
      "why": "Peripheral arterial disease carries a higher risk of heart attack and stroke. The operation described here aims to improve blood flow to the leg."
     }
    ],
    "idea": "Surgery that widens or unblocks arteries may be offered to improve blood flow to the legs."
   },
   {
    "id": "pad-gangrene-complication",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What treatment can involve",
    "stem": "A patient with peripheral arterial disease asks which development might mean a leg needs to be amputated.",
    "task": "Which finding can have this consequence?",
    "options": [
     {
      "t": "Walking pain that settles with rest",
      "role": "elsewhere",
      "rows": [
       5,
       14,
       15
      ],
      "why": "Pain on walking that settles with rest is intermittent claudication. Gangrene may mean the leg needs amputation."
     },
     {
      "t": "Gangrene in the affected leg",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "Peripheral arterial disease without symptoms",
      "role": "elsewhere",
      "rows": [
       4,
       14,
       15
      ],
      "why": "Peripheral arterial disease can have no symptoms. Gangrene, as a complication in the leg, can lead to amputation."
     }
    ],
    "idea": "Ulceration and gangrene are possible complications of peripheral arterial disease and may mean the affected leg needs amputation."
   },
   {
    "id": "pad-asymptomatic-systemic-risk",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Why risks extend beyond leg pain",
    "stem": "A person with peripheral arterial disease has no leg symptoms and asks about their future risks.",
    "task": "Which explanation should they receive?",
    "options": [
     {
      "t": "Risk is higher for leg ischaemia as well as heart attack and stroke",
      "role": "key",
      "rows": [
       17
      ]
     },
     {
      "t": "Risk of local and systemic events increases only once symptoms appear",
      "role": "do not",
      "rows": [
       17
      ],
      "why": "Increased risk of local ischaemic events and systemic complications is also reported in people with asymptomatic disease."
     },
     {
      "t": "Risk is higher for leg ischaemia but unchanged for heart attack and stroke",
      "role": "do not",
      "rows": [
       17
      ],
      "why": "Even without symptoms, peripheral arterial disease carries increased local and systemic risks, including heart attack and stroke."
     }
    ],
    "idea": "Even in asymptomatic peripheral arterial disease, local ischaemic events, heart attack, stroke and increased mortality are reported risks."
   }
  ],
  "cards": [
   {
    "id": "pad-affected-blood-supply",
    "kind": "recall",
    "front": "Which part of the body has its blood supply affected by peripheral arterial disease?",
    "back": "The legs.",
    "rows": [
     2
    ],
    "story_step": "Why blood flow falls"
   },
   {
    "id": "pad-fatty-deposits",
    "kind": "why",
    "front": "How does atherosclerosis restrict blood flow to the legs in peripheral arterial disease?",
    "back": "Fatty deposits narrow or block the arteries.",
    "rows": [
     3
    ],
    "story_step": "Why blood flow falls"
   },
   {
    "id": "pad-exertional-mechanism",
    "kind": "why",
    "front": "Why can exercise cause leg pain in peripheral arterial disease?",
    "back": "The muscles receive insufficient oxygen during exercise.",
    "rows": [
     4
    ],
    "story_step": "Why blood flow falls"
   },
   {
    "id": "pad-no-symptoms",
    "kind": "trap",
    "front": "What symptom pattern can peripheral arterial disease have in a person without claudication or any other leg symptoms?",
    "back": "It can be asymptomatic.",
    "rows": [
     4
    ],
    "story_step": "How leg symptoms differ"
   },
   {
    "id": "pad-claudication-name",
    "kind": "recall",
    "front": "What is leg pain on walking that goes away after stopping and resting sometimes called in peripheral arterial disease?",
    "back": "Intermittent claudication.",
    "rows": [
     5
    ],
    "story_step": "How leg symptoms differ"
   },
   {
    "id": "pad-claudication-time",
    "kind": "recall",
    "front": "How long does someone with typical intermittent claudication from peripheral arterial disease need to rest for the pain to go away?",
    "back": "A few minutes.",
    "rows": [
     5
    ],
    "story_step": "How leg symptoms differ"
   },
   {
    "id": "pad-progressive-pain",
    "kind": "trap",
    "front": "How can the timing of leg pain change as peripheral arterial disease worsens?",
    "back": "Pain can become constant and occur at rest, and it may be worse at night.",
    "rows": [
     6
    ],
    "story_step": "How leg symptoms differ"
   },
   {
    "id": "pad-wound-healing",
    "kind": "recall",
    "front": "How can peripheral arterial disease affect sores, wounds or ulcers on the legs and feet?",
    "back": "They may fail to heal.",
    "rows": [
     7
    ],
    "story_step": "How leg symptoms differ"
   },
   {
    "id": "pad-current-term",
    "kind": "recall",
    "front": "Which term has replaced critical limb ischaemia in peripheral arterial disease?",
    "back": "Chronic limb-threatening ischaemia.",
    "rows": [
     10
    ],
    "story_step": "How leg symptoms differ"
   },
   {
    "id": "pad-leg-examination",
    "kind": "recall",
    "front": "What part of the body will a GP examine if they suspect peripheral arterial disease?",
    "back": "The legs.",
    "rows": [
     8
    ],
    "story_step": "How PAD is assessed"
   },
   {
    "id": "pad-exercise-support",
    "kind": "recall",
    "front": "How can an exercise programme be delivered for a person with peripheral arterial disease?",
    "back": "With the help of a healthcare professional, or the person may be able to do it on their own.",
    "rows": [
     12
    ],
    "story_step": "What treatment can involve"
   },
   {
    "id": "pad-surgery-purpose",
    "kind": "why",
    "front": "How may surgery improve blood flow to the legs in peripheral arterial disease?",
    "back": "It may widen or unblock the arteries.",
    "rows": [
     13
    ],
    "story_step": "What treatment can involve"
   },
   {
    "id": "pad-severe-pain-amputation",
    "kind": "recall",
    "front": "What may be needed if leg pain from peripheral arterial disease is severe and other treatments have not helped?",
    "back": "Amputation of the affected leg.",
    "rows": [
     14
    ],
    "story_step": "What treatment can involve"
   },
   {
    "id": "pad-dementia-risk",
    "kind": "recall",
    "front": "Which form of dementia is a higher risk in people with peripheral arterial disease?",
    "back": "Vascular dementia.",
    "rows": [
     16
    ],
    "story_step": "Why risks extend beyond leg pain"
   }
  ]
 },
 "Pleural effusion": {
  "order": "students",
  "questions": [
   {
    "id": "pleural-tb-laterality",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How tuberculous effusion differs",
    "stem": "A patient with tuberculous pleural effusion has a chest scan.",
    "task": "Which pattern best describes this type of effusion?",
    "options": [
     {
      "t": "It is typically unilateral and consistently large",
      "role": "do not",
      "rows": [
       37
      ],
      "why": "The effusion is typically unilateral, but it can vary widely in size."
     },
     {
      "t": "It is typically bilateral and remains similar in size",
      "role": "do not",
      "rows": [
       37
      ],
      "why": "The effusion is typically unilateral, and its size can vary widely."
     },
     {
      "t": "It is typically unilateral and can vary widely in size",
      "role": "key",
      "rows": [
       37
      ]
     }
    ],
    "idea": "Tuberculous pleural effusion is typically unilateral. Its size can vary widely."
   },
   {
    "id": "pleural-tb-thoracoscopy-appearance",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What thoracoscopy can add",
    "stem": "At thoracoscopy, the pleura has diffuse pale micronodules on a hyperaemic background.",
    "task": "Which cause is strongly suggested by this appearance?",
    "options": [
     {
      "t": "Organising pleural infection with a pleural peel",
      "role": "elsewhere",
      "rows": [
       23,
       41
      ],
      "why": "An organising pleural infection forms a pleural peel. Diffuse pale micronodules on a hyperaemic background are characteristic of tuberculous involvement."
     },
     {
      "t": "Malignant pleural involvement",
      "role": "elsewhere",
      "rows": [
       41,
       42
      ],
      "why": "Atypical tuberculous appearances may mimic malignant involvement. The classic micronodular appearance on a hyperaemic background is highly specific for tuberculosis."
     },
     {
      "t": "Tuberculous pleural involvement",
      "role": "key",
      "rows": [
       41
      ]
     }
    ],
    "idea": "A strawberry-like pleural surface with pale micronodules on a hyperaemic background, or sago-like nodules, is highly specific for tuberculous involvement."
   },
   {
    "id": "pleural-lung-trapping",
    "kind": "why",
    "answer_first": true,
    "story_step": "What affects treatment and outcomes",
    "stem": "Pleurodesis is considered for a patient whose trapped lung fails to re-expand to its normal position.",
    "task": "Why can pleurodesis fail in this situation?",
    "options": [
     {
      "t": "The two pleural layers cannot come together sufficiently",
      "role": "key",
      "rows": [
       18
      ]
     },
     {
      "t": "The two pleural layers are already in full contact",
      "role": "do not",
      "rows": [
       18
      ],
      "why": "The trapped lung fails to re-expand. The pleural layers cannot come together enough for pleurodesis."
     },
     {
      "t": "Too few malignant cells reach the pleural fluid",
      "role": "elsewhere",
      "rows": [
       14,
       18
      ],
      "why": "Few malignant cells in fluid can reduce the yield of cytology. In this case, the problem for pleurodesis is insufficient contact between the pleural layers."
     }
    ],
    "idea": "A trapped lung does not re-expand to its normal position. The two pleural layers may fail to come close enough for successful pleurodesis."
   },
   {
    "id": "pleural-malignant-cells-prognosis",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What affects treatment and outcomes",
    "stem": "Malignant cells are found in a person's pleural fluid.",
    "task": "What does this indicate about their cancer?",
    "options": [
     {
      "t": "It can be classed as benign because the cells are outside the primary tumour",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Finding malignant cells in pleural fluid or tissue confirms disseminated or advanced cancer."
     },
     {
      "t": "It is disseminated or advanced and is associated with shorter life expectancy",
      "role": "key",
      "rows": [
       3
      ]
     },
     {
      "t": "It is localised and has no association with lower life expectancy",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Malignant cells in pleural fluid or tissue confirm disseminated or advanced cancer and are associated with a lower life expectancy."
     }
    ],
    "idea": "Malignant cells in pleural fluid or tissue confirm disseminated or advanced cancer and are associated with a lower life expectancy."
   },
   {
    "id": "pl-sba-ada",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How tuberculous effusion is investigated",
    "stem": "A 26-year-old man moved to the UK two months ago from a country with a high prevalence of tuberculosis. He has had three weeks of fever, night sweats, a non-productive cough and pleuritic chest pain. A chest X-ray shows a unilateral moderate pleural effusion. Diagnostic aspiration shows a lymphocyte-predominant exudate.",
    "task": "Which further pleural fluid finding would most strongly support the likely diagnosis?",
    "options": [
     {
      "t": "Raised adenosine deaminase",
      "role": "key",
      "rows": [
       35,
       37
      ]
     },
     {
      "t": "Adenocarcinoma cells on immunohistochemistry",
      "role": "elsewhere",
      "rows": [
       15
      ],
      "why": "Immunohistochemistry separates reactive mesothelial cells from mesothelioma and adenocarcinoma metastases."
     },
     {
      "t": "Malignant cells on cytology",
      "role": "elsewhere",
      "rows": [
       3,
       14
      ],
      "why": "Malignant cells in the fluid confirm disseminated cancer, not tuberculosis."
     },
     {
      "t": "Fibrinopurulent fluid",
      "role": "elsewhere",
      "rows": [
       23
      ],
      "why": "A fibrinopurulent stage belongs to pleural infection, after the simple exudate stage."
     }
    ],
    "idea": "A lymphocyte-predominant exudate with raised ADA is highly suggestive of tuberculosis in high-prevalence settings; cultures from pleural fluid have a low yield."
   },
   {
    "id": "pl-sba-next-step",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What thoracoscopy can add",
    "stem": "A 68-year-old man who worked for many years as a shipyard fitter with asbestos exposure has a unilateral pleural effusion. He has lived in the UK all his life. Aspiration shows an exudate without lymphocyte predominance, adenosine deaminase is not raised and cytology shows no malignant cells. He is being seen in a well-resourced UK hospital.",
    "task": "What is the most appropriate next step to reach a diagnosis?",
    "options": [
     {
      "t": "Repeat ultrasound-guided thoracentesis",
      "role": "elsewhere",
      "rows": [
       43
      ],
      "why": "Repeating thoracentesis is a reasonable alternative where thoracoscopy is not easily accessible."
     },
     {
      "t": "Calculation of a LENT score",
      "role": "elsewhere",
      "rows": [
       19
      ],
      "why": "The LENT score estimates mortality risk in malignant pleural effusion; it does not make the diagnosis."
     },
     {
      "t": "Empirical anti-tuberculous treatment",
      "role": "do not",
      "rows": [
       35
      ],
      "why": "In a low-prevalence region, no lymphocyte predominance and no raised ADA make tuberculosis unlikely."
     },
     {
      "t": "Thoracoscopy with biopsy",
      "role": "key",
      "rows": [
       43,
       35,
       24
      ]
     }
    ],
    "idea": "Medical thoracoscopy gives the highest diagnostic yield for pleural malignancy and tuberculosis; negative cytology does not exclude malignancy because few malignant cells may reach the fluid."
   },
   {
    "id": "pl-sba-thoracoscopy",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What thoracoscopy can add",
    "stem": "A 31-year-old woman from a region with a high prevalence of tuberculosis has a unilateral exudative pleural effusion. At medical thoracoscopy the pleura shows diffuse pale micronodules on a hyperaemic background, with nodules resembling sago pearls.",
    "task": "What is the most likely cause of the effusion?",
    "options": [
     {
      "t": "Organising pleural infection",
      "role": "elsewhere",
      "rows": [
       23
      ],
      "why": "The organising stage of pleural infection forms a pleural peel."
     },
     {
      "t": "Metastatic adenocarcinoma",
      "role": "elsewhere",
      "rows": [
       2,
       15
      ],
      "why": "Malignant effusion is common, but this thoracoscopic pattern is considered highly specific for tuberculosis."
     },
     {
      "t": "Tuberculous pleurisy",
      "role": "key",
      "rows": [
       41,
       26
      ]
     },
     {
      "t": "Malignant pleural mesothelioma",
      "role": "elsewhere",
      "rows": [
       15,
       24
      ],
      "why": "Mesothelioma is suspected after asbestos exposure; the strawberry-like and sago-like pattern is highly specific for tuberculosis."
     }
    ],
    "idea": "Diffuse pale micronodules on a hyperaemic background (strawberry-like pleura) and sago-like nodules are highly specific for tuberculous pleurisy, though atypical patterns can mimic malignancy."
   }
  ],
  "cards": [
   {
    "id": "pleural-02",
    "kind": "recall",
    "front": "Which symptom frequently accompanies malignant pleural effusion?",
    "back": "Dyspnoea.",
    "rows": [
     6
    ],
    "story_step": "How malignant effusion shows"
   },
   {
    "id": "pleural-03",
    "kind": "why",
    "front": "Why can malignant pleural effusion cause early satiety?",
    "back": "The effusion presses on the stomach.",
    "rows": [
     7
    ],
    "story_step": "How malignant effusion shows"
   },
   {
    "id": "pleural-04",
    "kind": "trap",
    "front": "Besides size, what influences dyspnoea in malignant pleural effusion?",
    "back": "How quickly the fluid accumulates and any underlying cardiorespiratory comorbidities.",
    "rows": [
     6
    ],
    "story_step": "How malignant effusion shows"
   },
   {
    "id": "pleural-05",
    "kind": "recall",
    "front": "What is currently the most common form of extrapulmonary tuberculosis?",
    "back": "Tuberculous pleural effusion.",
    "rows": [
     26
    ],
    "story_step": "How tuberculous effusion differs"
   },
   {
    "id": "pleural-06",
    "kind": "recall",
    "front": "In industrialised countries, when in the course of tuberculosis does a tuberculous pleural effusion typically occur?",
    "back": "It is typically a post-primary manifestation.",
    "rows": [
     28
    ],
    "story_step": "How tuberculous effusion differs"
   },
   {
    "id": "pleural-07",
    "kind": "recall",
    "front": "How is tuberculous pleural effusion typically distributed between the two sides of the chest?",
    "back": "It is typically unilateral.",
    "rows": [
     37
    ],
    "story_step": "How tuberculous effusion differs"
   },
   {
    "id": "pleural-08",
    "kind": "why",
    "front": "What local immune response helps explain the low bacterial load in tuberculous pleural effusion?",
    "back": "Strong infiltration by Th1-type T cells creates a localised immune environment.",
    "rows": [
     30
    ],
    "story_step": "How tuberculous effusion differs"
   },
   {
    "id": "pleural-10",
    "kind": "why",
    "front": "Why might a tumour below the serous layer be missed on pleural fluid cytology?",
    "back": "Few malignant cells may reach the pleural space.",
    "rows": [
     14
    ],
    "story_step": "How malignant effusion is investigated"
   },
   {
    "id": "pleural-11",
    "kind": "recall",
    "front": "Which technique uses panels of antibodies to distinguish reactive mesothelial cells from malignancy?",
    "back": "Immunohistochemistry.",
    "rows": [
     15
    ],
    "story_step": "How malignant effusion is investigated"
   },
   {
    "id": "pleural-14",
    "kind": "recall",
    "front": "In a high-prevalence setting, what does a lymphocyte-predominant pleural exudate with raised adenosine deaminase strongly suggest?",
    "back": "Tuberculosis.",
    "rows": [
     35
    ],
    "story_step": "How tuberculous effusion is investigated"
   },
   {
    "id": "pleural-18",
    "kind": "recall",
    "front": "What creates the strawberry-like appearance in tuberculous pleural effusion on medical thoracoscopy?",
    "back": "Diffuse pale micronodules against a hyperaemic background.",
    "rows": [
     41
    ],
    "story_step": "What thoracoscopy can add"
   },
   {
    "id": "pleural-19",
    "kind": "trap",
    "front": "What can atypical endoscopic findings of tuberculous pleurisy closely resemble?",
    "back": "Malignant pleural involvement.",
    "rows": [
     42
    ],
    "story_step": "What thoracoscopy can add"
   },
   {
    "id": "pleural-20",
    "kind": "recall",
    "front": "If medical thoracoscopy is hard to access, what can be repeated before considering pleural biopsy?",
    "back": "Ultrasound-guided thoracentesis may reasonably be repeated.",
    "rows": [
     43
    ],
    "story_step": "What thoracoscopy can add"
   },
   {
    "id": "pleural-21",
    "kind": "why",
    "front": "Why can a trapped lung cause pleurodesis to fail?",
    "back": "The lung does not re-expand to its normal position, so the two pleural layers cannot come together enough.",
    "rows": [
     18
    ],
    "story_step": "What affects treatment and outcomes"
   },
   {
    "id": "pleural-22",
    "kind": "recall",
    "front": "What outcome does the LENT score estimate in malignant pleural effusion?",
    "back": "Risk of mortality.",
    "rows": [
     19
    ],
    "story_step": "What affects treatment and outcomes"
   },
   {
    "id": "pleural-23",
    "kind": "why",
    "front": "Why estimate survival when planning care for malignant pleural effusion?",
    "back": "It can help select a more suitable treatment.",
    "rows": [
     19
    ],
    "story_step": "What affects treatment and outcomes"
   },
   {
    "id": "pleural-24",
    "kind": "recall",
    "front": "What stage of cancer does finding malignant cells in pleural fluid or tissue confirm?",
    "back": "Disseminated or advanced cancer.",
    "rows": [
     3
    ],
    "story_step": "What affects treatment and outcomes"
   }
  ]
 },
 "Polycystic ovary syndrome": {
  "order": "students",
  "questions": [
   {
    "id": "pcos-sba-fertility",
    "kind": "next step",
    "story_step": "Treatment and lifestyle",
    "stem": "A 29-year-old woman with polyendocrine metabolic ovarian syndrome (PMOS, formerly PCOS) has been trying to get pregnant for over a year. Her periods are irregular with long gaps. She has a healthy weight and exercises regularly.",
    "task": "Which medicine is used to improve her fertility?",
    "options": [
     {
      "t": "The combined pill",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "The combined pill treats irregular periods and is not used while trying to conceive."
     },
     {
      "t": "Clomifene",
      "role": "key",
      "rows": [
       10,
       12
      ]
     },
     {
      "t": "Spironolactone",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Spironolactone reduces facial and body hair growth, not fertility."
     },
     {
      "t": "Eflornithine",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Eflornithine reduces facial hair growth, not fertility."
     },
     {
      "t": "A weight loss medicine",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Weight loss medicines are for people who are overweight; she has a healthy weight."
     }
    ],
    "idea": "In PMOS, problems getting pregnant are usually because the ovaries do not release an egg each month, and clomifene may be used to improve fertility."
   },
   {
    "id": "pcos-sba-hair",
    "kind": "next step",
    "story_step": "Treatment and lifestyle",
    "stem": "A 24-year-old woman with polyendocrine metabolic ovarian syndrome (PMOS, formerly PCOS) is distressed by hair growth on her chin and upper lip. She is not trying to get pregnant.",
    "task": "Which medicine is most appropriate for this symptom?",
    "options": [
     {
      "t": "Metformin",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Metformin is used for tiredness and weight problems in PMOS."
     },
     {
      "t": "Clomifene",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Clomifene improves fertility; it does not reduce hair growth."
     },
     {
      "t": "The progestogen-only pill",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "The progestogen-only pill is used for irregular periods."
     },
     {
      "t": "Eflornithine",
      "role": "key",
      "rows": [
       10
      ]
     },
     {
      "t": "An IUS",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "An IUS is used for irregular periods."
     }
    ],
    "idea": "Spironolactone or eflornithine may be used to reduce facial and body hair growth in PMOS."
   },
   {
    "id": "pcos-sba-drilling",
    "kind": "next step",
    "story_step": "Treatment and lifestyle",
    "stem": "A 31-year-old woman with polyendocrine metabolic ovarian syndrome (PMOS, formerly PCOS) has not become pregnant despite weight loss, regular exercise and fertility medicine. Her ovaries still do not release an egg each month.",
    "task": "Which procedure may her doctor suggest?",
    "options": [
     {
      "t": "Insertion of an IUS",
      "role": "elsewhere",
      "rows": [
       10,
       13
      ],
      "why": "An IUS treats irregular periods and would not help pregnancy."
     },
     {
      "t": "Electrolysis",
      "role": "elsewhere",
      "rows": [
       14,
       13
      ],
      "why": "Electrolysis removes unwanted hair; it does not help release eggs."
     },
     {
      "t": "Laparoscopic ovarian drilling",
      "role": "key",
      "rows": [
       13,
       12
      ]
     },
     {
      "t": "An ultrasound scan of the ovaries",
      "role": "elsewhere",
      "rows": [
       8,
       13
      ],
      "why": "An ultrasound is a test for PMOS, not a treatment."
     },
     {
      "t": "Laser hair removal",
      "role": "elsewhere",
      "rows": [
       14,
       13
      ],
      "why": "Laser hair removal treats unwanted hair, not fertility."
     }
    ],
    "idea": "If other PMOS treatments have not worked, laparoscopic ovarian drilling may help release more eggs and sometimes raise the chance of pregnancy."
   }
  ],
  "cards": [
   {
    "id": "pcos-fertility",
    "kind": "why",
    "front": "Why does PMOS usually cause problems getting pregnant?",
    "back": "The ovaries do not release an egg each month.",
    "rows": [
     12
    ],
    "story_step": "Treatment and lifestyle"
   },
   {
    "id": "pcos-clomifene",
    "kind": "recall",
    "front": "Which medicine may improve fertility in PMOS?",
    "back": "Clomifene.",
    "rows": [
     10
    ],
    "story_step": "Treatment and lifestyle"
   },
   {
    "id": "pcos-drilling",
    "kind": "recall",
    "front": "Which procedure may help release more eggs when other PMOS treatments have failed?",
    "back": "Laparoscopic ovarian drilling.",
    "rows": [
     13
    ],
    "story_step": "Treatment and lifestyle"
   }
  ]
 },
 "Pulmonary embolism": {
  "order": "students",
  "questions": [
   {
    "id": "pe-usual-source",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What blocks the artery",
    "stem": "A patient has an acute pulmonary embolism. A clot blocks one of his pulmonary arteries.",
    "task": "Where does the obstructing material most often come from?",
    "options": [
     {
      "t": "The pulmonary artery itself",
      "role": "do not",
      "rows": [
       4,
       5
      ],
      "why": "The clot usually travels to the lungs before it causes a blockage. Most embolic material comes from the lower limbs."
     },
     {
      "t": "A lower limb",
      "role": "key",
      "rows": [
       4,
       5
      ]
     },
     {
      "t": "An upper limb",
      "role": "elsewhere",
      "rows": [
       5,
       7
      ],
      "why": "An arm clot can cause pain and swelling. Most pulmonary emboli come from thrombotic material that dislodges from the lower limbs."
     }
    ],
    "idea": "Most pulmonary emboli come from thrombotic material that dislodges from the lower limbs and obstructs a pulmonary artery."
   },
   {
    "id": "pe-chest-pain",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "When to suspect pulmonary embolism",
    "stem": "A woman with sudden difficulty breathing also reports chest pain. A pulmonary embolism is suspected.",
    "task": "Which pattern of chest pain supports this suspicion?",
    "options": [
     {
      "t": "It eases on breathing in",
      "role": "do not",
      "rows": [
       6
      ],
      "why": "Pain linked to PE can worsen when the person breathes in."
     },
     {
      "t": "It stays the same on breathing in",
      "role": "do not",
      "rows": [
       6
      ],
      "why": "The symptom described for PE is pain that gets worse on inspiration."
     },
     {
      "t": "It worsens on breathing in",
      "role": "key",
      "rows": [
       6
      ]
     }
    ],
    "idea": "Chest pain that worsens with inspiration can accompany sudden difficulty breathing in pulmonary embolism."
   },
   {
    "id": "pe-acute-ventricular-strain",
    "kind": "why",
    "answer_first": true,
    "story_step": "How the right ventricle comes under strain",
    "stem": "A patient has an acute pulmonary embolism. His pulmonary artery pressure rises abruptly.",
    "task": "Which pattern follows as right ventricular afterload rises?",
    "options": [
     {
      "t": "Both ventricles dilate as the afterload rises",
      "role": "do not",
      "rows": [
       25
      ],
      "why": "The right ventricle dilates but the left ventricle underfills."
     },
     {
      "t": "The right ventricle dilates and the left underfills",
      "role": "key",
      "rows": [
       25
      ]
     },
     {
      "t": "The left ventricle dilates and the right underfills",
      "role": "do not",
      "rows": [
       25
      ],
      "why": "It is the right ventricle that dilates as its afterload rises. The left ventricle underfills."
     }
    ],
    "idea": "The pulmonary artery pressure rise increases right ventricular afterload. As the right ventricle dilates, the left ventricle underfills."
   },
   {
    "id": "pe-diagnostic-sequence",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How diagnosis and risk assessment fit together",
    "stem": "A clinician assesses a patient with suspected pulmonary embolism using a sequential diagnostic strategy.",
    "task": "What comes first?",
    "options": [
     {
      "t": "Assess pre-test probability",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Arrange thoracic imaging",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Thoracic imaging follows the initial pre-test probability assessment in the sequential strategy."
     },
     {
      "t": "Measure the D-dimer level",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "D-dimer testing follows the assessment of pre-test probability when indicated."
     }
    ],
    "idea": "The sequence starts with pre-test probability assessment. It includes D-dimer when indicated and thoracic imaging."
   },
   {
    "id": "pe-ct-right-ventricular-dysfunction",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How diagnosis and risk assessment fit together",
    "stem": "A patient with pulmonary embolism has a CT pulmonary angiogram.",
    "task": "Which finding would indicate right ventricular dysfunction?",
    "options": [
     {
      "t": "A decrease in pulmonary artery diameter",
      "role": "do not",
      "rows": [
       37
      ],
      "why": "The CTPA findings in right ventricular dysfunction include pulmonary artery enlargement."
     },
     {
      "t": "A reduction in the right-to-left ventricular diameter ratio",
      "role": "do not",
      "rows": [
       37
      ],
      "why": "The right-to-left ventricular end-diastolic diameter ratio is elevated in right ventricular dysfunction."
     },
     {
      "t": "Bowing of the interventricular septum",
      "role": "key",
      "rows": [
       35,
       37
      ]
     }
    ],
    "idea": "Interventricular septal bowing is a CT pulmonary angiogram sign of right ventricular dysfunction. In pulmonary embolism, right ventricular dysfunction is associated with adverse outcomes."
   },
   {
    "id": "pe-high-risk-reperfusion",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How risk changes treatment",
    "stem": "A patient with acute high-risk pulmonary embolism receives organ support.",
    "task": "Which treatment strategy is used alongside this support?",
    "options": [
     {
      "t": "Prompt reperfusion with thrombolysis or thrombectomy",
      "role": "key",
      "rows": [
       42
      ]
     },
     {
      "t": "Systemic anticoagulation as the main treatment",
      "role": "elsewhere",
      "rows": [
       42,
       43
      ],
      "why": "Systemic anticoagulation is the main treatment in intermediate-risk PE. High-risk acute PE relies on organ support and prompt reperfusion."
     },
     {
      "t": "An inferior vena cava filter as the main treatment",
      "role": "elsewhere",
      "rows": [
       42,
       52
      ],
      "why": "A filter is not the main treatment for high-risk PE: it can be considered in particular situations, such as recurrent PE despite therapeutic anticoagulation or a contraindication to anticoagulation."
     }
    ],
    "idea": "High-risk acute pulmonary embolism calls for organ support and prompt reperfusion, with thrombolysis or percutaneous or surgical thrombectomy."
   },
   {
    "id": "pe-intermediate-risk-treatment",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How risk changes treatment",
    "stem": "A patient is diagnosed with intermediate-risk pulmonary embolism.",
    "task": "Which treatment is the main approach for patients in this risk group?",
    "options": [
     {
      "t": "Surgical embolectomy",
      "role": "elsewhere",
      "rows": [
       43
      ],
      "why": "Surgical embolectomy is one option. Systemic anticoagulation is the main approach in this risk group."
     },
     {
      "t": "Systemic anticoagulation",
      "role": "key",
      "rows": [
       43
      ]
     },
     {
      "t": "Routine systemic thrombolysis",
      "role": "do not",
      "rows": [
       43,
       50
      ],
      "why": "Routine systemic thrombolysis is not recommended in intermediate-risk pulmonary embolism."
     }
    ],
    "idea": "Systemic anticoagulation is the main treatment in intermediate-risk PE. Routine systemic thrombolysis is not recommended."
   },
   {
    "id": "pe-outpatient-selection",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How risk changes treatment",
    "stem": "A patient with pulmonary embolism is classed as low risk using the simplified pulmonary embolism severity index. The team considers outpatient treatment.",
    "task": "Which additional finding supports this plan?",
    "options": [
     {
      "t": "No right ventricular dysfunction on imaging",
      "role": "key",
      "rows": [
       35,
       55
      ]
     },
     {
      "t": "A high natriuretic peptide concentration",
      "role": "elsewhere",
      "rows": [
       39,
       55
      ],
      "why": "High BNP or NT-proBNP levels have been linked to clinical worsening in acute PE."
     },
     {
      "t": "A rise in cardiac troponin",
      "role": "elsewhere",
      "rows": [
       38,
       55
      ],
      "why": "Elevated troponin in PE has been associated with short-term mortality and adverse outcomes."
     }
    ],
    "idea": "In selected patients, outpatient treatment appears safe when the relevant criteria class them as low risk and they have no right ventricular dysfunction."
   },
   {
    "id": "pe-filter-recurrence",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How risk changes treatment",
    "stem": "A patient has a recurrent intermediate-risk pulmonary embolism while on therapeutic anticoagulation.",
    "task": "Which additional option can be considered because of the recurrence?",
    "options": [
     {
      "t": "Place an inferior vena cava filter",
      "role": "key",
      "rows": [
       52
      ]
     },
     {
      "t": "Give routine systemic thrombolysis",
      "role": "do not",
      "rows": [
       50,
       52
      ],
      "why": "Routine systemic thrombolysis is not recommended for intermediate-risk PE. The option specifically linked to recurrence despite therapeutic anticoagulation is a filter."
     },
     {
      "t": "Arrange outpatient treatment as a low-risk case",
      "role": "elsewhere",
      "rows": [
       52,
       55
      ],
      "why": "Outpatient treatment appears safe only in selected patients identified as low risk who have no right ventricular dysfunction. Recurrence during therapeutic anticoagulation is a reason a filter can be considered."
     }
    ],
    "idea": "Recurrent PE despite therapeutic anticoagulation is one situation in which an inferior vena cava filter can be considered."
   },
   {
    "id": "pe-chronic-right-ventricular-ischaemia",
    "kind": "why",
    "answer_first": true,
    "story_step": "Recovery and prevention",
    "stem": "A patient with chronic thromboembolic pulmonary hypertension after pulmonary embolism develops right ventricular dilatation and wall hypertrophy.",
    "task": "Why can the right ventricular muscle become ischaemic?",
    "options": [
     {
      "t": "Clot-induced hypoxia triggers local vasoconstriction",
      "role": "elsewhere",
      "rows": [
       27,
       57
      ],
      "why": "In acute pulmonary embolism, hypoxia can trigger local vasoconstriction and raise right ventricular afterload. In this chronic complication, right ventricular growth raises oxygen demand beyond the supply."
     },
     {
      "t": "An abrupt pressure rise makes the left ventricle underfill",
      "role": "elsewhere",
      "rows": [
       25,
       57
      ],
      "why": "This pattern is described during acute PE. In chronic thromboembolic pulmonary hypertension, dilatation and wall hypertrophy raise right ventricular oxygen demand beyond the supply."
     },
     {
      "t": "Its oxygen demand outstrips coronary blood supply",
      "role": "key",
      "rows": [
       57
      ]
     }
    ],
    "idea": "Right ventricular dilatation and wall hypertrophy increase oxygen demand in chronic thromboembolic pulmonary hypertension. Coronary blood flow cannot meet it, resulting in right ventricular wall ischaemia."
   },
   {
    "id": "pe-sba-shock",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How risk changes treatment",
    "stem": "A 68-year-old man on the orthopaedic ward, 3 days after a hip replacement, suddenly becomes breathless. He is cold and clammy, pulse 128/min, blood pressure 78/50 mmHg despite fluids. A bedside echocardiogram shows a dilated right ventricle, and CT pulmonary angiography confirms a large pulmonary embolism.",
    "task": "What is the most appropriate next step in management?",
    "options": [
     {
      "t": "Organ support and prompt reperfusion with thrombolysis",
      "role": "key",
      "rows": [
       42,
       34
      ]
     },
     {
      "t": "Insertion of an inferior vena cava filter",
      "role": "elsewhere",
      "rows": [
       52
      ],
      "why": "IVC filters are considered for recurrent PE despite anticoagulation, limited cardiopulmonary reserve, or contraindications to anticoagulation, not as reperfusion."
     },
     {
      "t": "Repeat CT pulmonary angiography later",
      "role": "do not",
      "rows": [
       3,
       42
      ],
      "why": "PE can be life-threatening if not treated quickly; high-risk PE needs prompt reperfusion, not delay."
     },
     {
      "t": "Subcutaneous low-molecular-weight heparin on the ward",
      "role": "elsewhere",
      "rows": [
       42,
       43
      ],
      "why": "Anticoagulation is the main treatment for intermediate-risk PE; a high-risk PE in shock needs organ support and prompt reperfusion."
     },
     {
      "t": "A direct oral anticoagulant with early discharge",
      "role": "do not",
      "rows": [
       55,
       34
      ],
      "why": "Outpatient treatment is only for low-risk PE without right ventricular dysfunction; patients at high risk of early mortality need immediate reperfusion."
     }
    ],
    "idea": "High-risk (shocked) PE is managed with organ support and prompt reperfusion, such as thrombolysis or thrombectomy."
   },
   {
    "id": "pe-sba-intermediate",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How risk changes treatment",
    "stem": "A 59-year-old woman has pleuritic chest pain and breathlessness. Blood pressure is 132/80 mmHg and pulse 104/min. CT pulmonary angiography shows bilateral pulmonary emboli with a right-to-left ventricular diameter ratio of 1.1, and her troponin is raised. She is alert and stable.",
    "task": "What is the most appropriate initial treatment?",
    "options": [
     {
      "t": "Routine systemic thrombolysis",
      "role": "do not",
      "rows": [
       50
      ],
      "why": "Routine systemic thrombolysis in intermediate-risk PE is not recommended."
     },
     {
      "t": "Systemic anticoagulation with LMWH or a DOAC",
      "role": "key",
      "rows": [
       43,
       47
      ]
     },
     {
      "t": "Outpatient DOAC with clinic follow-up",
      "role": "do not",
      "rows": [
       55
      ],
      "why": "Outpatient treatment appears safe only for low-risk PE with no right ventricular dysfunction."
     },
     {
      "t": "Inferior vena cava filter insertion",
      "role": "elsewhere",
      "rows": [
       52
      ],
      "why": "IVC filters are considered for recurrent PE despite anticoagulation, limited reserve or contraindications to anticoagulation."
     },
     {
      "t": "Surgical embolectomy",
      "role": "elsewhere",
      "rows": [
       43,
       42
      ],
      "why": "Intermediate-risk PE is managed mainly by anticoagulation; embolectomy is an other option, and reperfusion is the mainstay for high-risk PE."
     }
    ],
    "idea": "Intermediate-risk PE (stable, but right ventricular dysfunction) is treated mainly with anticoagulation; routine thrombolysis is not recommended."
   },
   {
    "id": "pe-sba-ivc",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How risk changes treatment",
    "stem": "A 74-year-old man is diagnosed with an acute pulmonary embolism. He is haemodynamically stable. The same day he has a large haematemesis, and the gastroenterology team advise that anticoagulation is contraindicated.",
    "task": "Which intervention should be considered?",
    "options": [
     {
      "t": "Low-molecular-weight heparin",
      "role": "elsewhere",
      "rows": [
       52
      ],
      "why": "IVC filters can be considered when there are contraindications to anticoagulation."
     },
     {
      "t": "Outpatient care with no treatment",
      "role": "do not",
      "rows": [
       3,
       55
      ],
      "why": "PE can be life-threatening if not treated quickly; outpatient care is for low-risk PE that is being treated."
     },
     {
      "t": "A direct oral anticoagulant",
      "role": "elsewhere",
      "rows": [
       52
      ],
      "why": "Anticoagulation is contraindicated here; an IVC filter can be considered instead."
     },
     {
      "t": "An inferior vena cava filter",
      "role": "key",
      "rows": [
       52
      ]
     },
     {
      "t": "Systemic thrombolysis",
      "role": "elsewhere",
      "rows": [
       42,
       50
      ],
      "why": "Thrombolysis is reperfusion for high-risk PE and is not routinely recommended otherwise."
     }
    ],
    "idea": "IVC filters can be considered in PE when anticoagulation is contraindicated, PE recurs despite anticoagulation, or cardiopulmonary reserve is limited."
   },
   {
    "id": "pe-sba-outpatient",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How risk changes treatment",
    "stem": "A 41-year-old woman with no other illnesses has a small segmental pulmonary embolism on CT pulmonary angiography. She is comfortable, with normal observations. Her sPESI score is 0 and there is no right ventricular dysfunction on imaging.",
    "task": "What is the most appropriate plan?",
    "options": [
     {
      "t": "Systemic thrombolysis",
      "role": "elsewhere",
      "rows": [
       42
      ],
      "why": "Reperfusion with thrombolysis is for high-risk PE."
     },
     {
      "t": "No anticoagulation, as the clot is small",
      "role": "do not",
      "rows": [
       44
      ],
      "why": "If tests confirm a PE, anticoagulant treatment starts."
     },
     {
      "t": "An inferior vena cava filter",
      "role": "elsewhere",
      "rows": [
       52
      ],
      "why": "IVC filters are for recurrent PE despite anticoagulation, limited reserve or contraindications to anticoagulation."
     },
     {
      "t": "Admission for close monitoring",
      "role": "elsewhere",
      "rows": [
       34,
       55
      ],
      "why": "Hospital monitoring is for patients at increased risk of complications; low-risk PE without RV dysfunction can be treated as an outpatient."
     },
     {
      "t": "Anticoagulation as an outpatient",
      "role": "key",
      "rows": [
       55,
       44
      ]
     }
    ],
    "idea": "Low-risk PE (by PESI, sPESI or Hestia) without right ventricular dysfunction can be treated with anticoagulation as an outpatient."
   },
   {
    "id": "pe-sba-ufh",
    "kind": "why",
    "answer_first": true,
    "story_step": "How risk changes treatment",
    "stem": "A 63-year-old man with intermediate-risk pulmonary embolism is becoming more tachycardic and his blood pressure is falling, though he is not yet shocked. The team choose intravenous unfractionated heparin rather than LMWH or a DOAC.",
    "task": "What is the best reason for this choice?",
    "options": [
     {
      "t": "Guidelines name it for all intermediate-risk PE",
      "role": "elsewhere",
      "rows": [
       47
      ],
      "why": "There are no clear recommendations on the anticoagulant of choice in intermediate-risk PE."
     },
     {
      "t": "He may soon need fibrinolysis, catheter treatment or surgery",
      "role": "key",
      "rows": [
       47
      ]
     },
     {
      "t": "It clears thrombus faster than thrombolysis",
      "role": "elsewhere",
      "rows": [
       49
      ],
      "why": "Systemic thrombolysis clears thrombus more quickly than anticoagulation alone."
     },
     {
      "t": "It has a lower bleeding risk than LMWH or a DOAC",
      "role": "elsewhere",
      "rows": [
       47
      ],
      "why": "LMWH and DOACs carry a lower bleeding risk than unfractionated heparin."
     },
     {
      "t": "It lowers the long-term risk of DVT",
      "role": "elsewhere",
      "rows": [
       53,
       44
      ],
      "why": "Anticoagulants stop clots growing and prevent new ones; the long-term DVT point in the rows is about IVC filters, which raise that risk."
     }
    ],
    "idea": "A PE patient on the verge of haemodynamic compromise may be best served by IV unfractionated heparin, as they might need fibrinolysis, catheter intervention or surgery."
   },
   {
    "id": "pe-sba-before-scan",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How risk changes treatment",
    "stem": "A 59-year-old woman has sudden breathlessness, pleuritic chest pain and a swollen right calf. Her pulse is 108 per minute, blood pressure 128/76 mmHg and oxygen saturation 93% on air. Her pre-test probability of pulmonary embolism is high. CT pulmonary angiography cannot be done for six hours. She has no bleeding risk factors.",
    "task": "What is the most appropriate immediate management?",
    "options": [
     {
      "t": "Inferior vena cava filter insertion",
      "role": "elsewhere",
      "rows": [
       52
      ],
      "why": "IVC filters are considered when anticoagulation is contraindicated or fails."
     },
     {
      "t": "No treatment until the scan confirms it",
      "role": "do not",
      "rows": [
       44,
       3
      ],
      "why": "Anticoagulant may be given before any test results, and PE can be life-threatening if not treated quickly."
     },
     {
      "t": "Anticoagulant injection before the scan",
      "role": "key",
      "rows": [
       44,
       11
      ]
     },
     {
      "t": "Discharge with outpatient follow-up",
      "role": "do not",
      "rows": [
       55
      ],
      "why": "Outpatient care is for confirmed low-risk PE on PESI, sPESI or Hestia with no right ventricular dysfunction."
     },
     {
      "t": "Systemic thrombolysis",
      "role": "elsewhere",
      "rows": [
       42,
       50
      ],
      "why": "Thrombolysis is reperfusion for high-risk PE; she is haemodynamically stable."
     }
    ],
    "idea": "In suspected PE, an anticoagulant injection may be given before any test results, because anticoagulants stop clots growing and prevent new ones."
   }
  ],
  "cards": [
   {
    "id": "pe-definition",
    "kind": "recall",
    "front": "What kind of blood vessel is obstructed in a pulmonary embolism?",
    "back": "A pulmonary artery.",
    "rows": [
     5
    ],
    "story_step": "What blocks the artery"
   },
   {
    "id": "pe-usual-source",
    "kind": "recall",
    "front": "Where does the thrombotic material in pulmonary embolism most often come from?",
    "back": "The lower limbs.",
    "rows": [
     5
    ],
    "story_step": "What blocks the artery"
   },
   {
    "id": "pe-unprovoked",
    "kind": "trap",
    "front": "What is venous thromboembolism called when it occurs without any apparent major reason?",
    "back": "Unprovoked venous thromboembolism.",
    "rows": [
     12
    ],
    "story_step": "What blocks the artery"
   },
   {
    "id": "pe-pain-on-inspiration",
    "kind": "recall",
    "front": "How can breathing in affect chest pain from a pulmonary embolism?",
    "back": "The chest pain can get worse.",
    "rows": [
     6
    ],
    "story_step": "When to suspect pulmonary embolism"
   },
   {
    "id": "pe-calf",
    "kind": "recall",
    "front": "Where in the leg do pain and swelling from accompanying deep vein thrombosis usually occur in pulmonary embolism?",
    "back": "The calf.",
    "rows": [
     7
    ],
    "story_step": "When to suspect pulmonary embolism"
   },
   {
    "id": "pe-urgent-help",
    "kind": "recall",
    "front": "What urgent action should someone take for sudden difficulty breathing that could be a pulmonary embolism?",
    "back": "Call 999 or go to A&E.",
    "rows": [
     8
    ],
    "story_step": "When to suspect pulmonary embolism"
   },
   {
    "id": "pe-baseline-afterload",
    "kind": "recall",
    "front": "What kind of afterload is the right ventricle designed to accommodate?",
    "back": "A low-resistance afterload.",
    "rows": [
     24
    ],
    "story_step": "How the right ventricle comes under strain"
   },
   {
    "id": "pe-right-ventricular-pressure",
    "kind": "why",
    "front": "What abrupt pressure change raises right ventricular afterload in pulmonary embolism?",
    "back": "A rise in pulmonary artery pressure.",
    "rows": [
     25
    ],
    "story_step": "How the right ventricle comes under strain"
   },
   {
    "id": "pe-left-ventricular-filling",
    "kind": "recall",
    "front": "What happens to left ventricular filling as the right ventricle dilates under increased afterload in pulmonary embolism?",
    "back": "The left ventricle underfills.",
    "rows": [
     25
    ],
    "story_step": "How the right ventricle comes under strain"
   },
   {
    "id": "pe-hypoxia",
    "kind": "why",
    "front": "How does embolus-induced hypoxia further increase right ventricular afterload in acute pulmonary embolism?",
    "back": "Release of vasoactive mediators causes localised vasoconstriction.",
    "rows": [
     27
    ],
    "story_step": "How the right ventricle comes under strain"
   },
   {
    "id": "pe-pre-test-probability",
    "kind": "recall",
    "front": "What is assessed first in the usual sequential diagnostic strategy for suspected pulmonary embolism?",
    "back": "Pre-test probability.",
    "rows": [
     11
    ],
    "story_step": "How diagnosis and risk assessment fit together"
   },
   {
    "id": "pe-adverse-imaging-finding",
    "kind": "recall",
    "front": "Which finding on CT angiography or echocardiography is associated with adverse outcomes in pulmonary embolism?",
    "back": "Right ventricular dysfunction.",
    "rows": [
     35
    ],
    "story_step": "How diagnosis and risk assessment fit together"
   },
   {
    "id": "pe-natriuretic-peptides",
    "kind": "recall",
    "front": "Which natriuretic peptides have been linked to clinical worsening when their concentrations are high in acute pulmonary embolism?",
    "back": "BNP and NT-proBNP.",
    "rows": [
     39
    ],
    "story_step": "How diagnosis and risk assessment fit together"
   },
   {
    "id": "pe-troponin-risk",
    "kind": "recall",
    "front": "What short-term risk has been associated with elevated cardiac troponin in pulmonary embolism?",
    "back": "An increased risk of short-term mortality and adverse outcomes.",
    "rows": [
     38
    ],
    "story_step": "How diagnosis and risk assessment fit together"
   },
   {
    "id": "pe-high-risk-reperfusion",
    "kind": "recall",
    "front": "In high-risk acute pulmonary embolism, what needs to be done promptly alongside organ support?",
    "back": "Reperfusion with thrombolysis or percutaneous or surgical thrombectomy.",
    "rows": [
     42
    ],
    "story_step": "How risk changes treatment"
   },
   {
    "id": "pe-intermediate-risk-mainstay",
    "kind": "recall",
    "front": "What is the main treatment for intermediate-risk pulmonary embolism?",
    "back": "Systemic anticoagulation.",
    "rows": [
     43
    ],
    "story_step": "How risk changes treatment"
   },
   {
    "id": "pe-thrombolysis-trap",
    "kind": "trap",
    "front": "What is the recommendation about routine systemic thrombolysis in intermediate-risk pulmonary embolism?",
    "back": "It is not recommended routinely.",
    "rows": [
     50
    ],
    "story_step": "How risk changes treatment"
   },
   {
    "id": "pe-outpatient",
    "kind": "trap",
    "front": "Which right ventricular finding supports outpatient treatment appearing safe when pulmonary embolism is classed as low risk by PESI, sPESI or Hestia?",
    "back": "Absence of right ventricular dysfunction.",
    "rows": [
     55
    ],
    "story_step": "How risk changes treatment"
   },
   {
    "id": "pe-early-recovery",
    "kind": "recall",
    "front": "What recovery should someone make if a pulmonary embolism is spotted and treated early?",
    "back": "A full recovery.",
    "rows": [
     46
    ],
    "story_step": "Recovery and prevention"
   },
   {
    "id": "pe-cteph-right-ventricle-oxygen",
    "kind": "why",
    "front": "How do right ventricular dilatation and wall thickening affect oxygen demand in chronic thromboembolic pulmonary hypertension?",
    "back": "They increase oxygen demand beyond what coronary blood flow can meet.",
    "rows": [
     57
    ],
    "story_step": "Recovery and prevention"
   },
   {
    "id": "pe-travel-movement",
    "kind": "recall",
    "front": "How should a traveller change their sitting habits to reduce the risk of deep vein thrombosis?",
    "back": "Avoid sitting for long periods without moving.",
    "rows": [
     62
    ],
    "story_step": "Recovery and prevention"
   }
  ]
 },
 "Respiratory failure": {
  "order": "students",
  "questions": [
   {
    "id": "respiratory-failure-01",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What gas exchange fails to do",
    "stem": "A patient develops de novo acute hypoxaemic respiratory failure.",
    "task": "Which underlying condition is its main cause?",
    "options": [
     {
      "t": "Exacerbation of chronic lung disease",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Hypoxaemia due to chronic lung disease exacerbation is excluded."
     },
     {
      "t": "Pneumonia",
      "role": "key",
      "rows": [
       3
      ]
     },
     {
      "t": "Cardiogenic pulmonary oedema",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Hypoxaemia due to cardiogenic pulmonary oedema is excluded from this definition."
     }
    ],
    "idea": "Pneumonia is the main cause within this definition, which excludes cardiogenic pulmonary oedema and exacerbations of chronic lung disease."
   },
   {
    "id": "respiratory-failure-02",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What gas exchange fails to do",
    "stem": "A clinician describes a patient’s acute respiratory failure as type 1.",
    "task": "Which function specifically fails in this type?",
    "options": [
     {
      "t": "Carbon dioxide removal specifically",
      "role": "elsewhere",
      "rows": [
       3,
       2
      ],
      "why": "Carbon dioxide removal is part of gas exchange, but type 1 specifically denotes oxygenation failure."
     },
     {
      "t": "Oxygenation during gas exchange",
      "role": "key",
      "rows": [
       3
      ]
     },
     {
      "t": "Gas exchange remains intact",
      "role": "do not",
      "rows": [
       2,
       3
      ],
      "why": "Type 1 is a gas exchange failure that specifically affects oxygenation."
     }
    ],
    "idea": "Acute hypoxaemic respiratory failure specifically denotes oxygenation failure."
   },
   {
    "id": "respiratory-failure-05",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What oxygen is used for",
    "stem": "A breathless patient is assessed and has no hypoxaemia.",
    "task": "What effect does supplemental oxygen have on the breathlessness?",
    "options": [
     {
      "t": "It improves breathlessness directly",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Supplemental oxygen does not improve breathlessness in someone without hypoxaemia."
     },
     {
      "t": "It improves breathlessness by treating hypoxaemia",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "The patient has no hypoxaemia to treat."
     },
     {
      "t": "It does not improve breathlessness",
      "role": "key",
      "rows": [
       13
      ]
     }
    ],
    "idea": "Supplemental oxygen treats hypoxaemia and does not improve breathlessness in people without it."
   },
   {
    "id": "respiratory-failure-06",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What oxygen is used for",
    "stem": "A student reads animal studies of exposure to high inspired oxygen.",
    "task": "Which claim retains the uncertainty described in those studies?",
    "options": [
     {
      "t": "Ventilator-induced lung injury remains hypothetical",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "Ventilator-induced lung injury is established."
     },
     {
      "t": "Specific lesions from oxygen toxicity are established",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "The specific lesions remain hypothetical."
     },
     {
      "t": "Specific lesions from oxygen toxicity remain hypothetical",
      "role": "key",
      "rows": [
       11
      ]
     }
    ],
    "idea": "Respiratory failure and early death have been shown in animals. Specific oxygen-toxic lung lesions remain hypothetical."
   },
   {
    "id": "respiratory-failure-07",
    "kind": "why",
    "answer_first": true,
    "story_step": "What effort can do during support",
    "stem": "A patient generates large tidal volumes through strong inspiratory efforts during non-invasive ventilation.",
    "task": "How can this worsen lung injury?",
    "options": [
     {
      "t": "By increasing transpulmonary pressure",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "By decreasing transpulmonary pressure",
      "role": "do not",
      "rows": [
       15
      ],
      "why": "The described mechanism is a rise in transpulmonary pressure."
     },
     {
      "t": "By keeping transpulmonary pressure unchanged",
      "role": "do not",
      "rows": [
       15
      ],
      "why": "Large tidal volumes can increase this pressure."
     }
    ],
    "idea": "Large tidal volumes generated during strong efforts can raise transpulmonary pressure and may worsen injury."
   },
   {
    "id": "respiratory-failure-08",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What effort can do during support",
    "stem": "A patient switches from conventional oxygen to high-flow nasal oxygen and still makes strong inspiratory efforts.",
    "task": "How should the risk of lung injury be interpreted?",
    "options": [
     {
      "t": "Injury requires tidal volumes to rise after switching",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "Tidal volumes do not rise on switching, yet injury remains possible with strong effort."
     },
     {
      "t": "Injury remains possible despite the switch",
      "role": "key",
      "rows": [
       16
      ]
     },
     {
      "t": "Injury becomes impossible after the switch",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "Strong efforts can still injure the lungs under non-invasive support."
     }
    ],
    "idea": "Tidal volumes do not increase on switching, but strong inspiratory efforts could cause injury under any non-invasive support."
   },
   {
    "id": "respiratory-failure-09",
    "kind": "why",
    "answer_first": true,
    "story_step": "What raised carbon dioxide can change",
    "stem": "A spontaneously breathing patient develops hypercapnic acidosis.",
    "task": "Which muscle is impaired?",
    "options": [
     {
      "t": "Small bronchial smooth muscle",
      "role": "elsewhere",
      "rows": [
       20,
       22
      ],
      "why": "Alveolar hypercapnia is described as relaxing small-bronchial smooth muscle. The stated effect of hypercapnic acidosis here is on the diaphragm."
     },
     {
      "t": "The diaphragm",
      "role": "key",
      "rows": [
       22
      ]
     },
     {
      "t": "The heart muscle",
      "role": "elsewhere",
      "rows": [
       18,
       22
      ],
      "why": "Hypercapnia can increase contractility through sympathoadrenal mechanisms. Hypercapnic acidosis impairs diaphragm function in the scenario."
     }
    ],
    "idea": "Hypercapnic acidosis impairs diaphragm function in spontaneously breathing patients."
   }
  ],
  "cards": [
   {
    "id": "respiratory-failure-01",
    "kind": "recall",
    "front": "What essential function fails in respiratory failure?",
    "back": "Respiratory gas exchange.",
    "rows": [
     2
    ],
    "story_step": "What gas exchange fails to do"
   },
   {
    "id": "respiratory-failure-02",
    "kind": "recall",
    "front": "Which gas does the respiratory system remove during normal gas exchange?",
    "back": "Carbon dioxide.",
    "rows": [
     2
    ],
    "story_step": "What gas exchange fails to do"
   },
   {
    "id": "respiratory-failure-03",
    "kind": "recall",
    "front": "Which function specifically fails in de novo acute type 1 hypoxaemic respiratory failure?",
    "back": "Oxygenation.",
    "rows": [
     3
    ],
    "story_step": "What gas exchange fails to do"
   },
   {
    "id": "respiratory-failure-04",
    "kind": "recall",
    "front": "What is the main cause of de novo acute hypoxaemic respiratory failure in the stated definition?",
    "back": "Pneumonia.",
    "rows": [
     3
    ],
    "story_step": "What gas exchange fails to do"
   },
   {
    "id": "respiratory-failure-06",
    "kind": "recall",
    "front": "Which carbon dioxide disturbance may follow gas exchange derangement in acute respiratory failure?",
    "back": "Hypercapnia.",
    "rows": [
     17
    ],
    "story_step": "What gas exchange fails to do"
   },
   {
    "id": "respiratory-failure-12",
    "kind": "recall",
    "front": "What oxygenation problem does supplemental oxygen treat?",
    "back": "Hypoxaemia.",
    "rows": [
     13
    ],
    "story_step": "What oxygen is used for"
   },
   {
    "id": "respiratory-failure-13",
    "kind": "trap",
    "front": "What effect does supplemental oxygen have on breathlessness in a patient without hypoxaemia?",
    "back": "It does not improve the breathlessness.",
    "rows": [
     13
    ],
    "story_step": "What oxygen is used for"
   },
   {
    "id": "respiratory-failure-14",
    "kind": "recall",
    "front": "What severe outcomes can high inspired oxygen cause in animal studies?",
    "back": "Respiratory failure and early death.",
    "rows": [
     11
    ],
    "story_step": "What oxygen is used for"
   },
   {
    "id": "respiratory-failure-16",
    "kind": "recall",
    "front": "What happens to tidal volumes with strong inspiratory efforts under non-invasive ventilation?",
    "back": "The patient generates large tidal volumes.",
    "rows": [
     15
    ],
    "story_step": "What effort can do during support"
   },
   {
    "id": "respiratory-failure-17",
    "kind": "why",
    "front": "How might large tidal volumes worsen lung injury during non-invasive ventilation?",
    "back": "They can raise transpulmonary pressures.",
    "rows": [
     15
    ],
    "story_step": "What effort can do during support"
   },
   {
    "id": "respiratory-failure-18",
    "kind": "trap",
    "front": "How do tidal volumes respond to a switch from conventional oxygen to high-flow nasal oxygen?",
    "back": "They do not increase.",
    "rows": [
     16
    ],
    "story_step": "What effort can do during support"
   },
   {
    "id": "respiratory-failure-19",
    "kind": "why",
    "front": "What type of effort can still cause lung injury during any non-invasive respiratory support?",
    "back": "Strong inspiratory effort.",
    "rows": [
     16
    ],
    "story_step": "What effort can do during support"
   },
   {
    "id": "respiratory-failure-21",
    "kind": "recall",
    "front": "How does hypercapnia affect hypoxic pulmonary vasoconstriction?",
    "back": "It potentiates it.",
    "rows": [
     21
    ],
    "story_step": "What raised carbon dioxide can change"
   },
   {
    "id": "respiratory-failure-22",
    "kind": "why",
    "front": "How can potentiation of hypoxic pulmonary vasoconstriction by hypercapnia improve gas exchange?",
    "back": "It reduces intrapulmonary shunt.",
    "rows": [
     21
    ],
    "story_step": "What raised carbon dioxide can change"
   },
   {
    "id": "respiratory-failure-23",
    "kind": "recall",
    "front": "Which respiratory muscle is impaired by hypercapnic acidosis in spontaneously breathing patients?",
    "back": "The diaphragm.",
    "rows": [
     22
    ],
    "story_step": "What raised carbon dioxide can change"
   }
  ]
 },
 "Retinal detachment": {
  "order": "students",
  "questions": [
   {
    "id": "rd-urgent",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Warning signs",
    "stem": "A 60-year-old woman has had a sudden shower of new floaters and light flashes in one eye since this morning. Now a dark shadow is moving across part of her vision.",
    "task": "What is the best next step?",
    "options": [
     {
      "t": "Wait a few weeks to see if the floaters settle",
      "role": "do not",
      "rows": [
       4,
       15
      ],
      "why": "Sudden new floaters, flashes and a moving dark shadow need urgent help, because they may signal a problem that could affect vision permanently."
     },
     {
      "t": "Book a routine eye test for next month",
      "role": "do not",
      "rows": [
       15
      ],
      "why": "These symptoms need urgent help from an optician or NHS 111, not a routine appointment."
     },
     {
      "t": "Get urgent help today from NHS 111 or an optician",
      "role": "key",
      "rows": [
       4,
       15
      ]
     }
    ],
    "idea": "Sudden floaters, light flashes, a dark curtain or shadow moving across vision, or sudden blurred eyesight need urgent help, because detachment needs rapid treatment."
   },
   {
    "id": "rd-harmless-floaters",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Harmless floaters",
    "stem": "A 70-year-old man has had the same few floaters for years. They are not getting worse and his vision is unchanged.",
    "task": "Which statement fits best?",
    "options": [
     {
      "t": "Longstanding, stable floaters are usually harmless",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "Any floater means the retina is coming loose",
      "role": "elsewhere",
      "rows": [
       14,
       17
      ],
      "why": "Floaters are common and usually come from harmless changes in the eye gel; only sometimes do they come from retinal detachment."
     },
     {
      "t": "Floaters like his need surgery to remove them",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "Treatment is usually only needed if the problem could affect vision."
     }
    ],
    "idea": "Floaters and flashes are common and usually harmless, especially when longstanding, not worsening and not affecting vision."
   },
   {
    "id": "rd-after-surgery",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Surgery",
    "stem": "Three days after surgery to reattach his retina, a man's eye is becoming more painful and red, and his vision is more blurred.",
    "task": "What should he do?",
    "options": [
     {
      "t": "Take paracetamol and carry on as normal",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "Symptoms that are getting worse after surgery need the hospital or A&E."
     },
     {
      "t": "Call the hospital or go to A&E",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Wait for his routine follow-up appointment",
      "role": "do not",
      "rows": [
       11
      ],
      "why": "Worsening pain, redness or blurring after surgery warrants calling the hospital or going to A&E, because further treatment may be needed."
     }
    ],
    "idea": "Worsening pain, redness or blurring after retinal surgery means calling the hospital or going to A&E, because further treatment may be needed."
   }
  ],
  "cards": [
   {
    "id": "rd-what",
    "kind": "recall",
    "front": "In retinal detachment, what comes loose?",
    "back": "The retina, the thin layer at the back of the eye.",
    "rows": [
     2
    ],
    "story_step": "The retina comes loose"
   },
   {
    "id": "rd-usual-cause",
    "kind": "recall",
    "front": "What change in the eye usually leads to retinal detachment?",
    "back": "Posterior vitreous detachment, a change in the eye's gel.",
    "rows": [
     12
    ],
    "story_step": "The retina comes loose"
   },
   {
    "id": "rd-risk-eye-surgery",
    "kind": "recall",
    "front": "Which kind of past operation raises the risk of retinal detachment?",
    "back": "Previous eye surgery, such as cataract surgery.",
    "rows": [
     12
    ],
    "story_step": "The retina comes loose"
   },
   {
    "id": "rd-curtain",
    "kind": "recall",
    "front": "What moving shadow across vision can a detached retina cause?",
    "back": "A dark curtain or shadow.",
    "rows": [
     3
    ],
    "story_step": "Warning signs"
   },
   {
    "id": "rd-floaters-source",
    "kind": "recall",
    "front": "Floaters and flashes are usually harmless: what change in the eye gel do they usually come from?",
    "back": "Posterior vitreous detachment.",
    "rows": [
     17
    ],
    "story_step": "Harmless floaters"
   },
   {
    "id": "rd-anaesthetic",
    "kind": "recall",
    "front": "What kind of anaesthesia is usually used for retinal detachment surgery?",
    "back": "Local anaesthesia: the patient is awake with the eye numbed.",
    "rows": [
     8
    ],
    "story_step": "Surgery"
   },
   {
    "id": "rd-gas-bubble",
    "kind": "recall",
    "front": "In pneumatic retinopexy for a detached retina, what presses the retina against the back of the eye?",
    "back": "A gas bubble.",
    "rows": [
     7
    ],
    "story_step": "Surgery"
   },
   {
    "id": "rd-recur",
    "kind": "trap",
    "front": "After retinal detachment surgery, what should someone do if their symptoms come back?",
    "back": "Get medical help as soon as possible, because retinal detachment can recur.",
    "rows": [
     13
    ],
    "story_step": "Surgery"
   }
  ]
 },
 "Rheumatoid arthritis": {
  "order": "students",
  "questions": [
   {
    "id": "ra-sba-first-dmard",
    "kind": "next step",
    "answer_first": true,
    "story_step": "DMARDs slow the damage",
    "stem": "A 46-year-old woman has had painful, swollen joints in both hands and wrists for three months, with stiffness that is worst in the morning. A rheumatologist confirms rheumatoid arthritis and plans to start treatment that slows progression.",
    "task": "Which medicine is usually started first?",
    "options": [
     {
      "t": "Co-codamol",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Co-codamol treats pain without treating inflammation and does not slow progression."
     },
     {
      "t": "Methotrexate",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "A biologic",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Biologics may be added, but methotrexate is usually started first."
     },
     {
      "t": "Naproxen",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "NSAIDs such as naproxen ease pain and inflammation but do not stop progression."
     },
     {
      "t": "Hydroxychloroquine",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Hydroxychloroquine is a DMARD, but methotrexate is usually started first, often with another DMARD."
     }
    ],
    "idea": "Initial treatment for rheumatoid arthritis usually includes a combination of DMARD tablets, with methotrexate usually started first."
   },
   {
    "id": "ra-sba-mtx-monitor",
    "kind": "safety",
    "answer_first": true,
    "story_step": "DMARDs slow the damage",
    "stem": "A 58-year-old man with rheumatoid arthritis is starting methotrexate. He had a chest X-ray before starting. He asks what checks he will need while he takes it.",
    "task": "Which ongoing monitoring does methotrexate require?",
    "options": [
     {
      "t": "Regular ESR and CRP tests alone",
      "role": "elsewhere",
      "rows": [
       9,
       12
      ],
      "why": "ESR and CRP assess inflammation; methotrexate needs regular checks for effects on blood cells and liver."
     },
     {
      "t": "Regular repeat chest X-rays",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "A chest X-ray at the start gives a baseline in case breathlessness or a dry cough develops; it is not the regular check."
     },
     {
      "t": "Regular breathing tests",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Breathing tests may be done at the start as a baseline; regular blood checks are what methotrexate needs."
     },
     {
      "t": "Regular blood tests of cells and liver",
      "role": "key",
      "rows": [
       12
      ]
     },
     {
      "t": "No checks while he feels well",
      "role": "do not",
      "rows": [
       12
      ],
      "why": "Methotrexate requires regular blood checks even though most people tolerate it well."
     }
    ],
    "idea": "Methotrexate requires regular blood checks for effects on blood cells and liver."
   },
   {
    "id": "ra-sba-bloods",
    "kind": "why",
    "answer_first": true,
    "story_step": "No single test",
    "stem": "A 39-year-old woman with three months of swollen, painful finger joints has blood tests ordered by her GP. Her ESR and CRP are raised and her full blood count shows anaemia. She asks whether this means she has rheumatoid arthritis.",
    "task": "What is the best explanation of these blood results?",
    "options": [
     {
      "t": "Anaemia establishes the diagnosis",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Anaemia is common in rheumatoid arthritis but does not establish it."
     },
     {
      "t": "They confirm rheumatoid arthritis",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Blood tests may support the diagnosis but cannot prove it."
     },
     {
      "t": "They support but cannot prove it",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Normal results would exclude it",
      "role": "elsewhere",
      "rows": [
       9
      ],
      "why": "Blood tests cannot exclude rheumatoid arthritis."
     },
     {
      "t": "No specialist review is needed",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "The GP refers to a rheumatologist if rheumatoid arthritis is suspected."
     }
    ],
    "idea": "Blood tests may support a diagnosis of rheumatoid arthritis but cannot prove or exclude it."
   }
  ],
  "cards": [
   {
    "id": "ra-first-dmard",
    "kind": "recall",
    "front": "Which DMARD is usually started first in rheumatoid arthritis?",
    "back": "Methotrexate.",
    "rows": [
     11
    ],
    "story_step": "DMARDs slow the damage"
   },
   {
    "id": "ra-mtx-bloods",
    "kind": "why",
    "front": "Why does methotrexate need regular blood checks?",
    "back": "To check for effects on blood cells and the liver.",
    "rows": [
     12
    ],
    "story_step": "DMARDs slow the damage"
   },
   {
    "id": "ra-autoimmune",
    "kind": "recall",
    "front": "In rheumatoid arthritis, which tissue around the joint is inflamed by the antibody attack?",
    "back": "The synovium (joint lining).",
    "rows": [
     3
    ],
    "story_step": "The immune system attacks the joint"
   }
  ]
 },
 "Sarcoidosis": {
  "order": "students",
  "questions": [
   {
    "id": "sarcoid-lung-biopsy",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How doctors investigate",
    "stem": "A clinician investigates suspected pulmonary sarcoidosis and wants to examine a small sample of lung tissue under a microscope.",
    "task": "Which investigation can provide the sample?",
    "options": [
     {
      "t": "Endoscopic examination of the lungs",
      "role": "key",
      "rows": [
       21
      ]
     },
     {
      "t": "Plain radiography of the chest",
      "role": "elsewhere",
      "rows": [
       20,
       21
      ],
      "why": "A chest X-ray can look for signs of pulmonary sarcoidosis. Tissue can be removed for biopsy during endoscopic examination."
     },
     {
      "t": "Computed tomography of the lungs",
      "role": "elsewhere",
      "rows": [
       20,
       21
      ],
      "why": "CT can look for signs of pulmonary sarcoidosis. Tissue can be removed for biopsy during endoscopic examination."
     }
    ],
    "idea": "An endoscope may be passed down the throat to examine the lungs. A small tissue sample can also be removed for biopsy."
   },
   {
    "id": "sarcoid-gradual-course",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How the course can differ",
    "stem": "A man has sarcoidosis. His symptoms develop gradually and worsen over time.",
    "task": "Which course does this describe?",
    "options": [
     {
      "t": "Acute sarcoidosis with sudden symptoms",
      "role": "elsewhere",
      "rows": [
       16,
       17
      ],
      "why": "In acute sarcoidosis, symptoms start suddenly and usually clear within a few months or years."
     },
     {
      "t": "Incidental sarcoidosis without any symptoms",
      "role": "elsewhere",
      "rows": [
       10,
       17
      ],
      "why": "Sarcoidosis can be found after an X-ray for another reason when the person has no symptoms. This person has progressively worse symptoms."
     },
     {
      "t": "Chronic sarcoidosis with progressive symptoms",
      "role": "key",
      "rows": [
       17
      ]
     }
    ],
    "idea": "A few people have gradually worsening symptoms of chronic sarcoidosis. Many granulomas can form in an organ and impair its function."
   },
   {
    "id": "sarcoid-usual-medicine",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When treatment is needed",
    "stem": "A doctor recommends treatment for sarcoidosis to relieve symptoms and help prevent organ damage.",
    "task": "Which medicine is usually used?",
    "options": [
     {
      "t": "Paracetamol tablets",
      "role": "elsewhere",
      "rows": [
       25,
       27
      ],
      "why": "Paracetamol is an example of a painkiller that can help with flare-up pain when sarcoidosis is resolving on its own and does not need treatment."
     },
     {
      "t": "An alternative immunosuppressant",
      "role": "elsewhere",
      "rows": [
       27,
       32
      ],
      "why": "Another immunosuppressant may be used if steroids are insufficient or there are concerns about steroid side effects."
     },
     {
      "t": "Steroid tablets",
      "role": "key",
      "rows": [
       27
      ]
     }
    ],
    "idea": "When treatment is recommended, steroid tablets are usually used to reduce inflammation, prevent scarring and help protect affected organs."
   },
   {
    "id": "sarcoid-steroid-dose-pattern",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What to watch during treatment",
    "stem": "A patient with sarcoidosis starts treatment with steroid tablets.",
    "task": "Which dose pattern might be used?",
    "options": [
     {
      "t": "A short high-dose period followed by a longer low-dose period",
      "role": "key",
      "rows": [
       29
      ]
     },
     {
      "t": "A high dose that continues unchanged for months or years",
      "role": "do not",
      "rows": [
       29
      ],
      "why": "If an initial high dose is used, the described pattern switches to a low dose for the following months or years."
     },
     {
      "t": "A short low-dose period followed by a longer high-dose period",
      "role": "do not",
      "rows": [
       29
      ],
      "why": "The pattern described is an initial high dose for a short period, followed by a low dose."
     }
    ],
    "idea": "An initial high dose may be used briefly, followed by a low dose for months or years. The condition is monitored to see how well treatment is working."
   },
   {
    "id": "sarcoid-bone-supplements",
    "kind": "safety",
    "answer_first": true,
    "story_step": "What to watch during treatment",
    "stem": "A man taking long-term steroid tablets for sarcoidosis asks about calcium and vitamin D to help protect his bones.",
    "task": "How should he approach these supplements?",
    "options": [
     {
      "t": "Avoid them regardless of a doctor's advice",
      "role": "do not",
      "rows": [
       30
      ],
      "why": "A doctor may advise them in some cases to help reduce osteoporosis risk from long-term steroids."
     },
     {
      "t": "Take them only if a doctor advises it",
      "role": "key",
      "rows": [
       30
      ]
     },
     {
      "t": "Start them now without asking the doctor",
      "role": "do not",
      "rows": [
       30
      ],
      "why": "Supplements may help reduce osteoporosis risk in some cases, but they should be taken only if a doctor advises them."
     }
    ],
    "idea": "Calcium or vitamin D may reduce osteoporosis risk in some people taking long-term steroids for sarcoidosis. Take supplements only if advised by a doctor."
   },
   {
    "id": "sarcoid-sba-watch",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When treatment is needed",
    "stem": "A 34-year-old woman had a chest X-ray for a pre-employment check. It showed changes, and after further tests she was diagnosed with pulmonary sarcoidosis. She has no symptoms and works full time. At review six months later her X-ray changes are smaller than before.",
    "task": "What is the most appropriate management?",
    "options": [
     {
      "t": "An immunosuppressant medicine",
      "role": "elsewhere",
      "rows": [
       32
      ],
      "why": "An immunosuppressant may be used if steroids are not enough or there are concerns about their side effects; she is not on treatment and needs none."
     },
     {
      "t": "A course of steroid tablets",
      "role": "elsewhere",
      "rows": [
       24,
       28
      ],
      "why": "Steroids are only used when necessary because of their side effects, and her condition is going away on its own without treatment."
     },
     {
      "t": "Calcium and vitamin D tablets",
      "role": "elsewhere",
      "rows": [
       30
      ],
      "why": "These help reduce osteoporosis risk from long-term steroid use, and only if advised by a doctor; she is not taking steroids."
     },
     {
      "t": "Monitoring without treatment",
      "role": "key",
      "rows": [
       24,
       26
      ]
     },
     {
      "t": "Isolation from her colleagues",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Sarcoidosis is not infectious, so it cannot be passed from person to person."
     }
    ],
    "idea": "Many people with sarcoidosis do not need treatment, as it often goes away on its own; doctors monitor those not having treatment to check whether it is getting better or worse."
   },
   {
    "id": "sarcoid-sba-steroid-sparing",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When treatment is needed",
    "stem": "A 51-year-old man has chronic pulmonary sarcoidosis with breathlessness that has slowly worsened over two years. He has taken steroid tablets for most of that time. His symptoms are still not controlled, and he has gained weight and had mood swings on higher doses.",
    "task": "Which medicine might now be recommended?",
    "options": [
     {
      "t": "Calcium and vitamin D tablets",
      "role": "elsewhere",
      "rows": [
       30
      ],
      "why": "These may reduce osteoporosis risk from long-term steroids; they do not improve his sarcoidosis symptoms."
     },
     {
      "t": "A higher dose of steroid tablets",
      "role": "do not",
      "rows": [
       28,
       32
      ],
      "why": "High-dose steroids cause weight gain and mood swings, and he already has both; with side-effect concerns an immunosuppressant may be recommended instead."
     },
     {
      "t": "Paracetamol or ibuprofen alone",
      "role": "elsewhere",
      "rows": [
       25
      ],
      "why": "Over-the-counter painkillers control flare-up pain when sarcoidosis is going away on its own; his disease is getting worse."
     },
     {
      "t": "Stopping treatment to monitor",
      "role": "elsewhere",
      "rows": [
       19,
       26
      ],
      "why": "Monitoring without treatment is for people whose condition is going away on its own; his is slowly getting worse with risk of organ damage."
     },
     {
      "t": "An immunosuppressant drug",
      "role": "key",
      "rows": [
       32
      ]
     }
    ],
    "idea": "If steroids are not enough or there are concerns about their side effects, an immunosuppressant might be recommended to improve symptoms by reducing immune system activity."
   }
  ],
  "cards": [
   {
    "id": "sarcoid-granulomas",
    "kind": "recall",
    "front": "What are the small patches of swollen tissue that form in the organs in sarcoidosis called?",
    "back": "Granulomas.",
    "rows": [
     2
    ],
    "story_step": "What sarcoidosis is"
   },
   {
    "id": "sarcoid-cause",
    "kind": "recall",
    "front": "What is known about the exact cause of sarcoidosis?",
    "back": "Its exact cause is unknown.",
    "rows": [
     3
    ],
    "story_step": "What sarcoidosis is"
   },
   {
    "id": "sarcoid-family",
    "kind": "trap",
    "front": "Sarcoidosis sometimes occurs in more than one family member. Is there evidence that sarcoidosis is inherited?",
    "back": "There is no evidence that sarcoidosis is inherited.",
    "rows": [
     6
    ],
    "story_step": "What sarcoidosis is"
   },
   {
    "id": "sarcoid-infectiousness",
    "kind": "trap",
    "front": "What is the risk of passing sarcoidosis to someone else?",
    "back": "Sarcoidosis is not infectious and cannot pass from person to person.",
    "rows": [
     7
    ],
    "story_step": "What sarcoidosis is"
   },
   {
    "id": "sarcoid-lung-symptoms",
    "kind": "recall",
    "front": "What are the main symptoms of pulmonary sarcoidosis?",
    "back": "Shortness of breath and a persistent dry cough.",
    "rows": [
     13
    ],
    "story_step": "How organ involvement shows"
   },
   {
    "id": "sarcoid-skin-sites",
    "kind": "recall",
    "front": "Where on the limbs do tender skin bumps or patches particularly occur in sarcoidosis?",
    "back": "The lower legs and arms.",
    "rows": [
     14
    ],
    "story_step": "How organ involvement shows"
   },
   {
    "id": "sarcoid-endoscope",
    "kind": "recall",
    "front": "How may doctors look inside the lungs in some cases of suspected pulmonary sarcoidosis?",
    "back": "An endoscope may be passed down the throat.",
    "rows": [
     21
    ],
    "story_step": "How doctors investigate"
   },
   {
    "id": "sarcoid-acute-course",
    "kind": "recall",
    "front": "In acute sarcoidosis, where symptoms start suddenly, what usually happens to the symptoms?",
    "back": "They clear within a few months or years, and the condition does not come back.",
    "rows": [
     16
    ],
    "story_step": "How the course can differ"
   },
   {
    "id": "sarcoid-medicines",
    "kind": "recall",
    "front": "Sarcoidosis has no cure. What can medicine usually do for it?",
    "back": "Manage the symptoms.",
    "rows": [
     23
    ],
    "story_step": "When treatment is needed"
   },
   {
    "id": "sarcoid-why-observe",
    "kind": "why",
    "front": "Why do many people with sarcoidosis need no treatment?",
    "back": "It often clears on its own, usually within a few months or years.",
    "rows": [
     24
    ],
    "story_step": "When treatment is needed"
   },
   {
    "id": "sarcoid-steroid-purpose",
    "kind": "why",
    "front": "How do steroid tablets help relieve symptoms and prevent organ damage when recommended for sarcoidosis?",
    "back": "They reduce inflammation and prevent scarring.",
    "rows": [
     27
    ],
    "story_step": "When treatment is needed"
   },
   {
    "id": "sarcoid-bone-risk",
    "kind": "recall",
    "front": "What can happen to the bones when steroid tablets are taken for sarcoidosis over a long time?",
    "back": "They can weaken, causing osteoporosis.",
    "rows": [
     28
    ],
    "story_step": "What to watch during treatment"
   },
   {
    "id": "sarcoid-steroid-alternative",
    "kind": "recall",
    "front": "In sarcoidosis, what type of medicine might be recommended if steroids are not enough or cause concern about side effects?",
    "back": "An immunosuppressant.",
    "rows": [
     32
    ],
    "story_step": "What to watch during treatment"
   }
  ]
 },
 "Schizophrenia": {
  "order": "students",
  "questions": [
   {
    "id": "scz-early",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Getting a diagnosis",
    "stem": "A 19-year-old's family say he has been hearing voices nobody else hears and has stopped washing or seeing friends.",
    "task": "What is the best advice?",
    "options": [
     {
      "t": "Wait a few months to see if it passes",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Anyone with symptoms of schizophrenia should see a GP as soon as possible, because the earlier it is treated, the better."
     },
     {
      "t": "See a GP as soon as possible",
      "role": "key",
      "rows": [
       7
      ]
     },
     {
      "t": "Ask for a single blood test to confirm it",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "There is no single test; it is usually diagnosed after assessment by a mental health professional."
     }
    ],
    "idea": "Anyone with symptoms of schizophrenia should see a GP as soon as possible, because the earlier it is treated, the better."
   },
   {
    "id": "scz-myth",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Two kinds of symptom",
    "stem": "A relative of a woman with newly diagnosed schizophrenia asks what the condition means.",
    "task": "Which statement is accurate?",
    "options": [
     {
      "t": "It means she has two separate personalities",
      "role": "elsewhere",
      "rows": [
       6
      ],
      "why": "People with schizophrenia do not have a split personality."
     },
     {
      "t": "It usually makes people violent towards others",
      "role": "elsewhere",
      "rows": [
       6
      ],
      "why": "Schizophrenia does not usually make someone violent."
     },
     {
      "t": "It is a type of psychosis, not a split personality",
      "role": "key",
      "rows": [
       3,
       6
      ]
     }
    ],
    "idea": "Schizophrenia is often described as a type of psychosis; people with it do not have a split personality, and it does not usually make someone violent."
   },
   {
    "id": "scz-treatment",
    "kind": "why",
    "answer_first": true,
    "story_step": "Treatment and recovery",
    "stem": "A man with schizophrenia asks what treatment usually involves.",
    "task": "Which answer is most accurate?",
    "options": [
     {
      "t": "Antipsychotic medicines and CBT, tailored to him",
      "role": "key",
      "rows": [
       10
      ]
     },
     {
      "t": "Surgery once medicines have been tried",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Schizophrenia is usually treated with a combination of medicine and therapy, in most cases antipsychotics and CBT."
     },
     {
      "t": "Rest alone, as it clears up without help",
      "role": "elsewhere",
      "rows": [
       10,
       12
      ],
      "why": "It is usually treated with medicine and therapy; support and treatment reduce its impact on daily life."
     }
    ],
    "idea": "Schizophrenia is usually treated with medicine and therapy tailored to the person, in most cases antipsychotic medicines and CBT."
   }
  ],
  "cards": [
   {
    "id": "scz-hallucination",
    "kind": "recall",
    "front": "In schizophrenia, what is a hallucination?",
    "back": "Hearing or seeing things that do not exist outside the mind.",
    "rows": [
     4
    ],
    "story_step": "Two kinds of symptom"
   },
   {
    "id": "scz-delusion",
    "kind": "recall",
    "front": "In schizophrenia, what is a delusion?",
    "back": "An unusual belief not based on reality.",
    "rows": [
     4
    ],
    "story_step": "Two kinds of symptom"
   },
   {
    "id": "scz-diagnosis",
    "kind": "recall",
    "front": "Who usually diagnoses schizophrenia, after an assessment?",
    "back": "A mental health professional, such as a psychiatrist.",
    "rows": [
     8
    ],
    "story_step": "Getting a diagnosis"
   },
   {
    "id": "scz-team",
    "kind": "recall",
    "front": "Which team usually gives people with schizophrenia day-to-day support?",
    "back": "A community mental health team.",
    "rows": [
     11
    ],
    "story_step": "Treatment and recovery"
   },
   {
    "id": "scz-relapse",
    "kind": "recall",
    "front": "In schizophrenia, what is a relapse?",
    "back": "A time when symptoms return.",
    "rows": [
     12
    ],
    "story_step": "Treatment and recovery"
   }
  ]
 },
 "Sepsis": {
  "order": "students",
  "questions": [
   {
    "id": "sepsis-sba-treatment",
    "kind": "next step",
    "story_step": "Treatment in hospital",
    "stem": "A 68-year-old man is brought to the emergency department with a cough, confusion and fast breathing. He is cold and clammy, his skin is mottled and he has passed very little urine today. The team suspect sepsis from a chest infection. Blood cultures have been taken, but the organism will not be known for some time.",
    "task": "What is the most appropriate treatment now?",
    "options": [
     {
      "t": "Wait for the organism to be confirmed before giving any antibiotics",
      "role": "do not",
      "rows": [
       12,
       5
      ],
      "why": "Sepsis can progress to septic shock within hours; antibiotics may start general and be narrowed once the cause is confirmed."
     },
     {
      "t": "General antibiotics, oxygen and intravenous fluids, narrowing antibiotics later",
      "role": "key",
      "rows": [
       12,
       17
      ]
     },
     {
      "t": "Surgical debridement of the infected tissue",
      "role": "elsewhere",
      "rows": [
       20,
       17
      ],
      "why": "Source control such as debridement is essential for soft-tissue or intra-abdominal sources, but his source is a chest infection."
     },
     {
      "t": "Oral antibiotics and discharge home with advice to return if worse",
      "role": "do not",
      "rows": [
       12,
       5
      ],
      "why": "Sepsis is treated in hospital, and without treatment it can progress to potentially fatal septic shock."
     },
     {
      "t": "Physiotherapy and counselling to support his recovery",
      "role": "elsewhere",
      "rows": [
       15
      ],
      "why": "These help post-sepsis syndrome after the illness, not the acute treatment of sepsis."
     }
    ],
    "idea": "Sepsis is treated in hospital with antibiotics, which may start general and be narrowed once the cause is confirmed, plus oxygen and intravenous fluids."
   },
   {
    "id": "sepsis-sba-source",
    "kind": "next step",
    "story_step": "Treatment in hospital",
    "stem": "A 54-year-old woman is in hospital with sepsis. She has been started on intravenous antibiotics, oxygen and fluids. A CT scan of her abdomen shows a collection of pus next to her appendix.",
    "task": "What is the most important additional step?",
    "options": [
     {
      "t": "Close monitoring alone without drainage",
      "role": "do not",
      "rows": [
       12,
       20
      ],
      "why": "Monitoring may be needed, but in sepsis from an intra-abdominal infection source control is essential."
     },
     {
      "t": "Discharge with oral antibiotics",
      "role": "do not",
      "rows": [
       12,
       20
      ],
      "why": "Sepsis is treated in hospital, and an abscess needs source control such as drainage."
     },
     {
      "t": "Physiotherapy and counselling",
      "role": "elsewhere",
      "rows": [
       15,
       20
      ],
      "why": "These treat post-sepsis syndrome; with an abdominal abscess, source control is essential."
     },
     {
      "t": "Stopping the antibiotics once she feels better",
      "role": "do not",
      "rows": [
       12,
       20
      ],
      "why": "Antibiotics may be narrowed once the cause is confirmed, but the abscess still needs source control."
     },
     {
      "t": "Drainage of the abscess",
      "role": "key",
      "rows": [
       20
      ]
     }
    ],
    "idea": "In sepsis from intra-abdominal or soft-tissue infections, source control such as surgical debridement or abscess drainage is essential."
   },
   {
    "id": "sepsis-sba-definition",
    "kind": "why",
    "story_step": "The body's response to infection goes wrong",
    "stem": "A 45-year-old man with a urinary tract infection becomes confused, and his blood tests show that his kidneys have started to fail. A medical student asks why this is now called sepsis rather than just an infection.",
    "task": "What best explains why this is sepsis?",
    "options": [
     {
      "t": "He will need weeks or months to recover",
      "role": "elsewhere",
      "rows": [
       13,
       3
      ],
      "why": "Recovery can take weeks or months, but that does not define sepsis."
     },
     {
      "t": "His response to infection is damaging his organs",
      "role": "key",
      "rows": [
       3,
       16
      ]
     },
     {
      "t": "The infection started in the urinary tract",
      "role": "elsewhere",
      "rows": [
       17,
       3
      ],
      "why": "Any infection can lead to sepsis; what makes it sepsis is life-threatening organ dysfunction."
     },
     {
      "t": "He needs care in a specialist unit",
      "role": "elsewhere",
      "rows": [
       12,
       3
      ],
      "why": "Some people need a specialist unit, but sepsis is defined by organ dysfunction from a dysregulated response to infection."
     },
     {
      "t": "Bacteria are the most frequent cause",
      "role": "elsewhere",
      "rows": [
       17,
       3
      ],
      "why": "Bacteria are the commonest cause, but sepsis is defined by organ dysfunction from a dysregulated host response, not by the organism."
     }
    ],
    "idea": "Sepsis means life-threatening organ dysfunction resulting from a dysregulated response of the host to infection."
   },
   {
    "id": "sepsis-sba-recovery",
    "kind": "next step",
    "story_step": "Recovery",
    "stem": "A 39-year-old woman was treated in intensive care for sepsis from pneumonia. Four months later she sees her GP with ongoing tiredness, weakness and low mood. Her infection has fully cleared.",
    "task": "What is the most appropriate management?",
    "options": [
     {
      "t": "Physiotherapy, counselling and extra support",
      "role": "key",
      "rows": [
       15,
       13
      ]
     },
     {
      "t": "Urgent referral to the emergency department",
      "role": "elsewhere",
      "rows": [
       10,
       15
      ],
      "why": "Suspected sepsis needs help straight away, but slow recovery after sepsis is expected and treated by symptoms."
     },
     {
      "t": "Surgical drainage to look for a hidden abscess",
      "role": "elsewhere",
      "rows": [
       20,
       15
      ],
      "why": "Drainage is source control in acute sepsis; her symptoms fit post-sepsis syndrome."
     },
     {
      "t": "A further course of general antibiotics",
      "role": "do not",
      "rows": [
       12,
       15
      ],
      "why": "Her infection has cleared; post-sepsis syndrome treatment addresses symptoms rather than infection."
     },
     {
      "t": "Admission for intravenous fluids and oxygen",
      "role": "elsewhere",
      "rows": [
       12,
       15
      ],
      "why": "Fluids and oxygen treat acute sepsis, not post-sepsis syndrome."
     }
    ],
    "idea": "Recovery from sepsis can take weeks or months, and post-sepsis syndrome treatment addresses symptoms with physiotherapy, counselling and extra support."
   },
   {
    "id": "sepsis-sba-cultures",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Treatment in hospital",
    "stem": "A 74-year-old woman is brought to the emergency department with two days of loin pain and shivering. She is newly confused. Temperature 38.9 °C, pulse 118/min, blood pressure 88/50 mmHg. Sepsis from a kidney infection is suspected and intravenous access is in place. The nurse has the first dose of empirical antibiotics ready.",
    "task": "What should be done next?",
    "options": [
     {
      "t": "Infuse albumin first to improve her chance of survival",
      "role": "do not",
      "rows": [
       35,
       24
      ],
      "why": "Albumin did not improve mortality in multiple randomised trials and meta-analyses, and it would delay antimicrobials."
     },
     {
      "t": "Take blood and urine cultures, then give the antibiotics",
      "role": "key",
      "rows": [
       23,
       24,
       22
      ]
     },
     {
      "t": "Hold the antibiotics until the organism is identified",
      "role": "do not",
      "rows": [
       24,
       23
      ],
      "why": "Cultures are collected before antibiotics, but prompt empirical treatment follows straight after collection, not after the result."
     },
     {
      "t": "Wait for a procalcitonin level to decide on antibiotics",
      "role": "do not",
      "rows": [
       31,
       24
      ],
      "why": "Adding procalcitonin was less effective than clinical evaluation alone for deciding when to start antimicrobials."
     },
     {
      "t": "Give paracetamol and reassess once her fever settles",
      "role": "do not",
      "rows": [
       52,
       24
      ],
      "why": "Paracetamol only treats symptoms and is not a pillar of sepsis treatment; prompt antimicrobials are the crucial step."
     }
    ],
    "idea": "In sepsis, take cultures before antibiotics, then give prompt empirical antimicrobials."
   },
   {
    "id": "sepsis-sba-second-pressor",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Treatment in hospital",
    "stem": "A 58-year-old man is in intensive care with septic shock from a perforated bowel, which has been repaired. He has had enough fluid. Despite an increasing noradrenaline (norepinephrine) infusion, his mean arterial pressure is still too low. His pulse is 124/min.",
    "task": "What is the most appropriate addition to his treatment?",
    "options": [
     {
      "t": "Albumin",
      "role": "do not",
      "rows": [
       35,
       42
      ],
      "why": "Albumin did not improve mortality in sepsis trials; vasopressin should be combined with noradrenaline to control the pressure."
     },
     {
      "t": "Paracetamol",
      "role": "elsewhere",
      "rows": [
       52,
       42
      ],
      "why": "Paracetamol can be given for symptoms, but it does not treat refractory shock."
     },
     {
      "t": "Vasopressin",
      "role": "key",
      "rows": [
       42
      ]
     },
     {
      "t": "Adrenaline (epinephrine)",
      "role": "do not",
      "rows": [
       42,
       44
      ],
      "why": "Vasopressin, rather than adrenaline, should be combined with noradrenaline; adrenaline may also cause more tachycardia and raise blood lactate."
     },
     {
      "t": "A synthetic colloid",
      "role": "do not",
      "rows": [
       34,
       42
      ],
      "why": "Colloids have been linked to acute kidney injury in sepsis, and he needs better pressure control, not more volume."
     }
    ],
    "idea": "In refractory septic shock, add vasopressin, rather than adrenaline, to noradrenaline."
   },
   {
    "id": "sepsis-sba-narrow",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Treatment in hospital",
    "stem": "A 49-year-old woman is on day 2 of a broad-spectrum intravenous antibiotic for sepsis from a urinary tract infection. She is improving. Her blood cultures have grown Escherichia coli, which is sensitive to all the antibiotics tested.",
    "task": "What is the most appropriate change to her treatment?",
    "options": [
     {
      "t": "Leave treatment unchanged and review it in one week",
      "role": "do not",
      "rows": [
       28
      ],
      "why": "Antimicrobial treatment for sepsis should be re-evaluated daily."
     },
     {
      "t": "Add a second broad-spectrum antibiotic to the first",
      "role": "do not",
      "rows": [
       28,
       12
      ],
      "why": "She is improving and the organism is known, so the aim is to de-escalate, not to broaden."
     },
     {
      "t": "Continue the broad-spectrum antibiotic for the full course",
      "role": "do not",
      "rows": [
       28,
       12
      ],
      "why": "Treatment should be re-evaluated daily, aiming to de-escalate as soon as culture results are available."
     },
     {
      "t": "Switch to a narrower antibiotic that covers the organism",
      "role": "key",
      "rows": [
       28,
       12
      ]
     },
     {
      "t": "Stop all antibiotics now that she is improving",
      "role": "do not",
      "rows": [
       28,
       12
      ],
      "why": "Culture results are used to narrow antibiotic treatment, not to end it on day 2."
     }
    ],
    "idea": "Re-evaluate sepsis antibiotics daily and de-escalate as soon as culture results allow."
   },
   {
    "id": "sepsis-sba-rrt",
    "kind": "threshold",
    "answer_first": true,
    "story_step": "Treatment in hospital",
    "stem": "A 66-year-old man in intensive care with septic shock has developed acute kidney injury. His creatinine is rising and he is passing little urine. The team discuss whether he needs renal replacement therapy.",
    "task": "Which additional finding would be the strongest reason to start it?",
    "options": [
     {
      "t": "A fever that persists despite paracetamol",
      "role": "elsewhere",
      "rows": [
       52,
       50
      ],
      "why": "Paracetamol treats the symptom; a fever is not an indication for renal replacement therapy."
     },
     {
      "t": "Escherichia coli growing in his blood cultures",
      "role": "elsewhere",
      "rows": [
       29,
       28,
       50
      ],
      "why": "This is a common organism in sepsis and guides the choice of antibiotic, not the decision to dialyse."
     },
     {
      "t": "Fluid overload that does not respond to treatment",
      "role": "key",
      "rows": [
       50
      ]
     },
     {
      "t": "The need to add vasopressin to noradrenaline",
      "role": "elsewhere",
      "rows": [
       42,
       50
      ],
      "why": "This reflects refractory shock, which is treated with vasopressors; it is not itself an indication for dialysis."
     },
     {
      "t": "Confirmation that his kidney injury is due to sepsis",
      "role": "do not",
      "rows": [
       49,
       50
      ],
      "why": "Sepsis alone is not an indication for renal replacement therapy; other absolute indications for dialysis are needed."
     }
    ],
    "idea": "Septic kidney injury needs renal replacement therapy when there is an absolute indication, such as refractory fluid overload or severe metabolic acidosis."
   },
   {
    "id": "sepsis-sba-leak",
    "kind": "why",
    "answer_first": true,
    "story_step": "The body's response to infection goes wrong",
    "stem": "A 63-year-old man with septic shock becomes increasingly oedematous. His heart function is normal on echocardiography. A student asks how sepsis itself makes fluid leave his blood vessels.",
    "task": "Which process best explains this?",
    "options": [
     {
      "t": "Loss of vasomotor tone",
      "role": "elsewhere",
      "rows": [
       37,
       38
      ],
      "why": "Loss of vasomotor tone causes vasodilation and hypotension; the leak comes from glycocalyx shedding, which raises vascular permeability."
     },
     {
      "t": "Suppression of fibrinolysis",
      "role": "elsewhere",
      "rows": [
       51,
       38
      ],
      "why": "This is a feature of disseminated intravascular coagulation, not the cause of increased vascular permeability."
     },
     {
      "t": "Tubular necrosis",
      "role": "elsewhere",
      "rows": [
       34,
       38
      ],
      "why": "This is a kidney injury linked to colloid treatment, not a change in the vessel lining."
     },
     {
      "t": "Hyperchloraemic acidosis",
      "role": "elsewhere",
      "rows": [
       33,
       38
      ],
      "why": "This is a risk of large volumes of chloride-rich fluid, not the process that makes vessels leak."
     },
     {
      "t": "Shedding of the endothelial glycocalyx",
      "role": "key",
      "rows": [
       38
      ]
     }
    ],
    "idea": "In sepsis, shedding of the endothelial glycocalyx increases vascular permeability and causes oedema."
   }
  ],
  "cards": [
   {
    "id": "sep-def",
    "kind": "recall",
    "front": "What is sepsis, by definition?",
    "back": "Life-threatening organ dysfunction caused by a dysregulated host response to infection.",
    "rows": [
     3
    ],
    "story_step": "The body's response to infection goes wrong"
   },
   {
    "id": "sep-cause",
    "kind": "recall",
    "front": "What is the most frequent cause of sepsis?",
    "back": "Bacterial infection.",
    "rows": [
     17
    ],
    "story_step": "The body's response to infection goes wrong"
   },
   {
    "id": "sep-shock",
    "kind": "recall",
    "front": "Without treatment, what can sepsis progress to within hours?",
    "back": "Septic shock.",
    "rows": [
     5
    ],
    "story_step": "Fast and easy to miss"
   },
   {
    "id": "sep-abx",
    "kind": "why",
    "front": "Why may antibiotics for sepsis start general and later be narrowed?",
    "back": "They are narrowed once the cause is confirmed.",
    "rows": [
     12
    ],
    "story_step": "Treatment in hospital"
   },
   {
    "id": "sep-source",
    "kind": "recall",
    "front": "What is essential in sepsis from an intra-abdominal or soft-tissue infection, besides antibiotics?",
    "back": "Source control, such as surgical debridement or abscess drainage.",
    "rows": [
     20
    ],
    "story_step": "Treatment in hospital"
   },
   {
    "id": "sep-post",
    "kind": "recall",
    "front": "What does treatment for post-sepsis syndrome address?",
    "back": "The symptoms, with physiotherapy, counselling and extra support.",
    "rows": [
     15
    ],
    "story_step": "Recovery"
   }
  ]
 },
 "Septic arthritis": {
  "order": "students",
  "questions": [
   {
    "id": "sa-stop-early",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Afterwards",
    "stem": "A woman is home from hospital after septic arthritis of the knee, taking antibiotic tablets. After a week she feels well and wants to stop them.",
    "task": "What is the right advice?",
    "options": [
     {
      "t": "Take them only on days the knee hurts",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "The tablets should be taken for as long as instructed, even if the person feels better."
     },
     {
      "t": "Take them for as long as instructed",
      "role": "key",
      "rows": [
       8
      ]
     },
     {
      "t": "Stop them now, as she feels better",
      "role": "do not",
      "rows": [
       8
      ],
      "why": "Stopping antibiotic tablets too soon could let the infection come back."
     }
    ],
    "idea": "Antibiotic tablets after septic arthritis are taken for as long as instructed, because stopping too soon could let the infection come back."
   },
   {
    "id": "sa-risk",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Germs in a joint",
    "stem": "Four adults each come in with a hot, swollen, painful knee.",
    "task": "Whose history puts them at higher risk of septic arthritis?",
    "options": [
     {
      "t": "A man with rheumatoid arthritis",
      "role": "key",
      "rows": [
       12
      ]
     },
     {
      "t": "A woman who had a cold last year",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Higher risk groups include people with rheumatoid arthritis, a weakened immune system, recent joint surgery, an artificial joint, diabetes or gonorrhoea, and people who inject drugs."
     },
     {
      "t": "A man who runs three times a week",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Higher risk groups include people with rheumatoid arthritis, a weakened immune system, recent joint surgery, an artificial joint, diabetes or gonorrhoea, and people who inject drugs."
     }
    ],
    "idea": "Rheumatoid arthritis, a weakened immune system, recent joint surgery, an artificial joint, diabetes, gonorrhoea and injecting drugs raise the risk of septic arthritis."
   },
   {
    "id": "sa-prosthesis",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Treatment in hospital",
    "stem": "A man has septic arthritis in his hip replacement.",
    "task": "What may need to happen to the artificial joint?",
    "options": [
     {
      "t": "Nothing, as artificial joints cannot be infected",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Septic arthritis can affect an artificial joint, which may need removing."
     },
     {
      "t": "Left in, with antibiotic tablets at home only",
      "role": "elsewhere",
      "rows": [
       6,
       10
      ],
      "why": "People with septic arthritis are usually admitted to hospital, and an infected artificial joint may need removing."
     },
     {
      "t": "Removal, with a new one once the infection is treated",
      "role": "key",
      "rows": [
       10
      ]
     }
    ],
    "idea": "When septic arthritis affects an artificial joint, the joint may need removing and may be replaced once the infection has been treated."
   }
  ],
  "cards": [
   {
    "id": "sa-speed",
    "kind": "recall",
    "front": "Over what time do septic arthritis symptoms usually develop?",
    "back": "Quickly, over a few days.",
    "rows": [
     4
    ],
    "story_step": "A hot, painful joint"
   },
   {
    "id": "sa-physio",
    "kind": "why",
    "front": "Why may a person be referred to a physiotherapist after septic arthritis?",
    "back": "To get the joint moving again and help prevent long-term stiffness.",
    "rows": [
     9
    ],
    "story_step": "Afterwards"
   },
   {
    "id": "sa-iv",
    "kind": "recall",
    "front": "In hospital, by what route are antibiotics given for septic arthritis?",
    "back": "Into a vein.",
    "rows": [
     6
    ],
    "story_step": "Treatment in hospital"
   }
  ]
 },
 "Sickle cell disease": {
  "order": "students",
  "questions": [
   {
    "id": "scd-sba-999",
    "kind": "safety",
    "story_step": "When to call 999",
    "stem": "A 16-year-old boy with sickle cell disease phones his specialist nurse. He has had a painful erection that has not gone away for several hours. He has no fever and is not short of breath.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Call 999 for an ambulance",
      "role": "key",
      "rows": [
       6
      ]
     },
     {
      "t": "Take paracetamol and wait",
      "role": "do not",
      "rows": [
       10,
       6
      ],
      "why": "Painkillers help sickle cell pain, but priapism needs a 999 call."
     },
     {
      "t": "Start a course of penicillin",
      "role": "elsewhere",
      "rows": [
       10,
       6
      ],
      "why": "Penicillin prevents serious infections; it does not treat priapism."
     },
     {
      "t": "Drive himself to A&E",
      "role": "do not",
      "rows": [
       6
      ],
      "why": "People with sickle cell disease and priapism should call 999 rather than drive to A&E."
     },
     {
      "t": "Book a routine check-up",
      "role": "do not",
      "rows": [
       14,
       6
      ],
      "why": "Regular check-ups matter, but priapism needs a 999 call now."
     }
    ],
    "idea": "A person with sickle cell disease should call 999, not drive to A&E, for a crisis with severe pain, breathing difficulty or vomiting, a high temperature, or priapism."
   },
   {
    "id": "scd-sba-crises",
    "kind": "next step",
    "story_step": "Treatment",
    "stem": "A 24-year-old woman with sickle cell disease has had several painful crises needing hospital care this year, despite drinking plenty and avoiding sudden changes in temperature. Her specialist team want a regular medicine to make crises less frequent.",
    "task": "Which treatment is most appropriate?",
    "options": [
     {
      "t": "Erythromycin",
      "role": "elsewhere",
      "rows": [
       10,
       11
      ],
      "why": "Erythromycin is used to prevent serious infections, not to reduce pain crises."
     },
     {
      "t": "Hydroxycarbamide",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Gene therapy",
      "role": "elsewhere",
      "rows": [
       12,
       11
      ],
      "why": "Gene therapy is sometimes used to cure the disease depending on many factors; it is not a regular medicine to reduce crises."
     },
     {
      "t": "Ibuprofen",
      "role": "elsewhere",
      "rows": [
       10,
       11
      ],
      "why": "Ibuprofen treats pain but does not reduce how often crises happen."
     },
     {
      "t": "Pneumonia vaccine",
      "role": "elsewhere",
      "rows": [
       10,
       11
      ],
      "why": "Vaccines help prevent infection, not pain crises."
     }
    ],
    "idea": "Hydroxycarbamide (hydroxyurea) helps reduce pain crises in sickle cell disease."
   },
   {
    "id": "scd-sba-trait",
    "kind": "why",
    "story_step": "An inherited red blood cell condition",
    "stem": "A 30-year-old man had a blood test before starting a family and was told he carries the sickle cell trait. He has never had pain crises. He worries that he will develop sickle cell disease as he gets older.",
    "task": "What is the most accurate explanation?",
    "options": [
     {
      "t": "He has a mild form of the disease that may cause crises later",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "Someone who carries the trait does not have sickle cell disease and cannot develop it."
     },
     {
      "t": "He needs a stem cell transplant to cure the trait",
      "role": "do not",
      "rows": [
       12,
       16
      ],
      "why": "Transplants are sometimes used to cure the disease, which he does not have."
     },
     {
      "t": "He cannot develop the disease but could pass the trait to his children",
      "role": "key",
      "rows": [
       16
      ]
     },
     {
      "t": "He will develop the disease if he becomes dehydrated",
      "role": "do not",
      "rows": [
       16,
       5
      ],
      "why": "Dehydration can trigger crises in people with the disease, but a carrier cannot develop the disease."
     },
     {
      "t": "He needs hydroxycarbamide to stop the disease developing",
      "role": "do not",
      "rows": [
       11,
       16
      ],
      "why": "Hydroxycarbamide reduces crises in the disease; a carrier cannot develop the disease."
     }
    ],
    "idea": "Someone who carries the sickle cell trait does not have sickle cell disease and cannot develop it, but could pass it on to their children."
   },
   {
    "id": "scd-sba-chest",
    "kind": "safety",
    "story_step": "Staying well",
    "stem": "A 19-year-old student with sickle cell disease is starting university. She asks what she can do herself to lower her risk of acute chest syndrome.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Have a blood test to check carrier status",
      "role": "elsewhere",
      "rows": [
       18,
       13
      ],
      "why": "Carrier testing is for people at risk of having a child with the disease; she already has the disease."
     },
     {
      "t": "Take ibuprofen every day",
      "role": "elsewhere",
      "rows": [
       10,
       13
      ],
      "why": "Ibuprofen is a painkiller for symptoms; avoiding smoking and alcohol lowers the risk of acute chest syndrome."
     },
     {
      "t": "Stop attending regular check-ups",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "She should follow her healthcare plan and attend regular check-ups."
     },
     {
      "t": "Do not smoke or drink alcohol",
      "role": "key",
      "rows": [
       13
      ]
     },
     {
      "t": "Have a newborn heel prick test repeated",
      "role": "elsewhere",
      "rows": [
       9,
       13
      ],
      "why": "The heel prick test screens babies; it does not lower her risk."
     }
    ],
    "idea": "People with sickle cell disease should not drink alcohol or smoke, which can raise the risk of acute chest syndrome."
   }
  ],
  "cards": [
   {
    "id": "scd-hydroxy",
    "kind": "recall",
    "front": "Which medicine helps reduce pain crises in sickle cell disease?",
    "back": "Hydroxycarbamide (hydroxyurea).",
    "rows": [
     11
    ],
    "story_step": "Treatment"
   },
   {
    "id": "scd-acs",
    "kind": "why",
    "front": "Why should people with sickle cell disease not smoke or drink alcohol?",
    "back": "It can raise the risk of acute chest syndrome.",
    "rows": [
     13
    ],
    "story_step": "Staying well"
   },
   {
    "id": "scd-heel",
    "kind": "recall",
    "front": "Which newborn test checks most babies for sickle cell disease?",
    "back": "The heel prick test.",
    "rows": [
     9
    ],
    "story_step": "Screening and testing"
   }
  ]
 },
 "Stroke": {
  "order": "students",
  "questions": [
   {
    "id": "stroke-fast-action",
    "kind": "safety",
    "answer_first": true,
    "story_step": "How to recognise a stroke",
    "stem": "One side of a man’s face suddenly droops. He cannot keep one arm raised and his speech is slurred.",
    "task": "What should the person with him do?",
    "options": [
     {
      "t": "Wait to see whether the signs pass",
      "role": "do not",
      "rows": [
       2,
       3
      ],
      "why": "The sudden facial, arm and speech changes are FAST signs. The time to call 999 is now."
     },
     {
      "t": "Arrange a routine GP assessment",
      "role": "do not",
      "rows": [
       2,
       3
      ],
      "why": "A suspected stroke needs urgent medical help in hospital. The FAST advice is to call 999."
     },
     {
      "t": "Call 999 for urgent help",
      "role": "key",
      "rows": [
       2,
       3
      ]
     }
    ],
    "idea": "Sudden facial droop, arm weakness or slurred speech can indicate stroke. The T in FAST means time to call 999."
   },
   {
    "id": "stroke-clot-versus-burst",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What interrupts blood flow",
    "stem": "A clot blocks blood flow to part of the brain in one patient. A brain blood vessel bursts in another.",
    "task": "Which interpretation describes the two strokes?",
    "options": [
     {
      "t": "Both are ischaemic strokes",
      "role": "do not",
      "rows": [
       15,
       16
      ],
      "why": "The clot blockage is ischaemic stroke. The burst vessel is haemorrhagic stroke."
     },
     {
      "t": "The first is haemorrhagic and the second ischaemic",
      "role": "do not",
      "rows": [
       15,
       16
      ],
      "why": "The clot causes ischaemic stroke by blocking flow. The burst blood vessel causes haemorrhagic stroke."
     },
     {
      "t": "The first is ischaemic and the second haemorrhagic",
      "role": "key",
      "rows": [
       15,
       16
      ]
     }
    ],
    "idea": "Ischaemic stroke occurs when a clot blocks blood flow to the brain. Haemorrhagic stroke occurs when a blood vessel bursts."
   },
   {
    "id": "stroke-viable-penumbra",
    "kind": "why",
    "answer_first": true,
    "story_step": "What interrupts blood flow",
    "stem": "A patient has an acute ischaemic stroke. The team explains the urgency using the phrase 'time is brain'.",
    "task": "Which tissue are they trying to save?",
    "options": [
     {
      "t": "Ischaemic brain tissue that remains viable",
      "role": "key",
      "rows": [
       23
      ]
     },
     {
      "t": "Brain tissue that remains free of ischaemia",
      "role": "do not",
      "rows": [
       23
      ],
      "why": "The tissue described by the phrase is ischaemic but still viable."
     },
     {
      "t": "Ischaemic brain tissue that is no longer viable",
      "role": "do not",
      "rows": [
       23
      ],
      "why": "The penumbra is still viable despite ischaemia and is the target of the phrase."
     }
    ],
    "idea": "The penumbra in acute ischaemic stroke is brain tissue that is ischaemic but still viable. 'Time is brain' refers to saving that tissue."
   },
   {
    "id": "stroke-atrial-fibrillation-risk",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Who is at higher risk",
    "stem": "A person with atrial fibrillation asks how the rhythm relates to the risk of ischaemic stroke.",
    "task": "Which explanation is accurate?",
    "options": [
     {
      "t": "It has no relationship to the risk of ischaemic stroke",
      "role": "do not",
      "rows": [
       10,
       11
      ],
      "why": "Atrial fibrillation is among the most frequent cardiovascular causes of ischaemic stroke."
     },
     {
      "t": "It is among the most frequent cardiovascular causes",
      "role": "key",
      "rows": [
       10,
       11
      ]
     },
     {
      "t": "It is an uncommon cardiovascular cause",
      "role": "do not",
      "rows": [
       10,
       11
      ],
      "why": "Atrial fibrillation is described as one of the most frequent cardiovascular causes of ischaemic stroke."
     }
    ],
    "idea": "Atrial fibrillation and hypertension are among the most frequent cardiovascular causes of ischaemic stroke."
   },
   {
    "id": "stroke-pre-eclampsia-risk",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Who is at higher risk",
    "stem": "A pregnant woman with pre-eclampsia asks about stroke risk.",
    "task": "Which explanation should she be given?",
    "options": [
     {
      "t": "Stroke risk is unchanged in pregnancy with pre-eclampsia",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "The risk of stroke may be higher in people who are pregnant and have pre-eclampsia."
     },
     {
      "t": "Pre-eclampsia may increase her risk of stroke",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Pre-eclampsia makes stroke less likely in pregnancy",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "In pregnancy, pre-eclampsia may increase the risk of stroke."
     }
    ],
    "idea": "Stroke can occur at any age. Its risk may increase in someone who is pregnant and has pre-eclampsia."
   },
   {
    "id": "stroke-ecg-purpose",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How the stroke type is assessed",
    "stem": "A doctor is investigating a person with suspected stroke and wants to check the heart.",
    "task": "Which test is arranged for that purpose?",
    "options": [
     {
      "t": "Computed tomography of the brain",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "A CT scan checks in and around the brain. An ECG checks the heart."
     },
     {
      "t": "An electrocardiogram",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "Magnetic resonance imaging of the brain",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "An MRI scan checks in and around the brain. An ECG checks the heart."
     }
    ],
    "idea": "A suspected stroke can be investigated with blood tests and scans to check in and around the brain. An ECG may be used to check the heart."
   },
   {
    "id": "stroke-essential-services",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How the stroke type is assessed",
    "stem": "A stroke service has access to CT and physicians and can potentially provide acute thrombolysis. Stroke expertise may be limited.",
    "task": "Which level of care does this describe?",
    "options": [
     {
      "t": "Essential stroke services",
      "role": "key",
      "rows": [
       25
      ]
     },
     {
      "t": "Minimal-resource stroke care",
      "role": "elsewhere",
      "rows": [
       25
      ],
      "why": "Minimal-resource care is based in a local clinic staffed mainly by non-physicians, with scarce laboratory and diagnostic studies."
     },
     {
      "t": "Advanced stroke services",
      "role": "elsewhere",
      "rows": [
       25
      ],
      "why": "Advanced services provide multidisciplinary stroke expertise, multimodal imaging and comprehensive therapies including endovascular thrombectomy."
     }
    ],
    "idea": "Essential stroke services have access to CT, physicians and potential acute thrombolysis, although their stroke expertise may be limited."
   },
   {
    "id": "stroke-anticoagulant-purpose",
    "kind": "why",
    "answer_first": true,
    "story_step": "How recovery and prevention fit together",
    "stem": "The treatment plan for a person who has had a stroke includes an anticoagulant.",
    "task": "What is the purpose of this medicine?",
    "options": [
     {
      "t": "To lower blood pressure",
      "role": "elsewhere",
      "rows": [
       19
      ],
      "why": "Some medicines lower blood pressure. An anticoagulant is used to stop blood clots forming."
     },
     {
      "t": "To lower cholesterol levels",
      "role": "elsewhere",
      "rows": [
       19
      ],
      "why": "Statins lower cholesterol. An anticoagulant is used to stop blood clots forming."
     },
     {
      "t": "To stop blood clots forming",
      "role": "key",
      "rows": [
       19
      ]
     }
    ],
    "idea": "Medicines used after a stroke can have different aims. Anticoagulants are used to prevent blood clots from forming."
   },
   {
    "id": "stroke-cognitive-rehabilitation",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How recovery and prevention fit together",
    "stem": "A woman returns home after a stroke. She needs help with memory and concentration.",
    "task": "Which intervention may address these problems in her recovery plan?",
    "options": [
     {
      "t": "Cognitive rehabilitation",
      "role": "key",
      "rows": [
       21
      ]
     },
     {
      "t": "Exercises for speech and swallowing",
      "role": "elsewhere",
      "rows": [
       21
      ],
      "why": "Exercises may address speech and swallowing problems. Cognitive rehabilitation can address memory and concentration."
     },
     {
      "t": "Physiotherapy for movement",
      "role": "elsewhere",
      "rows": [
       21
      ],
      "why": "Physiotherapy and exercises can help with movement. Cognitive rehabilitation can address problems such as memory and concentration."
     }
    ],
    "idea": "A home recovery plan may include cognitive rehabilitation for memory, concentration, thinking and mood."
   },
   {
    "id": "stroke-tia-blood-pressure-medicine",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How recovery and prevention fit together",
    "stem": "A person who has had a TIA is changing their diet and asks about the medicine they take for high blood pressure.",
    "task": "What advice applies to their existing medicine?",
    "options": [
     {
      "t": "Replace it with dietary and activity changes",
      "role": "do not",
      "rows": [
       20
      ],
      "why": "Lifestyle changes can lower the risk of another stroke. The advice is also to keep taking medicines for underlying conditions."
     },
     {
      "t": "Keep taking it but wait for another TIA to raise problems",
      "role": "do not",
      "rows": [
       20
      ],
      "why": "People should talk to a GP about medicine problems. They do not need to wait for another event before doing so."
     },
     {
      "t": "Keep taking it and discuss any problems with the GP",
      "role": "key",
      "rows": [
       20
      ]
     }
    ],
    "idea": "People are at higher risk of another stroke after a stroke or TIA. Lifestyle changes can lower that risk. Keep taking medicines for underlying conditions and discuss any medicine problems with a GP."
   }
  ],
  "cards": [
   {
    "id": "stroke-face",
    "kind": "recall",
    "front": "What facial change can be a sudden warning sign of stroke?",
    "back": "One side of the face can droop, making it hard to smile.",
    "rows": [
     3
    ],
    "story_step": "How to recognise a stroke"
   },
   {
    "id": "stroke-arms",
    "kind": "recall",
    "front": "How can arm weakness or numbness show up during the FAST check for stroke?",
    "back": "The person may be unable to lift both arms fully and keep them raised.",
    "rows": [
     3
    ],
    "story_step": "How to recognise a stroke"
   },
   {
    "id": "stroke-speech",
    "kind": "recall",
    "front": "How can speech sound in the FAST check for stroke?",
    "back": "It may sound slurred or confused.",
    "rows": [
     3
    ],
    "story_step": "How to recognise a stroke"
   },
   {
    "id": "stroke-time-to-call",
    "kind": "trap",
    "front": "In the FAST check for stroke, what action does the T prompt?",
    "back": "Call 999.",
    "rows": [
     3
    ],
    "story_step": "How to recognise a stroke"
   },
   {
    "id": "stroke-vision",
    "kind": "recall",
    "front": "Besides the FAST signs, what changes in vision can occur in stroke?",
    "back": "Blurred vision or loss of sight in one or both eyes.",
    "rows": [
     4
    ],
    "story_step": "How to recognise a stroke"
   },
   {
    "id": "stroke-ischaemic-mechanism",
    "kind": "why",
    "front": "What interrupts blood flow to the brain in ischaemic stroke?",
    "back": "A blood clot blocks blood flow to the brain.",
    "rows": [
     15
    ],
    "story_step": "What interrupts blood flow"
   },
   {
    "id": "stroke-haemorrhagic-mechanism",
    "kind": "why",
    "front": "What happens to a blood vessel in haemorrhagic stroke?",
    "back": "It bursts.",
    "rows": [
     16
    ],
    "story_step": "What interrupts blood flow"
   },
   {
    "id": "stroke-time-is-brain",
    "kind": "why",
    "front": "Why do neurologists use the phrase ‘time is brain’ in acute ischaemic stroke?",
    "back": "To emphasise saving the penumbra, brain tissue that is ischaemic but still viable.",
    "rows": [
     23
    ],
    "story_step": "What interrupts blood flow"
   },
   {
    "id": "stroke-sickle-cell-risk",
    "kind": "trap",
    "front": "How can sickle cell disease affect stroke risk?",
    "back": "Stroke risk may increase.",
    "rows": [
     7
    ],
    "story_step": "Who is at higher risk"
   },
   {
    "id": "stroke-migraine-risk",
    "kind": "recall",
    "front": "Which headache condition may increase the risk of stroke?",
    "back": "Migraine.",
    "rows": [
     8
    ],
    "story_step": "Who is at higher risk"
   },
   {
    "id": "stroke-pregnancy-risk",
    "kind": "recall",
    "front": "Which condition during pregnancy may increase the risk of stroke?",
    "back": "Pre-eclampsia.",
    "rows": [
     9
    ],
    "story_step": "Who is at higher risk"
   },
   {
    "id": "stroke-atrial-fibrillation-risk",
    "kind": "recall",
    "front": "Which rhythm disorder is among the most frequent cardiovascular causes of ischaemic stroke?",
    "back": "Atrial fibrillation.",
    "rows": [
     11
    ],
    "story_step": "Who is at higher risk"
   },
   {
    "id": "stroke-diabetes-risk",
    "kind": "trap",
    "front": "How does having diabetes affect the risk of stroke?",
    "back": "Diabetes increases stroke risk.",
    "rows": [
     12
    ],
    "story_step": "Who is at higher risk"
   },
   {
    "id": "stroke-tests-purpose",
    "kind": "recall",
    "front": "What can hospital tests show when a doctor thinks someone has had a stroke?",
    "back": "The type of stroke.",
    "rows": [
     14
    ],
    "story_step": "How the stroke type is assessed"
   },
   {
    "id": "stroke-heart-ecg",
    "kind": "recall",
    "front": "Which test is used to check the heart in the assessment of a suspected stroke?",
    "back": "An ECG.",
    "rows": [
     14
    ],
    "story_step": "How the stroke type is assessed"
   },
   {
    "id": "stroke-brain-scans",
    "kind": "recall",
    "front": "Which scans can be arranged to check in and around the brain after a suspected stroke?",
    "back": "CT, MRI and ultrasound scans.",
    "rows": [
     14
    ],
    "story_step": "How the stroke type is assessed"
   },
   {
    "id": "stroke-anticoagulants",
    "kind": "recall",
    "front": "After a stroke, what are anticoagulant medicines given to do?",
    "back": "Stop blood clots forming.",
    "rows": [
     19
    ],
    "story_step": "How recovery and prevention fit together"
   },
   {
    "id": "stroke-statins",
    "kind": "recall",
    "front": "Which class of medicine can be given after stroke to lower cholesterol?",
    "back": "Statins.",
    "rows": [
     19
    ],
    "story_step": "How recovery and prevention fit together"
   },
   {
    "id": "stroke-recurrence-after-tia",
    "kind": "trap",
    "front": "How does having a TIA affect the risk of a subsequent stroke?",
    "back": "The risk is higher.",
    "rows": [
     20
    ],
    "story_step": "How recovery and prevention fit together"
   },
   {
    "id": "stroke-medicines-problems",
    "kind": "recall",
    "front": "Who should people talk to about problems taking medicines for an underlying condition after a stroke or TIA?",
    "back": "Their GP.",
    "rows": [
     20
    ],
    "story_step": "How recovery and prevention fit together"
   },
   {
    "id": "stroke-home-physiotherapy",
    "kind": "recall",
    "front": "What type of therapy can be included in a home recovery plan to help with movement after stroke?",
    "back": "Physiotherapy.",
    "rows": [
     21
    ],
    "story_step": "How recovery and prevention fit together"
   },
   {
    "id": "stroke-home-cbt",
    "kind": "recall",
    "front": "Which therapy may be included in home stroke recovery to help with anxiety, depression and tiredness?",
    "back": "CBT.",
    "rows": [
     21
    ],
    "story_step": "How recovery and prevention fit together"
   },
   {
    "id": "stroke-home-cognitive-rehab",
    "kind": "recall",
    "front": "Which type of rehabilitation can help with memory, concentration and thinking in a home stroke recovery plan?",
    "back": "Cognitive rehabilitation.",
    "rows": [
     21
    ],
    "story_step": "How recovery and prevention fit together"
   }
  ]
 },
 "Systemic lupus erythematosus": {
  "order": "students",
  "questions": [
   {
    "id": "sle-autoimmune-mechanism",
    "kind": "why",
    "answer_first": true,
    "story_step": "What lupus is",
    "stem": "A person with lupus asks how the condition affects healthy tissue.",
    "task": "What explanation should the clinician give?",
    "options": [
     {
      "t": "The body's own immune system attacks healthy tissue",
      "role": "key",
      "rows": [
       3
      ]
     },
     {
      "t": "The body's immune system leaves healthy tissue unharmed",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Lupus is autoimmune. The immune system attacks healthy parts of the body."
     },
     {
      "t": "An infection spreads lupus directly between people",
      "role": "do not",
      "rows": [
       4,
       5
      ],
      "why": "Infection is among the possible causes being considered, but lupus itself is not contagious."
     }
    ],
    "idea": "Lupus is an autoimmune condition in which the body's defence system attacks healthy parts of the body."
   },
   {
    "id": "sle-flare-and-remission",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How symptoms and flares vary",
    "stem": "A woman's lupus symptoms worsen for several weeks and then settle.",
    "task": "Which course does this describe?",
    "options": [
     {
      "t": "A flare followed by remission",
      "role": "key",
      "rows": [
       9
      ]
     },
     {
      "t": "Symptoms that stay constant over time",
      "role": "elsewhere",
      "rows": [
       9,
       10
      ],
      "why": "Some people with lupus do have constant symptoms. This person's symptoms change as they worsen and then settle."
     },
     {
      "t": "Remission followed by a flare",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "Symptoms worsen during a flare and settle during remission. The worsening comes first here."
     }
    ],
    "idea": "Lupus often flares, with symptoms worsening for a few weeks or sometimes longer, then settling in remission."
   },
   {
    "id": "sle-organ-damage-severity",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How severity differs",
    "stem": "A clinician assesses a patient whose lupus causes inflammation and extensive kidney damage.",
    "task": "Which severity category fits this presentation?",
    "options": [
     {
      "t": "Moderate lupus",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Moderate lupus can cause inflammation in the kidneys. Severe damage to the kidneys fits the severe category."
     },
     {
      "t": "Severe lupus",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Mild lupus",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Mild lupus causes joint and skin problems and tiredness. Severe kidney damage fits the severe category."
     }
    ],
    "idea": "Severe lupus causes inflammation with severe damage to organs such as the kidneys. This can be life-threatening."
   },
   {
    "id": "sle-diagnostic-blood-test",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How doctors assess and monitor lupus",
    "stem": "A woman has joint pain, extreme tiredness that persists despite rest and a rash over her nose and cheeks after time in the sun. A GP suspects lupus.",
    "task": "Which approach may let the GP make the diagnosis?",
    "options": [
     {
      "t": "Use a relevant raised antibody level and typical symptoms",
      "role": "key",
      "rows": [
       7,
       13
      ]
     },
     {
      "t": "Use a scan of an affected organ as the sole basis",
      "role": "elsewhere",
      "rows": [
       13,
       14
      ],
      "why": "Scans may be arranged when specific organ involvement is suspected. The GP may diagnose lupus using the typical symptoms and high levels of a certain type of antibody."
     },
     {
      "t": "Use a blood test for anaemia as the sole basis",
      "role": "elsewhere",
      "rows": [
       13,
       15
      ],
      "why": "Blood tests can check for anaemia during follow-up. The GP may diagnose lupus using typical symptoms together with a high level of a certain antibody type."
     }
    ],
    "idea": "A GP may diagnose lupus when high levels of a certain antibody type are found alongside typical symptoms."
   },
   {
    "id": "sle-kidney-follow-up",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How doctors assess and monitor lupus",
    "stem": "A person with confirmed lupus has regular follow-up checks.",
    "task": "Which test can be used in these checks to look for kidney problems?",
    "options": [
     {
      "t": "A scan of the heart",
      "role": "elsewhere",
      "rows": [
       14,
       15
      ],
      "why": "A heart scan might be arranged if the doctor thinks that organ is affected. Regular checks for kidney problems can include urine tests."
     },
     {
      "t": "A blood test for anaemia",
      "role": "elsewhere",
      "rows": [
       15
      ],
      "why": "Blood tests can check for anaemia in regular follow-up. Urine tests can check for kidney problems."
     },
     {
      "t": "A urine test",
      "role": "key",
      "rows": [
       15
      ]
     }
    ],
    "idea": "Regular checks for confirmed lupus can include urine tests for kidney problems and blood tests for anaemia."
   },
   {
    "id": "sle-hydroxychloroquine-symptoms",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How lupus is managed",
    "stem": "A person with lupus asks about treatment for persistent fatigue, a rash and painful joints.",
    "task": "Which medicine may be used for this combination of problems?",
    "options": [
     {
      "t": "A steroid cream",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "Steroid treatment can be used for rashes. Hydroxychloroquine is listed for fatigue as well as skin and joint problems."
     },
     {
      "t": "Hydroxychloroquine",
      "role": "key",
      "rows": [
       16
      ]
     },
     {
      "t": "An anti-inflammatory such as ibuprofen",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "Lupus treatment can include an anti-inflammatory like ibuprofen. Hydroxychloroquine is the option described for fatigue and skin and joint problems together."
     }
    ],
    "idea": "Hydroxychloroquine may be used for fatigue and for skin and joint problems in lupus."
   },
   {
    "id": "sle-kidney-inflammation-treatment",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How lupus is managed",
    "stem": "A woman with lupus has kidney inflammation as well as a rash. The clinician reviews treatments used for these problems.",
    "task": "Which treatment group may be used for both?",
    "options": [
     {
      "t": "Anti-inflammatory medicines such as ibuprofen",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "Ibuprofen is listed as an anti-inflammatory option. Steroids are the group linked specifically to kidney inflammation as well as rashes."
     },
     {
      "t": "Hydroxychloroquine for fatigue and skin symptoms",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "Hydroxychloroquine is used for fatigue and skin and joint problems. Steroids are listed for kidney inflammation and rashes."
     },
     {
      "t": "Steroids given in different formulations",
      "role": "key",
      "rows": [
       16
      ]
     }
    ],
    "idea": "Steroids may be used to treat kidney inflammation and rashes in lupus. Available formulations include tablets, injections and creams."
   },
   {
    "id": "sle-smoking-sunlight-advice",
    "kind": "safety",
    "answer_first": true,
    "story_step": "How lupus is managed",
    "stem": "A person with lupus smokes and often sits in direct sunlight. She asks what to change.",
    "task": "Which advice applies to her?",
    "options": [
     {
      "t": "Avoid sitting in direct sunlight and continue smoking",
      "role": "do not",
      "rows": [
       18,
       19
      ],
      "why": "Avoiding direct sunlight is advised. Smoking makes lupus worse, so it is important to stop."
     },
     {
      "t": "Stop smoking and continue sitting in direct sunlight",
      "role": "do not",
      "rows": [
       18,
       19
      ],
      "why": "Stopping smoking is important. People with lupus should also avoid sitting in direct sunlight."
     },
     {
      "t": "Stop smoking and avoid sitting in direct sunlight",
      "role": "key",
      "rows": [
       18,
       19
      ]
     }
    ],
    "idea": "Smoking makes lupus worse. A person with lupus should stop smoking and avoid sitting in direct sunlight."
   },
   {
    "id": "sle-pregnancy-planning",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How lupus is managed",
    "stem": "A woman with lupus takes regular medicines and wants to become pregnant.",
    "task": "What is the advised next step?",
    "options": [
     {
      "t": "Change her current medicines herself before seeing a doctor",
      "role": "do not",
      "rows": [
       21
      ],
      "why": "A doctor should check whether her medicines need to be changed as part of the discussion before pregnancy."
     },
     {
      "t": "Discuss pregnancy risks and medicines with a doctor before trying",
      "role": "key",
      "rows": [
       21
      ]
     },
     {
      "t": "Wait for a confirmed pregnancy to discuss the risks with a doctor",
      "role": "do not",
      "rows": [
       21
      ],
      "why": "Lupus can cause complications in pregnancy. A doctor should be seen before trying to conceive."
     }
    ],
    "idea": "Lupus can cause complications in pregnancy. See a doctor before trying to get pregnant to discuss risks and whether medicines need changing."
   },
   {
    "id": "sle-sba-severe",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How lupus is managed",
    "stem": "A 27-year-old woman of Caribbean background has had lupus for four years, with joint pain and a facial rash after sun exposure. She is admitted with swollen legs and breathlessness. Tests show inflammation with severe damage to her kidneys and fluid around her heart. Her team agrees her lupus is now severe.",
    "task": "Which additional treatment is most appropriate for her severe lupus?",
    "options": [
     {
      "t": "An immunosuppressant or biological",
      "role": "key",
      "rows": [
       11,
       17
      ]
     },
     {
      "t": "Sun avoidance as the only change",
      "role": "elsewhere",
      "rows": [
       19,
       17
      ],
      "why": "Avoiding direct sunlight is advice for everyone with lupus, but on its own it does not treat severe lupus."
     },
     {
      "t": "Ibuprofen as needed",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "Anti-inflammatory medicines like ibuprofen are a part of lupus treatment, but severe lupus is treated with medicines that calm or control the immune system."
     },
     {
      "t": "A steroid cream for the rash",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "Steroid creams treat lupus rashes; they do not treat severe inflammation of the kidneys or heart."
     },
     {
      "t": "Hydroxychloroquine tablets",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "Hydroxychloroquine is used for fatigue and skin and joint problems, not to control severe organ inflammation."
     }
    ],
    "idea": "Immunosuppressant or biological medicines are sometimes used to treat severe lupus; they help to calm or control the body's immune system."
   }
  ],
  "cards": [
   {
    "id": "lupus-autoimmune-target",
    "kind": "why",
    "front": "In lupus, what does the immune system attack?",
    "back": "Healthy parts of the body.",
    "rows": [
     3
    ],
    "story_step": "What lupus is"
   },
   {
    "id": "lupus-contagious",
    "kind": "trap",
    "front": "What should you tell someone who worries they could catch lupus from another person?",
    "back": "Lupus is not contagious.",
    "rows": [
     4
    ],
    "story_step": "What lupus is"
   },
   {
    "id": "lupus-possible-causes",
    "kind": "recall",
    "front": "How well are the causes of lupus understood?",
    "back": "They are not fully understood.",
    "rows": [
     5
    ],
    "story_step": "What lupus is"
   },
   {
    "id": "lupus-more-common-backgrounds",
    "kind": "recall",
    "front": "In women of which backgrounds is lupus more common?",
    "back": "African, Caribbean, Asian or Chinese backgrounds.",
    "rows": [
     6
    ],
    "story_step": "What lupus is"
   },
   {
    "id": "lupus-fatigue-rest",
    "kind": "trap",
    "front": "How does rest affect the extreme tiredness that can occur in lupus?",
    "back": "The tiredness does not go away, however much the person rests.",
    "rows": [
     7
    ],
    "story_step": "How symptoms and flares vary"
   },
   {
    "id": "lupus-rash-after-sun",
    "kind": "recall",
    "front": "Where does the lupus rash that usually comes on after sun exposure often appear?",
    "back": "Over the nose and cheeks.",
    "rows": [
     7
    ],
    "story_step": "How symptoms and flares vary"
   },
   {
    "id": "lupus-remission",
    "kind": "recall",
    "front": "How long can symptoms get worse for during a lupus flare before settling down?",
    "back": "A few weeks, sometimes longer.",
    "rows": [
     9
    ],
    "story_step": "How symptoms and flares vary"
   },
   {
    "id": "lupus-constant-symptoms",
    "kind": "trap",
    "front": "What symptom pattern can some people with lupus have instead of noticeable periods of flare and remission?",
    "back": "Their symptoms can stay constant.",
    "rows": [
     10
    ],
    "story_step": "How symptoms and flares vary"
   },
   {
    "id": "lupus-severe-severity",
    "kind": "why",
    "front": "What makes severe lupus potentially life-threatening?",
    "back": "Inflammation can cause severe damage to the heart, lungs, brain or kidneys.",
    "rows": [
     11
    ],
    "story_step": "How severity differs"
   },
   {
    "id": "lupus-diagnostic-overlap",
    "kind": "why",
    "front": "Why can lupus be difficult to diagnose from symptoms?",
    "back": "Its symptoms can resemble those of other conditions.",
    "rows": [
     12
    ],
    "story_step": "How doctors assess and monitor lupus"
   },
   {
    "id": "lupus-when-to-image",
    "kind": "recall",
    "front": "When might a person being assessed for lupus be referred for X-rays or scans of the heart, kidneys or other organs?",
    "back": "If the doctor thinks those organs may be affected.",
    "rows": [
     14
    ],
    "story_step": "How doctors assess and monitor lupus"
   },
   {
    "id": "lupus-kidney-urine",
    "kind": "recall",
    "front": "What kind of test can be used during regular checks for kidney problems in confirmed lupus?",
    "back": "A urine test.",
    "rows": [
     15
    ],
    "story_step": "How doctors assess and monitor lupus"
   },
   {
    "id": "lupus-hydroxychloroquine",
    "kind": "recall",
    "front": "Which medicine may be used for fatigue and skin and joint problems in lupus?",
    "back": "Hydroxychloroquine.",
    "rows": [
     16
    ],
    "story_step": "How lupus is managed"
   },
   {
    "id": "lupus-steroid-role",
    "kind": "recall",
    "front": "Which type of lupus medicine, available as tablets, injections and creams, can be used for kidney inflammation and rashes?",
    "back": "Steroids.",
    "rows": [
     16
    ],
    "story_step": "How lupus is managed"
   },
   {
    "id": "lupus-severe-immune-medicine",
    "kind": "recall",
    "front": "Which types of medicine are sometimes used to calm or control the immune system in severe lupus?",
    "back": "Immunosuppressant or biological medicines.",
    "rows": [
     17
    ],
    "story_step": "How lupus is managed"
   },
   {
    "id": "lupus-smoking",
    "kind": "why",
    "front": "Why is it important for a person with lupus to stop smoking?",
    "back": "Smoking makes lupus worse.",
    "rows": [
     18
    ],
    "story_step": "How lupus is managed"
   },
   {
    "id": "lupus-early-treatment",
    "kind": "trap",
    "front": "What can happen to lupus symptoms if treatment starts early?",
    "back": "Symptoms can improve.",
    "rows": [
     20
    ],
    "story_step": "How lupus is managed"
   },
   {
    "id": "lupus-pregnancy-planning",
    "kind": "recall",
    "front": "When should a person with lupus who is planning pregnancy see a doctor to discuss risks and review their medicines?",
    "back": "Before trying to get pregnant.",
    "rows": [
     21
    ],
    "story_step": "How lupus is managed"
   }
  ]
 },
 "Tonsillitis": {
  "order": "students",
  "questions": [
   {
    "id": "to-quinsy",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Quinsy",
    "stem": "A 24-year-old with tonsillitis has a sore throat that is quickly getting worse. She cannot swallow and can hardly open her mouth.",
    "task": "What should she do?",
    "options": [
     {
      "t": "Book a routine GP appointment",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "Signs of quinsy need a 999 call or a trip to A&E."
     },
     {
      "t": "Call 999 or go to A&E",
      "role": "key",
      "rows": [
       16
      ]
     },
     {
      "t": "Ask a pharmacist for lozenges",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "A sore throat that quickly gets worse, being unable to swallow and difficulty opening the mouth are signs of quinsy, which need a 999 call or a trip to A&E."
     }
    ],
    "idea": "A severe sore throat that quickly gets worse, with trouble swallowing, speaking, breathing or opening the mouth, may be quinsy and needs 999 or A&E."
   },
   {
    "id": "to-antibiotics",
    "kind": "next step",
    "answer_first": true,
    "story_step": "Treatment",
    "stem": "A GP sees a teenager with tonsillitis and takes a throat swab to check for bacteria.",
    "task": "When is the GP likely to prescribe antibiotics?",
    "options": [
     {
      "t": "Usually after the results show bacterial tonsillitis",
      "role": "key",
      "rows": [
       13
      ]
     },
     {
      "t": "Straight away, for every case of tonsillitis",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Most tonsillitis is viral and clears up on its own; antibiotics are for bacterial tonsillitis, usually after test results."
     },
     {
      "t": "Only once the tonsils have been removed",
      "role": "elsewhere",
      "rows": [
       13,
       14
      ],
      "why": "A GP may prescribe antibiotics for bacterial tonsillitis, and removal of the tonsils is very rarely needed."
     }
    ],
    "idea": "Most tonsillitis is viral and clears up on its own; a GP may prescribe antibiotics for bacterial tonsillitis, usually after test results."
   }
  ],
  "cards": [
   {
    "id": "to-cause",
    "kind": "recall",
    "front": "What usually causes tonsillitis?",
    "back": "A virus, such as a cold.",
    "rows": [
     3
    ],
    "story_step": "An infection of the tonsils"
   },
   {
    "id": "to-gf",
    "kind": "recall",
    "front": "In severe or lasting tonsillitis, what may a blood test check for?",
    "back": "Glandular fever.",
    "rows": [
     12
    ],
    "story_step": "Diagnosis"
   },
   {
    "id": "to-removal",
    "kind": "recall",
    "front": "For what kind of tonsillitis is removal of the tonsils usually done?",
    "back": "Severe tonsillitis that keeps coming back.",
    "rows": [
     14
    ],
    "story_step": "Treatment"
   }
  ]
 },
 "Urinary tract infection": {
  "order": "students",
  "questions": [
   {
    "id": "uti-sba-emergency",
    "kind": "safety",
    "story_step": "When it becomes serious",
    "stem": "A 70-year-old woman has had burning on passing urine and needing to go more often for two days. Her daughter phones because her mother has become drowsy and is struggling to get her words out this afternoon.",
    "task": "What is the most appropriate advice?",
    "options": [
     {
      "t": "Start daily cranberry capsules",
      "role": "elsewhere",
      "rows": [
       17,
       9
      ],
      "why": "Cranberry products may help prevent recurrent cystitis, not treat a possible serious infection."
     },
     {
      "t": "Rest and drink enough to pass pale urine",
      "role": "do not",
      "rows": [
       13,
       9
      ],
      "why": "This is self-care for symptoms; drowsiness or difficulty speaking needs emergency help."
     },
     {
      "t": "Book a GP urine test for tomorrow",
      "role": "do not",
      "rows": [
       10,
       9
      ],
      "why": "A urine test can help a GP, but drowsiness or difficulty speaking with a suspected UTI needs a 999 call or A&E now."
     },
     {
      "t": "Start daily D-mannose powder",
      "role": "elsewhere",
      "rows": [
       17,
       9
      ],
      "why": "D-mannose may help prevent recurrent cystitis, not treat a possible serious infection."
     },
     {
      "t": "Call 999 or go to A&E now",
      "role": "key",
      "rows": [
       9,
       8
      ]
     }
    ],
    "idea": "With a suspected urinary tract infection and confusion, drowsiness or difficulty speaking, the NHS advises calling 999 or going to A&E immediately."
   },
   {
    "id": "uti-sba-warfarin",
    "kind": "safety",
    "story_step": "Testing and self-care",
    "stem": "A 58-year-old woman has recurrent cystitis. She takes warfarin for atrial fibrillation. She asks what she could take every day to make infections less likely.",
    "task": "What is the most appropriate option for her?",
    "options": [
     {
      "t": "A glass of fruit juice each day",
      "role": "do not",
      "rows": [
       13
      ],
      "why": "Fruit juice is a possible bladder irritant to avoid."
     },
     {
      "t": "Daily cranberry capsules",
      "role": "do not",
      "rows": [
       17
      ],
      "why": "People taking warfarin should avoid cranberry products."
     },
     {
      "t": "Wiping from back to front",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "Wiping back to front after using the toilet makes infection more likely."
     },
     {
      "t": "Daily D-mannose powder or tablets",
      "role": "key",
      "rows": [
       17
      ]
     },
     {
      "t": "Spermicide-coated condoms",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "Spermicide makes it more likely that bacteria enter the bladder."
     }
    ],
    "idea": "People with recurrent cystitis may benefit from daily D-mannose or cranberry products, but people taking warfarin should avoid cranberry products."
   }
  ],
  "cards": [
   {
    "id": "uti-route",
    "kind": "recall",
    "front": "How do most urinary tract infections begin?",
    "back": "Bacteria from faeces enter through the urethra.",
    "rows": [
     14
    ],
    "story_step": "Bacteria travel up the urethra"
   },
   {
    "id": "uti-women",
    "kind": "why",
    "front": "Why do women get urinary tract infections more easily than men?",
    "back": "Women generally have a shorter urethra.",
    "rows": [
     15
    ],
    "story_step": "Who is more at risk, and which bacteria"
   },
   {
    "id": "uti-ecoli",
    "kind": "recall",
    "front": "What is the leading cause of urinary tract infections?",
    "back": "Uropathogenic Escherichia coli.",
    "rows": [
     18
    ],
    "story_step": "Who is more at risk, and which bacteria"
   },
   {
    "id": "uti-biofilm",
    "kind": "why",
    "front": "How do bacterial biofilms lead to recurrent urinary tract infections?",
    "back": "They let infections persist.",
    "rows": [
     20
    ],
    "story_step": "Who is more at risk, and which bacteria"
   },
   {
    "id": "uti-warfarin",
    "kind": "trap",
    "front": "Which recurrent cystitis product should people taking warfarin avoid?",
    "back": "Cranberry products.",
    "rows": [
     17
    ],
    "story_step": "Testing and self-care"
   },
   {
    "id": "uti-kidney",
    "kind": "why",
    "front": "Why can a kidney infection be serious without treatment?",
    "back": "It can lead to sepsis.",
    "rows": [
     8
    ],
    "story_step": "When it becomes serious"
   }
  ]
 },
 "Vertigo": {
  "order": "students",
  "questions": [
   {
    "id": "vert-999",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Warning signs",
    "stem": "A 58-year-old man has sudden vertigo. His speech is slurred and his left arm feels numb.",
    "task": "What should happen now?",
    "options": [
     {
      "t": "Rest and try balance exercises at home",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "These symptoms with vertigo need 999 or A&E straight away."
     },
     {
      "t": "Book a GP appointment for next week",
      "role": "do not",
      "rows": [
       7
      ],
      "why": "Vertigo with trouble speaking or numbness in an arm needs 999 or A&E."
     },
     {
      "t": "Call 999 or go to A&E",
      "role": "key",
      "rows": [
       7
      ]
     }
    ],
    "idea": "Vertigo with double vision or vision loss, hearing loss, trouble speaking, or weakness, numbness or tingling in an arm or leg needs 999 or A&E."
   },
   {
    "id": "vert-urgent-gp",
    "kind": "safety",
    "answer_first": true,
    "story_step": "Warning signs",
    "stem": "A woman has vertigo, a very high temperature and keeps vomiting. She has no weakness and her speech is normal.",
    "task": "What is the most fitting next step?",
    "options": [
     {
      "t": "Ask for an urgent GP appointment or call NHS 111",
      "role": "key",
      "rows": [
       6
      ]
     },
     {
      "t": "Wait a month, since vertigo usually settles",
      "role": "do not",
      "rows": [
       6
      ],
      "why": "Vertigo with vomiting or a very high temperature needs an urgent GP appointment or NHS 111."
     },
     {
      "t": "Tell the DVLA and wait for their advice",
      "role": "elsewhere",
      "rows": [
       10
      ],
      "why": "Drivers with vertigo must tell the DVLA, but her symptoms need an urgent GP appointment or NHS 111."
     }
    ],
    "idea": "Vertigo with a severe headache, vomiting or feeling very sick, or a very high temperature needs an urgent GP appointment or NHS 111."
   },
   {
    "id": "vert-bppv",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Mostly the inner ear",
    "stem": "A man gets brief attacks of vertigo only when he turns his head in certain ways, such as rolling over in bed.",
    "task": "Which cause of vertigo fits best?",
    "options": [
     {
      "t": "A side effect of a medicine he takes",
      "role": "elsewhere",
      "rows": [
       12
      ],
      "why": "Some medicines can cause vertigo, but vertigo set off by specific head movements fits BPPV."
     },
     {
      "t": "Benign paroxysmal positional vertigo (BPPV)",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Labyrinthitis from a cold or flu virus",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Labyrinthitis is an inner ear infection; BPPV is the cause where specific head movements bring on vertigo."
     }
    ],
    "idea": "In benign paroxysmal positional vertigo (BPPV), specific head movements cause vertigo; most common causes are inner ear problems."
   }
  ],
  "cards": [
   {
    "id": "vert-what",
    "kind": "recall",
    "front": "What does a person with vertigo feel?",
    "back": "That they or everything around them is spinning, enough to affect balance.",
    "rows": [
     2
    ],
    "story_step": "More than dizzy"
   },
   {
    "id": "vert-where",
    "kind": "recall",
    "front": "Which part of the body is behind the most common causes of vertigo?",
    "back": "The inner ear.",
    "rows": [
     11
    ],
    "story_step": "Mostly the inner ear"
   },
   {
    "id": "vert-labyrinthitis",
    "kind": "recall",
    "front": "Which cause of vertigo is an inner ear infection from a cold or flu virus?",
    "back": "Labyrinthitis.",
    "rows": [
     11
    ],
    "story_step": "Mostly the inner ear"
   },
   {
    "id": "vert-neuritis",
    "kind": "recall",
    "front": "In vestibular neuritis, a cause of vertigo, what is inflamed?",
    "back": "The vestibular nerve.",
    "rows": [
     11
    ],
    "story_step": "Mostly the inner ear"
   },
   {
    "id": "vert-bending",
    "kind": "recall",
    "front": "To ease vertigo, what should someone do instead of bending over to pick things up?",
    "back": "Squat.",
    "rows": [
     5
    ],
    "story_step": "Assessment and treatment"
   },
   {
    "id": "vert-dvla",
    "kind": "recall",
    "front": "Which body must drivers with vertigo tell?",
    "back": "The DVLA.",
    "rows": [
     10
    ],
    "story_step": "Assessment and treatment"
   },
   {
    "id": "vert-gp",
    "kind": "recall",
    "front": "Vertigo often gets better on its own: when should a GP be seen?",
    "back": "If it keeps coming back or affects daily life.",
    "rows": [
     4
    ],
    "story_step": "More than dizzy"
   }
  ]
 }
};
