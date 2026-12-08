// Stories: each topic told in the order that builds understanding, not as reference headings.
// Shapes: mechanism (cause → consequence), presentation (start from the patient), comparison,
// emergency (ABCDE order), drug (mechanism first, so side effects can be predicted).
// Each step's "bridge" says how it follows from the one before. Every point ends with its source.
// "pts" are what's needed for finals; "more" holds deeper points, folded under Go deeper.
// A point can be { t, why }: "why" says why it matters clinically (shown by default in years 1 to 3).
// Status is honest: AI drafts stay marked as drafts until the sources are checked by a person.
const STORIES = {
  // built:Pericarditis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Pericarditis': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers pericardial inflammation, causes, symptoms, diagnostic tests, treatment and recurrence or complications. The gaps list detailed diagnosis or management outside the agreed statements.',
    idea: 'Pericarditis is inflammation of the protective sac around the heart and can cause chest pain. Symptoms guide diagnosis, and imaging can assess fluid in the sac and look for constrictive physiology or changes in the pericardium.',
    steps: [
      { h: 'What becomes inflamed', section: 'Pathophysiology', rows: [2, 3, 4, 5, 17], pts: [
        'The pericardium is a protective fluid-filled sac around the heart. Its inflammation is called pericarditis and causes chest pain. Blood or fluid can leak into the sac when it is inflamed [NHS]',
        'The exact cause of pericarditis is hard to confirm but is usually a viral infection such as a cold or flu [NHS]',
        { t: 'Acute pericarditis is a heterogeneous inflammation of the pericardium, typically mediated by innate immunity, with major roles for neutrophils and macrophages. [Wassif 2025]', full: 'Acute pericarditis is a heterogeneous condition involving inflammation of the pericardium. The inflammatory response is typically mediated by innate immunity, with neutrophils and macrophages playing significant roles' }],
        more: [
        'Long-term use of immunosuppressive medicines in patients with vasculitis could increase their risk of exposure to viral infections, which could then lead to acute or recurrent pericarditis [Wassif 2025]'],
        table: { cap: 'Pericardial involvement in systemic or organ-specific disease', head: ['Area', 'Examples or features'], rows: [
          ['Autoimmune or organ-specific disorders', 'Can occur in systemic lupus erythematosus (SLE), Sjögren\'s syndrome, systemic sclerosis, vasculitis or inflammatory bowel disease.'],
          ['Forms in autoimmune disease', 'Acute, recurrent, incessant, chronic or constrictive pericarditis, asymptomatic pericardial effusion or, rarely, cardiac tamponade.'],
          ['Timing', 'Pericardial symptoms sometimes come before other systemic features.']], src: 'Wassif 2025' } },
      { h: 'How chest pain and other symptoms show', section: 'Presentation', rows: [6, 8], bridge: 'Chest pain is the main symptom, and position can change how it feels.', pts: [
        { t: 'Main symptom is chest pain, usually sharp/stabbing to shoulders/arms/tummy. Worse on deep breaths, swallowing, cough or lying (esp. left). Eases leaning forward [NHS]', full: 'The main symptom of pericarditis is chest pain. It usually feels sharp or stabbing, spreads to the shoulders, arms or tummy, worsens with deep breaths, swallowing, coughing or lying down, especially on the left side, and improves on leaning forward' },
        'People with pericarditis may also have a high temperature or feel hot, cold or shivery, have a cough, or have painful joints [NHS]'] },
      { h: 'How tests help', section: 'Investigations', rows: [10, 11, 12, 21, 22], bridge: 'Symptoms guide the diagnosis, and raised inflammatory markers can support the assessment.', pts: [
        { t: 'Diagnosis relies largely on symptoms. Raised CRP and ESR are diagnostic laboratory hallmarks and may be associated with autoimmune disease activity. [Wassif 2025]', full: 'The clinical diagnosis of pericarditis is largely based on symptoms; in the laboratory assessment, elevated biomarkers, namely C-reactive protein (CRP) and estimated sedimentation rate (ESR), are the hallmark of diagnosis and may be associated with autoimmune disease activity' },
        { t: 'Transthoracic echo is first-line for pericardial disease because it is widely available and low cost. It is key for effusion size and signs of constriction. [Wassif 2025]', full: 'Transthoracic echocardiography is the first-line imaging test for pericardial disease because it is widely available and low in cost. Echocardiography is key to assessing effusion size and signs of constrictive physiology' },
        'Early repolarisation and acute MI both have ECG abnormalities resembling acute pericarditis [Muacevic 2022]',
        'Acute pericarditis and acute myocarditis can occur together in clinical practice because their causes overlap [Muacevic 2022]'],
        table: { cap: 'Roles of echo and cardiac MRI', head: ['Imaging', 'Role or finding'], rows: [
          ['Transthoracic echocardiography', 'Widely available and low-cost first-line imaging. Key for assessing effusion size and signs of constrictive physiology.'],
          ['Cardiac MRI', 'A comprehensive second-line test of increasing value in diagnosis and management.'],
          ['Cardiac MRI in the acute phase', 'T2-STIR signal and late gadolinium enhancement are typically increased.'],
          ['Cardiac MRI in the chronic phase', 'Increased T2-STIR signal disappears. Late gadolinium enhancement correlates with severity and outcomes.']], src: 'Wassif 2025', rule: 'Transthoracic echo is first-line for pericardial disease. Cardiac MRI is a comprehensive second-line test with findings that can vary between acute and chronic phases.' } },
      { h: 'How treatment changes with the cause and response', section: 'Management', rows: [13, 14], bridge: 'Treatment depends on the cause. Anti-inflammatory painkillers may ease symptoms such as pain.', pts: [
        'Treatment for pericarditis depends on the cause. Anti-inflammatory painkillers such as ibuprofen may be given to ease symptoms such as pain [NHS]',
        { t: 'A GP may give colchicine for recurrence or if anti-inflammatory painkillers fail, steroids if colchicine fails, or antibiotics if the cause is bacterial. [NHS]', full: 'People with pericarditis may need additional treatment. A GP may prescribe colchicine if anti-inflammatory painkillers are ineffective or pericarditis keeps recurring, steroids if colchicine is ineffective, or antibiotics if a bacterial infection is the cause' }],
        flow: { cap: 'When additional treatment may be needed', steps: [
          { t: 'Anti-inflammatory painkillers such as ibuprofen may ease symptoms.' },
          { ask: 'What guides additional treatment?', paths: [{ if: 'Anti-inflammatory painkillers are ineffective or pericarditis keeps recurring', then: 'A GP may prescribe colchicine.' }, { if: 'Colchicine is ineffective', then: 'A GP may prescribe steroids.' }, { if: 'A bacterial infection is the cause', then: 'A GP may prescribe antibiotics.' }] }], src: 'NHS' } },
      { h: 'What can recur or complicate the illness', section: 'Complications', rows: [18, 19, 20], bridge: 'Recurrent pericarditis is associated with substantial morbidity. Data on recurrence in autoimmune disease are limited.', pts: [
        { t: 'Recurrence has substantial morbidity. Autoimmune data are limited. One centre’s recent letter reported 50% higher autoimmune than idiopathic recurrence. [Wassif 2025]', full: 'Recurrent pericarditis is associated with substantial morbidity. Data on recurrence in autoimmune disorders are limited. A recent letter from one institution reported recurrence rates 50% higher in autoimmune pericarditis than in idiopathic pericarditis' }],
        more: [
        { t: 'In 20,000 Japanese pericarditis inpatients nationwide, SLE most often accompanied tamponade in autoimmune cases, followed by RA and systemic sclerosis. [Wassif 2025]', full: 'A nationwide Japanese cohort of 20,000 hospitalised patients with pericarditis examined rates of cardiac tamponade in autoimmune pericarditis. In patients with autoimmune pericarditis, systemic lupus erythematosus was the diagnosis most commonly associated with tamponade, followed by rheumatoid arthritis and systemic sclerosis' }],
        table: { cap: 'Two echocardiographic features of constrictive physiology', head: ['Feature', 'What happens'], rows: [
          ['Pressure dissociation', 'Intrathoracic and intracardiac pressures dissociate with respiration.'],
          ['Interventricular dependence', 'The ventricles depend on each other in filling, with raised diastolic filling pressure in both right- and left-sided chambers.']], src: 'Wassif 2025' } }
    ],
    remember: [
      'The pericardium is the protective sac around the heart. Pericarditis is inflammation of that sac.',
      'Pericarditis pain is usually sharp or stabbing, can worsen with deep breaths or lying down and improves on leaning forward.',
      'Transthoracic echocardiography is the first-line imaging test for pericardial disease and helps assess effusion size and constrictive physiology.'
    ],
    predict: { q: 'Which position improves the chest pain of pericarditis?', opts: ['Leaning forward', 'Lying down on the left side'], a: 0, step: 1, why: 'Pericarditis pain improves on leaning forward and is usually worse when lying down, especially on the left side.', rows: [6] },
    explain: { q: 'How do the cardiac MRI findings in acute and chronic pericardial disease differ?', check: ['T2-STIR signal and late gadolinium enhancement are typically increased in the acute phase', 'The increased T2-STIR signal disappears in the chronic phase, while late gadolinium enhancement correlates with severity and outcomes'], rows: [12] },
    sources: [
      { t: 'Pericarditis, www.nhs.uk (updated 2023-07-17). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/pericarditis/' },
      { t: 'Wassif H, Ghandakly E, Layoun H et al. Autoimmune Pericarditis: Diagnosis and New Therapeutics. Current Cardiology Reports. 2025. https://doi.org/10.1007/s11886-025-02248-1. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s11886-025-02248-1' },
      { t: 'Muacevic A, Adler JR. Importance of ECG in the Diagnosis of Acute Pericarditis and Myocardial Infarction: A Review Article. Cureus. 2022. https://doi.org/10.7759/cureus.30633. Licensed under CC BY 3.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.30633' }
    ],
    gaps: [
      { t: 'When and how to get urgent help for chest pain (held until its 999 advice clears the numbers check)' },
      { t: 'Complete diagnostic criteria, examination findings, specific ECG patterns and troponin interpretation' },
      { t: 'Reliable ECG and clinical distinctions from acute myocardial infarction, early repolarisation and myocardial involvement' },
      { t: 'Causes following myocardial injury or procedures, tuberculosis and pericarditis in kidney failure or pregnancy' },
      { t: 'Recognition and emergency management of tamponade and the physiology of how an effusion impairs filling' },
      { t: 'Drug doses and duration, activity and return to exercise, and criteria for admission, drainage or surgery' }
    ]
  },
  // built:Pericarditis:end
  // built:Mitral regurgitation:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Mitral regurgitation': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers backward flow, primary and secondary mechanisms, changes over time, imaging and care. The gaps list examination, grading and treatment decisions outside the agreed statements.',
    idea: 'In isolated mitral regurgitation, left ventricular stroke volume includes forward flow into the aorta and backward flow through the mitral valve. Reduced afterload keeps ejection fraction normal or above normal until advanced disease, so ejection fraction can overestimate left ventricular contractility.',
    steps: [
      { h: 'Where the blood goes', section: 'Pathophysiology', rows: [2], pts: [
        { t: 'In isolated MR, LV stroke volume is aortic flow plus mitral backflow. Lower LV afterload keeps EF normal/high until late. EF/GLS overestimate LV contractility. [Altes 2023]', full: 'In isolated mitral regurgitation, total left ventricular stroke volume includes both forward flow into the aorta and backward flow through the mitral valve. In mitral regurgitation, reduced left ventricular afterload keeps ejection fraction normal or above normal until advanced disease. Measures such as ejection fraction and global longitudinal strain therefore overestimate left ventricular contractility' }] },
      { h: 'Why the valve leaks', section: 'Pathophysiology', rows: [3, 4, 6, 7, 8, 9], bridge: 'In secondary mitral regurgitation, changes in the left heart chambers can prevent the leaflets from meeting properly.', pts: [
        { t: 'Secondary (functional) MR mainly reflects left chamber dysfunction. Closing/tethering imbalance impairs leaflet contact. Main types are atrial and ventricular. [Iliakis 2024]', full: 'Secondary or functional mitral regurgitation is mainly due to functional abnormalities of the left heart chambers. An imbalance between leaflet closing forces and tethering leads to poor or incomplete leaflet coaptation. Its two main forms are atrial and ventricular' },
        'In high-income countries, the commonest cause of primary mitral regurgitation is myxomatous degeneration due to fibroelastic deficiency or Barlow\'s disease [Altes 2023]',
        'Although the prevalence of rheumatic mitral heart disease has fallen, it remains the main cause of mitral regurgitation in low- and middle-income countries [Altes 2023]',
        { t: 'Regional/global LV remodelling and dysfunction tether leaflets apically in ventricular functional MR, linked to many ischaemic/non-ischaemic LV myocyte diseases [Iliakis 2024]', full: 'In ventricular functional mitral regurgitation, regional or global left ventricular remodelling and dysfunction cause apical tethering of the mitral leaflets. This form is associated with many ischaemic and non-ischaemic diseases affecting left ventricular myocytes' },
        { t: 'Less common atrial functional MR results from annular enlargement with marked left atrial dilatation and preserved left ventricular size and function. [Iliakis 2024]', full: 'Atrial functional mitral regurgitation, the less common form, results from annular enlargement associated with marked left atrial dilatation while left ventricular size and function are preserved' }],
        table: { cap: 'Primary and secondary mitral regurgitation', head: ['Type', 'Mechanism', 'Clues'], rows: [
          ['Primary', 'Organic leaflet abnormalities', 'Prolapse, perforation, a flail leaflet or papillary muscle rupture makes primary regurgitation relatively easy to identify'],
          ['Secondary', 'Left ventricular dysfunction and/or high left atrial pressure', 'An imbalance between closing and tethering forces leads to poor or incomplete leaflet contact']], src: 'Altes 2023; Iliakis 2024', rule: 'Primary regurgitation involves organic leaflet abnormalities. Secondary regurgitation involves left ventricular dysfunction and/or high left atrial pressure.' } },
      { h: 'What changes with worsening disease', section: 'Complications', rows: [5, 11, 23], bridge: 'Chronic primary mitral regurgitation first overloads the left atrium with volume and later with pressure.', pts: [
        { t: 'Chronic primary MR overloads LA volume then pressure. LV stroke volume must offset backflow to keep forward flow. LV gradually dilates via Frank–Starling. [Altes 2023]', full: 'Chronic primary mitral regurgitation causes left atrial volume overload and later pressure overload. Left ventricular stroke volume must compensate for the regurgitant volume to maintain forward stroke volume. This gradually dilates the left ventricle through the Frank-Starling mechanism' },
        { t: 'With advanced or acutely worsening MR (e.g. sudden chordal rupture), symptoms occur with LV systolic dysfunction and/or pulmonary hypertension. [Altes 2023]', full: 'In advanced mitral regurgitation, or after it worsens acutely, for example after sudden chordal rupture, symptoms occur alongside left ventricular systolic dysfunction and/or pulmonary hypertension' },
        { t: 'Recent studies suggest cardiac damage staging with RV damage could add independent prognostic information in asymptomatic moderate/severe primary MR. [Altes 2023]', full: 'In patients with asymptomatic moderate or severe primary mitral regurgitation, recent studies suggest that a new staging classification of cardiac damage, which includes right ventricular damage, could provide independent and additional prognostic information' }] },
      { h: 'How imaging guides assessment', section: 'Investigations', rows: [14, 16, 17, 26], bridge: 'Transthoracic echocardiography is the main imaging test to assess the leak and whether repair is likely.', pts: [
        'Transthoracic echocardiography is the main imaging test for assessing the mechanism, cause, severity and likelihood of repair in mitral regurgitation [Altes 2023]'],
        more: [
        { t: 'Wider echo access (esp. portable) found undiagnosed rheumatic heart disease in many children/adults in low-resource settings. Global burden persists and varies. [Rwebembera 2022]', full: 'More widespread availability of echocardiography, especially portable echocardiography, identified many children and adults with undiagnosed rheumatic heart disease in low-resource settings and showed that the global burden persists and varies across settings' }],
        table: { cap: 'Imaging roles in mitral regurgitation', head: ['Test', 'Role'], rows: [
          ['Transthoracic echocardiography', 'Main test for mechanism, cause, severity and likelihood of repair'],
          ['Cardiac MRI and/or transoesophageal echocardiography', 'Complement transthoracic echo if it quantifies regurgitation suboptimally or inconclusively. Transoesophageal echo also grades severity and is especially helpful for detailed lesion and mechanism assessment when planning surgery.'],
          ['Exercise transthoracic echocardiography in primary regurgitation', 'Provides key information on clinical and haemodynamic tolerance']], src: 'Altes 2023' } },
      { h: 'How care is planned', section: 'Management', rows: [18, 19, 20], bridge: 'The care team gives advice based on the person\'s experience of heart valve disease.', pts: [
        { t: 'Valve disease varies by person. Care teams explain what to expect and advise on needed changes such as healthy habits and avoiding strenuous exercise. [NHS]', full: 'People experience heart valve disease differently and their care team will explain what to expect and advise about any needed changes. Advice can include healthy lifestyle changes and avoiding strenuous exercise' },
        'People with symptoms of heart valve disease or severe heart valve disease may need medicines such as diuretics to reduce fluid build-up in the body and lungs [NHS]',
        { t: 'Severe valve disease usually needs surgery to repair valves without serious damage or replace irreparable ones with artificial or human/animal tissue valves. [NHS]', full: 'People with severe heart valve disease usually need surgery to repair a valve that is not seriously damaged, or to replace a valve that cannot be repaired with an artificial valve or a valve made of human or animal tissue' }] },
      { h: 'When to seek urgent or specialist help', section: 'Management', rows: [21, 22, 24], bridge: 'A GP may arrange tests or refer someone with valve disease symptoms. Pregnancy or plans for pregnancy are reasons to get advice from a heart specialist.', pts: [
        'For symptoms of heart valve disease, a GP will listen to your heart and may arrange tests or refer you to a heart specialist (cardiologist) [NHS]',
        { t: 'Pregnant/planning with valve disease? Get heart specialist advice. Symptoms can worsen. Safe pregnancy usually possible. Extra checks/treatment may be needed. [NHS]', full: 'If you have heart valve disease and are pregnant or want to get pregnant, it is important to get advice from a heart specialist. Pregnancy can worsen symptoms. A safe pregnancy is usually possible, though you may need extra monitoring and treatment' }],
        flow: { cap: 'When severe breathing difficulty needs emergency help', steps: [
          { t: 'Struggling to breathe, choking, gasping and unable to speak' },
          { t: 'Get immediate help. Call 999 or go to A&E. Do not drive yourself. Ask someone to take you or call 999 for an ambulance.' },
          { t: 'Bring any medicines you take.' }], src: 'NHS' } }
    ],
    remember: [
      'In isolated mitral regurgitation, left ventricular stroke volume includes aortic forward flow and backflow through the valve.',
      'Transthoracic echocardiography is the main imaging test for mechanism, cause, severity and likelihood of repair.',
      'Severe heart valve disease usually needs surgery to repair a valve that is not seriously damaged or to replace a valve that cannot be repaired.'
    ],
    predict: { q: 'What makes up the total left ventricular stroke volume in isolated mitral regurgitation?', opts: ['Forward aortic flow and mitral backflow', 'Forward aortic flow alone', 'Mitral backflow alone'], a: 0, step: 0, why: 'Some blood is ejected forwards into the aorta and some goes backwards through the mitral valve.', rows: [2] },
    explain: { q: 'Why can ejection fraction overestimate left ventricular contractility in mitral regurgitation?', check: ['Total stroke volume includes forward and backward flow in isolated mitral regurgitation', 'Reduced left ventricular afterload maintains a normal or above-normal ejection fraction until advanced disease'], rows: [2] },
    sources: [
      { t: 'Altes A, Vermes E, Levy F et al. Quantification of primary mitral regurgitation by echocardiography: A practical appraisal. Frontiers in Cardiovascular Medicine. 2023. https://doi.org/10.3389/fcvm.2023.1107724. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fcvm.2023.1107724' },
      { t: 'Iliakis P, Dimitriadis K, Pyrpyris N et al. Atrial Functional Mitral Regurgitation: From Diagnosis to Current Interventional Therapies. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13175035. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13175035' },
      { t: 'Rwebembera J, Nascimento BR, Minja NW et al. Recent Advances in the Rheumatic Fever and Rheumatic Heart Disease Continuum. Pathogens. 2022. https://doi.org/10.3390/pathogens11020179. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/pathogens11020179' },
      { t: 'Heart valve disease, www.nhs.uk (updated 2025-01-22). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/mitral-valve-problems/' }
    ],
    gaps: [
      { t: 'Characteristic murmur and examination findings and how to distinguish other valve murmurs' },
      { t: 'ECG and chest X-ray findings' },
      { t: 'Numerical severity criteria, surveillance and intervention thresholds' },
      { t: 'Heart failure treatment pathways in secondary mitral regurgitation' },
      { t: 'Criteria for catheter-based edge-to-edge repair and options for patients at high surgical risk' },
      { t: 'A management pathway for acute severe mitral regurgitation' }
    ]
  },
  // built:Mitral regurgitation:end
  // built:Hyperlipidaemia:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Hyperlipidaemia': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and two open-access reviews. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers lipid measurements, atherosclerotic risk, causes and clues, blood tests, statins and other treatments. The gaps list clinical decisions outside the agreed statements.',
    idea: 'How high LDL cholesterol is and how long someone is exposed to it both have a causal link to atherosclerotic cardiovascular risk. Cholesterol levels are used alongside other factors when estimating cardiovascular risk.',
    steps: [
      { h: 'What the lipid result means', section: 'Pathophysiology', rows: [2, 3, 4, 5, 6, 15], pts: [
        'High cholesterol means having too much cholesterol, a fatty substance, in the blood [NHS]',
        { t: 'Dyslipidaemia, a key modifiable coronary artery disease predictor, is raised plasma total/LDL cholesterol or triglycerides, low HDL cholesterol, or combinations [Merćep 2022]', full: 'Dyslipidaemias, a crucial correctable predictive factor for coronary artery disease, are defined as alterations of the plasma lipid profile: increased levels of total cholesterol, LDL cholesterol or triglycerides, or a low plasma concentration of HDL cholesterol, or a combination of these' },
        { t: 'Tests can measure total blood cholesterol, HDL (which may make heart problems or stroke less likely) and non-HDL cholesterol (total minus HDL). [NHS]', full: 'A cholesterol test can measure total cholesterol (the overall amount of cholesterol in the blood), good cholesterol (HDL), which may make heart problems or a stroke less likely, and non-HDL cholesterol, which is the difference between total cholesterol and HDL' },
        'LDL and HDL are the primary lipoprotein carriers of endogenous cholesterol esters, but also carry smaller amounts of triglycerides, phospholipids and fat-soluble vitamins [Su 2021]',
        'HDL carries cholesterol from peripheral cells to the liver and intestine [Su 2021]'],
        more: [
        'There is no current evidence for an established protective role for HDL against atherosclerosis [Su 2021]'] },
      { h: 'Why LDL exposure matters', section: 'Pathophysiology', rows: [7, 8, 9, 10, 11, 13, 28, 78], bridge: 'LDL cholesterol level and duration of exposure are both causally linked to atherosclerotic cardiovascular risk.', pts: [
        'LDL particles can pass through dysfunctional vascular endothelium and cause inflammation [Su 2021]',
        { t: 'When LDL enters the artery lining, monocytes enter the subendothelium. Macrophages take up modified LDL and become foam cells named for high cholesterol load. [Su 2021]', full: 'When LDL invades the artery lining, monocytes infiltrate the subendothelial space, and macrophages take up the modified LDL particles and become foam cells, named for their high cholesterol load' },
        'Atherosclerotic plaque formation can lead to narrowing of the artery and plaque rupture, possibly causing ischaemic or thrombotic events [Su 2021]',
        'LDL levels have been causally linked to the risk of atherosclerotic cardiovascular disease, through both how high LDL cholesterol is and how long a person is exposed to it [Su 2021]',
        'Raised cholesterol in the body can lead to plaque forming and building up in blood vessels, leading to atherosclerotic cardiovascular disease [Su 2021]',
        'High cholesterol can cause cardiovascular disease, which can cause heart attacks, strokes and peripheral arterial disease [NHS]'],
        more: [
        'Too much cholesterol can block your blood vessels, making you more likely to have heart problems or a stroke [NHS]',
        'Hypercholesterolaemia often lacks obvious symptoms but is a major risk factor for cardiovascular disease [Su 2021]'] },
      { h: 'Causes and clues', section: 'Presentation', rows: [16, 19, 22, 24, 27, 29, 30, 81], bridge: 'High cholesterol usually gives no symptoms. It can run in families.', pts: [
        { t: 'Dyslipidaemia can be primary (familial) or secondary to conditions such as diabetes, thyroid disease, obesity or unhealthy lifestyle. Secondary is more common. [Merćep 2022]', full: 'Dyslipidaemias are divided into primary (familial) dyslipidaemias and dyslipidaemias secondary to other conditions such as diabetes mellitus, thyroid disease, obesity or an unhealthy lifestyle; the secondary ones are more common' },
        'Primary dyslipidaemias are caused by a genetic defect of a single gene (monogenic) or of several genes (polygenic) [Merćep 2022]',
        'High cholesterol can also be caused by eating fatty food, not exercising enough, being overweight, smoking and drinking alcohol [NHS]',
        'High cholesterol can run in families [NHS]',
        'High cholesterol does not usually cause symptoms; you can only find out if you have it from a blood test [NHS]',
        'Very high cholesterol levels, usually seen in familial hypercholesterolaemia, can show as xanthomas and corneal arcus [Su 2021]'],
        more: [
        { t: 'For primary dyslipidaemia, family history is very important alongside exam, which can often find xanthomas (lipid deposits in skin and sometimes under it). [Merćep 2022]', full: 'In evaluating primary dyslipidaemias, family history is of great importance, together with a physical examination, which can often reveal xanthomas (deposits of lipid in the skin and sometimes the tissue under it)' },
        'Raised lipoprotein(a) is an independent risk factor for atherosclerosis and cardiovascular disease; Lp(a) is an LDL cholesterol variant that contains apolipoprotein(a) [Merćep 2022]'],
        table: { cap: 'Primary and secondary dyslipidaemia', head: ['Type', 'Cause'], rows: [
          ['Primary (familial)', 'A defect in one or more genes'],
          ['Secondary (more common)', 'Another condition, such as diabetes, thyroid disease or obesity, or an unhealthy lifestyle']], src: 'Merćep 2022', rule: 'Distinguish a genetic cause in primary dyslipidaemia from a cause such as another condition or an unhealthy lifestyle in secondary dyslipidaemia.' } },
      { h: 'How to assess risk', section: 'Investigations', rows: [31, 32, 34, 35, 38, 40, 42], bridge: 'Blood cholesterol levels are one part of the estimate of cardiovascular risk.', pts: [
        'A GP might suggest a cholesterol test because of your age, weight or a condition you have (like high blood pressure or diabetes) [NHS]',
        'For a cholesterol test, blood will usually be taken from your arm with a needle and sent to a lab, and you should get the result in a few days [NHS]',
        'A cholesterol test can be done by pricking your finger, putting a drop of blood on a strip of paper and putting it into a machine that checks cholesterol in a few minutes [NHS]',
        'For the levels a cholesterol test measures, it does not make much difference whether you have eaten before your test or not [NHS]',
        'A GP uses your cholesterol levels together with other factors, such as your age, blood pressure and health conditions, to estimate your risk of cardiovascular disease [NHS]',
        'A good target cholesterol level for you depends on things like your age, whether you have any health conditions and your risk of cardiovascular disease [NHS]'],
        more: [
        'Cholesterol levels may be lower or higher if you have been ill, are taking some medicines, or have recently had a baby [NHS]'] },
      { h: 'When treatment changes', section: 'Management', rows: [43, 44, 47, 48, 50, 52, 53, 55, 84, 89], bridge: 'The estimated risk of a heart attack or stroke and the response to lifestyle changes help determine whether medicine might be needed.', pts: [
        'High cholesterol can be lowered by eating healthily and getting more exercise; some people also need to take medicine [NHS]',
        'To reduce cholesterol, try to cut down on fatty food, especially food with saturated fat; you can still have foods with unsaturated fat [NHS]',
        'Medicine to lower cholesterol might be needed if your cholesterol has not gone down after changing your diet and lifestyle, or you are at high risk of a heart attack or stroke [NHS]',
        'Statins are the most common medicine for high cholesterol; they reduce the amount of cholesterol your body makes [NHS]',
        { t: 'Statins may be offered in CVD, or at higher CVD risk if healthy lifestyle changes did not help or are unlikely to help alone, to cut heart attack/stroke risk. [NHS]', full: 'Statins may be offered if you are at higher risk of cardiovascular disease and healthy lifestyle changes have not helped or are unlikely to help on their own, or you already have cardiovascular disease (to reduce the risk of a heart attack or stroke)' },
        'A meta-analysis showed a dose-dependent reduction in the risk of major cardiovascular events, proportional to the reduction in LDL cholesterol from treatment [Su 2021]'],
        more: [
        { t: 'EMA-approved statins (listed in full wording) inhibit HMG-CoA reductase, blocking endogenous cholesterol synthesis and lowering serum LDL cholesterol. [Merćep 2022]', full: 'Statins approved by the EMA (atorvastatin, simvastatin, rosuvastatin, fluvastatin, pitavastatin, lovastatin and pravastatin) act as antagonists of HMG-CoA reductase; inhibiting the enzyme blocks the body\'s own cholesterol synthesis pathway, lowering serum LDL cholesterol' },
        'Statins have been observed to stabilise atherosclerotic plaques and decrease the risk of cardiovascular events [Merćep 2022]',
        'Statins are usually taken long term, to keep the risk of a heart attack or stroke as low as possible with age [NHS]',
        'Dyslipidaemias are still unrecognised and undertreated in low-income countries, where statins are inaccessible to broad segments of the world\'s population [Merćep 2022]'] },
      { h: 'Using statins safely', section: 'Management', rows: [57, 58, 59, 60, 63, 65, 85], bridge: 'Most people can take statins, and a doctor can assess symptoms that might be side effects.', pts: [
        { t: 'Most can take statins. They should not be taken in severe liver disease, pregnancy, when trying to conceive or at childbearing age without contraception. [NHS]', full: 'Most people can take statins, but statins should not be taken by people who have severe liver disease, are pregnant or trying to get pregnant, or are of childbearing age and not using contraception' },
        'Common side effects of statins include headaches, dizziness, feeling sick, feeling more tired or weaker than usual, flatulence, constipation or diarrhoea, muscle pain and sleep problems [NHS]',
        'If you think your medicine is causing side effects, talk to a doctor, who will check what is causing your symptoms and may prescribe another statin or change your dose [NHS]',
        'Statins are generally well tolerated but can have significant adverse effects, including myopathy and rhabdomyolysis [Merćep 2022]',
        'When taking statins, grapefruit or grapefruit juice can increase side effects [NHS]',
        'Stopping statins may affect your cholesterol levels; talk to a doctor or pharmacist before stopping [NHS]'],
        more: [
        'Taking statins with other medicines, herbal remedies or some foods or drinks can stop the medicines working properly or increase the risk of side effects [NHS]'] },
      { h: 'How other medicines work', section: 'Management', rows: [66, 67, 68, 70, 72, 73, 74, 76], bridge: 'Other medicines may be used if statins do not work or cannot be taken.', pts: [
        { t: 'If statins fail or cannot be taken, ezetimibe tablets (sometimes with bempedoic acid) or injections (e.g. alirocumab, evolocumab, inclisiran) may be used. [NHS]', full: 'Other medicines for high cholesterol may be used if statins do not work or you cannot take them, including tablets such as ezetimibe (sometimes with bempedoic acid) and injections such as alirocumab, evolocumab and inclisiran' },
        { t: 'Ezetimibe blocks NPC1L1 in the small intestine, inhibiting cholesterol absorption. Less cholesterol reaches the liver and clearance from blood rises. [Merćep 2022]', full: 'Ezetimibe inhibits cholesterol absorption by blocking the NPC1L1 sterol transporter in the small intestine, which lowers cholesterol reaching the liver and increases clearance of cholesterol from the blood' },
        'Bempedoic acid inhibits ATP citrate lyase, an enzyme upstream of HMG-CoA reductase, which prevents cholesterol synthesis and indirectly increases LDL receptors, increasing LDL clearance [Merćep 2022]',
        'Inclisiran is a small interfering RNA that cuts PCSK9 messenger RNA, reducing PCSK9 production, which upregulates LDL receptors and lowers circulating LDL cholesterol [Merćep 2022]',
        { t: 'Ezetimibe is second-line with a statin. PCSK9 inhibitors come next if the combination is insufficient or the risk of major cardiovascular events is high. [Merćep 2022]', full: 'Ezetimibe is the second-line treatment in combination with statins, with PCSK9 inhibitors next when statin plus ezetimibe is not enough or patients are at high risk of major cardiovascular events' },
        'Both monoclonal antibody PCSK9 inhibitors are safe, with an injection site reaction as the most common adverse effect [Merćep 2022]'],
        more: [
        'Ezetimibe lowers LDL cholesterol by 10 to 15% when used with statins, its effect mostly seen as co-therapy and varying with the statin [Merćep 2022]',
        'For PCSK9 inhibitors, the most limiting factor for wider use is their cost at the moment [Merćep 2022]'] }
    ],
    remember: [
      'Both the level of LDL cholesterol and how long someone is exposed to it have a causal link to atherosclerotic cardiovascular risk.',
      'High cholesterol does not usually cause symptoms. A blood test is how to find out if you have it.',
      'Statins are the most common medicine for high cholesterol and reduce how much cholesterol the body makes.'
    ],
    predict: { q: 'Which pair describes LDL exposure linked causally to atherosclerotic cardiovascular risk?', opts: ['LDL level and duration of exposure', 'LDL level and HDL transport', 'Duration of exposure and HDL transport'], a: 0, step: 1, why: 'The link to atherosclerotic cardiovascular risk depends on both how high LDL cholesterol is and how long a person is exposed to it.', rows: [6, 11] },
    explain: { q: 'Explain how ezetimibe changes cholesterol handling.', check: ['Blocks the NPC1L1 sterol transporter in the small intestine and inhibits cholesterol absorption', 'Less cholesterol reaches the liver and more cholesterol is cleared from the blood'], rows: [67] },
    sources: [
      { t: 'What is high cholesterol? - High cholesterol, www.nhs.uk (updated 2026-03-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-cholesterol/' },
      { t: 'Merćep I, Strikić D, Slišković AM et al. New Therapeutic Approaches in Treatment of Dyslipidaemia—A Narrative Review. Pharmaceuticals. 2022. https://doi.org/10.3390/ph15070839. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ph15070839' },
      { t: 'Cholesterol levels - High cholesterol, www.nhs.uk (updated 2026-03-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-cholesterol/cholesterol-levels/' },
      { t: 'Su L, Mittal R, Ramgobin D et al. Current Management Guidelines on Hyperlipidemia: The Silent Killer. Journal of Lipids. 2021. https://doi.org/10.1155/2021/9883352. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1155/2021/9883352' },
      { t: 'Statins, www.nhs.uk (updated 2026-05-05). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/medicines/statins/' },
      { t: 'Getting tested - High cholesterol, www.nhs.uk (updated 2026-03-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-cholesterol/getting-tested/' },
      { t: 'How to lower your cholesterol - High cholesterol, www.nhs.uk (updated 2026-03-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-cholesterol/how-to-lower-your-cholesterol/' },
      { t: 'Medicines for high cholesterol - High cholesterol, www.nhs.uk (updated 2026-03-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-cholesterol/treatment/' }
    ],
    gaps: [
      { t: 'UK numerical cardiovascular-risk cut-offs, treatment targets and follow-up blood tests after starting treatment' },
      { t: 'Referral criteria and cascade testing for familial hypercholesterolaemia, including management in children' },
      { t: 'A structured assessment of possible statin-related muscle symptoms' },
      { t: 'A treatment pathway for very high triglycerides and pancreatitis prevention' }
    ]
  },
  // built:Hyperlipidaemia:end
  // built:Chronic kidney disease:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Chronic kidney disease': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers causes, detection, effects beyond the kidneys, treatment and monitoring. The gaps list specific diagnostic criteria, treatment selection and referral decisions outside the agreed statements.',
    idea: 'Chronic kidney disease is a long-term condition in which the kidneys do not work as well as they should, and early disease usually causes no symptoms. Blood and urine tests can help diagnose it, and treatment is guided by severity.',
    steps: [
      { h: 'What chronic kidney disease means', section: 'Pathophysiology', rows: [2, 19], pts: [
        'Chronic kidney disease (CKD) is a long-term condition in which the kidneys do not work as well as they should [NHS]'],
        table: { cap: 'Chronic kidney disease of unknown cause (CKDu)', head: ['Aspect', 'What the source describes'], rows: [
          ['Cause', 'The precise causes are still debated.'],
          ['Course', 'Associated with progressive loss of kidney function without initial symptoms until end-stage kidney failure, and ultimately death.'],
          ['Public health', 'A worldwide hidden threat. Silent progression to end-stage kidney disease is often fatal where few patients can afford kidney replacement therapy.']], src: 'Ben 2024' } },
      { h: 'What can damage the kidneys', section: 'Pathophysiology', rows: [6, 7, 8, 9, 10, 11, 12, 13], bridge: 'Conditions such as high blood pressure and diabetes can damage the kidneys through different mechanisms.', pts: [
        'High blood pressure can cause CKD by putting strain over time on the kidneys\' small blood vessels and stopping the kidneys working properly [NHS]',
        'Diabetes can cause CKD because too much glucose in the blood can damage the kidneys\' tiny filters [NHS]',
        'High cholesterol can cause CKD through fatty deposits in the blood vessels supplying the kidneys, which can make kidney function more difficult [NHS]',
        'Autosomal dominant polycystic kidney disease, an inherited condition with cyst growth in the kidneys, can cause CKD [NHS]',
        'Blockages in the flow of urine, for example from kidney stones that keep coming back or an enlarged prostate, are a possible cause of CKD [NHS]',
        'Long-term, regular use of certain medicines, such as lithium and NSAIDs, can cause CKD [NHS]'],
        more: [
        'Kidney infections are among the possible causes of CKD [NHS]',
        'Glomerulonephritis, meaning kidney inflammation, can cause CKD [NHS]'] },
      { h: 'How it is found', section: 'Investigations', rows: [3, 4, 5], bridge: 'A blood or urine test for another reason can reveal a possible kidney problem before symptoms appear.', pts: [
        'Early kidney disease usually has no symptoms and may only be diagnosed when blood or urine tests performed for another reason show a possible kidney problem [NHS]',
        { t: 'More advanced CKD can cause fatigue, ankle/foot/hand swelling, dyspnoea, nausea or haematuria. See a GP for persistent/worrying symptoms thought kidney-related. [NHS]', full: 'In more advanced kidney disease, symptoms can include tiredness, swollen ankles, feet or hands, shortness of breath, feeling sick and blood in the urine; people should see a GP for persistent or worrying symptoms they think could be caused by kidney disease' },
        'CKD can be diagnosed using blood and urine tests looking for high levels of certain substances that indicate the kidneys are not working properly [NHS]'] },
      { h: 'What else kidney disease affects', section: 'Complications', rows: [14, 15, 16, 21], bridge: 'Chronic kidney disease carries a high risk of heart problems and can contribute to anaemia.', pts: [
        'CKD conveys a high risk for coronary artery disease, heart failure, arrhythmias and sudden cardiac death [Zoccali 2023]',
        'Left ventricular hypertrophy, a major risk factor for heart failure, occurs early in CKD and reaches a prevalence of 70–80% among people with kidney failure [Zoccali 2023]',
        { t: 'In CKD, inappropriately low erythropoietin synthesis by failing kidneys, uraemic toxin build-up, iron deficiency and inflammation all contribute to anaemia. [Zoccali 2023]', full: 'Inappropriately low erythropoietin synthesis by failing kidneys, accumulation of uremic toxins, iron deficiency and inflammation all participate in the pathogenesis of anaemia in patients with CKD' }],
        table: { cap: 'CKD-mineral bone disorder is a systemic disorder caused by CKD. It can involve one or a combination of these abnormalities.', head: ['Area', 'Possible changes'], rows: [
          ['Mineral metabolism', 'Abnormalities of calcium, phosphate, parathyroid hormone or vitamin D metabolism'],
          ['Bone', 'Abnormalities of turnover, mineralisation, volume, linear growth or strength'],
          ['Blood vessels and other soft tissues', 'Calcification']], src: 'Zoccali 2023' } },
      { h: 'How care changes with severity', section: 'Management', rows: [17, 18], bridge: 'Most people can control chronic kidney disease with medicine and regular check-ups.', pts: [
        'Most people with CKD can control their condition with medicine and regular check-ups, and only around 2 in 100 progress to kidney failure [NHS]'],
        table: { cap: 'Chronic kidney disease has no cure, and treatment depends on severity.', head: ['Part of care', 'What it can involve'], rows: [
          ['Treatment aims', 'Relieve symptoms and prevent worsening'],
          ['Staying healthy', 'Lifestyle changes'],
          ['Medicines', 'Medicines for associated problems such as high blood pressure and high cholesterol, and medicines that prolong kidney function'],
          ['Advanced disease', 'Dialysis or a kidney transplant may be needed. Dialysis replicates some kidney functions.'],
          ['Monitoring', 'Regular check-ups to monitor the condition']], src: 'NHS' } }
    ],
    remember: [
      'Early kidney disease usually causes no symptoms. It may be diagnosed after blood or urine tests for another reason.',
      'Chronic kidney disease brings a high risk of coronary artery disease, heart failure, arrhythmias and sudden cardiac death.',
      'Most people can control chronic kidney disease with medicines and regular check-ups.'
    ],
    predict: { q: 'Which pattern is usual in early kidney disease?', opts: ['No symptoms', 'Shortness of breath and swollen ankles'], a: 0, step: 2, why: 'Early kidney disease usually has no symptoms. Breathlessness and swollen ankles can occur in more advanced disease.', rows: [3, 4] },
    explain: { q: 'How can high blood pressure and diabetes contribute to chronic kidney disease?', check: ['High blood pressure strains small kidney blood vessels over time', 'Too much glucose in the blood can damage the kidneys\' tiny filters'], rows: [6, 7] },
    sources: [
      { t: 'Overview - Chronic kidney disease, www.nhs.uk (updated 2023-03-22). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/kidney-disease/' },
      { t: 'Ben Khadda Z, Lahmamsi H, El Karmoudi Y et al. Chronic Kidney Disease of Unknown Etiology: A Global Health Threat in Rural Agricultural Communities—Prevalence, Suspected Causes, Mechanisms, and Prevention Strategies. Pathophysiology. 2024. https://doi.org/10.3390/pathophysiology31040052. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/pathophysiology31040052' },
      { t: 'Zoccali C, Mallamaci F, Adamczak M et al. Cardiovascular complications in chronic kidney disease: a review from the European Renal and Cardiovascular Medicine Working Group of the European Renal Association. Cardiovascular Research. 2023. https://doi.org/10.1093/cvr/cvad083. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1093/cvr/cvad083' }
    ],
    gaps: [
      { t: 'Duration criteria, specific blood and urine tests, severity staging and how to assess progression' },
      { t: 'Imaging, examination findings and how to distinguish chronic kidney disease from acute kidney injury or other causes of swelling and fatigue' },
      { t: 'Screening and referral criteria and how to recognise or prevent acute deterioration' },
      { t: 'Choice, timing and monitoring of specific therapies, kidney replacement and supportive care' },
      { t: 'Management in pregnancy, childhood and other groups who need individual assessment' }
    ]
  },
  // built:Chronic kidney disease:end
  // built:Atrial flutter:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Atrial flutter': {
    shape: 'mechanism',
    status: 'Written by AI from an open-access review paper. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers the reentrant circuit, typical and atypical forms, associated conditions, ECG recognition and complications. The gaps list diagnostic and management decisions outside the agreed statements.',
    idea: 'Slow conduction in the atrial flutter circuit gives previously activated atrial tissue time to recover and be activated again. ECG diagnosis should focus on atrial activity because different degrees of atrioventricular block can make ventricular rates irregular.',
    steps: [
      { h: 'What keeps the rhythm going', section: 'Pathophysiology', rows: [12, 13, 14], pts: [
        { t: 'In typical flutter, the cavotricuspid isthmus is crucial to impulse propagation. Slow conduction there makes it highly vulnerable to interval-dependent conduction block. [Abdala-Lizarraga 2024]', full: 'In atrial flutter, the cavotricuspid isthmus has a crucial role in impulse propagation as the circuit\'s slow-conduction zone, making it highly vulnerable to interval-dependent conduction block' },
        { t: 'Posterior is the crista terminalis continuing with Eustachian valve. Anterior is the tricuspid annulus. Both favour flutter circuit initiation and maintenance. [Abdala-Lizarraga 2024]', full: 'The atrial flutter circuit has two barriers favouring its initiation and maintenance: a posterior barrier formed by the crista terminalis and its continuation with the Eustachian valve, and an anterior barrier formed by the tricuspid annulus' }],
        flow: { cap: 'How the next wave of activation can happen', steps: [
          { t: 'An initial area of the right atrium is activated.' },
          { t: 'The wavefront travels through slow-conducting tissue, giving the initial area time to regain excitability.' },
          { t: 'This recovered part of the circuit is the excitable gap. It can be activated again, allowing the impulse to propagate.' },
          { t: 'Rapid atrial pacing can transiently entrain or terminate this rhythm.' }], src: 'Abdala-Lizarraga 2024' } },
      { h: 'How the circuits differ', section: 'Pathophysiology', rows: [2, 6, 7, 8, 11], bridge: 'The circuit sustaining the rhythm and the ECG characteristics help classify atrial flutter.', pts: [
        'Atrial flutter is classified into typical and atypical types according to electrocardiographic characteristics and the circuit sustaining the arrhythmia [Abdala-Lizarraga 2024]',
        'Typical atrial flutter is characterised by a reentrant circuit originating from the cavotricuspid isthmus and is currently the most prevalent macroreentrant arrhythmia [Abdala-Lizarraga 2024]',
        'Atypical atrial flutter is an atrial macroreentrant tachycardia whose circuit does not depend on the cavotricuspid isthmus and can be in either the right or left atrium [Abdala-Lizarraga 2024]',
        'Macroreentry in the right atrium around the tricuspid annulus is estimated to account for approximately 75–80% of all atrial flutter cases [Abdala-Lizarraga 2024]'],
        more: [
        { t: 'In typical counterclockwise flutter, the wavefront crosses CTI, ascends the septum and descends the anterolateral RA wall. Reverse (clockwise) is less common. [Abdala-Lizarraga 2024]', full: 'In typical atrial flutter, the direction of depolarisation defines counterclockwise flutter when the wavefront crosses the cavotricuspid isthmus, ascends the septal wall and descends the anterolateral right atrial wall; the opposite, less common direction is clockwise or reverse flutter' }],
        table: { cap: 'Typical and atypical atrial flutter', head: ['Type', 'Reentrant circuit'], rows: [
          ['Typical', 'Cavotricuspid isthmus circuit'],
          ['Atypical', 'A circuit independent of the cavotricuspid isthmus in either the right or left atrium']], src: 'Abdala-Lizarraga 2024', rule: 'Classify the mechanism by whether the flutter circuit depends on the cavotricuspid isthmus.' } },
      { h: 'Who develops atrial flutter', section: 'Presentation', rows: [9, 17, 18, 24], bridge: 'Atrial flutter usually occurs with some structural heart disease. It can also appear around the time of cardiac surgery or later.', pts: [
        'Atrial flutter usually arises with some structural heart disease, but 15–20% of cases occur without apparent structural heart disease [Abdala-Lizarraga 2024]',
        { t: 'Risk factors for atrial flutter include advanced age, alcohol use, arterial hypertension, diabetes, COPD and participation in high-intensity sports. [Abdala-Lizarraga 2024]', full: 'Known risk factors for developing atrial flutter include advanced age, alcohol consumption, arterial hypertension, diabetes, chronic obstructive pulmonary disease and participation in high-intensity sports' },
        'Atrial flutter can appear during the perioperative period of cardiac surgery or as a late complication [Abdala-Lizarraga 2024]',
        { t: 'Atypical flutter often arises by a scar, post-ablation or spontaneously. Usual: prior cardiac surgery/ablation, congenital disease, atrial fibrosis or myopathy. [Abdala-Lizarraga 2024]', full: 'In atypical atrial flutter, circuit activation often occurs around a surgical scar, after ablation or spontaneously; consequently it usually affects people with previous cardiac surgery or ablation, congenital heart disease, atrial fibrosis or cardiomyopathy' }] },
      { h: 'How it shows and how the ECG helps', section: 'Investigations', rows: [10, 19, 20, 21, 22], bridge: 'Symptoms often reflect the ventricular response, and atrial activity is the basis of the ECG diagnosis.', pts: [
        { t: 'Flutter mainly features palpitations, dyspnoea and weakness, less often chest pain, syncope and hypotension, typically from increased ventricular response. [Abdala-Lizarraga 2024]', full: 'Atrial flutter is mainly associated with palpitations, dyspnoea and asthenia, and less often chest pain, syncope and hypotension; these manifestations typically result from the increased ventricular response' },
        'The ECG diagnosis of atrial flutter should be based on atrial rather than ventricular activity, because different degrees of atrioventricular block can produce irregular ventricular rates [Abdala-Lizarraga 2024]',
        { t: 'Prior surgery or ablation, class IC antiarrhythmics or structural heart disease can give atypical ECG findings. Some left atrial flutters mimic typical ECGs. [Abdala-Lizarraga 2024]', full: 'In atrial flutter, previous surgery or ablation, class IC antiarrhythmic drugs or structural heart disease can cause atypical findings, while some left atrial flutters can mimic the ECG morphology of typical flutter' },
        { t: 'Atypical flutter shows no P waves and uniform F waves. Marked conduction delay may give an isoelectric line. Some have matching inferior/V1 F-wave polarity. [Abdala-Lizarraga 2024]', full: 'The ECG of atypical atrial flutter shows absent P waves and uniform flutter waves; unlike typical flutter, an isoelectric line may appear if conduction is significantly delayed, and some patients have concordant F-wave polarity in the inferior leads and V1' }],
        table: { cap: 'Typical flutter can show a sawtooth pattern, especially in the inferior leads. Surgery, ablation or antiarrhythmic treatment may alter the pattern.', head: ['Direction', 'Inferior leads', 'Lead V1'], rows: [
          ['Counterclockwise', 'Negative waves with slow downward and rapid upward slopes and no isoelectric line', 'Positive waves'],
          ['Clockwise', 'Positive waves', 'Negative waves']], src: 'Abdala-Lizarraga 2024' } },
      { h: 'What can follow atrial flutter', section: 'Complications', rows: [3, 4, 5, 23], bridge: 'Atrial flutter is associated with higher risks of heart failure, stroke and all-cause mortality.', pts: [
        'People with atrial flutter have an increased risk of heart failure, stroke and all-cause mortality [Abdala-Lizarraga 2024]',
        'People with atrial flutter may develop serious secondary complications such as heart failure, myocardial ischaemia, tachycardia-induced cardiomyopathy, stroke or systemic embolism [Abdala-Lizarraga 2024]',
        { t: 'Earlier studies found lower adverse-event rates in atrial flutter than in atrial fibrillation, and higher rates than in healthy people without arrhythmias. [Abdala-Lizarraga 2024]', full: 'Prognosis differs between atrial flutter and atrial fibrillation: previous studies found adverse-event rates in atrial flutter to be lower than in atrial fibrillation but higher than in healthy people without cardiac arrhythmias' }],
        more: [
        'The epidemiology of atrial flutter is uncertain because atrial flutter and atrial fibrillation can coexist [Abdala-Lizarraga 2024]'] }
    ],
    remember: [
      'Typical flutter has a cavotricuspid isthmus circuit. Atypical flutter has a circuit independent of that isthmus.',
      'ECG diagnosis should focus on atrial activity because varying atrioventricular block can produce irregular ventricular rates.',
      'People with atrial flutter have an increased risk of heart failure, stroke and all-cause mortality.'
    ],
    predict: { q: 'Which ECG activity should be the basis for identifying atrial flutter?', opts: ['Atrial activity', 'Ventricular activity'], a: 0, step: 3, why: 'Different degrees of atrioventricular block can produce irregular ventricular rates, so atrial activity is the diagnostic focus.', rows: [22] },
    explain: { q: 'Explain how slow conduction helps maintain the reentrant circuit.', check: ['Slow conduction gives the initial right atrial tissue time to regain excitability', 'The recovered segment, the excitable gap, can be activated again and the impulse can propagate'], rows: [14] },
    sources: [
      { t: 'Abdala-Lizarraga J, Quesada-Ocete J, Quesada-Ocete B et al. Cavotricuspid Isthmus-Dependent Atrial Flutter. Beyond Simple Linear Ablation. Reviews in Cardiovascular Medicine. 2024. https://doi.org/10.31083/j.rcm2501011. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.31083/j.rcm2501011' }
    ],
    gaps: [
      { t: 'Recognition of asymptomatic or intermittent atrial flutter and the role of rhythm monitoring' },
      { t: 'Specific atrioventricular conduction ratios and recognition when flutter waves are hidden' },
      { t: 'Distinguishing atrial fibrillation, sinus or focal atrial tachycardia and other supraventricular tachycardias' },
      { t: 'Echocardiography, blood tests and assessment of reversible contributors' },
      { t: 'Stroke-risk assessment and prevention, urgent referral and recognition of instability' },
      { t: 'Rate control, rhythm conversion, ablation, recurrence and follow-up pathways' },
      { t: 'Regional burden and presentation or care where resources are limited' }
    ]
  },
  // built:Atrial flutter:end
  // built:Deep vein thrombosis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Deep vein thrombosis': {
    shape: 'presentation',
    status: 'Written by AI from the agreed open-source statements. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers aetiology, symptoms, help-seeking, ultrasound and complications. The gaps list topics outside the agreed statements.',
    idea: 'A deep vein thrombosis is a clot in a vein, usually in the leg. Proximal clots are far more likely to embolise than clots confined to distal calf veins.',
    steps: [
      { h: 'How a clot can form', section: 'Pathophysiology', rows: [2, 4, 12], pts: [
        'Deep vein thrombosis (DVT) means a blood clot in a vein, usually in the leg [NHS]',
        'Virchow’s triad summarises the pathophysiology of venous thromboembolism as blood flow stasis, hypercoagulability, and endothelial dysfunction and injury [Pastori 2023]',
        { t: 'DVT is more likely after prior DVT, with HRT, combined pill or oestrogen contraception (e.g. patch/ring), or with cancer or heart failure. [NHS]', full: 'DVT is more likely if you have had DVT before, take HRT, take the combined contraceptive pill or use contraception that contains oestrogen such as the patch or vaginal ring, or have cancer or heart failure' }] },
      { h: 'How it can show', section: 'Presentation', rows: [5, 6, 8, 9], bridge: 'A clot in the leg can cause pain and swelling.', pts: [
        'Symptoms of DVT in the leg include throbbing pain, usually in the calf or thigh, and swelling. Pain and swelling each usually affect one leg and rarely both legs [NHS]',
        { t: 'Leg DVT can cause swollen veins and red, blue or darker skin around the painful area, which may be harder to see on brown or black skin. [NHS]', full: 'Symptoms of DVT in the leg include red, blue or darkened skin around the painful area, which may be harder to see on brown or black skin, and swollen veins' },
        'Pain in your lower tummy can sometimes be the only symptom of pelvic vein thrombosis, which is rare [NHS]',
        'DVT can occasionally mimic cellulitis by causing erythema [Akram 2023]'] },
      { h: 'When to get help', section: 'Management', rows: [16, 17], bridge: 'Chest pain or shortness of breath changes the urgency in someone with DVT symptoms.', pts: [
        'Anyone who thinks they have DVT should ask for an urgent GP appointment or get help from NHS 111 [NHS]',
        'Anyone with symptoms of DVT, such as pain and swelling, and shortness of breath or chest pain should call 999 or go to A&E [NHS]'],
        table: { cap: 'When to seek help', head: ['Situation', 'Action'], rows: [
          ['Suspected DVT', 'Urgent GP appointment or NHS 111'],
          ['DVT symptoms with chest pain or shortness of breath', 'Call 999 or go to A&E']], src: 'NHS', rule: 'Chest pain or shortness of breath with DVT symptoms calls for emergency help.' } },
      { h: 'How ultrasound looks for a clot', section: 'Investigations', rows: [14], bridge: 'Complete duplex ultrasound is the preferred venous ultrasound protocol for diagnosing acute DVT.', pts: [
        { t: 'Preferred in acute DVT: complete duplex US. Deep vein compression inguinal ligament to ankle; common femoral/popliteal Doppler. Pooled sens 94%, spec 97.3%. [Akram 2023]', full: 'Complete duplex ultrasound, the preferred venous ultrasound protocol for diagnosing acute DVT, has pooled sensitivity of 94% and specificity of 97.3%. It involves compressing deep veins from the inguinal ligament to the ankle and assessing Doppler waveforms in the common femoral and popliteal veins' }] },
      { h: 'What can follow a DVT', section: 'Complications', rows: [3, 13, 22], bridge: 'A DVT can be serious because a clot can travel to the lungs.', pts: [
        'DVT can be very serious because blood clots can travel to the lungs, which is called a pulmonary embolism [NHS]',
        { t: 'Popliteal/femoral/iliac DVT embolises far more often than isolated below-knee calf DVT (peroneal, posterior/anterior tibial and muscular veins). [Kabashneh 2020]', full: 'A proximal DVT in the popliteal, femoral or iliac veins is far more likely to embolise than a distal DVT below the knee confined to the calf veins (peroneal, posterior, anterior tibial and muscular veins) without a proximal component' },
        'A significant number of patients with DVT continue to have leg swelling and pain despite anticoagulation, and these patients are at risk of post-thrombotic syndrome [Akram 2023]'] }
    ],
    remember: [
      'Throbbing calf or thigh pain and swelling typically affect one leg.',
      'With DVT symptoms and chest pain or shortness of breath, the advice is to call 999 or go to A&E.'
    ],
    sources: [
      { t: 'DVT (deep vein thrombosis), www.nhs.uk (updated 2026-04-30). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' },
      { t: 'Pastori D, Cormaci VM, Marucci S et al. A Comprehensive Review of Risk Factors for Venous Thromboembolism: From Epidemiology to Pathophysiology. International Journal of Molecular Sciences. 2023. https://doi.org/10.3390/ijms24043169. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ijms24043169' },
      { t: 'Akram F, Fan BE, Tan CW et al. The clinical application of venous ultrasound in diagnosis and follow-up of lower extremity deep vein thrombosis (DVT): a case-based discussion. Thrombosis Journal. 2023. https://doi.org/10.1186/s12959-023-00550-y. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s12959-023-00550-y' },
      { t: 'Kabashneh S, Singh V, Alkassis S. A Comprehensive Literature Review on the Management of Distal Deep Vein Thrombosis. Cureus. 2020. https://doi.org/10.7759/cureus.8048. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.8048' }
    ],
    gaps: [
      { t: 'Clinical probability scoring, D-dimer thresholds and repeat ultrasound pathways' },
      { t: 'Anticoagulant choice, dose and duration' },
      { t: 'Prevention and management of post-thrombotic syndrome' }
    ]
  },
  // built:Deep vein thrombosis:end
  // built:Angina:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Angina': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers symptoms and triggers, reduced oxygen supply, urgent help, assessment and treatment aims. The gaps list formal diagnostic criteria, tests and treatment decisions outside the agreed statements.',
    idea: 'Angina typically involves a relative shortage of oxygen supply to the heart muscle and typically follows activity or physiological stress. Coronary heart disease is the usual cause, and inappropriate tightening of heart vessels can also cause angina.',
    steps: [
      { h: 'How angina feels', section: 'Presentation', rows: [2, 3, 4, 5], pts: [
        'Angina describes a feeling of pain or tightness, usually in the chest [NHS]',
        'The main symptom of angina is sudden pain in the chest, neck, shoulders, jaw or arms [NHS]',
        'Angina pain may feel like tightness, squeezing, pressure or a dull ache, and may make the person feel sick, breathless, dizzy or sweaty [NHS]',
        'Angina episodes are often triggered by exercise, stress, emotion or cold temperatures, although sometimes there is no obvious trigger [NHS]'] },
      { h: 'Why blood supply falls short', section: 'Pathophysiology', rows: [12, 20, 21, 22, 24], bridge: 'Angina typically reflects a relative shortage of oxygen supply to the heart muscle.', pts: [
        'Angina typically involves a relative deficiency of myocardial oxygen supply, meaning ischaemia, and typically follows activity or physiological stress [Ford 2020]',
        { t: 'Angina is low heart blood flow, usually from fatty narrowing/blockage in CHD. Inappropriate coronary tightening can cause vasospastic or microvascular angina. [NHS]', full: 'Angina happens when the heart does not receive enough blood, usually because coronary heart disease narrows or blocks its supplying vessels with fatty deposits, but it can also be caused by heart vessels tightening inappropriately, causing vasospastic or microvascular angina' },
        'Coronary vasospastic angina is characterised by transient, reversible coronary vasoconstriction that leads to myocardial ischaemia [Rehan 2022]',
        'Vasospastic angina can occur with or without atherosclerosis, affecting epicardial coronary arteries or the microvasculature [Rehan 2022]',
        'The variable clinical spectrum of vasospastic angina essentially includes transient, non-exertional, nitrate-responsive angina tending to occur at night or early in the morning [Rehan 2022]'] },
      { h: 'When chest symptoms need help', section: 'Management', rows: [8, 9], bridge: 'Diagnosed angina that worsens, comes more often, lasts longer or occurs at rest warrants help.', pts: [
        { t: 'Use NHS 111 (call/online) if chest pain or other angina symptoms come and go, or diagnosed angina worsens, is more frequent, lasts longer or happens at rest. [NHS]', full: 'People with chest pain or other angina symptoms that come and go, or diagnosed angina that is worse, more frequent, longer-lasting or occurs at rest, should get help from NHS 111 by calling 111 or using 111 online' }],
        flow: { cap: 'Emergency advice for chest symptoms', steps: [
          { ask: 'Do any of these emergency patterns apply?', paths: [{ if: 'Diagnosed angina with chest pain that does not stop after a few minutes of rest or angina medicine', then: 'Call 999 immediately' }, { if: 'Sudden, persistent chest pain or discomfort like squeezing, pressure, burning or indigestion', then: 'Call 999 immediately' }, { if: 'Pain spreading to either arm, neck, jaw, shoulder, stomach or back', then: 'Call 999 immediately' }, { if: 'Chest pain with sweating, sickness, lightheadedness or breathlessness', then: 'Call 999 immediately' }] },
          { t: 'These symptoms could be a heart attack needing immediate hospital treatment. Do not drive yourself to A&E. The 999 call-handler will advise what to do.' }], src: 'NHS' } },
      { h: 'How suspected angina is assessed', section: 'Investigations', rows: [10, 11], bridge: 'When a GP suspects angina, they refer the person to a heart specialist.', pts: [
        'If a GP thinks someone may have angina, they will be referred to a heart specialist, a cardiologist [NHS]',
        'Tests for angina may include blood tests, an ECG to check cardiac electrical activity, measurement of blood oxygen and scans such as an angiogram, MRI or CT [NHS]'] },
      { h: 'What treatment aims to do', section: 'Management', rows: [14, 15, 16, 17, 18], bridge: 'Treatment can address an attack, reduce the chance of attacks or help reduce heart attack or stroke risk.', pts: [
        { t: 'Angina drugs may include glyceryl trinitrate for attacks, e.g. beta blockers to cut attack risk or e.g. low-dose aspirin or statins to cut MI or stroke risk. [NHS]', full: 'People with angina may receive medicines to treat an attack with glyceryl trinitrate, reduce the chance of an attack with medicines such as beta blockers, or reduce stroke or heart-attack risk with medicines such as low-dose aspirin or statins' },
        'People with angina may sometimes be recommended surgery to increase blood flow to the heart, using coronary angioplasty or a coronary artery bypass [NHS]',
        'Angina means a higher risk of heart attack or stroke, making treatment and healthy lifestyle changes important to reduce that risk [NHS]',
        'With treatment, angina symptoms should improve over time and may eventually stop [NHS]',
        'If angina symptoms are well controlled, angina will not usually have a major impact on life, and most activities, including exercise and sex, can usually continue [NHS]'] }
    ],
    remember: [
      'Angina typically reflects a relative shortage of oxygen supply to the heart muscle and typically follows activity or physiological stress.',
      'In diagnosed angina, if chest pain does not stop after a few minutes of rest or angina medicine, call 999 immediately. Do not drive yourself to A&E.',
      'Angina means a higher risk of heart attack or stroke, so treatment and healthy lifestyle changes matter to reduce that risk.'
    ],
    predict: { q: 'Which vessel change characterises coronary vasospastic angina?', opts: ['Transient, reversible coronary tightening', 'Coronary narrowing or blockage by fatty deposits'], a: 0, step: 1, why: 'Transient, reversible coronary vasoconstriction leads to myocardial ischaemia in vasospastic angina.', rows: [12, 21] },
    explain: { q: 'What different purposes can medicines serve in angina?', check: ['Treat an attack with glyceryl trinitrate', 'Reduce the chance of attacks, for example with beta blockers', 'Reduce heart attack or stroke risk, for example with low-dose aspirin or statins'], rows: [14] },
    sources: [
      { t: 'Angina, www.nhs.uk (updated 2025-03-18). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/angina/' },
      { t: 'Ford TJ, Berry C. Angina: contemporary diagnosis and management. Heart. 2020. https://doi.org/10.1136/heartjnl-2018-314661. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1136/heartjnl-2018-314661' },
      { t: 'Rehan R, Weaver J, Yong A. Coronary Vasospastic Angina: A Review of the Pathogenesis, Diagnosis, and Management. Life. 2022. https://doi.org/10.3390/life12081124. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/life12081124' }
    ],
    gaps: [
      { t: 'Formal definitions and grading of stable and unstable angina and reliable distinctions from acute coronary syndromes or non-cardiac chest pain' },
      { t: 'How to choose and interpret coronary imaging and functional tests, including when obstructive disease is absent' },
      { t: 'Resting ECG interpretation and its limitations' },
      { t: 'Long-term prescribing, escalation and revascularisation criteria' },
      { t: 'Regional disease burden and options where access to assessment is limited' }
    ]
  },
  // built:Angina:end
  // built:Atrial fibrillation:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Atrial fibrillation': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and four open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what atrial fibrillation is, why it happens, how it shows and its patterns, tests, why it matters (clots and stroke), treatment, living with it, when to call 999, and what it looks like where rheumatic heart disease and Chagas disease are common. The open sources used did not cover how stroke risk is scored and which anticoagulant to choose, how to choose between rate and rhythm control, or the ECG features: they are listed at the end with where to read them.',
    idea: 'Atrial fibrillation is a heart rhythm problem in which the heartbeat is not steady, from a problem in the heart\'s electrical system. It sometimes causes no symptoms, but it significantly increases the risk of ischaemic stroke, so medicines may be given to control the rate and rhythm and to lower the risk of blood clots or stroke.',
    steps: [
      { h: 'What it is', section: 'Pathophysiology', rows: [2, 12, 17, 18, 19, 22], pts: [
        'Atrial fibrillation, also called afib or AF, is a heart rhythm problem in which the heartbeat is not steady [NHS]',
        'Atrial fibrillation results from a problem in the electrical system that makes the heart beat [NHS]',
        { t: 'Electrical and structural remodelling of atrial tissue is proposed to drive it, and fibrosis has been studied thoroughly and confirmed to play a significant role [Sagris 2021]', full: 'Several mechanisms involving electrical and structural remodelling of atrial tissue have been proposed to contribute to atrial fibrillation, and fibrosis has been studied thoroughly, confirming its significant role in this process' }],
        more: [
        'Fibrosis is a significant factor maintaining atrial fibrillation, and it has been proposed that increased fibroblasts or myofibroblasts and extracellular matrix in fibrotic tissue disrupt myocardial-bundle continuity and interfere with cardiomyocyte gap-junction formation, leading to conduction abnormalities, slower conduction and eventually unidirectional conduction blocks [Sagris 2021]',
        'Accumulating evidence links inflammation to the onset and maintenance of atrial fibrillation; inflammation contributes to structural and electrophysiological atrial remodelling that forms the basis for the disease [Sagris 2021]',
        'Atrial fibrosis has emerged as a significant pathophysiological component of atrial fibrillation, linked with recurrence, resistance to medication and complications [Sagris 2021]'] },
      { h: 'Why it happens', section: 'Pathophysiology', rows: [10, 13], bridge: 'It can come from another condition or a medicine, and some things make it more likely.', pts: [
        { t: 'Causes include high blood pressure, heart failure, mitral valve problems, Wolff-Parkinson-White syndrome, heart attack, chronic kidney disease, overactive thyroid, diabetes, sleep apnoea [NHS]', full: 'Atrial fibrillation can also be caused by another condition such as high blood pressure; heart failure, mitral valve problems or Wolff-Parkinson-White syndrome; a heart attack; chronic kidney disease; an overactive thyroid; diabetes; or sleep apnoea' },
        'Atrial fibrillation can sometimes be caused by another health condition or medicine; in these cases, treating that condition or stopping the medicine can improve symptoms [NHS]'] },
      { h: 'How it shows', section: 'Presentation', rows: [3, 4, 5, 21], bridge: 'An unsteady beat may be felt, or not at all.', pts: [
        { t: 'Irregular pulse; pounding, racing, fluttering or skipped beats; heart rate over 100 beats per minute; tiredness; trouble exercising; chest pain or tightness; breathlessness, dizziness, faintness [NHS]', full: 'The main symptoms of atrial fibrillation include an irregular, unsteady pulse; a sudden pounding, racing, fluttering, skipping or missed heartbeat lasting a few seconds up to a few minutes; a heartbeat faster than 100 beats per minute; feeling very tired; difficulty exercising; chest pain or tightness; and breathlessness, lightheadedness, dizziness or feeling faint' },
        'Atrial fibrillation sometimes causes no symptoms and is discovered during a routine check-up or tests for something else [NHS]',
        { t: 'Paroxysmal: symptoms may start and stop on their own. Persistent: they stop after treatment. Permanent: over time they may always be present [NHS]', full: 'Symptoms of atrial fibrillation may start and stop on their own in paroxysmal atrial fibrillation or stop after treatment in persistent atrial fibrillation; over time, symptoms may always be present in permanent atrial fibrillation' },
        'In intermittent atrial fibrillation, symptoms and heart rhythm correlate poorly because symptoms are not specific and may result from coexisting comorbidities [Rienstra 2024]'],
        table: { cap: 'The three patterns', head: ['Pattern', 'Symptoms'], rows: [
          ['Paroxysmal', 'May start and stop on their own'],
          ['Persistent', 'Stop after treatment'],
          ['Permanent', 'Over time, may always be present']], src: 'NHS' } },
      { h: 'Tests', section: 'Investigations', rows: [6, 7], bridge: 'Tests check the heart rhythm and whether something else could be causing the symptoms.', pts: [
        'If a GP thinks a person could have atrial fibrillation, they will refer them to a heart specialist, who at the appointment will ask about symptoms and check the heart rate [NHS]',
        { t: 'Tests check the heart rhythm and whether something else is causing the symptoms: they may include an electrocardiogram, echocardiogram, chest X-ray and blood tests [NHS]', full: 'Testing for atrial fibrillation will check the heart rhythm and whether something else could be causing the symptoms; tests may include an electrocardiogram, echocardiogram, chest X-ray and blood tests' }] },
      { h: 'Why it matters', section: 'Complications', rows: [16, 20], bridge: 'Whatever its pattern, it significantly increases the risk of blood clots and ischaemic stroke.', pts: [
        { t: 'It significantly increases thromboembolic risk, including ischaemic stroke, whatever its pattern: untreated, stroke risk is five-fold, and one in every five strokes is linked to it [Rienstra 2024]', full: 'Atrial fibrillation significantly increases thromboembolic risk, including ischaemic stroke, regardless of its temporal pattern; without appropriate treatment, ischaemic stroke risk is increased five-fold, and one in every five strokes is linked to atrial fibrillation' },
        'Atrial fibrillation currently has no cure, but treatment should help manage symptoms and lower the risk of complications such as blood clots, stroke and heart failure [NHS]'] },
      { h: 'Treatment', section: 'Management', rows: [8, 9, 11], bridge: 'So treatment does two jobs: settle the heart and prevent clots.', pts: [
        'For atrial fibrillation, medicines may be given to control the rate and rhythm of the heart, such as beta blockers, and to lower the risk of blood clots or stroke, using anticoagulants [NHS]',
        { t: 'Other treatments: ablation (burning, freezing or electrical pulses destroy a section of heart), electrical cardioversion to reset the rhythm, or a pacemaker or implantable cardioverter defibrillator [NHS]', full: 'Other possible treatments for atrial fibrillation include ablation, using burning, freezing or high-energy electrical pulses to destroy a section of the heart; electrical cardioversion to reset the heart rhythm; and fitting a pacemaker or implantable cardioverter defibrillator' },
        { t: 'People should be able to continue most usual activities, exercise included, but should avoid intense exercise, try not to exercise during symptoms, and check with a doctor if unsure [NHS]', full: 'People with atrial fibrillation should be able to continue most usual activities, including exercise, but should avoid intense exercise, try not to exercise while having atrial fibrillation symptoms and check with their doctor if unsure what exercise they can do' }] },
      { h: 'When to call 999', section: 'Management', rows: [15], bridge: 'A fast or irregular beat with signs of a stroke or a struggling heart is an emergency.', pts: [
        { t: 'Call 999: fast or irregular heartbeat now with chest pain, breathlessness, fainting, severe headache, one-sided weakness, sight loss, confusion or trouble speaking. Do not drive to A&E [NHS]', full: 'The emergency advice on the NHS atrial fibrillation page is to call 999 if you currently have a fast or irregular heartbeat with chest pain, shortness of breath, sweating, feeling or being sick, fainting or dizziness or falling over, a severe headache, one-sided facial or body weakness or numbness, blurred vision or loss of sight, or confusion or difficulty speaking; do not drive yourself to A&E, and the person answering 999 will advise what to do' }] },
      { h: 'Elsewhere in the world', rows: [23, 24], bridge: 'Where rheumatic heart disease and Chagas disease are common, atrial fibrillation comes with them.', pts: [
        { t: 'In low-income regions where surgery is limited, atrial fibrillation is a major cause of illness and death in people with symptomatic rheumatic heart disease [Rwebembera 2022]', full: 'Symptomatic rheumatic heart disease is a burden in low-income regions where surgical treatment options are limited; atrial fibrillation is a major cause of morbidity and mortality in patients with rheumatic heart disease' },
        { t: 'In chronic Chagas cardiomyopathy (Chagas is endemic across continental Latin America), atrial fibrillation, apical aneurysms and hypercoagulability give more embolic events [Echeverría 2020]', full: 'Chagas disease is endemic to all continental Latin American countries; in chronic Chagas cardiomyopathy, the association of atrial fibrillation and apical aneurysms, along with a hypercoagulable state from T. cruzi infection, produces higher rates of embolic events than in heart failure of other causes' }] }
    ],
    remember: [
      'Atrial fibrillation is a heart rhythm problem in which the heartbeat is not steady.',
      'Without treatment it raises ischaemic stroke risk five-fold, whatever its pattern, and one in every five strokes is linked to it.',
      'Medicines may be given to control the rate and rhythm of the heart, such as beta blockers, and to lower the risk of blood clots or stroke, using anticoagulants.'
    ],
    predict: { q: 'Atrial fibrillation is found at a routine check-up in someone with no symptoms. Does it still matter?', opts: ['No: without symptoms it needs nothing', 'Yes: it increases the risk of ischaemic stroke whatever its pattern', 'Only if the heart rate is over 100', 'Only if it is permanent'], a: 1, step: 4, why: 'Atrial fibrillation sometimes causes no symptoms, but it significantly increases thromboembolic risk, including ischaemic stroke, regardless of its temporal pattern.', rows: [4, 20] },
    explain: { q: 'Explain why atrial fibrillation is treated even when it causes no symptoms.', check: ['It sometimes causes no symptoms', 'It increases thromboembolic risk, including ischaemic stroke, whatever its pattern', 'Untreated, stroke risk is five-fold', 'Anticoagulants lower the risk of blood clots or stroke'], rows: [4, 20, 8] },
    sources: [
      { t: 'Atrial fibrillation, www.nhs.uk (updated 2025-01-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/atrial-fibrillation/' },
      { t: 'Sagris M, Vardas EP, Theofilis P et al. Atrial Fibrillation: Pathogenesis, Predisposing Factors, and Genetics. International Journal of Molecular Sciences. 2021. https://doi.org/10.3390/ijms23010006. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ijms23010006' },
      { t: 'Rienstra M, Tzeis S, Bunting KV et al. Spotlight on the 2024 ESC/EACTS management of atrial fibrillation guidelines: 10 novel key aspects. Europace. 2024. https://doi.org/10.1093/europace/euae298. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1093/europace/euae298' },
      { t: 'Rwebembera J, Nascimento BR, Minja NW et al. Recent Advances in the Rheumatic Fever and Rheumatic Heart Disease Continuum. Pathogens. 2022. https://doi.org/10.3390/pathogens11020179. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/pathogens11020179' },
      { t: 'Echeverría LE, Marcus R, Novick G et al. WHF IASC Roadmap on Chagas Disease. Global Heart. 2020. https://doi.org/10.5334/gh.484. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.5334/gh.484' }
    ],
    gaps: [
      { t: 'How stroke risk is scored and which anticoagulant to choose', url: 'https://cks.nice.org.uk/topics/atrial-fibrillation/' },
      { t: 'Choosing between rate and rhythm control' },
      { t: 'ECG features of atrial fibrillation' }
    ]
  },
  // built:Atrial fibrillation:end
  // built:Heart failure:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Heart failure': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and six open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what heart failure means, its two main types, causes, symptoms, tests, treatment, living with it, when to get urgent help, and what it looks like in parts of Africa and Latin America. The open sources used did not cover the order to start medicines in reduced ejection fraction, the classes of symptom severity, BNP or NT-proBNP thresholds, or echocardiogram findings: they are listed at the end with where to read them.',
    idea: 'Heart failure means the heart cannot pump blood properly, not that it has stopped or is about to stop. It has types and stages: reduced ejection fraction is mainly systolic dysfunction and preserved ejection fraction mainly diastolic. There is no cure, but treatment and lifestyle changes can help control symptoms and keep heart failure stable for many years.',
    steps: [
      { h: 'What heart failure means', section: 'Pathophysiology', rows: [2, 9, 19, 20, 21], pts: [
        'Heart failure means the heart cannot pump blood properly, not that it has stopped or is about to stop; there is no cure, but treatment and lifestyle changes can help [NHS]',
        { t: 'Reduced ejection fraction: mainly systolic dysfunction, from direct damage to the heart such as an acute coronary syndrome, a cardiomyopathy or valve disease [Castiglione 2021]', full: 'Heart failure with reduced ejection fraction is predominantly characterised by systolic dysfunction secondary to direct cardiac damage such as an acute coronary syndrome, a cardiomyopathy or valve disease' },
        { t: 'Preserved ejection fraction: mainly diastolic dysfunction, often from damage due to obesity, chronic kidney disease or chronic obstructive pulmonary disease, or cardiac amyloidosis [Castiglione 2021]', full: 'Heart failure with preserved ejection fraction is predominantly characterised by diastolic dysfunction and often results from cardiac damage due to comorbidities such as obesity, chronic kidney disease or chronic obstructive pulmonary disease, or accumulation disorders such as cardiac amyloidosis' }],
        more: [
        'Although preserved-ejection-fraction heart failure likely has multifactorial pathophysiology, reduced-ejection-fraction heart failure has a central imbalance of cardiovascular neuroendocrine systems: sympathetic and renin–angiotensin–aldosterone activation is not adequately opposed by increased natriuretic-peptide release, promoting progressive chamber hypertrophy and dilatation that impair pumping, cause symptoms and increase susceptibility to arrhythmias and conduction disorders [Castiglione 2021]',
        'Heart failure has different types and stages, and after diagnosis the doctor will discuss the person\'s type and stage: type concerns why the heart pumps less well, while stage describes symptom severity [NHS]'],
        table: { cap: 'The two main types', head: ['Type', 'What mainly fails', 'Often from'], rows: [
          ['Reduced ejection fraction', 'Systolic function', 'Acute coronary syndrome, cardiomyopathy, valve disease'],
          ['Preserved ejection fraction', 'Diastolic function', 'Obesity, chronic kidney disease, chronic obstructive pulmonary disease, cardiac amyloidosis']], src: 'Castiglione 2021' } },
      { h: 'Why it happens', section: 'Pathophysiology', rows: [4, 5, 25], bridge: 'Both types start with something that damages or strains the heart.', pts: [
        'Heart failure can develop suddenly, for example after a heart attack or infection, or through long-term cardiac strain from conditions such as high blood pressure or coronary heart disease [NHS]',
        { t: 'Other possible causes: heart valve disease, cardiomyopathy, rhythm problems, chronic kidney disease, anaemia, haemochromatosis and thyroid problems [NHS]', full: 'Other possible causes of heart failure include heart valve disease, cardiomyopathy, rhythm problems, chronic kidney disease, anaemia, haemochromatosis causing too much iron in the blood, and thyroid problems' }],
        more: [
        'Renal disease in heart failure has complex mechanisms: heart failure can cause chronic kidney disease through increased venous pressure and low cardiac output causing renal hypoperfusion, inflammation and sympathetic activation; conversely, renal dysfunction may worsen heart failure through sodium and fluid retention, accelerated atherosclerosis, inflammation, anaemia, uraemic toxins and neurohormonal activation [Lam 2019]'] },
      { h: 'How it shows', section: 'Presentation', rows: [3, 23, 26], bridge: 'A heart that cannot keep up shows as breathlessness, tiredness and fluid building up.', pts: [
        { t: 'Breathless with everyday activity or lying down, weak, very tired or light-headed, swollen feet, ankles, legs or tummy, sudden weight gain, a cough at night, and frothy pink phlegm [NHS]', full: 'Symptoms of heart failure include feeling out of breath when doing everyday activities or lying down; being more out of breath than expected when doing physical activity; feeling weak, light-headed or very tired, particularly after moving or doing physical activity; feeling light-headed or dizzy; swelling in the feet, ankles, legs or tummy, or feeling bloated; sudden weight gain; coughing at night; and coughing up frothy pink phlegm' },
        { t: 'In older adults, less exercise tolerance may be ageing or another cause, other conditions can mimic heart failure, and preserved-ejection-fraction heart failure may present subtly [Upadhya 2019]', full: 'In older adults, reduced exercise tolerance may reflect normal physiological ageing or noncardiac causes, and comorbidities can mimic heart-failure signs and complicate diagnosis; older people with preserved-ejection-fraction heart failure may lack classic symptoms and have subtle presentations' },
        { t: 'It can be hard to diagnose early: low awareness, limited access to echocardiography, and breathlessness overlapping with chronic obstructive pulmonary disease, kidney disease, anaemia, diabetes [Lam 2019]', full: 'Even symptomatic heart failure can be difficult to diagnose and treat early because of poor public awareness and suboptimal nonspecialist diagnosis with potentially limited access to tests such as echocardiography; its variable presentation includes breathlessness and exercise intolerance overlapping with chronic obstructive pulmonary disease, chronic kidney disease, anaemia and diabetes' }] },
      { h: 'Tests', section: 'Investigations', rows: [7, 8, 22, 24], bridge: 'Tests check how well the heart and lungs are working.', pts: [
        'If a doctor suspects heart failure, they will arrange tests of how well the heart and lungs are working and refer the person to a cardiologist [NHS]',
        { t: 'Tests may include blood and urine tests, an ECG, a chest X-ray, echocardiogram or MRI, and peak flow or spirometry [NHS]', full: 'Tests for heart failure may include blood and urine samples, an ECG, scans such as chest X-ray or echocardiogram or MRI, and lung tests such as peak flow and spirometry; some tests may require going to hospital' },
        { t: 'BNP comes mainly from the ventricles under volume or pressure overload: BNP and NT-proBNP are normally very low and rise markedly in heart failure [Castiglione 2021]', full: 'BNP is produced primarily by ventricular cardiomyocytes in response to volume or pressure overload; circulating BNP and NT-proBNP are normally very low but increase significantly in heart failure as a mechanism to restore normal haemodynamics' },
        'Up to one-third of outpatients with preserved-ejection-fraction heart failure may have BNP below typical diagnostic thresholds, which can challenge using BNP to diagnose heart failure [Upadhya 2019]'] },
      { h: 'Treatment', section: 'Management', rows: [10, 11, 12, 13], bridge: 'Once the type and stage are known, treatment follows them.', pts: [
        { t: 'There is no cure yet: treatment eases symptoms and helps prevent worsening, and depends on the type, the stage and the person\'s overall health [NHS]', full: 'Heart failure currently has no cure, but treatment aims to ease symptoms and help prevent worsening, with the treatment depending on the type and stage of heart failure and the person\'s overall health' },
        { t: 'Medicines may remove fluid (diuretics such as furosemide), widen blood vessels (candesartan or enalapril), or slow the heart so it needs less oxygen (beta blockers) [NHS]', full: 'For heart failure symptoms, different medicines may be given to increase urination and reduce fluid build-up, such as the diuretic furosemide; widen blood vessels so the heart does less work pumping, such as candesartan or enalapril; and slow the heart so it needs less oxygen, such as beta blockers' },
        { t: 'Surgery may be needed to improve blood flow, repair or replace valves, or fit a pacemaker or implantable cardioverter defibrillator [NHS]', full: 'Surgery for heart failure may be needed to improve blood flow through blocked or damaged arteries, repair or replace damaged valves, or fit a pacemaker or implantable cardioverter defibrillator to control heart rate or correct an irregular heartbeat' },
        'In severe heart failure, people may be offered a left ventricular assist device to help the heart pump properly, or a heart transplant if treatments are not helping [NHS]'] },
      { h: 'Living with it', section: 'Management', rows: [14, 17, 18], bridge: 'Treatment does not end with medicines: rehabilitation and support keep people well for longer.', pts: [
        { t: 'Everyone diagnosed should be offered cardiac rehabilitation: exercise advice and programmes, lifestyle support and support groups, in hospital, clinics, the community or online [NHS]', full: 'Everyone diagnosed with heart failure should be offered cardiac rehabilitation; depending on their condition and local availability, it may include safe-exercise assessment and advice, classes or an individual exercise programme, lifestyle information and support such as healthy eating, and support groups sharing experiences; programmes may run in hospital, clinics or the community with in-person or online sessions' },
        'Although heart failure currently has no cure, treatment and lifestyle changes can help control symptoms and keep heart failure stable for many years [NHS]',
        { t: 'Referral should be made to a palliative or symptom-control team: it focuses on quality of life, comfort, practical needs and family support [NHS]', full: 'As part of heart failure treatment, referral should be made to a doctor-and-nurse palliative or symptom-control team; palliative care focuses on quality of life for anyone with a lifelong incurable illness and includes symptom management, comfort, practical needs such as home equipment, family support and end-of-life care if appropriate' }] },
      { h: 'When to get help', section: 'Management', rows: [15, 16], bridge: 'Some signs need an urgent GP appointment or NHS 111, and some need 999.', pts: [
        { t: 'Urgent GP appointment or NHS 111: breathless lying down or with everyday activity, coughing up frothy pink phlegm, or sudden weight gain [NHS]', full: 'The NHS urgent advice in heart failure is to request an urgent GP appointment or help from NHS 111 if breathlessness occurs lying down or during everyday activity, frothy pink phlegm is coughed up, or weight has suddenly increased; NHS 111 can be contacted by phone or online' },
        { t: 'Call 999: severe breathing difficulty, pale, blue or grey lips or skin, or someone who has passed out and is not responding normally. Do not drive yourself to A&E [NHS]', full: 'The NHS emergency advice for heart failure is to call 999 for severe breathing difficulty with gasping or choking or inability to speak, pale or blue or grey lips or skin that may be easier to see on palms or soles or gums in brown or black skin, or someone who has passed out and is not responding normally; do not drive yourself to A&E, and the person answering 999 will advise what to do' }],
        flow: { cap: 'Urgent or emergency', steps: [
          { ask: 'Severe breathing difficulty, pale, blue or grey lips or skin, or passed out and not responding normally?', paths: [{ if: 'Yes', then: 'Call 999. Do not drive yourself to A&E' }, { if: 'No' }] },
          { ask: 'Breathless lying down or with everyday activity, frothy pink phlegm, or sudden weight gain?', paths: [{ if: 'Yes', then: 'Urgent GP appointment or NHS 111' }] }], src: 'NHS' } },
      { h: 'Elsewhere in the world', rows: [28, 29], bridge: 'Where the causes are different, heart failure looks different too.', pts: [
        { t: 'Chagas disease is endemic across continental Latin America; chronic Chagas cardiomyopathy may bring sudden cardiac death, thromboembolism, syncope and heart failure [Echeverría 2020]', full: 'Chagas disease is endemic to all continental Latin American countries; patients with chronic Chagas cardiomyopathy may suffer sudden cardiac death, thromboembolic phenomena, syncope and congestive heart failure' },
        { t: 'Peripartum cardiomyopathy: systolic heart failure late in pregnancy or soon after, with no identifiable cause; Africans and African Americans seem at higher risk (estimates of 1:100 pregnancies) [Iorgoveanu 2021]', full: 'Peripartum cardiomyopathy is a form of idiopathic systolic heart failure occurring during the end of pregnancy or the early postpartum period without an identifiable cause; multiple studies have shown that Africans and African Americans seem to be at higher risk of developing it, with estimates of 1:100 pregnancies' }] }
    ],
    remember: [
      'Heart failure means the heart cannot pump blood properly, not that it has stopped.',
      'Reduced ejection fraction is mainly systolic dysfunction; preserved ejection fraction is mainly diastolic.',
      'Breathless lying down, frothy pink phlegm or sudden weight gain: urgent GP appointment or NHS 111. Severe breathing difficulty or blue lips: call 999.'
    ],
    predict: { q: 'Someone is told they have heart failure. What does that mean?', opts: ['Their heart has stopped for a moment', 'Their heart is about to stop', 'Their heart cannot pump blood properly', 'They have had a heart attack'], a: 2, step: 0, why: 'Heart failure means the heart cannot pump blood properly, not that it has stopped or is about to stop.', rows: [2] },
    explain: { q: 'Explain the difference between heart failure with reduced and with preserved ejection fraction.', check: ['Reduced: mainly systolic dysfunction', 'From direct damage such as an acute coronary syndrome, cardiomyopathy or valve disease', 'Preserved: mainly diastolic dysfunction', 'Often from comorbidities such as obesity, chronic kidney disease or chronic obstructive pulmonary disease'], rows: [19, 20] },
    sources: [
      { t: 'Heart failure, www.nhs.uk (updated 2026-06-26). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/heart-failure/' },
      { t: 'Castiglione V, Aimo A, Vergaro G et al. Biomarkers for the diagnosis and management of heart failure. Heart Failure Reviews. 2021. https://doi.org/10.1007/s10741-021-10105-w. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s10741-021-10105-w' },
      { t: 'Lam CSP, Chandramouli C, Ahooja V et al. SGLT ‐2 Inhibitors in Heart Failure: Current Management, Unmet Needs, and Therapeutic Prospects. Journal of the American Heart Association: Cardiovascular and Cerebrovascular Disease. 2019. https://doi.org/10.1161/JAHA.119.013389. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1161/JAHA.119.013389' },
      { t: 'Upadhya B, Kitzman DW. Heart failure with preserved ejection fraction: New approaches to diagnosis and management. Clinical Cardiology. 2019. https://doi.org/10.1002/clc.23321. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1002/clc.23321' },
      { t: 'Echeverría LE, Marcus R, Novick G et al. WHF IASC Roadmap on Chagas Disease. Global Heart. 2020. https://doi.org/10.5334/gh.484. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.5334/gh.484' },
      { t: 'Iorgoveanu C, Zaghloul A, Ashwath M. Peripartum cardiomyopathy: a review. Heart Failure Reviews. 2021. https://doi.org/10.1007/s10741-020-10061-x. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s10741-020-10061-x' }
    ],
    gaps: [
      { t: 'The order to start medicines in reduced ejection fraction', url: 'https://cks.nice.org.uk/topics/heart-failure-chronic/' },
      { t: 'Classes of symptom severity' },
      { t: 'BNP and NT-proBNP thresholds for referral' },
      { t: 'Echocardiogram findings' }
    ]
  },
  // built:Heart failure:end
  // built:Hypertension:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Hypertension': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and six open-access papers (five British and Irish Hypertension Society position statements and a Clinical Medicine review). Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers measuring and confirming blood pressure, causes, looking for damage, lifestyle, starting drugs, targets, resistant hypertension, emergencies and the groups that change the plan. The open sources used did not cover the stages of hypertension, which drug to start first and the steps after it, not combining an ACE inhibitor with an ARB, drug choice in diabetes and kidney disease, or blood tests after a drug change: they are listed at the end with where to read them.',
    idea: 'High blood pressure is common, usually silent, and the leading modifiable risk factor for premature illness and death from cardiovascular disease. Outside a hypertensive crisis, one raised reading is not a diagnosis: it is confirmed with home or ambulatory readings. Then: look for a cause where the clues point to one, know what untreated pressure damages, and bring it down, with lifestyle interventions for everyone and, in the BIHS position, a drug once out-of-office blood pressure stays at 135/85 mmHg or higher despite diet and lifestyle advice. Blood pressure above 180/120 mmHg needs an urgent assessment.',
    steps: [
      { h: 'What counts as high', section: 'Investigations', rows: [10, 11, 12, 44, 45], pts: [
        { t: 'One raised reading is not a diagnosis: blood pressure varies markedly, so diagnosis and treatment decisions should not be made on a single occasion, except in a hypertensive crisis [Kulkarni 2024]', full: 'A diagnosis of hypertension, and the management decisions that follow, should not be made on a single occasion, because blood pressure varies markedly within an individual; a hypertensive crisis is the exception' },
        'If blood pressure is raised, a diagnosis of hypertension should be confirmed by ambulatory or home blood pressure monitoring [Kulkarni 2024]',
        'High blood pressure does not usually cause any symptoms, and many people have it without realising [NHS]'],
        more: [
        'Rarely, high blood pressure can cause symptoms such as headaches, blurred vision and chest pain [NHS]',
        'For home blood pressure monitoring, people should be asked to record their blood pressure for 7 consecutive days, in both the morning and the evening, after appropriate training, taking 3 readings 1 minute apart each time and recording the mean of the second two [Faconti 2024]'] },
      { h: 'Measuring it properly', section: 'Investigations', rows: [5, 6, 8, 9], bridge: 'Taking a reading needs the right cuff, and a manual check if the pulse is irregular', pts: [
        { t: 'The cuff should be made for the monitor and sized for the person: bladder length 75 to 100% and width 35 to 50% of the arm circumference [Faconti 2024]', full: 'A blood pressure cuff should be one made for the monitor and sized for the person: the bladder length should be 75 to 100% of the arm circumference and its width 35 to 50% of the arm circumference' },
        { t: 'In atrial fibrillation and other abnormal rhythms, semi-automatic devices are unreliable, so blood pressure should be measured manually by auscultation [Faconti 2024]', full: 'Semi-automatic blood pressure devices are unreliable in people with abnormal heart rhythms, including bradycardia, frequent extrasystoles and atrial fibrillation; in these people blood pressure should be measured manually by auscultation' }],
        more: [
        'In people where there is a significant difference in blood pressure between the arms, the arm with the higher measurements should be used [Faconti 2024]',
        'Blood pressure can be affected by many factors, including ambient noise, low temperature, stress, a full bladder, recent exercise, and caffeine or tobacco taken within the last 30 minutes [Faconti 2024]'] },
      { h: 'When clinic and home disagree', section: 'Investigations', rows: [13, 14, 15, 16], bridge: 'Readings outside the clinic show two patterns a clinic reading hides', pts: [
        { t: 'White coat hypertension: high clinic blood pressure, normal home or ambulatory readings. It predicts sustained hypertension and cardiovascular disease [Kulkarni 2024]', full: 'White coat hypertension is a high office or clinic blood pressure with a normal ambulatory or home blood pressure; it is more common among women and predicts developing sustained hypertension and cardiovascular disease' },
        { t: 'Masked hypertension: normal clinic blood pressure, raised home or ambulatory readings. It is more common in men, smokers and people with a higher body mass index [Kulkarni 2024]', full: 'Masked hypertension is a normal office or clinic blood pressure with a raised ambulatory or home blood pressure; it is more common in men, smokers and people with a higher body mass index and systolic blood pressure' },
        'If masked hypertension is shown on ambulatory or home monitoring, treatment decisions should be based on out-of-office blood pressure targets [Kulkarni 2024]',
        'In people with diagnosed white-coat hypertension, out-of-office blood pressure measurements should always be used to evaluate treatment [Faconti 2025]'],
        table: { cap: 'Two patterns a clinic reading can hide', head: ['Pattern', 'Clinic', 'Home or ambulatory', 'Judge treatment by'], rows: [
          ['White coat hypertension', 'High', 'Normal', 'Out-of-office readings'],
          ['Masked hypertension', 'Normal', 'Raised', 'Out-of-office targets']], src: 'Kulkarni 2024; Faconti 2025' } },
      { h: 'Why it happens', section: 'Pathophysiology', rows: [19, 21, 22, 24, 43], bridge: 'Most cases have no single treatable cause; several risk factors raise the chance', pts: [
        { t: 'Primary (essential) hypertension is the most common form of hypertension: no specific cause that can be treated, thought to come from genes, environment and age-related stiffening of the blood vessels [Clark 2026]', full: 'Primary (essential) hypertension is the most common form of hypertension; it has no specific, identifiable underlying cause that can be treated, and its pathophysiology is not fully understood but is thought to come from a complex interplay of genetic predisposition, environmental influences and age-related stiffening of the blood vessels' },
        { t: 'Risk rises with older age, a family history, a Black African, Black Caribbean or South Asian background, a salty diet, being overweight, smoking, too much alcohol and long-term stress [NHS]', full: 'The chance of having high blood pressure is increased by older age, having close relatives with high blood pressure, a Black African, Black Caribbean or South Asian ethnic background, an unhealthy diet (especially one high in salt), being overweight, smoking, drinking too much alcohol and feeling stressed over a long period' },
        'An estimated 30% of adults in the UK have hypertension, and at least a third of them do not reach the recommended blood pressure targets despite treatment [Faconti 2024]',
        'In England, the reported prevalence of hypertension was 23% in the least deprived areas, rising to 40% in the most deprived areas [Kulkarni 2024]'],
        more: [
        'The pathophysiology of resistant hypertension is complex: inherited and environmental factors are both likely to contribute to salt and water retention, which in turn contributes to volume expansion, raised peripheral resistance and increased arterial stiffness, through the interplay of neurohormonal factors including raised aldosterone, vasopressin and sympathetic activity [Faconti 2024]'] },
      { h: 'Looking for a cause', section: 'Investigations', rows: [20, 26, 27, 29, 30, 31, 32, 33, 34, 36, 37, 38, 39, 40], bridge: 'A minority have a cause that can be found, and some clues point to it', pts: [
        { t: 'Secondary hypertension has an identifiable cause and accounts for 5 to 10% of cases [Clark 2026]', full: 'Secondary hypertension has an identifiable underlying cause or precipitating factor; it accounts for 5 to 10% of cases and may be suggested by abnormal findings when assessing for target organ damage, or by specific clinical features including characteristic symptoms, signs or demographic factors' },
        { t: 'Screen for a secondary cause in resistant, early-onset (before 40), sudden-onset or rapidly worsening, or severe (180/120 mmHg or higher) hypertension; with hypokalaemia on initial renal function testing; with target organ damage out of proportion to the degree or duration of hypertension; or with specific clinical clues (listed in the full wording) [Clark 2026]', full: 'The indications to screen for secondary causes of hypertension are resistant hypertension; early-onset hypertension (before the age of 40); sudden-onset or rapidly worsening hypertension; severe hypertension (180/120 mmHg or higher); hypokalaemia on initial renal function testing; target organ damage out of proportion to the degree or duration of hypertension; and specific clinical clues such as episodic headache and palpitations, renal asymmetry, abdominal bruits or features of endocrine disease' },
        { t: 'About a third of people with apparent resistant hypertension have a secondary cause, most often kidney disease or primary hyperaldosteronism [Faconti 2024]', full: 'Secondary hypertension is common in people with apparent resistant hypertension, affecting about a third depending on the definition and clinical setting; renal diseases and primary hyperaldosteronism are the most common causes' }],
        more: [
        'Screening for primary aldosteronism, the most common endocrine cause of secondary hypertension (prevalence 2 to 6% among people with hypertension), involves measuring the plasma aldosterone-renin ratio, and hypokalaemia should be corrected before testing [Clark 2026]',
        'Obstructive sleep apnoea is a leading yet underdiagnosed cause of secondary hypertension; it causes night-time blood pressure spikes and sustained daytime hypertension through sympathetic nerve activation from interrupted breathing [Clark 2026]',
        'Phaeochromocytoma and paraganglioma, as causes of secondary hypertension, are suspected with paroxysmal or sustained hypertension, headaches, palpitations, hyperhidrosis, and non-cardiovascular symptoms such as weight loss or hypoglycaemia; the recommended investigations are plasma free or urinary fractionated metanephrines, with or without adrenal MRI or high-resolution CT, with or without functional imaging and/or a clonidine suppression test [Faconti 2024]',
        'Cushing syndrome, as a cause of secondary hypertension, is suspected with truncal obesity, striae, glucose intolerance and repeated infections; the recommended investigations are an overnight dexamethasone suppression test and a 24-hour urine free cortisol [Faconti 2024]',
        'Obstructive sleep apnoea, as a cause of secondary hypertension, is suspected with snoring, daytime sleepiness, a raised body mass index or neck circumference, and a non-dipping profile on 24-hour ambulatory blood pressure monitoring; the recommended investigations are validated questionnaires such as the Epworth Sleepiness Scale or the STOP-BANG score, and an overnight oxygen saturation monitor [Faconti 2024]',
        'Aortic coarctation, as a cause of secondary hypertension, is usually asymptomatic; signs may include radio-femoral delay and lower blood pressure in the lower limbs, and the recommended investigation is MR angiography or CT of the aorta [Faconti 2024]',
        'The British and Irish Hypertension Society (BIHS) criteria for routine referral include suspected secondary hypertension, including but not limited to hyperaldosteronism (for example with hypokalaemia); phaeochromocytoma (for example with palpitations, headache, flushing, a family history or a history of neurofibromatosis); and drug-induced hypertension (for example with a combined oral contraceptive pill or implant, hormone substitutes, steroids, NSAIDs, VEGF inhibitors, tyrosine kinase inhibitors, tricyclic antidepressants, SSNRIs, dexamphetamine or methylphenidate) [Lewis 2024]',
        'Therapeutic agents and other substances that may affect blood pressure include cocaine, stimulants often used for ADHD, narcolepsy and hypersomnias, decongestants, bronchodilators and antidepressants (sympathetic activation); NSAIDs, sex hormones such as the combined contraceptive pill, corticosteroids, liquorice and sodium-containing antacids (volume retention); VEGF inhibitors and calcineurin inhibitors (direct vasoconstriction); and erythrocyte stimulating agents, tyrosine kinase inhibitors and diet supplements such as ephedra, yohimbine and bitter orange (other mechanisms) [Faconti 2024]',
        'NSAIDs lower the efficacy of antihypertensive drugs, so in people with resistant hypertension they should be withdrawn if no longer needed, or the minimum dose used [Faconti 2024]',
        'Combined oral contraceptives have a well-recognised association with hypertension, with studies showing a dose-dependent relationship with oestrogen strength; this risk is not seen with progesterone-only pills [Faconti 2024]',
        'Contraceptive options for women with hypertension include non-hormonal options, progesterone-only pills and intra-uterine devices [Faconti 2024]'] },
      { h: 'What it damages, and looking for it', section: 'Complications', rows: [46, 47, 48, 49, 50, 82, 94, 95], bridge: 'Next, what raised pressure damages and the investigations the sources name', pts: [
        { t: 'Untreated, it strains the blood vessels, heart, brain, kidneys and eyes, raising the risk of heart disease, heart attacks, strokes, heart failure, kidney disease and vascular dementia [NHS]', full: 'Blood pressure that is too high puts extra strain on the blood vessels, heart and other organs such as the brain, kidneys and eyes; if not treated, it can increase the risk of serious conditions such as heart disease, heart attacks, strokes, heart failure, kidney disease and vascular dementia' },
        { t: 'High blood pressure is the leading modifiable risk factor for premature illness and death from cardiovascular disease worldwide [Faconti 2025]', full: 'High blood pressure is the leading modifiable risk factor for premature morbidity and mortality from cardiovascular disease worldwide, and contributes significantly to chronic kidney disease, heart failure and dementia' },
        { t: 'All adults with young-onset hypertension, investigations to consider: clinic and ambulatory or home blood pressure, ECG, echocardiogram, blood tests (listed in the full wording), fundoscopy, height, weight and waist, urine dipstick [Kulkarni 2024]', full: 'The investigations to consider for all adults with young-onset hypertension, to look for end-organ damage and assess cardiovascular risk, are clinic or office blood pressure; ambulatory or home blood pressure monitoring; an ECG; an echocardiogram (to assess end-organ damage and coarctation of the aorta); blood tests including creatinine, eGFR, total cholesterol, triglycerides, HDL, total cholesterol to HDL ratio, LDL, non-HDL cholesterol, glucose, HbA1c and liver function; fundoscopy; height, weight and waist circumference; and an office dipstick urinalysis' },
        { t: 'Albuminuria and/or haematuria without a urinary tract infection may indicate renal parenchymal disease or end-organ damage and should be investigated further; for albuminuria, a formal albumin:creatinine ratio is more robust than a dipstick [Kulkarni 2024]', full: 'Albuminuria and/or haematuria in the absence of a urinary tract infection may indicate renal parenchymal disease or hypertension-associated end-organ damage and should be investigated further; a formal urinary albumin:creatinine ratio is recommended as a more robust measure of albuminuria than a dipstick' },
        { t: 'Fundoscopy should be performed in all patients presenting with severely raised blood pressure, with a slit lamp and pupil dilation if necessary: retinal changes are key to diagnosing malignant hypertension [Kulkarni 2022]', full: 'Retinal changes are key to the diagnosis of malignant hypertension, so fundoscopy should be performed in all patients presenting with severely raised blood pressure, with a slit lamp and pupil dilation if necessary' }],
        more: [
        'The BIHS simplified screening protocol to exclude secondary hypertension in all people with resistant hypertension, in non-specialist settings, is history, symptoms, physical examination and factors affecting adherence; a blood test including kidney function, liver enzymes, full blood count, calcium and TSH; a urine dipstick; an ECG; renal imaging, such as ultrasound, to detect renal scarring and other gross abnormalities; and excluding obstructive sleep apnoea [Faconti 2024]',
        'Prediction models for the 10-year risk of cardiovascular disease underestimate the risk in young people and give no information on lifetime risk [Kulkarni 2024]',
        'Because hypertension-mediated end-organ damage is not fully reversible, prompt identification and management of people with young-onset hypertension is important to reduce their increased lifetime risk of cardiovascular disease [Kulkarni 2024]'] },
      { h: 'Lifestyle, for everyone', section: 'Management', rows: [54, 56], bridge: 'Bringing it down starts with what the person can change', pts: [
        'Lifestyle interventions should be recommended for all individuals with hypertension; there is a consensus on this despite the uncertainties [Kulkarni 2024]',
        'A causal association between alcohol consumption and increased blood pressure has been established by randomised controlled trials and Mendelian randomisation studies [Faconti 2024]'] },
      { h: 'Starting a drug, and the target', section: 'Management', rows: [58, 62, 64, 69, 70], bridge: 'Alongside lifestyle, the next decision is when to add a drug', pts: [
        { t: 'BIHS recommends starting a drug, whatever the cardiovascular risk, after a confirmed diagnosis: a sustained out-of-office blood pressure of 135/85 mmHg or higher despite diet and lifestyle advice [Faconti 2025]', full: 'The British and Irish Hypertension Society (BIHS) recommends starting antihypertensive drug treatment, whatever the cardiovascular disease risk, after a confirmed diagnosis of hypertension (a sustained out-of-office blood pressure of 135/85 mmHg or higher despite diet and lifestyle advice)' },
        'There are lots of different medicines for high blood pressure, and the medicine recommended depends on things like how high the blood pressure is, the person\'s age and their ethnicity [NHS]',
        'Long-acting blood pressure drugs are strongly preferred, to minimise the impact of a missed dose and reduce blood pressure variability [Lewis 2024]'],
        more: [
        'In people who cannot tolerate standard doses of amlodipine because of ankle oedema, switching to a more lipophilic agent, such as lercanidipine or lacidipine, may be helpful [Faconti 2024]',
        'Low-dose thiazides have no placebo-controlled randomised trial evidence of mortality or morbidity benefit, and concerns have been raised about the risk of skin cancer with long-term use of hydrochlorothiazide, on which the MHRA has issued guidance for the UK; people need to be warned of the cancer risk and the need to avoid sun exposure, and hydrochlorothiazide should not be used in people with a history of skin cancer [Faconti 2024]'] },
      { h: 'When it won\'t come down', section: 'Management', rows: [65, 66, 73, 74, 75, 76, 77], bridge: 'If pressure stays above target on treatment, check the readings and adherence first, then optimise the drugs', pts: [
        { t: 'Resistant hypertension (BIHS): clinic 140/90 mmHg or higher with average daytime ambulatory or home blood pressure of 135/85 mmHg or higher, despite lifestyle measures and at least 3 drugs at optimal or maximum tolerated doses, with non-adherence and secondary causes excluded [Faconti 2024]', full: 'The British and Irish Hypertension Society (BIHS) defines resistant hypertension as uncontrolled clinic blood pressure (140/90 mmHg or higher) in people with confirmed raised out-of-office values (average daytime ambulatory or home blood pressure of 135/85 mmHg or higher) despite appropriate lifestyle measures and treatment with an optimal or maximum tolerated dose of at least 3 antihypertensive drugs, ideally including an ACE inhibitor or ARB, a calcium channel blocker and a thiazide-like diuretic, with both non-adherence to antihypertensive treatment and secondary causes of hypertension excluded' },
        { t: 'Pseudo-resistant hypertension commonly results from inaccurate measurement (an inaccurate device or wrong-sized cuff, the white-coat phenomenon, or marked brachial artery calcification); non-adherence is also a frequent cause [Faconti 2024]', full: 'Pseudo-resistant hypertension commonly results from inaccurate blood pressure measurement: causes include an inaccurate device or wrong-sized cuff, the white-coat phenomenon, or marked brachial artery calcification (the Osler phenomenon), which makes the brachial artery incompressible; non-adherence to antihypertensive therapy is also a frequent cause' },
        { t: 'Objective tests of drugs in blood or urine show non-adherence in around 50% of people with apparent resistant hypertension [Faconti 2024]', full: 'Studies using objective measures of drugs or their metabolites in blood or urine have consistently shown very high rates of non-adherence, around 50%, in people with apparent resistant hypertension' },
        'Steps 1 to 4 of the drug management of resistant hypertension are to ensure that the A + C + D regimen is optimised, in both the choice of agents and the dose [Faconti 2024]',
        { t: 'If blood pressure stays raised on optimal triple therapy, a fourth-line drug should be added; the PATHWAY-2 trial found spironolactone lowered it most [Faconti 2024]', full: 'If blood pressure remains raised despite optimal triple therapy, a fourth-line drug should be added; the classes available include alpha receptor antagonists, beta-blockers and mineralocorticoid receptor antagonists, and the PATHWAY-2 randomised controlled trial compared these three classes head to head and reported that spironolactone was the most effective at lowering blood pressure' }],
        more: [
        'Among treated adults with hypertension, the prevalence of resistant hypertension is reported as between 5% and 30%, but using the BIHS definition the estimated prevalence is more likely to be nearer 5 to 10% [Faconti 2024]',
        'If blood pressure remains above target after confirming the diagnosis of resistant hypertension, excluding pseudo-resistant hypertension and using drug and non-drug interventions, referral to a hypertension specialist should be considered [Faconti 2024]'] },
      { h: 'Severe and emergency', section: 'Management', rows: [78, 79, 83, 84, 85, 86, 88, 89, 90], bridge: 'Above 180/120 mmHg needs urgent assessment; how fast to lower it depends on organ damage', pts: [
        { t: 'Blood pressure above 180/120 mmHg needs an urgent assessment [Kulkarni 2024]', full: 'In cases of markedly raised blood pressure (above 180/120 mmHg), an urgent assessment is needed, and the recommendations in the BIHS guidance on the management of hypertensive crisis should be followed' },
        { t: 'Hypertensive emergency: raised blood pressure that, if sustained over hours, may lead to life-threatening organ damage, as in pulmonary oedema, encephalopathy, aortic dissection or intracerebral haemorrhage [Kulkarni 2022]', full: 'A hypertensive emergency is raised blood pressure which, if sustained over the next few hours, may lead to progressive life-threatening end-organ damage; it mainly includes conditions such as acute pulmonary oedema, hypertensive encephalopathy, acute renal failure, aortic dissection, intracerebral haemorrhage, severe pre-eclampsia or eclampsia, phaeochromocytoma crisis and acute coronary syndrome' },
        { t: 'Malignant hypertension: typically diastolic 120 mmHg or higher, with bilateral grade 3 or grade 4 hypertensive retinopathy [Kulkarni 2022]', full: 'Malignant hypertension is a distinct pathophysiological form of severe hypertension characterised by vascular damage from failure or loss of autoregulation of blood flow, usually in patients with chronic, uncontrolled hypertension; typically diastolic blood pressure is 120 mmHg or higher, and the clinical diagnosis requires concurrent bilateral grade 3 hypertensive retinopathy (flame or dot-shaped haemorrhages, cotton-wool spots, hard exudates and microaneurysms) or grade 4 hypertensive retinopathy (bilateral papilloedema), as defined by the Keith and Wagner classification' },
        { t: 'Severe hypertension without life-threatening damage: lowered over days to weeks rather than hours, by mouth rather than intravenously [Kulkarni 2022]', full: 'In patients with severe hypertension without life-threatening end-organ damage, blood pressure should be reduced over days to weeks rather than hours, and managed with oral rather than intravenous therapy' },
        { t: 'In chronic hypertension autoregulation is reset higher, so lowering blood pressure to low values can compromise blood flow to vital organs [Kulkarni 2022]', full: 'In chronic hypertension, cerebral autoregulation is shifted upwards, to higher mean arterial pressures, so organs cannot compensate for a sudden fall in pressure below the new lower limit of autoregulation, and in malignant hypertension autoregulation itself is impaired; this means that lowering blood pressure to low values can compromise blood flow to vital organs' }],
        more: [
        'For patients with hypertensive emergencies, who need immediate attention with management in most cases beginning in parallel with assessment, the choice of antihypertensive agents mainly includes labetalol (a combined alpha and beta blocker), which is commonly used first line, especially in hypertensive encephalopathy, intracerebral haemorrhage and aortic dissection, along with vasodilators [Kulkarni 2022]',
        'By far the safest management of uncomplicated malignant hypertension is oral rather than intravenous therapy, unless there is a co-existent emergency condition or hypertension multi-organ damage [Kulkarni 2022]',
        'The British and Irish Hypertension Society (BIHS) criteria for emergency or same-day referral include malignant (accelerated phase) hypertension, hypertensive crisis, and pre-eclampsia and severe hypertension in pregnancy [Lewis 2024]',
        'National and international guidelines advise that adult referrals to secondary care hypertension specialists are targeted at patients in whom further investigations are likely to change management; referral is recommended as an emergency or same-day referral when patients have raised blood pressure with life-threatening target-organ damage, and as a routine referral when patients have, for example, suspected secondary hypertension, resistant hypertension or complex polypharmacy [Lewis 2024]'] },
      { h: 'Groups that change the plan', section: 'Management', rows: [40, 80, 81, 93], bridge: 'Some people need the plan adjusted', pts: [
        { t: 'Adults diagnosed under 40 (young-onset hypertension) are recommended for review by a hypertension specialist, to exclude secondary causes and optimise treatment [Kulkarni 2024]', full: 'National and international hypertension guidelines recommend that adults with young-onset hypertension (aged under 40 at diagnosis) are reviewed by a hypertension specialist to exclude secondary causes of hypertension and optimise treatment' },
        { t: 'Young-onset hypertension, women of childbearing potential: discuss plans for future pregnancy and contraception use and, where appropriate, the potential harmful effects of ACE inhibitors and angiotensin II receptor antagonists in pregnancy; drugs routinely used in pregnancy are named in the full wording [Kulkarni 2024]', full: 'In the investigation and treatment of young-onset hypertension, among women of childbearing potential it is important to discuss plans for future pregnancy and contraception use and, where appropriate, the potential harmful effects of ACE inhibitors and angiotensin II receptor antagonists in pregnancy; an informed decision can then be made about whether drugs that can be routinely used during pregnancy (such as modified-release nifedipine, amlodipine or beta blockers) should be used in place of drugs that block the renin-angiotensin-aldosterone system' },
        'Contraceptive options for women with hypertension include non-hormonal options, progesterone-only pills and intra-uterine devices [Faconti 2024]'],
        more: [
        'Before making a routine referral for hypertension, clinicians should have confirmed that hypertension is present, by either ambulatory or home blood pressure monitoring [Lewis 2024]'] }
    ],
    remember: [
      'Outside a hypertensive crisis, a diagnosis is not made on a single occasion: it is confirmed by ambulatory or home monitoring.',
      'Screen for a secondary cause when hypertension starts before 40, is resistant, or comes with hypokalaemia or other clues. Lifestyle interventions are for everyone with hypertension.',
      'Blood pressure above 180/120 mmHg needs an urgent assessment, following the BIHS guidance on hypertensive crisis, because lowering blood pressure to low values can compromise blood flow to vital organs.'
    ],
    predict: { q: 'A clinic blood pressure reading is raised and there is no hypertensive crisis. What should come next?', opts: ['Start a blood pressure drug today', 'Confirm it with home or ambulatory readings', 'Refer to a specialist', 'Recheck it in a year'], a: 1, step: 0, why: 'Blood pressure varies markedly within a person, so a diagnosis should not be made on a single occasion, except in a hypertensive crisis: it should be confirmed by ambulatory or home monitoring.', rows: [10, 11] },
    explain: { q: 'Explain why, outside a hypertensive crisis, one raised clinic reading is not enough to diagnose hypertension, and what is done instead.', check: ['Blood pressure varies markedly within a person', 'A hypertensive crisis is the exception', 'The diagnosis should be confirmed by ambulatory or home monitoring', 'Clinic and home can disagree: white coat and masked hypertension'], rows: [10, 11, 13, 14] },
    sources: [
      { t: 'Kulkarni S, Faconti L, Partridge S et al. Investigation and management of young-onset hypertension: British and Irish hypertension society position statement. Journal of Human Hypertension. 2024. https://doi.org/10.1038/s41371-024-00922-5. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41371-024-00922-5' },
      { t: 'High blood pressure, www.nhs.uk (updated 2024-07-19). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-blood-pressure/' },
      { t: 'Faconti L, George J, Partridge S et al. Investigation and management of resistant hypertension: British and Irish Hypertension Society position statement. Journal of Human Hypertension. 2024. https://doi.org/10.1038/s41371-024-00983-6. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41371-024-00983-6' },
      { t: 'Faconti L, Tantirige N, Poulter NR et al. Call to action: British and Irish hypertension society position statement on blood pressure treatment thresholds and targets. Journal of Human Hypertension. 2025. https://doi.org/10.1038/s41371-025-01055-z. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41371-025-01055-z' },
      { t: 'Clark CE, George A. Secondary hypertension for the generalist: When do you refer to hypertension specialist clinics, and how do you screen for secondary hypertension?. Clinical Medicine. 2026. https://doi.org/10.1016/j.clinme.2026.100597. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1016/j.clinme.2026.100597' },
      { t: 'Lewis P, George J, Kapil V et al. Adult hypertension referral pathway and therapeutic management: British and Irish Hypertension Society position statement. Journal of Human Hypertension. 2024. https://doi.org/10.1038/s41371-023-00882-2. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41371-023-00882-2' },
      { t: 'Kulkarni S, Glover M, Kapil V et al. Management of hypertensive crisis: British and Irish Hypertension Society Position document. Journal of Human Hypertension. 2022. https://doi.org/10.1038/s41371-022-00776-9. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41371-022-00776-9' }
    ],
    gaps: [
      { t: 'The stages of hypertension', url: 'https://www.nice.org.uk/guidance/ng136' },
      { t: 'Which drug to start first, by age, ethnicity and diabetes, and the steps after it', url: 'https://www.nice.org.uk/guidance/ng136' },
      { t: 'Not combining an ACE inhibitor with an ARB', url: 'https://www.nice.org.uk/guidance/ng136' },
      { t: 'Drug choice in diabetes and chronic kidney disease', url: 'https://www.nice.org.uk/guidance/ng136' },
      { t: 'Blood tests after starting or changing a drug', url: 'https://www.nice.org.uk/guidance/ng136' }
    ]
  },
  // built:Hypertension:end
};
