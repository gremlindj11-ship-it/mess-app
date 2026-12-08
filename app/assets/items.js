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
    "id": "abdominal-aortic-aneurysm-06",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it is found",
    "stem": "A clinician reviews which investigation to use to find out whether a patient has an abdominal aortic aneurysm.",
    "task": "Which investigation is the main test?",
    "options": [
     {
      "t": "An assessment based on symptoms alone",
      "role": "elsewhere",
      "rows": [
       5,
       8
      ],
      "why": "An aneurysm can be asymptomatic, and abdominal ultrasound is the main test."
     },
     {
      "t": "An assessment based on family history alone",
      "role": "elsewhere",
      "rows": [
       11,
       8
      ],
      "why": "Family history affects risk; ultrasound is the main diagnostic test."
     },
     {
      "t": "An ultrasound scan",
      "role": "key",
      "rows": [
       8
      ]
     }
    ],
    "idea": "Abdominal ultrasound is the main test for identifying an AAA."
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
  "cards": []
 },
 "Acute coronary syndrome": {
  "order": "students",
  "questions": [
   {
    "id": "acute-coronary-syndrome-01",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How infarction happens",
    "stem": "A patient has an infarction from an atherothrombotic plaque rupture in a coronary artery.",
    "task": "Which mechanism is present?",
    "options": [
     {
      "t": "Chronic myocardial injury",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Chronic injury has stable or minimally changing troponin on serial testing, rather than being defined by acute plaque rupture."
     },
     {
      "t": "Type 1 myocardial infarction",
      "role": "key",
      "rows": [
       6
      ]
     },
     {
      "t": "Type 2 myocardial infarction",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "Type 2 results from an acute supply–demand imbalance without atherothrombosis."
     }
    ],
    "idea": "Type 1 infarction results from a primary coronary event caused by atherothrombotic plaque rupture or erosion."
   },
   {
    "id": "acute-coronary-syndrome-02",
    "kind": "why",
    "answer_first": true,
    "story_step": "How infarction happens",
    "stem": "A patient develops infarction during an acute oxygen supply–demand imbalance without atherothrombosis.",
    "task": "Which factor can contribute by increasing myocardial oxygen demand?",
    "options": [
     {
      "t": "Coronary spasm",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "Spasm may reduce perfusion, rather than increasing oxygen demand."
     },
     {
      "t": "Tachyarrhythmia",
      "role": "key",
      "rows": [
       7
      ]
     },
     {
      "t": "Severe anaemia",
      "role": "elsewhere",
      "rows": [
       7
      ],
      "why": "Anaemia may reduce oxygen supply, rather than increasing demand in the agreed account."
     }
    ],
    "idea": "Tachyarrhythmia or severe hypertension can raise oxygen demand in a type 2 infarction."
   },
   {
    "id": "acute-coronary-syndrome-03",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it can present",
    "stem": "A breathless patient with possible heart attack describes chest discomfort.",
    "task": "Which quality of chest pain is listed among possible heart attack symptoms?",
    "options": [
     {
      "t": "A crushing or squeezing pain",
      "role": "key",
      "rows": [
       3
      ]
     },
     {
      "t": "A momentary pinprick of pain",
      "role": "do not",
      "rows": [
       3,
       10
      ],
      "why": "Crushing or squeezing pain is the pattern described. Infarction can have atypical symptoms."
     },
     {
      "t": "A pain felt only when pressing the chest",
      "role": "do not",
      "rows": [
       3,
       10
      ],
      "why": "Crushing or squeezing pain is the pattern described. Infarction can have atypical symptoms."
     }
    ],
    "idea": "Heart attack symptoms may include crushing or squeezing chest pain."
   },
   {
    "id": "acute-coronary-syndrome-04",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it can present",
    "stem": "A patient with confirmed myocardial infarction recalls no symptoms during the event.",
    "task": "Which interpretation is supported?",
    "options": [
     {
      "t": "Infarction can occur without symptoms",
      "role": "key",
      "rows": [
       10
      ]
     },
     {
      "t": "Infarction requires typical chest pain",
      "role": "do not",
      "rows": [
       10
      ],
      "why": "It can cause atypical symptoms or no symptoms at all."
     },
     {
      "t": "Infarction without symptoms is excluded",
      "role": "do not",
      "rows": [
       10
      ],
      "why": "The agreed statement specifically includes asymptomatic infarction."
     }
    ],
    "idea": "Myocardial infarction can present atypically or without symptoms."
   },
   {
    "id": "acute-coronary-syndrome-05",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When to get emergency help",
    "stem": "A person develops tight chest pain spreading to the jaw.",
    "task": "What action does the emergency advice recommend?",
    "options": [
     {
      "t": "Wait to see whether the pain resolves",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "The symptoms are listed as reasons to call 999."
     },
     {
      "t": "Drive to A&E without calling first",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "The advice is to call 999 and not drive to A&E."
     },
     {
      "t": "Call 999 and follow the instructions given",
      "role": "key",
      "rows": [
       16
      ]
     }
    ],
    "idea": "Tight chest pain or pain spreading to the arm, neck or jaw warrants calling 999, and the call handler will advise what to do."
   },
   {
    "id": "acute-coronary-syndrome-06",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How tests distinguish injury",
    "stem": "A patient undergoes serial troponin measurement for myocardial injury.",
    "task": "What pattern supports acute injury rather than chronic injury?",
    "options": [
     {
      "t": "Persistently raised concentrations with little change",
      "role": "elsewhere",
      "rows": [
       8,
       23
      ],
      "why": "This is the pattern described for chronic injury."
     },
     {
      "t": "A single high peak concentration",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Baseline or peak levels overlap between causes. Serial change is the pattern described for acute injury."
     },
     {
      "t": "Dynamic changes between measurements",
      "role": "key",
      "rows": [
       8
      ]
     }
    ],
    "idea": "Dynamic troponin changes on serial testing indicate acute injury. Chronic injury has stable or minimally changing concentrations."
   },
   {
    "id": "acute-coronary-syndrome-07",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How tests distinguish injury",
    "stem": "A patient has acute myocardial injury on serial testing.",
    "task": "Which additional finding supports an acute myocardial infarction diagnosis?",
    "options": [
     {
      "t": "A close relative with prior infarction",
      "role": "elsewhere",
      "rows": [
       21
      ],
      "why": "Family history increases risk but is not one of the listed indicators of myocardial ischaemia."
     },
     {
      "t": "Known chronic kidney disease",
      "role": "elsewhere",
      "rows": [
       23
      ],
      "why": "Chronic kidney disease can contribute to chronic myocardial injury. It does not supply the additional ischaemic evidence."
     },
     {
      "t": "Ischaemic ST-segment changes on the ECG",
      "role": "key",
      "rows": [
       9
      ]
     }
    ],
    "idea": "Acute injury plus evidence of ischaemia, such as ischaemic ECG signs, supports acute myocardial infarction."
   },
   {
    "id": "acute-coronary-syndrome-08",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How tests distinguish injury",
    "stem": "A clinician sees dynamic ST-segment changes in a patient with myocardial infarction.",
    "task": "What can these changes establish about the mechanism?",
    "options": [
     {
      "t": "Either mechanism remains possible",
      "role": "key",
      "rows": [
       12
      ]
     },
     {
      "t": "The changes reliably establish a type 2 mechanism",
      "role": "do not",
      "rows": [
       12
      ],
      "why": "The changes can occur without distinguishing these two mechanisms."
     },
     {
      "t": "The changes reliably establish a type 1 mechanism",
      "role": "do not",
      "rows": [
       12
      ],
      "why": "Dynamic changes cannot reliably separate the types."
     }
    ],
    "idea": "Dynamic ST-segment changes cannot reliably distinguish type 1 from type 2 infarction."
   },
   {
    "id": "acute-coronary-syndrome-09",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What hospital care and recovery can involve",
    "stem": "Initial tests show a heart attack. The team plans to find the exact site of blocked blood flow.",
    "task": "Which test can identify that site?",
    "options": [
     {
      "t": "Echocardiography",
      "role": "elsewhere",
      "rows": [
       15
      ],
      "why": "Echo may be used to assess heart damage. Coronary angiography locates the blockage."
     },
     {
      "t": "Coronary angiography",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "Electrocardiography",
      "role": "elsewhere",
      "rows": [
       14,
       15
      ],
      "why": "An ECG is one of the initial tests. Coronary angiography is the test described for finding the exact blockage site."
     }
    ],
    "idea": "A coronary angiogram can locate the blockage, which may be treated at the same time."
   },
   {
    "id": "acute-coronary-syndrome-10",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What hospital care and recovery can involve",
    "stem": "A patient receives long-term medicines after a heart attack. The clinician wants to lower cholesterol.",
    "task": "Which medicine group serves that purpose?",
    "options": [
     {
      "t": "Statins",
      "role": "key",
      "rows": [
       19
      ]
     },
     {
      "t": "Antiplatelets",
      "role": "elsewhere",
      "rows": [
       19
      ],
      "why": "Antiplatelets may help stop arterial blockage. The statin is used to lower cholesterol."
     },
     {
      "t": "ACE inhibitors",
      "role": "elsewhere",
      "rows": [
       19
      ],
      "why": "These are listed as blood-pressure medicines rather than cholesterol-lowering medicines."
     }
    ],
    "idea": "Statins may be included after a heart attack to lower cholesterol."
   }
  ],
  "cards": []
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
      "t": "Blood collects entirely outside the aortic wall",
      "role": "do not",
      "rows": [
       2,
       19
      ],
      "why": "The bleeding described in a dissection is within the wall."
     },
     {
      "t": "Blood enters the aortic media through a tear",
      "role": "key",
      "rows": [
       19
      ]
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
      "t": "Involvement of the ascending aorta",
      "role": "key",
      "rows": [
       3,
       4
      ]
     },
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
      "t": "Type I",
      "role": "elsewhere",
      "rows": [
       4
      ],
      "why": "DeBakey type I corresponds to Stanford type A."
     },
     {
      "t": "Type III",
      "role": "key",
      "rows": [
       4
      ]
     }
    ],
    "idea": "DeBakey type III (IIIa and IIIb) corresponds to Stanford type B."
   },
   {
    "id": "aortic-dissection-05",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Who is at higher risk",
    "stem": "A pregnant patient is assessed for her risk of acute aortic dissection.",
    "task": "Which history most strongly increases risk in this setting?",
    "options": [
     {
      "t": "Marfan syndrome",
      "role": "key",
      "rows": [
       6
      ]
     },
     {
      "t": "A bicuspid aortic valve",
      "role": "elsewhere",
      "rows": [
       6,
       7
      ],
      "why": "Bicuspid aortic valve is an identifiable risk factor in pregnancy, while syndromic heritable disease is the most significant."
     },
     {
      "t": "Arterial hypertension",
      "role": "elsewhere",
      "rows": [
       5,
       6
      ],
      "why": "Hypertension is common in dissection overall. The statement on pregnancy identifies syndromic heritable disease as most significant."
     }
    ],
    "idea": "Syndromic heritable thoracic aortic disease is the most significant risk factor for pregnancy-associated acute dissection."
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
      "t": "Acute coronary syndrome",
      "role": "elsewhere",
      "rows": [
       17,
       9
      ],
      "why": "The agreed comparison includes acute coronary syndrome as another cause of prominent chest pain. The tearing pattern is described for dissection."
     },
     {
      "t": "Aortic dissection",
      "role": "key",
      "rows": [
       9
      ]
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
   },
   {
    "id": "aortic-dissection-07",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it can present",
    "stem": "A patient with aortic dissection has localised back pain that migrates to the abdomen.",
    "task": "Which distribution does this pattern suggest?",
    "options": [
     {
      "t": "Extension towards the ascending aorta",
      "role": "do not",
      "rows": [
       4,
       10
      ],
      "why": "Migration towards the abdomen suggests distal extension."
     },
     {
      "t": "Stanford B with distal extension",
      "role": "key",
      "rows": [
       4,
       10
      ]
     },
     {
      "t": "Stanford A with ascending involvement",
      "role": "elsewhere",
      "rows": [
       4,
       10
      ],
      "why": "Most type A cases have sudden sharp or stabbing chest pain."
     }
    ],
    "idea": "Pain that migrates from the back to the abdomen can suggest distal extension in type B dissection."
   },
   {
    "id": "aortic-dissection-08",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How it can present",
    "stem": "A patient with an aortic dissection has no pain.",
    "task": "Which presenting feature was most frequent in a reported group of painless cases?",
    "options": [
     {
      "t": "Left-sided neurological deficits",
      "role": "key",
      "rows": [
       11
      ]
     },
     {
      "t": "Bilateral lower-limb neurological deficits",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "These were less frequent than left-sided deficits in that group."
     },
     {
      "t": "Shortness of breath",
      "role": "elsewhere",
      "rows": [
       11
      ],
      "why": "Dyspnoea was less frequent than left-sided neurological deficits."
     }
    ],
    "idea": "Left-sided neurological deficits were the most frequent presenting symptom in the reported painless group."
   },
   {
    "id": "aortic-dissection-09",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What tests can miss",
    "stem": "A patient with suspected aortic dissection has a normal chest X-ray.",
    "task": "What is the significance of this result?",
    "options": [
     {
      "t": "Dissection is ruled out",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "An X-ray can be normal despite dissection."
     },
     {
      "t": "The image confirms dissection",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "A normal image does not demonstrate the dissection."
     },
     {
      "t": "Dissection remains possible",
      "role": "key",
      "rows": [
       14
      ]
     }
    ],
    "idea": "A normal chest X-ray is compatible with dissection because chest X-ray has low diagnostic accuracy."
   },
   {
    "id": "aortic-dissection-10",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What tests can miss",
    "stem": "A clinician reviews how well D-dimer distinguishes patients with and without aortic dissection.",
    "task": "Which finding helps explain its limited diagnostic role?",
    "options": [
     {
      "t": "Specificity stays high across studies",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "Reported specificity ranged from 40% to 100%."
     },
     {
      "t": "Specificity varies widely",
      "role": "key",
      "rows": [
       16
      ]
     },
     {
      "t": "Specificity stays low across studies",
      "role": "do not",
      "rows": [
       16
      ],
      "why": "Reported specificity reached 100% at the top of its range."
     }
    ],
    "idea": "Despite high pooled sensitivity, reported specificity ranged from 40% to 100%."
   }
  ],
  "cards": []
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
      "t": "Rheumatic heart disease",
      "role": "key",
      "rows": [
       11
      ]
     },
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
    "id": "as-early-compensation",
    "kind": "why",
    "answer_first": true,
    "story_step": "What pressure overload does",
    "stem": "A man has severe aortic stenosis. Chronic pressure overload increases the wall stress of his left ventricle.",
    "task": "Which change helps compensate early on?",
    "options": [
     {
      "t": "Remodelling of the right heart",
      "role": "elsewhere",
      "rows": [
       20,
       23
      ],
      "why": "Right heart remodelling follows the transmission of raised left atrial pressure through the lungs. The early compensation to left ventricular wall stress is muscle hypertrophy."
     },
     {
      "t": "Left ventricular muscle hypertrophy",
      "role": "key",
      "rows": [
       20
      ]
     },
     {
      "t": "Decline in left ventricular contractility",
      "role": "elsewhere",
      "rows": [
       20,
       21
      ],
      "why": "Contractile function declines when wall stress exceeds the compensating mechanism. Hypertrophy is the change that helps early on."
     }
    ],
    "idea": "Hypertrophy of left ventricular muscle cells compensates early in severe aortic stenosis. It raises the muscle's oxygen demand without a matching increase in the coronary capillary network."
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
     },
     {
      "t": "Exercise stress echocardiography",
      "role": "key",
      "rows": [
       27,
       45
      ]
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
     },
     {
      "t": "Heart ultrasound",
      "role": "key",
      "rows": [
       28,
       30
      ]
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
      "t": "Aortic jet velocity",
      "role": "key",
      "rows": [
       30,
       32
      ]
     },
     {
      "t": "Mean valve gradient",
      "role": "elsewhere",
      "rows": [
       32,
       35
      ],
      "why": "The mean gradient should always be measured. The first measurement when looking for aortic stenosis is aortic jet velocity."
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
      "t": "Dynamic subvalvular obstruction",
      "role": "key",
      "rows": [
       49,
       50
      ]
     },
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
     },
     {
      "t": "Regular check-ups to look for progression",
      "role": "key",
      "rows": [
       54
      ]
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
      "t": "Transcatheter aortic valve replacement",
      "role": "key",
      "rows": [
       57
      ]
     },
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
      "t": "Acquired von Willebrand syndrome",
      "role": "key",
      "rows": [
       73
      ]
     },
     {
      "t": "Chronic left ventricular pressure overload",
      "role": "elsewhere",
      "rows": [
       19,
       73
      ],
      "why": "Untreated left ventricular pressure overload can lead to hypertrophy and long-term overload can eventually lead to heart failure. The bleeding described here can arise partly from acquired von Willebrand syndrome."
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
      "t": "Tissue damage during valve deployment",
      "role": "key",
      "rows": [
       71
      ]
     },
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
   }
  ],
  "cards": []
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
      "t": "Blood flow stasis",
      "role": "key",
      "rows": [
       4
      ]
     },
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
      "t": "The combined contraceptive pill",
      "role": "key",
      "rows": [
       12
      ]
     },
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
      "t": "One calf or thigh",
      "role": "key",
      "rows": [
       5
      ]
     },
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
      "t": "Swelling of superficial veins",
      "role": "elsewhere",
      "rows": [
       6
      ],
      "why": "Swollen veins can occur, but the statement identifies colour changes as harder to see."
     },
     {
      "t": "A change in skin colour",
      "role": "key",
      "rows": [
       6
      ]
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
      "t": "Pulmonary embolism",
      "role": "elsewhere",
      "rows": [
       13
      ],
      "why": "Pulmonary embolism can follow a clot travelling to the lungs. Cellulitis is the mimic described for erythema."
     },
     {
      "t": "Cellulitis",
      "role": "key",
      "rows": [
       9
      ]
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
      "t": "Call 999 or go to A&E immediately",
      "role": "elsewhere",
      "rows": [
       17
      ],
      "why": "The emergency advice quoted applies when DVT symptoms are accompanied by chest pain or shortness of breath."
     },
     {
      "t": "An urgent GP appointment or NHS 111",
      "role": "key",
      "rows": [
       16
      ]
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
    "id": "deep-vein-thrombosis-07",
    "kind": "safety",
    "answer_first": true,
    "story_step": "When to get help",
    "stem": "A person with pain and swelling in one leg develops shortness of breath.",
    "task": "Which action does the advice recommend?",
    "options": [
     {
      "t": "Wait for a routine appointment",
      "role": "do not",
      "rows": [
       17
      ],
      "why": "The combination requires emergency help."
     },
     {
      "t": "Arrange urgent GP assessment or NHS 111",
      "role": "elsewhere",
      "rows": [
       16
      ],
      "why": "This is the advice for suspected DVT. Accompanying shortness of breath triggers the emergency advice."
     },
     {
      "t": "Call 999 or go to A&E",
      "role": "key",
      "rows": [
       17
      ]
     }
    ],
    "idea": "Shortness of breath with DVT symptoms calls for 999 or A&E."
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
      "t": "The anterior tibial vein",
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
      "t": "It spreads from mouth to heart without entering the bloodstream",
      "role": "do not",
      "rows": [
       5
      ],
      "why": "Organisms can enter the blood through the mouth during a dental procedure and subsequently reach the heart."
     },
     {
      "t": "It enters the bloodstream through the mouth and travels to the heart",
      "role": "key",
      "rows": [
       5
      ]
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
      "t": "The risk is higher in people with an artificial valve",
      "role": "key",
      "rows": [
       4
      ]
     },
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
      "t": "Symptoms often build over weeks or months but can start over a few days",
      "role": "key",
      "rows": [
       14
      ]
     },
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
      "t": "The routine recovery clinic at her next check-up",
      "role": "elsewhere",
      "rows": [
       20,
       22,
       25
      ],
      "why": "Regular recovery check-ups are needed. Possible symptoms of recurrence need prompt help through NHS 111."
     },
     {
      "t": "NHS 111 by telephone or online",
      "role": "key",
      "rows": [
       10,
       22,
       25
      ]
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
      "t": "Clinical findings and microbiology without imaging",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Imaging is part of the criteria. It can show anatomical findings such as vegetations and associated complications."
     },
     {
      "t": "Clinical findings, microbiology and imaging",
      "role": "key",
      "rows": [
       3
      ]
     }
    ],
    "idea": "The modified Duke criteria combine clinical, microbiological and imaging information. Blood cultures and imaging tests are central to diagnosis."
   },
   {
    "id": "ie-prosthetic-valve-imaging",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How doctors investigate",
    "stem": "A patient with an artificial valve has suspected endocarditis. A transthoracic echocardiogram is negative.",
    "task": "Which test can better show local abnormalities in this situation?",
    "options": [
     {
      "t": "Chest CT to look for pulmonary emboli",
      "role": "elsewhere",
      "rows": [
       13,
       15
      ],
      "why": "Pulmonary emboli on chest CT can help diagnose certain forms of right-sided endocarditis. Transoesophageal echocardiography better characterises local valve abnormalities."
     },
     {
      "t": "Transoesophageal echocardiography",
      "role": "key",
      "rows": [
       15
      ]
     },
     {
      "t": "Transthoracic echocardiography again as the sole test",
      "role": "elsewhere",
      "rows": [
       15
      ],
      "why": "Transthoracic echocardiography is the main initial imaging test. Transoesophageal echocardiography better detects and characterises local abnormalities, particularly after a negative study or with prosthetic infection."
     }
    ],
    "idea": "Transoesophageal echocardiography better detects and characterises local abnormalities, particularly with a negative transthoracic study, local complications, prosthetic valve infection or an infection associated with a cardiac device."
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
      "t": "Pieces of the vegetation break away",
      "role": "key",
      "rows": [
       9
      ]
     },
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
      "t": "Call 999 immediately",
      "role": "key",
      "rows": [
       23
      ]
     },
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
      "t": "Blood tests during recovery but no planned checks afterward",
      "role": "do not",
      "rows": [
       20
      ],
      "why": "Regular checks and blood tests are needed after recovery as well as during it."
     },
     {
      "t": "Regular checks and blood tests during and after recovery",
      "role": "key",
      "rows": [
       20
      ]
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
      "t": "Discuss dental procedures with a doctor in place of regular dental checks",
      "role": "do not",
      "rows": [
       18
      ],
      "why": "People at higher risk may be advised to speak to a doctor before procedures. Regular dental check-ups and looking after teeth and gums still help lower the risk."
     },
     {
      "t": "Care for teeth and gums and have regular dental check-ups",
      "role": "key",
      "rows": [
       18
      ]
     }
    ],
    "idea": "People at higher risk can lower their chance of endocarditis by caring for teeth and gums and having regular dental check-ups."
   }
  ],
  "cards": []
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
      "t": "Leaning forward",
      "role": "key",
      "rows": [
       6
      ]
     },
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
     }
    ],
    "idea": "Pericarditis pain usually worsens with lying down or coughing and improves on leaning forward."
   },
   {
    "id": "peri-laboratory-markers",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How tests help",
    "stem": "A clinician suspects pericarditis from a patient's symptoms and reviews the laboratory findings.",
    "task": "Which pattern supports the diagnosis?",
    "options": [
     {
      "t": "Lower CRP and raised ESR",
      "role": "do not",
      "rows": [
       10
      ],
      "why": "The laboratory hallmark described is elevation of CRP as well as ESR."
     },
     {
      "t": "Raised CRP and lower ESR",
      "role": "do not",
      "rows": [
       10
      ],
      "why": "Both CRP and ESR are described as elevated markers in the laboratory assessment."
     },
     {
      "t": "Raised CRP and raised ESR",
      "role": "key",
      "rows": [
       10
      ]
     }
    ],
    "idea": "Diagnosis is largely based on symptoms. Raised CRP and ESR are laboratory findings that can support it."
   },
   {
    "id": "peri-first-imaging",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How tests help",
    "stem": "A patient is being assessed for pericardial disease. The team plans its first imaging test.",
    "task": "Which plan fits this stage of assessment?",
    "options": [
     {
      "t": "Start with cardiac magnetic resonance imaging",
      "role": "elsewhere",
      "rows": [
       11,
       12
      ],
      "why": "Cardiac magnetic resonance is a comprehensive second-line test. Transthoracic echocardiography is the first-line imaging test."
     },
     {
      "t": "Wait for raised CRP and ESR before ordering any imaging",
      "role": "do not",
      "rows": [
       10,
       11
      ],
      "why": "Raised CRP and ESR are part of the laboratory assessment. Transthoracic echocardiography is the first-line imaging test for pericardial disease."
     },
     {
      "t": "Start with transthoracic echocardiography",
      "role": "key",
      "rows": [
       11
      ]
     }
    ],
    "idea": "Transthoracic echocardiography is first-line imaging for pericardial disease. It helps assess effusion size and features of constriction."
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
      "t": "This pattern establishes acute myocardial infarction by itself",
      "role": "do not",
      "rows": [
       22
      ],
      "why": "Acute myocardial infarction and acute pericarditis can have similar ECG abnormalities, so this pattern alone is not diagnostic of infarction."
     },
     {
      "t": "Early repolarisation and acute MI can mimic it",
      "role": "key",
      "rows": [
       22
      ]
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
      "t": "An antibiotic",
      "role": "key",
      "rows": [
       14
      ]
     },
     {
      "t": "A steroid",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "Steroids may be used if colchicine is ineffective. Antibiotics may be prescribed if bacterial infection causes the pericarditis."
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
      "t": "Pressure changes inside the chest and inside the heart are dissociated",
      "role": "key",
      "rows": [
       20
      ]
     },
     {
      "t": "Breathing changes pressure in neither the chest nor the heart",
      "role": "do not",
      "rows": [
       20
      ],
      "why": "In constriction there is dissociation of intrathoracic and intracardiac pressures with respiration, and ventricular dependence with raised filling pressure on both sides."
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
  "cards": []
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
      "t": "They narrow or block arteries and restrict flow",
      "role": "key",
      "rows": [
       2,
       3
      ]
     },
     {
      "t": "They narrow arteries but leave flow to the legs unchanged",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Narrowing or blockage caused by fatty deposits restricts blood flow to the legs."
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
      "t": "Intermittent claudication",
      "role": "key",
      "rows": [
       4,
       5,
       10
      ]
     },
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
      "t": "Chronic limb-threatening ischaemia",
      "role": "key",
      "rows": [
       7,
       10
      ]
     },
     {
      "t": "Intermittent claudication",
      "role": "elsewhere",
      "rows": [
       5,
       10
      ],
      "why": "Intermittent claudication causes pain on walking that eases with rest. Rest pain and ulceration fit chronic limb-threatening ischaemia."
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
      "t": "An ankle brachial pressure index test",
      "role": "key",
      "rows": [
       8
      ]
     },
     {
      "t": "An examination of the legs alone",
      "role": "elsewhere",
      "rows": [
       8
      ],
      "why": "Examining the legs is part of assessment. Comparing arm and ankle pressures is the role of the ankle brachial pressure index test."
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
      "t": "Avoid smoking because it can worsen the symptoms",
      "role": "key",
      "rows": [
       11
      ]
     },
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
     },
     {
      "t": "With professional help or on their own, where possible",
      "role": "key",
      "rows": [
       12
      ]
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
     },
     {
      "t": "Improve blood flow to the affected leg",
      "role": "key",
      "rows": [
       13
      ]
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
      "t": "Gangrene in the affected leg",
      "role": "key",
      "rows": [
       15
      ]
     },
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
     },
     {
      "t": "Risk is higher for leg ischaemia as well as heart attack and stroke",
      "role": "key",
      "rows": [
       17
      ]
     }
    ],
    "idea": "Even in asymptomatic peripheral arterial disease, local ischaemic events, heart attack, stroke and increased mortality are reported risks."
   },
   {
    "id": "pad-diabetes-amputation-risk",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "Why risks extend beyond leg pain",
    "stem": "A clinician considers UK findings in patients with peripheral arterial disease, comparing people with and without diabetes who have similar histories of smoking, ischaemic heart disease and high cholesterol.",
    "task": "How did amputation risk compare in the group with diabetes?",
    "options": [
     {
      "t": "It was lower",
      "role": "do not",
      "rows": [
       18
      ],
      "why": "Amputation risk was found to be higher in the group with diabetes."
     },
     {
      "t": "It was higher",
      "role": "key",
      "rows": [
       18
      ]
     },
     {
      "t": "It was similar",
      "role": "do not",
      "rows": [
       18
      ],
      "why": "The group with diabetes had five times the risk of amputation compared with the group without diabetes."
     }
    ],
    "idea": "In the UK comparison, patients with diabetes had five times the amputation risk of those without diabetes who had similar histories of smoking, ischaemic heart disease and high cholesterol."
   }
  ],
  "cards": []
 },
 "Pleural effusion": {
  "order": "students",
  "questions": [
   {
    "id": "pleural-malignant-breathlessness",
    "kind": "why",
    "answer_first": true,
    "story_step": "How malignant effusion shows",
    "stem": "Two people have malignant pleural effusions of similar size, but one is much more breathless.",
    "task": "Which other factors can help explain the difference?",
    "options": [
     {
      "t": "Rate of fluid accumulation and coexisting heart or lung disease",
      "role": "key",
      "rows": [
       6
      ]
     },
     {
      "t": "The result of the pleural fluid cytology test alone",
      "role": "elsewhere",
      "rows": [
       6,
       13
      ],
      "why": "Cytology helps diagnose malignant effusion. Breathlessness also depends on the rate of fluid accumulation and underlying cardiorespiratory conditions."
     },
     {
      "t": "The histological type identified by immunohistochemistry",
      "role": "elsewhere",
      "rows": [
       6,
       15
      ],
      "why": "Immunohistochemistry helps distinguish cell types. How quickly fluid collects and underlying cardiorespiratory disease influence breathlessness."
     }
    ],
    "idea": "Breathlessness is common in malignant pleural effusion and relates to the size of the effusion, the speed of fluid accumulation and underlying cardiorespiratory conditions."
   },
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
      "t": "It is typically unilateral and can vary widely in size",
      "role": "key",
      "rows": [
       37
      ]
     },
     {
      "t": "It is typically bilateral and remains similar in size",
      "role": "do not",
      "rows": [
       37
      ],
      "why": "The effusion is typically unilateral, and its size can vary widely."
     }
    ],
    "idea": "Tuberculous pleural effusion is typically unilateral. Its size can vary widely."
   },
   {
    "id": "pleural-negative-ct",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How malignant effusion is investigated",
    "stem": "A person has a pleural effusion that is suspected to be malignant. The CT scan is negative for evidence of malignancy.",
    "task": "What does this result mean in this situation?",
    "options": [
     {
      "t": "Malignancy remains a possible cause",
      "role": "key",
      "rows": [
       12
      ]
     },
     {
      "t": "The effusion is confirmed to be benign",
      "role": "do not",
      "rows": [
       12
      ],
      "why": "Malignant effusion can still be present despite a negative CT. CT has low sensitivity for separating malignant and benign effusions."
     },
     {
      "t": "The effusion is confirmed to be malignant",
      "role": "do not",
      "rows": [
       12,
       13
      ],
      "why": "A negative CT does not confirm a malignant effusion. Pleural fluid cytology is the initial diagnostic test for malignant pleural effusion."
     }
    ],
    "idea": "CT is specific but has low sensitivity for distinguishing malignant from benign pleural effusion. A negative scan does not rule out malignancy."
   },
   {
    "id": "pleural-first-malignancy-test",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How malignant effusion is investigated",
    "stem": "A clinician investigates a pleural effusion suspected to be malignant.",
    "task": "Which test is used to look for malignant cells in the initial fluid sample?",
    "options": [
     {
      "t": "Local anaesthetic thoracoscopy",
      "role": "elsewhere",
      "rows": [
       13,
       21
      ],
      "why": "Local anaesthetic thoracoscopy can help identify malignancy in the pleural space. Cytology is the initial test in pleural fluid."
     },
     {
      "t": "Biopsy of pleural tissue",
      "role": "elsewhere",
      "rows": [
       13,
       16
      ],
      "why": "Pleural biopsy is the gold standard procedure for diagnosis, but cytology is the initial test and examines pleural fluid."
     },
     {
      "t": "Pleural fluid cytology",
      "role": "key",
      "rows": [
       13
      ]
     }
    ],
    "idea": "Pleural fluid cytology is the initial diagnostic test for malignant pleural effusion. Its performance varies by tumour type."
   },
   {
    "id": "pleural-cytology-yield",
    "kind": "why",
    "answer_first": true,
    "story_step": "How malignant effusion is investigated",
    "stem": "A patient with suspected mesothelioma has no malignant cells seen on pleural fluid cytology.",
    "task": "Which explanation can account for a low yield from the fluid?",
    "options": [
     {
      "t": "A tumour surface sheds many malignant cells into the pleural space",
      "role": "do not",
      "rows": [
       14
      ],
      "why": "A low yield can occur when tumour below the surface sheds few malignant cells into the fluid."
     },
     {
      "t": "Patchy deposits can be missed by a percutaneous pleural biopsy",
      "role": "elsewhere",
      "rows": [
       14,
       16
      ],
      "why": "Patchy malignant infiltration reduces the yield of percutaneous biopsy. Cytology can miss a tumour below the surface that sheds few cells into the fluid."
     },
     {
      "t": "Tumour growth below the lining can leave few malignant cells in the fluid",
      "role": "key",
      "rows": [
       13,
       14,
       22
      ]
     }
    ],
    "idea": "Malignant cells can be shed from the pleural surface into fluid. If tumour grows below that surface, few cells may reach the pleural space. Cytology has a low yield in mesothelioma."
   },
   {
    "id": "pleural-tb-low-culture-yield",
    "kind": "why",
    "answer_first": true,
    "story_step": "How tuberculous effusion is investigated",
    "stem": "A patient with suspected tuberculous pleural effusion has negative pleural fluid microscopy and culture.",
    "task": "What can explain these findings?",
    "options": [
     {
      "t": "A high bacterial load makes both fluid tests uninformative",
      "role": "do not",
      "rows": [
       30,
       39
      ],
      "why": "The bacterial load in tuberculous pleural effusion is typically low. This explains why pleural fluid microscopy and culture are often negative."
     },
     {
      "t": "A delayed immune response is associated with few bacteria in the fluid",
      "role": "key",
      "rows": [
       30,
       39
      ]
     },
     {
      "t": "There is little inflammation because pleural immune cells are absent",
      "role": "do not",
      "rows": [
       29,
       30,
       39
      ],
      "why": "Tuberculous pleural effusion involves an inflammatory response with local T-cell infiltration. The low bacterial load helps explain the negative fluid tests."
     }
    ],
    "idea": "Tuberculous pleural effusion develops from a delayed hypersensitivity reaction. The bacterial load in the pleural space is typically low, so pleural fluid microscopy and culture are often negative."
   },
   {
    "id": "pleural-ada-high-prevalence",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How tuberculous effusion is investigated",
    "stem": "A patient in a region with a high prevalence of tuberculosis has a lymphocyte-predominant pleural exudate and raised adenosine deaminase.",
    "task": "How should these findings be interpreted?",
    "options": [
     {
      "t": "The profile strongly suggests tuberculous pleural effusion",
      "role": "key",
      "rows": [
       35
      ]
     },
     {
      "t": "The profile alone establishes a definitive diagnosis of tuberculosis",
      "role": "do not",
      "rows": [
       35,
       40
      ],
      "why": "The findings are suggestive. A definitive diagnosis rests on finding the organism in pleural samples or on the stated histological findings from pleural biopsy."
     },
     {
      "t": "The profile makes tuberculous pleural effusion unlikely",
      "role": "do not",
      "rows": [
       35
      ],
      "why": "In a high-prevalence setting the combination of lymphocyte predominance and raised ADA is highly suggestive of tuberculosis."
     }
    ],
    "idea": "A lymphocyte-predominant exudate with raised ADA is highly suggestive of tuberculosis in a high-prevalence setting."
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
      "t": "Tuberculous pleural involvement",
      "role": "key",
      "rows": [
       41
      ]
     },
     {
      "t": "Malignant pleural involvement",
      "role": "elsewhere",
      "rows": [
       41,
       42
      ],
      "why": "Atypical tuberculous appearances may mimic malignant involvement. The classic micronodular appearance on a hyperaemic background is highly specific for tuberculosis."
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
     },
     {
      "t": "The two pleural layers cannot come together sufficiently",
      "role": "key",
      "rows": [
       18
      ]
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
      "t": "It is disseminated or advanced and is associated with shorter life expectancy",
      "role": "key",
      "rows": [
       3
      ]
     },
     {
      "t": "It can be classed as benign because the cells are outside the primary tumour",
      "role": "do not",
      "rows": [
       3
      ],
      "why": "Finding malignant cells in pleural fluid or tissue confirms disseminated or advanced cancer."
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
   }
  ],
  "cards": []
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
      "why": "A filter can be considered for recurrent PE despite therapeutic anticoagulation, limited cardiopulmonary reserve that makes another PE potentially fatal, or a contraindication to anticoagulation."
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
   }
  ],
  "cards": []
 },
 "Sarcoidosis": {
  "order": "students",
  "questions": [
   {
    "id": "sarcoid-family-cluster",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "What sarcoidosis is",
    "stem": "Two people in the same family have sarcoidosis.",
    "task": "What does this tell them about how sarcoidosis occurs in families?",
    "options": [
     {
      "t": "Sarcoidosis can occur in relatives without evidence of inheritance",
      "role": "key",
      "rows": [
       6
      ]
     },
     {
      "t": "Sarcoidosis in two relatives shows it passes from person to person",
      "role": "do not",
      "rows": [
       6,
       7
      ],
      "why": "Sarcoidosis is not infectious and cannot be passed from person to person."
     },
     {
      "t": "Sarcoidosis in two relatives confirms an inherited condition",
      "role": "do not",
      "rows": [
       5,
       6
      ],
      "why": "Genetics is a possible cause, but there is no evidence that the condition is inherited, even though it can occur in more than one family member."
     }
    ],
    "idea": "Sarcoidosis can occasionally affect more than one family member. There is no evidence that the condition is inherited."
   },
   {
    "id": "sarcoid-dry-cough",
    "kind": "tell apart",
    "answer_first": true,
    "story_step": "How organ involvement shows",
    "stem": "A woman with sarcoidosis has a persistent dry cough and shortness of breath.",
    "task": "Which site of involvement best accounts for these symptoms?",
    "options": [
     {
      "t": "The skin",
      "role": "elsewhere",
      "rows": [
       13,
       14
      ],
      "why": "Skin involvement can cause tender bumps or patches. Breathlessness and a persistent dry cough are the main symptoms of pulmonary sarcoidosis."
     },
     {
      "t": "The eyes",
      "role": "elsewhere",
      "rows": [
       13,
       15
      ],
      "why": "Eye involvement can cause red or sore eyes. Breathlessness and a persistent dry cough are the main symptoms of pulmonary sarcoidosis."
     },
     {
      "t": "The lungs",
      "role": "key",
      "rows": [
       12,
       13
      ]
     }
    ],
    "idea": "Persistent dry cough and breathlessness are the main symptoms of pulmonary sarcoidosis."
   },
   {
    "id": "sarcoid-lung-biopsy",
    "kind": "next step",
    "answer_first": true,
    "story_step": "How doctors investigate",
    "stem": "A clinician investigates suspected pulmonary sarcoidosis and wants to examine a small sample of lung tissue under a microscope.",
    "task": "Which investigation can provide the sample?",
    "options": [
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
     },
     {
      "t": "Endoscopic examination of the lungs",
      "role": "key",
      "rows": [
       21
      ]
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
    "id": "sarcoid-monitoring-without-treatment",
    "kind": "next step",
    "answer_first": true,
    "story_step": "When treatment is needed",
    "stem": "A patient with sarcoidosis is improving without treatment. The team wants to see whether that improvement continues.",
    "task": "Which approach can be used for follow-up?",
    "options": [
     {
      "t": "Endoscopic examination with lung tissue sampling",
      "role": "elsewhere",
      "rows": [
       21,
       26
      ],
      "why": "Endoscopy and possible biopsy can be used to investigate suspected pulmonary sarcoidosis. Improvement or worsening off treatment can be followed with regular X-rays, breathing tests and blood tests."
     },
     {
      "t": "Regular X-rays, breathing tests and blood tests",
      "role": "key",
      "rows": [
       26
      ]
     },
     {
      "t": "Scans and examinations of the skin, heart or eyes",
      "role": "elsewhere",
      "rows": [
       22,
       26
      ],
      "why": "These areas are usually investigated when involvement is suspected. Regular X-rays, breathing tests and blood tests can track the course without treatment."
     }
    ],
    "idea": "People who do not need treatment are still monitored for improvement or worsening. Regular X-rays, breathing tests and blood tests can be used."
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
      "t": "Steroid tablets",
      "role": "key",
      "rows": [
       27
      ]
     },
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
      "t": "A high dose that continues unchanged for months or years",
      "role": "do not",
      "rows": [
       29
      ],
      "why": "If an initial high dose is used, the described pattern switches to a low dose for the following months or years."
     },
     {
      "t": "A short high-dose period followed by a longer low-dose period",
      "role": "key",
      "rows": [
       29
      ]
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
      "t": "Take them only if a doctor advises it",
      "role": "key",
      "rows": [
       30
      ]
     },
     {
      "t": "Avoid them regardless of a doctor's advice",
      "role": "do not",
      "rows": [
       30
      ],
      "why": "A doctor may advise them in some cases to help reduce osteoporosis risk from long-term steroids."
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
    "id": "sarcoid-other-medicine",
    "kind": "next step",
    "answer_first": true,
    "story_step": "What to watch during treatment",
    "stem": "A woman with sarcoidosis has persistent symptoms despite steroid treatment. She also has concerns about steroid side effects.",
    "task": "Which other medicine might now be recommended to improve symptoms?",
    "options": [
     {
      "t": "An over-the-counter painkiller alone",
      "role": "elsewhere",
      "rows": [
       25,
       32
      ],
      "why": "Painkillers can help with the pain of flare-ups when sarcoidosis is resolving by itself. Another immunosuppressant can be considered if steroids are insufficient."
     },
     {
      "t": "An immunosuppressive drug",
      "role": "key",
      "rows": [
       32
      ]
     },
     {
      "t": "A calcium or vitamin D supplement",
      "role": "elsewhere",
      "rows": [
       30,
       32
      ],
      "why": "Calcium or vitamin D can reduce osteoporosis risk from long-term steroids in some cases, if advised by a doctor."
     }
    ],
    "idea": "Another immunosuppressant may be recommended if steroids are insufficient or side effects are a concern. It may help by reducing immune system activity."
   }
  ],
  "cards": []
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
      "t": "Call 999 for urgent help",
      "role": "key",
      "rows": [
       2,
       3
      ]
     },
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
      "t": "The first is ischaemic and the second haemorrhagic",
      "role": "key",
      "rows": [
       15,
       16
      ]
     },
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
      "t": "Brain tissue that remains free of ischaemia",
      "role": "do not",
      "rows": [
       23
      ],
      "why": "The tissue described by the phrase is ischaemic but still viable."
     },
     {
      "t": "Ischaemic brain tissue that remains viable",
      "role": "key",
      "rows": [
       23
      ]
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
      "t": "It is an uncommon cardiovascular cause",
      "role": "do not",
      "rows": [
       10,
       11
      ],
      "why": "Atrial fibrillation is described as one of the most frequent cardiovascular causes of ischaemic stroke."
     },
     {
      "t": "It is among the most frequent cardiovascular causes",
      "role": "key",
      "rows": [
       10,
       11
      ]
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
      "t": "Pre-eclampsia makes stroke less likely in pregnancy",
      "role": "do not",
      "rows": [
       9
      ],
      "why": "In pregnancy, pre-eclampsia may increase the risk of stroke."
     },
     {
      "t": "Pre-eclampsia may increase her risk of stroke",
      "role": "key",
      "rows": [
       9
      ]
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
      "t": "Magnetic resonance imaging of the brain",
      "role": "elsewhere",
      "rows": [
       14
      ],
      "why": "An MRI scan checks in and around the brain. An ECG checks the heart."
     },
     {
      "t": "An electrocardiogram",
      "role": "key",
      "rows": [
       14
      ]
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
      "t": "Minimal-resource stroke care",
      "role": "elsewhere",
      "rows": [
       25
      ],
      "why": "Minimal-resource care is based in a local clinic staffed mainly by non-physicians, with scarce laboratory and diagnostic studies."
     },
     {
      "t": "Essential stroke services",
      "role": "key",
      "rows": [
       25
      ]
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
      "t": "To stop blood clots forming",
      "role": "key",
      "rows": [
       19
      ]
     },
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
      "t": "Exercises for speech and swallowing",
      "role": "elsewhere",
      "rows": [
       21
      ],
      "why": "Exercises may address speech and swallowing problems. Cognitive rehabilitation can address memory and concentration."
     },
     {
      "t": "Cognitive rehabilitation",
      "role": "key",
      "rows": [
       21
      ]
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
      "t": "Keep taking it and discuss any problems with the GP",
      "role": "key",
      "rows": [
       20
      ]
     },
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
     }
    ],
    "idea": "People are at higher risk of another stroke after a stroke or TIA. Lifestyle changes can lower that risk. Keep taking medicines for underlying conditions and discuss any medicine problems with a GP."
   }
  ],
  "cards": []
 }
};
