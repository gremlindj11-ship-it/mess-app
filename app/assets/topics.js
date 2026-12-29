// The topic web behind Mess. Written for Mess, not the official GMC list. Name|also called|area|linked topics|drugs
const TOPIC_RAW = `Atrial fibrillation|AF,a fib,afib,a-fib|Cardiovascular|Stroke,Heart failure,Hyperthyroidism,Atrial flutter|Apixaban,Bisoprolol,Digoxin,Warfarin
Atrial flutter||Cardiovascular|Atrial fibrillation|Bisoprolol
Acute coronary syndrome|ACS,STEMI,NSTEMI,heart attack,myocardial infarction,MI|Cardiovascular|Angina,Heart failure,Hyperlipidaemia,Pericarditis|Aspirin,Ticagrelor,Atorvastatin,Ramipril,Bisoprolol
Angina|stable angina|Cardiovascular|Acute coronary syndrome,Hyperlipidaemia|Aspirin,GTN,Bisoprolol
Heart failure|CCF,LVF,HFrEF,HFpEF|Cardiovascular|Atrial fibrillation,Acute coronary syndrome,Hypertension,Aortic stenosis|Ramipril,Bisoprolol,Furosemide,Spironolactone
Hypertension|high blood pressure,HTN|Cardiovascular|Stroke,Chronic kidney disease,Heart failure,Pre-eclampsia|Amlodipine,Ramipril,Indapamide
Hyperlipidaemia|high cholesterol,dyslipidaemia|Cardiovascular|Acute coronary syndrome,Stroke|Atorvastatin
Aortic stenosis|AS|Cardiovascular|Heart failure|
Mitral regurgitation|MR|Cardiovascular|Heart failure,Infective endocarditis|
Infective endocarditis|endocarditis|Cardiovascular|Sepsis,Stroke|Amoxicillin,Gentamicin
Pericarditis||Cardiovascular|Acute coronary syndrome,Pulmonary embolism|Colchicine,Ibuprofen
Aortic dissection||Cardiovascular|Hypertension,Acute coronary syndrome|
Abdominal aortic aneurysm|AAA|Cardiovascular|Hypertension|
Peripheral arterial disease|PAD,claudication,limb ischaemia|Cardiovascular|Hyperlipidaemia,Diabetes type 2|Aspirin,Atorvastatin
Deep vein thrombosis|DVT|Cardiovascular|Pulmonary embolism|Apixaban,Enoxaparin
Pulmonary embolism|PE|Respiratory|Deep vein thrombosis,Pneumothorax|Apixaban,Enoxaparin
Asthma||Respiratory|COPD,Anaphylaxis|Salbutamol,Prednisolone
COPD|chronic obstructive pulmonary disease,emphysema|Respiratory|Pneumonia,Lung cancer,Asthma|Salbutamol,Tiotropium,Prednisolone,Amoxicillin
Pneumonia|CAP,HAP,chest infection,LRTI|Respiratory|Sepsis,COPD,Pulmonary embolism|Amoxicillin,Clarithromycin,Co-amoxiclav
Pneumothorax||Respiratory|Pulmonary embolism,COPD|
Lung cancer||Cancer|COPD,SIADH|
Tuberculosis|TB|Infection|Pneumonia,HIV|
Pulmonary fibrosis|IPF,interstitial lung disease,ILD|Respiratory|Rheumatoid arthritis|
Sarcoidosis|sarcoid|Respiratory|Pulmonary fibrosis,Tuberculosis|
Pleural effusion||Respiratory|Heart failure,Pneumonia,Lung cancer|Furosemide
Sleep apnoea|OSA|Respiratory|Hypertension|
Respiratory failure|type 1 respiratory failure,type 2 respiratory failure,hypoxaemic respiratory failure,hypercapnic respiratory failure|Respiratory|COPD,Pneumonia,Asthma,Pulmonary embolism,Sleep apnoea|
Gastroenteritis||Gastrointestinal (GI)|Coeliac disease|
GORD|reflux,gastro-oesophageal reflux|Gastrointestinal (GI)|Peptic ulcer,Oesophageal cancer|Omeprazole
Peptic ulcer|gastric ulcer,duodenal ulcer,PUD|Gastrointestinal (GI)|Upper GI bleed,GORD|Omeprazole,Amoxicillin,Clarithromycin
Upper GI bleed|haematemesis,melaena,UGIB|Gastrointestinal (GI)|Peptic ulcer,Varices,Cirrhosis|Omeprazole
Varices|variceal bleed|Gastrointestinal (GI)|Cirrhosis,Upper GI bleed|Terlipressin
Cirrhosis|chronic liver disease,ascites|Gastrointestinal (GI)|Varices,Alcohol misuse,Hepatitis|Spironolactone
Hepatitis|hep B,hep C,viral hepatitis|Infection|Cirrhosis|
Acute pancreatitis|pancreatitis|Gastrointestinal (GI)|Gallstones,Alcohol misuse|
Gallstones|biliary colic,cholelithiasis|Surgery|Cholecystitis,Acute pancreatitis|
Cholecystitis||Surgery|Gallstones,Cholangitis|Co-amoxiclav
Cholangitis|ascending cholangitis|Surgery|Gallstones,Sepsis|
Appendicitis||Surgery|Ectopic pregnancy,Gastroenteritis|
Bowel obstruction|SBO,LBO|Surgery|Hernia,Colorectal cancer|
Hernia|inguinal hernia,femoral hernia|Surgery|Bowel obstruction|
Diverticulitis|diverticular disease|Surgery|Colorectal cancer|Co-amoxiclav
Colorectal cancer|bowel cancer,colon cancer|Cancer|Iron deficiency anaemia,Bowel obstruction,Inflammatory bowel disease|
Inflammatory bowel disease|IBD,Crohn's,Crohn,ulcerative colitis,UC|Gastrointestinal (GI)|Colorectal cancer,Coeliac disease|Prednisolone,Mesalazine
Irritable bowel syndrome|IBS|Gastrointestinal (GI)|Coeliac disease,Inflammatory bowel disease|
Coeliac disease|coeliac|Gastrointestinal (GI)|Iron deficiency anaemia,Irritable bowel syndrome|
Oesophageal cancer||Cancer|GORD|
Pancreatic cancer||Cancer|Diabetes type 2|
Haemorrhoids|piles|Surgery|Colorectal cancer|
Acute kidney injury|AKI|Renal and urology|Chronic kidney disease,Hyperkalaemia,Sepsis|
Chronic kidney disease|CKD|Renal and urology|Hypertension,Diabetes type 2,Anaemia|Ramipril
Hyperkalaemia|high potassium|Renal and urology|Acute kidney injury,Chronic kidney disease|Calcium gluconate,Insulin,Salbutamol
Hyponatraemia|low sodium|Renal and urology|SIADH,Heart failure|
Urinary tract infection|UTI,pyelonephritis,cystitis|Renal and urology|Sepsis,Kidney stones|Nitrofurantoin,Trimethoprim
Kidney stones|renal colic,ureteric stone|Renal and urology|Urinary tract infection|Diclofenac
Benign prostatic hyperplasia|BPH,LUTS|Renal and urology|Prostate cancer,Urinary retention|Tamsulosin
Urinary retention||Renal and urology|Benign prostatic hyperplasia,Acute kidney injury|
Prostate cancer||Cancer|Benign prostatic hyperplasia|
Bladder cancer||Cancer|Urinary tract infection|
Testicular torsion||Surgery|Testicular cancer|
Testicular cancer||Cancer|Testicular torsion|
Nephrotic syndrome||Renal and urology|Chronic kidney disease|Furosemide
Diabetes type 1|T1DM,type 1 diabetes,T1D|Endocrine, diabetes and metabolic|Diabetic ketoacidosis,Hypoglycaemia,Coeliac disease|Insulin
Diabetes type 2|T2DM,type 2 diabetes,T2D|Endocrine, diabetes and metabolic|Hyperosmolar state,Chronic kidney disease,Hypoglycaemia|Metformin,Insulin,Gliclazide
Diabetic ketoacidosis|DKA|Endocrine, diabetes and metabolic|Diabetes type 1,Hyperkalaemia|Insulin
Hyperosmolar state|HHS|Endocrine, diabetes and metabolic|Diabetes type 2|Insulin
Hypoglycaemia|hypo|Endocrine, diabetes and metabolic|Diabetes type 1|Insulin
Hypothyroidism|underactive thyroid,Hashimoto's|Endocrine, diabetes and metabolic|Hyperthyroidism|Levothyroxine
Hyperthyroidism|overactive thyroid,thyrotoxicosis,Graves|Endocrine, diabetes and metabolic|Atrial fibrillation,Hypothyroidism|Carbimazole,Propranolol
Addison's disease|adrenal insufficiency,Addison|Endocrine, diabetes and metabolic|Hyponatraemia,Hyperkalaemia|Hydrocortisone
Cushing's syndrome|Cushing|Endocrine, diabetes and metabolic|Hypertension,Diabetes type 2|
Hypercalcaemia|high calcium|Endocrine, diabetes and metabolic|Multiple myeloma,Hyperparathyroidism|Zoledronic acid
Hyperparathyroidism||Endocrine, diabetes and metabolic|Hypercalcaemia,Kidney stones|
SIADH||Endocrine, diabetes and metabolic|Hyponatraemia,Lung cancer|
Stroke|CVA,ischaemic stroke,haemorrhagic stroke|Neurosciences|Atrial fibrillation,Transient ischaemic attack,Hypertension|Aspirin,Clopidogrel,Alteplase
Transient ischaemic attack|TIA|Neurosciences|Stroke,Atrial fibrillation|Aspirin,Clopidogrel
Subarachnoid haemorrhage|SAH,thunderclap|Neurosciences|Hypertension|Nimodipine
Subdural haematoma|subdural|Neurosciences|Stroke,Dementia|
Meningitis|meningococcal|Infection|Sepsis,Subarachnoid haemorrhage|Ceftriaxone,Aciclovir
Migraine||Neurosciences|Subarachnoid haemorrhage|Sumatriptan,Propranolol
Epilepsy|seizure,status epilepticus|Neurosciences|Febrile seizure|Levetiracetam,Lamotrigine,Sodium valproate,Lorazepam
Parkinson's disease|Parkinson|Neurosciences|Dementia|Levodopa
Multiple sclerosis|MS|Neurosciences|Optic neuritis|
Motor neurone disease|MND|Neurosciences||
Myasthenia gravis||Neurosciences||
Guillain-Barre syndrome|GBS,Guillain Barre|Neurosciences||
Spinal cord compression|cauda equina|Neurosciences|Prostate cancer,Back pain|Dexamethasone
Dementia|Alzheimer's,vascular dementia,Lewy body|Medicine of the older adult|Delirium,Parkinson's disease|Donepezil
Delirium|acute confusion|Medicine of the older adult|Dementia,Urinary tract infection,Pneumonia|
Falls||Medicine of the older adult|Osteoporosis,Hip fracture|
Osteoporosis||Musculoskeletal|Hip fracture,Falls|Alendronic acid
Hip fracture|neck of femur,NOF|Musculoskeletal|Falls,Osteoporosis|
Back pain|sciatica|Musculoskeletal|Spinal cord compression|
Rheumatoid arthritis|RA|Musculoskeletal|Osteoarthritis,Pulmonary fibrosis|Methotrexate,Prednisolone
Osteoarthritis|OA|Musculoskeletal|Rheumatoid arthritis|Paracetamol,Ibuprofen
Gout|pseudogout|Musculoskeletal|Septic arthritis,Chronic kidney disease|Colchicine,Allopurinol
Septic arthritis||Musculoskeletal|Gout,Sepsis|Flucloxacillin
Ankylosing spondylitis|axial spondyloarthritis|Musculoskeletal|Inflammatory bowel disease|
Systemic lupus erythematosus|SLE,lupus|Musculoskeletal|Nephrotic syndrome|Hydroxychloroquine
Polymyalgia rheumatica|PMR|Musculoskeletal|Giant cell arteritis|Prednisolone
Giant cell arteritis|GCA,temporal arteritis|Musculoskeletal|Polymyalgia rheumatica|Prednisolone
Compartment syndrome||Musculoskeletal||
Anaemia||Clinical haematology|Iron deficiency anaemia,Chronic kidney disease,B12 deficiency|
Iron deficiency anaemia|IDA|Clinical haematology|Colorectal cancer,Coeliac disease|Ferrous sulfate
B12 deficiency|pernicious anaemia|Clinical haematology|Anaemia|Hydroxocobalamin
Sickle cell disease|sickle cell|Clinical haematology||
Lymphoma|Hodgkin|Cancer||
Leukaemia|AML,CLL,ALL,CML|Cancer|Neutropenic sepsis|
Multiple myeloma|myeloma|Cancer|Hypercalcaemia,Chronic kidney disease|
Neutropenic sepsis||Cancer|Sepsis,Leukaemia|Piperacillin-tazobactam
Breast cancer||Cancer||
Sepsis|septic,septic shock|Acute and emergency|Pneumonia,Urinary tract infection,Meningitis,Acute kidney injury|Co-amoxiclav,Piperacillin-tazobactam
Anaphylaxis||Acute and emergency|Asthma|Adrenaline
Shock|hypovolaemia,hypovolaemic|Acute and emergency|Sepsis,Upper GI bleed|
Overdose|paracetamol overdose,poisoning|Acute and emergency|Depression|Acetylcysteine
Cardiac arrest|ALS,resus|Acute and emergency|Hyperkalaemia,Acute coronary syndrome|Adrenaline,Amiodarone
Alcohol misuse|alcohol dependence,Wernicke|Mental health|Cirrhosis,Acute pancreatitis,Delirium|Chlordiazepoxide,Thiamine
Depression|low mood,depressive|Mental health|Self-harm,Bipolar disorder,Anxiety|Sertraline,Mirtazapine
Anxiety|GAD,panic disorder|Mental health|Depression|Sertraline
Bipolar disorder|bipolar,mania|Mental health|Depression,Schizophrenia|Lithium,Olanzapine
Schizophrenia|psychosis|Mental health|Bipolar disorder|Olanzapine,Clozapine
Self-harm|suicide risk,suicidal|Mental health|Depression,Overdose|
Eating disorders|anorexia,bulimia|Mental health|Depression|
Pre-eclampsia|preeclampsia,eclampsia|Obstetrics and gynaecology|Hypertension|Labetalol,Magnesium sulfate,Aspirin
Ectopic pregnancy|ectopic|Obstetrics and gynaecology|Miscarriage,Appendicitis|Methotrexate
Miscarriage||Obstetrics and gynaecology|Ectopic pregnancy|
Gestational diabetes||Obstetrics and gynaecology|Diabetes type 2|Metformin,Insulin
Postpartum haemorrhage|PPH|Obstetrics and gynaecology|Shock|Oxytocin
Postnatal care|postnatal check,postpartum care,puerperium,6 to 8 week check|Obstetrics and gynaecology|Postpartum haemorrhage,Sepsis,Pre-eclampsia,Newborn baby check|
Endometriosis||Obstetrics and gynaecology|Pelvic inflammatory disease|
Pelvic inflammatory disease|PID|Sexual health|Ectopic pregnancy,Chlamydia|Doxycycline,Ceftriaxone
Polycystic ovary syndrome|PCOS,PMOS|Obstetrics and gynaecology|Diabetes type 2|Metformin
Ovarian cancer||Cancer||
Cervical cancer||Cancer||
Endometrial cancer||Cancer||
Menopause||Obstetrics and gynaecology|Osteoporosis|
Chlamydia||Sexual health|Pelvic inflammatory disease|Doxycycline
Gonorrhoea||Sexual health|Pelvic inflammatory disease|Ceftriaxone
HIV||Sexual health|Tuberculosis|
Bronchiolitis|RSV|Child health|Asthma|
Croup||Child health|Bronchiolitis|Dexamethasone
Febrile seizure|febrile convulsion|Child health|Epilepsy,Meningitis|Paracetamol
Kawasaki disease|Kawasaki|Child health||Aspirin
Intussusception||Child health|Appendicitis|
Pyloric stenosis||Child health||
Newborn baby check|newborn examination,NIPE,baby check,neonatal check|Child health|Postnatal care,Sepsis|
Otitis media||Ear, nose and throat||Amoxicillin
Tonsillitis|quinsy|Ear, nose and throat||Phenoxymethylpenicillin
Vertigo|BPPV,Meniere's|Ear, nose and throat||
Acute angle-closure glaucoma|glaucoma|Ophthalmology||Acetazolamide
Optic neuritis||Ophthalmology|Multiple sclerosis|
Retinal detachment||Ophthalmology||
Cataracts|cataract|Ophthalmology|Diabetes type 2|
Cellulitis||Dermatology|Sepsis|Flucloxacillin
Eczema|atopic dermatitis|Dermatology|Asthma|Hydrocortisone
Psoriasis||Dermatology||Methotrexate
Melanoma|skin cancer|Cancer||
Stevens-Johnson syndrome|SJS|Dermatology||
Basal cell carcinoma|BCC,rodent ulcer|Cancer|Squamous cell skin cancer,Melanoma|
Squamous cell skin cancer|cutaneous squamous cell carcinoma,cSCC,skin SCC|Cancer|Basal cell carcinoma,Melanoma|
Acne|acne vulgaris|Dermatology|Polycystic ovary syndrome|Doxycycline
Impetigo|school sores|Dermatology|Eczema,Cellulitis,Scabies|Flucloxacillin,Clarithromycin
Urticaria|hives,nettle rash|Dermatology|Anaphylaxis|Cetirizine,Fexofenadine
Scabies|itch mite|Dermatology|Impetigo,Eczema|
Conjunctivitis|pink eye|Ophthalmology|Uveitis,Acute angle-closure glaucoma,Periorbital cellulitis|Ceftriaxone,Aciclovir
Uveitis|iritis,anterior uveitis|Ophthalmology|Ankylosing spondylitis,Sarcoidosis,Inflammatory bowel disease,Conjunctivitis,Acute angle-closure glaucoma|Methotrexate,Prednisolone
Chronic glaucoma|primary open-angle glaucoma,open-angle glaucoma,POAG|Ophthalmology|Acute angle-closure glaucoma,Diabetic retinopathy,Macular degeneration|
Macular degeneration|age-related macular degeneration,AMD,ARMD|Ophthalmology|Cataracts,Retinal detachment,Chronic glaucoma,Diabetic retinopathy|
Diabetic retinopathy|diabetic eye disease,diabetic maculopathy|Ophthalmology|Diabetes type 1,Diabetes type 2,Hypertension,Macular degeneration,Retinal detachment|
Periorbital cellulitis|preseptal cellulitis,orbital cellulitis|Ophthalmology|Cellulitis,Conjunctivitis,Meningitis|Co-amoxiclav,Ceftriaxone
Malaria|falciparum malaria,vivax malaria|Infection|Meningitis,Encephalitis,Sepsis,Acute kidney injury|
Glandular fever|infectious mononucleosis,EBV,Epstein-Barr virus|Infection|Tonsillitis,Lymphoma,Hepatitis,HIV|Paracetamol
Chickenpox|varicella,varicella-zoster,VZV|Infection|Shingles,Sepsis,Pneumonia,Encephalitis|Aciclovir,Paracetamol
Shingles|herpes zoster,zoster,post-herpetic neuralgia,Ramsay Hunt syndrome|Infection|Chickenpox,HIV,Stroke,Encephalitis|Aciclovir,Prednisolone,Gabapentin,Pregabalin
Influenza|flu,seasonal flu,influenza A,influenza B|Infection|Pneumonia,COPD,Sepsis|Paracetamol
Measles|rubeola,morbilli|Infection|Pneumonia,Encephalitis,HIV|Paracetamol
Whooping cough|pertussis,Bordetella pertussis|Infection|Bronchiolitis,Croup,Asthma,Pneumonia|Clarithromycin
Encephalitis|viral encephalitis,herpes simplex encephalitis,HSV encephalitis,autoimmune encephalitis|Neurosciences|Meningitis,Epilepsy,Delirium,Measles,Shingles|Aciclovir
Necrotising fasciitis|necrotizing fasciitis,necrotising soft tissue infection,Fournier gangrene,flesh-eating disease|Acute and emergency|Cellulitis,Sepsis,Shock|Piperacillin-tazobactam
Osteomyelitis|bone infection,vertebral osteomyelitis,sequestrum|Musculoskeletal|Septic arthritis,Cellulitis,Diabetes type 2,Peripheral arterial disease,Back pain|Flucloxacillin
Syphilis|Treponema pallidum,chancre,neurosyphilis|Sexual health|HIV,Chlamydia,Gonorrhoea,Stroke|Doxycycline
Lyme disease|Lyme borreliosis,Borrelia burgdorferi,erythema migrans,neuroborreliosis|Infection|Meningitis,Cellulitis,Septic arthritis|Doxycycline
Placenta praevia|low-lying placenta,placenta previa,placenta accreta,antepartum haemorrhage|Obstetrics and gynaecology|Placental abruption,Miscarriage,Postpartum haemorrhage,Shock|
Placental abruption|abruptio placentae,concealed abruption|Obstetrics and gynaecology|Placenta praevia,Pre-eclampsia,Shock,Postpartum haemorrhage|
Cord prolapse|umbilical cord prolapse,cord presentation|Obstetrics and gynaecology|Placental abruption,Shoulder dystocia|
Obstetric cholestasis|intrahepatic cholestasis of pregnancy,itching in pregnancy|Obstetrics and gynaecology|Gallstones,Hepatitis,Postpartum haemorrhage,Pre-eclampsia|
Hyperemesis gravidarum|severe vomiting in pregnancy,morning sickness|Obstetrics and gynaecology|Deep vein thrombosis,Hyperthyroidism,Hyponatraemia|Thiamine,Enoxaparin
Shoulder dystocia|turtle sign,McRoberts manoeuvre,Erb's palsy|Obstetrics and gynaecology|Gestational diabetes,Postpartum haemorrhage,Cord prolapse|
Uterine fibroids|leiomyoma,myoma,fibroids|Obstetrics and gynaecology|Iron deficiency anaemia,Endometriosis,Endometrial cancer,Miscarriage|Ibuprofen
Ovarian torsion|adnexal torsion,twisted ovary,whirlpool sign|Obstetrics and gynaecology|Ectopic pregnancy,Appendicitis,Uterine fibroids,Pelvic inflammatory disease|
Pelvic organ prolapse|uterine prolapse,cystocele,rectocele,vaginal prolapse,pessary|Obstetrics and gynaecology|Uterine fibroids|
Contraception|birth control,combined pill,progestogen-only pill,IUD,IUS,emergency contraception|Sexual health|Deep vein thrombosis,Pulmonary embolism,Migraine,Breast cancer|
Bacterial vaginosis|BV,Gardnerella,clue cells|Sexual health|Pelvic inflammatory disease,Chlamydia,Gonorrhoea,HIV|
Genital herpes|HSV,herpes simplex,genital ulcers|Sexual health|Syphilis,HIV,Bacterial vaginosis|Aciclovir
Developmental dysplasia of the hip|DDH,congenital dislocation of the hip,hip dysplasia,clicky hip|Child health|Newborn baby check,Perthes disease,Slipped upper femoral epiphysis,Osteoarthritis|
Neonatal jaundice|newborn jaundice,jaundice in babies,neonatal hyperbilirubinaemia,kernicterus|Child health|Newborn baby check,Sepsis,Hypothyroidism,Postnatal care,Cystic fibrosis|
IgA vasculitis|Henoch-Schonlein purpura,Henoch-Schönlein purpura,HSP,IgAV|Child health|Meningitis,Intussusception,Nephrotic syndrome,Chronic kidney disease|Paracetamol,Prednisolone,Ramipril,Ibuprofen
Perthes disease|Perthes,Legg-Calve-Perthes disease,Legg-Calvé-Perthes disease|Child health|Slipped upper femoral epiphysis,Developmental dysplasia of the hip,Septic arthritis,Sickle cell disease,Osteoarthritis|Ibuprofen
Slipped upper femoral epiphysis|SUFE,SCFE,slipped capital femoral epiphysis|Child health|Perthes disease,Developmental dysplasia of the hip,Septic arthritis,Hypothyroidism,Osteoarthritis|
Epiglottitis|supraglottitis,acute epiglottitis|Child health|Croup,Tonsillitis,Sepsis,Meningitis,Respiratory failure|Ceftriaxone
Viral-induced wheeze|viral wheeze,episodic viral wheeze,preschool wheeze,VIW|Child health|Asthma,Bronchiolitis,Croup,Influenza|Salbutamol,Prednisolone,Beclometasone
Necrotising enterocolitis|NEC,necrotizing enterocolitis|Child health|Sepsis,Intussusception,Bowel obstruction,Cerebral palsy|
Cerebral palsy|CP,spastic diplegia,spastic hemiplegia|Child health|Epilepsy,Meningitis,Necrotising enterocolitis,Neonatal jaundice,Developmental dysplasia of the hip|Magnesium sulfate
Down's syndrome|Down syndrome,trisomy 21,T21|Child health|Hypothyroidism,Coeliac disease,Diabetes type 1,Dementia,Leukaemia|Levothyroxine
Cystic fibrosis|CF,mucoviscidosis|Respiratory|Asthma,Bronchiolitis,Pneumonia,Pneumothorax,Osteoporosis,Coeliac disease|
Hand foot and mouth disease|HFMD,coxsackie rash|Infection|Chickenpox,Meningitis,Encephalitis,Impetigo,Kawasaki disease|Paracetamol,Ibuprofen
ADHD|attention deficit hyperactivity disorder,attention deficit,hyperkinetic disorder|Mental health|Autism,Anxiety,Depression,Bipolar disorder,Emotionally unstable personality disorder|
Autism|ASD,autism spectrum disorder,autistic spectrum,Asperger's|Mental health|ADHD,Anxiety,Depression,Epilepsy,Eating disorders|
Emotionally unstable personality disorder|EUPD,borderline personality disorder,BPD|Mental health|Self-harm,Bipolar disorder,Depression,Post-traumatic stress disorder,Eating disorders,Alcohol misuse|
Postnatal depression|PND,postpartum depression,baby blues,perinatal depression,postpartum psychosis|Mental health|Depression,Postnatal care,Anxiety,Bipolar disorder,Obsessive-compulsive disorder|Sertraline
Alcohol withdrawal|delirium tremens,DTs,alcohol detox,withdrawal seizure,medically assisted withdrawal|Mental health|Alcohol misuse,Delirium,Epilepsy,Cirrhosis,Subdural haematoma,Hypoglycaemia|Chlordiazepoxide,Thiamine
Epistaxis|nosebleed,nose bleed,anterior epistaxis,posterior epistaxis,Kiesselbach's plexus,Little's area|Ear, nose and throat|Hypertension,Atrial fibrillation,Anaemia,Leukaemia|Warfarin,Apixaban,Aspirin,Clopidogrel
Meniere's disease|Ménière's disease,Meniere disease,endolymphatic hydrops,Ménière's syndrome|Ear, nose and throat|Vertigo,Migraine,Stroke|Gentamicin
Acoustic neuroma|vestibular schwannoma,acoustic schwannoma,cerebellopontine angle tumour,neurofibromatosis type 2,NF2|Ear, nose and throat|Meniere's disease,Vertigo|
Sinusitis|rhinosinusitis,sinus infection,acute sinusitis,chronic rhinosinusitis,nasal polyps|Ear, nose and throat|Periorbital cellulitis,Meningitis,Asthma,Migraine|Paracetamol,Ibuprofen
Bell's palsy|idiopathic facial palsy,facial nerve palsy,lower motor neurone facial weakness|Ear, nose and throat|Stroke,Shingles,Lyme disease,Otitis media,Multiple sclerosis|Prednisolone,Aciclovir
Obsessive-compulsive disorder|OCD,obsessions,compulsions|Mental health|Anxiety,Depression,Eating disorders,Schizophrenia,Postnatal depression|Sertraline
Post-traumatic stress disorder|PTSD,complex PTSD,CPTSD,post traumatic stress|Mental health|Anxiety,Depression,Alcohol misuse,Self-harm,Emotionally unstable personality disorder|Sertraline,Mirtazapine
Anal fissure|fissure in ano|Surgery|Constipation,Haemorrhoids,Perianal abscess,Inflammatory bowel disease|
Constipation|functional constipation,faecal impaction|Gastrointestinal (GI)|Anal fissure,Haemorrhoids,Bowel obstruction,Colorectal cancer|Macrogol,Senna
Hiatus hernia|hiatal hernia,paraoesophageal hernia|Gastrointestinal (GI)|GORD,Oesophageal cancer|Omeprazole
Gastric cancer|stomach cancer,gastric adenocarcinoma,linitis plastica|Cancer|Helicobacter pylori,Peptic ulcer,GORD,B12 deficiency|
Mesenteric ischaemia|bowel ischaemia,ischaemic bowel,mesenteric infarction|Surgery|Atrial fibrillation,Bowel obstruction,Volvulus|
Volvulus|sigmoid volvulus,caecal volvulus|Surgery|Bowel obstruction,Constipation,Mesenteric ischaemia|
Clostridioides difficile infection|C. difficile,C diff,CDI,Clostridium difficile,pseudomembranous colitis|Infection|Gastroenteritis,Sepsis,Inflammatory bowel disease|
Perianal abscess|anorectal abscess,ischiorectal abscess|Surgery|Anal fissure,Haemorrhoids,Inflammatory bowel disease,Diabetes type 2,Necrotising fasciitis|
Fatty liver disease|MASLD,NAFLD,non-alcoholic fatty liver disease,MASH,NASH,hepatic steatosis|Gastrointestinal (GI)|Cirrhosis,Diabetes type 2,Hyperlipidaemia,Hepatitis|Atorvastatin
Liver failure|acute liver failure,fulminant hepatitis,hepatic encephalopathy|Gastrointestinal (GI)|Hepatitis,Cirrhosis,Overdose|Acetylcysteine,Paracetamol
Chronic pancreatitis|pancreatic exocrine insufficiency,type 3c diabetes|Gastrointestinal (GI)|Acute pancreatitis,Pancreatic cancer,Alcohol misuse,Diabetes type 2|Paracetamol,Insulin
Helicobacter pylori|H. pylori,H pylori|Gastrointestinal (GI)|Peptic ulcer,Gastric cancer,Upper GI bleed,Iron deficiency anaemia|Omeprazole,Amoxicillin,Clarithromycin
Glomerulonephritis|nephritic syndrome,IgA nephropathy,Berger's disease,rapidly progressive glomerulonephritis,RPGN,post-streptococcal glomerulonephritis,Goodpasture's disease|Renal and urology|Nephrotic syndrome,Acute kidney injury,Chronic kidney disease,IgA vasculitis,Systemic lupus erythematosus,Infective endocarditis,Hypertension|Ramipril,Dapagliflozin,Prednisolone
Polycystic kidney disease|PKD,ADPKD,autosomal dominant polycystic kidney disease,polycystic kidneys,ARPKD|Renal and urology|Chronic kidney disease,Hypertension,Subarachnoid haemorrhage,Kidney stones,Urinary tract infection|Ramipril,Losartan,Paracetamol
Kidney cancer|renal cell carcinoma,RCC,renal cancer,clear cell carcinoma of the kidney|Cancer|Bladder cancer,Kidney stones,Urinary tract infection,Hypercalcaemia,Polycystic kidney disease,Chronic kidney disease|Zoledronic acid
Urinary incontinence|incontinence,stress incontinence,urge incontinence,urgency incontinence,overactive bladder,OAB,overflow incontinence|Renal and urology|Pelvic organ prolapse,Urinary tract infection,Urinary retention,Benign prostatic hyperplasia,Multiple sclerosis,Menopause|
Rhabdomyolysis|rhabdo,crush injury,crush syndrome,myoglobinuria|Acute and emergency|Acute kidney injury,Hyperkalaemia,Compartment syndrome,Falls,Overdose,Hyperlipidaemia|Atorvastatin,Clarithromycin
Epididymo-orchitis|epididymitis,orchitis,mumps orchitis,testicular infection|Renal and urology|Testicular torsion,Chlamydia,Gonorrhoea,Urinary tract infection,Testicular cancer,Benign prostatic hyperplasia|Ceftriaxone,Doxycycline,Amiodarone
Bronchiectasis|non-CF bronchiectasis,dilated airways|Respiratory|COPD,Asthma,Pneumonia,Tuberculosis,Rheumatoid arthritis|Salbutamol
Acute respiratory distress syndrome|ARDS,acute lung injury,shock lung,non-cardiogenic pulmonary oedema|Respiratory|Sepsis,Pneumonia,Acute pancreatitis,Heart failure|
Cardiomyopathy|hypertrophic cardiomyopathy,HCM,HOCM,dilated cardiomyopathy,restrictive cardiomyopathy,ARVC,takotsubo,peripartum cardiomyopathy|Cardiovascular|Heart failure,Atrial fibrillation,Aortic stenosis,Acute coronary syndrome,Stroke|Ramipril,Bisoprolol,Spironolactone,Warfarin
Myocarditis|inflammatory cardiomyopathy,myopericarditis,perimyocarditis,Lyme carditis|Cardiovascular|Acute coronary syndrome,Pericarditis,Heart failure,Cardiomyopathy,Lyme disease|Ibuprofen,Colchicine,Bisoprolol
Syncope|fainting,vasovagal syncope,reflex syncope,transient loss of consciousness,cardiac syncope|Cardiovascular|Epilepsy,Aortic stenosis,Cardiomyopathy,Heart block,Atrial fibrillation,Falls|
Heart block|atrioventricular block,AV block,complete heart block,third-degree heart block,Mobitz,Wenckebach|Cardiovascular|Acute coronary syndrome,Syncope,Lyme disease,Hyperkalaemia,Myocarditis|Digoxin,Bisoprolol
Brain tumours|brain tumour,brain cancer,glioblastoma,GBM,glioma,meningioma|Cancer|Epilepsy,Lung cancer,Acoustic neuroma,Migraine|Dexamethasone,Levetiracetam
Idiopathic intracranial hypertension|IIH,benign intracranial hypertension,pseudotumour cerebri|Neurosciences|Migraine,Brain tumours|Acetazolamide
Peripheral neuropathy|neuropathy,polyneuropathy,diabetic neuropathy,nerve damage|Neurosciences|Diabetes type 2,B12 deficiency,Guillain-Barre syndrome,Alcohol misuse|Pregabalin,Gabapentin,Metformin
Trigeminal neuralgia|tic douloureux,facial nerve pain,fifth nerve pain|Neurosciences|Multiple sclerosis,Shingles,Migraine,Acoustic neuroma|Lamotrigine,Gabapentin,Pregabalin
Huntington's disease|Huntington disease,Huntington's chorea|Neurosciences|Dementia,Parkinson's disease,Depression|Olanzapine,Sertraline
Immune thrombocytopenia|ITP,idiopathic thrombocytopenic purpura,immune thrombocytopenic purpura|Clinical haematology|Leukaemia,Lymphoma,HIV,Hepatitis,Systemic lupus erythematosus|Prednisolone,Dexamethasone
Disseminated intravascular coagulation|DIC|Clinical haematology|Sepsis,Placental abruption,Postpartum haemorrhage,Leukaemia,Immune thrombocytopenia|Enoxaparin
Haemophilia|haemophilia A,haemophilia B,factor VIII deficiency,factor IX deficiency|Clinical haematology|Compartment syndrome,Epistaxis,Disseminated intravascular coagulation|Ibuprofen,Aspirin,Diclofenac
Polycythaemia vera|polycythaemia,polycythaemia rubra vera,erythrocytosis|Clinical haematology|Deep vein thrombosis,Pulmonary embolism,Stroke,Gout,Leukaemia|Aspirin,Allopurinol
Haemochromatosis|hereditary haemochromatosis,iron overload|Gastrointestinal (GI)|Cirrhosis,Diabetes type 2,Heart failure,Osteoarthritis|
Phaeochromocytoma|pheochromocytoma,phaeo,paraganglioma,adrenal medulla tumour|Endocrine, diabetes and metabolic|Hypertension,Anxiety,Hyperthyroidism,Hyperparathyroidism|Propranolol,Bisoprolol,Labetalol
Acromegaly|gigantism,growth hormone excess|Endocrine, diabetes and metabolic|Diabetes type 2,Hypertension,Sleep apnoea,Osteoarthritis,Heart failure|
Hidradenitis suppurativa|acne inversa|Dermatology|Acne,Inflammatory bowel disease,Perianal abscess|Doxycycline,Clarithromycin
Seborrhoeic keratosis|seborrheic keratosis,seborrhoeic wart,basal cell papilloma,dermatosis papulosa nigra|Dermatology|Melanoma,Actinic keratosis,Basal cell carcinoma,Squamous cell skin cancer,Warts|
Warts|verruca,verrucas,plantar wart,common wart,genital warts,condylomata acuminata|Dermatology|Seborrhoeic keratosis,Actinic keratosis,Squamous cell skin cancer,Cervical cancer,Genital herpes|
Leg ulcers|venous leg ulcer,venous ulcer,arterial ulcer,chronic venous insufficiency,varicose ulcer|Dermatology|Peripheral arterial disease,Deep vein thrombosis,Cellulitis,Diabetes type 2,Pressure ulcers,Osteomyelitis|Paracetamol
Lichen planus|oral lichen planus,lichenoid drug eruption|Dermatology|Psoriasis,Eczema,Candidiasis,Fungal skin infection|Hydrocortisone,Prednisolone
Fungal skin infection|ringworm,tinea,tinea capitis,tinea corporis,athlete's foot,fungal nail infection,onychomycosis,kerion|Dermatology|Eczema,Psoriasis,Cellulitis,Candidiasis|
Contact dermatitis|irritant contact dermatitis,allergic contact dermatitis,occupational dermatitis|Dermatology|Eczema,Psoriasis,Fungal skin infection|Hydrocortisone
Rosacea|acne rosacea,rhinophyma,ocular rosacea|Dermatology|Acne,Contact dermatitis,Systemic lupus erythematosus|Doxycycline
Burns|burn,scald,scalds,thermal injury,inhalation injury,smoke inhalation|Dermatology|Sepsis,Shock,Cellulitis,Acute respiratory distress syndrome|Paracetamol,Ibuprofen,Morphine
Pressure ulcers|pressure sore,bed sore,bedsore,decubitus ulcer,pressure injury|Dermatology|Osteomyelitis,Sepsis,Cellulitis,Spinal cord compression,Leg ulcers|Morphine
Actinic keratosis|solar keratosis,actinic keratoses,field cancerisation,actinic cheilitis|Dermatology|Squamous cell skin cancer,Basal cell carcinoma,Melanoma,Seborrhoeic keratosis,Psoriasis|Diclofenac
Candidiasis|thrush,oral thrush,vaginal thrush,candidaemia,candidosis|Infection|HIV,Diabetes type 2,Bacterial vaginosis,Sepsis,Infective endocarditis|
Blepharitis|inflamed eyelids,eyelid inflammation|Ophthalmology|Conjunctivitis,Keratitis|Doxycycline
Keratitis|corneal ulcer,corneal infection,microbial keratitis|Ophthalmology|Corneal abrasion,Conjunctivitis,Uveitis,Acute angle-closure glaucoma,Blepharitis|Aciclovir
Corneal abrasion|scratched cornea,scratched eye|Ophthalmology|Keratitis,Conjunctivitis,Subconjunctival haemorrhage|Paracetamol,Ibuprofen
Central retinal artery occlusion|CRAO,retinal artery occlusion|Ophthalmology|Retinal vein occlusion,Giant cell arteritis,Stroke,Atrial fibrillation,Retinal detachment|Prednisolone,Aspirin,Clopidogrel,Alteplase
Retinal vein occlusion|RVO,CRVO,BRVO,central retinal vein occlusion,branch retinal vein occlusion|Ophthalmology|Central retinal artery occlusion,Hypertension,Chronic glaucoma,Diabetic retinopathy,Macular degeneration|
Subconjunctival haemorrhage|burst blood vessel in the eye|Ophthalmology|Conjunctivitis,Hypertension,Corneal abrasion,Immune thrombocytopenia|Aspirin,Warfarin,Apixaban
Otitis externa|swimmer's ear,outer ear infection,necrotising otitis externa,malignant otitis externa|Ear, nose and throat|Otitis media,Mastoiditis,Cholesteatoma,Eczema|Paracetamol,Ibuprofen
Mastoiditis|acute mastoiditis,mastoid infection|Ear, nose and throat|Otitis media,Otitis externa,Meningitis,Cholesteatoma|Ceftriaxone
Cholesteatoma||Ear, nose and throat|Otitis media,Mastoiditis,Otitis externa,Bell's palsy,Meningitis|
Labyrinthitis|vestibular neuritis,inner ear infection|Ear, nose and throat|Vertigo,Meniere's disease,Stroke,Acoustic neuroma|
Head and neck cancer|mouth cancer,oral cancer,throat cancer,laryngeal cancer,nasopharyngeal cancer|Cancer|Lung cancer,Oesophageal cancer,Lymphoma,Thyroid cancer|
Thyroid cancer|papillary thyroid cancer,medullary thyroid cancer,anaplastic thyroid cancer|Cancer|Hypothyroidism,Hyperthyroidism,Phaeochromocytoma,Head and neck cancer,Lymphoma|Levothyroxine
Hypopituitarism|pituitary failure,pituitary insufficiency,panhypopituitarism,Sheehan's syndrome,pituitary apoplexy|Endocrine, diabetes and metabolic|Addison's disease,Hypothyroidism,Prolactinoma,Diabetes insipidus,Brain tumours,Hyponatraemia,Postpartum haemorrhage|Hydrocortisone,Levothyroxine
Prolactinoma|prolactin-secreting pituitary adenoma,hyperprolactinaemia,pituitary adenoma|Endocrine, diabetes and metabolic|Hypopituitarism,Acromegaly,Hypothyroidism,Brain tumours|
Diabetes insipidus|arginine vasopressin deficiency,arginine vasopressin resistance,AVP deficiency,AVP resistance,AVP-D,AVP-R,cranial diabetes insipidus,nephrogenic diabetes insipidus|Endocrine, diabetes and metabolic|Hypopituitarism,Diabetes type 1,Diabetes type 2,Hypercalcaemia,Hyponatraemia,Bipolar disorder|Lithium
Primary aldosteronism|Conn's syndrome,hyperaldosteronism,primary hyperaldosteronism|Endocrine, diabetes and metabolic|Hypertension,Cushing's syndrome,Phaeochromocytoma|Spironolactone
Refeeding syndrome|refeeding,refeeding hypophosphataemia|Endocrine, diabetes and metabolic|Eating disorders,Alcohol misuse|Thiamine
Osteomalacia|vitamin D deficiency,rickets|Musculoskeletal|Osteoporosis,Coeliac disease,Chronic kidney disease,Hyperparathyroidism,Fibromyalgia|
Fibromyalgia|fibromyalgia syndrome,FMS,chronic widespread pain|Musculoskeletal|Rheumatoid arthritis,Polymyalgia rheumatica,Hypothyroidism,Depression,Irritable bowel syndrome|
Raynaud's phenomenon|Raynaud's,Raynaud's disease,Raynaud's syndrome,Raynaud phenomenon|Musculoskeletal|Systemic sclerosis,Systemic lupus erythematosus,Sjögren's syndrome,Peripheral arterial disease|
Systemic sclerosis|scleroderma,limited cutaneous systemic sclerosis,diffuse cutaneous systemic sclerosis,CREST syndrome|Musculoskeletal|Raynaud's phenomenon,Pulmonary fibrosis,GORD,Hypertension|Ramipril
Sjögren's syndrome|Sjogren's syndrome,Sjögren's disease,Sjogren's disease,Sjögren's,sicca syndrome|Musculoskeletal|Rheumatoid arthritis,Systemic lupus erythematosus,Lymphoma,Raynaud's phenomenon|Hydroxychloroquine
Myositis|polymyositis,dermatomyositis,inflammatory myopathy,idiopathic inflammatory myopathy|Musculoskeletal|Polymyalgia rheumatica,Pulmonary fibrosis,Lung cancer,Systemic sclerosis|Prednisolone,Methotrexate
Juvenile idiopathic arthritis|JIA,juvenile arthritis,juvenile rheumatoid arthritis,Still's disease|Musculoskeletal|Rheumatoid arthritis,Septic arthritis,Uveitis,Leukaemia,Perthes disease|Methotrexate,Ibuprofen
Undescended testicle|undescended testis,undescended testes,cryptorchidism,UDT|Child health|Newborn baby check,Testicular torsion,Testicular cancer,Prematurity|
Scarlet fever|scarlatina|Infection|Tonsillitis,Measles,Kawasaki disease|Paracetamol
Cow's milk allergy|CMPA,cow's milk protein allergy,milk allergy|Child health|Anaphylaxis,Eczema,GORD,Urticaria,Faltering growth|Adrenaline
Faltering growth|failure to thrive,FTT|Child health|Coeliac disease,Cystic fibrosis,Cow's milk allergy,GORD|
Prematurity|preterm birth,premature baby,respiratory distress syndrome,retinopathy of prematurity|Child health|Necrotising enterocolitis,Cerebral palsy,Neonatal jaundice,Pre-eclampsia,Multiple pregnancy|Magnesium sulfate
Biliary atresia||Child health|Neonatal jaundice,Newborn baby check,Cirrhosis,Faltering growth|
Fibroadenoma|phyllodes tumour,juvenile fibroadenoma|Surgery|Breast cancer,Mastitis|
Mastitis|breast abscess,breast infection,lactational mastitis|Obstetrics and gynaecology|Breast cancer,Postnatal care,Cellulitis,Fibroadenoma,Sepsis|Flucloxacillin,Paracetamol,Ibuprofen
Ovarian cyst|dermoid cyst,endometrioma,functional cyst|Obstetrics and gynaecology|Ovarian torsion,Ovarian cancer,Endometriosis,Ectopic pregnancy,Polycystic ovary syndrome|
Multiple pregnancy|twins,twin pregnancy,triplets,monochorionic twins,twin-twin transfusion syndrome,TTTS|Obstetrics and gynaecology|Pre-eclampsia,Postpartum haemorrhage,Prematurity,Placenta praevia,Placental abruption|Aspirin
Rhesus disease|haemolytic disease of the fetus and newborn,HDFN,haemolytic disease of the newborn,rhesus incompatibility|Obstetrics and gynaecology|Neonatal jaundice,Blood transfusion,Ectopic pregnancy,Miscarriage|
Chorioamnionitis|intra-amniotic infection,intrauterine infection,amnionitis|Obstetrics and gynaecology|Prematurity,Sepsis,Postpartum haemorrhage,Cerebral palsy,Necrotising enterocolitis|
Congenital heart disease|congenital heart defects,tetralogy of Fallot,transposition of the great arteries,coarctation of the aorta,ventricular septal defect,VSD,patent ductus arteriosus,hole in the heart|Child health|Newborn baby check,Down's syndrome,Heart failure,Infective endocarditis,Pulmonary hypertension,Brain abscess|Digoxin,Furosemide
Pulmonary hypertension|pulmonary arterial hypertension,PAH,cor pulmonale,CTEPH,chronic thromboembolic pulmonary hypertension|Respiratory|Heart failure,Pulmonary embolism,COPD,Pulmonary fibrosis,Congenital heart disease|Furosemide,Warfarin
Varicose veins|venous insufficiency,chronic venous disease,varicosities,saphenous varices,venous eczema|Surgery|Deep vein thrombosis,Peripheral arterial disease,Eczema|
Postural hypotension|orthostatic hypotension,postural drop,neurogenic orthostatic hypotension|Medicine of the older adult|Falls,Syncope,Parkinson's disease,Diabetes type 2,Peripheral neuropathy,Benign prostatic hyperplasia|Tamsulosin,Furosemide,Bisoprolol
Cerebral venous sinus thrombosis|CVST,CVT,cerebral venous thrombosis,cerebral vein thrombosis,dural sinus thrombosis,sagittal sinus thrombosis|Neurosciences|Deep vein thrombosis,Stroke,Subarachnoid haemorrhage,Idiopathic intracranial hypertension|Warfarin,Enoxaparin
Spinal cord injury|SCI,traumatic spinal cord injury,cord transection,spinal shock,neurogenic shock,autonomic dysreflexia|Acute and emergency|Spinal cord compression,Pulmonary embolism,Shock,Urinary retention|Gabapentin,Enoxaparin
Neuroleptic malignant syndrome|NMS,antipsychotic malignant syndrome|Acute and emergency|Serotonin syndrome,Schizophrenia,Rhabdomyolysis,Acute kidney injury,Parkinson's disease|Olanzapine,Clozapine,Lorazepam,Levodopa
Serotonin syndrome|serotonin toxicity,serotonergic toxicity|Acute and emergency|Neuroleptic malignant syndrome,Depression,Rhabdomyolysis,Delirium|Sertraline,Tramadol,Lorazepam,Olanzapine
Essential tremor|familial tremor,benign essential tremor|Neurosciences|Parkinson's disease,Hyperthyroidism,Asthma|Propranolol,Gabapentin
Carbon monoxide poisoning|CO poisoning,carboxyhaemoglobin|Acute and emergency|Migraine,Dementia,Acute coronary syndrome|
Superior vena cava obstruction|SVCO,SVC obstruction,superior vena cava syndrome,SVCS,Pemberton's sign|Acute and emergency|Lung cancer,Lymphoma,Deep vein thrombosis,Cerebral venous sinus thrombosis|Dexamethasone,Enoxaparin
Brain abscess|cerebral abscess,intracranial abscess,otogenic brain abscess|Neurosciences|Meningitis,Otitis media,Sinusitis,Epilepsy,Congenital heart disease|Ceftriaxone,Dexamethasone
Transfusion reactions|haemolytic transfusion reaction,TACO,TRALI|Clinical haematology|Anaphylaxis,Sepsis,Anaemia,Sickle cell disease,Disseminated intravascular coagulation|Adrenaline,Furosemide,Paracetamol
Pancytopenia|bone marrow failure,aplastic anaemia|Clinical haematology|Leukaemia,B12 deficiency,Neutropenic sepsis,Anaemia,Hyposplenism|Methotrexate
Hyposplenism|asplenia|Clinical haematology|Sickle cell disease,Coeliac disease,Sepsis,Meningitis,Malaria|Phenoxymethylpenicillin,Amoxicillin
COVID-19|COVID,coronavirus,SARS-CoV-2,long COVID|Infection|Influenza,Pneumonia,Pulmonary embolism,Acute respiratory distress syndrome|Dexamethasone
Mumps|epidemic parotitis|Infection|Meningitis,Epididymo-orchitis,Acute pancreatitis,Rubella,Measles|Ibuprofen,Paracetamol
Rubella|German measles,congenital rubella syndrome|Infection|Measles,Congenital heart disease,Cataracts,Mumps,Miscarriage|Paracetamol,Ibuprofen
Tetanus|lockjaw,Clostridium tetani|Infection|Respiratory failure,Sepsis,Meningitis|
Toxic shock syndrome|staphylococcal toxic shock,streptococcal toxic shock|Infection|Sepsis,Shock,Necrotising fasciitis,Scarlet fever|
Toxoplasmosis|cerebral toxoplasmosis,congenital toxoplasmosis|Infection|HIV,Brain abscess,Encephalitis,Uveitis,Miscarriage|
Trichomoniasis|Trichomonas vaginalis|Infection|Bacterial vaginosis,Candidiasis,Chlamydia,Gonorrhoea,Pelvic inflammatory disease|
Typhoid|typhoid fever,enteric fever,Salmonella Typhi|Infection|Malaria,Gastroenteritis,Sepsis|Ceftriaxone
Hydronephrosis|pyonephrosis|Renal and urology|Kidney stones,Acute kidney injury,Benign prostatic hyperplasia,Urinary retention,Urinary tract infection|
Empyema|pleural infection,empyema thoracis,parapneumonic effusion,complicated parapneumonic effusion|Respiratory|Pneumonia,Pleural effusion,Lung abscess,Sepsis,Tuberculosis|Co-amoxiclav,Piperacillin-tazobactam,Alteplase
Lung abscess|pulmonary abscess|Respiratory|Pneumonia,Empyema,Lung cancer,Tuberculosis,Alcohol misuse,Bronchiectasis|Co-amoxiclav
Occupational lung disease|pneumoconiosis,asbestosis,silicosis,occupational asthma,work-related asthma,asbestos-related lung disease,mesothelioma|Respiratory|Asthma,Pulmonary fibrosis,Lung cancer,Tuberculosis,COPD,Pleural effusion|Salbutamol,Prednisolone
Liver cancer|hepatocellular carcinoma,HCC,hepatoma,primary liver cancer|Cancer|Cirrhosis,Hepatitis,Fatty liver disease,Haemochromatosis,Alcohol misuse,Colorectal cancer|
Liver abscess|pyogenic liver abscess,amoebic liver abscess,hepatic abscess,Entamoeba histolytica|Gastrointestinal (GI)|Cholangitis,Diverticulitis,Appendicitis,Sepsis,Colorectal cancer,Diabetes type 2,Liver cancer|Co-amoxiclav,Piperacillin-tazobactam
Peritonitis|secondary peritonitis,spontaneous bacterial peritonitis,peritoneal dialysis peritonitis|Surgery|Appendicitis,Peptic ulcer,Diverticulitis,Cirrhosis,Sepsis,Pelvic inflammatory disease,Acute pancreatitis,Gastrointestinal perforation|Piperacillin-tazobactam,Ceftriaxone
Gastrointestinal perforation|GI perforation,perforated viscus,perforated peptic ulcer,perforated duodenal ulcer,bowel perforation,oesophageal perforation,Boerhaave syndrome|Surgery|Peptic ulcer,Peritonitis,Diverticulitis,Bowel obstruction,Appendicitis,Sepsis,Mallory-Weiss tear,Acute coronary syndrome|Ibuprofen,Omeprazole,Piperacillin-tazobactam
Mallory-Weiss tear|Mallory-Weiss syndrome,oesophageal mucosal tear,gastro-oesophageal junction tear|Gastrointestinal (GI)|Upper GI bleed,Peptic ulcer,Varices,Alcohol misuse,Eating disorders,Hyperemesis gravidarum,Hiatus hernia,Gastrointestinal perforation|Omeprazole
Toxic megacolon|toxic dilatation of the colon,fulminant colitis|Gastrointestinal (GI)|Inflammatory bowel disease,Clostridioides difficile infection,Gastroenteritis,Bowel obstruction,Volvulus,Peritonitis,Sepsis,Gastrointestinal perforation|Hydrocortisone,Clozapine
Genitourinary syndrome of menopause|atrophic vaginitis,vaginal atrophy,vulvovaginal atrophy,urogenital atrophy|Obstetrics and gynaecology|Menopause,Urinary tract infection,Urinary incontinence,Endometrial cancer,Lichen sclerosus,Candidiasis,Pelvic organ prolapse,Breast cancer|
Lichen sclerosus|lichen sclerosus et atrophicus,vulval lichen sclerosus,balanitis xerotica obliterans,BXO|Dermatology|Lichen planus,Genitourinary syndrome of menopause,Paraphimosis,Candidiasis,Squamous cell skin cancer,Hypothyroidism,Urinary retention,Eczema|
Paraphimosis|phimosis,tight foreskin,retracted foreskin|Renal and urology|Urinary retention,Lichen sclerosus,Urinary tract infection,Candidiasis,Diabetes type 2|
Bone cancer|bone sarcoma,osteosarcoma,Ewing sarcoma,chondrosarcoma,primary bone tumour,bone tumour|Cancer|Osteomyelitis,Multiple myeloma,Breast cancer,Prostate cancer|Methotrexate
Turner syndrome|Turner's syndrome,monosomy X,gonadal dysgenesis|Child health|Congenital heart disease,Aortic dissection,Hypothyroidism,Coeliac disease,Otitis media,Osteoporosis,Klinefelter syndrome|
Klinefelter syndrome|Klinefelter's syndrome,47 XXY,XXY|Endocrine, diabetes and metabolic|Turner syndrome,Undescended testicle,Osteoporosis,Diabetes type 2,Deep vein thrombosis,Marfan syndrome|
Hypothermia|accidental hypothermia|Acute and emergency|Sepsis,Hypothyroidism,Alcohol misuse,Acute kidney injury,Falls,Rhabdomyolysis,Cardiac arrest|
Marfan syndrome|Marfan's syndrome|Cardiovascular|Aortic dissection,Pneumothorax,Retinal detachment,Mitral regurgitation,Ehlers-Danlos syndrome|Propranolol,Losartan,Bisoprolol
Ehlers-Danlos syndrome|Ehlers-Danlos syndromes,hypermobile EDS,hEDS,vascular EDS,vEDS,classical EDS,hypermobility spectrum disorder|Musculoskeletal|Marfan syndrome,Fibromyalgia,Aortic dissection,Pneumothorax,Postural hypotension|Losartan,Bisoprolol
Muscular dystrophy|Duchenne,Duchenne muscular dystrophy,Becker muscular dystrophy,myotonic dystrophy|Neurosciences|Myositis,Motor neurone disease,Heart block,Rhabdomyolysis,Cardiomyopathy,Respiratory failure,Cerebral palsy|Prednisolone,Ramipril
Vasculitis|systemic vasculitis,ANCA vasculitis,ANCA-associated vasculitis,granulomatosis with polyangiitis,microscopic polyangiitis,EGPA,Churg-Strauss,polyarteritis nodosa,Takayasu arteritis,Wegener's|Musculoskeletal|Giant cell arteritis,IgA vasculitis,Kawasaki disease,Glomerulonephritis,Acute kidney injury,Asthma,Hepatitis,Osteoporosis|Prednisolone,Methotrexate
Hydrocele|varicocele,epididymal cyst,spermatocele,haematocele|Renal and urology|Testicular cancer,Testicular torsion,Epididymo-orchitis,Hernia,Undescended testicle|
Phobias|phobia,specific phobia,social anxiety disorder,social phobia,agoraphobia,claustrophobia,needle phobia,blood-injection-injury phobia|Mental health|Anxiety,Depression,Obsessive-compulsive disorder,Post-traumatic stress disorder,Syncope,Autism,Alcohol misuse|Sertraline,Propranolol
Bursitis|prepatellar bursitis,housemaid's knee,olecranon bursitis,septic bursitis,trochanteric bursitis,greater trochanteric pain syndrome,GTPS,subacromial bursitis|Musculoskeletal|Septic arthritis,Gout,Rheumatoid arthritis,Osteoarthritis,Osteomyelitis,Cellulitis,Polymyalgia rheumatica|Ibuprofen,Paracetamol
Peripheral nerve injury|neurapraxia,axonotmesis,neurotmesis,radial nerve palsy,ulnar nerve palsy,common peroneal nerve palsy,axillary nerve injury,Saturday night palsy|Neurosciences|Peripheral neuropathy,Compartment syndrome,Stroke,Spinal cord compression,Back pain,Guillain-Barre syndrome|
Erythema nodosum||Dermatology|Sarcoidosis,Inflammatory bowel disease,Tuberculosis,Tonsillitis,Cellulitis|Ibuprofen,Prednisolone
Diabetic nephropathy|diabetic kidney disease|Renal and urology|Diabetes type 1,Diabetes type 2,Chronic kidney disease,Hypertension,Diabetic retinopathy|Ramipril,Losartan,Dapagliflozin,Empagliflozin
Metabolic syndrome|insulin resistance syndrome|Endocrine, diabetes and metabolic|Diabetes type 2,Hypertension,Hyperlipidaemia,Fatty liver disease,Prediabetes|Atorvastatin,Metformin
Prediabetes|pre-diabetes,non-diabetic hyperglycaemia|Endocrine, diabetes and metabolic|Diabetes type 2,Metabolic syndrome,Gestational diabetes|Metformin
Acute bronchitis|chest cold,acute tracheobronchitis|Respiratory|Pneumonia,Whooping cough,Influenza,COPD|
Carotid artery dissection|internal carotid artery dissection|Neurosciences|Stroke,Transient ischaemic attack,Migraine,Subarachnoid haemorrhage|Alteplase,Aspirin,Clopidogrel,Warfarin
Gangrene||Surgery|Peripheral arterial disease,Necrotising fasciitis,Diabetes type 2,Diabetes type 1,Sepsis|Dapagliflozin,Empagliflozin
Tricuspid regurgitation|tricuspid valve regurgitation|Cardiovascular|Heart failure,Pulmonary hypertension,Atrial fibrillation,Infective endocarditis,Mitral regurgitation|Furosemide
Hypertensive retinopathy||Ophthalmology|Hypertension,Diabetic retinopathy,Retinal vein occlusion,Idiopathic intracranial hypertension,Stroke|Amlodipine
Malabsorption|malabsorption syndrome|Gastrointestinal (GI)|Coeliac disease,Chronic pancreatitis,Inflammatory bowel disease,Cystic fibrosis,B12 deficiency,Iron deficiency anaemia,Osteomalacia|
Hospital-acquired infections|nosocomial infections,hospital-acquired infection|Infection|Pneumonia,Urinary tract infection,Clostridioides difficile infection,Sepsis|
Pyrexia of unknown origin|fever of unknown origin|Infection|Tuberculosis,Infective endocarditis,Lymphoma,Giant cell arteritis,Malaria,HIV|
Infertility|subfertility,primary infertility,secondary infertility,male infertility,female infertility,unexplained infertility,male factor infertility,anovulatory infertility|Obstetrics and gynaecology|Polycystic ovary syndrome,Endometriosis,Uterine fibroids,Pelvic inflammatory disease,Chlamydia,Undescended testicle,Klinefelter syndrome,Ectopic pregnancy,Hydrocele,Multiple pregnancy|Metformin
Polyhydramnios|hydramnios,oligohydramnios,anhydramnios,abnormal amniotic fluid volume|Obstetrics and gynaecology|Gestational diabetes,Multiple pregnancy,Cord prolapse,Placental abruption,Postpartum haemorrhage,Rhesus disease,Prematurity,Pre-eclampsia,Down's syndrome,Polycystic kidney disease|Ramipril
Vasa praevia|vasa previa,ruptured vasa praevia|Obstetrics and gynaecology|Placenta praevia,Placental abruption,Multiple pregnancy,Prematurity,Cord prolapse,Infertility|
Vulval cancer|vulvar cancer,vulval carcinoma,cancer of the vulva,vulval squamous cell carcinoma|Obstetrics and gynaecology|Lichen sclerosus,Lichen planus,Cervical cancer,Warts,HIV,Squamous cell skin cancer,Melanoma,Basal cell carcinoma|
Obesity in pregnancy|maternal obesity,raised BMI in pregnancy,high BMI in pregnancy|Obstetrics and gynaecology|Pre-eclampsia,Gestational diabetes,Venous thromboembolism in pregnancy,Shoulder dystocia,Postpartum haemorrhage,Miscarriage,Sleep apnoea,Prematurity|Aspirin,Metformin
Cervical ectropion|cervical ectopy,cervical erosion,cervical eversion,ectropion of the cervix|Obstetrics and gynaecology|Cervical cancer,Chlamydia,Contraception,Bacterial vaginosis,Pelvic inflammatory disease,Ectopic pregnancy,HIV|
Penile cancer|cancer of the penis,penile carcinoma,carcinoma of the penis,penile squamous cell carcinoma|Renal and urology|Lichen sclerosus,Paraphimosis,Warts,HIV,Psoriasis,Squamous cell skin cancer|
Breast cyst|breast cysts,simple breast cyst,cyst of the breast|Surgery|Fibroadenoma,Breast cancer,Mastitis|
Mesenteric adenitis|mesenteric lymphadenitis,acute mesenteric adenitis,acute nonspecific mesenteric lymphadenitis|Child health|Appendicitis,Intussusception,Gastroenteritis,Ectopic pregnancy,Urinary tract infection|Paracetamol,Ibuprofen
Retinoblastoma|hereditary retinoblastoma,heritable retinoblastoma,bilateral retinoblastoma,retinal cancer in children|Child health|Cataracts,Retinal detachment,Newborn baby check,Bone cancer|
Rectal prolapse|rectal procidentia,complete rectal prolapse,full-thickness rectal prolapse,external rectal prolapse,internal rectal prolapse,mucosal rectal prolapse|Surgery|Haemorrhoids,Constipation,Pelvic organ prolapse,Cystic fibrosis,Colorectal cancer,Intussusception|Macrogol
Haemangioma|infantile haemangioma,strawberry mark,strawberry naevus,strawberry haemangioma,strawberry birthmark,capillary haemangioma|Child health|Prematurity,Hypoglycaemia,Heart failure,Hypothyroidism|Propranolol
Venous thromboembolism in pregnancy|VTE in pregnancy,DVT in pregnancy,pulmonary embolism in pregnancy,pregnancy-associated VTE,postpartum VTE,maternal thromboembolism|Obstetrics and gynaecology|Deep vein thrombosis,Pulmonary embolism,Pre-eclampsia,Obesity in pregnancy,Hyperemesis gravidarum,Postpartum haemorrhage,Multiple pregnancy,Postnatal care,Varicose veins,Cerebral venous sinus thrombosis|Enoxaparin,Warfarin,Alteplase
Chronic fatigue syndrome|ME/CFS,CFS/ME,myalgic encephalomyelitis,myalgic encephalomyelitis/chronic fatigue syndrome|Neurosciences|Fibromyalgia,Depression,Hypothyroidism,Anaemia,Sleep apnoea,Glandular fever,Postural hypotension,COVID-19,Malnutrition|Paracetamol
Upper respiratory tract infection|URTI,upper RTI,upper respiratory infection,common cold,viral upper respiratory tract infection|Infection|Influenza,COVID-19,Sinusitis,Tonsillitis,Otitis media,Glandular fever,Epiglottitis,Croup,Pneumonia,Bronchiolitis,Asthma|Paracetamol,Ibuprofen,Phenoxymethylpenicillin
Perforated eardrum|burst eardrum,ruptured eardrum,tympanic membrane perforation,perforated tympanic membrane,eardrum perforation|Ear, nose and throat|Otitis media,Otitis externa,Cholesteatoma,Mastoiditis,Vertigo,Labyrinthitis|Amoxicillin,Paracetamol,Ibuprofen
Joint dislocation|dislocated joint,dislocated shoulder,shoulder dislocation,anterior shoulder dislocation,posterior shoulder dislocation,dislocated kneecap,patellar dislocation,knee dislocation,hip dislocation|Musculoskeletal|Peripheral nerve injury,Compartment syndrome,Hip fracture,Osteoarthritis,Soft tissue injury,Ehlers-Danlos syndrome,Developmental dysplasia of the hip|Morphine,Paracetamol,Ibuprofen
Soft tissue injury|sprain,sprains and strains,pulled muscle,ankle sprain,sprained ankle,ligament sprain|Musculoskeletal|Joint dislocation,Compartment syndrome,Peripheral nerve injury,Rhabdomyolysis,Deep vein thrombosis,Septic arthritis,Bursitis|Paracetamol,Ibuprofen
Lipoma|lipomas,intramuscular lipoma,angiolipoma|Surgery|Bone cancer,Peripheral nerve injury|
Acute stress reaction|acute stress response,acute stress disorder,combat stress reaction|Mental health|Post-traumatic stress disorder,Anxiety,Depression,Phobias,Alcohol misuse,Self-harm|Propranolol,Lorazepam
Gambling disorder|pathological gambling,problem gambling,gambling addiction,compulsive gambling,harmful gambling|Mental health|Depression,Anxiety,Alcohol misuse,Bipolar disorder,Parkinson's disease,Obsessive-compulsive disorder,Self-harm,Post-traumatic stress disorder|Levodopa
Schizoaffective disorder|schizoaffective psychosis,schizoaffective disorder bipolar type,schizoaffective disorder depressive type|Mental health|Schizophrenia,Bipolar disorder,Depression,Delusional disorder,Self-harm|Clozapine,Lithium
Malnutrition|undernutrition,protein-energy malnutrition,protein-energy undernutrition|Gastrointestinal (GI)|Refeeding syndrome,Eating disorders,Inflammatory bowel disease,Coeliac disease,Faltering growth,Pressure ulcers,Falls,Dementia,B12 deficiency,Iron deficiency anaemia,Alcohol misuse,Obesity|Thiamine
Food allergy|food allergies,IgE-mediated food allergy,peanut allergy,nut allergy|Acute and emergency|Anaphylaxis,Urticaria,Eczema,Asthma,Cow's milk allergy,Coeliac disease,Irritable bowel syndrome,Malnutrition|Adrenaline,Cetirizine
Delusional disorder|persistent delusional disorder,delusional jealousy,Othello syndrome,erotomania,de Clerambault's syndrome,delusional parasitosis,delusional infestation|Mental health|Schizophrenia,Schizoaffective disorder,Depression,Bipolar disorder,Dementia,Delirium,Parkinson's disease,Obsessive-compulsive disorder|Olanzapine,Clozapine
Obesity|severe obesity,morbid obesity|Endocrine, diabetes and metabolic|Diabetes type 2,Hypertension,Sleep apnoea,Fatty liver disease,Osteoarthritis,Polycystic ovary syndrome,Hypothyroidism,Cushing's syndrome,Eating disorders,Hyperlipidaemia|Metformin,Olanzapine
Abnormal blood film|blood film,peripheral smear|Clinical haematology|Anaemia,Leukaemia,Sickle cell disease,Malaria,Immune thrombocytopenia|
Acid-base abnormality|acid-base,metabolic acidosis,metabolic alkalosis,respiratory acidosis,respiratory alkalosis,anion gap|Acute and emergency|Diabetic ketoacidosis,Sepsis,Acute kidney injury,Respiratory failure,Shock|
Acute limb ischaemia|acutely ischaemic limb,six Ps|Surgery|Peripheral arterial disease,Atrial fibrillation,Compartment syndrome|
Adverse drug effects|adverse drug reaction,ADR|Acute and emergency|Anaphylaxis,Overdose,Acute kidney injury,Falls|
Airway compromise and management|airway obstruction,airway management|Acute and emergency|Anaphylaxis,Cardiac arrest,Epiglottitis,Croup|
Asthma-COPD overlap|ACO,ACOS|Respiratory|Asthma,COPD,Bronchiectasis|
Autonomic neuropathy|dysautonomia,autonomic dysfunction|Neurosciences|Diabetes type 1,Diabetes type 2,Peripheral neuropathy,Parkinson's disease,Syncope|
Bronchopulmonary dysplasia|chronic lung disease of prematurity|Child health|Bronchiolitis,Pulmonary hypertension|
Complications of fractures|fracture complications,non-union,malunion,fat embolism|Musculoskeletal|Fractures,Compartment syndrome,Hip fracture,Pulmonary embolism|
Extradural haemorrhage|EDH,extradural haematoma,epidural haematoma,extradural|Neurosciences|Subdural haematoma,Subarachnoid haemorrhage,Raised intracranial pressure|
Fractures|fracture,broken bone,open fracture|Musculoskeletal|Hip fracture,Osteoporosis,Compartment syndrome,Complications of fractures|
Frailty and sarcopenia|frailty,sarcopenia|Medicine of the older adult|Falls,Osteoporosis,Delirium,Dementia|
Hyperthermia and heat stroke|heat stroke,heat exhaustion,hyperthermia|Acute and emergency|Shock,Acute kidney injury,Rhabdomyolysis|
Incidental finding|incidentaloma,incidental findings|Cancer|Thyroid nodules,Lung cancer,Kidney cancer|
Medically unexplained symptoms|MUS,persistent physical symptoms|Mental health|Somatic symptom disorder,Irritable bowel syndrome,Chronic fatigue syndrome,Fibromyalgia|
Metastatic cancer|metastases,secondary cancer,metastatic disease|Cancer|Breast cancer,Lung cancer,Prostate cancer,Colorectal cancer,Spinal cord compression|
Myeloproliferative disorders|MPN,myeloproliferative neoplasm,essential thrombocythaemia,myelofibrosis|Clinical haematology|Polycythaemia vera,Leukaemia,Deep vein thrombosis|
Non-accidental injury|physical abuse,abusive head trauma|Child health|Fractures,Subdural haematoma,Burns|
Opioid use disorder and withdrawal|opioid use disorder,opioid withdrawal,opioid dependence|Mental health|Overdose,Hepatitis,HIV,Alcohol misuse|
Papilloedema|optic disc swelling,swollen optic disc|Ophthalmology|Raised intracranial pressure,Idiopathic intracranial hypertension|
Raised intracranial pressure|raised ICP,intracranial hypertension|Neurosciences|Papilloedema,Idiopathic intracranial hypertension,Subdural haematoma,Extradural haemorrhage|
Skin signs of systemic disease|cutaneous signs|Dermatology|Systemic lupus erythematosus,Sarcoidosis,Inflammatory bowel disease,Diabetes type 2|
Somatic symptom disorder|somatisation,somatoform disorder|Mental health|Medically unexplained symptoms,Anxiety,Depression|
Surgical site infection|SSI,wound infection|Surgery|Cellulitis,Sepsis|
Thyroid nodules|thyroid nodule,thyroid lump|Endocrine, diabetes and metabolic|Thyroid cancer,Hyperthyroidism,Hypothyroidism|
Transplantation|organ transplant,transplant rejection,kidney transplant,graft versus host disease|Renal and urology|Chronic kidney disease,Cirrhosis,Leukaemia|
Visual field defects|hemianopia,bitemporal hemianopia,scotoma,visual field loss|Ophthalmology|Stroke,Retinal detachment|`;
const DRUG_RAW = `Apixaban|Eliquis|DOAC
Warfarin||Anticoagulant
Enoxaparin|LMWH|Anticoagulant
Aspirin||Antiplatelet
Clopidogrel||Antiplatelet
Ticagrelor||Antiplatelet
Alteplase|thrombolysis|Thrombolytic
Bisoprolol||Beta blocker
Propranolol||Beta blocker
Labetalol||Beta blocker
Digoxin||Cardiac glycoside
Amiodarone||Antiarrhythmic
Ramipril|lisinopril,ACE inhibitor|ACE inhibitor
Amlodipine||Calcium channel blocker
Indapamide||Thiazide-like diuretic
Furosemide||Loop diuretic
Spironolactone||Potassium-sparing diuretic
Atorvastatin|statin,simvastatin|Statin
GTN|nitrate|Nitrate
Salbutamol|Ventolin|Beta-2 agonist
Tiotropium||Antimuscarinic inhaler
Prednisolone||Corticosteroid
Hydrocortisone||Corticosteroid
Dexamethasone||Corticosteroid
Amoxicillin||Penicillin
Co-amoxiclav|Augmentin|Penicillin
Flucloxacillin||Penicillin
Phenoxymethylpenicillin|penicillin V|Penicillin
Piperacillin-tazobactam|Tazocin|Penicillin
Clarithromycin||Macrolide
Doxycycline||Tetracycline
Gentamicin||Aminoglycoside
Ceftriaxone||Cephalosporin
Nitrofurantoin||Antibiotic
Trimethoprim||Antibiotic
Aciclovir||Antiviral
Omeprazole|PPI,lansoprazole|Proton pump inhibitor
Terlipressin||Vasopressin analogue
Mesalazine||Aminosalicylate
Insulin||Insulin
Metformin||Biguanide
Gliclazide||Sulfonylurea
Levothyroxine||Thyroid hormone
Carbimazole||Antithyroid
Calcium gluconate||Cardioprotective in hyperkalaemia
Zoledronic acid||Bisphosphonate
Alendronic acid|alendronate|Bisphosphonate
Nimodipine||Calcium channel blocker
Sumatriptan||Triptan
Levetiracetam||Antiepileptic
Lamotrigine||Antiepileptic
Sodium valproate|valproate|Antiepileptic
Lorazepam||Benzodiazepine
Chlordiazepoxide||Benzodiazepine
Levodopa|co-careldopa|Dopamine precursor
Donepezil||Cholinesterase inhibitor
Methotrexate||DMARD
Hydroxychloroquine||DMARD
Colchicine||Anti-inflammatory
Allopurinol||Xanthine oxidase inhibitor
Ibuprofen|NSAID,naproxen|NSAID
Diclofenac||NSAID
Paracetamol||Analgesic
Tamsulosin||Alpha blocker
Ferrous sulfate||Iron
Hydroxocobalamin||Vitamin B12
Adrenaline|epinephrine|Sympathomimetic
Acetylcysteine||Antidote
Thiamine|Pabrinex|Vitamin
Sertraline|SSRI|SSRI
Mirtazapine||Antidepressant
Lithium||Mood stabiliser
Olanzapine||Antipsychotic
Clozapine||Antipsychotic
Magnesium sulfate||Anticonvulsant in eclampsia
Oxytocin||Uterotonic
Acetazolamide||Carbonic anhydrase inhibitor
Morphine|Oramorph|Opioid
Codeine||Opioid
Co-codamol||Opioid with paracetamol
Tramadol||Opioid
Buprenorphine||Opioid
Losartan|ARB|Angiotensin receptor blocker
Candesartan||Angiotensin receptor blocker
Dapagliflozin|Forxiga|SGLT2 inhibitor
Empagliflozin|Jardiance|SGLT2 inhibitor
Pregabalin|Lyrica|Gabapentinoid
Gabapentin|Neurontin|Gabapentinoid
Macrogol|Movicol,Laxido|Osmotic laxative
Senna|Senokot|Stimulant laxative
Beclometasone|Clenil|Inhaled corticosteroid
Budesonide||Inhaled corticosteroid
Cetirizine||Antihistamine
Fexofenadine||Antihistamine`;
// Drug links held back until an agreed statement backs them (Sofia, 30 Nov; BUILD's check: claude/topic-links-check.md).
// They stay in the rows above but aren't shown on the topic, as chips, on the drug's page or in search. To switch one back on,
// delete it here once its statement is agreed (tests/held-drugs.test.js checks whatever is listed here). Every other drug in the rows is shown.
const DRUGS_HELD = { 'Atrial fibrillation': ['Digoxin'], 'Heart failure': ['Spironolactone'], 'Infective endocarditis': ['Amoxicillin', 'Gentamicin'] };
const TOPICS = new Map();
TOPIC_RAW.split('\n').forEach(l => { const [name, al, area, rel, drugs] = l.split('|'), held = DRUGS_HELD[name] || []; TOPICS.set(name, { name, kind: 'c', area, al: al ? al.split(',') : [], rel: rel ? rel.split(',') : [], drugs: (drugs ? drugs.split(',') : []).filter(d => !held.includes(d)), held: held.slice() }); });
DRUG_RAW.split('\n').forEach(l => { const [name, al, cls] = l.split('|'); TOPICS.set(name, { name, kind: 'd', area: cls, al: al ? al.split(',') : [], rel: [], drugs: [] }); });
TOPICS.forEach(t => { if (t.kind === 'd') t.rel = [...TOPICS.values()].filter(x => x.drugs.includes(t.name)).map(x => x.name); });
// Short capital abbreviations must match exactly, so "as" or "pad" in normal writing don't tag.
// 29 Dec 2026: trying all 1,500 names on every card made Topics take 13 s for a student with 3,000 cards. A name can only match a text that
// holds the name's first word whole, so topicsIn looks those up first (TOPIC_AT) and tries only the names that could be there. Same answers, same order.
let topicRe, TOPIC_AT, TOPIC_ANY; function buildTopicRe() { topicRe = (() => { const pairs = []; TOPICS.forEach(t => [t.name, ...t.al].forEach(a => pairs.push([a, t.name]))); pairs.sort((a, b) => b[0].length - a[0].length); return pairs.map(([a, n]) => { const strict = a.length <= 5 && a === a.toUpperCase() && a.toLowerCase() !== 'af'; return [new RegExp('(^|[^A-Za-z0-9])' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z0-9])', strict ? '' : 'i'), n, a]; }); })();
  TOPIC_AT = new Map(); TOPIC_ANY = []; topicRe.forEach(([, , a], i) => { const w = a.match(/[A-Za-z0-9]+/); if (!w) return TOPIC_ANY.push(i); const k = w[0].toLowerCase(), l = TOPIC_AT.get(k); if (l) l.push(i); else TOPIC_AT.set(k, [i]); }); }
buildTopicRe();
// A student's own topics sit on top of the shared web, and auto tags pick them up.
function syncMyTopics(list) { [...TOPICS.values()].filter(t => t.mine).forEach(t => TOPICS.delete(t.name)); (list || []).forEach(t => { if (t && t.name && !TOPICS.has(t.name)) TOPICS.set(t.name, { name: t.name, kind: t.kind === 'd' ? 'd' : 'c', area: t.area || '', al: t.al || [], rel: t.rel || [], drugs: t.drugs || [], own: t.rel || [], mine: true }); }); TOPICS.forEach(t => { if (t.kind === 'd') t.rel = [...new Set([...(t.own || []), ...[...TOPICS.values()].filter(x => x.drugs.includes(t.name)).map(x => x.name)])]; }); buildTopicRe(); }
function topicsIn(text) {
  if (!text) return []; const words = new Set((String(text).match(/[A-Za-z0-9]+/g) || []).map(w => w.toLowerCase())), at = TOPIC_ANY.slice(), out = [];
  words.forEach(w => { const l = TOPIC_AT.get(w); if (l) at.push(...l); });
  at.sort((a, b) => a - b).forEach(i => { const [re, n] = topicRe[i]; if (!out.includes(n) && re.test(text)) out.push(n); }); return out;
}

// "In practice": what the exam tests that is not a diagnosis or a drug. Law and ethics, certificates and duties,
// prevention, safe practice, consultation skills, evidence and projects. These link to conditions by situation,
// not physiology, so they live in their own map and are never tagged, counted or taught like a condition.
// The name is not settled: change PRACTICE_NAME and nothing else. Addresses use "inpractice-" whatever it is called.
// Name|also called|group|conditions|drugs|source|link|where|search words
// - "also called" are names that mean only this item. "search words" are everyday words (capacity, units, driving)
//   or school words shared by several items (QEPEP): search finds them, but they are never treated as its name.
// - where: blank, "UK" (a UK source that does not narrow it down), or the nations the source itself says it covers.
//   Read at each source on 21 Nov 2026: GOV.UK's own "applies to" field, the extent section of each Act, or the page text.
// - Every link was opened on 21 Nov 2026. A blank source means none is pinned yet. GMC pages are link only.
const PRACTICE_NAME = 'In practice';
const PRACTICE_GROUPS = ['Law and ethics', 'Certificates and duties', 'Prevention', 'Safe practice', 'Consultation skills', 'Evidence and projects'];
const PRACTICE_RAW = `Mental capacity|MCA,best interests,capacity assessment|Law and ethics|Dementia,Delirium,Stroke,Self-harm,Eating disorders,Alcohol misuse||Mental Capacity Act Code of Practice|https://www.gov.uk/government/publications/mental-capacity-act-code-of-practice|England and Wales|capacity
Consent|informed consent,Montgomery,material risk|Law and ethics|Appendicitis,Hip fracture,Cataracts||Reference guide to consent for examination or treatment|https://www.gov.uk/government/publications/reference-guide-to-consent-for-examination-or-treatment-second-edition|England|
Children and consent|Gillick,Fraser,parental responsibility|Law and ethics|Chlamydia,Self-harm,Eating disorders||Children Act 1989|https://www.legislation.gov.uk/ukpga/1989/41/contents|England and Wales|
Confidentiality|breaking confidentiality,Caldicott|Law and ethics|HIV,Chlamydia,Gonorrhoea,Epilepsy,Tuberculosis||Confidentiality: good practice in handling patient information (GMC)|https://www.gmc-uk.org/professional-standards/the-professional-standards/confidentiality|UK|disclosure
Mental Health Act|sectioning,section 2,section 3,section 5(2),MHA|Law and ethics|Schizophrenia,Bipolar disorder,Depression,Eating disorders,Self-harm,Delirium||Code of practice: Mental Health Act 1983|https://www.gov.uk/government/publications/code-of-practice-mental-health-act-1983|UK|
Safeguarding children|child protection,child abuse|Law and ethics|Newborn baby check,Self-harm,Eating disorders||Working together to safeguard children|https://www.gov.uk/government/publications/working-together-to-safeguard-children--2|England|
Safeguarding adults|elder abuse,self-neglect,domestic abuse|Law and ethics|Dementia,Falls,Hip fracture,Alcohol misuse|||||
FGM|female genital mutilation|Law and ethics|||Mandatory reporting of female genital mutilation|https://www.gov.uk/government/publications/mandatory-reporting-of-female-genital-mutilation-procedural-information|England and Wales|mandatory reporting
Duty of candour|raising concerns,whistleblowing,incident reporting,Datix|Law and ethics|Anaphylaxis||Openness and honesty when things go wrong: the professional duty of candour (GMC and NMC)|https://www.gmc-uk.org/professional-standards/the-professional-standards/candour---openness-and-honesty-when-things-go-wrong|UK|
End of life decisions|DNACPR,advance decision,ReSPECT,lasting power of attorney,LPA|Law and ethics|Dementia,Heart failure,COPD,Motor neurone disease,Lung cancer,Cardiac arrest||Mental Capacity Act 2005|https://www.legislation.gov.uk/ukpga/2005/9/contents|England and Wales|
Abortion law|termination of pregnancy,Abortion Act|Law and ethics|||Abortion Act 1967|https://www.legislation.gov.uk/ukpga/1967/87/contents|England, Wales and Scotland|
Organ donation|Human Tissue Act,deemed consent,brain stem death|Law and ethics|Subarachnoid haemorrhage,Cardiac arrest||Human Tissue Act 2004|https://www.legislation.gov.uk/ukpga/2004/30/contents|England, Wales and Northern Ireland|
Equality and adjustments|Equality Act,protected characteristics,reasonable adjustments|Law and ethics|||Equality Act 2010|https://www.legislation.gov.uk/ukpga/2010/15/contents|England, Wales and Scotland|
Fitness to drive|DVLA|Certificates and duties|Epilepsy,Stroke,Transient ischaemic attack,Acute coronary syndrome,Diabetes type 1,Diabetes type 2,Hypoglycaemia,Dementia,Sleep apnoea,Alcohol misuse,Cataracts,Parkinson's disease|Insulin|Assessing fitness to drive|https://www.gov.uk/guidance/assessing-fitness-to-drive-a-guide-for-medical-professionals|England, Wales and Scotland|driving
Fit notes|sick note,Med3,statement of fitness for work|Certificates and duties|Back pain,Depression,Anxiety||Fit note: guidance for healthcare professionals|https://www.gov.uk/government/publications/fit-note-guidance-for-healthcare-professionals|UK|
Certifying a death|death certificate,MCCD,medical examiner,verifying death|Certificates and duties|Cardiac arrest,Sepsis,Pneumonia,Dementia||MCCD guidance for medical practitioners|https://www.gov.uk/government/publications/medical-certificate-of-cause-of-death-mccd-guidance-for-medical-practitioners|England and Wales|cause of death
Referring to the coroner|coroner,notification of deaths,inquest|Certificates and duties|Overdose,Hip fracture,Self-harm,Subdural haematoma||Notification of Deaths Regulations 2019 guidance|https://www.gov.uk/government/publications/notification-of-deaths-regulations-2019-guidance|England and Wales|
Notifiable diseases|UKHSA,health protection team|Certificates and duties|Meningitis,Tuberculosis,Hepatitis,Gastroenteritis||Notifiable diseases and how to report them|https://www.gov.uk/guidance/notifiable-diseases-and-how-to-report-them|England|notification
Controlled drugs|CD prescription,schedule 2|Certificates and duties||||||
Vaccination|immunisation,Green Book,vaccine schedule|Prevention|Pneumonia,COPD,Meningitis,Hepatitis,Sickle cell disease,Cervical cancer,Bronchiolitis||The Green Book|https://www.gov.uk/government/collections/immunisation-against-infectious-disease-the-green-book|UK|
Screening programmes|cervical screening,bowel screening,breast screening,AAA screening,diabetic eye screening|Prevention|Cervical cancer,Colorectal cancer,Breast cancer,Abdominal aortic aneurysm,Diabetes type 1,Diabetes type 2,Chlamydia||Cervical screening: programme overview|https://www.gov.uk/guidance/cervical-screening-programme-overview|England|
Antenatal and newborn screening|heel prick,blood spot,anomaly scan|Prevention|Newborn baby check,Sickle cell disease,Hepatitis,HIV||Newborn blood spot screening: programme handbook|https://www.gov.uk/government/publications/health-professional-handbook-newborn-blood-spot-screening|UK|
Alcohol, activity and diet advice|low risk drinking,Eatwell,brief intervention|Prevention|Alcohol misuse,Hypertension,Diabetes type 2,Cirrhosis,Hyperlipidaemia||Alcohol consumption: advice on low risk drinking|https://www.gov.uk/government/publications/alcohol-consumption-advice-on-low-risk-drinking|UK|units
Stopping smoking|smoking cessation,very brief advice|Prevention|COPD,Lung cancer,Peripheral arterial disease,Acute coronary syndrome||Health matters: stopping smoking|https://www.gov.uk/government/publications/health-matters-stopping-smoking-what-works|UK|
Health inequalities|social determinants|Prevention|||Health disparities and health inequalities|https://www.gov.uk/government/publications/health-disparities-and-health-inequalities-applying-all-our-health|England|deprivation
Travel health|malaria prophylaxis,travel vaccines|Prevention|Gastroenteritis,Hepatitis||Malaria prevention guidelines for travellers from the UK|https://www.gov.uk/government/publications/malaria-prevention-guidelines-for-travellers-from-the-uk-2026|UK|
The deteriorating patient|NEWS2,early warning score,SBAR|Safe practice|Sepsis,Pneumonia,Shock,Respiratory failure,Acute kidney injury||National Early Warning Score (NEWS) 2 (Royal College of Physicians)|https://www.rcp.ac.uk/resources/national-early-warning-score-news-2/|UK|escalation
Blood transfusion|transfusion reaction,group and save,crossmatch|Safe practice|Upper GI bleed,Postpartum haemorrhage,Anaemia,Sickle cell disease,Varices|||||
Prescribing safely|high-risk drugs,polypharmacy,deprescribing,drug chart|Safe practice|Falls,Chronic kidney disease,Acute kidney injury|Warfarin,Insulin,Gentamicin,Lithium,Methotrexate,Digoxin|Drug Safety Update|https://www.gov.uk/drug-safety-update|UK|
Antibiotic stewardship|start smart then focus,antimicrobial resistance|Safe practice|Pneumonia,Urinary tract infection,Cellulitis,Sepsis|Amoxicillin,Co-amoxiclav,Gentamicin|Antimicrobial stewardship: start smart then focus|https://www.gov.uk/government/publications/antimicrobial-stewardship-start-smart-then-focus|England|
Infection control and sharps injuries|needlestick,hand hygiene,PPE|Safe practice|HIV,Hepatitis,Tuberculosis,Gastroenteritis|||||isolation
Human factors and patient safety|never events,situational awareness|Safe practice||||||checklists
Bedside scores|4AT,PHQ-9,GAD-7|Safe practice|Delirium,Depression,Anxiety||4AT rapid clinical test for delirium|https://www.the4at.com/||
Structuring a consultation|ICE,ideas concerns expectations|Consultation skills||||||history taking
Shared decisions||Consultation skills||||||options,risks and benefits,doing nothing
Breaking bad news|SPIKES|Consultation skills|Lung cancer,Motor neurone disease,Dementia,Miscarriage|||||
Explaining a diagnosis|chunk and check|Consultation skills|Diabetes type 2,Epilepsy,Asthma|||||information giving
Communication needs|interpreter|Consultation skills||||||hearing loss,learning disability
Difficult conversations|angry patient,collusion|Consultation skills||||||complaint
Behaviour change|motivational interviewing|Consultation skills|Alcohol misuse,Diabetes type 2|||||
Clinical audit|audit cycle,re-audit|Evidence and projects||||||standards,QEPEP
Quality improvement|QI,QIP,PDSA,plan do study act,model for improvement,driver diagram,run chart|Evidence and projects||||||QEPEP
Study designs|RCT,case-control,cross-sectional,systematic review|Evidence and projects||||||cohort
Critical appraisal|CASP|Evidence and projects||||||bias,confounding,APEP
Statistics for medics|NNT,p value,confidence interval,odds ratio,relative risk|Evidence and projects||||||sensitivity,specificity
Searching the literature|PICO,literature review,PubMed|Evidence and projects||||||APEP,dissertation
Research, audit or service evaluation|ethics approval,HRA|Evidence and projects||||||
Writing for patients|lay summary,patient information leaflet|Evidence and projects||||||QEPEP
Your project|APEP,QEPEP,PEP,SSC,SSM,student selected component|Evidence and projects||||||`;
const PRACTICE = new Map();
PRACTICE_RAW.split('\n').forEach(l => { const [name, al, area, rel, drugs, src, url, where, find] = l.split('|'), list = (x) => x ? x.split(',') : []; PRACTICE.set(name, { name, kind: 'p', area, al: list(al), rel: list(rel), drugs: list(drugs), src: src || '', url: url || '', where: where || '', find: list(find) }); });
// Links run both ways: the items that name a condition or drug.
const practiceFor = (n) => [...PRACTICE.values()].filter(p => p.rel.includes(n) || p.drugs.includes(n));
// Search by the start of any word in the name, its other names or its search words, so "DVLA", "section" and "QEPEP"
// land, and "af" does not bring up Safeguarding.
function practiceFind(q) { q = String(q || '').trim().toLowerCase(); if (q.length < 2) return []; const starts = (s) => { s = s.toLowerCase(); return s.startsWith(q) || s.split(/[^a-z0-9]+/).some(w => w.startsWith(q)); }; return [...PRACTICE.values()].filter(p => [p.name, ...p.al, ...p.find].some(starts)); }
