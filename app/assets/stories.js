// Stories: each topic told in the order that builds understanding, not as reference headings.
// Shapes: mechanism (cause → consequence), presentation (start from the patient), comparison,
// emergency (ABCDE order), drug (mechanism first, so side effects can be predicted).
// Each step's "bridge" says how it follows from the one before. Every point ends with its source.
// "pts" are what's needed for finals; "more" holds deeper points, folded under Go deeper.
// A point can be { t, why }: "why" says why it matters clinically (shown by default in years 1 to 3).
// Status is honest: AI drafts stay marked as drafts until the sources are checked by a person.
const STORIES = {
  // built:Trigeminal neuralgia:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Trigeminal neuralgia': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers the pain and its triggers, blood vessel compression, secondary causes, MRI, carbamazepine and its checks, second-line medicines, surgery and outlook. The gaps list doses, treatment in pregnancy, success rates of surgery and other types of facial pain.',
    idea: 'Something irritates the trigeminal nerve, usually a blood vessel pressing on it. After that, a light touch on the face can set off a bolt of pain.',
    steps: [
      { h: 'What does an attack feel like?', section: 'Presentation', rows: [2, 3, 9, 28], pts: [
        { t: 'Very severe, brief, like an electric shock, and it keeps coming back. [Lambru 2021]', full: 'Trigeminal neuralgia is a highly disabling disorder with very severe, brief, electric shock-like, recurrent episodes of facial pain' },
        { t: 'Harmless things set it off: light touch, talking, chewing, brushing teeth, washing, shaving. [Lambru 2021]', full: 'A hallmark of trigeminal neuralgia is attacks triggered by harmless stimulation of the face or mouth on the same side, such as light touch, talking, chewing, brushing teeth, washing, drinking or shaving' },
        { t: 'It is usually on one side, in the lower part of the face. [NHS]', full: 'Trigeminal neuralgia usually affects one side of the face, with pain usually felt in the lower part of the face' },
        { t: 'It can lead to weight loss, isolation and depression. [NHS]', full: 'Trigeminal neuralgia can lead to weight loss, isolation and depression' }] },
      { h: 'What should make you doubt it?', section: 'Presentation', rows: [11, 12, 13, 14], pts: [
        { t: 'Pain on both sides, or swapping sides, is rare: look for an underlying cause. [Lambru 2021]', full: 'In view of its rarity, bilateral simultaneous or side-alternating trigeminal paroxysmal pains should raise concern about an underlying neurological disorder or a non-neurological disorder affecting the cranium; it therefore warrants careful exclusion of secondary pathology' },
        { t: 'If nothing sets the attacks off, think again. [Lambru 2021]', full: 'In suspected trigeminal neuralgia, a complete lack of triggerable attacks should prompt careful assessment to exclude an alternative diagnosis, including a trigeminal autonomic cephalalgia or craniofacial pathology; triggering of attacks by innocuous mechanical stimulation of the face and intraoral mucosa on the same side as the pain is one of the hallmark clinical features' },
        { t: 'Mild autonomic symptoms can come with it. Prominent ones characterise the trigeminal autonomic cephalalgias instead. [Lambru 2021]', full: 'Several case series of trigeminal neuralgia (TN) describe cranial autonomic symptoms, which potentially poses a challenge differentiating TN from trigeminal autonomic cephalalgias, which are characterised by prominent cranial autonomic symptoms' },
        { t: 'Pain where they had shingles is usually post-herpetic neuralgia. [NHS]', full: 'Post-herpetic neuralgia, a more common type of nerve pain, usually develops in an area previously affected by shingles' }] },
      { h: 'Why does the nerve misfire?', section: 'Pathophysiology', rows: [6, 7, 8], pts: [
        { t: 'Usually a blood vessel presses on the nerve inside the skull. [NHS]', full: 'Trigeminal neuralgia is usually caused by a nearby blood vessel pressing on the trigeminal nerve inside the skull' },
        { t: 'The pressure is thought to strip its myelin near the brainstem. [Lambru 2021]', full: 'In classical trigeminal neuralgia (TN), current thinking suggests the pain mechanisms are precipitated by a blood vessel (artery or vein) compressing the trigeminal sensory root near the brainstem; this vascular compression may start a process of focal demyelination and remyelination, probably mediated by microvascular ischaemic damage, and these changes lower the excitability threshold of affected fibres and promote inappropriate ephaptic propagation towards adjacent fibres' },
        { t: 'Multiple sclerosis or a tumour can do the same. [NHS]', full: 'Trigeminal neuralgia can also happen when the nerve is damaged by another condition, such as multiple sclerosis or a tumour' }] },
      { h: 'Who needs a scan?', section: 'Investigations', rows: [15, 16], pts: [
        { t: 'An MRI should be part of the work-up for trigeminal neuralgia. [Lambru 2021]', full: 'In trigeminal neuralgia, MRI, including high-resolution trigeminal sequences, should be performed as part of the diagnostic work-up' },
        { t: 'It excludes other causes, and shows whether surgery on the vessel could help. [Lambru 2021]', full: 'In trigeminal neuralgia (TN), MR of the brain is the gold-standard investigation to exclude secondary causes; neuroimaging is also important for further subclassifying symptoms into classical and idiopathic TN, so that classical TN cases can be considered for trigeminal microvascular decompression when appropriate' }] },
      { h: 'Which medicine?', section: 'Management', rows: [17, 18, 19, 20, 23, 24, 34], pts: [
        { t: 'Carbamazepine is usually first. [NHS]', full: 'Carbamazepine, an anticonvulsant medicine, is usually the first treatment recommended for trigeminal neuralgia' },
        { t: 'If it fails, try oxcarbazepine, or the other way round. [Lambru 2021]', full: 'In trigeminal neuralgia, if either carbamazepine or oxcarbazepine is not effective, the other can be tried, as individual response to both drugs varies considerably; oxcarbazepine causes fewer side effects and has lower potential for drug interactions than carbamazepine, though it is more likely to cause excessive central nervous system depression or dose-related hyponatraemia', uk: 0 },
        { t: 'Second line includes lamotrigine, gabapentin, pregabalin and baclofen. [Lambru 2021]', full: 'In trigeminal neuralgia, carbamazepine and oxcarbazepine remain the medications of choice; lamotrigine, gabapentin, pregabalin, botulinum toxin type A and baclofen can be used as second-line treatments in monotherapy or polytherapy', uk: 0 },
        { t: 'A severe flare that stops them eating or drinking may need admission. Opioids are generally ineffective, and should be avoided. [Lambru 2021]', full: 'In a severe exacerbation of trigeminal neuralgia that stops the person eating or drinking, admission may be needed, and opioids are generally ineffective and should be avoided', uk: 0 }],
        more: [
        { t: 'Treatments taken to stop an attack are not useful because attacks are so brief; preventive medicines are the mainstay. [Lambru 2021]', full: 'In trigeminal neuralgia, treatments taken to stop an attack are not useful because attacks are so brief, so preventive medicines are the mainstay', uk: 0 },
        { t: 'In remission, carbamazepine should be stopped slowly unless a doctor says otherwise. [NHS]', full: 'In trigeminal neuralgia, when the pain goes into remission, carbamazepine should be stopped slowly, over days or weeks, unless a doctor says otherwise' },
        { t: 'Carbamazepine is usually continued as long as needed, which can be many years. [NHS]', full: 'Carbamazepine, an anticonvulsant medicine which is often used to treat epilepsy, is the first treatment usually recommended to treat trigeminal neuralgia; unless the pain becomes much better, or disappears, it is usually continued for as long as necessary, which could be for many years' }] },
      { h: 'What to warn about with carbamazepine', section: 'Management', rows: [21, 22, 38, 39, 40], pts: [
        { t: 'A severe skin rash with flushing, blisters or ulcers can be Stevens-Johnson syndrome: they should call 999 or go to A&E. [NHS]', full: 'Someone taking carbamazepine who gets a severe skin rash with flushing, blisters or ulcers, which can be symptoms of Stevens-Johnson syndrome, should call 999 or go to A&E' },
        { t: 'It has been linked to thoughts of self-harm or suicide. With thoughts of harming or killing themselves, they should call 999 or go to A&E. [NHS]', full: 'Someone taking carbamazepine, which has been linked to less common but more serious side effects including thoughts of self-harm or suicide, should call 999 or go to A&E if they have thoughts of harming or killing themselves' },
        { t: 'It is linked to a higher risk of problems for the baby. Anyone who gets pregnant on it should contact their GP or doctor immediately. [NHS]', full: 'Carbamazepine in pregnancy has been linked to an increased risk of problems for the baby, and anyone who gets pregnant while taking it should contact their GP or doctor immediately' },
        { t: 'People of Han Chinese, Hong Kong Chinese or Thai origin need an HLA test first, because of Stevens-Johnson syndrome. [GOV.UK]', full: 'Patients of Han Chinese, Hong Kong Chinese and Thai origin are advised to be screened for HLA-B*1502 before starting carbamazepine treatment, because this allele is known to be highly associated with carbamazepine-induced Stevens-Johnson syndrome (SJS) and toxic epidermal necrolysis (TEN) in certain Asian populations' },
        { t: 'On carbamazepine, watch kidney and liver tests and calcium. Sodium can fall. [Lambru 2021]', full: 'In patients taking carbamazepine for trigeminal neuralgia, regular monitoring of renal, calcium and liver function tests is advocated; patients may develop hyponatraemia and a cholestatic picture on liver function testing which, while not usually of clinical concern, need careful monitoring to ensure they do not progressively worsen, and its metabolic interaction with other medications can be problematic in elderly people with comorbidities', uk: 0 }] },
      { h: 'When is it time for surgery?', section: 'Management', rows: [25, 26, 27, 29, 31, 32, 33], pts: [
        { t: 'Carbamazepine doesn\'t help, isn\'t tolerated or can\'t be taken? They may be referred to a specialist, to talk about other medicines or surgery. [NHS]', full: 'When carbamazepine, the first treatment usually recommended to treat trigeminal neuralgia, does not help, causes too many side effects, or cannot be taken, a person may be referred to a specialist to discuss alternative medicines or surgical procedures that may help' },
        { t: 'When they do not respond to medicines, or cannot tolerate them. [Lambru 2021]', full: 'In trigeminal neuralgia, surgery is reserved for patients who do not respond to, or cannot adequately tolerate, medical treatment', uk: 0 },
        { t: 'Moving the vessel off the nerve gives the best long-term relief. It is a major operation: risks include hearing loss, facial numbness and, very rarely, a stroke. [NHS]', full: 'For someone with trigeminal neuralgia, a specialist may recommend surgery to open the skull and move any blood vessels that are compressing the trigeminal nerve; research suggests this operation offers the best results for long-term pain relief, but it is a major operation and carries a risk of potentially serious complications, such as hearing loss, facial numbness or, very rarely, a stroke' },
        { t: 'If a vessel is pressing on the nerve, microvascular decompression is the first choice. [Lambru 2021]', full: 'In classical trigeminal neuralgia, the surgery of first choice is microvascular decompression', uk: 0 },
        { t: 'If not, or if they are frail, a procedure that damages the nerve is preferred. [Lambru 2021]', full: 'Microvascular decompression is the surgery of first choice in classical trigeminal neuralgia; when there is no evidence of trigeminal neurovascular contact or there are significant comorbidities, ablative procedures are the preferred choice', uk: 0 },
        { t: 'It is usually long term, and the gaps between attacks often get shorter. [NHS]', full: 'Trigeminal neuralgia is usually a long-term condition, and periods of remission often get shorter over time' }],
        more: [
        { t: 'Smaller procedures damage the nerve to stop it sending pain. They usually work for only a few years. [NHS]', full: 'There are a number of minor surgical procedures that can be used to treat trigeminal neuralgia, usually by damaging the nerve to stop it sending pain signals, but these are generally only effective for a few years' }],
        read_more: [{ t: 'NHS: Trigeminal neuralgia', url: 'https://www.nhs.uk/conditions/trigeminal-neuralgia/' }] }
    ],
    remember: [
      'Carbamazepine is usually the first treatment.',
      'Everyone with it should have an MRI.',
      { t: 'Opioids are generally ineffective, and should be avoided.', uk: 0 }
    ],
    predict: { q: 'What would you try first for the pain of trigeminal neuralgia?', opts: ['Morphine', 'Carbamazepine', 'A tablet to take when each attack starts'], a: 1, step: 4, why: 'Carbamazepine is usually first. Opioids are generally ineffective and should be avoided, and treatment taken to stop an attack is not useful because attacks are so brief.', rows: [17, 23, 24], uk: 0 },
    explain: { q: 'Why are ordinary painkillers no use in trigeminal neuralgia?', check: ['Attacks are too brief for a painkiller taken at the time', 'So preventive medicine is the mainstay, usually carbamazepine first', 'Opioids are generally ineffective and should be avoided'], rows: [24, 17, 23], uk: 0 },
    sources: [
      { t: 'Lambru G, Zakrzewska J, Matharu M. Trigeminal neuralgia: a practical guide. Practical Neurology. 2021. https://doi.org/10.1136/practneurol-2020-002782. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1136/practneurol-2020-002782' },
      { t: 'Overview - Trigeminal neuralgia, www.nhs.uk (updated 2023-01-27). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/trigeminal-neuralgia/' },
      { t: 'Treatment - Trigeminal neuralgia, www.nhs.uk (updated 2023-01-27). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/trigeminal-neuralgia/treatment/' },
      { t: 'Carbamazepine, oxcarbazepine and eslicarbazepine: potential risk of serious skin reactions, www.gov.uk (updated 2014-12-11). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/drug-safety-update/carbamazepine-oxcarbazepine-and-eslicarbazepine-potential-risk-of-serious-skin-reactions' }
    ],
    must: ['How carbamazepine affects contraception and other medicines'],
    gaps: [
      { t: 'Doses of carbamazepine' },
      { t: 'Treatment in pregnancy' },
      { t: 'Success rates of surgery' },
      { t: 'Persistent idiopathic facial pain' }
    ]
  },
  // built:Trigeminal neuralgia:end
  // built:Genital herpes:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Genital herpes': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers how herpes simplex becomes latent, first and recurrent outbreaks, how it differs from syphilis, swab testing, antivirals, spread without symptoms, pregnancy and HIV. The gaps list how soon antivirals must start, how many outbreaks lead to long-term treatment, and the weeks of pregnancy when antivirals are given.',
    idea: 'The virus hides in a nerve. Treatment calms an outbreak, but the virus stays, so it can come back in the same place.',
    steps: [
      { h: 'What do you see?', section: 'Presentation', rows: [8, 9, 10, 11, 32], pts: [
        { t: 'Small blisters that burst to leave open sores: red, but perhaps less red on brown or black skin. There may also be pain when passing urine, or unusual discharge. [NHS]', full: 'Symptoms of genital herpes include small blisters that burst to leave red, open sores around the genitals, anus, thighs or bottom (the sores may be less red on brown or black skin); tingling, burning or itching around the genitals; pain when urinating; and discharge that is not usual for the patient' },
        { t: 'Tingling or burning often comes first. [Terrinoni 2025]', full: 'In genital herpes (HSV), a prodrome of tingling, burning, or paraesthesia is frequently reported hours to days before lesion appearance' },
        { t: 'The first time is usually worse: more sores, fever, aches and tender groin glands. [Terrinoni 2025]', full: 'Primary genital herpes (HSV) infections are often more extensive and accompanied by systemic symptoms (fever, malaise, myalgias), while recurrences are usually smaller and localised; associated regional tender lymphadenopathy is common' },
        { t: 'Later ones are milder, and tend to come less often. [NHS]', full: 'Recurrent outbreaks of genital herpes are usually milder than the first, and tend to become less frequent and less severe over time' },
        { t: 'Symptoms? They should go to a sexual health clinic as soon as possible. [NHS]', full: 'Someone with symptoms of genital herpes should go to a sexual health clinic as soon as possible' }] },
      { h: 'Why does it come back?', section: 'Pathophysiology', rows: [4, 6, 7], pts: [
        { t: 'It multiplies in the skin, climbs the nerve and goes quiet in the ganglion. [Terrinoni 2025]', full: 'In genital herpes, the virus replicates in the epithelium, then travels up nerves to the sensory ganglia, where it becomes latent' },
        { t: 'So later blisters appear in the same area. [NHS]', full: 'After genital herpes, the virus stays in a nearby nerve, so later blisters appear in the same area' },
        { t: 'Illness, stress, periods, friction, smoking, alcohol or weak immunity can wake it. [NHS]', full: 'Triggers for genital herpes outbreaks can include ultraviolet light, genital friction, smoking, alcohol, illness, stress, the menstrual cycle, genital surgery and a weakened immune system' }] },
      { h: 'Prove it', section: 'Investigations', rows: [12, 13, 14, 15, 21], pts: [
        { t: 'PCR on a swab from blister fluid or the base of an ulcer is the gold standard. [Terrinoni 2025]', full: 'PCR on a swab from the lesion is the gold standard test for acute herpes simplex lesions, and is best taken from blister fluid or the base of an ulcer' },
        { t: 'No blisters or sores, no swab. It can\'t show who passed it on, or when. [NHS]', full: 'The swab test for genital herpes cannot be done without visible blisters or sores, or show how long the person has had the infection or who passed it on' },
        { t: 'Herpes hurts. A syphilis sore is typically single, firm and painless. [Terrinoni 2025]', full: 'Genital herpetic ulcers and Lipschütz ulcers are painful and are distinguished from painless syphilitic chancres (firm, indurated, typically solitary), aphthous ulcers, Crohn\'s-related fissures, or fixed drug eruptions' },
        { t: 'Aphthous ulcers, Crohn\'s disease and drug eruptions can look similar. [Terrinoni 2025]', full: 'Other causes of ulcers to tell apart from herpetic ulcers include Lipschütz ulcers, aphthous ulcers, fissures of Crohn\'s disease and fixed drug eruptions' },
        { t: 'Offer counselling, and tests for HIV and other infections where appropriate. [Terrinoni 2025]', full: 'Management of genital herpes also includes counselling and, when appropriate, testing for HIV and other sexually transmitted infections', uk: 0 }] },
      { h: 'Treat it', section: 'Management', rows: [5, 20], pts: [
        { t: 'Frequent outbreaks: suppressive antivirals. [Terrinoni 2025]', full: 'In genital herpes, suppressive antiviral therapy can be given when recurrences are frequent', uk: 0 },
        { t: 'Antivirals such as aciclovir ease it, but do not clear the virus. [Borase 2023]', full: 'Antivirals such as aciclovir reduce symptoms of herpes simplex type 2 infection, but do not remove the virus, which stays latent in nerve cells' }] },
      { h: 'Stop it spreading', section: 'Management', rows: [22, 23, 24], pts: [
        { t: 'Avoid sex from the first tingle until the sores have healed. [NHS]', full: 'Genital herpes is very easy to pass on (contagious) from the first tingling or itching of a new outbreak (before any blisters appear) to when sores have fully healed; avoiding vaginal, anal or oral sex if either partner has blisters or sores, or a tingle or itch that means an outbreak is coming, can reduce the chances of passing it on' },
        { t: 'Condoms cut the risk, but only where they cover. [NHS]', full: 'Using a condom every time reduces the spread of genital herpes, but it can still pass on if the condom does not cover the infected area' },
        { t: 'It can still be passed on with no symptoms. [NHS]', full: 'Genital herpes may be passed on even when the person has no symptoms, blisters or sores' }] },
      { h: 'Pregnancy and HIV', section: 'Complications', rows: [25, 28, 31, 33], pts: [
        { t: 'Pregnant? They should see their midwife or a GP. [NHS]', full: 'Someone who thinks they have genital herpes in pregnancy should see their midwife or a GP' },
        { t: 'Low risk to the baby if the mother has had genital herpes before. [NHS]', full: 'The risk of a baby getting neonatal herpes is low if the mother has had genital herpes before' },
        { t: 'A first infection in pregnancy, or an outbreak at birth, puts the baby at risk. Neonatal herpes can kill. [NHS]', full: 'A herpes outbreak during birth, or a first genital infection in pregnancy, puts the baby at risk of neonatal herpes, a serious illness that can be fatal, although most babies recover with treatment' },
        { t: 'With HIV it can be more serious. Refer to a specialist. [NHS]', full: 'Genital herpes can be more serious in people with HIV, who are referred to a genitourinary medicine specialist' }],
        read_more: [{ t: 'NHS: Genital herpes', url: 'https://www.nhs.uk/conditions/genital-herpes/' }] }
    ],
    remember: [
      'Swab an open sore or blister for PCR.',
      'Antivirals do not remove the virus.',
      'A first infection in pregnancy puts the baby at risk.'
    ],
    predict: { q: 'Someone in a long relationship gets genital herpes for the first time. Does the swab show who gave it to them?', opts: ['Yes, if it is type 2', 'No, it can\'t show who, or when', 'Yes, if it is done early'], a: 1, step: 2, why: 'The swab can\'t show how long they have had it or who passed it on. It can also be passed on by someone with no symptoms.', rows: [15, 22] },
    explain: { q: 'Why might someone with genital herpes never find out who passed it on?', check: ['It can be passed on with no symptoms', 'A swab can\'t show who passed it on, or how long they have had it'], rows: [15, 22] },
    sources: [
      { t: 'Genital herpes, www.nhs.uk (updated 2023-06-27). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/genital-herpes/' },
      { t: 'Terrinoni M, Golia D’Augè T, D’Oria O et al. Viral Infections of the Vulva: A Narrative Review. Life. 2025. https://doi.org/10.3390/life15091365. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/life15091365' },
      { t: 'Borase H, Shukla D, Weidner-Glunde M et al. The Interplay of Genital Herpes with Cellular Processes: A Pathogenesis and Therapeutic Perspective. Viruses. 2023. https://doi.org/10.3390/v15112195. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/v15112195' }
    ],
    must: ['What to do when someone cannot pass urine', 'Testing for syphilis, whether or not the sore hurts', 'Treating a first episode'],
    gaps: [
      { t: 'How soon antivirals must start' },
      { t: 'How many outbreaks lead to long-term treatment' },
      { t: 'When antivirals are given in pregnancy' },
      { t: 'When a first episode needs hospital' },
      { t: 'Which women are offered a caesarean' }
    ]
  },
  // built:Genital herpes:end
  // built:Periorbital cellulitis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Periorbital cellulitis': {
    shape: 'emergency',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers preseptal and orbital cellulitis, their link with sinusitis, warning signs behind the septum, scanning, admission, antibiotics, drainage and complications. The gaps list antibiotic choice in the UK and which children can go home.',
    idea: 'A thin sheet, the orbital septum, separates the eyelid from the eye socket: in front of it this is a skin infection, but behind it the optic nerve is at risk.',
    steps: [
      { h: 'Is the eye itself affected?', section: 'Presentation', rows: [9, 11, 13, 14, 15, 31], pts: [
        { t: 'Preseptal cellulitis does not affect vision or eye movements. [Romano 2025]', full: 'Preseptal cellulitis causes no loss of vision or restriction of eye movement' },
        { t: 'A bulging eye, swollen conjunctiva, limited movement or poor vision suggests orbital cellulitis or a subperiosteal abscess. [Maniaci 2024]', full: 'Proptosis, chemosis, ophthalmoplegia or reduced visual acuity raises suspicion of orbital cellulitis or a subperiosteal abscess' },
        { t: 'Proptosis implies infection behind the septum, which can squeeze the optic nerve. [Wu 2022]', full: 'Proptosis implies infection behind the orbital septum, which can compress the optic nerve or reduce its blood supply' },
        { t: 'Examine the fundi, eye movements, pupils and visual acuity. [Maniaci 2024]', full: 'In a child with possible ocular complications of rhinosinusitis, examination should include fundoscopy, eye movements, pupil reflexes and visual acuity' },
        { t: 'Very high fever, fast heart rate, fast breathing or confusion needs emergency care. [NHS]', full: 'Cellulitis with a very high temperature, fast heartbeat, fast breathing or confusion needs 999 or A&E' }],
        more: [
        { t: 'A swollen eyelid that is red, hot, painful, tender or blistered: an urgent GP or optician appointment, or NHS 111. [NHS]', full: 'Anyone whose swollen eyelid is red, hot, painful, tender or blistered should ask for an urgent GP or optician appointment, or get help from NHS 111' }] },
      { h: 'Antibiotics, and keep watching the eye', section: 'Management', rows: [18, 19, 20, 23, 24, 27, 32], pts: [
        { t: 'Orbital cellulitis requires admission and intravenous antibiotics. An abscess may need draining. [Al-Madani 2013]', full: 'Orbital cellulitis requires hospital admission and intravenous antibiotics; an orbital abscess may need surgical drainage', uk: "open" },
        { t: 'Preseptal cellulitis can be treated outside hospital with antibiotics by mouth and on the skin. [Al-Madani 2013]', full: 'Preseptal cellulitis can be treated in outpatients with oral and topical antibiotics', uk: 0 },
        { t: 'If you can\'t tell which it is, scan them and treat aggressively. [Al-Madani 2013]', full: 'When preseptal and orbital cellulitis cannot be told apart clinically, which is a particular problem when both eyes are involved, patients should be scanned and treated aggressively', uk: 0 },
        { t: 'Keep examining the eye, to catch it getting worse. [Maniaci 2024]', full: 'In ocular complications of paediatric rhinosinusitis, repeated eye examinations and close monitoring are crucial to check the response to treatment and find progression', uk: 0 },
        { t: 'In a child with sinusitis and a swollen eye, early intravenous antibiotics are important, to stop it spreading and avoid surgery. [Wu 2022]', full: 'In children with acute bacterial rhinosinusitis and periorbital swelling, early intravenous antibiotics are important to stop spread of infection and avoid surgery', uk: 0 }],
        more: [
        { t: 'For an abscess, antibiotics should cover Gram-positive, Gram-negative and anaerobic organisms. [Sdeeq 2025]', full: 'Intravenous antibiotics for an orbital abscess should cover Gram-positive, Gram-negative and anaerobic organisms, for example with a cephalosporin plus metronidazole, or cover for MRSA when needed', uk: 0 },
        { t: 'Severe cellulitis may need treatment in hospital. [NHS]', full: 'Severe cellulitis may need treatment in hospital' }] },
      { h: 'Which scan?', section: 'Investigations', rows: [16, 17], pts: [
        { t: 'CT with contrast is preferred: it shows an abscess and which side of the septum is infected. [Maniaci 2024]', full: 'In ocular complications of paediatric rhinosinusitis, CT is the preferred imaging, and contrast helps to show an abscess and to tell preseptal from postseptal disease' },
        { t: 'MRI helps if you suspect spread to the brain, or CT is unclear. [Maniaci 2024]', full: 'In ocular complications of rhinosinusitis, MRI is useful when spread to the brain is suspected or CT is unclear' }] },
      { h: 'How does infection get there?', section: 'Pathophysiology', rows: [2, 3, 4, 5, 6, 7, 8, 10], pts: [
        { t: 'Spread around the eye is the most common complication of bacterial sinusitis, which often follows a cold. [Wu 2022]', full: 'The periorbital spread of infection is the most common complication of acute bacterial rhinosinusitis (ABRS) that often arises from upper respiratory infections' },
        { t: 'The ethmoid sinuses are next to the orbit, which matters most in younger children. [Maniaci 2024]', full: 'Ethmoid sinusitis is linked to a higher risk of orbital involvement, especially in younger children, because the ethmoid air cells are so close to the orbit' },
        { t: 'In young children, thinner and more permeable bone between them may be part of the reason. [Maniaci 2024]', full: 'Younger children with rhinosinusitis are more vulnerable to orbital problems; thin, permeable bone between the sinuses and the orbit may contribute' },
        { t: 'Or through broken skin, such as a cut or an insect bite. [NHS]', full: 'Cellulitis is usually caused by a bacterial infection; the bacteria can infect the deeper layers of your skin if it\'s broken, for example, because of an insect bite or cut, or if it\'s cracked and dry' },
        { t: 'From the sinuses, expect Staphylococcus aureus, streptococci and anaerobes. [Maniaci 2024]', full: 'Spread of sinus infection to the orbit is linked to Staphylococcus aureus, Streptococcus species and anaerobic bacteria' }],
        more: [
        { t: 'Preseptal cellulitis is an infection of the eyelid and surrounding skin in front of the septum. [Al-Madani 2013]', full: 'Preseptal cellulitis is an infection of the eyelid and surrounding skin in front of the orbital septum, and can be diagnosed clinically' },
        { t: 'Orbital cellulitis involves infection of the orbital contents posterior to the orbital septum. [Maniaci 2024]', full: 'Orbital cellulitis involves infection of the orbital contents posterior to the orbital septum' },
        { t: 'Among children with orbital complications of rhinosinusitis, preseptal cellulitis is the most common one in the eye. [Maniaci 2024]', full: 'Among children with orbital complications of rhinosinusitis, the most common ocular complication is preseptal cellulitis' }] },
      { h: 'What are you trying to prevent?', section: 'Complications', rows: [21, 22, 25, 26], pts: [
        { t: 'Permanent loss of sight, from pressure or infection of the optic nerve or clotted veins. [Maniaci 2024]', full: 'Untreated orbital cellulitis can cause permanent sight loss, from compression or infection of the optic nerve or from thrombophlebitis of the ophthalmic veins' },
        { t: 'Rarely: meningitis, a brain abscess or cavernous sinus thrombosis. [Maniaci 2024]', full: 'Intracranial extension of rhinosinusitis is uncommon but can cause meningitis, subdural or epidural abscess, or cavernous sinus thrombosis' },
        { t: 'An orbital abscess needs several teams, to protect sight and the brain. [Sdeeq 2025]', full: 'Orbital abscess needs a multidisciplinary approach to prevent vision loss and spread inside the skull', uk: 0 },
        { t: 'Surgery is indicated if they get worse, the abscess is large, or it spreads into the skull. [Sdeeq 2025]', full: 'In orbital abscess, surgery is indicated for worsening symptoms, a large abscess or intracranial extension', uk: 0 }],
        read_more: [{ t: 'NHS: Eyelid problems', url: 'https://www.nhs.uk/conditions/eyelid-problems/' }] }
    ],
    remember: [
      'Preseptal cellulitis does not affect vision or eye movements.',
      'Orbital cellulitis requires admission and intravenous antibiotics.',
      { t: 'If you cannot tell them apart, scan and treat aggressively.', uk: 0 }
    ],
    predict: { q: 'A child has a red, swollen eyelid. Which finding worries you most?', opts: ['The lid is hot and tender', 'The eye doesn\'t move fully', 'They have had a blocked nose this week'], a: 1, step: 0, why: 'Ophthalmoplegia raises suspicion of orbital cellulitis or an abscess. Preseptal cellulitis causes no loss of vision or restriction of eye movement.', rows: [11, 31] },
    explain: { q: 'How do you tell infection in front of the septum from infection behind it?', check: ['Preseptal cellulitis does not affect vision or eye movement', 'Proptosis, chemosis, ophthalmoplegia or poor vision suggest orbital cellulitis', 'If you can\'t tell, scan and treat aggressively'], rows: [31, 11, 27], uk: 0 },
    sources: [
      { t: 'Romano FR, Anselmo-Lima WT, Kosugi EM et al. Rhinosinusitis: Evidence and experience – 2024. Brazilian Journal of Otorhinolaryngology. 2025. https://doi.org/10.1016/j.bjorl.2025.101595. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1016/j.bjorl.2025.101595' },
      { t: 'Maniaci A, Gagliano C, Lavalle S et al. Ocular Manifestations of Pediatric Rhinosinusitis: A Comprehensive Review. Diseases. 2024. https://doi.org/10.3390/diseases12100239. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diseases12100239' },
      { t: 'Wu P, Lin Y, Lee Y et al. Predictors of Surgical Intervention for Pediatric Acute Rhinosinusitis with Periorbital Infection. Journal of Clinical Medicine. 2022. https://doi.org/10.3390/jcm11133831. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm11133831' },
      { t: 'Cellulitis, www.nhs.uk (updated 2024-04-18). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/cellulitis/' },
      { t: 'Eyelid problems, www.nhs.uk (updated 2023-11-17). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/eyelid-problems/' },
      { t: 'Al-Madani MV, Khatatbeh AE, Rawashdeh RZ et al. The prevalence of orbital complications among children and adults with acute rhinosinusitis. Brazilian Journal of Otorhinolaryngology. 2013. https://doi.org/10.5935/1808-8694.20130131. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.5935/1808-8694.20130131' },
      { t: 'Sdeeq Rashid H, Bani-Saad AA, Ismail M. Orbital Abscesses: A Systematic Review of Clinical Presentation, Diagnostic Tools, and Treatment Modalities. Cureus. 2025. https://doi.org/10.7759/cureus.77704. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.77704' }
    ],
    must: ['How fast to get help when the eye itself may be infected'],
    gaps: [
      { t: 'Which antibiotic is first choice in the UK' },
      { t: 'Which children with preseptal cellulitis can go home' },
      { t: 'How long antibiotics are given' },
      { t: 'How penicillin allergy changes treatment' }
    ]
  },
  // built:Periorbital cellulitis:end
  // built:Carbon monoxide poisoning:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Carbon monoxide poisoning': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers how the gas starves tissues of oxygen, the clues from place and people, carboxyhaemoglobin testing, high-concentration oxygen, smoke inhalation and delayed effects. The gaps list carboxyhaemoglobin cut-offs, length of oxygen treatment, when to discuss hyperbaric oxygen and support after deliberate exposure.',
    idea: 'It sticks to haemoglobin, so blood carries less oxygen. And a standard pulse oximeter can\'t tell the difference.',
    steps: [
      { h: 'What do they feel?', section: 'Presentation', rows: [9, 10, 11, 14, 16], pts: [
        { t: 'Headache, dizziness, sickness, tiredness, confusion, and sometimes chest pain or loss of vision. [NHS]', full: 'Symptoms of carbon monoxide poisoning include headache, dizziness, nausea or vomiting, weakness, tiredness, confusion, chest and muscle pain, breathlessness, flushing and loss of vision' },
        { t: 'Headache is the most common. How bad it is tells you nothing about the level. [Afzal 2025]', full: 'Headache is the most common presenting symptom of carbon monoxide poisoning, but its intensity does not reflect the carboxyhaemoglobin level' },
        { t: 'Severe: collapse, arrhythmias, seizures, death. [Afzal 2025]', full: 'Severe carbon monoxide exposure can cause loss of consciousness, arrhythmias, seizures and death' },
        { t: 'Cherry-red skin is rare. Don\'t wait for it. [Afzal 2025]', full: 'Cherry-red skin is rarely seen in carbon monoxide poisoning' }],
        more: [
        { t: 'Small amounts for a long time: tiredness, personality changes, memory problems. [GOV.UK]', full: 'Long exposure to small amounts of carbon monoxide may cause flu-like symptoms, tiredness, headaches, nausea, dizziness, personality changes, memory problems, loss of vision and dementia' }] },
      { h: 'Could it be the house?', section: 'Presentation', rows: [5, 6, 12, 13, 15], pts: [
        { t: 'Several people in the same place with the same symptoms is the clue. [Afzal 2025]', full: 'Carbon monoxide poisoning needs a high level of suspicion, especially when several people in the same place have the same symptoms' },
        { t: 'Ask if they feel better outside. [NHS]', full: 'Symptoms of carbon monoxide poisoning may come and go: they may get worse in an affected building and better outside' },
        { t: 'It gets mistaken for flu or food poisoning. [Afzal 2025]', full: 'Early symptoms of carbon monoxide poisoning are sometimes confused with flu, other viral infections or food poisoning' },
        { t: 'A faulty boiler, heater or cooker can make it. [NHS]', full: 'Household heating and cooking appliances can produce carbon monoxide if they are badly installed, faulty or poorly maintained' },
        { t: 'So can a barbecue indoors, or an engine in a closed garage. [NHS]', full: 'Using a barbecue or camping stove indoors, or running an engine in an enclosed space, can cause carbon monoxide to build up' }] },
      { h: 'What does it do?', section: 'Pathophysiology', rows: [2, 3, 4, 7, 8, 23], pts: [
        { t: 'You can\'t see, smell or taste it. [GOV.UK]', full: 'Carbon monoxide is a colourless, tasteless and odourless, non-irritating gas produced by incomplete combustion of fuels when there is not enough oxygen' },
        { t: 'It sticks to haemoglobin, so there is less room for oxygen. [GOV.UK]', full: 'Inhaled carbon monoxide attaches to haemoglobin in the blood, which reduces the amount of oxygen that can be carried round the body' },
        { t: 'What oxygen is left is held tighter, so tissues get less. [Afzal 2025]', full: 'Carboxyhaemoglobin holds oxygen more tightly at its other binding sites, which makes it harder for oxygen to reach the tissues' },
        { t: 'A baby in the womb is at more risk: its haemoglobin grips carbon monoxide harder. [Afzal 2025]', full: 'In carbon monoxide poisoning, a fetus is more vulnerable because its tissues are more sensitive to hypoxia and its haemoglobin binds carbon monoxide more strongly than adult haemoglobin' },
        { t: 'So are pregnant women, children, older people, and anyone with heart disease, asthma or anaemia. [GOV.UK]', full: 'Children, pregnant women and older people are more at risk of harm following exposure to carbon monoxide, and people with diseases that affect the delivery of oxygen to the heart or brain, such as coronary heart disease, angina, asthma or anaemia, are particularly at risk from carbon monoxide poisoning, as carbon monoxide further reduces the amount of oxygen being carried to the heart or brain' },
        { t: 'Oxygen pushes carbon monoxide off haemoglobin. [Afzal 2025]', full: 'High-concentration oxygen helps to rapidly displace carbon monoxide from haemoglobin, enabling the return of normal oxygen-carrying capacity in the blood' }] },
      { h: 'How do you prove it?', section: 'Investigations', rows: [17, 18, 19, 20], pts: [
        { t: 'Not with a pulse oximeter. It can look normal or high. [Afzal 2025]', full: 'Standard pulse oximeters cannot tell carboxyhaemoglobin from oxyhaemoglobin, so oxygen saturation can be falsely normal or high in carbon monoxide poisoning' },
        { t: 'A blood gas that measures carboxyhaemoglobin. [Afzal 2025]', full: 'In suspected carbon monoxide poisoning, blood gas analysis is the gold standard for measuring carboxyhaemoglobin' },
        { t: 'A venous sample is enough. [Fucili 2022]', full: 'A venous blood sample is enough to measure carboxyhaemoglobin because carbon monoxide spreads quickly between arterial and venous blood' },
        { t: 'The level doesn\'t match how ill they are, and falls with time or oxygen. [Fucili 2022]', full: 'In acute carbon monoxide poisoning, the carboxyhaemoglobin level does not match severity well, and it may be affected by time since exposure or oxygen given before the test', uk: 0 }] },
      { h: 'What should they do?', section: 'Management', rows: [32, 33, 34, 37], pts: [
        { t: 'Alarm sounding? They stay out until the emergency services say it\'s safe, and get medical help. [GOV.UK]', full: 'If a carbon monoxide alarm sounds or a leak is believed, people should not go back into the property (wait for advice from the emergency services) and should get immediate medical help' },
        { t: 'They should go outside, and not go back in until they have medical advice. [NHS]', full: 'Someone who thinks they have carbon monoxide poisoning should go outside, get medical advice as soon as possible, and not go back into the affected building until they have advice' },
        { t: 'Short of breath, suddenly confused, weak, chest or muscle pain, or passed out: 999 or A&E. [NHS]', full: 'Someone who may have been exposed to carbon monoxide and is finding it hard to breathe, is suddenly confused, has lost consciousness, feels weak, or has chest or muscle pain needs a 999 call or A&E' },
        { t: 'None of those, but think they have it? They should call NHS 111. [NHS]', full: 'Someone who thinks they might have symptoms of carbon monoxide poisoning should call NHS 111' }] },
      { h: 'What happens in hospital?', section: 'Management', rows: [21, 22, 25, 26, 35, 36], pts: [
        { t: 'In hospital: a blood test for carbon monoxide, and they may be given oxygen through a mask. [NHS]', full: 'People who have carbon monoxide poisoning will need to be checked in hospital, where they will usually have tests to check the level of carbon monoxide in their blood and may also be given oxygen through a mask' },
        { t: 'High-concentration oxygen, through a non-rebreather mask. [Afzal 2025]', full: 'First-line therapy for carbon monoxide poisoning, to lower carboxyhaemoglobin levels and enhance oxygen delivery, is 100% oxygen using a non-rebreather mask or endotracheal intubation (if required)', uk: 0 },
        { t: 'Watch the heart rhythm all the time. [Afzal 2025]', full: 'In carbon monoxide poisoning, vital signs, oxygen saturation and heart rhythm must be monitored continuously', uk: 0 },
        { t: 'From a house fire? Suspect cyanide too. [Fucili 2022]', full: 'In patients who have inhaled combustion fumes, such as in a house fire, doctors must suspect cyanide poisoning as well as carbon monoxide poisoning' }],
        more: [
        { t: 'Get them out of there. [Afzal 2025]', full: 'The first step in treating carbon monoxide poisoning is to remove the patient from the contaminated place', uk: 0 },
        { t: 'Away from the source, people usually feel better. Medical advice is still important. [GOV.UK]', full: 'When people are removed from the source of carbon monoxide exposure, their health usually improves and their symptoms subside, but seeking medical advice is still important' }] },
      { h: 'What comes later?', section: 'Complications', rows: [27, 28], pts: [
        { t: 'Memory problems, movement problems or dementia can turn up much later. [Afzal 2025]', full: 'Delayed effects of carbon monoxide poisoning can appear days or months later, from mild cognitive problems to severe dementia, hallucinations, movement problems or incontinence' }],
        more: [
        { t: 'Even low levels can strain a heart that is short of blood. [Afzal 2025]', full: 'Cardiovascular problems are typical with carbon monoxide (CO) poisoning; even low carboxyhaemoglobin (COHb) levels can exacerbate myocardial ischaemia, and cardiac necrosis can develop in the absence of obvious symptoms' }],
        read_more: [{ t: 'NHS: Carbon monoxide poisoning', url: 'https://www.nhs.uk/conditions/carbon-monoxide-poisoning/' }] }
    ],
    remember: [
      'A normal oxygen reading doesn\'t rule it out.',
      { t: 'Get them out first.', uk: 0 },
      'Several people ill in the same place is a clue.'
    ],
    predict: { q: 'Everyone in the house has a headache, and it eases when they go out. What do you think of?', opts: ['Carbon monoxide', 'Flu going round', 'Migraine in the family'], a: 0, step: 1, why: 'Carbon monoxide symptoms may get better outside, and several people in one place can have the same ones. It is sometimes mistaken for flu.', rows: [12, 13, 15] },
    explain: { q: 'Why might flu in a whole household really be carbon monoxide?', check: ['Several people in one place have the same symptoms', 'Symptoms get better away from the building'], rows: [12, 13, 15] },
    sources: [
      { t: 'Carbon monoxide poisoning, www.nhs.uk (updated 2025-12-16). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/carbon-monoxide-poisoning/' },
      { t: 'Afzal M, Agarwal S, Elshaikh RH et al. Carbon Monoxide Poisoning: Diagnosis, Prognostic Factors, Treatment Strategies, and Future Perspectives. Diagnostics. 2025. https://doi.org/10.3390/diagnostics15050581. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diagnostics15050581' },
      { t: 'Carbon monoxide: general information, www.gov.uk (updated 2022-05-24). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/government/publications/carbon-monoxide-properties-incident-management-and-toxicology/carbon-monoxide-general-information' },
      { t: 'Fucili G, Brauzzi M. Tips for avoiding common mistakes in out-of-hospital diagnosis of carbon monoxide poisoning. Journal of Anesthesia, Analgesia and Critical Care. 2022. https://doi.org/10.1186/s44158-022-00041-y. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s44158-022-00041-y' }
    ],
    must: ['Making the source safe before anyone goes home', 'When the blood level can mislead', 'Which oxygen, and how soon'],
    gaps: [
      { t: 'Carboxyhaemoglobin cut-offs, including in smokers' },
      { t: 'How long to give oxygen' },
      { t: 'When to discuss hyperbaric oxygen' },
      { t: 'Support after deliberate exposure' }
    ]
  },
  // built:Carbon monoxide poisoning:end
  // built:Hidradenitis suppurativa:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Hidradenitis suppurativa': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers blocked follicles and inflammation, risk factors, typical lesions and sites, diagnosis, staging, treatment by severity and effects on life. The gaps list newer biologics, antibiotic doses and lengths, what comorbidity checks are needed, and pregnancy options.',
    idea: 'It gets taken for acne or ingrown hairs, and no test proves it.',
    steps: [
      { h: 'What do you see?', section: 'Presentation', rows: [3, 8, 11, 13, 19], pts: [
        { t: 'Groin, armpits, bottom or breasts. [NHS]', full: 'Hidradenitis suppurativa has no known exact cause; it develops close to hair follicles in areas with sweat glands, usually the groin, bottom, breasts and armpits' },
        { t: 'Lumps like boils, blackheads, cysts and scars. [NHS]', full: 'The symptoms of hidradenitis suppurativa range from mild to severe; it causes a mixture of boil-like lumps, blackheads, cysts, scarring and channels in the skin that leak pus' },
        { t: 'Tunnels under the skin that leak pus. It can be very painful. [NHS]', full: 'In hidradenitis suppurativa, which can be very painful, narrow channels called sinus tracts also form under the skin that break out on the surface and leak pus' },
        { t: 'It usually starts around puberty. [NHS]', full: 'Hidradenitis suppurativa usually starts around puberty, but can occur at any age after it' },
        { t: 'It gets mistaken for acne or ingrown hairs. [NHS]', full: 'Hidradenitis suppurativa can be confused with look-alikes such as acne and ingrown hairs' }] },
      { h: 'Why does it happen?', section: 'Pathophysiology', rows: [4, 6, 9, 10], pts: [
        { t: 'A hair follicle blocks, bursts, and the immune system reacts. [Scala 2021]', full: 'The primary defect in hidradenitis suppurativa pathophysiology involves follicular occlusion of the folliculopilosebaceous unit, followed by follicular rupture and immune responses' },
        { t: 'It isn\'t poor hygiene, and nobody can catch it. [NHS]', full: 'Hidradenitis suppurativa is not infectious and is not linked to poor hygiene' },
        { t: 'Smoking and obesity are strongly linked, and make it worse. [NHS]', full: 'Smoking and obesity are both strongly associated with hidradenitis suppurativa, and being obese and/or smoking will make its symptoms worse' },
        { t: 'Rarely it goes with Crohn\'s disease, above all around the groin and anus. [NHS]', full: 'Hidradenitis suppurativa may, in rare cases, be linked to Crohn\'s disease, particularly if it develops around the groin and the skin near the anus' }] },
      { h: 'How do you diagnose it?', section: 'Investigations', rows: [14, 15, 16, 17, 18], pts: [
        { t: 'No test proves it. [NHS]', full: 'Hidradenitis suppurativa has no definitive diagnostic test' },
        { t: 'The right lumps, in the right places, that keep coming back. [Scala 2021]', full: 'Hidradenitis suppurativa is usually localised in the apocrine gland-bearing areas; according to the modified Dessau definition, three diagnostic criteria should be matched: presence of typical lesions, typical locations, and chronicity' },
        { t: 'A swab that grows none of the usual skin germs points towards it. [NHS]', full: 'There is no definitive test to help diagnose hidradenitis suppurativa; a GP will examine the affected areas of skin and may take a swab of an infected area, which can be helpful in making a diagnosis because the condition is not usually associated with the presence of bacteria that cause skin infections' },
        { t: 'Early stage: separate abscesses, with no tunnels or scars. [Mendes-Bastos 2024]', full: 'In the Hurley staging system, which classifies hidradenitis suppurativa into three stages based on structural damage and was originally designed to help select surgical treatment, stage I is single or multiple isolated abscesses without sinus tracts or scarring' },
        { t: 'Late stage: joined-up tunnels, with no normal skin between. [Mendes-Bastos 2024]', full: 'In the Hurley staging system, which classifies hidradenitis suppurativa into three stages based on structural damage and was originally designed to help select surgical treatment, stage III is diffuse boils with multiple interconnected sinus tracts and no intervening normal skin' }] },
      { h: 'How do you treat it?', section: 'Management', rows: [21, 22, 23, 25, 26, 27, 28, 33], pts: [
        { t: 'They should stop smoking, lose weight if they need to, use an antiseptic wash, wear loose clothes and not shave there. [NHS]', full: 'People with hidradenitis suppurativa should lose weight if overweight, stop smoking, use an antiseptic wash, wear loose-fitting clothes and avoid shaving affected skin' },
        { t: 'Antibiotics at a low dose, such as lymecycline, are there to calm inflammation. [NHS]', full: 'In hidradenitis suppurativa, if bacterial infection is not present, low doses of antibiotics may be used to prevent inflammation; antibiotic types can include lymecycline, doxycycline, erythromycin or clarithromycin' },
        { t: 'Severe: clindamycin with rifampicin can work. [NHS]', full: 'In severe hidradenitis suppurativa, a combination of clindamycin and rifampicin can be effective' },
        { t: 'Adalimumab or infliximab usually come from a dermatologist, when other treatments do not work. [NHS]', full: 'In severe hidradenitis suppurativa, adalimumab or infliximab can be useful, but because of the risks of immunosuppression they are usually only prescribed by a dermatologist if other treatments do not work' },
        { t: 'Surgery is an option when medicine can\'t control it. [NHS]', full: 'Surgery for hidradenitis suppurativa may be considered when medicine cannot control it' },
        { t: 'Acitretin must not be used in pregnancy: it can cause serious malformations. Women and girls only take it within a Pregnancy Prevention Programme. [GOV.UK]', full: 'The oral retinoid medicines acitretin, alitretinoin and isotretinoin must not be used in pregnancy, because of a high risk of serious congenital malformations, and any use in women and girls must be within the conditions of a Pregnancy Prevention Programme' }],
        more: [
        { t: 'Mild: the lumps themselves may be treated, for example with clindamycin on the skin. [Mendes-Bastos 2024]', full: 'In patients with mild forms of hidradenitis suppurativa with discrete and sporadic lesions, management may be based on lesion-directed treatments, ranging from medical treatments such as topical antibiotics including clindamycin, high-dosage zinc, and corticosteroids, to minor surgical treatments such as incision and drainage or deroofing', uk: 0 },
        { t: 'Acitretin helps some people, but cannot be taken in pregnancy. [NHS]', full: 'Retinoids, such as acitretin, are vitamin-A based medicines that help some people with hidradenitis suppurativa; they are always prescribed by dermatologists, must be used with caution and cannot be taken during pregnancy' }] },
      { h: 'What is it like to live with?', section: 'Complications', rows: [29, 32], pts: [
        { t: 'Pain and constant dressings can lead to depression. [NHS]', full: 'Having to regularly change dressings and constantly live with the pain and discomfort of the symptoms of hidradenitis suppurativa can affect quality of life and lead to depression' },
        { t: 'Finding it hard to cope? They are advised to speak to a GP. [NHS]', full: 'Anyone finding it difficult to cope with hidradenitis suppurativa is advised to speak to a GP' }],
        read_more: [{ t: 'NHS: Hidradenitis suppurativa', url: 'https://www.nhs.uk/conditions/hidradenitis-suppurativa/' }] }
    ],
    remember: [
      'Not dirty, not catching.',
      'They should stop smoking, and lose weight if they need to.',
      'If medicines can\'t control it, surgery may be considered.'
    ],
    predict: { q: 'Painful boils keep coming back in someone\'s armpits. Is it poor hygiene?', opts: ['No, and other people can\'t catch it', 'Yes, washing more will cure it', 'No, but it can spread to others'], a: 0, step: 1, why: 'Hidradenitis suppurativa isn\'t linked to poor hygiene, and it isn\'t infectious.', rows: [9] },
    explain: { q: 'Why is it wrong to think hidradenitis suppurativa comes from being dirty?', check: ['It is not linked to poor hygiene', 'It is not infectious'], rows: [9] },
    sources: [
      { t: 'Hidradenitis suppurativa (HS), www.nhs.uk (updated 2023-03-17). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/hidradenitis-suppurativa/' },
      { t: 'Scala E, Cacciapuoti S, Garzorz-Stark N et al. Hidradenitis Suppurativa: Where We Are and Where We Are Going. Cells. 2021. https://doi.org/10.3390/cells10082094. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/cells10082094' },
      { t: 'Mendes-Bastos P, Benhadou F, Venturini M et al. Biologic drugs in hidradenitis suppurativa: what does the GP have to know? A narrative review. Frontiers in Medicine. 2024. https://doi.org/10.3389/fmed.2024.1403455. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fmed.2024.1403455' },
      { t: 'Oral retinoid medicines▼: revised and simplified pregnancy prevention educational materials for healthcare professionals and women, www.gov.uk (updated 2019-06-19). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/drug-safety-update/oral-retinoid-medicines-revised-and-simplified-pregnancy-prevention-educational-materials-for-healthcare-professionals-and-women' }
    ],
    must: ['When to refer to a dermatologist', 'When a painful flare needs same-day care', 'How long to avoid pregnancy after acitretin'],
    gaps: [
      { t: 'Which newer biologics are offered in the UK' },
      { t: 'How long each antibiotic course lasts' },
      { t: 'Which blood tests and checks to do for linked conditions' },
      { t: 'Which treatments are suitable in pregnancy' },
      { t: 'When to refer to a dermatologist' },
      { t: 'What to check before clindamycin with rifampicin' }
    ]
  },
  // built:Hidradenitis suppurativa:end
  // built:Appendicitis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Appendicitis': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers why the appendix becomes inflamed, why the pain moves, examination, look-alikes, blood tests, ultrasound and CT, surgery or antibiotics, rupture, and appendicitis in older people. The gaps list which antibiotics to give, appendicitis in children, scoring cut-offs and what to do if the appendix looks normal at surgery.',
    idea: 'An inflamed appendix needs urgent treatment in hospital, usually surgery to take it out.',
    steps: [
      { h: 'Why the pain moves', section: 'Pathophysiology', rows: [3, 14, 15], pts: [
        { t: 'A hard deposit in the appendix (appendicolith) may block it. Pressure rises, the lining loses blood flow and bacteria grow. [Rincon 2026]', full: 'In appendicitis, an appendicolith (a calcified deposit inside the lumen) may obstruct the appendix lumen, which increases the pressure inside, compromises mucosal blood flow and promotes bacterial growth' },
        { t: 'The first pain is colicky and around the navel. It becomes localised once the parietal peritoneum is irritated. [Krzyzak 2020]', full: 'Appendicitis first presents with colicky pain around the umbilicus, and localised pain coincides with irritation of the parietal peritoneum' },
        { t: 'The pain usually then moves to the right lower abdomen and worsens. Movement, coughing or pressure can make it worse. [NHS]', full: 'Appendicitis pain usually begins around the navel and moves to the right lower abdomen after a few hours, worsening. Movement, coughing or pressure can make it worse, and drawing the knees up may relieve it slightly' }],
        more: [
        { t: 'The pain usually moves after a few hours. [NHS]', full: 'Appendicitis pain usually begins around the navel and moves to the right lower abdomen after a few hours, worsening. Movement, coughing or pressure can make it worse, and drawing the knees up may relieve it slightly' }] },
      { h: 'Spotting it', section: 'Presentation', rows: [4, 6, 19, 35], pts: [
        { t: 'Pain can be milder, slower or in a different place, more often in pregnancy, young children and older people. [NHS]', full: 'Some people with appendicitis have milder, slower or differently located pain, more often in pregnancy, young children and older people. Other symptoms can include nausea or vomiting, poor appetite, fever, constipation or diarrhoea, more frequent urination or sudden confusion in older people' },
        { t: 'Right lower quadrant pain, fever, raised white cells and local peritoneal signs are the traditional picture, but examination alone may not be enough. [Rincon 2026]', full: 'The diagnosis of acute appendicitis was traditionally based on right lower quadrant pain, fever, a raised white cell count and localised peritoneal signs, but clinical assessment alone may not be enough because the presentation varies widely' },
        { t: 'Look-alikes include ectopic pregnancy, a ruptured ovarian cyst, pelvic inflammatory disease, urinary infection, kidney stones, gallstones and Crohn\'s disease. It should not be self-diagnosed. [NHS]', full: 'Other causes of abdominal pain include urinary infection, kidney or gallstones, irritable bowel syndrome or Crohn\'s disease, pelvic inflammatory disease or a ruptured ovarian cyst, and ectopic pregnancy. Do not self-diagnose; seek medical help if concerned' },
        { t: 'In many older patients it looks like ileus or bowel obstruction. [Fugazzola 2020]', full: 'Many elderly patients with acute appendicitis have signs and symptoms that fit ileus or bowel obstruction' }] },
      { h: 'When the pain suddenly eases', section: 'Complications', rows: [5, 12, 16, 38], pts: [
        { t: 'Without prompt treatment the appendix can rupture. Pain may briefly improve, then severe pain usually spreads across the abdomen. [NHS]', full: 'Without prompt treatment, the appendix can rupture and pain may briefly improve suddenly. Severe pain usually then spreads throughout the abdomen and movement may be very painful' },
        { t: 'Perforation can cause peritonitis, life-threatening sepsis, an abscess, bowel obstruction or pregnancy problems. [NHS]', full: 'A perforated appendix can cause peritonitis, life-threatening sepsis, a painful abscess, bowel obstruction or pregnancy problems. These complications require urgent surgery and antibiotics' },
        { t: 'Severe abdominal pain with confusion, blotchy or paler skin, or difficulty breathing could be sepsis: treat it as an emergency. [NHS]', full: 'When appendicitis is possible, emergency care (999 or A&E) is needed for severe abdominal pain, or for confusion, blotchy or paler than usual skin or difficulty breathing, which could be signs of sepsis' },
        { t: 'With an appendicolith, it may progress to gangrene or perforation even on antibiotics. [Rincon 2026]', full: 'In appendicitis with an appendicolith, inflammation may progress to gangrene or perforation even in patients receiving antibiotics' }] },
      { h: 'Tests', section: 'Investigations', rows: [8, 20, 21, 22, 39], pts: [
        { t: 'Examine the abdomen for pain and swelling. Tests may include blood, urine, ultrasound or CT, and a pregnancy test if pregnancy is possible. No test finds every case. [NHS]', full: 'Suspected appendicitis requires abdominal examination for pain and swelling and hospital testing and care. Tests may include blood and urine tests, ultrasound or CT for appendix swelling and a pregnancy test if pregnancy is possible. No test detects every case and mimics make diagnosis difficult. Doctors sometimes observe for a few hours, or may advise surgery without more tests when appendicitis is very likely or rupture is possible' },
        { t: 'Ultrasound is widely used, particularly in younger patients and in pregnancy, because it uses no ionising radiation. [Rincon 2026]', full: 'For appendicitis, ultrasound is widely used, particularly in younger patients and in pregnancy, because it involves no ionising radiation' },
        { t: 'CT is currently considered the most accurate imaging test in adults. [Rincon 2026]', full: 'Computed tomography (CT) is currently considered the most accurate imaging test for diagnosing acute appendicitis in adults' },
        { t: 'If ultrasound is inconclusive, CT is often used to confirm it and show how severe it is. [Rincon 2026]', full: 'When ultrasound for appendicitis is inconclusive, CT is frequently used to confirm the diagnosis and assess how severe the disease is' },
        { t: 'In pregnancy, MRI is suggested after an inconclusive ultrasound, if it is available. [Di 2020]', full: 'In pregnant patients with suspected appendicitis, MRI is suggested, if it is available, after an inconclusive ultrasound' }] },
      { h: 'Surgery or antibiotics?', section: 'Management', rows: [9, 26, 27, 28, 29, 30, 59, 61], pts: [
        { t: 'It is usually treated by taking the appendix out, as soon as possible. [NHS]', full: 'Appendicitis is usually treated by appendectomy. The appendix is not needed, so removal is not harmful. Surgery is done as soon as possible if needed, though a few hours\' wait may be necessary, and it usually lasts about an hour' },
        { t: 'Antibiotics instead of surgery are sometimes possible: if the infection hasn\'t spread and surgery is high risk for them. [NHS]', full: 'Treating appendicitis with antibiotics rather than surgery is sometimes possible, and may be recommended if the infection has not spread and surgery is high risk for the person' },
        { t: 'Appendicectomy remains the definitive treatment, with a very low risk of recurrence. [Rincon 2026]', full: 'Appendicectomy remains the definitive treatment for appendicitis, with a very low risk of recurrence, while growing evidence supports antibiotics without surgery as a feasible alternative in carefully selected patients', uk: 0 },
        { t: 'Keyhole surgery is preferred in most centres: less pain, a shorter stay and a faster recovery than open surgery. [Rincon 2026]', full: 'For acute appendicitis, laparoscopic appendicectomy is currently preferred in most centres because, compared with open surgery, it is associated with less pain after the operation, a shorter hospital stay, faster recovery and an earlier return to normal activities', uk: 0 },
        { t: 'Antibiotics alone are generally only for selected, stable patients with uncomplicated appendicitis on imaging who can be followed up closely. [Rincon 2026]', full: 'Antibiotic therapy instead of surgery is generally considered appropriate only for carefully selected patients with uncomplicated appendicitis confirmed on imaging who are clinically stable and able to have close follow-up', uk: 0 },
        { t: 'An appendicolith is one of the most consistent predictors that antibiotics alone will fail. [Rincon 2026]', full: 'An appendicolith is one of the most consistently reported predictors that antibiotic treatment of uncomplicated appendicitis will fail' }],
        more: [
        { t: 'Antibiotics may be a reasonable first treatment in selected patients, but recurrence and later appendicectomy are more likely. [Rincon 2026]', full: 'In selected patients with uncomplicated appendicitis, antibiotic therapy may be a reasonable first treatment, although it is associated with a higher risk of recurrence and later appendicectomy', uk: 0 },
        { t: 'Keyhole surgery uses a few small cuts and a camera. Some need a larger cut, low on the right. [NHS]', full: 'In an appendectomy, the surgery that usually treats appendicitis, the surgeon makes some small cuts in the abdomen and uses a thin tube with a camera to see the appendix (keyhole surgery); sometimes a larger cut in the lower right side of the abdomen is needed (open surgery)' }] },
      { h: 'If it is complicated', section: 'Management', rows: [18, 31, 32, 60, 62], pts: [
        { t: 'An appendix mass usually needs antibiotics first, then surgery a few weeks later if there are still symptoms. [NHS]', full: 'Sometimes appendicitis causes a lump where part of the abdomen and bowel stick to the appendix, called an appendix mass; this usually needs antibiotics first, and then surgery a few weeks later if there are still symptoms' },
        { t: 'Generalised peritonitis needs urgent surgery. [Rincon 2026]', full: 'In complicated appendicitis, patients with generalised peritonitis require urgent surgery, whereas those with a localised abscess or phlegmon may first be managed with antibiotics and, when appropriate, percutaneous drainage, followed by interval appendicectomy in selected cases', uk: 0 },
        { t: 'A localised abscess or phlegmon may first be treated with antibiotics and, when appropriate, a drain. Selected patients have the appendix out later. [Rincon 2026]', full: 'Complicated appendicitis with a localised abscess or phlegmon may be managed at first with antibiotics and, when appropriate, percutaneous drainage, followed by interval appendicectomy in selected cases', uk: 0 }],
        more: [
        { t: 'Uncomplicated means an inflamed appendix with no perforation, abscess, phlegmon or diffuse peritonitis. [Rincon 2026]', full: 'Uncomplicated acute appendicitis is generally defined as inflammation of the appendix without evidence of perforation, abscess, phlegmon or diffuse peritonitis' },
        { t: 'Problems from surgery are rare: wound infection, bleeding, an abscess, scar tissue that can block the bowel, or appendicitis in a stump left behind. [NHS]', full: 'Complications during or after surgery to remove the appendix (an appendectomy) are rare, and can include the wound becoming infected; bleeding; scar tissue forming (adhesions), which can cause a blockage in the bowel in rare cases; an abscess forming where the appendix was removed; and appendicitis coming back in the small part of the appendix that was not removed (stump appendicitis)' }] },
      { h: 'Older people: easy to miss', section: 'Complications', rows: [34, 36], pts: [
        { t: 'Older patients have more perforation, higher mortality, lower diagnostic accuracy and a longer delay before admission than younger people. [Fugazzola 2020]', full: 'Elderly patients with acute appendicitis, compared with younger people, have higher mortality, a higher perforation rate, lower diagnostic accuracy, a longer delay before admission, more complications after surgery and a higher risk of colonic and appendiceal cancer' },
        { t: 'Do not base the diagnosis only on raised white cells and CRP, but let them prompt more tests. [Fugazzola 2020]', full: 'In elderly patients, the diagnosis of acute appendicitis should not be based only on a raised white cell count and CRP, though these should prompt further diagnostic tests' }],
        read_more: [{ t: 'NHS: Appendicitis', url: 'https://www.nhs.uk/conditions/appendicitis/' }] }
    ],
    remember: [
      'A sudden, brief improvement in pain can mean the appendix has ruptured.',
      'In older people, a raised white cell count and CRP alone should not make the diagnosis, but should prompt more tests.',
      'Peritonitis or sepsis from a perforated appendix needs urgent surgery and antibiotics.'
    ],
    predict: { q: 'A patient with right-sided belly pain says it has suddenly eased. Good news?', opts: ['Not always: the appendix may have ruptured', 'Yes: the inflammation is settling', 'Yes: it rules out appendicitis'], a: 0, step: 2, why: 'Pain may briefly improve when the appendix ruptures. Severe pain usually then spreads across the abdomen.', rows: [5, 12] },
    explain: { q: 'Why is it worrying when someone with suspected appendicitis suddenly feels better?', check: ['The appendix can rupture, and pain may briefly improve', 'Severe pain usually then spreads across the abdomen', 'Perforation can cause peritonitis and life-threatening sepsis, which need urgent surgery and antibiotics'], rows: [5, 12] },
    sources: [
      { t: 'Rincon Mora SA. Current Management of Uncomplicated Acute Appendicitis: A Narrative Review of Nonoperative and Surgical Strategies. Cureus. 2026. https://doi.org/10.7759/cureus.106086. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.106086' },
      { t: 'Krzyzak M, Mulrooney SM. Acute Appendicitis Review: Background, Epidemiology, Diagnosis, and Treatment. Cureus. 2020. https://doi.org/10.7759/cureus.8562. Licensed under CC BY 3.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.8562' },
      { t: 'Appendicitis, www.nhs.uk (updated 2024-08-09). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/appendicitis/' },
      { t: 'Fugazzola P, Ceresoli M, Agnoletti V et al. The SIFIPAC/WSES/SICG/SIMEU guidelines for diagnosis and treatment of acute appendicitis in the elderly (2019 edition). World Journal of Emergency Surgery: WJES. 2020. https://doi.org/10.1186/s13017-020-00298-0. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13017-020-00298-0' },
      { t: 'Di Saverio S, Podda M, De Simone B et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World Journal of Emergency Surgery: WJES. 2020. https://doi.org/10.1186/s13017-020-00306-3. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13017-020-00306-3' }
    ],
    must: ['First steps while waiting for surgery'],
    gaps: [
      { t: 'Which antibiotics to give and for how long' },
      { t: 'How appendicitis differs in young children' },
      { t: 'What the scoring systems\' cut-offs mean' },
      { t: 'What to do if the appendix looks normal at surgery' },
      { t: 'First steps while waiting for surgery' },
      { t: 'Testicular and ovarian torsion, which can look the same' }
    ]
  },
  // built:Appendicitis:end
  // built:Ectopic pregnancy:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Ectopic pregnancy': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers where an ectopic pregnancy implants and why, symptoms and rupture, pregnancy tests and ultrasound, expectant management, methotrexate, surgery and follow-up. The gaps list hCG cut-offs, anti-D and why the pain is felt in the shoulder.',
    idea: 'In an ectopic pregnancy the fertilised egg implants outside the womb, usually in a fallopian tube. If the tube ruptures, it needs emergency surgery.',
    steps: [
      { h: 'Where it goes wrong', section: 'Pathophysiology', rows: [3, 16, 17, 18, 20, 21, 22], pts: [
        { t: 'Infection, particularly with chlamydia, can inflame and damage the tube, so the embryo implants in the wrong place. [Flanagan 2023]', full: 'Pelvic infection, particularly with Chlamydia trachomatis, can raise the risk of tubal ectopic pregnancy by ascending and inflaming the fallopian tube (salpingitis), which damages it and leads to abnormal embryo implantation' },
        { t: 'A previous tubal ectopic is the biggest risk factor for another. [Flanagan 2023]', full: 'A previous tubal ectopic pregnancy is the biggest risk factor for another one' },
        { t: 'Other risks include pelvic inflammatory disease, assisted conception, smoking, older age, an intrauterine device and inflammatory bowel disease. [Flanagan 2023]', full: 'Risk factors for ectopic pregnancy, including tubal damage, an intrauterine device, maternal age, smoking, assisted reproductive technologies (ART), air pollution, pelvic inflammatory disease and inflammatory bowel disease (IBD), are generally conditions that are associated with changes in the structure or function of the fallopian tube' },
        { t: 'Pregnancy with a coil in place is rare, but if it happens it is more likely to be ectopic. [NHS]', full: 'Previous fallopian tube surgery, such as an unsuccessful female sterilisation, and pregnancy while using an IUD or IUS are associated with higher ectopic pregnancy risk. Pregnancy while using these devices is rare, but if it occurs the pregnancy is more likely to be ectopic' },
        { t: 'Most women with an ectopic have no significant risk factor that could have predicted it. [Flanagan 2023]', full: 'Most women with an ectopic pregnancy have no significant risk factor that could have predicted it' },
        { t: 'Less often it implants in the ovary, cervix, abdominal cavity or a caesarean scar. [Flanagan 2023]', full: 'Ectopic pregnancy most commonly occurs in the fallopian tube; other sites of implantation include the ovary, cervix, abdominal cavity and caesarean section scars' }],
        more: [
        { t: 'Heterotopic pregnancy: one embryo in the womb and another outside it at the same time. [Flanagan 2023]', full: 'A heterotopic pregnancy is an embryo in the uterine cavity at the same time as another embryo implanted outside it' }] },
      { h: 'The warning signs', section: 'Presentation', rows: [4, 5, 6, 23, 24], pts: [
        { t: 'It can cause a missed period, low one-sided abdominal pain and vaginal bleeding. There can also be shoulder tip pain, brown watery discharge, and discomfort when passing urine or stool. [NHS]', full: 'Ectopic pregnancy can cause a combination of a missed period and other pregnancy signs, low one-sided abdominal pain, vaginal bleeding or brown watery discharge, shoulder tip pain, and discomfort with urination or defecation' },
        { t: 'Bleeding is more often spotting or light, and pain is more likely one-sided than central. [Flanagan 2023]', full: 'In tubal ectopic pregnancy, the bleeding is more commonly spotting or light, and the pain is more likely to be one-sided than central' },
        { t: 'Diarrhoea, vomiting or dizziness may not be recognised as an ectopic, so a pregnancy test might not be done. [Flanagan 2023]', full: 'Diarrhoea, vomiting or dizziness from a tubal ectopic pregnancy may not be recognised as a possible ectopic at first, so a pregnancy test might not be done' },
        { t: 'Some women mistake the bleeding for a period and do not know they are pregnant. [NHS]', full: 'Some women mistake bleeding from an ectopic pregnancy for a regular period and do not realise they are pregnant' }],
        more: [
        { t: 'Symptoms usually start between the fourth and twelfth weeks of pregnancy. [NHS]', full: 'Symptoms, when present tend to develop between the fourth and twelfth weeks of pregnancy' }] },
      { h: 'Has it ruptured?', section: 'Complications', rows: [8, 14, 31, 45], pts: [
        { t: 'Sudden, sharp, intense abdominal pain with severe dizziness or fainting, nausea and marked pallor may mean rupture: an emergency. [NHS]', full: 'A combination of sudden, sharp, intense abdominal pain, severe dizziness or fainting, nausea and marked pallor may indicate a ruptured fallopian tube and warrants calling 999 for an ambulance or going to the nearest A&E immediately' },
        { t: 'Test for pregnancy at once in any woman of reproductive age who is acutely unwell, for example with shoulder tip pain, fainting or shock. [Flanagan 2023]', full: 'Women of reproductive age who are acutely unwell, for example with shoulder tip pain, fainting or shock, which can be signs of a ruptured tubal ectopic pregnancy, should be tested for pregnancy immediately' },
        { t: 'On ultrasound, a moderate to large amount of free fluid in the pelvis, or any in Morison\'s pouch, suggests rupture. [Boivin 2026]', full: 'A moderate to large amount of free fluid in the pelvis, or any fluid in the hepatorenal space (Morison\'s pouch), suggests a ruptured ectopic pregnancy' },
        { t: 'If the tube ruptures, it needs emergency surgery to stop the bleeding. [NHS]', full: 'A ruptured fallopian tube requires emergency surgery through a larger abdominal incision (laparotomy) to stop the bleeding and repair the fallopian tube if possible' }] },
      { h: 'Finding the pregnancy', section: 'Investigations', rows: [10, 27, 28, 29, 30, 43], pts: [
        { t: 'Transvaginal ultrasound is the usual way to diagnose it. [NHS]', full: 'Ectopic pregnancy is usually diagnosed using transvaginal ultrasound' },
        { t: 'No pregnancy in the womb with a raised hCG should make you suspect an ectopic. [Boivin 2026]', full: 'No intrauterine pregnancy on transvaginal ultrasound with a raised hCG should raise suspicion for ectopic pregnancy' },
        { t: 'If the scan finds no pregnancy anywhere and hCG is positive, it is a pregnancy of unknown location. [Flanagan 2023]', full: 'In possible ectopic pregnancy, a pregnancy of unknown location means a positive serum hCG when transvaginal ultrasound does not identify either a normally located or an ectopic pregnancy' },
        { t: 'That may be an early pregnancy, an ectopic, a miscarriage or a molar pregnancy. Use the history, the clinical picture and the hCG trend. [Boivin 2026]', full: 'A pregnancy of undetermined location on ultrasound may represent an early pregnancy, an ectopic pregnancy, a miscarriage or a molar pregnancy, so it is interpreted with the history, the clinical picture, and the hCG level and trend' },
        { t: 'Repeat the hCG. In an ectopic it tends to be lower and rise more slowly than in a normal pregnancy. [NHS]', full: 'Repeated blood hCG tests may help to identify ectopic pregnancies not found on ultrasound, because hCG tends to be lower and rise more slowly than in a normal pregnancy' },
        { t: 'Some ectopics can rupture while hCG is still too low for a normal pregnancy to show on a scan. [Flanagan 2023]', full: 'Some tubal ectopic pregnancies can rupture while the hCG level is still below the level at which a normal pregnancy should be visible on ultrasound' }] },
      { h: 'Watch it, or methotrexate', section: 'Management', rows: [12, 13, 33, 34, 35, 36, 53, 54, 55, 57], pts: [
        { t: 'Three options: watch closely, methotrexate, or surgery. [NHS]', full: 'For someone with an ectopic pregnancy, the main treatment options are careful monitoring to see whether treatment is necessary, a medicine called methotrexate to stop the pregnancy growing, and surgery to remove the pregnancy, usually along with the affected fallopian tube' },
        { t: 'Watching may be enough with no or mild symptoms and an ectopic that is very small or can\'t be found: it may well resolve by itself. [NHS]', full: 'Someone with no or mild symptoms and an ectopic pregnancy that is very small or cannot be found may need only close monitoring, called expectant management, because there is a good chance the pregnancy will resolve by itself' },
        { t: 'Watching means regular blood tests until hCG is no longer found. If it rises or does not fall, they may need treatment. [NHS]', full: 'In expectant management of ectopic pregnancy, regular blood tests are likely, to check that the level of hCG in the blood is going down, needed until the hormone is no longer found, and further treatment may be needed if the hormone level does not go down or it increases' },
        { t: 'Early ectopics where watching is unsuitable may have one methotrexate injection. [NHS]', full: 'Early-diagnosed ectopic pregnancy where active monitoring is unsuitable may be treated with methotrexate, given as one injection into the buttock to stop the pregnancy growing' },
        { t: 'Methotrexate blocks folate and stops DNA replication, so it hits the pregnancy\'s rapidly dividing cells. [Flanagan 2023]', full: 'Methotrexate treats tubal ectopic pregnancy because it is a folate antagonist that prevents DNA replication, so it targets the rapidly dividing cells of the pregnancy' },
        { t: 'Regular blood tests check it is working. Sometimes a second dose is needed, and surgery may be if it fails. [NHS]', full: 'After methotrexate for ectopic pregnancy, regular blood tests are done to check that treatment is working; a second dose is sometimes needed, and surgery may be necessary if it does not work' }],
        more: [
        { t: 'The size limit for watching is less than 35 mm, with no visible heartbeat. [Flanagan 2023]', full: 'The size limit for expectant management of a tubal ectopic pregnancy is less than 35 mm, with no visible heartbeat', uk: 0 },
        { t: 'The choice depends on things like symptoms, the size of the fetus and the hCG level. [NHS]', full: 'For ectopic pregnancy, doctors recommend what they think is the most suitable of the main treatment options, depending on factors such as the symptoms, the size of the foetus, and the level of pregnancy hormone (human chorionic gonadotropin, or hCG) in the blood' },
        { t: 'The tube can still rupture after methotrexate, so they are told what to look out for. [NHS]', full: 'After treatment of an ectopic pregnancy with methotrexate, there is also a chance of the fallopian tube rupturing, and the woman is told what to look out for and what to do if she thinks this has happened' },
        { t: 'The higher the hCG at diagnosis, the more likely it is to fail. [Mendonça 2026]', full: 'In ectopic pregnancy treated with methotrexate, higher hCG levels at the time of diagnosis are associated with a greater risk that medical treatment will fail', uk: 0 }] },
      { h: 'Surgery', section: 'Management', rows: [37, 38, 40, 51, 56], pts: [
        { t: 'In keyhole surgery the whole tube is removed if the other one looks healthy. If not, removing just the pregnancy may be tried. [NHS]', full: 'During a laparoscopy for ectopic pregnancy, the entire fallopian tube containing the pregnancy is removed if the other fallopian tube looks healthy; otherwise, removing the pregnancy without removing the whole tube may be attempted' },
        { t: 'Surgery is needed for significant pain, a live ectopic, blood in the abdomen or a high hCG (level in the full wording), or if other treatment has failed. [Flanagan 2023]', full: 'Surgical management of tubal ectopic pregnancy (tEP) remains a necessary treatment either because a woman has significant pain, live tEP, haemoperitoneum or serum hCG > 3000–5000 IU/l, or when other medical management efforts have failed to resolve a tEP', uk: 0 },
        { t: 'Keyhole surgery is now usual. Open surgery may be needed for rupture with hypovolaemic shock. [Flanagan 2023]', full: 'Laparoscopy has largely replaced laparotomy for tubal ectopic pregnancy, but a laparotomy may be necessary when a patient has a ruptured ectopic and is in hypovolaemic shock', uk: 0 },
        { t: 'If the tube is opened and kept (salpingostomy), check hCG again and again. Tissue can persist and may need methotrexate. [Flanagan 2023]', full: 'After salpingostomy for tubal ectopic pregnancy, which conserves the tube, serial hCG measurements are recommended because trophoblast can persist, and methotrexate may be needed if hCG does not fall', uk: 0 },
        { t: 'If they are RhD negative, they are given anti-D after surgery. [NHS]', full: 'After either type of surgery for ectopic pregnancy, a treatment called anti-D rhesus prophylaxis is given if the blood type is RhD negative; this involves an injection of a medicine that helps to prevent haemolytic disease of the fetus and newborn (HDFN), or rhesus disease, in future pregnancies' }] },
      { h: 'Afterwards', section: 'Management', rows: [41, 44], pts: [
        { t: 'Most women can get pregnant again, even after losing a tube. [NHS]', full: 'Most women who have had an ectopic pregnancy will be able to get pregnant again, even if a fallopian tube has been removed' },
        { t: 'Usually wait at least 3 months after methotrexate before the next pregnancy, because the medicine could harm the baby. [NHS]', full: 'After methotrexate for ectopic pregnancy, it is usually recommended to wait at least 3 months before becoming pregnant again, because the medicine could harm the baby' }],
        read_more: [{ t: 'NHS: Ectopic pregnancy', url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/' }] }
    ],
    remember: [
      'Raised hCG and no pregnancy in the womb: suspect an ectopic.',
      'Most women with an ectopic had no significant risk factor to predict it.',
      'Some can rupture while the hCG is still low.'
    ],
    predict: { q: 'hCG is raised but the scan shows no pregnancy in the womb. What do you think?', opts: ['Suspect an ectopic pregnancy', 'It is simply too early to see, so reassure', 'It must be a miscarriage'], a: 0, step: 3, why: 'No intrauterine pregnancy with a raised hCG should raise suspicion of an ectopic. Early pregnancy and miscarriage are possible too, so nothing is settled yet.', rows: [30, 28] },
    explain: { q: 'Why doesn\'t an empty womb on ultrasound just mean a very early pregnancy?', check: ['It could be an early pregnancy, but also a miscarriage or a molar pregnancy', 'Suspect an ectopic pregnancy', 'Some ectopics can rupture while the hCG is still low'], rows: [28, 29, 30] },
    sources: [
      { t: 'Flanagan HC, Duncan WC, Lin C et al. Recent advances in the understanding of tubal ectopic pregnancy. Faculty Reviews. 2023. https://doi.org/10.12703/r/12-26. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.12703/r/12-26' },
      { t: 'Overview - Ectopic pregnancy, www.nhs.uk (updated 2022-08-23). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/' },
      { t: 'Symptoms - Ectopic pregnancy, www.nhs.uk (updated 2022-08-23). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/' },
      { t: 'Boivin Z, Moore CL, Liu RB. Evaluation of Pregnancy and Associated Complications Using POCUS: A Narrative Review. POCUS Journal. 2026. https://doi.org/10.24908/pocusj.v11i02.20295. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.24908/pocusj.v11i02.20295' },
      { t: 'Treatment - Ectopic pregnancy, www.nhs.uk (updated 2022-08-23). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/treatment/' },
      { t: 'Diagnosis - Ectopic pregnancy, www.nhs.uk (updated 2022-08-23). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/diagnosis/' },
      { t: 'Mendonça LP, da Fonseca EC. Effectiveness of single-dose methotrexate in the treatment of ectopic pregnancy: a retrospective study. Revista Brasileira de Ginecologia e Obstetrícia. 2026. https://doi.org/10.61622/rbgo/2026rbgo28. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.61622/rbgo/2026rbgo28' }
    ],
    must: ['The first steps when someone has collapsed', 'Where to send someone stable with pain or bleeding'],
    gaps: [
      { t: 'The hCG cut-offs for each treatment' },
      { t: 'Who needs anti-D' },
      { t: 'Why the pain is felt in the shoulder tip' },
      { t: 'The first steps when someone has collapsed' },
      { t: 'Who should not have methotrexate' },
      { t: 'Where to send someone stable with pain or bleeding' },
      { t: 'What you may find when you examine her' }
    ]
  },
  // built:Ectopic pregnancy:end
  // built:Meningitis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Meningitis': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers how infection reaches the meninges, the common causes by age, symptoms in adults and babies, lumbar puncture findings, first treatment, and hearing and other after-effects. The gaps list contact management, why a rash may not blanch, brain imaging before lumbar puncture and adult antibiotic choice.',
    idea: 'Meningitis is infection of the layers around the brain and spinal cord. Most people recover fully from the viral kind; the bacterial kind is rarer, but can kill or leave lasting damage.',
    steps: [
      { h: 'How do germs get there?', section: 'Pathophysiology', rows: [17, 18, 19], pts: [
        { t: 'In bacterial meningitis, bacteria often first settle on mucosal surfaces, then enter the bloodstream and cross the barriers of the brain. [Herold 2019]', full: 'In bacterial meningitis, colonisation of the mucosal surfaces is often the first step of disease progression, followed by dissemination into the bloodstream; once the pathogens have entered the bloodstream and successfully counteracted innate and adaptive immune defences, they have to translocate across the barriers of the brain to invade the CNS and cause severe inflammation' },
        { t: 'They can also spread directly, from sinusitis or mastoiditis, and then multiply in the subarachnoid space. [Zainel 2021]', full: 'Meningitis develops after the pathogen invades the central nervous system (CNS), either through the haematogenous route (bacteraemia) or by direct extension secondary to sinusitis or mastoiditis, and multiplies in the subarachnoid space' },
        { t: 'Persistent inflammation leads to decreased cerebral perfusion, cerebral oedema, raised intracranial pressure, metabolic disturbances and vasculitis. [Zainel 2021]', full: 'In meningitis, a persistent inflammatory state leads to decreased cerebral perfusion, cerebral oedema, raised intracranial pressure, metabolic disturbances, and vasculitis, all contributing to neuronal injury and ischaemia' }] },
      { h: 'Which germ, and in whom?', section: 'Pathophysiology', rows: [10, 11, 14, 15, 16, 38], pts: [
        { t: 'Beyond infancy, the commonest bacteria are Streptococcus pneumoniae, Haemophilus influenzae type b (Hib) and Neisseria meningitidis. [Schiess 2021]', full: 'Many different bacteria can cause meningitis; the most common pathogens are Streptococcus pneumoniae, Haemophilus influenzae type b (Hib) and Neisseria meningitidis, other than in infants, who are most commonly affected by Streptococcus agalactiae (group B streptococcus)' },
        { t: 'In neonates, group B streptococcus and Escherichia coli remain the leading causes. [Zainel 2021]', full: 'Group B Streptococcus (GBS) and Escherichia coli remain the leading causes of bacterial meningitis in neonates, with little change in incidence rates over time' },
        { t: 'Listeria monocytogenes, although an uncommon cause of bacterial meningitis, should be considered in neonates. [Zainel 2021]', full: 'Listeria monocytogenes, although an uncommon cause of bacterial meningitis, should be considered in neonates', uk: 0 },
        { t: 'Listeria can sometimes lead to meningitis or sepsis in babies and people with a weakened immune system. [NHS]', full: 'People who are pregnant, newborn babies, older people and people with a weakened immune system have a higher risk of serious problems from listeriosis, an infection caused by listeria bacteria; in babies and people with a weakened immune system it can sometimes lead to meningitis or sepsis' },
        { t: 'More common in babies, young children, teenagers, young adults, older people and people with weakened immunity. [NHS]', full: 'Meningitis can affect anyone and is more common in babies, young children, teenagers, young adults, older people and those with impaired immunity, such as people with HIV or receiving chemotherapy' },
        { t: 'NHS vaccines for children and teenagers cover major causes: MenB, MenACWY, pneumococcal, 6-in-1 and MMRV. [NHS]', full: 'Vaccination is among the safest and most effective ways to protect against meningitis. The NHS offers children and teenagers vaccines against major causes, such as MenB, MenACWY, pneumococcal, 6-in-1 and MMRV' }] },
      { h: 'How do you spot it?', section: 'Presentation', rows: [4, 5, 6, 34, 37, 44], pts: [
        { t: 'It comes on suddenly: fever, very cold hands and feet, a worsening severe headache, a stiff neck, pain in bright light, vomiting, seizures, confusion, drowsiness, or a rash that does not fade. The rash may be harder to see on brown or black skin. [NHS]', full: 'Meningitis symptoms develop suddenly and can include a high temperature, very cold hands and feet, a stiff neck, joint and muscle pain, a severe headache that is getting worse, eye pain with bright lights, seizures, vomiting and diarrhoea, confusion, being very sleepy or difficult to wake, and spots or a rash that does not fade when pressed with a glass, which may be harder to see on brown or black skin' },
        { t: 'Babies and young children may also refuse feeds, have a high-pitched cry, be stiff, floppy or unresponsive, or have a bulging soft spot. [NHS]', full: 'Babies and children under five may also show feeding refusal, an abnormal high-pitched cry, stiffness, floppiness or unresponsiveness, or a bulging soft spot' },
        { t: 'Early on it may look like flu, a stomach bug or a hangover, and a rash can be absent. [NHS]', full: 'Early meningitis symptoms may resemble influenza, a stomach bug or a hangover. A rash or spots can be absent, though it is important to know how to recognise them' },
        { t: 'In a baby or young child, watch for a weak or high-pitched cry, not feeding, not responding normally, being floppy or being hard to wake. [NHS]', full: 'A child who might have meningitis needs medical help immediately, for example with a weak, high-pitched or continuous cry, a rash that does not fade when pressed, not responding normally, not feeding, or being floppy, difficult to wake or more sleepy than usual' },
        { t: 'Not every symptom has to be there. Suspected meningitis needs medical help immediately. [NHS]', full: 'Suspected meningitis in an adult or child requires immediate medical help. Not all listed symptoms need be present; seek help immediately if you or your child is unwell and you suspect something seriously wrong' },
        { t: 'If you are worried it might be meningitis, call 999 or go to A&E. [NHS]', full: 'If you think you or your child might have meningitis, you need to get medical help immediately: call 999 or go to A&E if there are symptoms you are worried might be meningitis' }] },
      { h: 'How is it treated?', section: 'Management', rows: [24, 25, 39, 43], pts: [
        { t: 'Bacterial meningitis needs hospital treatment, usually for at least a week. That may include antibiotics and fluids into a vein, and oxygen through a mask. [NHS]', full: 'Bacterial meningitis needs to be treated in hospital, usually for at least a week; treatments may include antibiotics given directly into a vein, fluids given directly into a vein, and oxygen through a face mask' },
        { t: 'When suspicion of bacterial meningitis is high, treatment should start without delay. [Zainel 2021]', full: 'When there is a high clinical suspicion of bacterial meningitis, treatment should start without delay', uk: 0 },
        { t: 'Children: the usual first antibiotic is a cephalosporin such as cefotaxime or ceftriaxone, covering S. pneumoniae and N. meningitidis. [Zainel 2021]', full: 'In children with suspected bacterial meningitis, the usual empirical antibiotic is a cephalosporin such as cefotaxime or ceftriaxone, to cover Streptococcus pneumoniae and Neisseria meningitidis', uk: 0 },
        { t: 'All adults with suspected bacterial meningitis should be given empirical steroids: they reduce deaths in pneumococcal meningitis. [Ellis 2022]', full: 'All adults with suspected bacterial meningitis should be given empirical steroids; there is good evidence that corticosteroids reduce mortality in pneumococcal meningitis', uk: 0 }] },
      { h: 'How do you prove it?', section: 'Investigations', rows: [20, 22, 23, 42], bridge: 'Treatment has started, so what can the spinal fluid still tell you?', pts: [
        { t: 'Bacterial meningitis in children is diagnosed from the clinical features and cerebrospinal fluid from a lumbar puncture. [Kim 2021]', full: 'Bacterial meningitis in children is diagnosed from the clinical features and examination of cerebrospinal fluid obtained by lumbar puncture' },
        { t: 'Compared with viral meningitis, bacterial meningitis gives cerebrospinal fluid more white cells, more protein and less glucose. [Alnomasy 2021]', full: 'In a study comparing bacterial with viral meningitis, cerebrospinal fluid (CSF) had significantly more white cells and protein, and significantly less glucose, in the patients with bacterial meningitis' },
        { t: 'Gram staining and culture of the fluid is the traditional gold standard for confirming it and naming the bacterium. [Kim 2021]', full: 'The traditional gold standard for confirming meningitis and identifying the bacterium is Gram staining and culture of cerebrospinal fluid' },
        { t: 'False-negative results can occur when children receive antibiotic therapy before lumbar puncture. [Kim 2021]', full: 'In suspected meningitis, false-negative results on cerebrospinal fluid (CSF) Gram staining and culture can occur when children receive antibiotic therapy before lumbar puncture', uk: 0 }] },
      { h: 'What can it leave behind?', section: 'Complications', rows: [13, 28, 29, 30, 31, 32], pts: [
        { t: 'Bacterial meningitis can be fatal, or cause lasting loss of hearing or sight, seizures, and problems with movement or memory. [NHS]', full: 'Most people with viral meningitis recover fully and generally have no long-term problems. Bacterial meningitis is rarer, more serious and can be fatal or cause lasting loss of hearing or sight, seizures, difficulties moving or coordinating, and memory or concentration problems' },
        { t: 'Sensorial hearing loss is the most widely reported neurological sequela. [Zainel 2021]', full: 'Sensorial hearing loss is the most widely reported neurological sequela of bacterial meningitis' },
        { t: 'The hearing is lost when bacteria reach the cochlea and cause severe labyrinthitis. [Zainel 2021]', full: 'Hearing loss in bacterial meningitis results from severe labyrinthitis when bacteria reach the cochlea' },
        { t: 'Every child diagnosed with meningitis should have a hearing assessment, even if hearing loss is not suspected. [Zainel 2021]', full: 'Children diagnosed with meningitis should have a hearing assessment before discharge or within a month of it, even if hearing loss is not suspected', uk: 0 },
        { t: 'Young age, late presentation and Streptococcus pneumoniae are linked with a higher risk of neurological complications. [Zainel 2021]', full: 'Young age, late presentation and Streptococcus pneumoniae as the cause of bacterial meningitis are associated with a higher risk of neurological complications' }],
        more: [
        { t: 'Short term: seizures, focal neurological deficits and subdural effusions. Long term: hearing loss, cognitive impairment, hydrocephalus, learning disability and epilepsy. [Zainel 2021]', full: 'Complications of bacterial meningitis include seizures, focal neurological deficits and subdural effusions in the short term, and hearing loss, cognitive impairment, hydrocephalus, learning disability and epilepsy in the long term' }],
        read_more: [{ t: 'NHS: Meningitis', url: 'https://www.nhs.uk/conditions/meningitis/' }] }
    ],
    remember: [
      'Meningitis can be life-threatening without rapid treatment.',
      'No rash? It can still be meningitis.',
      'Bacterial meningitis can leave lasting loss of hearing or sight.'
    ],
    predict: { q: 'You suspect meningitis, but there is no rash. Does that rule it out?', opts: ['Yes: a rash always comes first', 'Yes: without a rash it is a milder illness', 'No: a rash can be absent'], a: 2, step: 2, why: 'A rash can be absent, and meningitis can be life-threatening without rapid treatment.', rows: [2, 5] },
    explain: { q: 'Why should a missing rash not reassure you about meningitis?', check: ['A rash can be absent', 'Meningitis can be life-threatening without rapid treatment'], rows: [2, 5] },
    sources: [
      { t: 'Herold R, Schroten H, Schwerk C. Virulence Factors of Meningitis-Causing Bacteria: Enabling Brain Entry across the Blood–Brain Barrier. International Journal of Molecular Sciences. 2019. https://doi.org/10.3390/ijms20215393. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ijms20215393' },
      { t: 'Zainel A, Mitchell H, Sadarangani M. Bacterial Meningitis in Children: Neurological Complications, Associated Risk Factors, and Prevention. Microorganisms. 2021. https://doi.org/10.3390/microorganisms9030535. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/microorganisms9030535' },
      { t: 'Schiess N, Groce NE, Dua T. The Impact and Burden of Neurological Sequelae Following Bacterial Meningitis: A Narrative Review. Microorganisms. 2021. https://doi.org/10.3390/microorganisms9050900. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/microorganisms9050900' },
      { t: 'Listeriosis, www.nhs.uk (updated 2023-11-10). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/listeriosis/' },
      { t: 'Meningitis, www.nhs.uk (updated 2026-06-12). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/meningitis/' },
      { t: 'Ellis J, Harvey D, Defres S et al. Clinical management of community-acquired meningitis in adults in the UK and Ireland in 2017: a retrospective cohort study on behalf of the National Infection Trainees Collaborative for Audit and Research (NITCAR). BMJ Open. 2022. https://doi.org/10.1136/bmjopen-2022-062698. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1136/bmjopen-2022-062698' },
      { t: 'Kim H, Roh Y, Yoon S. Blood Procalcitonin Level as a Diagnostic Marker of Pediatric Bacterial Meningitis: A Systematic Review and Meta-Analysis. Diagnostics. 2021. https://doi.org/10.3390/diagnostics11050846. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diagnostics11050846' },
      { t: 'Alnomasy SF, Alotaibi BS, Mujamammi AH et al. Microbial aspects and potential markers for differentiation between bacterial and viral meningitis among adult patients. PLoS ONE. 2021. https://doi.org/10.1371/journal.pone.0251518. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1371/journal.pone.0251518' }
    ],
    must: ['When a lumbar puncture is not safe', 'Giving antibiotics before reaching hospital', 'How to check a rash when you suspect meningitis'],
    gaps: [
      { t: 'Who among close contacts needs protection' },
      { t: 'Why a rash may not blanch' },
      { t: 'When a lumbar puncture is not safe' },
      { t: 'Blood cultures and blood PCR' },
      { t: 'Steroids in adults' },
      { t: 'When brain imaging comes before lumbar puncture' },
      { t: 'Antibiotic choice in adults' },
      { t: 'The age at which Listeria cover is added' },
      { t: 'How viral meningitis is managed' }
    ]
  },
  // built:Meningitis:end
  // built:Diabetic ketoacidosis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Diabetic ketoacidosis': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers how insulin deficiency leads to ketones, dehydration and acidosis, who gets DKA and what triggers it, how it can look, choosing and reading the tests, conditions that look similar, hospital treatment and its risks, and going home. The gaps list fluid, insulin and potassium doses, children, cerebral oedema and the hyperosmolar hyperglycaemic state.',
    idea: 'Without enough insulin, harmful ketones build up in the blood. It can be life-threatening, and needs urgent fluids and insulin in hospital.',
    steps: [
      { h: 'No insulin, so fat becomes ketones', section: 'Pathophysiology', rows: [16, 17, 18, 20, 27, 28], pts: [
        { t: 'Without insulin, fat breaks down freely. The liver turns the fatty acids into ketones. [Elendu 2023]', full: 'Without insulin, which normally impedes the breakdown of fat in adipocytes, free fatty acids become plentiful in the bloodstream; they are taken to liver mitochondria for oxidation, forming ketone bodies, including beta-hydroxybutyrate, acetone and acetoacetate' },
        { t: 'Beta-hydroxybutyrate adds most to the acidosis. Acetone gives the fruity smell. [Elendu 2023]', full: 'In diabetic ketoacidosis, three ketone bodies are produced: acetone (which causes the fruity odour), acetoacetate and beta-hydroxybutyrate; beta-hydroxybutyrate is the most prominent contributor to the metabolic acidosis' },
        { t: 'The liver and kidneys also make more glucose while the tissues use less, so glucose climbs. [Kostopoulou 2023]', full: 'Insulin deficiency combined with raised counter-regulatory hormones increases hepatic and renal glucose production through gluconeogenesis and glycogenolysis and reduces peripheral glucose use, resulting in hyperglycaemia, hyperosmolarity, increased lipolysis and ketone production' },
        { t: 'High glucose and ketones pull water and electrolytes out in the urine, causing dehydration. [Kostopoulou 2023]', full: 'High glucose and ketone levels in diabetic ketoacidosis cause osmotic diuresis, dehydration and loss of electrolytes' },
        { t: 'Treat it at once: it can lead to cerebral oedema, acute respiratory distress syndrome and sepsis. [Elendu 2023]', full: 'Diabetic ketoacidosis requires immediate emergency treatment because it can lead to life-threatening complications such as cerebral oedema, acute respiratory distress syndrome and sepsis' }],
        more: [
        { t: 'Lactic acid from poor perfusion adds to the acidosis. [Kostopoulou 2023]', full: 'Lactic acidosis due to hypoperfusion adds to the acidosis in diabetic ketoacidosis' }] },
      { h: 'Who gets it, and what sets it off', section: 'Pathophysiology', rows: [4, 13, 23, 24, 25, 26], pts: [
        { t: 'Usually type 1 diabetes, sometimes as its first sign, especially in children. It can also occur in type 2 diabetes that needs insulin. [NHS]', full: 'Diabetic ketoacidosis usually occurs in type 1 diabetes but can also occur in people with type 2 diabetes who need insulin, or at first presentation of undiagnosed type 1 diabetes, especially in children' },
        { t: 'The commonest trigger is missed treatment in type 1, and infection in type 2. [Elendu 2023]', full: 'The most common precipitant of diabetic ketoacidosis is nonadherence to treatment in type 1 diabetes, and infection in type 2 diabetes' },
        { t: 'Suspect it in anyone with diabetes and a serious illness such as infection, stroke or heart attack. Look for the illness and treat it too. [Elendu 2023]', full: 'In people with diabetes who have a concurrent infection, stroke, myocardial infarction or other serious illness, diabetic ketoacidosis should be suspected, and these intercurrent illnesses should be sought and treated aggressively', uk: 0 },
        { t: 'Possible triggers also include surgery, injury and menstruation. [NHS]', full: 'Possible triggers of diabetic ketoacidosis include illness, injury, surgery, menstruation and insufficient insulin' }],
        more: [
        { t: 'Other causes include excess alcohol, cocaine, methamphetamine and antipsychotics such as clozapine, risperidone and olanzapine. [Elendu 2023]', full: 'Missed treatment is the most common trigger of diabetic ketoacidosis in type 1 diabetes, and infection in type 2 diabetes; other causes are vascular events (such as acute coronary syndrome, stroke, critical limb ischaemia, bowel ischaemia and shock), excessive alcohol intake, illicit drugs such as cocaine and methamphetamine, and antipsychotics such as clozapine, risperidone and olanzapine' },
        { t: 'Badly given insulin injections can be the cause too. [Elendu 2023]', full: 'The event that most commonly precipitates diabetic ketoacidosis is usually a loss of insulin activity or an increased demand for insulin, which can occur through missed insulin doses, improper insulin administration or infection' }] },
      { h: 'How it looks', section: 'Presentation', rows: [29, 30, 31, 32, 33, 70, 71], pts: [
        { t: 'Look for thirst, passing more urine, deeper breathing, fruity breath, blurred vision, and feeling tired, sleepy or confused. [NHS]', full: 'Symptoms of diabetic ketoacidosis (DKA) include feeling thirsty, needing to pee more often, stomach pain, feeling sick or being sick, diarrhoea, breathing more deeply than usual, breath that smells fruity (like pear drop sweets or nail polish remover), feeling tired, sleepy or confused, and blurred vision' },
        { t: 'Deep, fast Kussmaul breathing may be present, a response to the acidosis. [Elendu 2023]', full: 'In diabetic ketoacidosis, Kussmaul respirations, a pattern of deep breathing and hyperventilation in response to metabolic acidosis, may be present' },
        { t: 'Nausea, vomiting and abdominal pain are common. [Elendu 2023]', full: 'Nausea, vomiting and abdominal pain are commonly seen in diabetic ketoacidosis and may be related to the combined effects of dehydration, hypokalaemia, ketonaemia and delayed gastric emptying' },
        { t: 'A tender abdomen may settle as the DKA is treated, or be the acute problem that set it off. [Elendu 2023]', full: 'In diabetic ketoacidosis, abdominal tenderness may resolve with treatment of the ketoacidosis, or reflect a more acute abdominal process that precipitated it' },
        { t: 'Look for dehydration: poor skin turgor, a dry axilla, a postural drop in blood pressure. [Elendu 2023]', full: 'In diabetic ketoacidosis, signs of dehydration, including poor skin turgor, reduced axillary sweat or postural hypotension, may be present on examination' },
        { t: 'With these symptoms, they should call 999 or go to A&E if they don\'t know their ketone levels or have never been diagnosed with diabetes. [NHS]', full: 'You should call 999 or go to A&E if you do not know your ketone levels but have symptoms of diabetic ketoacidosis (such as thirst and needing to pee more often, feeling sleepy or confused, and breath that smells fruity like pear drop sweets or nail polish remover), or you have symptoms of diabetic ketoacidosis and have not been diagnosed with diabetes' }],
        more: [
        { t: 'The breath may smell fruity. No smell does not rule it out. [Elendu 2023]', full: 'In diabetic ketoacidosis, the breath may smell fruity because of raised acetone, but the absence of this finding does not rule out diabetic ketoacidosis' }] },
      { h: 'Proving it', section: 'Investigations', rows: [22, 34, 35, 36, 38, 41, 51, 59], pts: [
        { t: 'The classic three are high glucose, ketones in the blood and metabolic acidosis. [Elendu 2023]', full: 'The diagnosis of diabetic ketoacidosis consists of a triad of hyperglycaemia, ketonaemia and metabolic acidosis' },
        { t: 'Measure pH or bicarbonate, for the diagnosis and the severity. A venous sample is probably enough unless breathing also needs assessing. [Elendu 2023]', full: 'In diabetic ketoacidosis, measuring pH or serum bicarbonate is essential for diagnosis and for estimating severity; a venous pH would probably be sufficient unless respiratory function must also be evaluated' },
        { t: 'A urine dipstick misses beta-hydroxybutyrate, the main ketone. If suspicion is high, a negative one does not exclude DKA. [Elendu 2023]', full: 'When clinical suspicion of diabetic ketoacidosis is high, a negative urine dipstick for ketones does not exclude it, because urine test sticks do not measure beta-hydroxybutyrate, the predominant ketone' },
        { t: 'Glucose can be normal or near normal (euglycaemic DKA). Causes include injected insulin, eating less, pregnancy, alcohol, liver failure and SGLT2 inhibitors. [Umpierrez 2024]', full: 'Euglycaemic diabetic ketoacidosis (with a normal or near-normal glucose) can be caused by several factors, including injected insulin, eating less, pregnancy, or impaired gluconeogenesis due to alcohol use, liver failure or SGLT2 inhibitor therapy' },
        { t: 'Think too of starvation or alcoholic ketoacidosis, lactic acidosis, uraemia, pancreatitis and heart attack (full list in the full wording). [Elendu 2023]', full: 'Differentials for diabetic ketoacidosis include starvation ketoacidosis, pancreatitis, alcoholic ketoacidosis, lactic acidosis, uraemia, overdose of diabetic medication, hyperosmolar hyperglycaemic nonketotic syndrome and myocardial infarction' }],
        more: [
        { t: 'Blood beta-hydroxybutyrate is preferred to urine for diagnosis and monitoring (American Diabetes Association). [Elendu 2023]', full: 'For diagnosing and monitoring diabetic ketoacidosis, the American Diabetes Association recommends blood measurement of beta-hydroxybutyrate as preferable to urine measurement' },
        { t: 'As DKA clears, beta-hydroxybutyrate turns into acetoacetate, so a urine dipstick can wrongly suggest no improvement. [Elendu 2023]', full: 'As diabetic ketoacidosis resolves, beta-hydroxybutyrate is oxidised to acetoacetate, so relying only on a urine ketone dipstick might give the impression that the condition is not improving', uk: 0 },
        { t: 'SGLT2 inhibitors now account for most cases of euglycaemic DKA. [Umpierrez 2024]', full: 'In recent years, use of SGLT2 inhibitors in people with type 1 or type 2 diabetes has accounted for the majority of cases of euglycaemic diabetic ketoacidosis' }],
        table: { cap: 'Two ways to test for ketones', head: ['Test', 'What to know'], rows: [
          ['Blood beta-hydroxybutyrate', 'The American Diabetes Association recommends it as preferable to urine for diagnosing and monitoring DKA'],
          ['Urine dipstick', 'Does not measure beta-hydroxybutyrate, so a negative result does not exclude DKA when suspicion is high. As DKA resolves, relying on it alone might give the impression of no improvement.']], src: 'Elendu 2023', uk: 0 } },
      { h: 'First treatment', section: 'Management', rows: [11, 42, 43, 45, 67, 68, 69], pts: [
        { t: 'DKA needs urgent hospital admission, with insulin, fluids and nutrients through a drip, and monitoring for complications. [NHS]', full: 'Diabetic ketoacidosis requires urgent hospital admission and intravenous insulin, fluids and nutrients, with monitoring for complications because it can sometimes affect the brain, heart or lungs' },
        { t: 'Fluid first, to restore the circulation and urine flow. [Elendu 2023]', full: 'In diabetic ketoacidosis, initial fluid therapy aims to increase intravascular volume and ensure sufficient urine flow', uk: 0 },
        { t: 'The first fluid is usually 0.9% sodium chloride. [Umpierrez 2024]', full: 'For diabetic ketoacidosis (DKA), most clinical guidelines recommend isotonic saline (0.9% sodium chloride solution) as the first resuscitation fluid', uk: 0 },
        { t: 'Then insulin, best as a continuous intravenous infusion. [Elendu 2023]', full: 'In diabetic ketoacidosis, regular insulin is best given by continuous intravenous infusion, because of its short half-life and simple titration', uk: 0 },
        { t: 'If they take an SGLT2 inhibitor, stop it as soon as you suspect DKA. [GOV.UK]', full: 'In patients taking an SGLT2 inhibitor (canagliflozin, dapagliflozin or empagliflozin), the SGLT2 inhibitor should be stopped immediately if diabetic ketoacidosis is suspected or diagnosed' }],
        more: [
        { t: 'Bring glucose and osmolality down gradually, correct the electrolytes and treat the trigger. [Elendu 2023]', full: 'Therapy goals in hyperglycaemic crises include improving circulatory volume and tissue perfusion, gradually reducing serum glucose and osmolality, correcting electrolyte imbalance, and identifying and promptly treating co-morbid precipitating causes', uk: 0 },
        { t: 'An SGLT2 inhibitor should not be restarted afterwards, unless another cause for the DKA was found and sorted. [GOV.UK]', full: 'In patients who had diabetic ketoacidosis while taking an SGLT2 inhibitor (canagliflozin, dapagliflozin or empagliflozin), treatment with any SGLT2 inhibitor should not be restarted unless another cause for the ketoacidosis was identified and resolved' }] },
      { h: 'Watch the potassium', section: 'Complications', rows: [46, 47, 48, 49, 55, 56, 57, 66], pts: [
        { t: 'Serum potassium is usually mildly or moderately high at first, because of the acidosis and lack of insulin. [Elendu 2023]', full: 'People with diabetic ketoacidosis who have acidosis and lack insulin have mild to moderate hyperkalaemia, due to the acidosis and insulin depletion' },
        { t: 'But the body\'s total potassium is low, even when the level looks normal. [Ciafardini 2026]', full: 'In diabetic ketoacidosis, despite an initial appearance of normal potassium concentration, total body potassium is actually low' },
        { t: 'Insulin therapy then lowers it. [Elendu 2023]', full: 'In diabetic ketoacidosis, insulin therapy decreases the serum potassium level' },
        { t: 'Start potassium replacement with the insulin, even if the level is normal. If it is high, wait until it settles, the kidneys work and they are passing urine. [Kostopoulou 2023]', full: 'In diabetic ketoacidosis, potassium replacement is almost always required and should be started together with insulin, even if the serum potassium is normal, so that hypokalaemia is prevented. In hyperkalaemia it should be held until potassium normalises, renal function is normal and the patient is passing urine', uk: 0 },
        { t: 'If potassium is low at diagnosis, replace it with the fluids and delay the insulin. [Kostopoulou 2023]', full: 'If hypokalaemia is present when diabetic ketoacidosis is diagnosed, potassium replacement should be started together with resuscitation fluids, and the initial insulin infusion should be delayed', uk: 0 },
        { t: 'If glucose falls before the ketones clear, stopping the insulin makes the ketones and acidosis worse. [Kostopoulou 2023]', full: 'In diabetic ketoacidosis, if the insulin infusion is stopped to avoid hypoglycaemia before the ketonaemia is corrected, ketonaemia and metabolic acidosis will get worse', uk: 0 }],
        more: [
        { t: 'So a normal potassium at the start is a warning: severe hypokalaemia can follow. [Elendu 2023]', full: 'A person with diabetic ketoacidosis might have a normal potassium before treatment starts, so clinicians should take caution to prevent severe hypokalaemia after starting insulin therapy', uk: 0 },
        { t: 'Glucose can fall fast too, so watch for hypoglycaemia. [Elendu 2023]', full: 'Managing severe diabetic ketoacidosis has challenges: for example, insulin therapy can rapidly drop blood glucose, increasing the risk of hypoglycaemia' }] },
      { h: 'Going home, and preventing the next one', section: 'Management', rows: [12, 14], pts: [
        { t: 'They can go home when ketones are at a safe level and they can eat and drink normally. Go over what caused it. [NHS]', full: 'After diabetic ketoacidosis, people can go home when ketones are at a safe level and they can eat and drink normally. The doctors discuss what caused the episode and how to reduce recurrence' },
        { t: 'People should keep taking insulin even when not eating, and avoid missing doses. [NHS]', full: 'To reduce the risk of diabetic ketoacidosis, people should continue taking insulin even when not eating and avoid missing doses' }],
        read_more: [{ t: 'NHS: Diabetic ketoacidosis', url: 'https://www.nhs.uk/conditions/diabetic-ketoacidosis/' }] }
    ],
    remember: [
      'Insulin lowers potassium, and the body\'s total is already low, so a normal level at the start is misleading.',
      'A negative urine dipstick for ketones does not exclude DKA when suspicion is high.'
    ],
    predict: { q: 'In DKA the potassium looks normal at first. Can you stop thinking about it?', opts: ['Yes: the body\'s potassium is fine', 'Yes: insulin will raise it', 'No: insulin will lower it'], a: 2, step: 5, why: 'Insulin lowers the serum potassium, and the body\'s total potassium is already low even when the level looks normal.', rows: [47, 66] },
    explain: { q: 'Why does a normal potassium at the start of DKA treatment not reassure you?', check: ['Acidosis and lack of insulin usually push serum potassium up', 'The body\'s total potassium is low, even when the level looks normal', 'Insulin therapy then lowers the serum potassium'], rows: [46, 66, 47] },
    sources: [
      { t: 'Elendu C, David JA, Udoyen A et al. Comprehensive review of diabetic ketoacidosis: an update. Annals of Medicine and Surgery. 2023. https://doi.org/10.1097/MS9.0000000000000894. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1097/MS9.0000000000000894' },
      { t: 'Kostopoulou E, Sinopidis X, Fouzas S et al. Diabetic Ketoacidosis in Children and Adolescents; Diagnostic and Therapeutic Pitfalls. Diagnostics. 2023. https://doi.org/10.3390/diagnostics13152602. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diagnostics13152602' },
      { t: 'Diabetic ketoacidosis, www.nhs.uk (updated 2023-06-08). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/diabetic-ketoacidosis/' },
      { t: 'Umpierrez GE, Davis GM, ElSayed NA et al. Hyperglycaemic crises in adults with diabetes: a consensus report. Diabetologia. 2024. https://doi.org/10.1007/s00125-024-06183-8. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s00125-024-06183-8' },
      { t: 'SGLT2 inhibitors: updated advice on the risk of diabetic ketoacidosis, www.gov.uk (updated 2016-04-18). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/drug-safety-update/sglt2-inhibitors-updated-advice-on-the-risk-of-diabetic-ketoacidosis' },
      { t: 'Ciafardini A, Vena W, Betella N et al. Diabetic Ketoacidosis: Considerations and Residual Controversies in Management After the 2024 ADA, EASD, JBDS, AACE, and DST Joint Consensus. Endocrine, Metabolic & Immune Disorders Drug Targets. 2026. https://doi.org/10.2174/0118715303374972250407065308. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.2174/0118715303374972250407065308' }
    ],
    gaps: [
      { t: 'Fluid, insulin and potassium doses' },
      { t: 'How children are treated differently' },
      { t: 'How cerebral oedema is recognised and treated' },
      { t: 'Hyperosmolar hyperglycaemic state' },
      { t: 'What to do with their usual insulin during treatment' },
      { t: 'How often to repeat each blood test' }
    ]
  },
  // built:Diabetic ketoacidosis:end
  // built:Anaphylaxis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Anaphylaxis': {
    shape: 'emergency',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers triggers and mast cell activation, how mediators cause airway, breathing and circulation problems, the diagnosis, adrenaline, reactions that do not settle, and follow-up. The gaps list exact observation times, doses for children, the details of allergy testing and how common anaphylaxis is around the world.',
    idea: 'Anaphylaxis is a sudden airway, breathing or circulation problem. Give intramuscular adrenaline early.',
    steps: [
      { h: 'Spotting it', section: 'Presentation', rows: [15, 16, 17, 18, 35, 36], pts: [
        { t: 'It is a clinical diagnosis: sudden airway, breathing or circulation symptoms, often with skin or mucosal changes. [Mehdi 2026]', full: 'Anaphylaxis is diagnosed clinically from the acute onset of airway, breathing or circulation symptoms, often with skin or mucosal changes' },
        { t: 'Severe anaphylaxis may occur without typical skin signs or shock. [Dodd 2021]', full: 'Severe anaphylaxis may occur without typical skin features or circulatory shock' },
        { t: 'Hives or angioedema alone are not anaphylaxis, but they may come before it. [Mehdi 2026]', full: 'Hives or angioedema alone do not amount to anaphylaxis, but they may come before a reaction that involves several body systems' },
        { t: 'It may also cause abdominal pain, vomiting and diarrhoea, particularly with a food trigger. Severe cases may bring confusion or a sense of doom. [Mehdi 2026]', full: 'Anaphylaxis may also cause abdominal pain, nausea, vomiting and diarrhoea, particularly when food is the trigger, and in severe cases confusion or a sense of impending doom' },
        { t: 'Tryptase may be raised and support the diagnosis, but its sensitivity is limited. It is not needed to diagnose or treat. [Mehdi 2026]', full: 'Serum tryptase may be raised in anaphylaxis and support the diagnosis, but it has limited sensitivity, is not needed for the diagnosis and does not guide acute treatment' },
        { t: 'A normal tryptase does not exclude anaphylaxis, and treatment should not wait for it. [Mehdi 2026]', full: 'A normal tryptase result does not exclude anaphylaxis, and treatment should not wait for laboratory confirmation' }] },
      { h: 'Adrenaline first', section: 'Management', rows: [21, 23, 38, 53, 54, 55], pts: [
        { t: 'Give adrenaline early, once anaphylaxis is recognised or suspected. [Dodd 2021]', full: 'In anaphylaxis, adrenaline should be given early, once symptoms are recognised or suspected' },
        { t: 'Inject it into the muscle of the outer thigh. [GOV.UK]', full: 'An intramuscular injection of adrenaline in the outer thigh is recommended by the Resuscitation Council as the treatment of choice for someone having an anaphylactic reaction' },
        { t: 'Adult dose: 0.5 mg into the muscle. [Dodd 2021]', full: 'In the treatment of anaphylaxis, the dose of adrenaline into a muscle for adults is 0.5 mg' },
        { t: 'Repeat it after 5 minutes if symptoms have not resolved. [Dodd 2021]', full: 'If symptoms of anaphylaxis do not resolve, intramuscular adrenaline should be repeated after 5 minutes' }],
        more: [
        { t: 'An auto-injector should be used without delay, even if there is doubt about how severe it is. [GOV.UK]', full: 'When anaphylaxis is suspected, an adrenaline auto-injector should be used without delay, even if there is doubt about how severe the event is' },
        { t: 'The thigh is used because adrenaline is absorbed quickly there. It reverses vasodilation, bronchospasm and mucosal swelling. [Mehdi 2026]', full: 'In anaphylaxis, intramuscular adrenaline is given into the anterolateral thigh, because it is absorbed quickly and reverses vasodilation, bronchospasm and mucosal swelling', uk: 0 }] },
      { h: 'Lie them flat and get help', section: 'Management', rows: [2, 5, 39, 42], pts: [
        { t: 'Lie them flat with the legs raised, or on the left side if pregnant. They can gently sit up if struggling to breathe. [GOV.UK]', full: 'A person with anaphylaxis should lie flat with the legs raised, or on the left side if pregnant, because this helps blood flow to the heart and vital organs; they can gently sit up if struggling to breathe' },
        { t: 'They should not stand or walk, even if they feel better. [NHS]', full: 'For suspected anaphylaxis, the NHS advises using an adrenaline auto-injector if available, following the device instructions, and calling 999 for an ambulance and saying anaphylaxis is suspected. Lie down, optionally raising the legs. If breathing is difficult, raise the shoulders or sit up slowly; if pregnant, lie on the left side. After an insect sting try to remove a sting still in the skin. Use a second injector if symptoms have not improved after five minutes. Do not stand or walk even if feeling better' },
        { t: 'Call for help and remove the trigger as well. [Ebisawa 2025]', full: 'In addition to adrenaline for anaphylaxis, the European Academy of Allergy and Clinical Immunology (EAACI) guidelines recommend removing the trigger, calling for help or assistance, and correcting the positioning of the patient', uk: 0 },
        { t: 'Call 999 if you suspect anaphylaxis. [NHS]', full: 'Anaphylaxis is a rapid, life-threatening allergic reaction that food, medicines or insect stings can cause. Call 999 if anaphylaxis is suspected' }] },
      { h: 'Oxygen and support, and if it does not settle', section: 'Management', rows: [26, 27, 28, 43, 57], pts: [
        { t: 'Treatments can include oxygen, and fluids through a drip. [NHS]', full: 'Anaphylaxis, which needs hospital treatment immediately, can be treated with adrenaline by injection or drip, oxygen, and fluids through a drip' },
        { t: 'Other support: high-flow oxygen, intravenous fluids, inhaled bronchodilators, and nebulised adrenaline for stridor on top of the intramuscular dose. [Ebisawa 2025]', full: 'Other second-line interventions recommended for the management of anaphylaxis include high-flow oxygen, intravenous (IV) fluids, inhaled short-acting bronchodilators, and nebulised adrenaline (if stridor, as a supplement to intramuscular adrenaline)', uk: 0 },
        { t: 'Breathing or circulation problems despite two appropriate doses: get urgent expert help to set up an adrenaline infusion. [Dodd 2021]', full: 'When breathing or circulation features of anaphylaxis persist despite two appropriate doses of adrenaline, the team should seek urgent expert help to set up an intravenous adrenaline infusion' },
        { t: 'Give intravenous crystalloid if the circulation is failing, or a bolus if the first adrenaline has not worked (weak recommendations). [Dodd 2021]', full: 'In anaphylaxis with haemodynamic compromise, intravenous crystalloid fluids should be infused, and in anaphylaxis refractory to initial adrenaline an intravenous crystalloid bolus is recommended as an adjunct to improve drug distribution; both are weak recommendations' }],
        more: [
        { t: 'Intravenous adrenaline is not for initial treatment, except around surgery by people skilled and experienced in its use. [Dodd 2021]', full: 'Intravenous adrenaline is not recommended for the initial treatment of anaphylaxis, except around surgery as an alternative to the intramuscular route, by people skilled and experienced in its use' }] },
      { h: 'What does not replace adrenaline', section: 'Management', rows: [19, 29, 30, 31, 32], pts: [
        { t: 'Antihistamines have no role in treating breathing or circulation symptoms, so it is suggested not to use them in initial emergency treatment (weak recommendation). [Dodd 2021]', full: 'In the initial emergency treatment of anaphylaxis, it is suggested that antihistamines are not used (a weak recommendation), because they have no role in treating respiratory or cardiovascular symptoms' },
        { t: 'They are suggested for skin symptoms, but must not delay adrenaline and fluids (weak recommendation). [Dodd 2021]', full: 'In anaphylaxis, antihistamines are suggested for skin symptoms (a weak recommendation), but their use must not delay treating respiratory or cardiovascular symptoms with adrenaline and intravenous fluids' },
        { t: 'Routine steroids are suggested against. They are reasonable if it is refractory, but only added on, never instead of adrenaline (weak recommendation). [Dodd 2021]', full: 'In anaphylaxis, routine use of corticosteroids is suggested against (weak recommendation), but it is reasonable to include them for refractory anaphylaxis, only as an adjunct and not in preference to adrenaline or other inotropes or vasopressors' },
        { t: 'Salbutamol may help lower airway symptoms after adrenaline, but not instead of more adrenaline. [Dodd 2021]', full: 'Beta-2 agonists such as salbutamol may be useful as an adjunct for lower respiratory symptoms of anaphylaxis after initial intramuscular adrenaline, but if respiratory symptoms persist they should not be used, inhaled or parenteral, as an alternative to further parenteral adrenaline' },
        { t: 'Some cases were first mistaken for severe asthma. They did not respond to injected bronchodilators but did respond to adrenaline. [Dodd 2021]', full: 'There are anecdotal reports of anaphylaxis first being misdiagnosed as severe asthma, which did not respond to parenteral bronchodilators but did respond to adrenaline, so parenteral beta-2 agonists such as intravenous salbutamol must not be used in preference to adrenaline for acute anaphylaxis' }] },
      { h: 'Why it hits so fast', section: 'Pathophysiology', rows: [9, 10, 11, 12, 13, 14], pts: [
        { t: 'Most often, the allergen cross-links IgE on mast cells and basophils, which rapidly release their contents. [Mehdi 2026]', full: 'Anaphylaxis is a severe, rapidly evolving systemic hypersensitivity reaction that can cause life-threatening airway, respiratory or circulatory compromise. It most commonly occurs through an immunoglobulin E (IgE)-mediated mechanism in which exposure to an allergen triggers cross-linking of IgE antibodies bound to high-affinity receptors on mast cells and basophils, leading to rapid cellular activation and degranulation' },
        { t: 'Histamine helps widen vessels and make them leak. Leukotrienes and prostaglandins are involved in bronchoconstriction. [Mehdi 2026]', full: 'In anaphylaxis, released mediators act on vessels and airways: histamine contributes to vasodilation and leaky vessels, while leukotrienes and prostaglandins are involved in bronchoconstriction and inflammation' },
        { t: 'Shock comes from lost venous tone and leaking vessels, sometimes with a weakened heart, so less blood returns to it. [Dodd 2021]', full: 'Anaphylactic shock comes from a profound loss of venous tone and fluid leaking from vessels, with possible impairment of the heart, which together reduce venous return' },
        { t: 'Food is the main trigger in children. Medicines and insect venom are more often to blame in adults. [Mehdi 2026]', full: 'The most common triggers of anaphylaxis vary by age: food allergens are the main cause in children, whereas medicines (including antibiotics, non-steroidal anti-inflammatory drugs such as aspirin, anaesthetic agents and radiocontrast media) and insect venom are more often implicated in adults' },
        { t: 'It may happen without IgE, for example with contrast media, opioids or vancomycin. [Mehdi 2026]', full: 'Anaphylaxis may occur without IgE, for example by direct mast cell activation from contrast media, opioids, neuromuscular blocking agents, vancomycin or fluoroquinolones' }],
        more: [
        { t: 'Triggers can also include anaesthetics and latex. Sometimes no cause is found. [NHS]', full: 'Anaphylaxis, a serious reaction to an allergen, can sometimes be caused by allergy to foods such as nuts, cows\' milk, eggs, fish or sesame seeds, medicines such as antibiotics or non-steroidal anti-inflammatory drugs (NSAIDs), insect stings such as wasp and bee stings, anaesthetics, or latex (a type of rubber found in some rubber gloves and condoms). Sometimes the cause is not known' }] },
      { h: 'Afterwards', section: 'Complications', rows: [7, 8, 33, 34, 37, 56], pts: [
        { t: 'Symptoms may return several hours later without more contact with the allergen (a biphasic reaction). [Dodd 2021]', full: 'Anaphylaxis may resolve and then return several hours later without further contact with the allergen, which is called a biphasic reaction' },
        { t: 'Time the discharge by risk. [Dodd 2021]', full: 'After anaphylaxis, the timing of discharge should follow a risk-stratified approach' },
        { t: 'Before they go home, give two auto-injectors or a prescription for them, and show them how to use the device. [NHS]', full: 'Before hospital discharge after anaphylaxis, patients should receive two adrenaline auto-injectors or a prescription for them to keep in case of a later reaction. The device allows self-injection and people are told when and how to use it, including a demonstration at each prescription. Referral to an allergy specialist for tests and advice may follow' },
        { t: 'They may be referred to an allergy specialist, for tests and advice. [NHS]', full: 'After anaphylaxis, referral to an allergy specialist may also follow, for tests and advice' }],
        more: [
        { t: 'Auto-injectors should not be left anywhere too hot or cold, such as the fridge or out in the sun. [NHS]', full: 'To help prevent or prepare for anaphylaxis, people with adrenaline auto-injectors should not leave them anywhere too hot or cold, such as in the fridge or outside in the sun' },
        { t: 'Refer to an allergy specialist to find the trigger, confirm the diagnosis and make a personal plan. [Mehdi 2026]', full: 'After an episode of anaphylaxis, referral to an allergy specialist is recommended to identify triggers, confirm the diagnosis and make a personal management plan', uk: 0 }],
        read_more: [{ t: 'NHS: Anaphylaxis', url: 'https://www.nhs.uk/conditions/anaphylaxis/' }] }
    ],
    remember: [
      'Severe anaphylaxis may have no typical skin signs.',
      'Intramuscular adrenaline comes first, as soon as it is suspected.',
      'Antihistamines do not treat the breathing or circulation problem.'
    ],
    predict: { q: 'Sudden wheeze and faintness after a bee sting, but no rash. Could it be anaphylaxis?', opts: ['Yes: it may have no typical skin signs', 'No: there must be hives or swelling', 'Only if tryptase is raised'], a: 0, step: 0, why: 'Severe anaphylaxis may occur without typical skin features. The diagnosis is clinical, and tryptase is not needed for it.', rows: [16, 15, 35] },
    explain: { q: 'How can someone with completely normal skin be having anaphylaxis?', check: ['Severe anaphylaxis may have no typical skin signs', 'It is diagnosed on sudden airway, breathing or circulation symptoms', 'Early intramuscular adrenaline, in the outer thigh'], rows: [16, 15, 20, 55, 23] },
    sources: [
      { t: 'Mehdi SS, Khanum M. Anaphylaxis Management in Acute Care Settings: A Review Based on UK Guidelines. Cureus. 2026. https://doi.org/10.7759/cureus.106669. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.106669' },
      { t: 'Dodd A, Hughes A, Sargant N et al. Evidence update for the treatment of anaphylaxis. Resuscitation. 2021. https://doi.org/10.1016/j.resuscitation.2021.04.010. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1016/j.resuscitation.2021.04.010' },
      { t: 'Adrenaline auto-injectors: updated advice after European review, www.gov.uk (updated 2017-08-15). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/drug-safety-update/adrenaline-auto-injectors-updated-advice-after-european-review' },
      { t: 'Adrenaline auto-injectors (AAIs): new guidance and resources for safe use, www.gov.uk (updated 2023-06-27). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/drug-safety-update/adrenaline-auto-injectors-aais-new-guidance-and-resources-for-safe-use' },
      { t: 'Anaphylaxis, www.nhs.uk (updated 2023-06-21). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/anaphylaxis/' },
      { t: 'Ebisawa M, Muraro A, Worm M et al. Optimizing Adrenaline Administration in Anaphylaxis: Clinical Practice Considerations and Safety Insights. Clinical and Translational Allergy. 2025. https://doi.org/10.1002/clt2.70085. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1002/clt2.70085' }
    ],
    gaps: [
      { t: 'How long each patient should be observed' },
      { t: 'Adrenaline doses for children' },
      { t: 'Which allergy tests are done, and when' },
      { t: 'How common anaphylaxis is around the world' },
      { t: 'The full airway, breathing and circulation signs to look for' }
    ]
  },
  // built:Anaphylaxis:end
  // built:Diabetes type 2:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Diabetes type 2': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers why blood glucose rises, who gets type 2 diabetes, symptoms, diagnosis and prediabetes, lifestyle changes and the main medicines, including insulin and hypos. The gaps list who is at higher risk, the diabetes course, check-ups and eye screening (held by the figures check).',
    idea: 'In type 2 diabetes, blood glucose rises too high because insulin does not work properly or there is too little of it, and lifestyle changes can lower blood glucose.',
    steps: [
      { h: 'Insulin that does not work well', section: 'Pathophysiology', rows: [2, 4, 5], pts: [
        'In type 2 diabetes, blood glucose rises too high because insulin does not work properly or there is too little of it [NHS]',
        { t: 'Type 2 diabetes results from both impaired insulin secretion by pancreatic beta cells and an inadequate response to insulin by insulin-sensitive tissues. [Galicia-Garcia 2020]', full: 'Type 2 diabetes, among the most common metabolic disorders, results from both impaired insulin secretion by pancreatic beta cells and an inadequate response to insulin by insulin-sensitive tissues' },
        'The pathogenesis of type 2 diabetes remains incompletely understood; insulin resistance and beta-cell dysfunction play central roles [Lu 2024]'] },
      { h: 'Who gets it', rows: [3, 10], pts: [
        'Type 2 diabetes occurs in adults and sometimes in children [NHS]',
        'Type 2 diabetes is less common in children, but ethnic background, weight, physical activity and family history can also raise their risk [NHS]'] },
      { h: 'Symptoms, or none', section: 'Presentation', rows: [6, 7, 38], pts: [
        'People with type 2 diabetes may develop symptoms gradually, and some do not develop symptoms [NHS]',
        { t: 'Type 2 diabetes most commonly causes marked tiredness, increased urination, persistent thirst and weight loss; also blurred vision, slow-healing wounds, genital itching or thrush. [NHS]', full: 'Adults and children with type 2 diabetes have the same possible symptoms most commonly marked tiredness, increased urination, persistent thirst and unintentional weight loss; other symptoms can include blurred vision, slow-healing cuts or wounds, genital itching or recurring thrush' },
        { t: 'Type 1 diabetes is faster: passing more urine, thirst, tiredness and losing weight without trying develop over a few days or weeks. Untreated, it can lead to diabetic ketoacidosis. [NHS]', full: 'The common symptoms of type 1 diabetes, passing more urine, thirst, tiredness and losing weight without trying, develop quickly, over a few days or weeks, and untreated can lead to diabetic ketoacidosis' }] },
      { h: 'Diagnosis and prediabetes', section: 'Investigations', rows: [11, 12, 13], pts: [
        'A blood test measuring glucose is used to diagnose type 2 diabetes, with results typically available in a few days [NHS]',
        'Prediabetes describes blood glucose above normal but below the level needed for a diabetes diagnosis, and indicates a greater future risk of diabetes [NHS]',
        'People with prediabetes can discuss healthier eating, exercise and other lifestyle changes with their care team to help prevent type 2 diabetes [NHS]'] },
      { h: 'Lifestyle changes', section: 'Management', rows: [14, 16], pts: [
        'Lifestyle changes in type 2 diabetes or prediabetes can lower blood glucose, which can help manage diabetes and may avoid the need for medicines [NHS]',
        'People with type 2 diabetes should consult a health professional before moving to a very strict low-calorie diet, which may be unsuitable for those using insulin or other diabetes medicines [NHS]'] },
      { h: 'Medicines', section: 'Management', rows: [18, 19, 20, 21, 22, 31, 42], bridge: 'People needing medicine for type 2 diabetes who have no other serious health conditions are usually offered metformin together with an SGLT2 inhibitor.', pts: [
        { t: 'With no other serious health conditions, usual medicines: metformin plus an SGLT2 inhibitor; metformin improves how the body handles insulin, and SGLT2 inhibitors let excess glucose pass into urine. [NHS]', full: 'People needing medicine for type 2 diabetes who have no other serious health conditions are usually offered metformin together with an SGLT2 inhibitor. Metformin lowers glucose by improving how the body handles insulin; SGLT2 inhibitors let excess glucose pass into urine' },
        'People who have side effects from metformin may be advised to take an SGLT2 inhibitor alone [NHS]',
        'People with type 2 diabetes and obesity may also be offered a GLP1 agonist if other treatments cannot lower their blood glucose [NHS]',
        'People whose type 2 diabetes does not improve with metformin or other diabetes medicines may need insulin, which is usually used for type 1 diabetes but can also be used for type 2 [NHS]',
        'Too much insulin can cause hypoglycaemia, also called a hypo, in which blood glucose falls too low [NHS]',
        'Diabetes medicines can sometimes make blood sugar go too low, which is common with insulin and can also happen with some other diabetes medicines, such as gliclazide and glimepiride [NHS]'],
        more: [
        'Metformin\'s gastrointestinal side effects are common but transient and manageable, particularly with extended-release tablets, which are better tolerated [Jimoh 2026]'],
        read_more: [{ t: 'NHS: Type 2 diabetes', url: 'https://www.nhs.uk/conditions/type-2-diabetes/' }] }
    ],
    remember: [
      'In type 2 diabetes, blood glucose rises too high because insulin does not work properly or there is too little of it.',
      'Prediabetes describes blood glucose above normal but below the level needed for a diabetes diagnosis, and indicates a greater future risk of diabetes.',
      'Too much insulin can cause hypoglycaemia, also called a hypo, in which blood glucose falls too low.'
    ],
    sources: [
      { t: 'Type 2 diabetes, www.nhs.uk (updated ). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/type-2-diabetes/' },
      { t: 'Galicia-Garcia U, Benito-Vicente A, Jebari S et al. Pathophysiology of Type 2 Diabetes Mellitus. International Journal of Molecular Sciences. 2020. https://doi.org/10.3390/ijms21176275. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ijms21176275' },
      { t: 'Lu X, Xie Q, Pan X et al. Type 2 diabetes mellitus in adults: pathogenesis, prevention and therapy. Signal Transduction and Targeted Therapy. 2024. https://doi.org/10.1038/s41392-024-01951-9. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41392-024-01951-9' },
      { t: 'Symptoms of type 2 diabetes and how it\'s diagnosed, www.nhs.uk (updated 2025-02-10). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/type-2-diabetes/symptoms/' },
      { t: 'Symptoms of type 1 diabetes and how it\'s diagnosed, www.nhs.uk (updated 2024-10-31). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/type-1-diabetes/symptoms/' },
      { t: 'Treatment for type 2 diabetes, www.nhs.uk (updated 2025-02-10). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/type-2-diabetes/understanding-medication/' },
      { t: 'Low blood sugar (hypoglycaemia), www.nhs.uk (updated 2023-08-03). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/low-blood-sugar-hypoglycaemia/' },
      { t: 'Jimoh AO, Hudu SA, Sabir AA et al. Comparative Efficacy, Safety, and Cost‐Utility of DPP‐4 Inhibitors and Metformin Combination Therapy in Type 2 Diabetes: A Systematic Review of Real‐World Clinical and Economic Outcomes. Journal of Diabetes Research. 2026. https://doi.org/10.1155/jdr/8464330. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1155/jdr/8464330' }
    ],
    must: ['A hypo: spotting it and treating it', 'Hyperosmolar hyperglycaemic state', 'Ketoacidosis with SGLT2 inhibitors'],
    gaps: [
      { t: 'Who is at higher risk' },
      { t: 'The diabetes course' },
      { t: 'Check-ups' },
      { t: 'Eye screening' }
    ]
  },
  // built:Diabetes type 2:end
  // built:Rheumatoid arthritis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Rheumatoid arthritis': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers rheumatoid arthritis: what happens in the joint, who gets it, symptoms, how it is diagnosed, DMARD treatment and monitoring, and complications. The gaps list rheumatoid factor and anti-CCP results, telling it apart from osteoarthritis, biologic choices, and surgery.',
    idea: 'Rheumatoid arthritis is an autoimmune condition in which antibodies attack the tissues around the joints, causing painful, swollen and stiff joints; treatment usually starts with DMARD tablets, with methotrexate usually first.',
    steps: [
      { h: 'The immune system attacks the joint', section: 'Pathophysiology', rows: [2, 3], pts: [
        'Rheumatoid arthritis is a chronic condition causing painful, swollen and stiff joints, usually in the hands, feet and wrists [NHS]',
        { t: 'Antibodies attack the tissue around the joints and inflame the joint lining; without treatment this can distort and eventually destroy the joint. [NHS]', full: 'In rheumatoid arthritis, an autoimmune condition with an unknown trigger, antibodies attack tissues around the joints, inflaming the synovium and releasing chemicals that injure nearby bone, flexible cartilage between bones, tendons linking bone and muscle, and ligaments linking bone and cartilage. Without treatment this can distort and eventually destroy the joint' }] },
      { h: 'Who gets it', rows: [4], pts: [
        { t: 'Family history and smoking are factors potentially increasing risk; it is more common in women, possibly due to oestrogen, but this link is unproven. [NHS]', full: 'Factors potentially increasing risk include family history, though inheritance risk is thought low and genes are thought to play a small role, and smoking, for which some evidence suggests higher risk. The disease is more common in women, possibly due to oestrogen, but this link is unproven' }] },
      { h: 'Small joints, worse in the morning', section: 'Presentation', rows: [5, 7], pts: [
        { t: 'Symptoms often start in the small joints of the hands or feet, usually both sides, with pain and stiffness often worse in the morning or after inactivity. [NHS]', full: 'Symptoms often evolve over weeks but can progress in days and vary, fluctuate or worsen in flares. Any joint can be affected, often initially small joints of hands or feet and typically but not always symmetrically. Throbbing or aching pain and stiffness are often worse in the morning or after inactivity. Hand stiffness can limit finger bending or making a fist. Inflamed joint lining can cause warmth, swelling or tenderness, and some people develop firm nearby nodules' },
        { t: 'Some people also have fatigue, fever, sweating, poor appetite or weight loss, and sometimes dry eyes or chest pain. [NHS]', full: 'Some people with rheumatoid arthritis have fatigue or low energy, fever, sweating, poor appetite or weight loss. Inflammation may sometimes cause dry eyes when eyes are affected or chest pain when the heart or lungs are involved' }] },
      { h: 'No single test', section: 'Investigations', rows: [8, 9, 20, 22], bridge: 'There is no definitive test for rheumatoid arthritis.', pts: [
        { t: 'It can be hard to diagnose because there is no definitive test; a GP examines the joints and refers to a rheumatologist if it is suspected. [NHS]', full: 'Rheumatoid arthritis can be difficult to diagnose because other conditions cause stiffness and inflammation and there is no definitive test. See a GP, who examines swelling and joint movement and asks about symptoms; report all symptoms to aid diagnosis. The GP refers to a rheumatologist if rheumatoid arthritis is suspected' },
        { t: 'Blood tests such as ESR and CRP may support the diagnosis but cannot prove or exclude it; anaemia is common. [NHS]', full: 'Blood tests may support diagnosis but cannot prove or exclude it. ESR and CRP assess inflammation, and a full blood count can assess health, look for other causes and detect anaemia, in which too few blood cells impair oxygen transport. Anaemia is common but does not establish rheumatoid arthritis' },
        'Rheumatoid arthritis typically affects joints symmetrically and runs a chronic course, often with specific autoantibodies such as rheumatoid factor and anti-CCP [Wu 2024]',
        'Joint fluid findings in septic arthritis can overlap a lot with those in rheumatoid arthritis, gout and pseudogout, so rheumatoid arthritis is one of its many differentials [Turner 2021]'] },
      { h: 'DMARDs slow the damage', section: 'Management', rows: [12, 13, 16, 18, 19], bridge: 'Methotrexate is usually started first and needs regular blood checks for effects on blood cells and liver.', pts: [
        { t: 'Methotrexate needs regular blood checks for effects on blood cells and liver; DMARD benefit may take months, so keep taking it. [NHS]', full: 'Methotrexate requires regular blood checks for effects on blood cells and liver. Lung effects are less common; chest X-ray and possibly breathing testing at the start can provide a baseline if breathlessness or persistent dry cough develops. Most tolerate it well. DMARD benefit may take months, so keep taking it even if no initial effect, follow the doctor\'s instructions and seek advice for adverse effects' },
        'In autoimmune conditions, methotrexate should be taken once a week, never daily, and the patient should be told that taking it more often risks a fatal overdose [GOV.UK]',
        'Methotrexate can cause a serious blood problem, which may show as easy bruising or bleeding, a sudden sore throat or a high temperature [NHS]',
        'Methotrexate can affect how a baby develops, so the advice is to use contraception if there is a chance of getting pregnant while taking it [NHS]',
        { t: 'Painkillers and NSAIDs may also be used; NSAIDs ease pain and inflammation but do not stop progression. [NHS]', full: 'Additional symptom medicines may include paracetamol or co-codamol for pain without treating inflammation, and sometimes a traditional NSAID such as ibuprofen, naproxen or diclofenac or a COX-2 inhibitor such as celecoxib or etoricoxib. NSAIDs ease pain and inflammation but do not stop progression, and the doctor discusses risks, benefits and choice' }] },
      { h: 'Beyond the joints', section: 'Complications', rows: [15], bridge: 'Rheumatoid arthritis can lead to sometimes life-threatening complications.', pts: [
        { t: 'Complications include carpal tunnel syndrome, lung, heart or eye inflammation and a higher risk of heart attack or stroke; good control reduces these risks. [NHS]', full: 'Rheumatoid arthritis can lead to sometimes life-threatening complications including carpal tunnel syndrome, lung, heart or eye inflammation and increased heart attack or stroke risk. Good disease control can reduce these risks' }],
        read_more: [{ t: 'NHS: Rheumatoid arthritis', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/' }] }
    ],
    remember: [
      'Rheumatoid arthritis is autoimmune: antibodies attack the tissues around the joints.',
      'Blood tests may support the diagnosis but cannot prove or exclude it.',
      { t: 'Methotrexate is usually started first and needs regular blood checks for effects on blood cells and liver.', uk: 0 }
    ],
    sources: [
      { t: 'Overview - Rheumatoid arthritis, www.nhs.uk (updated 2023-03-08). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/' },
      { t: 'Causes - Rheumatoid arthritis, www.nhs.uk (updated 2023-03-08). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/causes/' },
      { t: 'Symptoms - Rheumatoid arthritis, www.nhs.uk (updated 2023-03-08). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/symptoms/' },
      { t: 'Diagnosis - Rheumatoid arthritis, www.nhs.uk (updated 2023-03-08). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/diagnosis/' },
      { t: 'Wu KA, Kugelman DN, Seidelman JL et al. Native Joint Septic Arthritis. Antibiotics. 2024. https://doi.org/10.3390/antibiotics13070596. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/antibiotics13070596' },
      { t: 'Turner EHG, Lang MDH, Spiker AM. A narrative review of the last decade’s literature on the diagnostic accuracy of septic arthritis of the native joint. Journal of Experimental Orthopaedics. 2021. https://doi.org/10.1186/s40634-020-00315-w. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s40634-020-00315-w' },
      { t: 'Treatment - Rheumatoid arthritis, www.nhs.uk (updated 2023-03-08). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/treatment/' },
      { t: 'Methotrexate once-weekly for autoimmune diseases: new measures to reduce risk of fatal overdose due to inadvertent daily instead of weekly dosing, www.gov.uk (updated 2020-09-23). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/drug-safety-update/methotrexate-once-weekly-for-autoimmune-diseases-new-measures-to-reduce-risk-of-fatal-overdose-due-to-inadvertent-daily-instead-of-weekly-dosing' },
      { t: 'Methotrexate, www.nhs.uk (updated 2026-11-19). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/medicines/methotrexate/common-questions-about-methotrexate/' },
      { t: 'Taylor PC, Balsa Criado A, Mongey A et al. How to Get the Most from Methotrexate (MTX) Treatment for Your Rheumatoid Arthritis Patient?—MTX in the Treat-to-Target Strategy. Journal of Clinical Medicine. 2019. https://doi.org/10.3390/jcm8040515. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm8040515' }
    ],
    must: ['Taking methotrexate safely, and when to stop it', 'One hot joint: ruling out infection'],
    gaps: [
      { t: 'Rheumatoid factor and anti-CCP results' },
      { t: 'Telling rheumatoid arthritis apart from osteoarthritis' },
      { t: 'Choosing a biologic, and surgery' }
    ]
  },
  // built:Rheumatoid arthritis:end
  // built:Depression:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Depression': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers depression in adults: what it is, psychological, physical and social symptoms, who is at risk, how severity is judged, how it differs from grief and bipolar disorder, and stepped treatment. The gaps list watchful waiting, when antidepressants are used, and suicide risk assessment.',
    idea: 'Depression is low mood that lasts for weeks or months and affects daily life; doctors judge it as less severe or more severe, and treatment steps up from talking therapy to a specialist mental health team.',
    steps: [
      { h: 'More than a bad week', section: 'Presentation', rows: [2, 4], pts: [
        'Depression is low mood that lasts for weeks or months and affects daily life [NHS]',
        'Symptoms of depression can vary widely and be complex, and can include sadness, hopelessness and losing interest in previously enjoyable activities [NHS]'] },
      { h: 'Mind, body and social life', section: 'Presentation', rows: [3, 5, 6], bridge: 'Depression can have physical and social symptoms.', pts: [
        { t: 'Physical symptoms include slower movement or speech, appetite or weight changes, aches and pains, low energy, low libido and sleep disturbance. [NHS]', full: 'Physical symptoms of depression include slower movement or speech, appetite or weight changes that are usually decreases but sometimes increases, constipation, unexplained aches and pains, low energy, low libido and sleep disturbance such as difficulty falling asleep or waking very early' },
        'Social symptoms of depression include avoiding friends, taking part in fewer social activities, neglecting hobbies or interests and having difficulties at home, at work or in family life [NHS]',
        'A longstanding or life-threatening illness such as coronary heart disease, cancer or a condition causing long-term pain may increase the risk of depression [NHS]'] },
      { h: 'Not depression: grief and bipolar', rows: [2, 8, 9, 10], bridge: 'Some conditions look like depression.', pts: [
        'Grief is a natural response to loss and may include symptoms of depression that usually improve with time, while depression is an illness that can develop after bereavement in some people [NHS]',
        { t: 'Bipolar disorder has episodes of depression and episodes of excessively high mood (mania) that can involve harmful behaviour. [NHS]', full: 'Bipolar disorder involves episodes of depression similar to depression and episodes of excessively high mood (mania) that can involve harmful behaviour, such as gambling, spending sprees or unsafe sex' },
        'Postnatal depression can occur in new mothers, fathers or partners after having a baby and is treated similarly to other forms of depression, with talking therapies and antidepressants [NHS]'],
        table: { cap: 'Depression and its look-alikes', head: ['Condition', 'What sets it apart'], rows: [
          ['Depression', 'Low mood that lasts for weeks or months and affects daily life.'],
          ['Grief', 'A natural response to loss; symptoms of depression usually improve with time.'],
          ['Bipolar disorder', 'Episodes of depression and episodes of excessively high mood (mania).']], src: 'NHS', rule: 'Episodes of excessively high mood (mania) point to bipolar disorder; grief is a natural response to loss that usually improves with time.' } },
      { h: 'Judging severity', section: 'Investigations', rows: [7, 41], pts: [
        { t: 'Doctors classify depression as less severe (mild) or more severe (moderate or severe), based on the symptoms, how long it lasts and its effect on daily life. [NHS]', full: 'Doctors assessing depression in adults classify it as less severe (mild) or more severe (moderate or severe), based on the symptoms and their frequency and intensity, duration of depression and effect on daily life' },
        { t: 'Ask directly about suicide. At medical visits, patients often talk about physical problems without mentioning suicidal thoughts and plans unless asked directly. [Kim 2021]', full: 'At medical visits, which are an opportunity to identify and refer patients at risk of suicide, patients often talk about their physical problems without discussing suicidal thoughts and plans unless asked directly' }] },
      { h: 'Treatment steps up', section: 'Management', rows: [12, 14, 15, 16, 42, 43], bridge: 'Treatment depends on how severe the depression is.', pts: [
        'Someone with mild depression that is not improving may find a talking therapy helpful, with options including CBT and counselling [NHS]',
        { t: 'Someone with severe depression may be referred to a mental health team, which often gives intensive talking treatments as well as medicine. [NHS]', full: 'Someone with severe depression may be referred to a mental health team including psychologists, psychiatrists, specialist nurses and occupational therapists, which often provides intensive specialist talking treatments as well as prescribed medicine' },
        { t: 'SSRIs are the first-line medicine for most patients with depression, because they are effective and generally better tolerated than other antidepressants [Edinoff 2021]', uk: 0 },
        'People starting an antidepressant should be advised to get urgent medical attention if they have new or worsening suicidal feelings, especially early in treatment or after a dose change [GOV.UK]',
        'Someone stopping antidepressants will be advised to reduce their dose gradually to help avoid withdrawal symptoms [NHS]',
        'The risk of suicidal thoughts and behaviours should be discussed when starting an antidepressant, changing its dose or at the next review [GOV.UK]'],
        read_more: [{ t: 'NHS: Depression in adults', url: 'https://www.nhs.uk/mental-health/conditions/depression-in-adults/' }] }
    ],
    remember: [
      'Depression is low mood that lasts for weeks or months and affects daily life.',
      'Grief may include symptoms of depression that usually improve with time.',
      'Bipolar disorder adds episodes of excessively high mood (mania).'
    ],
    sources: [
      { t: 'Depression in adults, www.nhs.uk (updated ). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/mental-health/conditions/depression-in-adults/' },
      { t: 'Symptoms - Depression in adults, www.nhs.uk (updated 2023-07-05). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/mental-health/conditions/depression-in-adults/symptoms/' },
      { t: 'Causes - Depression in adults, www.nhs.uk (updated 2023-07-05). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/mental-health/conditions/depression-in-adults/causes/' },
      { t: 'Kim S, Lee H, Lee K. Which PHQ-9 Items Can Effectively Screen for Suicide? Machine Learning Approaches. International Journal of Environmental Research and Public Health. 2021. https://doi.org/10.3390/ijerph18073339. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ijerph18073339' },
      { t: 'Treatment - Depression in adults, www.nhs.uk (updated 2023-07-05). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/mental-health/conditions/depression-in-adults/treatment/' },
      { t: 'Edinoff AN, Akuly HA, Hanna TA et al. Selective Serotonin Reuptake Inhibitors and Adverse Effects: A Narrative Review. Neurology International. 2021. https://doi.org/10.3390/neurolint13030038. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/neurolint13030038' },
      { t: 'Antidepressants: new safety measures for all patients to improve communication of the risk of suicidal thoughts and behaviours and persistent sexual dysfunction, www.gov.uk (updated 2026-10-15). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/drug-safety-update/antidepressants-new-safety-measures-for-all-patients-to-improve-communication-of-the-risk-of-suicidal-thoughts-and-behaviours-and-persistent-sexual-dysfunction' }
    ],
    must: ['What to do about suicide risk'],
    gaps: [
      { t: 'Watchful waiting for mild depression' },
      { t: 'When antidepressants are used' },
      { t: 'What to do when someone is at risk of suicide or self-harm' }
    ]
  },
  // built:Depression:end
  // built:Cellulitis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Cellulitis': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers cellulitis: how it starts, how it looks, where it occurs, treatment and self-care, emergency signs, complications and preventing it coming back. The gaps list risk factors, how long antibiotics are taken, what to expect in the first days of treatment, and telling it apart from other red legs.',
    idea: 'Cellulitis is a skin infection, usually from bacteria entering through broken skin, that causes painful, hot and swollen skin; early antibiotic treatment can prevent it becoming more serious.',
    steps: [
      { h: 'Bacteria get in through broken skin', section: 'Pathophysiology', rows: [2, 16], pts: [
        'Cellulitis is an infection of the skin treated with antibiotics that can become serious without prompt treatment [NHS]',
        { t: 'Cellulitis usually comes from bacteria infecting deeper skin layers through broken or cracked skin, such as a cut or bite; it does not spread between people. [NHS]', full: 'Cellulitis usually arises from bacteria infecting deeper layers through broken or cracked dry skin, for example after a cut or bite. The break may be too small to see. Cellulitis does not spread from person to person because it affects deeper skin layers' }] },
      { h: 'Red, hot, swollen skin', section: 'Presentation', rows: [4, 6], pts: [
        'Cellulitis causes painful, hot and swollen skin. The area usually appears red, which can be harder to see on brown or black skin, and may blister [NHS]',
        'Cellulitis can affect any body site but occurs more frequently on the lower limbs [NHS]'] },
      { h: 'Antibiotics early', section: 'Management', rows: [3, 9, 11], pts: [
        'People with painful, hot and swollen skin should seek an urgent GP appointment or help from NHS 111. Early antibiotic treatment can prevent cellulitis becoming more serious [NHS]',
        'Severe cellulitis may require referral for hospital treatment [NHS]',
        { t: 'Alongside antibiotics, painkillers, raising the affected part, moving the nearby joint and drinking enough can help recovery. [NHS]', full: 'Alongside antibiotics, people with cellulitis may help recovery by using paracetamol or ibuprofen for pain, elevating the affected part on a pillow or chair while sitting or lying to reduce swelling, moving the nearby joint such as wrist or ankle regularly to avoid stiffness, drinking enough to prevent dehydration and avoiding compression stockings until recovered' }] },
      { h: 'When it is an emergency', section: 'Complications', rows: [13, 14], bridge: 'Some signs may indicate life-threatening complications.', pts: [
        { t: 'Call 999 or go to A&E for a very high temperature, rapid heartbeat or breathing, purple patches, dizziness, confusion or cold clammy skin. [NHS]', full: 'The NHS advises emergency help by calling 999 or going to A&E for cellulitis with a very high temperature or feeling hot, cold or shivery, rapid heartbeat or breathing, purple patches which may be harder to see on brown or black skin, dizziness or faintness, confusion or disorientation, cold clammy or pale skin, or unresponsiveness or loss of consciousness. These may indicate life-threatening complications' },
        'Untreated cellulitis can spread to other body sites such as the blood, muscles and bones if not treated promptly [NHS]'] },
      { h: 'Stopping it coming back', rows: [10, 12], bridge: 'People who have had cellulitis can reduce the risk of it coming back.', pts: [
        { t: 'Keeping skin clean and moisturised, cleaning cuts and using antiseptic cream, and protecting skin from cuts can reduce the risk of it coming back. [NHS]', full: 'People who have had cellulitis can reduce recurrence risk by keeping the skin clean and moisturised, cleaning cuts and wounds and applying antiseptic cream, wearing suitable clothes and shoes to avoid cuts and scrapes, and using gloves for outdoor work' },
        'Some people with recurrent cellulitis may receive longer-term low-dose antibiotics to reduce further infections [NHS]'],
        read_more: [{ t: 'NHS: Cellulitis', url: 'https://www.nhs.uk/conditions/cellulitis/' }] }
    ],
    remember: [
      'Cellulitis is a skin infection treated with antibiotics.',
      'Cellulitis does not spread from person to person.',
      'It occurs more often on the lower limbs.'
    ],
    sources: [
      { t: 'Cellulitis, www.nhs.uk (updated 2024-04-18). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/cellulitis/' }
    ],
    must: ['Necrotising fasciitis: the signs not to miss'],
    gaps: [
      { t: 'Who is at higher risk' },
      { t: 'How long antibiotics are taken, and what to expect in the first days' },
      { t: 'Telling cellulitis apart from other causes of a red leg' }
    ]
  },
  // built:Cellulitis:end
  // built:Benign prostatic hyperplasia:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Benign prostatic hyperplasia': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers an enlarged prostate: why it causes urinary problems, the symptoms, red flags, tests, and treatment from lifestyle changes to medicines and surgery. The gaps list who gets it and why, the GP examination and bladder diary, and self-help tips.',
    idea: 'An enlarged prostate can press on the urethra and cause problems passing urine; it is not caused by prostate cancer, and treatment steps up from lifestyle changes to medicines and surgery.',
    steps: [
      { h: 'A gland that squeezes the urethra', section: 'Pathophysiology', rows: [3, 16], pts: [
        { t: 'The prostate is a small gland below the bladder; when enlarged it can press on the urethra and cause problems passing urine. [NHS]', full: 'An enlarged prostate can press on the urethra, the tube carrying urine from the bladder, causing problems passing urine; the prostate is a small gland below the bladder that makes semen and controls urine flow to the penis' },
        'An enlarged prostate is not caused by prostate cancer and does not raise the risk of getting it [NHS]'] },
      { h: 'Weak flow, going more often', section: 'Presentation', rows: [4, 5], bridge: 'The main symptoms of an enlarged prostate are urinary problems.', pts: [
        { t: 'Symptoms include difficulty starting, a weak or stop-start flow, feeling the bladder has not emptied, dribbling, and needing to go more often or urgently. [NHS]', full: 'The main symptoms of an enlarged prostate are urinary problems such as difficulty starting or straining, a weak or stop-start flow that takes longer, feeling the bladder has not emptied, dribbling afterwards, and needing to go more often or urgently, including at night' },
        'Symptoms of an enlarged prostate usually develop slowly and may gradually worsen with age [NHS]'] },
      { h: 'Get it checked', section: 'Investigations', rows: [7, 9], pts: [
        { t: 'Symptoms like these should be checked by a GP because they are sometimes caused by more serious conditions such as prostate cancer. [NHS]', full: 'Symptoms like those of an enlarged prostate should be checked by a GP because they are sometimes caused by more serious conditions such as prostate cancer, which may be easier to treat if found early' },
        'Tests for an enlarged prostate may include a urine test and a PSA blood test by the GP, and in hospital a urine flow test, a bladder ultrasound scan or a cystoscopy [NHS]'] },
      { h: 'Treatment steps up', section: 'Management', rows: [10, 11, 12, 13, 17], pts: [
        'An enlarged prostate does not always need treatment; lifestyle changes are usually tried first when symptoms cause few problems, with medicines or surgery if symptoms worsen [NHS]',
        { t: 'Tamsulosin helps a person pee and oxybutynin helps urgency; for those at high risk of getting worse, finasteride helps stop the prostate growing. [NHS]', full: 'Medicines for moderate or severe symptoms of an enlarged prostate include medicines that help a person pee, such as tamsulosin, doxazosin or alfuzosin, medicines for needing to pee more often or more urgently, such as oxybutynin or tolterodine, and, for those at high risk of their condition getting worse, medicines that help stop the prostate growing by reducing hormone levels, such as finasteride or dutasteride' },
        { t: 'When medicines have not helped or symptoms are severe, the most common surgery is transurethral resection of the prostate (TURP). [NHS]', full: 'When medicines have not helped or symptoms are severe, the most common surgery for an enlarged prostate is transurethral resection of the prostate (TURP), removing part of the prostate through a thin tube passed up the penis to the prostate' },
        { t: 'In benign prostatic hyperplasia, a catheter is needed for acute urinary retention, and for some people becomes a short-term or long-term solution [Zhou 2025]', uk: 0 },
        { t: 'Support can include pads or sheaths for leaks, a catheter if the bladder cannot be emptied, and bladder or pelvic floor training. [NHS]', full: 'Support for living with an enlarged prostate can include pads, pants or sheaths to help with leaks or dribbling pee, a urinary catheter if the bladder cannot be emptied, bladder training, and pelvic floor muscle training' }],
        read_more: [{ t: 'NHS: Benign prostate enlargement', url: 'https://www.nhs.uk/conditions/benign-prostate-enlargement/' }] }
    ],
    remember: [
      'An enlarged prostate is not caused by prostate cancer and does not raise the risk of getting it.',
      'Symptoms usually develop slowly and may gradually worsen with age.',
      'The most common surgery is transurethral resection of the prostate (TURP).'
    ],
    sources: [
      { t: 'Enlarged prostate, www.nhs.uk (updated 2025-04-08). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/prostate-enlargement/' },
      { t: 'Zhou Y, Luo Q, Wang R et al. Integrated management strategies for benign prostatic hyperplasia. Frontiers in Urology. 2025. https://doi.org/10.3389/fruro.2025.1641171. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fruro.2025.1641171' }
    ],
    must: ['Blood in the urine: when to suspect cancer', 'When oxybutynin is the wrong choice'],
    gaps: [
      { t: 'Who gets an enlarged prostate, and why' },
      { t: 'The GP examination and bladder diary' },
      { t: 'Self-help tips such as cutting down caffeine' }
    ]
  },
  // built:Benign prostatic hyperplasia:end
  // built:Pericarditis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Pericarditis': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers pericardial inflammation, causes, symptoms, diagnostic tests, treatment and recurrence or complications. The gaps list detailed diagnosis or management outside the agreed statements.',
    idea: 'Pericarditis is inflammation of the protective sac around the heart and can cause chest pain; echocardiography is the first-line imaging test, assessing effusion size and signs of constriction.',
    idea_uk: 0,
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
      { h: 'How chest pain and other symptoms show', section: 'Presentation', rows: [6, 8, 38, 49], bridge: 'Chest pain is the main symptom, and position can change how it feels.', pts: [
        { t: 'Main symptom is chest pain, usually sharp/stabbing to shoulders/arms/tummy. Worse on deep breaths, swallowing, cough or lying (esp. left). Eases leaning forward [NHS]', full: 'The main symptom of pericarditis is chest pain. It usually feels sharp or stabbing, spreads to the shoulders, arms or tummy, worsens with deep breaths, swallowing, coughing or lying down, especially on the left side, and improves on leaning forward' },
        'People with pericarditis may also have a high temperature or feel hot, cold or shivery, have a cough, or have painful joints [NHS]',
        'Sudden chest pain is not specific to pericarditis: it can also come from myocardial infarction, pulmonary embolism, aortic dissection, or gut and musculoskeletal problems [Mangas 2026]'],
        more: [
        'In a person with shock, bulging neck veins should raise suspicion of obstructive shock, for example from cardiac tamponade or pneumothorax [Zotzmann 2022]'] },
      { h: 'How tests help', section: 'Investigations', rows: [11, 12, 21, 22, 23, 24, 43], bridge: 'Transthoracic echocardiography is the first-line imaging test for pericardial disease.', bridge_uk: 0, pts: [
        { t: 'Acute pericarditis is diagnosed when there are at least two of these: chest pain, a pericardial rub, ECG changes, or a new or worsening pericardial effusion [Bonaventura 2023]', uk: 0 },
        'On the ECG, PR segment depression is rather sensitive and specific for pericarditis, along with diffuse ST-segment elevation [Bonaventura 2023]',
        { t: 'But ECG changes are nondiagnostic or atypical in up to 40% of patients with pericarditis, and PR segment depression may often be the only change (more in the full wording). [Bonaventura 2023]', full: 'PR segment depression is rather sensitive and specific for pericarditis, along with widespread ST elevation, and it may often be the only ECG change; nondiagnostic or atypical changes are found in up to 40% of patients' },
        { t: 'Transthoracic echo is first-line for pericardial disease because it is widely available and low cost. It is key for effusion size and signs of constriction. [Wassif 2025]', full: 'Transthoracic echocardiography is the first-line imaging test for pericardial disease because it is widely available and low in cost. Echocardiography is key to assessing effusion size and signs of constrictive physiology', uk: 0 },
        'Early repolarisation and acute MI both have ECG abnormalities resembling acute pericarditis [Sarda 2022]',
        'Acute pericarditis and acute myocarditis can occur together in clinical practice because their causes overlap [Sarda 2022]'],
        table: { cap: 'Roles of echo and cardiac MRI', head: ['Imaging', 'Role or finding'], rows: [
          ['Transthoracic echocardiography', 'Widely available and low-cost first-line imaging. Key for assessing effusion size and signs of constrictive physiology.'],
          ['Cardiac MRI', 'A comprehensive second-line test of increasing value in diagnosis and management.'],
          ['Cardiac MRI in the acute phase', 'T2-STIR signal and late gadolinium enhancement are typically increased.'],
          ['Cardiac MRI in the chronic phase', 'Increased T2-STIR signal disappears. Late gadolinium enhancement correlates with severity and outcomes.']], src: 'Wassif 2025', rule: 'Transthoracic echo is first-line for pericardial disease. Cardiac MRI is a comprehensive second-line test with findings that can vary between acute and chronic phases.', uk: 0 } },
      { h: 'How treatment changes with the cause and response', section: 'Management', rows: [13, 29, 30, 41], pts: [
        { t: 'First-line treatment for acute pericarditis includes a non-steroidal anti-inflammatory drug, such as ibuprofen or aspirin, combined with colchicine [Wassif 2025]', uk: 0 },
        { t: 'Corticosteroids are traditionally the second-line treatment for pericarditis, used if symptoms persist or recur on the first-line medicines [Wassif 2025]', uk: 0 },
        'Treatment for pericarditis depends on the cause. Anti-inflammatory painkillers such as ibuprofen may be given to ease symptoms such as pain [NHS]',
        { t: 'In bacterial (purulent) pericarditis, drain the pericardium urgently, with broad-spectrum antibiotics as quickly as possible, then treat by the bacteria\'s sensitivity. [Dybowska 2023]', full: 'In purulent (bacterial) pericarditis, pericardial drainage should be performed urgently, with broad-spectrum antibiotics as quickly as possible, then treatment guided by the bacteria\'s sensitivity', uk: 0 }] }
    ],
    remember: [
      'The pericardium is the protective sac around the heart. Pericarditis is inflammation of that sac.',
      'Pericarditis pain is usually sharp or stabbing, can worsen with deep breaths or lying down and improves on leaning forward.',
      { t: 'Transthoracic echocardiography is the first-line imaging test for pericardial disease and helps assess effusion size and constrictive physiology.', uk: 0 }
    ],
    predict: { q: 'Which position improves the chest pain of pericarditis?', opts: ['Leaning forward', 'Lying down on the left side'], a: 0, step: 1, why: 'Pericarditis pain improves on leaning forward and is usually worse when lying down, especially on the left side.', rows: [6] },
    explain: { q: 'How do the cardiac MRI findings in acute and chronic pericardial disease differ?', check: ['T2-STIR signal and late gadolinium enhancement are typically increased in the acute phase', 'The increased T2-STIR signal disappears in the chronic phase, while late gadolinium enhancement correlates with severity and outcomes'], rows: [12], uk: 0 },
    sources: [
      { t: 'Pericarditis, www.nhs.uk (updated 2023-07-17). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/pericarditis/' },
      { t: 'Wassif H, Ghandakly E, Layoun H et al. Autoimmune Pericarditis: Diagnosis and New Therapeutics. Current Cardiology Reports. 2025. https://doi.org/10.1007/s11886-025-02248-1. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s11886-025-02248-1' },
      { t: 'Mangas GdM, Rodriguez JGV, dos Santos JARdB et al. Fundamentos da Pericardite Aguda: Estado da Arte. Arquivos Brasileiros de Cardiologia. 2026. https://doi.org/10.36660/abc.20240572. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.36660/abc.20240572' },
      { t: 'Zotzmann V, Rottmann FA, Müller-Pelzer K et al. Obstructive Shock, from Diagnosis to Treatment. Reviews in Cardiovascular Medicine. 2022. https://doi.org/10.31083/j.rcm2307248. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.31083/j.rcm2307248' },
      { t: 'Bonaventura A, Thomas GK, Golino M et al. Novel Pathophysiological, Diagnostic and Therapeutic Concepts in Acute and Recurrent Pericarditis. Reviews in Cardiovascular Medicine. 2023. https://doi.org/10.31083/j.rcm2403077. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.31083/j.rcm2403077' },
      { t: 'Sarda AK, Thute P. Importance of ECG in the Diagnosis of Acute Pericarditis and Myocardial Infarction: A Review Article. Cureus. 2022. https://doi.org/10.7759/cureus.30633. Licensed under CC BY 3.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.30633' },
      { t: 'Dybowska M, Szturmowicz M, Lewandowska K et al. Fibrinolytic Therapy in Purulent Pericarditis. Reviews in Cardiovascular Medicine. 2023. https://doi.org/10.31083/j.rcm2401017. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.31083/j.rcm2401017' }
    ],
    must: ['The first tests, and ruling out a heart attack', 'Tamponade: the signs', 'Bacterial pericarditis: hospital care'],
    gaps: [
      { t: 'When and how to get urgent help for chest pain (held until its 999 advice clears the numbers check)' },
      { t: 'Complete diagnostic criteria, examination findings and troponin interpretation' },
      { t: 'Reliable ECG and clinical distinctions from acute myocardial infarction, early repolarisation and myocardial involvement' },
      { t: 'Causes following myocardial injury or procedures, tuberculosis and pericarditis in kidney failure or pregnancy' },
      { t: 'Recognition and emergency management of tamponade and the physiology of how an effusion impairs filling' },
      { t: 'Drug doses and duration, activity and return to exercise, and criteria for admission, drainage or surgery' }
    ]
  },
  // built:Pericarditis:end
  // built:Pelvic inflammatory disease:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Pelvic inflammatory disease': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what PID is, its causes, symptoms, emergency signs, examination, treatment and complications. The gaps list the antibiotic course and urgent signs (held by the figures check), and Fitz-Hugh-Curtis syndrome.',
    idea: 'Pelvic inflammatory disease is an infection of the womb, fallopian tubes and ovaries, usually caused by STIs such as chlamydia and gonorrhoea; it is easily treated with antibiotics if diagnosed early, but untreated it can cause fertility problems and ectopic pregnancy.',
    steps: [
      { h: 'An infection that climbs', section: 'Pathophysiology', rows: [2, 11, 12], pts: [
        'Pelvic inflammatory disease (PID) is an infection of the womb, fallopian tubes and ovaries that can affect anyone with a womb, and is easily treated with antibiotics if diagnosed early [NHS]',
        'PID is usually caused by sexually transmitted infections such as chlamydia and gonorrhoea, but can also be caused by common bacteria that live in the vagina [NHS]',
        { t: 'PID from vaginal bacteria is more likely after previous PID, a birth or miscarriage, or a coil, hysteroscopy, abortion or other procedure that opens the cervix. [NHS]', full: 'PID from vaginal bacteria is more likely after previous PID, a previous birth or miscarriage (which can damage the cervix), or having a coil (IUD or IUS) fitted, a hysteroscopy, an abortion or any other procedure that opens the cervix' }] },
      { h: 'Symptoms', section: 'Presentation', rows: [3, 4, 5, 7, 38], pts: [
        'Some people with pelvic inflammatory disease have no symptoms [NHS]',
        { t: 'Symptoms may include pelvic or lower tummy pain, deep pain during sex, unusual heavy or painful periods, bleeding between periods or after sex, and unusual discharge. [NHS]', full: 'Symptoms of PID may include pain in the pelvis or lower tummy, pain deep inside during sex, heavy or painful periods that are unusual for the person, bleeding between periods or after sex, and vaginal discharge that looks, smells or feels unusual' },
        'Symptoms of PID may start quickly over a few days, or develop slowly and get worse over time [NHS]',
        { t: 'Call 999 or go to A&E for severe or worsening pelvic pain, pain with heavy vaginal bleeding, sudden intense lower tummy pain, pain under the right ribs and shoulder, faintness, a very high temperature, or vomiting or feeling very unwell. [NHS]', full: 'Someone with possible PID should call 999 or go straight to A&E if they have pelvic pain that is severe, getting worse or hurts on moving or touching, pelvic pain with heavy vaginal bleeding, sharp sudden intense lower tummy pain, pain under the right ribs and in the right shoulder, dizziness or faintness, a very high temperature or feeling hot, cold or shivery, or nausea, vomiting or feeling very unwell' },
        'Someone who has symptoms of PID and is, or might be, pregnant should ask for an urgent GP appointment or get help from NHS 111 [NHS]'] },
      { h: 'Examination', section: 'Investigations', rows: [8, 9, 10], bridge: 'A GP assessing possible PID will ask about symptoms.', pts: [
        { t: 'A GP will ask about symptoms, partners, contraception and pregnancy, and may arrange a blood test, pregnancy test or ultrasound, or refer to a sexual health clinic. [NHS]', full: 'A GP assessing possible PID will ask about symptoms, recent sexual partners, contraception and possible pregnancy, and may arrange a blood test, pregnancy test or ultrasound scan, or a referral to a sexual health clinic' },
        'Examination for PID includes feeling the tummy and pelvis, and may include a speculum check inside the vagina, as in cervical screening, to take samples of discharge for testing [NHS]',
        'A person being examined for PID can ask for a female doctor and a chaperone in the room, who could be someone they know, a nurse or a trained member of staff [NHS]'] },
      { h: 'Treatment', section: 'Management', rows: [13, 15, 16], pts: [
        'PID is usually easy to treat if diagnosed early, but hospital care may be needed if it is left untreated or the infection is severe [NHS]',
        'Pain from PID can be eased by an everyday painkiller such as paracetamol or ibuprofen [NHS]',
        'A person whose PID is thought to come from an STI may be referred to a sexual health clinic, which will also contact their recent sexual partners to ask them to get tested [NHS]'] },
      { h: 'If it is not treated early', section: 'Complications', rows: [18, 19], pts: [
        'PID that is not treated early can cause abscesses in the fallopian tubes or ovaries, long-term pelvic pain, fertility problems and a higher risk of ectopic pregnancy [NHS]',
        'Pelvic inflammatory disease can keep coming back [NHS]'],
        read_more: [{ t: 'NHS: Pelvic inflammatory disease', url: 'https://www.nhs.uk/conditions/pelvic-inflammatory-disease-pid/' }] }
    ],
    remember: [
      'PID is an infection of the womb, fallopian tubes and ovaries, usually from chlamydia or gonorrhoea.',
      'Some people have no symptoms.',
      'Untreated, it can cause fertility problems and ectopic pregnancy.'
    ],
    sources: [
      { t: 'Pelvic inflammatory disease, www.nhs.uk (updated 2025-12-17). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/pelvic-inflammatory-disease-pid/' }
    ],
    must: ['Ruling out an ectopic pregnancy', 'Antibiotics, and when to start them'],
    gaps: [
      { t: 'The antibiotic course' },
      { t: 'Urgent GP signs' }
    ]
  },
  // built:Pelvic inflammatory disease:end
  // built:Hypothyroidism:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Hypothyroidism': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what an underactive thyroid is, its causes, how TSH and T4 show it, treatment with levothyroxine, pregnancy and complications. The gaps list the symptoms (not yet agreed), who gets Hashimoto disease (held by the figures check), and thyroid antibodies.',
    idea: 'In hypothyroidism the thyroid gland produces insufficient hormones; Hashimoto disease is the main UK cause, and treatment replaces the missing hormone with levothyroxine tablets.',
    steps: [
      { h: 'A gland that makes too little', section: 'Pathophysiology', rows: [2, 9, 11, 19], pts: [
        'Hypothyroidism is a common condition in which the thyroid gland in the neck produces insufficient hormones, which can cause tiredness and weight gain and can be managed with treatment [NHS]',
        'Symptoms of an underactive thyroid (hypothyroidism) may be mild and hard to notice; they usually develop slowly and get worse over time [NHS]',
        'Hashimoto disease is the main UK cause of hypothyroidism and involves immune attack on the thyroid gland, so it cannot make enough hormone [NHS]',
        { t: 'Other causes include thyroiditis, neck surgery or radiotherapy, treatment of an overactive thyroid, too little iodine in the diet (rare in the UK) and some medicines. [NHS]', full: 'Other causes of hypothyroidism include thyroid conditions such as thyroiditis, surgery or radiotherapy around the neck or thyroid, treatment of hyperthyroidism, insufficient dietary iodine (rare in the UK), and treatment with certain medicines' }] },
      { h: 'Reading the blood tests', section: 'Investigations', rows: [4, 5, 6, 15, 16], pts: [
        'People who suspect hypothyroidism should see their GP, because some symptoms are common and can have other causes but should be checked [NHS]',
        'A GP who suspects hypothyroidism asks about symptoms, thyroid or autoimmune conditions in the family and recent pregnancy, and may examine the neck for thyroid swelling [NHS]',
        'A person being assessed for hypothyroidism may have blood tests for thyroid-stimulating hormone and thyroxine, and may be referred to a specialist for further testing [NHS]',
        { t: 'TSH rises as T4 falls (negative feedback). Overt hypothyroidism: high TSH, low free T4. Subclinical: high TSH, normal free T4. [Leng 2019]', full: 'Pituitary TSH has a complex inverse relationship with T4 and T3 through negative feedback, making it the most sensitive marker of thyroid status. Overt hypothyroidism has TSH above the reference range and low free T4, whereas subclinical disease has high TSH and normal free T4' },
        'Very mild increases in TSH in older people may reflect normal ageing instead of subclinical thyroid dysfunction [Leng 2019]'] },
      { h: 'Replacing the hormone', section: 'Management', rows: [7, 8, 17, 29, 30], pts: [
        { t: 'It is usually treated by replacing the missing hormone with levothyroxine tablets, generally for life; people should be able to live a normal life. [NHS]', full: 'Hypothyroidism is usually treated by replacing the missing thyroid hormone with levothyroxine tablets, generally lifelong to prevent symptoms returning. People should be able to live a normal life' },
        { t: 'People on levothyroxine have regular blood tests to check the dose; the wrong dose can cause nausea, diarrhoea, headache or sleep problems. [NHS]', full: 'People taking levothyroxine have regular blood tests to check the dose. An incorrect dose can cause nausea, vomiting, diarrhoea, headache or sleep problems; side effects should be discussed with a GP or pharmacist' },
        'Calcium and iron supplements may not mix well with levothyroxine [NHS]',
        { t: 'Calcium carbonate supplementation is associated with lower total T4 and higher TSH than at baseline. Levothyroxine can bind calcium carbonate, potentially lowering its bioavailability [Caron 2021]', uk: 0 }],
        more: [
        'Levothyroxine (LT4) can bind to calcium carbonate, potentially reducing how much levothyroxine is available to the body [Caron 2021]'] },
      { h: 'Pregnancy and complications', section: 'Complications', rows: [12, 13, 14, 24], bridge: 'Properly treated hypothyroidism is usually not serious; no treatment or an incorrect dose may raise the risk of heart and bone problems.', pts: [
        { t: 'People who are pregnant or planning pregnancy should tell their GP; the levothyroxine dose will likely change, and untreated disease can increase risks such as pre-eclampsia, premature birth and miscarriage. [NHS]', full: 'People with hypothyroidism who are pregnant or planning pregnancy should tell their GP. Further tests are needed and levothyroxine dosage will likely change during pregnancy. Untreated disease can increase risks such as pre-eclampsia, birth defects, premature birth and miscarriage; treatment usually helps prevent these and the GP discusses the risks' },
        { t: 'Properly treated, it is usually not serious; no treatment or the wrong dose may raise the risk of heart problems and osteoporosis. [NHS]', full: 'Properly treated hypothyroidism is usually not serious; lack of treatment or an incorrect medicine dose may increase the risk of cardiac problems including coronary heart disease and heart failure, and bone problems including osteoporosis' },
        'Severe hypothyroidism can very rarely lead to life-threatening myxoedema coma, which is more common in older people and needs emergency hospital treatment [NHS]',
        { t: 'Women with treated hypothyroidism may need to increase their levothyroxine dose in pregnancy, to prevent hypothyroidism and the harm it can do to the pregnancy [Centanni 2017]', uk: 0 }],
        read_more: [{ t: 'NHS: Underactive thyroid', url: 'https://www.nhs.uk/conditions/underactive-thyroid-hypothyroidism/' }] }
    ],
    remember: [
      'Hashimoto disease is the main UK cause of hypothyroidism.',
      'TSH is the most sensitive marker: high TSH with low free T4 is overt hypothyroidism.',
      'Treatment is levothyroxine, generally for life, with blood tests to check the dose.'
    ],
    sources: [
      { t: 'Underactive thyroid (hypothyroidism), www.nhs.uk (updated 2025-04-28). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/underactive-thyroid-hypothyroidism/' },
      { t: 'Leng O, Razvi S. Hypothyroidism in the older population. Thyroid Research. 2019. https://doi.org/10.1186/s13044-019-0063-3. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13044-019-0063-3' },
      { t: 'Levothyroxine, www.nhs.uk (updated 2026-07-06). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/medicines/levothyroxine/' },
      { t: 'Caron P, Grunenwald S, Persani L et al. Factors influencing the levothyroxine dose in the hormone replacement therapy of primary hypothyroidism in adults. Reviews in Endocrine & Metabolic Disorders. 2021. https://doi.org/10.1007/s11154-021-09691-9. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s11154-021-09691-9' },
      { t: 'Centanni M, Benvenga S, Sachmechi I. Diagnosis and management of treatment-refractory hypothyroidism: an expert consensus report. Journal of Endocrinological Investigation. 2017. https://doi.org/10.1007/s40618-017-0706-y. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s40618-017-0706-y' }
    ],
    must: ['Starting doses in older people and people with heart disease'],
    gaps: [
      { t: 'Symptoms of an underactive thyroid' },
      { t: 'Who gets Hashimoto disease' },
      { t: 'Thyroid antibodies' }
    ]
  },
  // built:Hypothyroidism:end
  // built:Hernia:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Hernia': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what a hernia is, the types by site, symptoms, strangulation, when to get help and treatment. The gaps list prevention (held by the figures check), direct and indirect inguinal hernias, and surgery types.',
    idea: 'A hernia is part of an internal organ, such as the bowel, pushing through a gap or weak area in the muscle that holds the organs in place.',
    steps: [
      { h: 'A gap in the muscle', section: 'Pathophysiology', rows: [2, 3, 4, 5], pts: [
        'A hernia is part of an internal organ, such as the bowel, pushing through a gap or weak area in the muscle that holds the organs in place [NHS]',
        'Most hernias develop in the tummy or groin; some cause a lump under the skin while others are internal and cannot be seen, and some improve on their own while others may need surgery [NHS]',
        { t: 'Types by site: hiatus (chest), umbilical (belly button), inguinal (groin where the leg joins the abdomen) and femoral (upper thigh near the groin). [NHS]', full: 'Types of hernia by site include hiatus hernia in the chest, umbilical hernia under or near the belly button, inguinal hernia in the groin where the leg joins the abdomen, and femoral hernia in the upper thigh near the groin' },
        'Less common types of hernia include lumbar hernia in or near the spine, and stoma hernia under or near a stoma [NHS]'] },
      { h: 'Symptoms', section: 'Presentation', rows: [6, 7, 8, 9], bridge: 'Common symptoms of a hernia depend on its site and how long it has been there.', pts: [
        { t: 'A bulge or lump, for example in the groin, upper thigh or tummy, that may get bigger on coughing, sneezing or crying and smaller on lying down, with tight, stretched skin over it. [NHS]', full: 'Common symptoms of a hernia, which depend on its site and how long it has been there, include a bulge or lump, for example in the groin, upper thigh or tummy, that may get bigger on coughing, sneezing or crying and smaller on lying down, with tight, stretched skin over it' },
        'A femoral or inguinal hernia can cause a heavy, dragging feeling in the leg, while a hiatus hernia can cause indigestion such as heartburn or reflux [NHS]',
        'Pain in or around a hernia, usually with smaller hernias, can be a sign of strangulation, when the muscle tightens around the internal organs [NHS]',
        'A large hernia may not be painful, even if it looks uncomfortable, because the stretched weak muscle lets it pass through easily [NHS]'] },
      { h: 'When to get help', section: 'Management', rows: [10, 12, 14], pts: [
        'Anyone who thinks they have a hernia should see a GP (non-urgent), who may refer them for tests or treatment if needed [NHS]',
        { t: 'Umbilical hernias often cause no symptoms, but they may suddenly become symptomatic, strangulated or obstructed, and then need emergency treatment [Walshaw 2024]', uk: "open" },
        { t: 'Treatment depends on the type, the cause and whether it is new or has come back, and may include medicines for hiatus hernia indigestion, weight loss if overweight, or surgery to repair it. [NHS]', full: 'Treatment for a hernia depends on its type, cause and whether it is new or has come back, and may include medicines for hiatus hernia indigestion, weight loss if overweight, or surgery to repair it' }],
        read_more: [{ t: 'NHS: Hernia', url: 'https://www.nhs.uk/conditions/hernia/' }] }
    ],
    remember: [
      'A hernia is part of an internal organ, such as the bowel, pushing through a gap or weak area in the muscle that holds the organs in place.',
      'Pain in or around a hernia can be a sign of strangulation.',
      'A large hernia may not be painful.'
    ],
    sources: [
      { t: 'Hernia, www.nhs.uk (updated 2026-05-19). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/hernia/' },
      { t: 'Walshaw J, Kuligowska A, Smart NJ et al. Emergency umbilical hernia management: scoping review. BJS Open. 2024. https://doi.org/10.1093/bjsopen/zrae068. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1093/bjsopen/zrae068' }
    ],
    must: ['Strangulation and obstruction: emergency care', 'Hernias that need urgent referral even without symptoms', 'When a hernia is repaired and when it is watched'],
    gaps: [
      { t: 'Prevention' },
      { t: 'Types of hernia surgery' }
    ]
  },
  // built:Hernia:end
  // built:Gout:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Gout': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what causes gout, its symptoms, a joint infection warning, tests, treating flares, preventing attacks and complications. The gaps list how long attacks last (held by the figures check), crystal findings, and allopurinol by name.',
    idea: 'Gout is a form of arthritis caused by too much uric acid in the blood, which can form painful crystals around joints; flares are usually treated with an NSAID, and uric acid-lowering medicine taken regularly can help when attacks are frequent.',
    steps: [
      { h: 'Uric acid crystals', section: 'Pathophysiology', rows: [2, 11, 12, 13], pts: [
        'Gout is a form of arthritis that causes abrupt and severe pain in a joint [NHS]',
        'Excess uric acid in blood causes gout and may lead to painful crystals around the joints [NHS]',
        { t: 'Gout sometimes runs in families and is more common in men, particularly with age; risk may be higher with overweight, alcohol, menopause, diuretics, ACE inhibitors, hypertension or kidney problems. [NHS]', full: 'Gout sometimes runs in families and is more common in men, particularly with age. Risk may be higher with overweight, alcohol, menopause, medicines such as diuretics or blood pressure medicines such as ACE inhibitors, high cholesterol, hypertension, kidney problems, osteoarthritis, diabetes, surgery or injury' },
        'A flare may be triggered by a febrile illness, excessive alcohol or a very large meal, dehydration, a joint injury or certain medicines. Seek treatment immediately as a flare starts [NHS]'] },
      { h: 'A gout flare', section: 'Presentation', rows: [3, 5], bridge: 'Gout causes abrupt and severe pain in a joint.', pts: [
        { t: 'The main features are sudden severe joint pain, usually in the big toe but possible in other joints, with hot, swollen, red skin over the joint. [NHS]', full: 'The main features of gout are sudden severe joint pain, usually in the big toe but also possible in other joints of the feet, ankles, hands, wrists, elbows or knees, and hot, swollen, red skin over the joint. Redness may be harder to notice on brown or black skin' },
        { t: 'Get urgent GP or NHS 111 help if the pain is getting worse, there is a very high temperature or shivers, or the person feels sick or cannot eat: these can mean a joint infection. [NHS]', full: 'Someone with sudden joint pain and swelling should seek urgent GP or NHS 111 help if the pain is worsening, they have a very high temperature or feel hot, cold or shivery, or they feel sick or cannot eat. These can indicate a joint infection needing urgent care' }] },
      { h: 'Tests', section: 'Investigations', rows: [6, 16, 20], pts: [
        'A GP assessing gout may measure blood uric acid, which can form crystals around joints and cause pain [NHS]',
        { t: 'In gout, examining joint fluid under polarised light is the gold standard for a definite diagnosis, confirmed by needle-shaped, negatively birefringent monosodium urate crystals [Abhishek 2025]', uk: 0 },
        { t: 'Could a suspected flare be septic arthritis? The next step should be joint aspiration, ideally before antibiotics. If there is sepsis, intravenous antibiotics come first. [Abhishek 2025]', full: 'In a suspected gout flare that might be septic arthritis, the next step should be joint aspiration, ideally before antibiotics, unless there is sepsis, when intravenous antibiotics come first', uk: 0 }] },
      { h: 'Treatment and prevention', section: 'Management', rows: [8, 9, 14, 17], pts: [
        'Gout flares are usually treated with an NSAID such as ibuprofen. If pain and swelling do not improve, steroid tablets or an injection may be offered [NHS]',
        { t: 'For a gout flare, oral colchicine, NSAIDs and glucocorticoids have similar efficacy, with different side effects [Abhishek 2025]', uk: 0 },
        { t: 'Gout can come back; frequent attacks or high uric acid may need uric acid-lowering medicine, taken regularly even when symptoms go. [NHS]', full: 'Gout can recur within months or after years and can recur more often without treatment. Frequent attacks or high uric acid may require uric acid-lowering medication, which should be taken regularly even when symptoms resolve' },
        'Healthy choices may prevent or reduce subsequent gout attacks. The NHS advises against having large quantities of sugary snacks and drinks [NHS]'] },
      { h: 'Long-term damage', section: 'Complications', rows: [15], bridge: 'Repeated untreated gout attacks over a long period may cause joint damage.', pts: [
        { t: 'Repeated untreated attacks may cause joint damage, hard lumps called tophi (usually on ears, fingers or elbows), kidney stones and, rarely, chronic arthritis. [NHS]', full: 'Repeated untreated gout attacks over a long period may cause joint damage, hard lumps called tophi usually on ears, fingers or elbows that may hurt and affect daily life, kidney stones and, rarely, chronic arthritis' }],
        read_more: [{ t: 'NHS: Gout', url: 'https://www.nhs.uk/conditions/gout/' }] }
    ],
    remember: [
      'Gout is caused by too much uric acid, which can form crystals around joints.',
      'A flare is sudden severe pain, usually in the big toe, with hot, swollen, red skin.',
      'Uric acid-lowering medicine should be taken regularly even when symptoms go.'
    ],
    sources: [
      { t: 'Gout, www.nhs.uk (updated 2023-08-24). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/gout/' },
      { t: 'Abhishek A, Cipolletta E. Gout on the acute medical take. Clinical Medicine. 2025. https://doi.org/10.1016/j.clinme.2025.100331. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1016/j.clinme.2025.100331' }
    ],
    must: ['Who should not have an NSAID, and the alternatives'],
    gaps: [
      { t: 'How long attacks last' }
    ]
  },
  // built:Gout:end
  // built:Eating disorders:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Eating disorders': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what an eating disorder is, the main types, symptoms and warning signs, getting help, treatment and recovery. The gaps list a table telling the types apart.',
    idea: 'An eating disorder is a mental health condition in which control of food is used to cope with feelings and situations; treatment usually includes a talking therapy, and with treatment most people can recover.',
    steps: [
      { h: 'Food as a way to cope', section: 'Pathophysiology', rows: [2, 3, 16], pts: [
        { t: 'An eating disorder is a mental health condition in which control of food is used to cope with feelings and situations, with behaviours such as eating too much or too little or worrying about weight or shape. [NHS]', full: 'An eating disorder is a mental health condition in which control of food is used to cope with feelings and situations, with behaviours such as eating too much or too little or worrying about weight or body shape' },
        'Eating disorders mostly affect teenagers and young adults, though anyone can get one, and with treatment most people can recover [NHS]',
        { t: 'The cause of eating disorders is unknown; they are more likely with a personal or family history of eating disorders, depression or alcohol or drug misuse, criticism of eating habits, shape or weight, strong worry about being slim (especially with social or job pressure), anxiety, low self-esteem, an obsessive or perfectionist personality, or sexual abuse. [NHS]', full: 'The exact cause of eating disorders is unknown, but they are more likely with a personal or family history of eating disorders, depression or alcohol or drug misuse, criticism of eating habits, shape or weight, strong worry about being slim (especially with social or job pressure, as in ballet, modelling or athletics), anxiety, low self-esteem, an obsessive or perfectionist personality, or sexual abuse' }] },
      { h: 'The main types', section: 'Pathophysiology', rows: [4, 5, 6], bridge: 'Other specified feeding or eating disorder (OSFED), which a person may have if their symptoms do not exactly fit any specific eating disorder, is the most common eating disorder overall.', pts: [
        { t: 'The most common named eating disorders are anorexia nervosa (controlling weight by eating too little, over-exercising or both), bulimia (losing control over eating, then drastic action to avoid weight gain) and binge eating disorder (eating large amounts until uncomfortably full). [NHS]', full: 'The most common named eating disorders are anorexia nervosa (controlling weight by eating too little, over-exercising or both), bulimia (losing control over how much is eaten, then taking drastic action to avoid weight gain) and binge eating disorder (eating large amounts until uncomfortably full)' },
        { t: 'OSFED, which a person may have if their symptoms do not exactly fit the expected symptoms of any specific eating disorder, is the most common eating disorder. [NHS]', full: 'Other specified feeding or eating disorder (OSFED), which a person may have if their symptoms do not exactly fit the expected symptoms of any specific eating disorder, is the most common eating disorder' },
        { t: 'ARFID is avoiding certain foods, limiting intake or both, not driven by weight or shape beliefs; reasons include a food\'s smell, taste or texture, a past upset such as choking, or little hunger. [NHS]', full: 'Avoidant/restrictive food intake disorder (ARFID) involves avoiding certain foods, limiting intake or both, not driven by beliefs about weight or shape; possible reasons include dislike of a food\'s smell, taste or texture, an upsetting past experience such as choking or vomiting, or little hunger or interest in eating' }] },
      { h: 'Symptoms and signs', section: 'Presentation', rows: [7, 8, 9, 19], bridge: 'Symptoms of eating disorders include spending a lot of time worrying about weight and body shape, avoiding social events involving food, eating very little, making oneself sick or taking laxatives after eating, over-exercising, very strict food habits or routines, and mood changes such as being withdrawn, anxious or depressed.', pts: [
        { t: 'Eating disorder symptoms include worry about weight and shape, avoiding social eating, eating very little, being sick or taking laxatives after eating, over-exercising, strict food routines, and mood changes. [NHS]', full: 'Symptoms of eating disorders include spending a lot of time worrying about weight and body shape, avoiding social events involving food, eating very little, making oneself sick or taking laxatives after eating, over-exercising, very strict food habits or routines, and mood changes such as being withdrawn, anxious or depressed' },
        { t: 'Physical signs of an eating disorder can include feeling cold, tired or dizzy, pain, tingling or numb limbs, a racing heart, fainting, bloating, constipation or diarrhoea, very high or low weight, and missed periods or delayed puberty. [NHS]', full: 'Physical signs of an eating disorder can include feeling cold, tired or dizzy, pain, tingling or numbness in the arms and legs from poor circulation, a racing heart, fainting or feeling faint, bloating, constipation or diarrhoea, very high or very low weight for age and height, and missed periods or other delayed signs of puberty' },
        { t: 'Warning signs of an eating disorder in someone else include dramatic weight loss, lying about eating or weight, eating a lot very fast, bathroom trips after eating, lots of exercise, avoiding eating with others, tiny pieces or slow eating, and baggy clothes. [NHS]', full: 'Warning signs of an eating disorder in someone else, which can be very hard to spot, include dramatic weight loss, lying about how much or when they have eaten or about their weight, eating a lot very fast, going to the bathroom a lot after eating, exercising a lot, avoiding eating with others, cutting food into small pieces or eating very slowly, and loose or baggy clothes hiding weight loss' },
        'In eating disorders, rapid weight loss, even in someone who is not underweight, is a key factor leading to medical instability and hospital admission [Brennan 2023]'] },
      { h: 'Getting help', section: 'Management', rows: [10, 11], pts: [
        { t: 'Anyone who thinks they may have an eating disorder should see a GP as soon as possible; the GP asks about eating and feelings, checks health and weight, and may refer to a specialist team. [NHS]', full: 'Anyone who thinks they may have an eating disorder should see a GP as soon as possible, who will ask about eating habits and feelings, check general health and weight, and may refer to an eating disorder specialist or team' },
        { t: 'Someone worried that another person has an eating disorder should tell them and encourage them to see a GP, perhaps offering to go along; the person may not realise, or may deny it or be secretive. [NHS]', full: 'Someone worried that another person has an eating disorder should tell them they are worried and encourage them to see a GP, perhaps offering to go along, knowing the person may not realise they have one or may deny it or be secretive and defensive' }] },
      { h: 'Treatment and recovery', section: 'Management', rows: [12, 13, 14, 15], pts: [
        { t: 'Eating disorder treatment depends on the type but usually includes a talking therapy; a specialist team is then responsible for care, and regular health checks may be needed if physical health is affected. [NHS]', full: 'Treatment for an eating disorder depends on the type but usually includes a talking therapy; once someone is referred to a specialist team, that team is responsible for their care and should include support for other conditions in the treatment plan, and regular health checks may be needed if physical health is affected' },
        { t: 'For bulimia or binge eating disorder, treatment may include guided self-help; most people are offered individual therapy, but people with binge eating disorder may be offered group therapy. [NHS]', full: 'For bulimia or binge eating disorder, treatment may include a guided self-help programme; most people are offered individual therapy, but those with binge eating disorder may be offered group therapy' },
        'Treatment for OSFED depends on which eating disorder the symptoms are most like; for example, symptoms most like anorexia are treated much like anorexia [NHS]',
        'Recovery from an eating disorder is possible, but it may take time and differs for everyone [NHS]'],
        read_more: [{ t: 'NHS: Eating disorders', url: 'https://www.nhs.uk/conditions/eating-disorders/' }] },
      { h: 'When feeding starts again', section: 'Complications', rows: [18, 20, 22], pts: [
        { t: 'The first step in preventing refeeding syndrome is identifying people at risk, so that they are not given too much nutrition too fast [Ponzo 2020]', uk: 0 },
        'In refeeding syndrome, the only universally recognised feature is low blood phosphate (hypophosphataemia) [Ponzo 2020]',
        'During refeeding, low potassium can cause arrhythmias and cardiac arrest, and using up thiamine can cause Wernicke encephalopathy [Ponzo 2020]'] }
    ],
    remember: [
      'An eating disorder is a mental health condition in which control of food is used to cope with feelings and situations.',
      'Other specified feeding or eating disorder (OSFED) is the most common eating disorder.',
      'Recovery from an eating disorder is possible, but it may take time and differs for everyone.'
    ],
    sources: [
      { t: 'Overview – Eating disorders, www.nhs.uk (updated 2024-01-23). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/eating-disorders/' },
      { t: 'Brennan C, Illingworth S, Cini E et al. Medical instability in typical and atypical adolescent anorexia nervosa: a systematic review and meta-analysis. Journal of Eating Disorders. 2023. https://doi.org/10.1186/s40337-023-00779-y. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s40337-023-00779-y' },
      { t: 'Ponzo V, Pellegrini M, Cioffi I et al. The Refeeding Syndrome: a neglected but potentially serious condition for inpatients. A narrative review. Internal and Emergency Medicine. 2020. https://doi.org/10.1007/s11739-020-02525-7. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s11739-020-02525-7' }
    ],
    must: ['Checking physical risk and when to admit'],
    gaps: [
      { t: 'A table telling the types apart' }
    ]
  },
  // built:Eating disorders:end
  // built:Urinary tract infection:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Urinary tract infection': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers how bacteria get in, how a UTI shows at different ages, signs of kidney infection, first-line antibiotics, bacteria without symptoms, and recurrence. The gaps list what the agreed statements leave out.',
    idea: 'Urinary tract infections usually begin when bacteria from faeces enter through the urethra, and can affect the bladder, urethra and kidneys.',
    steps: [
      { h: 'How do bacteria get in?', section: 'Pathophysiology', rows: [2, 14, 15, 16, 18], pts: [
        'Urinary tract infections usually begin when bacteria from faeces enter through the urethra, the tube that carries urine out of the body [NHS]',
        'Women generally have a shorter urethra than men, making it easier for bacteria to reach the bladder or kidneys and cause infection [NHS]',
        { t: 'Uropathogenic Escherichia coli is the leading cause of both uncomplicated and complicated UTIs, followed by others such as Klebsiella pneumoniae, Proteus mirabilis, Enterococcus faecalis and Staphylococcus species. [Mancuso 2023]', full: 'Uropathogenic Escherichia coli is the leading cause of both uncomplicated and complicated urinary tract infections, followed by other pathogens such as Klebsiella pneumoniae, Proteus mirabilis, Enterococcus faecalis and Staphylococcus species' }],
        more: [
        'Urinary tract infections can affect different sites, including the bladder (cystitis), urethra (urethritis) and kidneys [NHS]',
        { t: 'Bacteria are more likely to enter the bladder with pregnancy, wiping back to front, obstruction such as stones, incomplete emptying, a urinary catheter, weakened immunity, previous menopause, spermicidal contraception or not drinking enough. [NHS]', full: 'Bacteria are more likely to enter the bladder with pregnancy, wiping back to front after using the toilet, obstruction such as stones, incomplete emptying such as with prostate enlargement or childhood constipation, a urinary drainage catheter, weakened immunity such as with poorly controlled diabetes or chemotherapy, previous menopause, spermicidal contraception or insufficient fluid intake' }] },
      { h: 'Does it always hurt to pass urine?', section: 'Presentation', rows: [4, 5, 6, 21], pts: [
        { t: 'Symptoms may include pain or burning when passing urine (dysuria), needing to go more often than usual, needing to go more often during the night (nocturia), needing to go suddenly or urgently, cloudy urine, and blood in the urine. [NHS]', full: 'Symptoms of a urinary tract infection may include pain or burning when passing urine (dysuria), needing to pass urine more often than usual, needing to pass urine more often than usual during the night (nocturia), needing to pass urine suddenly or more urgently than usual, cloudy urine, and blood in the urine' },
        { t: 'Older frail people with memory, learning or concentration difficulties, such as dementia, and people with a urinary catheter, may also show agitation or delirium, worse incontinence, or new shivering or shaking. [NHS]', full: 'Older frail people with memory, learning or concentration difficulties such as dementia, and people with a urinary catheter, may also show agitation or delirium, worse urinary incontinence, or new shivering or shaking with urinary tract infection' },
        { t: 'Children can also have a fever, be generally unwell with irritability and poor feeding, wet the bed or themselves, or vomit. [NHS]', full: 'Children with urinary tract infection can also have fever with the neck, back or abdomen hotter to touch, general illness with irritability and poor feeding, eating or drinking in babies and young children, bedwetting or other wetting, or vomiting' },
        'Urine may look dark or smell, but when this is the sole symptom it may reflect inadequate water intake [NHS]'] },
      { h: 'Has it reached the kidneys?', section: 'Complications', rows: [9, 28, 33, 34], pts: [
        { t: 'Pain in the back just under the ribs, or a very high or low temperature or shivering, could be symptoms of a kidney infection. This can be serious if not treated because it could cause sepsis. [NHS]', full: 'Pain in the back just under the ribs, or a very high or low temperature or shivering, could be symptoms of a kidney infection, which can be serious if it\'s not treated because it could cause sepsis' },
        'The most common signs and symptoms of pyelonephritis, an infection of the upper urinary tract, are fever, chills, nausea, vomiting and costovertebral angle tenderness [Mancuso 2023]',
        { t: 'With a suspected UTI and confusion, drowsiness or difficulty speaking, the NHS advises calling 999 or going to A&E immediately, and not driving yourself. [NHS]', full: 'With suspected urinary tract infection and confusion, drowsiness or difficulty speaking in an adult or child, the NHS advises a 999 call or immediate A&E attendance. Do not drive yourself; arrange another driver or call for an ambulance, and bring any medicines being taken' },
        { t: 'Complicated obstructive pyelonephritis needs intravenous antibiotics, because it can rapidly lead to urosepsis [Mancuso 2023]', uk: 0 }] },
      { h: 'Which antibiotic comes first?', section: 'Management', rows: [10, 13], pts: [
        'A GP who suspects a urinary tract infection may request a urine test, although it is not needed in every case [NHS]'],
        more: [
        { t: 'For symptom relief, people can rest, drink enough to pass pale urine regularly during the day, and avoid possible bladder irritants such as fruit juice, coffee and alcohol. [NHS]', full: 'For symptom relief during a urinary tract infection, people can rest and drink enough to pass pale urine regularly during the day, and avoid potential bladder irritants such as fruit juice, coffee and alcohol' }] },
      { h: 'Why does it keep coming back?', section: 'Management', rows: [17, 20], pts: [
        'Bacterial biofilms play an important role in urinary tract infections by allowing infections to persist, leading to recurrence and relapse [Mancuso 2023]',
        { t: 'Some evidence suggests daily D-mannose or cranberry products may help recurrent cystitis. Consult a doctor before taking them in pregnancy. Either can contain a lot of sugar, and people taking warfarin should avoid cranberry products. [NHS]', full: 'People with recurrent cystitis may benefit from daily D-mannose as powder or tablets or daily cranberry products as juice, tablets or capsules, according to some evidence. Consult a doctor before taking them in pregnancy; either can contain substantial sugar, and people taking warfarin should avoid cranberry products' }],
        read_more: [{ t: 'NHS: Urinary tract infections', url: 'https://www.nhs.uk/conditions/urinary-tract-infections-utis/' }] }
    ],
    remember: [
      'Antibiotic treatment of asymptomatic bacteriuria is not advised except during pregnancy and in other special circumstances.',
      'Pain in the back just under the ribs, or a very high or low temperature or shivering, could be symptoms of a kidney infection.'
    ],
    sources: [
      { t: 'Urinary tract infections (UTIs), www.nhs.uk (updated 2025-07-11). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/urinary-tract-infections-utis/' },
      { t: 'Mancuso G, Midiri A, Gerace E et al. Urinary Tract Infections: The Current Scenario and Future Prospects. Pathogens. 2023. https://doi.org/10.3390/pathogens12040623. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/pathogens12040623' },
      { t: 'Nitrofurantoin now contraindicated in most patients with an estimated glomerular filtration rate (eGFR) of less than 45 ml/min/1.73m2, www.gov.uk (updated 2015-02-12). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/drug-safety-update/nitrofurantoin-now-contraindicated-in-most-patients-with-an-estimated-glomerular-filtration-rate-egfr-of-less-than-45-ml-min-1-73m2' }
    ],
    must: ['Which antibiotic and for how long', 'UTI in pregnancy'],
    gaps: [
      { t: 'How long to give antibiotics, and when waiting is safe' },
      { t: 'When to get urgent help' },
      { t: 'Treating UTIs that keep coming back' },
      { t: 'Which antibiotics to avoid in pregnancy or kidney disease' },
      { t: 'Treating a kidney infection' }
    ]
  },
  // built:Urinary tract infection:end
  // built:Sickle cell disease:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Sickle cell disease': {
    shape: 'emergency',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers how sickle cell disease is inherited, carriers, screening, symptoms and crises, when to call 999, treatments including cures, and staying well. The gaps list the main symptoms and when they start, and screening in pregnancy (held by the figures check).',
    idea: 'Sickle cell disease is an inherited condition affecting red blood cells; it is usually lifelong, but treatment can help manage it.',
    steps: [
      { h: 'An inherited red blood cell condition', section: 'Pathophysiology', rows: [2, 16, 17], pts: [
        'Sickle cell disease is an inherited condition affecting red blood cells that can cause pain, swelling and tiredness; it is usually lifelong, but treatment can help manage it [NHS]',
        'Someone who carries the sickle cell trait does not have sickle cell disease, an inherited condition, and cannot develop it, but could pass it on to their children [NHS]',
        'Sickle cell disease is more likely to be inherited by people of African, Caribbean, Mediterranean, south or southeast Asian, or Middle Eastern background [NHS]'] },
      { h: 'Screening and testing', section: 'Investigations', rows: [7, 9, 18], pts: [
        'Sickle cell disease is usually found in pregnancy or shortly after birth through NHS pregnancy and newborn screening [NHS]',
        { t: 'Most babies are checked for sickle cell disease by the newborn heel prick test, which can confirm the disease or show carrier status. [NHS]', full: 'Most babies are checked for sickle cell disease by the newborn heel prick test, which can confirm the disease or show carrier status and also checks for other inherited conditions such as cystic fibrosis' },
        'Anyone can have a blood test at any time, arranged through a GP, to find out if they are a sickle cell carrier at risk of having a child with the disease [NHS]'] },
      { h: 'Symptoms and crises', section: 'Presentation', rows: [4, 5, 15, 28, 40], pts: [
        'Without oxygen, sickle haemoglobin tends to polymerise inside red cells, making them stiff and misshapen so that they can block blood vessels and cause a painful crisis [Mekontso 2025]',
        { t: 'Sickle cell symptoms affect everyone differently and for most come and go; other symptoms sometimes include blurred vision, a high temperature or priapism. [NHS]', full: 'In sickle cell disease, symptoms affect everyone differently and for most people come and go; other symptoms sometimes include blurred vision, a high temperature or a painful or persistent erection (priapism)' },
        { t: 'A sickle cell crisis is sudden severe pain or other symptoms lasting hours, days or weeks, which can be triggered by dehydration, a sudden temperature change or stress. [NHS]', full: 'A sickle cell crisis is a time of sudden severe pain or other symptoms, such as blurred vision, a high temperature or priapism, lasting hours, days or weeks, which can be triggered by dehydration, a sudden change in temperature or stress' },
        'People with sickle cell disease are more susceptible to infection with encapsulated bacteria, including pneumococci, Neisseria meningitidis and Haemophilus influenzae [Gonzales 2021]',
        'Sickle cell disease differs between people in pain and number of crises, and outside a crisis a person may feel generally well [NHS]'] },
      { h: 'When to call 999', section: 'Management', rows: [6], pts: [
        { t: 'Call 999, not drive to A&E, for a sickle cell crisis with severe pain, breathing difficulty or vomiting, for sickle cell disease with a high temperature, or for priapism. [NHS]', full: 'A person should call 999, rather than drive to A&E, if they may be having a sickle cell crisis with severe pain, breathing difficulty or vomiting, if they have sickle cell disease and a high temperature, or if they have priapism' }] },
      { h: 'Acute chest syndrome', section: 'Complications', rows: [20, 25, 36], pts: [
        { t: 'In a child with sickle cell disease and respiratory symptoms or signs, particularly hypoxia, suspect acute chest syndrome even when the first chest X-ray is normal. (First tests are in the full wording.) [Ramirez 2026]', full: 'In a child with sickle cell disease who has respiratory symptoms or signs, particularly with hypoxia, clinicians should suspect acute chest syndrome even when the first chest X-ray is normal; essential first tests include a chest X-ray, full blood count, haemolysis markers, blood cultures and tests for respiratory viruses, including RSV, influenza and COVID-19', uk: 0 },
        'Acute chest syndrome, which can develop from a vaso-occlusive crisis, is the leading cause of death in adults with sickle cell disease [Mekontso 2025]',
        { t: 'In acute chest syndrome in sickle cell disease treatment may need empirical antibiotics, adequate pain relief, and a simple or exchange transfusion [Duminuco 2024]', uk: 0 }] },
      { h: 'Treatment', section: 'Management', rows: [10, 11, 12], bridge: 'Treatments for sickle cell disease are usually given with a specialist team.', pts: [
        { t: 'Sickle cell treatments include painkillers (an opioid for very severe pain), antibiotics such as penicillin to prevent serious infections, and vaccines. [NHS]', full: 'Treatments for sickle cell disease, usually given with a specialist team, include painkillers such as paracetamol or ibuprofen (an opioid for very severe pain), antibiotics such as penicillin or erythromycin to prevent serious infections, especially in children, and vaccines such as pneumonia and meningitis vaccines' },
        { t: 'Other sickle cell treatments: hydroxycarbamide to help reduce pain crises, blood transfusions, and red cell exchange to replace damaged blood cells. [NHS]', full: 'Other treatments for sickle cell disease include hydroxycarbamide (hydroxyurea) to help reduce pain crises, blood transfusions to increase healthy blood cells, and red cell exchange, which replaces damaged blood cells with healthy donor cells' },
        { t: 'Stem cell or bone marrow transplants and gene therapy are sometimes used to cure sickle cell disease, depending on its type, benefits and risks, suitability and donor availability. [NHS]', full: 'Stem cell or bone marrow transplants and gene therapy are sometimes used to cure sickle cell disease, depending on its type, the balance of benefits and risks, suitability and whether a donor is available' }] },
      { h: 'Staying well', rows: [13, 14], bridge: 'People with sickle cell disease should follow their healthcare plan and attend regular check-ups.', pts: [
        'People with sickle cell disease should not drink alcohol or smoke, which can raise the risk of a lung condition called acute chest syndrome [NHS]',
        { t: 'People with sickle cell disease should attend regular check-ups, because it raises the risk of stroke, eye problems and damage to the lungs, heart and kidneys. [NHS]', full: 'People with sickle cell disease should follow their healthcare plan and attend regular check-ups, because the disease raises the risk of stroke, eye problems and damage to organs such as the lungs, heart and kidneys' }],
        read_more: [{ t: 'NHS: Sickle cell disease', url: 'https://www.nhs.uk/conditions/sickle-cell-disease/' }] }
    ],
    remember: [
      'Someone who carries the sickle cell trait does not have sickle cell disease, an inherited condition, and cannot develop it, but could pass it on to their children.',
      'A sickle cell crisis is a time of sudden severe pain or other symptoms, which can be triggered by dehydration, a sudden change in temperature or stress.',
      'People with sickle cell disease should not drink alcohol or smoke, which can raise the risk of a lung condition called acute chest syndrome.'
    ],
    sources: [
      { t: 'Sickle cell disease, www.nhs.uk (updated 2026-09-22). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/sickle-cell-disease/' },
      { t: 'Mekontso Dessap A, Dauger S, Khellaf M et al. Guidelines for the management of emergencies and critical illness in pediatric and adult patients with sickle cell disease. Annals of Intensive Care. 2025. https://doi.org/10.1186/s13613-025-01479-3. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13613-025-01479-3' },
      { t: 'Gonzales J, Chakraborty T, Romero M et al. Streptococcus pneumoniae and Its Virulence Factors H 2 O 2 and Pneumolysin Are Potent Mediators of the Acute Chest Syndrome in Sickle Cell Disease. Toxins. 2021. https://doi.org/10.3390/toxins13020157. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/toxins13020157' },
      { t: 'Ramirez V, Mercier-Ross J. Acute Chest Syndrome in Children with Sickle Cell Disease: A Narrative Review. Children. 2026. https://doi.org/10.3390/children13050670. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/children13050670' },
      { t: 'Duminuco A, Del Fabro V, De Luca P et al. Emergencies in Hematology: Why, When and How I Treat?. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13247572. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13247572' }
    ],
    must: ['Acute chest syndrome: spotting it and treating it', 'Hydroxycarbamide and pregnancy'],
    gaps: [
      { t: 'The main symptoms and when they start' },
      { t: 'Screening in pregnancy' }
    ]
  },
  // built:Sickle cell disease:end
  // built:Sepsis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Sepsis': {
    shape: 'emergency',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what sepsis is, the signs, screening scores, cultures and antimicrobials, why blood pressure falls, fluids and vasopressors, source control, complications and recovery. The gaps list what the agreed statements leave out, including timings and doses held by the figures check.',
    idea: 'Sepsis means life-threatening organ dysfunction resulting from a dysregulated response of the host to infection.',
    steps: [
      { h: 'How does an infection damage organs?', section: 'Pathophysiology', rows: [3, 16, 17, 29], pts: [
        'Sepsis means life-threatening organ dysfunction resulting from a dysregulated response of the host to infection [Guarino 2023]',
        'The exact cause of sepsis remains unknown; the immune system is thought to overreact to an infection and begin damaging organs [NHS]',
        { t: 'Any infection can lead to sepsis, but bacteria are the most frequent cause, including pneumonia, UTIs, abdominal infections and skin infections. [NHS]', full: 'Any infection can lead to sepsis, but bacteria are the most frequent cause, including pneumonia, urinary tract infections, abdominal infections such as appendicitis, and skin infections such as cellulitis or infected wounds' }],
        more: [
        { t: 'Most frequently isolated Gram-positive pathogens in sepsis or septic shock: Staphylococcus aureus and Streptococcus pneumoniae. Most commonly identified Gram-negative bacteria: Escherichia coli, Klebsiella and Pseudomonas species. [Guarino 2023]', full: 'In sepsis or septic shock, the most frequently isolated Gram-positive pathogens are Staphylococcus aureus and Streptococcus pneumoniae; the most commonly identified Gram-negative bacteria are Escherichia coli, Klebsiella and Pseudomonas species' }] },
      { h: 'Would you spot it?', section: 'Presentation', rows: [5, 8, 9, 10, 11, 53, 55, 63, 64], pts: [
        { t: 'Common symptoms in adults include confusion or slurred speech, uncontrollable shivering, muscle pain, difficulty breathing, blue, pale, grey or blotchy skin, lips or tongue (may be easier to see on the palms or soles on black or brown skin), and a high or low temperature. A high temperature is less common in older adults. [NHS]', full: 'Common symptoms of sepsis in adults include confusion or slurred speech, uncontrollable shivering, muscle pain, difficulty breathing, blue, pale, grey or blotchy skin, lips or tongue (which may be easier to see on the palms or soles on black or brown skin), and a high or low temperature, though a high temperature is less common in older adults' },
        'Signs of sepsis can be harder to recognise in babies, young children and people with dementia, learning disabilities or difficulty communicating [NHS]',
        'Anyone suspecting sepsis in themselves or their child needs medical help straight away [NHS]',
        { t: 'Adult who might have sepsis: call 999 or go to A&E. Signs include very fast breathing; confusion, slurred speech or not making sense; blue, pale or blotchy skin (on black or brown skin, may be easier to see on the palms or soles); a very high or very low temperature; or a rash that does not fade when pressed. They should not drive themselves. [NHS]', full: 'For an adult who might have sepsis, NHS advice is to call 999 or go to A&E. Signs include breathing very fast; being confused, having slurred speech or not making sense; blue, pale or blotchy skin (on black or brown skin, this may be easier to see on the palms of the hands or soles of the feet); a very high or very low temperature, feeling hot or cold to the touch, or being shivery; or a rash that does not fade when pressed. They should not drive themselves to A&E: someone else should drive them, or call 999 and ask for an ambulance' },
        { t: 'Baby or young child who might have sepsis: call 999 or go to A&E. Signs include very fast or difficult breathing; blue, grey, pale or blotchy skin, lips or tongue (on black or brown skin, may be easier to see on the palms or soles); a rash that does not fade when pressed; a weak, high-pitched or continuous cry; or not feeding, not responding as normal or being difficult to wake. [NHS]', full: 'For a baby or young child who might have sepsis, NHS advice is to call 999 or go to A&E. Signs include breathing very fast or having difficulty breathing, sometimes with grunting noises; blue, grey, pale or blotchy skin, lips or tongue (on black or brown skin, this may be easier to see on the palms of the hands or soles of the feet); a rash that does not fade when pressed; a weak, high-pitched or continuous cry; or not responding as they normally do, not feeding, being difficult to wake or being more sleepy than usual' },
        'Sepsis typically develops within a few hours and, without treatment, can progress to potentially fatal septic shock [NHS]'],
        more: [
        { t: 'NHS emergency advice for sepsis: have someone else drive you to A&E or call 999 for an ambulance, rather than driving yourself, and bring any medicines you take. [NHS]', full: 'In the NHS sepsis emergency advice, people are advised to have someone else drive them to A&E or call 999 for an ambulance rather than driving themselves, and to bring any medicines they take' },
        { t: 'Symptoms in babies and children include difficulty breathing or very fast breathing, a seizure, a high or low temperature, blue, grey, pale or blotchy skin, lips or tongue, a rash that does not fade when pressed (rare in sepsis, may be meningitis), and being sleepier than normal or difficult to wake. [NHS]', full: 'Symptoms of sepsis in babies and children include difficulty breathing or very fast breathing, a seizure, a high or low temperature (feeling very hot or cold to touch), blue, grey, pale or blotchy skin, lips or tongue (which may be easier to see on the palms or soles on black or brown skin), a rash that does not fade when pressed (rare in sepsis, but it may be a symptom of meningitis), and being sleepier than normal or difficult to wake' },
        { t: 'A child or adult with sepsis may lack some of the listed symptoms. [NHS]', full: 'A child or adult with sepsis may lack some listed symptoms; seek immediate medical help if you or your child is unwell and you suspect something seriously wrong' }] },
      { h: 'Cultures or antibiotics first?', section: 'Management', rows: [12, 22, 27, 31, 61, 67], pts: [
        { t: 'Sepsis is treated in hospital with antibiotics, general at first and narrowed once the cause is confirmed, oxygen and intravenous fluids; some need a specialist unit. [NHS]', full: 'Sepsis is treated in hospital, with care depending in part on age and severity. Treatment includes antibiotics, which may initially be general and later narrowed once the cause is confirmed, oxygen to support breathing and intravenous fluids for rehydration. Close monitoring in a specialist unit is sometimes needed' },
        { t: 'Take samples for culture, including blood cultures where appropriate, before antimicrobials where possible, but don\'t delay treatment in severe sepsis. Cultures guide later changes and narrowing. [GOV.UK]', full: 'Appropriate specimens for culture, including blood cultures where appropriate, should be obtained before starting antimicrobial treatment where possible, but treatment should not be delayed in cases of severe sepsis; the cultures guide targeting of treatment if the patient later deteriorates and support de-escalation to narrow-spectrum treatment' },
        { t: 'In hospital, how urgently to start antimicrobials in suspected sepsis should be guided by NEWS2 (adults) or PEWS (children), combined with clinical and laboratory assessment of severity, urgency and how likely infection is. [GOV.UK]', full: 'In secondary care, the urgency of starting antimicrobial treatment in adults and children with suspected sepsis should be guided by National Early Warning Scores (NEWS2 for adults, PEWS for children), combined with clinical and laboratory assessments of severity, urgency and probability of infection' },
        { t: 'On admission to the emergency department, samples should be assessed as soon as possible: blood, plus other sites judged appropriate, such as urine or cerebrospinal fluid. [Guarino 2023]', full: 'In sepsis, microbiological samples should be assessed as soon as possible on admission to the emergency department, and include blood and fluid or tissue from other sites judged appropriate on clinical evaluation, such as urine or cerebrospinal fluid', uk: 0 },
        { t: 'The choice of empirical antimicrobial is based on clinical criteria (site of infection, previous antibiotic use, immunosuppression and risk factors for resistant organisms) and epidemiological criteria. [Guarino 2023]', full: 'In sepsis, the choice of empirical antimicrobial is based on clinical criteria (site of infection, previous antibiotic use, immunosuppression and risk factors for resistant organisms) and epidemiological criteria', uk: 0 }],
        more: [
        { t: 'For deciding when to start antimicrobials in sepsis, procalcitonin combined with clinical evaluation was less effective than clinical evaluation alone, according to the Surviving Sepsis Campaign guidelines. [Guarino 2023]', full: 'For deciding when to start antimicrobials in sepsis, procalcitonin combined with clinical evaluation was less effective than clinical evaluation alone, as expressed in the Surviving Sepsis Campaign guidelines', uk: 0 }] },
      { h: 'Why does the blood pressure fall?', section: 'Pathophysiology', rows: [36, 37, 38], pts: [
        'The pathogenesis of septic shock is closely related to loss of vasomotor tone, with consequent systemic vasodilation and hypotension [Guarino 2023]',
        { t: 'In sepsis, shedding of the endothelial glycocalyx leads to leukocyte diapedesis and increased vascular permeability with oedema. This raises interstitial pressure and worsens tissue perfusion. [Guarino 2023]', full: 'In sepsis, shedding of the endothelial glycocalyx leads to leukocyte diapedesis and increased vascular permeability with oedema, which raises interstitial pressure and worsens tissue perfusion' }],
        more: [
        { t: 'In sepsis, fluid overload can damage the glycocalyx, leading to poor clinical outcomes [Guarino 2023]', uk: 0 }] },
      { h: 'Supporting the blood pressure', section: 'Management', rows: [32, 33, 34, 35, 41, 42, 43, 44, 45], pts: [
        { t: 'In sepsis or septic shock, crystalloids should be considered the fluids of choice, and balanced crystalloids are the choice over chloride-rich ones. [Guarino 2023]', full: 'In sepsis or septic shock, crystalloids should be considered the fluids of choice; of their two main categories, chloride-rich solutions and balanced crystalloids, balanced crystalloids are the fluid of choice', uk: 0 },
        { t: 'Noradrenaline (norepinephrine) acts mainly on the vessels, enhancing vascular filling pressure and redistributing blood flow through venoconstriction. [Guarino 2023]', full: 'Norepinephrine (noradrenaline) is an alpha-1/beta-1 adrenergic agonist that acts mainly on the vessels, enhancing vascular filling pressure and redistributing blood flow through venoconstriction' },
        { t: 'In refractory septic shock, combine vasopressin, rather than adrenaline (epinephrine), with noradrenaline (norepinephrine) to reach an acceptable level of pressure control. [Guarino 2023]', full: 'In refractory septic shock, vasopressin, rather than epinephrine (adrenaline), should be combined with norepinephrine (noradrenaline) to reach an acceptable level of pressure control', uk: 0 },
        { t: 'Adrenaline (epinephrine) should be considered only after noradrenaline and vasopressin, limited to cases where mean arterial pressure is inadequate despite both. [Guarino 2023]', full: 'Epinephrine (adrenaline) should be considered for septic shock only after norepinephrine and vasopressin, limited to cases where mean arterial pressure is inadequate despite both', uk: 0 },
        { t: 'In septic shock, hydrocortisone may be considered for patients whose mean arterial pressure stays inadequate and is resistant to vasopressors [Guarino 2023]', uk: 0 }],
        more: [
        { t: 'Adrenaline (epinephrine) may lead to more side effects than noradrenaline, such as tachycardia, tachyarrhythmia and raised blood lactate. [Guarino 2023]', full: 'In septic shock, epinephrine (adrenaline) may lead to more side effects than norepinephrine, such as tachycardia, tachyarrhythmia and raised blood lactate' }],
        table: { cap: 'Fluids in sepsis', head: ['Fluid', 'What the evidence says'], rows: [
          ['Balanced crystalloids', 'Preferable for fluid resuscitation: electrolyte composition closer to that of plasma'],
          ['Chloride-rich solutions', 'High risk of hyperchloraemic acidosis, especially in large volumes'],
          ['Colloids', 'Linked in different studies to an increased risk of tubular necrosis and acute kidney injury'],
          ['Albumin', 'Did not improve short- or long-term mortality in multiple randomised trials and meta-analyses']], src: 'Guarino 2023', uk: 0 } },
      { h: 'What else is easy to forget?', section: 'Management', rows: [48, 49, 50, 51, 52, 65], pts: [
        { t: 'Control the source promptly where appropriate, such as draining pus or removing an infected catheter, as soon as possible after initial resuscitation. For suitable infections, this is linked to less treatment failure and better survival. [GOV.UK]', full: 'Clinicians should ensure that source control (for example incision and drainage of pus, or removal of infected prosthetic material such as urinary and intravascular catheters) is implemented promptly where appropriate; it should be achieved as soon as possible following initial resuscitation, and for suitable infections it is associated with reduced treatment failure and improved survival' },
        { t: 'Give patients with sepsis or septic shock venous thromboembolism prophylaxis, preferably low-molecular-weight heparin rather than unfractionated heparin. Mechanical prophylaxis may be advised if there are absolute contraindications to heparin. [Guarino 2023]', full: 'Patients with sepsis or septic shock should be given venous thromboembolism prophylaxis, preferably low-molecular-weight heparin rather than unfractionated heparin; mechanical prophylaxis may be advised for patients with absolute contraindications to heparin treatment', uk: 0 },
        { t: 'Sepsis or septic shock might induce disseminated intravascular coagulation, a life-threatening complication with suppressed fibrinolysis, which often leads to multiple organ failure. [Guarino 2023]', full: 'Sepsis or septic shock might induce disseminated intravascular coagulation, a life-threatening complication characterised by suppression of fibrinolysis, which often leads to multiple organ failure' },
        { t: 'Acute kidney injury is a common complication in septic patients, but sepsis alone is not an indication for renal replacement therapy [Guarino 2023]', uk: 0 },
        { t: 'Paracetamol should be given to treat symptoms in sepsis. It is not considered a pillar of treatment. [Guarino 2023]', full: 'In sepsis, acetaminophen (paracetamol) is not considered a pillar of treatment and should be given as a symptomatic drug', uk: 0 }],
        more: [
        { t: 'Renal replacement therapy is commonly required in septic acute kidney injury with other absolute indications for dialysis, such as severe metabolic acidosis, refractory fluid overload, electrolyte imbalance or uraemic complications. [Guarino 2023]', full: 'Renal replacement therapy is commonly required in septic acute kidney injury associated with other absolute indications for dialysis, such as severe metabolic acidosis, refractory fluid overload, electrolyte imbalance and uraemic complications', uk: 0 }] },
      { h: 'What happens after sepsis?', rows: [13, 15], pts: [
        'Recovery from sepsis can take weeks or months because sepsis is a serious illness [NHS]',
        'Post-sepsis syndrome treatment addresses symptoms and may include physiotherapy, counselling and additional help and support [NHS]'],
        read_more: [{ t: 'NHS: Sepsis', url: 'https://www.nhs.uk/conditions/sepsis/' }] }
    ],
    remember: [
      'An adult who might have sepsis should go to A&E or call 999. They should not drive themselves.',
      'Any infection can lead to sepsis, but bacteria are the most frequent cause, including pneumonia, UTIs, abdominal infections and skin infections.'
    ],
    sources: [
      { t: 'Guarino M, Perna B, Cesaro AE et al. 2023 Update on Sepsis and Septic Shock in Adult Patients: Management in the Emergency Department. Journal of Clinical Medicine. 2023. https://doi.org/10.3390/jcm12093188. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm12093188' },
      { t: 'Sepsis, www.nhs.uk (updated 2026-05-14). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/sepsis/' },
      { t: 'Start smart then focus: antimicrobial stewardship toolkit for inpatient care settings, www.gov.uk (updated 2023-09-12). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/government/publications/antimicrobial-stewardship-start-smart-then-focus/start-smart-then-focus-antimicrobial-stewardship-toolkit-for-inpatient-care-settings' }
    ],
    must: ['What the team does in the first hour', 'How often antibiotics are reviewed'],
    gaps: [
      { t: 'How soon to give antibiotics, and doses' },
      { t: 'How much fluid, and the blood pressure target' },
      { t: 'Lactate and the first-hour bundle' },
      { t: 'Oxygen targets' },
      { t: 'Passing little or no urine, a common sign in adults' },
      { t: 'Who is at higher risk' },
      { t: 'How long post-sepsis syndrome lasts' }
    ]
  },
  // built:Sepsis:end
  // built:Polycystic ovary syndrome:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Polycystic ovary syndrome': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers the new name PMOS, what may cause it, the main symptoms, why fertility can be affected, tests, treatments, lifestyle advice and long-term risks. The gaps list when symptoms start and when an ovarian ultrasound is done (held by the figures check).',
    idea: 'Polyendocrine metabolic ovarian syndrome (PMOS), formerly called polycystic ovary syndrome (PCOS), is a hormone condition that can affect hair growth, periods, fertility and mood; it has no cure, but treatments and lifestyle changes can help.',
    steps: [
      { h: 'A hormone condition with a new name', section: 'Pathophysiology', rows: [2, 15], pts: [
        { t: 'PMOS, formerly called PCOS, is a hormone condition that can affect hair growth, periods, fertility and mood; it has no cure, but treatments and lifestyle changes can help. [NHS]', full: 'Polyendocrine metabolic ovarian syndrome (PMOS), formerly called polycystic ovary syndrome (PCOS), is a hormone condition that can affect hair growth, periods, fertility and mood; it has no cure, but treatments and lifestyle changes can help' },
        { t: 'The cause of PMOS is unknown but may relate to insulin and testosterone not working properly; it may be more likely with an affected close relative or an Asian background. [NHS]', full: 'The cause of PMOS is unknown but may relate to hormones such as insulin and testosterone not working properly, and PMOS may be more likely with a close relative who has it or an Asian background' }] },
      { h: 'The main symptoms', section: 'Presentation', rows: [4, 5, 6, 7, 12], pts: [
        'Symptoms of PMOS can be mild or severe, and some people have none at all [NHS]',
        { t: 'Main PMOS symptoms: irregular periods or long gaps between them, excess hair growth (hirsutism) or hair loss, weight gain, and difficulty getting pregnant. [NHS]', full: 'The main symptoms of PMOS include irregular periods or long gaps between them, excessive hair growth (hirsutism) or hair loss, weight gain or trouble losing weight, and difficulty getting pregnant' },
        { t: 'Main PMOS symptoms also include depression, anxiety or other mental health problems, oily skin and acne, great tiredness, and acanthosis nigricans. [NHS]', full: 'The main symptoms of PMOS include depression, anxiety or other mental health problems, oily skin and acne, great tiredness, and thick dark patches of skin on the neck or armpits (acanthosis nigricans)' },
        'When PMOS causes problems getting pregnant, this is usually because the ovaries do not release an egg each month [NHS]',
        'Some PMOS symptoms are common and have many other possible causes, so having them does not definitely mean PMOS, but they should be checked [NHS]'] },
      { h: 'Tests', section: 'Investigations', rows: [8, 24], bridge: 'A person a GP thinks has PMOS may have tests arranged with a gynaecologist or endocrinologist.', pts: [
        { t: 'PMOS tests, arranged with a gynaecologist or endocrinologist, include blood tests for hormone levels and insulin resistance and an ovarian ultrasound scan. [NHS]', full: 'A person a GP thinks has PMOS may have tests arranged with a gynaecologist or endocrinologist, including blood tests for hormone levels and insulin resistance and an ultrasound scan of the ovaries' },
        'Fast-progressing signs of raised androgens, such as hirsutism, may be due to an androgen-secreting adrenocortical carcinoma rather than polycystic ovary syndrome [Yesiladali 2022]'] },
      { h: 'Treatment and lifestyle', section: 'Management', rows: [10, 13, 14], bridge: 'People with PMOS are advised to eat a healthy, balanced diet, exercise regularly and try to lose weight if overweight.', pts: [
        { t: 'PMOS advice: healthy balanced diet, regular exercise, weight loss if overweight, talking therapy for depression or anxiety, and hair removal including laser treatments. [NHS]', full: 'People with PMOS are advised to eat a healthy, balanced diet, exercise regularly, try to lose weight if overweight, try talking therapy if symptoms are causing depression or anxiety, and try removing unwanted hair by shaving, waxing or hair removal creams, or with permanent electrolysis or laser treatments' },
        { t: 'PMOS treatments: combined pill, progestogen-only pill or IUS for irregular periods, clomifene for fertility, and spironolactone or eflornithine for unwanted hair. [NHS]', full: 'PMOS symptoms are sometimes treated with the combined pill, progestogen-only pill or an IUS for irregular periods, clomifene to improve fertility, or spironolactone or eflornithine to reduce facial and body hair growth' },
        { t: 'If other treatments have not worked, laparoscopic ovarian drilling uses heat or laser to remove ovarian tissue and may help release more eggs. [NHS]', full: 'If other PMOS treatments or lifestyle changes have not worked, a doctor may suggest laparoscopic ovarian drilling, which uses heat or laser to remove ovarian tissue and may help release more eggs, sometimes raising the chance of pregnancy' }] },
      { h: 'Long-term risks', section: 'Complications', rows: [16, 17, 18], pts: [
        'PMOS can sometimes raise the risk of type 2 diabetes, high blood pressure, cardiovascular disease, non-alcoholic fatty liver disease and womb cancer [NHS]',
        'Regular check-ups can lower the risk of the serious conditions linked to PMOS, and anyone worried should talk to their doctor [NHS]',
        { t: 'The hormones in PCOS raise the risk of endometrial hyperplasia and cancer, particularly in women who do not have treatment to induce ovulation or to counteract oestrogen with a progestogen. [Chou 2024]', full: 'The hormonal environment in polycystic ovary syndrome raises the risk of endometrial hyperplasia and cancer particularly in women who do not have treatment to induce ovulation or to counteract oestrogen with a progestogen' }],
        read_more: [{ t: 'NHS: Polycystic ovary syndrome', url: 'https://www.nhs.uk/conditions/polycystic-ovary-syndrome-pcos/' }] }
    ],
    remember: [
      'When PMOS causes problems getting pregnant, this is usually because the ovaries do not release an egg each month.',
      'Symptoms of PMOS can be mild or severe, and some people have none at all.',
      'PMOS can sometimes raise the risk of type 2 diabetes, high blood pressure, cardiovascular disease, non-alcoholic fatty liver disease and womb cancer.'
    ],
    sources: [
      { t: 'Polyendocrine metabolic ovarian syndrome (PMOS), www.nhs.uk (updated 2026-06-30). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/polycystic-ovary-syndrome-pcos/' },
      { t: 'Yesiladali M, Yazici MGK, Attar E et al. Differentiating Polycystic Ovary Syndrome from Adrenal Disorders. Diagnostics. 2022. https://doi.org/10.3390/diagnostics12092045. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diagnostics12092045' },
      { t: 'Chou A, Bing R, Ding D. Endometrial Atypical Hyperplasia and Risk of Endometrial Cancer. Diagnostics. 2024. https://doi.org/10.3390/diagnostics14222471. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diagnostics14222471' }
    ],
    must: ['Protecting the womb lining when periods are rare', 'Contraception with spironolactone'],
    gaps: [
      { t: 'When symptoms start' },
      { t: 'When an ovarian ultrasound is done' }
    ]
  },
  // built:Polycystic ovary syndrome:end
  // built:Multiple sclerosis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Multiple sclerosis': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what MS is and why it happens, common symptoms, relapses and the progressive types, diagnosis by a neurologist, medicines, support and what the future looks like. The gaps list who is more likely to get MS (held by the figures check).',
    idea: 'Multiple sclerosis happens when the immune system attacks the brain and nerves; it cannot yet be cured, but treatments can slow its progression and ease symptoms.',
    steps: [
      { h: 'The immune system attacks the nerves', section: 'Pathophysiology', rows: [2, 3], pts: [
        'Multiple sclerosis (MS) is a condition of the brain and spinal cord that cannot yet be cured, though treatment can often help manage it [NHS]',
        'Multiple sclerosis happens when the immune system attacks the brain and nerves, for reasons that are not clear [NHS]'] },
      { h: 'Symptoms that come and go', section: 'Presentation', rows: [4, 5, 6, 8, 12, 32], pts: [
        'Sudden weakness or numbness in 1 arm, sudden loss or blurring of vision, or sudden balance and coordination problems need a 999 call or A&E, because they could be signs of a stroke [NHS]',
        'Symptoms of MS may come in flare-ups (relapses) and go (remissions), and may worsen over time [NHS]',
        { t: 'Common MS symptoms: extreme tiredness (fatigue), vision problems such as blurring or eye pain, numbness or tingling, and feeling off balance, dizzy or clumsy. [NHS]', full: 'Some of the most common symptoms of MS, which affects everyone differently, include extreme tiredness (fatigue), vision or eye problems such as blurred vision or eye pain, numbness or tingling in parts of the body, and feeling off balance, dizzy or clumsy' },
        { t: 'Other common MS symptoms: muscle cramps, spasms and stiffness, bladder problems, memory or concentration problems, and sexual problems. [NHS]', full: 'Other common symptoms of MS include muscle cramps, spasms and stiffness, needing to pass urine more often or bladder control problems, memory or concentration problems, and sexual problems such as vaginal dryness or erection problems' },
        { t: 'In relapsing remitting MS, symptoms flare up and get worse (relapse), then go away or get better (remission). Over time, this type often develops into secondary progressive MS. [NHS]', full: 'In relapsing remitting multiple sclerosis (MS), symptoms flare up and get worse (relapse) and then go away or get better (remission); over time, this type often develops into secondary progressive MS' },
        { t: 'Secondary progressive MS slowly worsens, often after relapsing remitting MS; primary progressive MS, which is less common, worsens slowly with no remissions. [NHS]', full: 'In secondary progressive MS, symptoms are there all the time and slowly worsen, often after relapsing remitting MS; primary progressive MS, which is less common, worsens slowly with no remissions' }] },
      { h: 'Diagnosis', section: 'Investigations', rows: [7, 9, 10], pts: [
        'Symptoms of MS are common and have many other possible causes, so having them does not definitely mean MS, but they should be checked [NHS]',
        'A person whose GP thinks they could have MS is referred to a neurologist, who asks about symptoms; there is no single test for MS [NHS]',
        { t: 'MS tests may include movement, coordination, vision, balance and reflex checks, blood tests, an MRI scan, a lumbar puncture, and tests of messages from eyes or ears to the brain. [NHS]', full: 'Tests for MS may include checks of movement, coordination, vision, balance and reflexes, blood tests, an MRI scan for nerve damage in the brain or spinal cord, a lumbar puncture, and sensor tests of how fast messages travel from the eyes or ears to the brain' }] },
      { h: 'Medicines', section: 'Management', rows: [13, 15], pts: [
        'MS has no cure, but treatments, chosen by type and symptoms and likely to change over time, can slow its progression and ease symptoms [NHS]',
        'Other medicines for MS may include muscle relaxants for spasms, cramps or stiffness, medicines for pain, vision problems and other symptoms, and medicine to help improve walking [NHS]'] },
      { h: 'Support and the future', rows: [16, 17, 18, 19], pts: [
        'People with MS are supported by a range of professionals, which may include a specialist MS nurse, a neurologist, a physiotherapist and an occupational therapist [NHS]',
        { t: 'MS support may include fatigue advice, physiotherapy and exercises, mobility equipment and home adaptations, and CBT for anxiety, depression and fatigue. [NHS]', full: 'Support for MS symptoms may include advice on managing fatigue, physiotherapy and exercises for movement problems and muscle pain, mobility equipment and home adaptations, and CBT for anxiety, depression and fatigue' },
        'Most people with MS live into old age, though average life expectancy is a few years less than the general population, and no one can predict how much MS will affect any one person [NHS]',
        { t: 'The impact of MS varies from small to much bigger, and improving treatments mean a better quality of life than was possible before. [NHS]', full: 'The impact of MS varies, from small, letting people keep working and doing usual activities, to much bigger with more severe symptoms, and improving treatments mean a better quality of life than was possible before' }],
        read_more: [{ t: 'NHS: Multiple sclerosis', url: 'https://www.nhs.uk/conditions/multiple-sclerosis/' }] }
    ],
    remember: [
      'Multiple sclerosis happens when the immune system attacks the brain and nerves, for reasons that are not clear.',
      'Symptoms of MS may come in flare-ups (relapses) and go (remissions), and may worsen over time.',
      'A person whose GP thinks they could have MS is referred to a neurologist, who asks about symptoms; there is no single test for MS.'
    ],
    sources: [
      { t: 'Multiple sclerosis, www.nhs.uk (updated 2024-08-16). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/multiple-sclerosis/' }
    ],
    must: ['How treatment is chosen, including when antibodies come first'],
    gaps: [
      { t: 'Who is more likely to get MS' }
    ]
  },
  // built:Multiple sclerosis:end
  // built:Iron deficiency anaemia:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Iron deficiency anaemia': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers where the iron goes, symptoms, why a normal ferritin can mislead, finding the cause and treating it with iron. The gaps list topics outside the agreed statements.',
    idea: 'Iron deficiency anaemia results from too little iron, often due to blood loss or pregnancy.',
    steps: [
      { h: 'Where has the iron gone?', section: 'Pathophysiology', rows: [2, 13], pts: [
        'Iron deficiency anaemia results from too little iron, often due to blood loss or pregnancy, and is treated with iron tablets and foods rich in iron [NHS]',
        { t: 'Heavy periods and pregnancy are very common causes of iron deficiency anaemia; in pregnancy it most often results from insufficient dietary iron. [NHS]', full: 'Heavy periods and pregnancy are very common causes of iron deficiency anaemia. Heavy periods can be treated with medicine. In pregnancy the anaemia most often results from insufficient dietary iron' }] },
      { h: 'How does it show?', section: 'Presentation', rows: [3, 4], pts: [
        'Iron deficiency anaemia can cause fatigue and low energy, breathlessness, noticeable heartbeats, skin paler than usual and headaches [NHS]',
        { t: 'Less common: tinnitus, altered taste, itching, sore tongue, hair shedding, pica (e.g. paper or ice), dysphagia, mouth-corner ulcers, spoon-shaped nails and restless legs. [NHS]', full: 'Less common findings in iron deficiency anaemia, generally unrelated to pregnancy, include tinnitus (ringing, buzzing or hissing), altered taste, itching, sore tongue, increased hair shedding with brushing or washing, pica for items such as paper or ice, dysphagia, painful ulcers at the mouth corners, nail changes such as spooning, and restless legs' }] },
      { h: 'Can you trust the ferritin?', section: 'Investigations', rows: [5, 16, 17, 20], bridge: 'A GP investigating possible iron deficiency anaemia usually requests a full blood count. Ferritin is usually used as the reference test for iron stores.', pts: [
        'A GP investigating possible iron deficiency anaemia usually requests a full blood count, which checks the number of red blood cells and other blood cells and needs no preparation [NHS]',
        { t: 'Ferritin is usually used as the reference test for iron stores, but lower limits vary with age and sex, and inflammation or infection typically produces misleadingly normal or high levels [Moscheo 2022]', uk: 0 },
        { t: 'Transferrin saturation is less affected by inflammation, so it may be more accurate and reliable than ferritin, particularly with heightened inflammation. [Rohr 2023]', full: 'Studies in the chronic disease review found transferrin saturation less affected by inflammation, so it may be more accurate and reliable than ferritin, particularly with heightened inflammation', uk: 0 },
        { t: 'Soluble transferrin receptor rises in iron deficiency. Ferritin is low in iron deficiency but normal or high in anaemia of chronic disease. [Rohr 2023]', full: 'Soluble transferrin receptor reflects red-cell production and rises in iron deficiency. Ferritin reflects reduced iron stores in iron deficiency but is normal or high in anaemia of chronic disease' }] },
      { h: 'What is causing it?', section: 'Investigations', rows: [6, 14], bridge: 'If the reason for anaemia is unclear, a GP may arrange other tests for the cause of symptoms.', pts: [
        { t: 'If the reason for anaemia is unclear, a GP may arrange tests for the cause, such as a faecal immunochemical test for blood in stool, or refer to a specialist. [NHS]', full: 'If the reason for anaemia is unclear, a GP may arrange other tests for the cause of symptoms, including a faecal immunochemical test for blood in a stool sample, or refer to a specialist for further checks' },
        { t: 'Gut bleeding is another common cause: NSAIDs, gastric ulcers, bowel or oesophageal inflammation, haemorrhoids and, less commonly, bowel or gastric cancer. [NHS]', full: 'Gastrointestinal bleeding is another common cause of iron deficiency anaemia. Causes include NSAIDs such as ibuprofen and aspirin, gastric ulcers, inflammation of the bowel or oesophagus, haemorrhoids and, less commonly, bowel or gastric cancer. Other causes of blood loss can also lead to iron deficiency anaemia' }] },
      { h: 'How do you put it back?', section: 'Management', rows: [8, 9, 10, 11, 15], bridge: 'Untreated iron deficiency anaemia can increase risk of illness or infection because iron deficiency affects the immune system.', pts: [
        { t: 'Untreated iron deficiency anaemia raises the risk of infection, heart or lung complications such as tachycardia or heart failure, and complications in pregnancy and birth. [NHS]', full: 'Untreated iron deficiency anaemia can increase risk of illness or infection because iron deficiency affects the immune system; it may raise the risk of heart or lung complications such as tachycardia or heart failure, and can raise the risk of complications before and after birth in pregnancy' },
        { t: 'Iron tablets can cause constipation or diarrhoea, abdominal pain, heartburn, nausea or darker stools; taking them with or soon after food can reduce this. [NHS]', full: 'Some people taking iron tablets experience constipation or diarrhoea, abdominal pain, heartburn, nausea or darker stools. Taking tablets with or soon after food can reduce the chance of side effects; the NHS advises continuing them even if side effects occur' },
        'The GP may repeat blood tests over the next few months to check whether iron levels are returning to normal [NHS]',
        'Iron tablets should be kept away from children because an overdose can kill a young child [NHS]'],
        more: [
        { t: 'If diet contributes, eat more iron-rich foods: dark-green leafy vegetables, iron-fortified bread or cereals, meat, dried fruits and pulses; a dietitian may help. [NHS]', full: 'If diet contributes to iron deficiency anaemia, the GP advises eating more iron-rich foods, including dark-green leafy vegetables such as watercress and curly kale, iron-fortified bread or cereals, meat, dried fruits such as apricots, prunes and raisins, and pulses such as beans, peas and lentils. A dietitian referral may help if including iron is difficult' }],
        read_more: [{ t: 'NHS: Iron deficiency anaemia', url: 'https://www.nhs.uk/conditions/iron-deficiency-anaemia/' }] }
    ],
    remember: [
      { t: 'Inflammation or infection typically produces misleadingly normal or high ferritin levels.', uk: 0 },
      'If the reason for anaemia is unclear, other tests may look for the cause, including blood in a stool sample.',
      'Iron tablets should be kept away from children because an overdose can kill a young child.'
    ],
    predict: { q: 'You suspect iron deficiency. The patient also has an infection, and their ferritin is normal. Does that rule it out?', opts: ['No, infection can make ferritin look normal', 'Yes, ferritin always shows the iron stores', 'Yes, infection only ever lowers ferritin'], a: 0, step: 2, why: 'Ferritin is usually the reference test for iron stores, but inflammation or infection typically produces misleadingly normal or high levels.', rows: [16], uk: 0 },
    explain: { q: 'Why can a normal ferritin miss iron deficiency?', check: ['Ferritin reflects reduced iron stores in iron deficiency', 'Inflammation or infection typically produces misleadingly normal or high ferritin levels', 'Transferrin saturation is less affected by inflammation'], rows: [16, 17, 20], uk: 0 },
    sources: [
      { t: 'Iron deficiency anaemia, www.nhs.uk (updated 2024-01-26). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/iron-deficiency-anaemia/' },
      { t: 'Moscheo C, Licciardello M, Samperi P et al. New Insights into Iron Deficiency Anemia in Children: A Practical Review. Metabolites. 2022. https://doi.org/10.3390/metabo12040289. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/metabo12040289' },
      { t: 'Rohr M, Brandenburg V, Brunner-La Rocca H. How to diagnose iron deficiency in chronic disease: A review of current methods and potential marker for the outcome. European Journal of Medical Research. 2023. https://doi.org/10.1186/s40001-022-00922-6. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s40001-022-00922-6' }
    ],
    must: ['Looking for bowel or stomach cancer', 'New trouble swallowing'],
    gaps: [
      { t: 'Iron dose and how long iron tablets are taken' },
      { t: 'Ferritin cut-offs' },
      { t: 'When to refer urgently for possible cancer' },
      { t: 'How common it is in children' }
    ]
  },
  // built:Iron deficiency anaemia:end
  // built:HIV:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'HIV': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what HIV and AIDS are, how HIV spreads and does not spread, who is at higher risk, why it is often missed, testing, treatment and telling partners. The gaps list the early flu-like illness, emergency HIV medicine after exposure, PrEP and how long treatment takes to work (held by the figures check).',
    idea: 'HIV is a virus that weakens the immune system; there is no cure yet, but with the correct treatment most people with HIV do not develop AIDS and can live a long and healthy life.',
    steps: [
      { h: 'A virus that weakens immunity', section: 'Pathophysiology', rows: [2, 3, 6], pts: [
        { t: 'HIV is a virus that weakens the immune system; there is no cure yet, but with treatment most people with HIV can live a long and healthy life. [NHS]', full: 'HIV (human immunodeficiency virus) is a virus that weakens the immune system and raises the risk of serious illness; there is no cure yet, but with treatment most people with HIV can live a long and healthy life' },
        'Untreated HIV damages the immune system and may eventually cause more serious illnesses such as tuberculosis, pneumonia or cancer, known as advanced HIV, late-stage HIV or AIDS [NHS]',
        { t: 'AIDS is a collection of serious illnesses caused by HIV, now often called late-stage or advanced HIV; in the UK most people treated for HIV do not develop it. [NHS]', full: 'AIDS (acquired immune deficiency syndrome) is the name for a collection of serious illnesses caused by HIV, now often called late-stage or advanced HIV; in the UK most people treated for HIV do not develop it' }] },
      { h: 'How HIV spreads', section: 'Pathophysiology', rows: [7, 8, 9, 10], pts: [
        { t: 'HIV is most often spread by vaginal, anal or oral sex without a condom, as infected blood, semen, vaginal fluids or anal mucus get into the bloodstream. [NHS]', full: 'HIV is most often spread by vaginal, anal or oral sex without a condom with someone who has HIV, because infected body fluids (blood, semen, vaginal fluids and anal mucus) get into the bloodstream' },
        { t: 'HIV can also spread through shared drug-injecting equipment or sex toys with someone with a detectable viral load, and to a baby in pregnancy or birth. [NHS]', full: 'HIV can also spread through shared needles, syringes or other drug-injecting equipment or shared sex toys with someone who has a detectable viral load, and to a baby in pregnancy or birth if the parent has a detectable viral load' },
        'HIV is not caught from kissing, hugging, shaking hands, toilet seats, food, drinks, or everyday household items such as cups and cutlery [NHS]',
        'Someone on effective HIV treatment with an undetectable viral load (an extremely low level of HIV in the blood) cannot pass HIV on to anyone else [NHS]'] },
      { h: 'Who is at higher risk', rows: [11, 13, 16], bridge: 'People with a current or past partner with HIV may be at higher risk of HIV.', pts: [
        { t: 'Higher HIV risk: a partner with HIV, being from a high-rate country, condomless sex between men, women having condomless sex with men who have sex with men, and trans women. [NHS]', full: 'People who may be at higher risk of HIV include those with a current or past partner with HIV, people from a country with high HIV rates, men who have sex with men without a condom, women who have condomless sex with men who have sex with men, and trans women' },
        'A healthcare professional who accidentally pricks themselves with an infected needle at work has a possible but very low risk of HIV [NHS]',
        { t: 'To lower HIV risk, people should not share needles, syringes, spoons, swabs, drugs or diluting liquids; a GP or drug counsellor should be able to advise on needle exchanges. [NHS]', full: 'To lower the risk of HIV, people should not share needles, syringes, spoons, swabs, drugs or liquids used to dilute drugs, and a GP or drug counsellor should be able to advise on needle exchange programmes' }] },
      { h: 'Easy to miss', section: 'Presentation', rows: [5, 28], pts: [
        'The early symptoms of HIV can also be caused by many common conditions, and there may be no other symptoms for years, so many people with HIV do not know they have it [NHS]',
        'Acute HIV infection can cause a glandular-fever-like illness (acute retroviral syndrome) with fever, sore throat, swollen lymph nodes in many places, weight loss, gut symptoms and a rash [Moschese 2024]'] },
      { h: 'Testing', section: 'Investigations', rows: [18, 19, 20, 21], pts: [
        'Pregnant women are routinely offered HIV blood testing during antenatal screening, alongside tests for hepatitis B and syphilis [NHS]',
        { t: 'HIV tests use saliva or a finger-prick blood sample; clinic results usually take a few days, and home kit results are often ready within minutes. [NHS]', full: 'HIV tests use saliva or a finger-prick blood sample; clinic results usually take a few days, while home kit results are often ready within minutes, so kits should be good quality from a reliable source' },
        'A negative HIV test means no signs of HIV infection were found, but another test a few weeks later may be advised, especially after a possible exposure in the last few weeks [NHS]',
        'A positive HIV test means the person could have HIV and needs a clinic blood test; if that is also positive, they are referred to an HIV clinic for more tests and to discuss treatment [NHS]'] },
      { h: 'Treatment', section: 'Management', rows: [22, 24, 25, 32], pts: [
        { t: 'Antiretroviral treatment should be started as soon as possible in everyone with HIV, whatever their CD4 count [Workowski 2021]', uk: 0 },
        'HIV has no cure, but treatments reduce the amount of HIV in the blood, and treatment options are discussed at a specialist HIV clinic [NHS]',
        'With the correct treatment, most people with HIV do not develop AIDS and can live a long and healthy life, although the diagnosis of a lifelong condition can be very worrying [NHS]',
        'People diagnosed with HIV are offered counselling, and need to tell their partner and any recent sexual partners who may have been exposed [NHS]'],
        read_more: [{ t: 'NHS: HIV and AIDS', url: 'https://www.nhs.uk/conditions/hiv-and-aids/' }] }
    ],
    remember: [
      'Someone on effective HIV treatment with an undetectable viral load (an extremely low level of HIV in the blood) cannot pass HIV on to anyone else.',
      'The early symptoms of HIV can also be caused by many common conditions, and there may be no other symptoms for years, so many people with HIV do not know they have it.',
      'HIV is not caught from kissing, hugging, shaking hands, toilet seats, food, drinks, or everyday household items such as cups and cutlery.'
    ],
    sources: [
      { t: 'HIV and AIDS, www.nhs.uk (updated 2025-07-09). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/hiv-and-aids/' },
      { t: 'Moschese D, Lazzarin S, Colombo ML et al. Breakthrough Acute HIV Infections among Pre-Exposure Prophylaxis Users with High Adherence: A Narrative Review. Viruses. 2024. https://doi.org/10.3390/v16060951. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/v16060951' },
      { t: 'Workowski KA, Bachmann LH, Chan PA et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recommendations and Reports. 2021. https://doi.org/10.15585/mmwr.rr7004a1. Licensed under CC0. Reworded by Mess.', url: 'https://doi.org/10.15585/mmwr.rr7004a1' }
    ],
    must: ['What to do straight after a needlestick or other exposure (PEP)', 'Breastfeeding with HIV'],
    gaps: [
      { t: 'Emergency HIV medicine after exposure' },
      { t: 'PrEP' },
      { t: 'How long treatment takes to work' }
    ]
  },
  // built:HIV:end
  // built:Gestational diabetes:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Gestational diabetes': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers why blood sugar rises in pregnancy, who is at higher risk, why most cases have no symptoms, what it can do to mother and baby, lowering blood sugar, and what happens after birth. The gaps list the main risk factors, screening and the glucose tolerance test, effects on the pregnancy and birth, timing of birth and testing after birth (held by the figures check).',
    idea: 'Gestational diabetes is high blood sugar that develops in pregnancy because the body cannot make enough insulin to meet the extra needs of pregnancy, and it usually disappears after birth.',
    steps: [
      { h: 'Not enough insulin for two', section: 'Pathophysiology', rows: [2, 3], pts: [
        'Gestational diabetes happens when the body cannot make enough insulin to meet the extra needs of pregnancy [NHS]',
        'Gestational diabetes is high blood sugar that develops in pregnancy and usually disappears after birth; it can happen at any stage but is more common in the second or third trimester [NHS]'] },
      { h: 'Who is at higher risk', rows: [6], pts: [
        { t: 'Gestational diabetes risk factors also include a parent or sibling with diabetes, south Asian, Black, African-Caribbean or Middle Eastern origin, and weight-loss surgery. [NHS]', full: 'Other risk factors for gestational diabetes include a parent or sibling with diabetes, south Asian, Black, African-Caribbean or Middle Eastern origin (even if born in the UK), and previous gastric bypass or other weight-loss surgery' }] },
      { h: 'Usually no symptoms', section: 'Presentation', rows: [7, 8], pts: [
        'Gestational diabetes usually causes no symptoms, and most cases are only found when blood sugar is tested at screening [NHS]',
        { t: 'When blood sugar gets too high, some women get thirst, passing urine more often, a dry mouth, tiredness, blurred vision or genital itching or thrush, often common in pregnancy anyway. [NHS]', full: 'When blood sugar gets too high in gestational diabetes, some women may get increased thirst, passing urine more often, a dry mouth, tiredness, blurred vision, or genital itching or thrush, though some of these are common in pregnancy anyway' }] },
      { h: 'What it can do', section: 'Complications', rows: [4, 9, 11], pts: [
        'Gestational diabetes can cause problems for mother and baby in pregnancy and after birth, but early detection and good management can lower the risks [NHS]',
        { t: 'Gestational diabetes can lead to low blood sugar or jaundice in the newborn, rarely stillbirth, and raises the mother\'s future risk of type 2 diabetes. [NHS]', full: 'Gestational diabetes can also lead to low blood sugar or jaundice in the newborn, sometimes needing hospital treatment, and rarely stillbirth; it also raises the mother\'s future risk of type 2 diabetes' },
        'Despite the condition, most pregnancies in women with gestational diabetes are otherwise normal, with healthy babies [NHS]'] },
      { h: 'Lowering blood sugar', section: 'Management', rows: [15, 16, 29], pts: [
        'In gestational diabetes, controlling blood sugar lowers the chance of pregnancy problems, and a blood sugar testing kit is given to monitor treatment [NHS]',
        { t: 'Diet changes and more activity (walking, swimming, prenatal yoga, after telling the midwife or doctor) may lower blood sugar, with tablets or insulin if not enough. [NHS]', full: 'Blood sugar in gestational diabetes may be lowered by diet changes and more activity, such as walking, swimming or prenatal yoga (after telling the midwife or doctor about a new activity), with tablets or insulin injections if these are not enough' },
        'When lifestyle changes alone do not bring blood glucose to target in gestational diabetes, UK guidance recommends offering metformin [Gallagher 2024]'] },
      { h: 'After the birth', rows: [18, 20, 21], pts: [
        'Gestational diabetes normally goes away after birth, but women who had it are more likely to get it in future pregnancies and to develop type 2 diabetes [NHS]',
        { t: 'After gestational diabetes, see a GP without waiting for the next test if symptoms of high blood sugar appear, such as thirst, passing urine more often and a dry mouth. [NHS]', full: 'Women who had gestational diabetes should see their GP without waiting for their next test if they get symptoms of high blood sugar, such as increased thirst, passing urine more often and a dry mouth' },
        { t: 'Before another pregnancy, women who had gestational diabetes should be checked for diabetes; anyone with diabetes is referred to a pre-conception clinic. [NHS]', full: 'Women who had gestational diabetes and plan another pregnancy should get checked for diabetes by their GP, and anyone found to have diabetes should be referred to a diabetes pre-conception clinic to get it well controlled before pregnancy' }],
        read_more: [{ t: 'NHS: Gestational diabetes', url: 'https://www.nhs.uk/conditions/gestational-diabetes/' }] }
    ],
    remember: [
      'Gestational diabetes happens when the body cannot make enough insulin to meet the extra needs of pregnancy.',
      'Gestational diabetes usually causes no symptoms, and most cases are only found when blood sugar is tested at screening.',
      'Gestational diabetes normally goes away after birth, but women who had it are more likely to get it in future pregnancies and to develop type 2 diabetes.'
    ],
    sources: [
      { t: 'Overview - Gestational diabetes, www.nhs.uk (updated 2022-12-08). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/gestational-diabetes/' },
      { t: 'Gallagher C, Hill J. Gestational Diabetes Mellitus Prevention: A Commentary. The practising midwife. 2024. https://doi.org/10.55975/TPDP7486. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.55975/TPDP7486' }
    ],
    must: ['When insulin is started straight away'],
    gaps: [
      { t: 'The main risk factors' },
      { t: 'Screening and the glucose tolerance test' },
      { t: 'Effects on the pregnancy and birth' },
      { t: 'When the baby should be born' },
      { t: 'Testing for diabetes after birth' }
    ]
  },
  // built:Gestational diabetes:end
  // built:Febrile seizure:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Febrile seizure': {
    shape: 'emergency',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what a febrile seizure looks like, what to do and not do, why it happens, hospital assessment and what to tell parents. The gaps list topics outside the agreed statements.',
    idea: 'A febrile seizure can occur when a child has a fever. It is usually not serious, but the child should still receive medical help.',
    steps: [
      { h: 'What are you seeing?', section: 'Presentation', rows: [3], pts: [
        { t: 'In a febrile seizure a child may become stiff, twitch, shake or jerk, lose consciousness, not respond, vomit or wet themselves, then be sleepy, irritable or confused for up to an hour. [NHS]', full: 'A child having a febrile seizure may become stiff with twitching, shaking or jerks, lose consciousness, fail to respond or look when spoken to, vomit or wet themselves, and be sleepy, irritable or confused for up to an hour afterwards' }] },
      { h: 'What do you do right now?', section: 'Management', rows: [6, 7, 17], pts: [
        { t: 'While waiting for medical help, keep the child safe. Avoid moving or restraining them, putting anything in their mouth, or cooling them by undressing or cold sponging. [NHS]', full: 'While waiting for medical help during a child\'s febrile seizure, carers should keep the child safe and avoid moving or restraining them, putting anything in their mouth, or attempting to cool them by undressing them or sponging them with cold water' },
        { t: 'A child who is still seizing or unconscious needs a 999 call rather than being taken to A&E; do not drive to A&E yourself. [NHS]', full: 'A child who is still seizing or unconscious needs a 999 call rather than being taken to A&E. Do not drive to A&E yourself; arrange another driver or call 999 for an ambulance and take any medicines you use with you' },
        'The reasons to call 999 or go to A&E for a child with a febrile seizure include having a seizure for the first time and having difficulty breathing [NHS]'] },
      { h: 'Why did it happen?', section: 'Pathophysiology', rows: [2, 14, 15], bridge: 'Although a febrile seizure may be frightening, it is usually not serious and is unlikely to cause harm or lasting effects.', pts: [
        { t: 'A febrile seizure can occur when a child has a fever; it is usually not serious and unlikely to cause lasting effects, but the child should still receive medical help. [NHS]', full: 'A febrile seizure, also called a febrile convulsion or fit, can occur when a child has a fever. It is usually not serious and, although it may be frightening, is unlikely to cause harm or lasting effects. A child who has a seizure should still receive medical help' },
        'Young children who develop febrile seizures have a lower threshold for convulsions [Minardi 2019]'],
        more: [
        'Animal models suggest a central role for inflammatory mediators such as IL-1, which may increase neuronal stimulation and trigger febrile seizures [Minardi 2019]'] },
      { h: 'What happens in hospital?', section: 'Investigations', rows: [8, 9, 10, 16], bridge: 'After a first febrile seizure the child needs hospital assessment. Tests may include blood and urine tests or a lumbar puncture.', pts: [
        'Most febrile seizures do not require treatment, but after a first febrile seizure the child needs hospital assessment and may need a brief hospital stay [NHS]',
        'Tests following a febrile seizure may include blood and urine tests or a lumbar puncture, which samples spinal fluid to check for bacteria or viruses [NHS]',
        'A child with a high temperature due to infection may need medicine to treat the infection [NHS]'],
        more: [
        { t: 'In one study, a positive CT finding was rare in children with complex febrile seizures and a normal examination, or with no evident acute cause in their history. [Minardi 2019]', full: 'In one study, a positive CT finding was rare in children with complex febrile seizures and a normal clinical examination and in children with febrile seizures with no evident acute cause in their history' }] },
      { h: 'What will the parents ask?', section: 'Management', rows: [11, 12, 13], bridge: 'Febrile seizures differ from epilepsy. The chance of developing epilepsy later is slightly higher after a febrile seizure, but this remains rare.', pts: [
        'Febrile seizures differ from epilepsy. Although the chance of developing epilepsy later is slightly higher for children who have had a febrile seizure, this remains rare [NHS]',
        'Febrile seizures cannot be prevented and can sometimes occur in a child who has an infection and a fever [NHS]',
        'Very rarely, febrile seizures recur repeatedly and a doctor may prescribe a medicine to give during a seizure and provide instructions for its use [NHS]'],
        read_more: [{ t: 'NHS: Febrile seizures', url: 'https://www.nhs.uk/conditions/febrile-seizures/' }] }
    ],
    remember: [
      'During a febrile seizure, keep the child safe and avoid restraining them or putting anything in their mouth.',
      'A child who is still seizing or unconscious needs a 999 call.',
      'After a first febrile seizure the child needs hospital assessment and may need a brief hospital stay.'
    ],
    predict: { q: 'A child with a fever is having a febrile seizure. What should you do while you wait for help?', opts: ['Keep them safe and avoid restraining them', 'Hold them still until it stops', 'Sponge them with cold water to bring the fever down'], a: 0, step: 1, why: 'While waiting for medical help, keep the child safe. Avoid moving or restraining them, putting anything in their mouth, or cooling them by undressing or cold sponging.', rows: [7] },
    explain: { q: 'Why can a fever set off a seizure in a young child?', check: ['Young children who get febrile seizures have a lower threshold for convulsions', 'In animal studies, inflammatory signals such as IL-1 may make nerve cells more excitable, which can trigger one'], rows: [12, 14, 15] },
    sources: [
      { t: 'Febrile seizures, www.nhs.uk (updated 2023-06-21). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/febrile-seizures/' },
      { t: 'Minardi C, Minacapelli R, Valastro P et al. Epilepsy in Children: From Diagnosis to Treatment with Focus on Emergency. Journal of Clinical Medicine. 2019. https://doi.org/10.3390/jcm8010039. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm8010039' }
    ],
    must: ['A seizure that does not stop: when to treat and with what', 'Signs of meningitis', 'Recovery position: when to use it'],
    gaps: [
      { t: 'How long febrile seizures last' },
      { t: 'Which ages are affected' },
      { t: 'The full list of reasons to call 999 or go to A&E, including the timings' },
      { t: 'Simple and complex febrile seizures' },
      { t: 'Signs of meningitis' },
      { t: 'Rescue medicine doses' }
    ]
  },
  // built:Febrile seizure:end
  // built:Epilepsy:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Epilepsy': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers deciding whether a seizure means epilepsy, seizure types, status epilepticus, choosing a medicine, pregnancy and valproate, and driving. The gaps list what the agreed statements leave out.',
    idea: 'Epilepsy is a brain condition that causes seizures, also called fits; there is currently no cure, though treatment often helps manage it.',
    steps: [
      { h: 'One seizure: is it epilepsy?', section: 'Presentation', rows: [4, 5, 8, 9, 10, 11, 30], pts: [
        'A seizure can have causes other than epilepsy. Epilepsy is usually diagnosed after more than one seizure or when tests show a risk of further seizures [NHS]',
        'A seizure typically stops by itself after seconds or minutes, and the person may or may not be aware of it and remember it afterwards [NHS]',
        { t: 'After a seizure, specialist review is needed to assess the cause and possible epilepsy. The doctor asks what happened before, during and after; an eyewitness can help. [NHS]', full: 'A person who has had a seizure needs specialist review to assess the cause and possible epilepsy. The doctor asks what happened before, during and after, and bringing an eyewitness can help' },
        'Seizure investigation may include EEG for brain electrical activity, ECG for the heart, MRI or CT imaging, blood tests and genetic testing [NHS]',
        'Febrile seizures differ from epileptic seizures and can occur in children with fever [NHS]',
        'The NHS advises urgent GP or NHS 111 help if someone thinks they or their child had a first seizure without going to hospital or they have had a seizure after a long seizure-free period [NHS]'],
        more: [
        'Epilepsy is a long-term neurological disorder involving a predisposition to epileptic seizures [D\'Onofrio 2024]'] },
      { h: 'Which type was it?', section: 'Presentation', rows: [3, 12], pts: [
        { t: 'A seizure may involve stiffness or floppiness, falling, jerking, staring or difficulty responding, unusual sensations such as smells, and walking without awareness (more in the full wording). [NHS]', full: 'A seizure may involve stiffness or floppiness, sudden falling, jerking or twitching, involuntary urination, impaired awareness with staring or difficulty responding, unusual sensations such as smells, numbness, tingling, visual changes or sudden fear, and behaviour such as fidgeting or walking without awareness' }],
        table: { cap: 'Major seizure types', head: ['Type', 'What you see'], rows: [
          ['Tonic-clonic', 'Unconsciousness, possible falls, stiffness and shaking'],
          ['Tonic', 'Sudden stiffness, possible falls, then quick recovery'],
          ['Atonic', 'Sudden loss of muscle tone, possible falls, then quick recovery'],
          ['Absence', 'Brief loss of awareness'],
          ['Focal', 'Unusual feelings, sensations or movements'],
          ['Myoclonic', 'Brief jerks']], src: 'NHS', rule: 'Tonic means sudden stiffness, and atonic means sudden loss of muscle tone.' } },
      { h: 'What if it will not stop?', section: 'Complications', rows: [7, 18, 33, 47, 48], pts: [
        'A prolonged seizure or several seizures without recovery between them can rarely occur and are called status epilepticus, which requires urgent treatment to prevent brain damage [NHS]',
        { t: 'NHS advice for a seizure: call 999 if it lasts longer than is usual for the person, or longer than 5 minutes if you don\'t know how long their seizures usually last. [NHS]', full: 'If someone is thought to be having a seizure, the NHS advises calling 999 if it lasts longer than is usual for them, or longer than 5 minutes when it is not known how long their seizures usually last' },
        { t: 'NHS reasons to call 999 for a seizure include: it is the first one, the person does not recover as usual, or another seizure follows without recovery in between. [NHS]', full: 'If someone is thought to be having a seizure, the NHS reasons to call 999 include that it is the first time it has happened, that they do not recover as usual afterwards, or that they have another seizure without recovering between seizures' },
        { t: 'A person with epilepsy having a seizure does not always need hospital care. Their care plan can describe emergency medicine and when to call 999, and someone trained who knows what to do can follow it. [NHS]', full: 'A person with epilepsy having a seizure does not always need hospital care; their usual care plan can describe emergency medicine and when to call 999, and someone who knows what to do and has been trained can follow it' }],
        more: [
        { t: 'In convulsive status epilepticus, the first medicine given should be a benzodiazepine, started in pre-hospital care if possible [Pinto 2022]', uk: 0 }] },
      { h: 'What keeps seizures away?', section: 'Management', rows: [13, 16, 21, 22], pts: [
        { t: 'Anti-seizure medicines are the main treatment. The choice depends on factors including seizure type, age, sex and other conditions, and a person may need to try several before one works. [NHS]', full: 'Anti-seizure medicines are the main epilepsy treatment to prevent seizures. The recommendation depends on factors including seizure type, age, sex and other health conditions, and a person may need to try different medicines before finding one that works' },
        { t: 'For most people medicines work well. Brain surgery, vagus nerve stimulation by an implanted device, or a specialist ketogenic diet is rarely needed. [NHS]', full: 'For most people, epilepsy medicines prevent seizures effectively; brain surgery, a small electrical device implanted under chest skin for vagus nerve stimulation, or a specialist ketogenic diet to reduce seizures are rarely needed' },
        'Levetiracetam prevents seizures caused by epilepsy by blocking brain signals that can lead to them [NHS]',
        'Carbamazepine is a prescription-only anti-seizure medicine used in epilepsy, also used to help nerve pain and bipolar disorder [NHS]'] },
      { h: 'What if there is a pregnancy?', section: 'Management', rows: [15, 19, 24, 26, 43], pts: [
        { t: 'Anyone taking epilepsy medicine who is planning a pregnancy or finds out they are pregnant should continue it and contact their specialist team straight away for a treatment review. [NHS]', full: 'A person taking epilepsy medicine who is planning pregnancy or finds out they are pregnant should continue taking their medicine and contact their specialist team straight away for a treatment review' },
        { t: 'Women or girls able to have children must not be prescribed valproate unless the Pregnancy Prevention Programme conditions are followed (more in the full wording). [GOV.UK]', full: 'Women or girls able to have children must not be prescribed valproate unless the Pregnancy Prevention Programme conditions are followed. The programme covers reproductive risks and avoiding pregnancy during treatment; clinicians discuss risks using supporting guides before clinician and patient sign the annual risk acknowledgement' },
        { t: 'Some anti-seizure medicines can harm the baby if taken in pregnancy, or by either partner around conception. If pregnancy is possible, discuss treatment with a specialist (more in the full wording). [NHS]', full: 'Some anti-seizure medicines can harm the baby if taken in pregnancy or by either partner around conception. Discuss treatment with a specialist if either partner takes epilepsy medicine and pregnancy is possible; contraception or a change of medicine may be needed' },
        { t: 'A person taking valproate should consult their specialist before stopping it, and contact their doctor at once if planning a family, possibly pregnant or known to be pregnant. [GOV.UK]', full: 'A person taking valproate should consult their specialist before stopping it and contact their doctor at once to discuss options if planning a family, possibly pregnant or known to be pregnant' },
        { t: 'Enzyme-inducing antiepileptic drugs, including carbamazepine and oxcarbazepine, can reduce how well oral contraceptives work, so contraception fails more often [Castro 2026]', uk: 0 }] },
      { h: 'Can they drive home?', section: 'Management', rows: [17], pts: [
        'Anyone who has had any seizure must stop driving and tell the DVLA. Resuming depends on seizure type and how recently it occurred, and DVLA epilepsy and driving rules apply [NHS]'],
        read_more: [{ t: 'NHS: Epilepsy', url: 'https://www.nhs.uk/conditions/epilepsy/' }] }
    ],
    remember: [
      'Epilepsy is usually diagnosed after more than one seizure, or when tests show a risk of further seizures.',
      'A person taking epilepsy medicine who is planning pregnancy or finds out they are pregnant should continue taking their medicine and contact their specialist team straight away for a treatment review.',
      'Anyone who has had any seizure must stop driving and tell the DVLA. Resuming depends on seizure type and how recently it occurred, and DVLA epilepsy and driving rules apply.'
    ],
    predict: { q: 'Someone has had their first seizure and feels fine. Can they drive home?', opts: ['No, they must stop driving and tell the DVLA', 'Yes, once they feel recovered', 'Yes, unless tests show epilepsy'], a: 0, step: 5, why: 'Anyone who has had any seizure must stop driving and tell the DVLA. When they can drive again depends on the seizure type and how recently it occurred.', rows: [17] },
    explain: { q: 'Why doesn\'t one seizure mean someone has epilepsy?', check: ['A seizure can have causes other than epilepsy', 'For example, children can have one with a fever', 'So epilepsy is usually diagnosed after more than one seizure, or when tests show a risk of more'], rows: [5, 11] },
    sources: [
      { t: 'Epilepsy, www.nhs.uk (updated 2025-03-06). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/epilepsy/' },
      { t: 'D\'Onofrio G, Roberti R, Riva A et al. Pharmacodynamic rationale for the choice of antiseizure medications in the paediatric population. Neurotherapeutics. 2024. https://doi.org/10.1016/j.neurot.2024.e00344. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1016/j.neurot.2024.e00344' },
      { t: 'Pinto LF, de Oliveira JPS, Midon AM. Status epilepticus: review on diagnosis, monitoring and treatment. Arquivos de Neuro-Psiquiatria. 2022. https://doi.org/10.1590/0004-282X-ANP-2022-S113. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1590/0004-282X-ANP-2022-S113' },
      { t: 'Levetiracetam - Common brands: Keppra, www.nhs.uk (updated 2026-07-29). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/medicines/levetiracetam/' },
      { t: 'Carbamazepine (Tegretol), www.nhs.uk (updated 2026-08-06). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/medicines/carbamazepine/' },
      { t: 'Valproate – reproductive risks, www.gov.uk (updated 2025-09-23). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/guidance/valproate-reproductive-risks' },
      { t: 'Castro Rivero LC, Zúñiga Gómez E, Durán Monge PR. Contraception in Women With Medical Comorbidities: Clinical Risk Stratification and Individualized Therapeutic Strategies. Cureus. 2026. https://doi.org/10.7759/cureus.105102. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.105102' },
      { t: 'Noble AJ, McCrone P, Seed PT et al. Clinical- and Cost-Effectiveness of a Nurse Led Self-Management Intervention to Reduce Emergency Visits by People with Epilepsy. PLoS ONE. 2014. https://doi.org/10.1371/journal.pone.0090789. Licensed under CC BY 4.0. Used to check a figure.', url: 'https://doi.org/10.1371/journal.pone.0090789' }
    ],
    must: ['Status epilepticus: when to treat and with what', 'The current UK rules on valproate for people under 55', 'Which medicine suits which type of seizure'],
    gaps: [
      { t: 'The rest of the NHS list of reasons to call 999 for a seizure' },
      { t: 'First aid during a seizure' },
      { t: 'Telling a seizure from a faint' },
      { t: 'Stopping medicine after a seizure-free period' },
      { t: 'How long someone must stop driving' },
      { t: 'How big valproate\'s risks in pregnancy are' }
    ]
  },
  // built:Epilepsy:end
  // built:Pleural effusion:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Pleural effusion': {
    shape: 'comparison',
    status: 'Written by AI from open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers malignant and tuberculous pleural effusions, reasons fluid tests can miss their causes, thoracoscopy, and some treatment considerations. The gaps list general effusion assessment and treatment outside the agreed statements.',
    idea: 'Malignant and tuberculous pleural effusions can cause breathlessness and chest pain. Pleural fluid tests can miss the cause when a tumour sheds few cells or the mycobacterial load is low.',
    steps: [
      { h: 'How malignant effusion shows', section: 'Presentation', rows: [2, 3, 6, 7], pts: [
        'Malignant pleural effusion (MPE) is the second most frequent cause of pleural exudate [Ferreiro 2020]',
        { t: 'Most malignant pleural effusions cause symptoms, often dyspnoea linked to effusion size, how fast fluid collects and underlying cardiorespiratory comorbidities. [Ferreiro 2020]', full: 'Most malignant pleural effusions are symptomatic and frequently cause dyspnoea, which is associated not only with the size of the effusion but also with how fast the fluid accumulates and with underlying cardio-respiratory comorbidities' },
        'Other symptoms of malignant pleural effusion include chest pain, dry cough, or early satiety due to the pressure the effusion puts on the stomach [Ferreiro 2020]',
        'The presence of malignant cells in the pleural fluid and/or pleural tissue confirms the presence of disseminated or advanced cancer and is associated with a lower life expectancy [Ferreiro 2020]'] },
      { h: 'How tuberculous effusion differs', section: 'Pathophysiology', rows: [28, 29, 37], pts: [
        'In industrialised countries, tuberculous pleural effusion typically represents a post-primary manifestation, occurring at a later mean age than reported in other regions [Inchingolo 2025]'],
        table: { cap: 'Presentation of tuberculous pleural effusion', head: ['Feature', 'Pattern'], rows: [
          ['Timing', 'May be acute, particularly in younger immunocompetent people, or more subacute.'],
          ['Common symptoms', 'Pleuritic chest pain, non-productive cough, fever, night sweats, breathlessness and weight loss.'],
          ['Effusion', 'Typically unilateral and can vary widely in size.']], src: 'Inchingolo 2025' },
        flow: { cap: 'How fluid accumulates in tuberculous pleural effusion', steps: [
          { t: 'Mycobacterial antigens enter the pleural space, often after a subpleural caseating granuloma ruptures.' },
          { t: 'A T-cell-mediated hypersensitivity reaction leads to inflammation, increased capillary permeability and osmotic movement of proteins and fluid into the pleural cavity.' },
          { t: 'Inflammation, initially dominated by neutrophils and later by T lymphocytes, obstructs pleural lymphatic channels and slows fluid reabsorption.' }], src: 'Inchingolo 2025' } },
      { h: 'How malignant effusion is investigated', section: 'Investigations', rows: [14, 15], bridge: 'Cytology is the initial test for malignant pleural effusion, and performance varies with tumour type.', pts: [
        { t: 'Tumour at the mesothelial surface sheds cells into pleural fluid. Tumour may lie below the serosa so few malignant cells reach the fluid, limiting cytology. [Ferreiro 2020]', full: 'The low diagnostic performance of pleural fluid cytology is due to the tumour not always being on the surface of the mesothelial cells, where malignant cells are shed into the pleural fluid; it may also involve the layer below the serous layer, so only a few malignant cells reach the pleural space' },
        { t: 'IHC with different antibody panels can help distinguish reactive mesothelial cells, malignant mesothelioma and adenocarcinoma metastases by specific antigens. [Ferreiro 2020]', full: 'Immunohistochemistry can help differentiate reactive mesothelial cells from the cells of malignant pleural mesothelioma and of adenocarcinoma metastases, by exposing them to different antibody panels, as each has specific antigens' }] },
      { h: 'How tuberculous effusion is investigated', section: 'Investigations', rows: [30], bridge: 'A local immune response helps explain why mycobacterial cultures from pleural fluid have low yield.', pts: [
        { t: 'Strong Th1-cell infiltration in tuberculous effusion localises immunity, explaining low bacterial load and low mycobacterial culture yield from fluid. [Inchingolo 2025]', full: 'In tuberculous pleural effusion, strong infiltration of Th1-type T cells creates a localised immune microenvironment (compartmentalisation), which explains both the low bacterial load and the low yield of mycobacterial cultures from pleural fluid' }] },
      { h: 'What thoracoscopy can add', section: 'Investigations', rows: [24], bridge: 'Local anaesthetic thoracoscopy is used mainly to establish whether a malignant process is present in the pleural space.', pts: [
        { t: 'Before LAT, select patients carefully. A detailed disease history is important, including prior occupational exposure (e.g. asbestos) and cancer. [Li 2022]', full: 'Before local anaesthetic thoracoscopy, careful patient selection is required, and a detailed history of the disease process, including previous occupational exposure (such as asbestos) and previous malignant disease, is important', uk: 0 }] },
      { h: 'What affects treatment and outcomes', section: 'Management', rows: [18, 19, 23, 58], bridge: 'If a lung stays trapped, the two pleural layers cannot come together enough for pleurodesis to work reliably.', pts: [
        { t: 'A trapped lung fails to re-expand normally and has raised pleural elastance. It is linked to failed pleurodesis because the pleural layers cannot meet enough. [Ferreiro 2020]', full: 'A trapped lung (one that does not re-expand to its normal position, with raised pleural elastance) is related to the failure of pleurodesis, because the two layers of the pleura cannot come together enough' },
        { t: 'In pleural infection, the mainstay of treatment is early appropriate antibiotics alongside timely and effective drainage of the infected fluid [Pearce 2025]', uk: 0 }],
        table: { cap: 'Estimating prognosis in malignant pleural effusion to help choose treatment', head: ['Tool', 'What it uses and why'], rows: [
          ['LENT score', 'Pleural fluid lactate dehydrogenase, ECOG performance score, neutrophil-to-lymphocyte ratio and tumour type. It has been developed and validated to estimate mortality risk from the score.']], src: 'Ferreiro 2020' },
        flow: { cap: 'Stages of pleural infection', steps: [
          { t: 'Stage 1 is a simple exudate.' },
          { t: 'Stage 2 is fibrinopurulent.' },
          { t: 'The final stage is organising, with pleural peel formation.' }], src: 'Li 2022' } }
    ],
    remember: [
      'In malignant effusion, breathlessness is linked to the size of the effusion, speed of fluid accumulation and underlying cardiorespiratory conditions.',
      'Cytology can miss malignant effusion: the tumour may lie below the surface layer, so only a few malignant cells reach the pleural fluid.',
      'In tuberculous pleural effusion, Th1 T-cell compartmentalisation explains both the low bacterial load and the low culture yield from pleural fluid.'
    ],
    predict: { q: 'Why can pleural fluid cytology miss a malignant effusion?', opts: ['Few malignant cells may reach the fluid from a tumour below the pleural surface', 'The pleural layers cannot come together enough for pleurodesis'], a: 0, step: 2, why: 'A tumour can involve tissue below the serosal layer, so only a few malignant cells reach the pleural fluid.', rows: [14, 18] },
    explain: { q: 'Why can smear and culture of the pleural fluid be negative in a tuberculous effusion?', check: ['The fluid comes from an immune reaction, led by T cells, to parts of the TB bacteria that reach the pleural space', 'T cells gather there, and the number of bacteria stays low', 'So the sample holds few bacteria, and cultures often yield little'], rows: [29, 30] },
    sources: [
      { t: 'Ferreiro L, Suárez-Antelo J, Álvarez-Dobaño JM et al. Malignant Pleural Effusion: Diagnosis and Management. Canadian Respiratory Journal. 2020. https://doi.org/10.1155/2020/2950751. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1155/2020/2950751' },
      { t: 'Inchingolo R, Carriera L, Ielo S et al. Tuberculous pleural effusion: integrating thoracic ultrasound and medical thoracoscopy in the diagnosis and management: a pictorial narrative review and an algorithm proposal. Journal of Ultrasound. 2025. https://doi.org/10.1007/s40477-025-01094-9. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s40477-025-01094-9' },
      { t: 'Li D, Jackson K, Panchal R et al. Local Anaesthetic Thoracoscopy for Pleural Effusion—A Narrative Review. Healthcare. 2022. https://doi.org/10.3390/healthcare10101978. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/healthcare10101978' },
      { t: 'Pearce C, Crapnell A, Bedawi EO et al. Pleural Infection: Diagnosis, Management, and Future Directions. Journal of Clinical Medicine. 2025. https://doi.org/10.3390/jcm14051685. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm14051685' }
    ],
    must: ['Suspected pleural infection: antibiotics and when to drain', 'What to do when pneumonia does not get better'],
    gaps: [
      { t: 'General definition, cause spectrum and physical signs of pleural effusion' },
      { t: 'Chest X-ray and general thoracic ultrasound interpretation, Light\'s criteria and routine pleural fluid chemistry' },
      { t: 'A complete diagnostic pathway across malignant, tuberculous, parapneumonic and other effusions' },
      { t: 'Initial symptom relief, therapeutic aspiration, drainage, pleurodesis or indwelling catheter selection, and treatment of underlying causes' }
    ]
  },
  // built:Pleural effusion:end
  // built:Atrial flutter:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Atrial flutter': {
    shape: 'mechanism',
    status: 'Written by AI from an open-access review paper. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers the reentrant circuit, typical and atypical forms, associated conditions, ECG recognition and complications. The gaps list diagnostic and management decisions outside the agreed statements.',
    idea: 'Slow conduction in the atrial flutter circuit gives previously activated atrial tissue time to recover and be activated again. ECG diagnosis should focus on atrial activity because different degrees of atrioventricular block can make ventricular rates irregular.',
    idea_uk: 0,
    steps: [
      { h: 'What keeps the rhythm going', section: 'Pathophysiology', rows: [12, 13, 14], pts: [
        { t: 'In atrial flutter, the cavotricuspid isthmus is crucial to impulse propagation. Slow conduction there makes it highly vulnerable to interval-dependent conduction block. [Abdala-Lizarraga 2024]', full: 'In atrial flutter, the cavotricuspid isthmus has a crucial role in impulse propagation as the circuit\'s slow-conduction zone, making it highly vulnerable to interval-dependent conduction block' },
        { t: 'Posterior is the crista terminalis continuing with Eustachian valve. Anterior is the tricuspid annulus. Both favour flutter circuit initiation and maintenance. [Abdala-Lizarraga 2024]', full: 'The atrial flutter circuit has two barriers favouring its initiation and maintenance: a posterior barrier formed by the crista terminalis and its continuation with the Eustachian valve, and an anterior barrier formed by the tricuspid annulus' }],
        flow: { cap: 'How the next wave of activation can happen', steps: [
          { t: 'An initial area of the right atrium is activated.' },
          { t: 'The wavefront travels through slow-conducting tissue, giving the initial area time to regain excitability.' },
          { t: 'This recovered part of the circuit is the excitable gap. It can be activated again, allowing the impulse to propagate.' },
          { t: 'Rapid atrial pacing can transiently entrain or terminate this rhythm.' }], src: 'Abdala-Lizarraga 2024' } },
      { h: 'How the circuits differ', section: 'Pathophysiology', rows: [2, 6, 7, 8], bridge: 'The circuit sustaining the rhythm and the ECG characteristics help classify atrial flutter.', pts: [
        'Atrial flutter is classified into typical and atypical types according to electrocardiographic characteristics and the circuit sustaining the arrhythmia [Abdala-Lizarraga 2024]',
        'Typical atrial flutter is characterised by a reentrant circuit originating from the cavotricuspid isthmus and is currently the most prevalent macroreentrant arrhythmia [Abdala-Lizarraga 2024]',
        'Atypical atrial flutter is an atrial macroreentrant tachycardia whose circuit does not depend on the cavotricuspid isthmus and can be in either the right or left atrium [Abdala-Lizarraga 2024]'],
        more: [
        { t: 'In typical counterclockwise flutter, the wavefront crosses CTI, ascends the septum and descends the anterolateral RA wall. Reverse (clockwise) is less common. [Abdala-Lizarraga 2024]', full: 'In typical atrial flutter, the direction of depolarisation defines counterclockwise flutter when the wavefront crosses the cavotricuspid isthmus, ascends the septal wall and descends the anterolateral right atrial wall; the opposite, less common direction is clockwise or reverse flutter' }],
        table: { cap: 'Typical and atypical atrial flutter', head: ['Type', 'Reentrant circuit'], rows: [
          ['Typical', 'Cavotricuspid isthmus circuit'],
          ['Atypical', 'A circuit independent of the cavotricuspid isthmus in either the right or left atrium']], src: 'Abdala-Lizarraga 2024', rule: 'Classify the mechanism by whether the flutter circuit depends on the cavotricuspid isthmus.' } },
      { h: 'Who develops atrial flutter', section: 'Presentation', rows: [9, 17, 24], bridge: 'Atrial flutter usually occurs with some structural heart disease. It can also appear around the time of cardiac surgery or later.', pts: [
        { t: 'Risk factors for atrial flutter include advanced age, alcohol use, arterial hypertension, diabetes, COPD and participation in high-intensity sports. [Abdala-Lizarraga 2024]', full: 'Known risk factors for developing atrial flutter include advanced age, alcohol consumption, arterial hypertension, diabetes, chronic obstructive pulmonary disease and participation in high-intensity sports' },
        'Atrial flutter can appear during the perioperative period of cardiac surgery or as a late complication [Abdala-Lizarraga 2024]',
        { t: 'Atypical flutter often arises by a scar, post-ablation or spontaneously. Usual: prior cardiac surgery/ablation, congenital disease, atrial fibrosis or cardiomyopathy. [Abdala-Lizarraga 2024]', full: 'In atypical atrial flutter, circuit activation often occurs around a surgical scar, after ablation or spontaneously; consequently it usually affects people with previous cardiac surgery or ablation, congenital heart disease, atrial fibrosis or cardiomyopathy' }] },
      { h: 'How it shows and how the ECG helps', section: 'Investigations', rows: [10, 19, 21, 22, 44], bridge: 'Symptoms often reflect the ventricular response, and atrial activity is the basis of the ECG diagnosis.', pts: [
        { t: 'Flutter mainly features palpitations, dyspnoea and weakness, less often chest pain, syncope and hypotension, typically from increased ventricular response. [Abdala-Lizarraga 2024]', full: 'Atrial flutter is mainly associated with palpitations, dyspnoea and asthenia, and less often chest pain, syncope and hypotension; these manifestations typically result from the increased ventricular response' },
        { t: 'The ECG diagnosis of atrial flutter should be based on atrial rather than ventricular activity, because different degrees of atrioventricular block can produce irregular ventricular rates [Abdala-Lizarraga 2024]', uk: 0 },
        'In atrial flutter, different degrees of atrioventricular block may cause irregular ventricular rates [Abdala-Lizarraga 2024]',
        { t: 'Prior surgery or ablation, class IC antiarrhythmics or structural heart disease can give atypical ECG findings. Some left atrial flutters mimic typical ECGs. [Abdala-Lizarraga 2024]', full: 'In atrial flutter, previous surgery or ablation, class IC antiarrhythmic drugs or structural heart disease can cause atypical findings, while some left atrial flutters can mimic the ECG morphology of typical flutter' },
        { t: 'Atypical flutter shows no P waves and uniform F waves. Marked conduction delay may give an isoelectric line. Some have matching inferior/V1 F-wave polarity. [Abdala-Lizarraga 2024]', full: 'The ECG of atypical atrial flutter shows absent P waves and uniform flutter waves; unlike typical flutter, an isoelectric line may appear if conduction is significantly delayed, and some patients have concordant F-wave polarity in the inferior leads and V1' }] },
      { h: 'What can follow atrial flutter', section: 'Complications', rows: [3, 4, 5, 23, 40], bridge: 'Atrial flutter is associated with higher risks of heart failure, stroke and all-cause mortality.', pts: [
        'People with atrial flutter have an increased risk of heart failure, stroke and all-cause mortality [Abdala-Lizarraga 2024]',
        'About half of people diagnosed with atrial flutter develop atrial fibrillation during follow-up, including after cavotricuspid isthmus ablation [Abdala-Lizarraga 2024]',
        'People with atrial flutter may develop serious secondary complications such as heart failure, myocardial ischaemia, tachycardia-induced cardiomyopathy, stroke or systemic embolism [Abdala-Lizarraga 2024]',
        { t: 'Earlier studies found lower adverse-event rates in atrial flutter than in atrial fibrillation, and higher rates than in healthy people without arrhythmias. [Abdala-Lizarraga 2024]', full: 'Prognosis differs between atrial flutter and atrial fibrillation: previous studies found adverse-event rates in atrial flutter to be lower than in atrial fibrillation but higher than in healthy people without cardiac arrhythmias' }],
        more: [
        'The epidemiology of atrial flutter is uncertain because atrial flutter and atrial fibrillation can coexist [Abdala-Lizarraga 2024]'] },
      { h: 'Treatment', section: 'Management', rows: [26, 38], pts: [
        { t: 'With haemodynamic instability due to a rapid ventricular response, the preferred technique is synchronised cardioversion, a highly effective and safe method of rhythm control. [Abdala-Lizarraga 2024]', full: 'In atrial flutter with haemodynamic instability due to a rapid ventricular response, the preferred technique is synchronised cardioversion, which is a highly effective and safe method of rhythm control', uk: 0 },
        { t: 'Because many people with atrial flutter also have intermittent atrial fibrillation, the measures used to prevent thromboembolism are the same as for people with atrial fibrillation [Abdala-Lizarraga 2024]', uk: 0 }] }
    ],
    remember: [
      'Typical flutter has a cavotricuspid isthmus circuit. Atypical flutter has a circuit independent of that isthmus.',
      { t: 'ECG diagnosis should focus on atrial activity because varying atrioventricular block can produce irregular ventricular rates.', uk: 0 },
      'People with atrial flutter have an increased risk of heart failure, stroke and all-cause mortality.'
    ],
    predict: { q: 'Which ECG activity should be the basis for identifying atrial flutter?', opts: ['Atrial activity', 'Ventricular activity'], a: 0, step: 3, why: 'Different degrees of atrioventricular block can produce irregular ventricular rates, so atrial activity is the diagnostic focus.', rows: [22], uk: 0 },
    explain: { q: 'Explain how slow conduction helps maintain the reentrant circuit.', check: ['Slow conduction gives the initial right atrial tissue time to regain excitability', 'The recovered segment, the excitable gap, can be activated again and the impulse can propagate'], rows: [14] },
    sources: [
      { t: 'Abdala-Lizarraga J, Quesada-Ocete J, Quesada-Ocete B et al. Cavotricuspid Isthmus-Dependent Atrial Flutter. Beyond Simple Linear Ablation. Reviews in Cardiovascular Medicine. 2024. https://doi.org/10.31083/j.rcm2501011. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.31083/j.rcm2501011' }
    ],
    must: ['Slowing the heart rate', 'Preventing stroke', 'When ablation is offered'],
    gaps: [
      { t: 'Recognition of asymptomatic or intermittent atrial flutter and the role of rhythm monitoring' },
      { t: 'Specific atrioventricular conduction ratios and recognition when flutter waves are hidden' },
      { t: 'Distinguishing atrial fibrillation, sinus or focal atrial tachycardia and other supraventricular tachycardias' },
      { t: 'Echocardiography, blood tests and assessment of reversible contributors' },
      { t: 'Stroke-risk assessment and prevention, urgent referral and recognition of instability' },
      { t: 'Rate control, recurrence and follow-up' },
      { t: 'Regional burden and presentation or care where resources are limited' }
    ]
  },
  // built:Atrial flutter:end
  // built:Peripheral arterial disease:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Peripheral arterial disease': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers narrowing of arteries, symptom patterns, initial assessment, treatment options and vascular risks. The gaps list detailed assessment and treatment decisions outside the agreed statements.',
    idea: 'In peripheral arterial disease (PAD), fatty deposits can narrow or block the arteries supplying the legs. Intermittent claudication occurs when leg muscles get too little oxygen during exercise, causing pain that improves with rest.',
    steps: [
      { h: 'Why blood flow falls', section: 'Pathophysiology', rows: [2, 3, 4, 9], pts: [
        'Peripheral arterial disease (PAD) is a long-term condition that affects the blood supply to the legs and causes leg pain [NHS]',
        'Atherosclerosis, the build-up of fatty deposits, narrows or blocks arteries and restricts blood flow to the legs [NHS]',
        { t: 'PAD can be asymptomatic or cause intermittent claudication, where too little oxygen reaches muscles during exercise and causes leg pain that eases with rest. [Jansen-Chaparro 2021]', full: 'The clinical manifestations of PAD vary: PAD can be asymptomatic or manifest as intermittent claudication, characterised by leg pain during exercise due to insufficient oxygen supply to the muscles, with pain improving with rest' },
        'The study identified smoking, diabetes, hypertension and hypercholesterolaemia as major risk factors for peripheral arterial disease [Horváth 2022]'] },
      { h: 'How leg symptoms differ', section: 'Presentation', rows: [4, 5, 6, 7, 10, 34, 38], bridge: 'Leg pain on walking that improves after rest is the main symptom. If PAD worsens, pain can be constant or occur even at rest.', pts: [
        'The main symptom of peripheral arterial disease is leg pain on walking that goes away after stopping and resting for a few minutes. This is sometimes called intermittent claudication [NHS]',
        'If peripheral arterial disease gets worse, the pain can be constant and can occur when you are not moving, and it may be worse at night [NHS]',
        'Possible symptoms of peripheral arterial disease include non-healing sores, wounds or ulcers on the legs and feet [NHS]',
        'Chronic limb-threatening ischaemia, the advanced stage of peripheral arterial disease, is diagnosed by ischaemic rest pain, ulcers that do not heal, or gangrene [Popescu 2024]',
        'Deep vein thrombosis and neurological impairment may cause symptoms similar to those of acute limb ischaemia [Enea 2023]'],
        table: { cap: 'Categories used in PAD, including in systems such as Fontaine or Rutherford', head: ['Category', 'What it describes'], rows: [
          ['Asymptomatic', 'PAD without symptoms.'],
          ['Intermittent claudication', 'Leg pain during exercise from insufficient muscle oxygen, improving with rest.'],
          ['Chronic limb-threatening ischaemia', 'The newer term replacing critical limb ischaemia, which described rest pain, ulceration or necrosis.']], src: 'Jansen-Chaparro 2021; NHS; Kavurma 2023', rule: 'In PAD, the groups distinguish absence of symptoms, exercise pain that eases with rest, and rest pain, ulceration or necrosis.' } },
      { h: 'How PAD is assessed', section: 'Investigations', rows: [8, 21], bridge: 'When PAD is suspected, a GP examines the legs and may arrange an ankle brachial pressure index (ABPI) test.', pts: [
        { t: 'GPs examine legs in suspected PAD. They may ask about symptoms/family history and may order blood tests or ABPI for pressure/flow in the arms and ankles. [NHS]', full: 'If a GP thinks you might have peripheral arterial disease (PAD), they will examine your legs and may ask about symptoms and family history. They may also arrange tests such as blood tests and an ankle brachial pressure index (ABPI) test to measure blood pressure and blood flow in the arms and ankles' },
        { t: 'In peripheral artery disease, arterial imaging such as duplex ultrasound or CT angiography is reserved in practice for people in whom revascularisation is being considered [Houghton 2024]', uk: 0 }] },
      { h: 'What treatment can involve', section: 'Management', rows: [11, 12, 13, 14, 25], pts: [
        'People diagnosed with peripheral arterial disease should avoid smoking because it can worsen their symptoms [NHS]',
        'Treatment for peripheral arterial disease may include an exercise programme with the help of a healthcare professional, or you may be able to do it on your own [NHS]',
        'Treatment for peripheral arterial disease may include surgery that widens or unblocks the arteries and improves blood flow to the legs [NHS]',
        'If pain from peripheral arterial disease is severe and other treatments have not helped, the affected leg may need to be amputated [NHS]'],
        more: [
        { t: 'Exercise, in addition to lifestyle change and best medical treatment, is effective at improving walking distance and quality of life in people with intermittent claudication [Houghton 2024]', uk: 0 }] },
      { h: 'Why risks extend beyond leg pain', section: 'Complications', rows: [15, 16, 17, 32, 35], bridge: 'In addition to complications in the affected leg, people with PAD have a higher risk of heart attack and stroke.', pts: [
        { t: 'Acute limb ischaemia is a rapid decrease in blood flow to the legs that needs immediate management to avoid losing the limb [Enea 2023]', uk: 0 },
        { t: 'If a GP diagnoses acute limb ischaemia, refer to a vascular surgeon immediately. Arranging imaging first would delay treatment and could lead to loss of the limb. [Enea 2023]', full: 'A person diagnosed with acute limb ischaemia by a GP must be referred to a vascular surgeon immediately, because arranging imaging first would delay treatment and could lead to loss of the limb', uk: 0 },
        'Complications of peripheral arterial disease include ulceration and gangrene in the affected leg, which may mean it needs to be amputated [NHS]',
        'People with peripheral arterial disease are at higher risk of vascular dementia, heart attack and stroke [NHS]',
        { t: 'PAD, even without symptoms, raises risk of local ischaemic events from leg-vessel atherothrombosis, systemic complications (MI/stroke) and mortality. [Jansen-Chaparro 2021]', full: 'People with peripheral arterial disease, including asymptomatic patients, have increased risk of local ischaemic events from atherothrombotic complications in the leg vessels, as well as systemic complications (myocardial infarction and stroke) and increased mortality' }] }
    ],
    remember: [
      'In intermittent claudication, there is too little oxygen for the muscles during exercise, and rest eases the leg pain.',
      'As PAD worsens, pain can occur even at rest and may be worse at night.',
      'People with PAD have higher risks of vascular dementia, heart attack and stroke.'
    ],
    predict: { q: 'When does leg pain from intermittent claudication typically ease?', opts: ['After stopping to rest', 'While continuing to walk'], a: 0, step: 1, why: 'Intermittent claudication is leg pain during exercise that improves with rest.', rows: [4, 5] },
    explain: { q: 'Why can intermittent claudication cause pain during exercise?', check: ['Fatty deposits can narrow or block arteries and restrict blood flow to the legs', 'The leg muscles get insufficient oxygen during exercise, and pain eases with rest'], rows: [3, 4] },
    sources: [
      { t: 'Peripheral arterial disease (PAD), www.nhs.uk (updated 2026-10-29). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/peripheral-arterial-disease-pad/' },
      { t: 'Jansen-Chaparro S, López-Carmona MD, Cobos-Palacios L et al. Statins and Peripheral Arterial Disease: A Narrative Review. Frontiers in Cardiovascular Medicine. 2021. https://doi.org/10.3389/fcvm.2021.777016. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fcvm.2021.777016' },
      { t: 'Horváth L, Németh N, Fehér G et al. Epidemiology of Peripheral Artery Disease: Narrative Review. Life. 2022. https://doi.org/10.3390/life12071041. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/life12071041' },
      { t: 'Popescu AI, Rata AL, Barac S et al. Narrative Review of Biological Markers in Chronic Limb-Threatening Ischemia. Biomedicines. 2024. https://doi.org/10.3390/biomedicines12040798. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/biomedicines12040798' },
      { t: 'Enea I, Martelli E. Focus on the Prevention of Acute Limb Ischemia: Centrality of the General Practitioner from the Point of View of the Internist. Journal of Clinical Medicine. 2023. https://doi.org/10.3390/jcm12113652. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm12113652' },
      { t: 'Kavurma MM, Boccanfuso L, Cutmore C et al. A hidden problem: peripheral artery disease in women. European Heart Journal. Quality of Care & Clinical Outcomes. 2023. https://doi.org/10.1093/ehjqcco/qcad011. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1093/ehjqcco/qcad011' },
      { t: 'Houghton JSM, Saratzis AN, Sayers RD et al. New Horizons in Peripheral Artery Disease. Age and Ageing. 2024. https://doi.org/10.1093/ageing/afae114. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1093/ageing/afae114' }
    ],
    must: ['Medicines for leg pain on walking, and their checks'],
    gaps: [
      { t: 'Pulse examination, how to perform and interpret ankle brachial pressure measurements, toe pressures and duplex ultrasound' },
      { t: 'Distinguishing PAD from neurogenic claudication and venous or musculoskeletal pain' },
      { t: 'How to recognise acute limb ischaemia, and detailed referral criteria for chronic limb-threatening ischaemia' },
      { t: 'Foot care and individualised management in chronic kidney disease' },
      { t: 'Detailed revascularisation options and indications, and the effects of arterial calcification on pressure measurements' },
      { t: 'Detection and management where resources are limited' }
    ]
  },
  // built:Peripheral arterial disease:end
  // built:Bronchiolitis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Bronchiolitis': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what causes bronchiolitis, how it differs from bronchitis, who is at higher risk, how it starts, when to get help, treatment and prevention. The gaps list who gets it, dry nappies and what not to do at home (held by the figures check).',
    idea: 'Bronchiolitis is caused by a viral infection, usually RSV; it has no specific treatment and usually gets better on its own at home, but some children need hospital treatment.',
    steps: [
      { h: 'A virus, usually RSV', section: 'Pathophysiology', rows: [3, 4], pts: [
        'Bronchiolitis is caused by a viral infection, usually respiratory syncytial virus (RSV), which is very common and spreads easily in coughs and sneezes [NHS]',
        'Bronchiolitis is different from bronchitis, which causes a cough with a lot of mucus and can affect any age [NHS]'] },
      { h: 'Who is at higher risk', rows: [5, 34], pts: [
        'Children at higher risk of serious illness from bronchiolitis include those born very prematurely and those with a heart or lung condition or a weakened immune system [NHS]',
        { t: 'Infants with prematurity, bronchopulmonary dysplasia (a chronic lung disease), congenital heart disease, immunodeficiency, neuromuscular disease, cystic fibrosis or Down syndrome have a significant risk of severe bronchiolitis and should be carefully assessed. [Manti 2023]', full: 'Infants with prematurity, bronchopulmonary dysplasia (a chronic lung disease), congenital heart disease, immunodeficiency, neuromuscular disease, cystic fibrosis or Down syndrome have a significant risk of severe bronchiolitis, and should be carefully assessed', uk: 0 }] },
      { h: 'Like a cold at first', section: 'Presentation', rows: [6, 7, 19], pts: [
        'At first, bronchiolitis looks like a cold, with sneezing, a runny or blocked nose and a slightly high temperature [NHS]',
        'A child with bronchiolitis may then develop a cough, faster breathing, difficulty feeding or eating, noisy breathing (wheezing or crackling) and irritability [NHS]',
        'In younger infants, respiratory virus infections such as bronchiolitis can be associated with profound central autonomic dysfunction, which leads to prolonged pauses in breathing (apnoea) [Fainardi 2021]'] },
      { h: 'Does it need tests?', section: 'Investigations', rows: [20, 21, 22], pts: [
        { t: 'The diagnosis of bronchiolitis is based on the clinical history and physical examination [Manti 2023]', uk: 0 },
        'In the routine work-up of infants with bronchiolitis, laboratory tests and radiological exams are not usually indicated [Manti 2023]',
        { t: 'In infants with bronchiolitis, blood gas analysis is not needed unless there are signs of severe respiratory distress or respiratory failure [Manti 2023]', uk: 0 }] },
      { h: 'When to get help', section: 'Management', rows: [8, 9], pts: [
        { t: 'Parents should call 999 if their child has difficulty breathing (grunting, the tummy sucking under the ribs or fast breathing), pauses in breathing, blue or grey skin, tongue or lips (on brown or black skin, easier to see on the palms, soles, lips, gums and inside the eyelids), or is floppy and will not wake or stay awake. [NHS]', full: 'Parents should call 999 if their child has difficulty breathing (grunting, the tummy sucking under the ribs or fast breathing), pauses in breathing, blue or grey skin, tongue or lips (on brown or black skin, easier to see on the palms, soles, lips, gums and inside the eyelids), or is floppy and will not wake or stay awake' },
        { t: 'Parents should ask for an urgent GP appointment or call 111 if a child\'s cold is getting worse, they are feeding or eating much less than normal, are very tired or irritable or not themselves, or the parent is worried. [NHS]', full: 'Parents should ask for an urgent GP appointment or call 111 if a child has a cold that is getting worse, is feeding or eating much less than normal, is very tired or irritable or not themselves, or the parent is worried' }] },
      { h: 'What helps, and what does not?', section: 'Management', rows: [11, 25, 29, 33, 35], pts: [
        'Bronchiolitis has no specific treatment and usually gets better on its own at home, but some children need hospital treatment [NHS]',
        { t: 'Adequate feeding and hydration are recommended, because respiratory distress can worsen hydration. Nasogastric feeding or intravenous fluids are recommended if oral feeding is not tolerated. [Manti 2023]', full: 'Adequate feeding and hydration are recommended in treating bronchiolitis since respiratory distress in infants with bronchiolitis can negatively affect the hydration status; nasogastric feeding or intravenous fluids are recommended for patients who cannot tolerate oral feeding', uk: 0 },
        'In bronchiolitis, inhaled bronchodilators, nebulised adrenaline, steroids and antibiotics are not recommended [Manti 2023]',
        'Salbutamol should not be given to infants with bronchiolitis: it does not improve oxygen saturation, duration of symptoms or length of hospital stay, and may cause harm [Manti 2023]',
        { t: 'Antibiotics for bronchiolitis are not recommended unless there is strong suspicion or clear evidence of a secondary bacterial infection [Manti 2023]', uk: 0 }] },
      { h: 'Prevention', rows: [13, 14, 15, 16], pts: [
        { t: 'To lower the chance of bronchiolitis: wash hands often, clean toys and surfaces, avoid sharing cutlery and cups, bin tissues straight away, and keep newborns away from anyone with a cold or flu, especially if premature or seriously unwell. [NHS]', full: 'The chance of a child getting or spreading bronchiolitis can be lowered by washing their own and the child\'s hands often, cleaning toys and surfaces, not sharing cutlery and cups, using disposable tissues and binning them straight away, and keeping newborn babies away from anyone with a cold or flu, especially if born prematurely or seriously unwell' },
        'Children who breathe in cigarette smoke have a higher risk of severe bronchiolitis, so no one should smoke around a child [NHS]',
        'The RSV vaccine helps reduce the risk of RSV causing problems such as bronchiolitis [NHS]',
        'Children at risk of severe bronchiolitis may be given an injection of infection-fighting antibodies each winter to reduce the risk of RSV causing severe bronchiolitis [NHS]'],
        read_more: [{ t: 'NHS: Bronchiolitis', url: 'https://www.nhs.uk/conditions/bronchiolitis/' }] }
    ],
    remember: [
      'Bronchiolitis is caused by a viral infection, usually respiratory syncytial virus (RSV).',
      'Bronchiolitis is different from bronchitis, which causes a cough with a lot of mucus and can affect any age.',
      'Bronchiolitis has no specific treatment and usually gets better on its own at home, but some children need hospital treatment.'
    ],
    sources: [
      { t: 'Bronchiolitis, www.nhs.uk (updated 2026-02-19). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/bronchiolitis/' },
      { t: 'Manti S, Staiano A, Orfeo L et al. UPDATE - 2022 Italian guidelines on the management of bronchiolitis in infants. Italian Journal of Pediatrics. 2023. https://doi.org/10.1186/s13052-022-01392-6. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13052-022-01392-6' },
      { t: 'Fainardi V, Abelli L, Muscarà M et al. Update on the Role of High-Flow Nasal Cannula in Infants with Bronchiolitis. Children. 2021. https://doi.org/10.3390/children8020066. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/children8020066' }
    ],
    must: ['Who needs to be admitted, and supportive care in hospital'],
    gaps: [
      { t: 'Who gets bronchiolitis' },
      { t: 'Dry nappies and dehydration' },
      { t: 'What not to do at home' }
    ]
  },
  // built:Bronchiolitis:end
  // built:Tonsillitis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Tonsillitis': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what tonsillitis is, its symptoms, diagnosis, treatment, stopping the spread, quinsy and when to get help. The gaps list how long symptoms last, easing symptoms at home and when to see a GP (held by the figures check).',
    idea: 'Tonsillitis is usually caused by a virus, such as a cold, but can also be a bacterial infection such as strep throat.',
    steps: [
      { h: 'An infection of the tonsils', section: 'Pathophysiology', rows: [2, 3], pts: [
        'Tonsillitis is an infection of the tonsils at the sides of the throat; it is common in childhood, but teenagers and adults can get it too [NHS]',
        'Tonsillitis is usually caused by a virus, such as a cold, but can also be a bacterial infection such as strep throat [NHS]'] },
      { h: 'How it feels', section: 'Presentation', rows: [4, 5], pts: [
        { t: 'Tonsillitis can feel like a bad cold or flu, with red swollen tonsils and symptoms that can include sore throat, trouble swallowing, high temperature, cough, headache, nausea and vomiting, earache and tiredness. [NHS]', full: 'Tonsillitis can feel like a bad cold or flu, with red swollen tonsils and symptoms that can include a sore throat, trouble swallowing, a high temperature, cough, headache, nausea and vomiting, earache and tiredness' },
        'More severe symptoms of tonsillitis can include swollen painful neck glands (felt as a lump on the side of the neck), pus-filled spots or white patches on the tonsils, and bad breath [NHS]'] },
      { h: 'Diagnosis', section: 'Investigations', rows: [12, 17, 19, 20], pts: [
        { t: 'A doctor can usually diagnose tonsillitis from symptoms and a throat look, and may take a throat swab for bacteria, or a blood test for glandular fever if symptoms are severe or will not go away. [NHS]', full: 'A doctor can usually diagnose tonsillitis from the symptoms and a look in the throat, and may also take a throat swab to check for bacteria, or a blood test for glandular fever if symptoms are severe or will not go away' },
        'FeverPAIN, a scoring system to help diagnose strep throat, counts fever during the previous day, purulence, attending rapidly, inflamed tonsils, and no cough or coryza [Mustafa 2020]',
        'People with strep throat typically do not present with a cough, coryza or conjunctivitis [Mustafa 2020]',
        'Telling viral from bacterial tonsillitis on clinical symptoms is often not possible, and scoring systems only give a gross estimate of the probability of a bacterial tonsillitis [Guntinas-Lichius 2023]'] },
      { h: 'Treatment', section: 'Management', rows: [9, 11, 14, 23, 32, 36, 40], pts: [
        { t: 'A pharmacist can suggest for tonsillitis lozenges (local anaesthetic, antiseptic or anti-inflammatory), throat sprays (little proof they help) or antiseptic solutions. [NHS]', full: 'A pharmacist can advise on tonsillitis and suggest lozenges with a local anaesthetic, antiseptic or anti-inflammatory medicine, throat sprays (though there is little proof they help), or antiseptic solutions' },
        { t: 'In tonsillitis, antibiotics are started, directly or as a delayed prescription, only when bacterial tonsillitis is highly probable, especially in patients at risk [Guntinas-Lichius 2023]', uk: 0 },
        'A person should get help from NHS 111 now if they have pus-filled spots on the tonsils or a sore throat so painful that eating or drinking is difficult [NHS]',
        { t: 'In streptococcal tonsillitis, penicillin is the antibiotic of choice, and there is no clear evidence that other antibiotics are more effective [Guntinas-Lichius 2023]', uk: 0 },
        { t: 'On carbimazole with a sore throat, high temperature, mouth ulcers, severe tiredness or flu-like symptoms: stop taking it and call the doctor or 111 now. These can be signs of a low white blood cell count. [NHS]', full: 'Someone taking carbimazole who gets a sore throat, high temperature, mouth ulcers, severe tiredness or flu-like symptoms should stop taking it and call their doctor or 111 now, as these can be signs of a low white blood cell count' }],
        more: [
        'Antibiotics are not given for glandular fever, because it is caused by a virus and they will not work [NHS]',
        'Removal of the tonsils is very rarely needed, and is usually only done for severe tonsillitis that keeps coming back [NHS]'] },
      { h: 'Stopping the spread', rows: [7], bridge: 'Tonsillitis itself is not contagious, but most infections that cause it, such as colds and flu, are.', pts: [
        { t: 'Tonsillitis itself is not contagious, but most of its causes are: with a high temperature or too unwell for usual activities, stay home; bin used tissues and wash hands after coughs or sneezes. [NHS]', full: 'Tonsillitis itself is not contagious, but most infections that cause it, such as colds and flu, are, so a person or child with a high temperature or too unwell for usual activities should try to stay at home and avoid others until they feel better, use tissues when coughing or sneezing and throw them away, and wash hands after coughing or sneezing' }] },
      { h: 'Quinsy', section: 'Complications', rows: [15, 16, 27, 28], pts: [
        { t: 'Quinsy (peritonsillar abscess) can be diagnosed from sore throat, fever, painful swallowing, muffled voice, neck pain, trismus, neck lymphadenopathy and a bulge beside one tonsil with deviation of the uvula. This may be harder in younger or uncooperative patients. [Galluzzi 2024]', full: 'Quinsy (peritonsillar abscess) can be diagnosed from typical symptoms (sore throat, fever, painful swallowing, muffled voice and neck pain) and signs (a bulge beside one tonsil with deviation of the uvula, trismus and neck lymphadenopathy), though this may be harder in younger or uncooperative patients' },
        'Complications of tonsillitis are very rare, but sometimes an abscess forms between a tonsil and the throat wall, called quinsy [NHS]',
        { t: 'Quinsy needs 999 or A&E: a severe sore throat that quickly gets worse, swelling inside the mouth and throat, difficulty speaking, breathing or opening the mouth, and being unable to swallow. [NHS]', full: 'Signs of quinsy, which need a 999 call or a trip to A&E, include a severe sore throat that quickly gets worse, swelling inside the mouth and throat, difficulty speaking, breathing or opening the mouth, and being unable to swallow' },
        { t: 'For quinsy (peritonsillar abscess), needle aspiration, incision and drainage, or both are the most frequently used treatments, though how their outcomes compare remains controversial [Alpay 2026]', uk: 0 }],
        read_more: [{ t: 'NHS: Tonsillitis', url: 'https://www.nhs.uk/conditions/tonsillitis/' }] }
    ],
    remember: [
      'Tonsillitis is usually caused by a virus, such as a cold, but can also be a bacterial infection such as strep throat.',
      'Complications of tonsillitis are very rare, but sometimes an abscess called quinsy forms between a tonsil and the throat wall.'
    ],
    sources: [
      { t: 'Tonsillitis, www.nhs.uk (updated 2024-03-08). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/tonsillitis/' },
      { t: 'Mustafa Z, Ghaffari M. Diagnostic Methods, Clinical Guidelines, and Antibiotic Treatment for Group A Streptococcal Pharyngitis: A Narrative Review. Frontiers in Cellular and Infection Microbiology. 2020. https://doi.org/10.3389/fcimb.2020.563627. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fcimb.2020.563627' },
      { t: 'Guntinas-Lichius O, Geißler K, Mäkitie AA et al. Treatment of recurrent acute tonsillitis—a systematic review and clinical practice recommendations. Frontiers in Surgery. 2023. https://doi.org/10.3389/fsurg.2023.1221932. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fsurg.2023.1221932' },
      { t: 'Side effects of carbimazole, www.nhs.uk (updated 2025-05-01). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/medicines/carbimazole/side-effects-of-carbimazole/' },
      { t: 'Glandular fever, www.nhs.uk (updated 2023-12-20). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/glandular-fever/' },
      { t: 'Galluzzi F, Garavello W. Treatment of Peritonsillar Abscess in Children: A Systematic Review. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13237361. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13237361' },
      { t: 'Alpay M, Yüksel Aslier NG, Danişman MA et al. Comparative Clinical Outcomes of Needle Aspiration and Incision & Drainage in Peritonsillar Abscess. Journal of Clinical Medicine. 2026. https://doi.org/10.3390/jcm15062347. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm15062347' }
    ],
    must: ['Which score is used for a sore throat'],
    gaps: [
      { t: 'How long symptoms last' },
      { t: 'Easing symptoms at home' },
      { t: 'When to see a GP' }
    ]
  },
  // built:Tonsillitis:end
  // built:Septic arthritis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Septic arthritis': {
    shape: 'emergency',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers how germs get into a joint, who is at higher risk, symptoms, hospital treatment, finishing antibiotics, recovery and artificial joints. The gaps list when to get urgent help and how long the hospital stay is (held by the figures check).',
    idea: 'Septic arthritis is a serious joint infection that should be treated as soon as possible, and untreated it can become more serious; it happens when germs get into a joint.',
    steps: [
      { h: 'Germs in a joint', section: 'Pathophysiology', rows: [2, 11, 12], pts: [
        'Septic arthritis is a serious joint infection that should be treated as soon as possible; with treatment a full recovery is possible, but untreated it can become more serious [NHS]',
        'Septic arthritis happens when germs get into a joint, through an injury or accident to the joint, spread from elsewhere in the body via the blood, or as a complication of joint surgery [NHS]',
        { t: 'Higher risk of septic arthritis: rheumatoid arthritis, a weakened immune system, recent joint surgery, an artificial joint, diabetes, gonorrhoea, or injecting drugs such as heroin. [NHS]', full: 'People at higher risk of septic arthritis include those with rheumatoid arthritis, a weakened immune system, recent joint surgery, an artificial joint, diabetes or gonorrhoea, and people who inject drugs such as heroin' }] },
      { h: 'A hot, painful joint', section: 'Presentation', rows: [3, 4, 33, 39], pts: [
        { t: 'Septic arthritis: sudden severe joint pain, being unable to move or bear weight on it, hot, swollen or red skin over it, and a high temperature, though not everyone has one. [NHS]', full: 'The main symptoms of septic arthritis are sudden severe joint pain, being unable to move or bear weight on the joint, hot, swollen or red skin over it (redness may be harder to see on black or brown skin), and a high temperature, though not everyone has one' },
        'Symptoms of septic arthritis usually develop quickly over a few days and need checking straight away [NHS]',
        { t: 'Septic arthritis should always be suspected in a young child with a newly painful joint, especially with local signs of inflammation and raised inflammatory markers [Giani 2022]', uk: 0 }],
        more: [
        'A child should be taken to A&E or have 999 called for them if they have sudden pain in the hip, knee or thigh, cannot put any weight on their leg, or feel generally unwell with a high temperature [NHS]'] },
      { h: 'Can blood tests settle it?', section: 'Investigations', rows: [17, 18, 20, 21, 22, 26, 34], pts: [
        { t: 'Suspected septic arthritis of a native joint (SANJO), without signs of sepsis: sample the joint fluid before empirical antibiotics, to avoid a false negative culture. Identifying bacteria is the most important test on it. [Ravn 2023]', full: 'When septic arthritis of a native joint (SANJO) is suspected in someone without signs of sepsis, joint fluid should be sampled before empirical antibiotics are started, to avoid a false negative culture; identifying bacteria is the most important test on the fluid', uk: 0 },
        'Blood tests, including C-reactive protein (CRP), cannot confirm or exclude septic arthritis of a native joint (SANJO), so a normal CRP does not rule it out [Ravn 2023]',
        'Crystals in the joint fluid do not rule out septic arthritis of a native joint (SANJO); gout and pseudogout may also raise the joint white cell count [Ravn 2023]',
        { t: 'When crystal arthritis and septic arthritis may be present together, empirical treatment for septic arthritis is needed to avoid destruction of the joint [Wu 2024]', uk: 0 },
        { t: 'X-rays may show a joint effusion and soft tissue swelling, but are not specific and should not be used to diagnose native joint septic arthritis (NJSA) [Wu 2024]', uk: 0 },
        { t: 'Too little joint fluid for every test in a suspected native joint infection? Test for bacteria first, then white cell count with the percentage of neutrophils, then crystals. [Ravn 2023]', full: 'Synovial fluid in suspected septic arthritis of a native joint (SANJO) should be tested for bacteria, then white cell count with the percentage of neutrophils, then crystals, in that order of priority if there is too little fluid for all of them', uk: 0 }],
        more: [
        'In children, ultrasound cannot tell apart septic arthritis and transient synovitis [Khan 2024]'] },
      { h: 'Treatment in hospital', section: 'Management', rows: [6, 8, 19, 28, 30, 42], pts: [
        { t: 'Septic arthritis is an orthopaedic emergency that can end badly if it is not assessed and treated properly [Khan 2024]', uk: "open" },
        { t: 'With sepsis or septic shock, empirical antibiotics must be started as soon as possible. Otherwise they are suggested after joint fluid and blood cultures have been taken. [Ravn 2023]', full: 'Antibiotic treatment for suspected septic arthritis of a native joint (SANJO) is suggested to be started after aspiration of synovial fluid for laboratory analysis and obtaining blood cultures; in cases with sepsis or septic shock, empirical antibiotic treatment must be started as soon as possible according to institutional sepsis guidelines', uk: 0 },
        { t: 'People with septic arthritis are usually admitted to hospital; treatment may include antibiotics into a vein, joint fluid drainage, and antibiotic tablets for several weeks after discharge. [NHS]', full: 'People with septic arthritis are usually admitted to hospital for treatment that may include antibiotics into a vein, drainage of fluid from the joint, and antibiotic tablets for several weeks after discharge' },
        'Antibiotic tablets for septic arthritis should be taken for as long as instructed even if the person feels better, because stopping too soon could let the infection come back [NHS]',
        { t: 'Changing to antibiotics by mouth in septic arthritis of a native joint (SANJO) needs a good clinical response and a falling CRP first [Ravn 2023]', uk: 0 },
        { t: 'Arthroscopic washout is recommended, particularly in larger joints. Open surgery could be considered if there are synovial adhesions or cartilage or bone damage. [Ravn 2023]', full: 'Arthroscopic washout is recommended for septic arthritis of a native joint (SANJO), particularly in larger joints; open surgery could be considered if there are synovial adhesions or cartilage or bone damage', uk: 0 }] },
      { h: 'Afterwards', rows: [9, 10], pts: [
        'After septic arthritis, a person may be referred to a physiotherapist to get the joint moving again and help prevent long-term stiffness [NHS]',
        'When septic arthritis affects an artificial joint, such as a knee or hip replacement, the joint may need removing, and may be replaced with a new one once the infection has been treated [NHS]'],
        read_more: [{ t: 'NHS: Septic arthritis', url: 'https://www.nhs.uk/conditions/septic-arthritis/' }] }
    ],
    remember: [
      'Septic arthritis is a serious joint infection that should be treated as soon as possible.',
      'Symptoms of septic arthritis usually develop quickly over a few days and need checking straight away.',
      'Antibiotic tablets for septic arthritis should be taken for as long as instructed even if the person feels better, because stopping too soon could let the infection come back.'
    ],
    sources: [
      { t: 'Septic arthritis, www.nhs.uk (updated 2026-09-03). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/septic-arthritis/' },
      { t: 'Giani T, Cimaz R. Septic Arthritis and Related Conditions. Children. 2022. https://doi.org/10.3390/children9050751. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/children9050751' },
      { t: 'Limping in children, www.nhs.uk (updated 2025-01-23). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/limp-in-children/' },
      { t: 'Ravn C, Neyt J, Benito N et al. Guideline for management of septic arthritis in native joints (SANJO). Journal of Bone and Joint Infection. 2023. https://doi.org/10.5194/jbji-8-29-2023. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.5194/jbji-8-29-2023' },
      { t: 'Wu KA, Kugelman DN, Seidelman JL et al. Native Joint Septic Arthritis. Antibiotics. 2024. https://doi.org/10.3390/antibiotics13070596. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/antibiotics13070596' },
      { t: 'Khan A, Elsheikh AM, Alansari K. Etiology of septic arthritis in children of Qatar. Journal of the American College of Emergency Physicians Open. 2024. https://doi.org/10.1002/emp2.13313. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1002/emp2.13313' }
    ],
    must: ['When to get emergency help for a hot, swollen joint'],
    gaps: [
      { t: 'When to get urgent help' },
      { t: 'How long the hospital stay is' }
    ]
  },
  // built:Septic arthritis:end
  // built:Cataracts:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Cataracts': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what a cataract is, symptoms, seeing an optician, deciding on surgery, the operation, recovery, complications and driving. The gaps list risk factors, how long the operation takes and eye drops afterwards (held by the figures check), and warning signs after surgery (not yet agreed).',
    idea: 'Cataract is clouding of the eye\'s lens that causes blurred vision and sight loss; only surgery removes cataracts, and surgery improves vision in most people.',
    steps: [
      { h: 'A cloudy lens', section: 'Pathophysiology', rows: [2, 3], pts: [
        'Cataract is clouding of the eye\'s lens that causes blurred vision and sight loss, usually affects older adults and can be treated surgically [NHS]',
        { t: 'Cataract symptoms usually develop slowly, often in both eyes: blurry sight, poor night vision, difficulty reading or watching TV, light or glare sensitivity, double images, halos around lights, faded colours, and possibly more frequent glasses changes. [NHS]', full: 'Cataract symptoms usually develop slowly and often affect both eyes, possibly differently. They include blurry sight, poor night vision, difficulty reading or watching television, light or glare sensitivity, seeing two images of one object, halos around lights, faded colours especially blue, and possibly more frequent spectacle prescription changes' }] },
      { h: 'Seeing an optician', section: 'Investigations', rows: [4, 11], pts: [
        'People who have cataract symptoms should see an optician, who refers suspected cases to an eye specialist for further testing or treatment [NHS]',
        'Before cataract surgery, a specialist examines and measures the eye, and contact lens wearers may need to leave their lenses out for a few days beforehand [NHS]'] },
      { h: 'Deciding on surgery', section: 'Management', rows: [6, 8, 10, 24], pts: [
        { t: 'Cataracts usually need no immediate treatment but worsen over time; surgery is needed if the patient wants better vision, and the choice may depend on the impact on daily life and whether one or both eyes are affected. [NHS]', full: 'Cataracts usually need no immediate treatment but worsen over time and need surgery if the patient wants improved vision. The GP or eye specialist discusses the choice, which may depend on the impact on daily life and whether one or both eyes are affected' },
        { t: 'Only surgery removes cataracts. Children usually have surgery as soon as possible; adults may not need it immediately, but it may be recommended when daily life is affected. [NHS]', full: 'Cataract surgery improves vision by treating clouding of the lens, which can cause blur and sight loss, mainly in older adults but also in children. Only surgery removes cataracts. Children usually have surgery as soon as possible to support visual development; adults may not need it immediately, but it may be recommended when daily life is affected' },
        { t: 'Cataracts eventually cause sight loss without treatment; stronger spectacles and brighter reading light may help for a while, and surgery improves vision in most people. [NHS]', full: 'Cataracts eventually cause sight loss without treatment. Stronger spectacles and brighter reading light may help temporarily. Surgery improves vision in most people, recovery is quick and serious complications are rare' },
        'Untreated dense congenital cataract leads to irreversible neurophysiological changes and sensory deprivation amblyopia, commonly with nystagmus and strabismus [Self 2020]'] },
      { h: 'The operation and after', section: 'Management', rows: [7, 14, 39], pts: [
        'Cataract surgery uses local anaesthesia so the patient is awake and feels no pain. An artificial lens replaces the cloudy one and the patient should go home the same day [NHS]',
        { t: 'After cataract surgery there may be blurred vision for a few hours, eye pain for a few days, a night shield while healing, days before vision improves, and tiredness; distance or reading glasses may still be needed. [NHS]', full: 'After cataract surgery, patients may have a few hours of blurred vision from dilating drops, eye pain for a few days, a need for a night shield while healing, and several days before improved vision. They may feel more tired but start to feel normal after a few days, and may still need distance or reading glasses with a changed prescription' },
        { t: 'After cataract surgery, endophthalmitis is suspected when inflammation inside the eye increases: reduced visual acuity, increasing pain, a red eye, anterior chamber flare, hypopyon and vitreous infiltration. [Lind 2021]', full: 'After cataract surgery, suspected endophthalmitis is defined by increasing inflammation inside the eye, based on reduced visual acuity, increasing pain, a red eye, more flare in the anterior chamber, hypopyon and infiltration of the vitreous' }] },
      { h: 'Complications', section: 'Complications', rows: [15, 16, 17, 29], bridge: 'Cataract surgery is usually successful and serious complications are rare.', pts: [
        { t: 'Serious cataract surgery complications are rare but can include cloudy or blurred sight, dark shadows or light areas, retinal detachment, infection, bleeding, inflammation or a displaced lens. [NHS]', full: 'Cataract surgery is usually successful and serious complications are rare, but complications can occur during or after surgery and some need further surgery. The surgeon discusses them beforehand. They can include cloudy or blurred sight, dark shadows or light areas, retinal detachment, infection, bleeding, inflammation or displacement of the new lens' },
        'Most cataract surgery complications are likely to occur immediately after surgery, but vision sometimes clouds months or years later due to possible posterior capsule opacification [NHS]',
        { t: 'Nd:YAG laser remains the main treatment for opacification of the anterior or posterior lens capsule after cataract surgery [Luo 2026]', uk: 0 },
        { t: 'After surgery, floaters that appear or multiply suddenly, flashes, a dark curtain or shadow, or sudden blurring could indicate retinal detachment. The NHS advises contacting NHS 111. [NHS]', full: 'After cataract surgery, the NHS advises NHS 111 help if floaters appear or multiply suddenly, flashes occur, a dark curtain or shadow moves across vision, or sight suddenly blurs, as these could indicate retinal detachment' }] },
      { h: 'Driving', rows: [9], pts: [
        'People with cataracts may still drive if vision is good enough, but must tell the DVLA if it fails the minimum driving standards. Ask an optician if uncertain [NHS]'],
        read_more: [{ t: 'NHS: Cataracts', url: 'https://www.nhs.uk/conditions/cataracts/' }] },
      { h: 'A white pupil in a child', section: 'Presentation', rows: [26, 35], pts: [
        'The main symptom of retinoblastoma is a white glow or white reflection in the centre of the eye (pupil) [NHS]',
        { t: 'Infants with possible congenital cataract should be referred urgently to specialists. Surgery for visually significant cataract is best in the first few weeks of life, and visual outcomes decline rapidly after that (more in the full wording). [Self 2020]', full: 'Infants identified with possible congenital cataract (CC) by non-specialist screening procedures should be referred urgently to specialists to confirm diagnosis, as surgery for visually significant cataract is best performed in the first few weeks of life and visual outcomes decline rapidly thereafter; subsequent referral to a specialist paediatric cataract service should be considered similarly urgent', uk: 0 }] }
    ],
    remember: [
      'Cataract is clouding of the eye\'s lens that causes blurred vision and sight loss.',
      'Only surgery removes cataracts.',
      'People with cataracts must tell the DVLA if their vision fails the minimum driving standards.'
    ],
    sources: [
      { t: 'Cataracts in adults, www.nhs.uk (updated 2025-03-12). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/cataracts/' },
      { t: 'Cataract surgery, www.nhs.uk (updated 2025-03-06). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/cataract-surgery/' },
      { t: 'Self JE, Taylor R, Solebo AL et al. Cataract management in children: a review of the literature and current practice across five large UK centres. Eye. 2020. https://doi.org/10.1038/s41433-020-1115-6. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41433-020-1115-6' },
      { t: 'Lind C, Olsen K, Angelsen NK et al. Clinical course, treatment and visual outcome of an outbreak of Burkholderia contaminans endophthalmitis following cataract surgery. Journal of Ophthalmic Inflammation and Infection. 2021. https://doi.org/10.1186/s12348-021-00242-6. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s12348-021-00242-6' },
      { t: 'Luo Q, Yang L, Guan X et al. Lens capsule-related complications in cataract phacoemulsification: Advances in pathophysiology and clinical management. Advances in Ophthalmology Practice and Research. 2026. https://doi.org/10.1016/j.aopr.2026.05.002. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1016/j.aopr.2026.05.002' },
      { t: 'Symptoms of retinoblastoma, www.nhs.uk (updated 2026-09-16). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/retinoblastoma/symptoms/' }
    ],
    must: ['Stopping driving when sight falls below the standard', 'A white pupil in a child'],
    gaps: [
      { t: 'Risk factors' },
      { t: 'How long the operation takes' },
      { t: 'Eye drops after surgery' }
    ]
  },
  // built:Cataracts:end
  // built:Bipolar disorder:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Bipolar disorder': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what bipolar disorder is, high and low moods, diagnosis, treatment, staying safe and what raises the chance of it. The gaps list bipolar I and II, lithium and its monitoring, and rapid cycling.',
    idea: 'Bipolar disorder is a mental health condition with extreme changes in mood, which medicines and talking therapy can help manage.',
    steps: [
      { h: 'Highs, lows and stable times', section: 'Pathophysiology', rows: [2, 3], pts: [
        'Bipolar disorder is a mental health condition with extreme changes in mood, which medicines and talking therapy can help manage [NHS]',
        { t: 'The main symptom is extreme mood change: times of high mood (mania or hypomania), feeling very happy or energetic, or low mood (depression), feeling sad, tired or hopeless. [NHS]', full: 'The main symptom of bipolar disorder is extreme mood change, with times of either high mood (mania or hypomania), such as feeling very happy, excited or energetic, or low mood (depression), such as feeling sad, tired or hopeless' }] },
      { h: 'High mood', section: 'Presentation', rows: [5, 6, 7], pts: [
        'A high mood in bipolar disorder is called mania when severe and hypomania when mild [NHS]',
        { t: 'High mood can bring feeling very happy, excited, irritable or aggressive, lots of energy, restlessness or little need for sleep, racing thoughts or poor concentration, fast speech that may not make sense, and a high sex drive. [NHS]', full: 'Symptoms of high mood in bipolar disorder include feeling very happy and excited or very irritable or aggressive, lots of energy, restlessness or little need for sleep, racing thoughts or poor concentration, fast or excessive speech that may not make sense, and a high sex drive' },
        { t: 'It can also bring overconfidence, impulsive spending, rude or unusual behaviour, and hallucinations, delusions or paranoia. [NHS]', full: 'Other high mood symptoms in bipolar disorder include feeling overconfident or adventurous, impulsive or extravagant behaviour such as spending lots of money, saying or doing things that are rude, inappropriate or not usual for the person, and hallucinations, delusions or paranoia' }] },
      { h: 'Low mood', section: 'Presentation', rows: [8, 9], pts: [
        { t: 'Low mood can bring sadness, loss of interest, low energy, sleeping badly or a lot, eating too much or too little, and low confidence. [NHS]', full: 'Symptoms of low mood in bipolar disorder include feeling sad or upset, loss of interest in things usually enjoyed, low energy or great tiredness, sleeping badly or a lot, eating too much or too little, and low confidence' },
        { t: 'It can also bring feeling worthless or hopeless, poor concentration, avoiding people, and suicidal thoughts or thoughts of self-harm. [NHS]', full: 'Other symptoms of low mood in bipolar disorder include feeling worthless or hopeless, poor concentration, avoiding seeing or spending time with other people, and suicidal thoughts or thoughts of self-harm' }] },
      { h: 'Getting a diagnosis', section: 'Investigations', rows: [11, 12, 44], pts: [
        { t: 'A GP who thinks it may be bipolar disorder refers to a psychiatrist, who asks about moods, behaviour, health and family history. [NHS]', full: 'A person a GP thinks may have bipolar disorder or another mental health condition will be referred to a mental health specialist (psychiatrist), who will ask about things like their moods, behaviour, health and family history' },
        'Bipolar disorder can take time to diagnose, because it affects everyone differently and its symptoms are similar to other mental health conditions [NHS]',
        { t: 'One manic episode is enough to diagnose bipolar I disorder, whereas bipolar II disorder needs at least one hypomanic episode and one major depressive episode [KATO 2021]', uk: 0 }] },
      { h: 'Treatment and staying well', section: 'Management', rows: [13, 14, 15, 16, 17, 18, 19, 22], pts: [
        'Lithium remains the first-choice medicine for preventing recurrences of manic and depressive episodes in bipolar disorder [Ferensztajn-Rochowiak 2023]',
        'Bipolar disorder cannot be cured, but a mental health specialist will agree a treatment plan, which may include mood-stabilising medicines and talking therapy such as CBT [NHS]',
        { t: 'If doctors worry a person is at risk of self-harm, suicide or harming someone else, they may need a hospital stay or home support from a crisis team. [NHS]', full: 'When doctors are worried that a person with bipolar disorder is at risk of self-harm, suicide or harming someone else, the person may need a hospital stay or support at home from a crisis team' },
        'People with bipolar disorder should not stop their medicine unless a doctor says so, even if they feel better [NHS]',
        'Some medicines for bipolar disorder are not safe in pregnancy, so anyone pregnant or planning a pregnancy should talk to their doctor [NHS]'],
        more: [
        'Some medicines for bipolar disorder need to be taken all the time while others are taken only when symptoms worsen, and side effects vary with the medicine and the person [NHS]',
        { t: 'To keep moods stable, avoid recreational drugs, smoking, too much alcohol or caffeine, shift work or very long hours, and night flights or crossing time zones if possible. [NHS]', full: 'To help keep moods stable, people with bipolar disorder are advised not to take recreational drugs, smoke, drink too much alcohol or drink lots of caffeinated drinks such as coffee, tea or cola; not to do shift work or work very long hours if they can avoid it; and not to fly at night or across time zones if they can avoid it' },
        'People with bipolar disorder benefit from knowing what triggers their high and low moods, such as stress, too little sleep or being too busy [NHS]'] },
      { h: 'Lithium toxicity', section: 'Management', rows: [24, 25, 49, 50], pts: [
        { t: 'On lithium with diarrhoea and feeling sick, blurred vision, drowsiness, confusion or blackouts, shaking, muscle twitches or jerks, or trouble speaking: 999 or A&E now, and stop the lithium straight away. [NHS]', full: 'Stomach ache with nausea and diarrhoea, blurred vision, great thirst with passing a lot of urine or losing control of urine or faeces, feeling lightheaded or drowsy, confusion and blackouts, shaking, muscle weakness, or muscle twitches, jerks or spasms in the face, tongue, eyes or neck, or difficulty speaking, in someone taking lithium, need 999 or A&E now, and lithium stopped straight away, because these are signs of lithium toxicity, which is an emergency' },
        { t: 'Lithium intoxication: confusion, gross tremor (a fine tremor is a typical side effect at therapeutic levels), ataxia, falls, convulsions, and gut symptoms such as vomiting and diarrhoea. [Volkmann 2020]', full: 'Lithium intoxication is characterised by confusion, gross tremor (unlike the fine tremor that is a typical side effect at therapeutic levels), ataxia, falls, convulsions, and gut symptoms such as vomiting and diarrhoea' },
        'Lithium poisoning can be caused by overdosing, whether intentional or accidental, dehydration, infection with fever, and the addition of other drugs [Ferensztajn-Rochowiak 2023]',
        'In suspected lithium toxicity, lithium should be stopped straight away and medical help sought [NHS]'] },
      { h: 'What can go wrong with the medicines?', section: 'Management', rows: [26, 37, 39, 51, 52], pts: [
        { t: 'When a person or their doctor decides to stop lithium, it must be reduced gradually over weeks or months. If it is stopped suddenly, the symptoms are likely to come back. [NHS]', full: 'When a person or their doctor decides to stop lithium, it must be reduced gradually over a number of weeks or months; if it is stopped suddenly, the symptoms of the condition are likely to come back' },
        { t: 'NSAIDs decrease lithium clearance by causing lithium to be reabsorbed in the distal nephron; aspirin does not have this effect [Ferensztajn-Rochowiak 2023]', uk: 0 },
        { t: 'Some medicines may not mix well with lithium, including NSAIDs such as ibuprofen, diuretics such as furosemide, and medicines for high blood pressure such as lisinopril or losartan. [NHS]', full: 'Some medicines may not mix well with lithium, including non-steroidal anti-inflammatory drugs (NSAIDs) such as ibuprofen, medicines that make you pee more (diuretics) such as furosemide, and medicines used to treat high blood pressure such as lisinopril or losartan' },
        'Valproate must not be prescribed to any woman or girl able to have children unless the conditions of the Pregnancy Prevention Programme are followed [GOV.UK]',
        { t: 'Antidepressants may worsen the course of bipolar disorder in patients with mixed symptoms or rapid cycling, by raising the risk of switching mood or losing effect after repeated use. [Volkmann 2020]', full: 'Antidepressants may worsen the course of bipolar disorder in patients with mixed symptoms or rapid cycling, by increasing the risk of switching mood or through loss of effect after repeated exposure', uk: 0 }] },
      { h: 'What raises the chance', section: 'Pathophysiology', rows: [20, 21], pts: [
        'The exact cause of bipolar disorder is not known, but it is more likely in someone whose parent, brother or sister has it [NHS]',
        { t: 'Things that can raise the chance include childhood trauma or abuse, stressful events, drugs such as cannabis or cocaine, and the parasite Toxoplasma gondii. [NHS]', full: 'Things that can raise the chance of bipolar disorder include childhood trauma or abuse, a stressful event such as relationship problems, abuse, the death of someone close or money problems, recreational drugs such as cannabis or cocaine, and the parasite Toxoplasma gondii' }],
        read_more: [{ t: 'NHS: Bipolar disorder', url: 'https://www.nhs.uk/mental-health/conditions/bipolar-disorder/' }] }
    ],
    remember: [
      'A high mood is mania when severe and hypomania when mild.',
      'Do not stop medicine without a doctor, even when feeling better.'
    ],
    sources: [
      { t: 'Bipolar disorder, www.nhs.uk (updated 2024-10-28). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/bipolar-disorder/' },
      { t: 'KATO T. Bipolar Disorder: From Pathophysiology to Treatment. Juntendo Medical Journal. 2021. https://doi.org/10.14789/jmj.JMJ21-0026-R. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.14789/jmj.JMJ21-0026-R' },
      { t: 'Ferensztajn-Rochowiak E, Rybakowski JK. Long-Term Lithium Therapy: Side Effects and Interactions. Pharmaceuticals. 2023. https://doi.org/10.3390/ph16010074. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ph16010074' },
      { t: 'Common questions about lithium - Brand names: Priadel, Camcolit, Liskonum, Li-Liquid, www.nhs.uk (updated 2023-08-09). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/medicines/lithium/common-questions-about-lithium/' },
      { t: 'Volkmann C, Bschor T, Köhler S. Lithium Treatment Over the Lifespan in Bipolar Disorders. Frontiers in Psychiatry. 2020. https://doi.org/10.3389/fpsyt.2020.00377. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fpsyt.2020.00377' },
      { t: 'Lithium - Common brands: Priadel, www.nhs.uk (updated 2026-12-02). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/medicines/lithium/how-and-when-to-take-lithium/' },
      { t: 'Valproate – reproductive risks, www.gov.uk (updated 2025-09-23). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/guidance/valproate-reproductive-risks' }
    ],
    must: ['Mania and risk to self or others: urgent assessment', 'Which medicines treat mania first'],
    gaps: [
      { t: 'Lithium monitoring' }
    ]
  },
  // built:Bipolar disorder:end
  // built:Kidney stones:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Kidney stones': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what kidney stones are, why they form, symptoms, when to get help, treatment and why they come back. The gaps list stone types, imaging choice, and when stones are too big to pass.',
    idea: 'Kidney stones are hard lumps formed from a build-up of chemicals in urine; small ones may pass in urine without being noticed, and larger ones may require a hospital procedure or surgery to break them up or remove them.',
    steps: [
      { h: 'Hard lumps from urine chemicals', section: 'Pathophysiology', rows: [2, 3, 11, 12], pts: [
        'Kidney stones are hard lumps that form in the kidneys [NHS]',
        'A build-up of chemicals found in urine is usually the cause of kidney stones and can form hard lumps in the kidneys [NHS]',
        'People who do not drink enough water to stay hydrated are more likely to develop kidney stones [NHS]',
        'Small kidney stones are common and unlikely to cause symptoms, and may pass in urine without being noticed [NHS]'] },
      { h: 'The pain', section: 'Presentation', rows: [4, 6, 33, 34], bridge: 'Kidney stone pain usually starts in the side of the abdomen or lower back.', pts: [
        { t: 'The pain usually starts in the side or lower back, may spread to the groin, testicles or around the vaginal opening, and may come and go. [NHS]', full: 'Kidney stone pain usually starts in the side of the abdomen or lower back, may spread to the groin, testicles or area around the vaginal opening, and may fluctuate between severe and milder pain or no pain' },
        'A person with symptomatic kidney stones should seek urgent medical help [NHS]',
        'An iliac artery aneurysm, which typically presents together with an abdominal aortic aneurysm, commonly mimics renal colic, and can present with hydronephrosis even without kidney stones [Bouwsema 2022]',
        'Renal colic is a possible red herring in someone with a symptomatic abdominal aortic aneurysm, so the aneurysm can be underdiagnosed [Seu 2025]'] },
      { h: 'Treatment', section: 'Management', rows: [10, 22, 26], pts: [
        { t: 'In sepsis from an infected system obstructed by urinary stones, urgent decompression with a nephrostomy or ureteric stent is strongly recommended. Definitive stone treatment is delayed until the sepsis has resolved. [Akram 2024]', full: 'In sepsis from an infected system obstructed by urinary stones, urgent decompression with a nephrostomy or ureteric stent is strongly recommended, and definitive stone treatment is delayed until the sepsis has resolved', uk: 0 },
        'Larger kidney stones may require a hospital procedure or surgery to break them up or remove them [NHS]',
        { t: 'Percutaneous nephrolithotomy is the first-line procedure for most large kidney stones [Akram 2024]', uk: 0 }] },
      { h: 'Coming back', section: 'Complications', rows: [13], bridge: 'Stones can recur.', pts: [
        { t: 'Stones can recur, especially with a high-protein, low-fibre diet, being inactive, frequent urine infections, a close relative with stones, or previous stones. [NHS]', full: 'Kidney stones can recur and are more likely to keep recurring in people who eat a high-protein, low-fibre diet, are inactive or bed-bound, often have kidney or urine infections, have a close relative who gets them, or have had them before' }],
        read_more: [{ t: 'NHS: Kidney stones', url: 'https://www.nhs.uk/conditions/kidney-stones/' }] }
    ],
    remember: [
      'Kidney stones form from a build-up of chemicals in urine; not drinking enough makes them more likely.',
      'The pain starts in the side or lower back and may spread to the groin.',
      'Larger stones may need a hospital procedure to break them up or remove them.'
    ],
    sources: [
      { t: 'Kidney stones, www.nhs.uk (updated 2026-09-17). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/kidney-stones/' },
      { t: 'Bouwsema M, Bell C. Hickam’s Dictum Incarnate: A Case of Simultaneous Left-Sided Urolithiasis and Ruptured Iliac Artery Aneurysm. POCUS Journal. 2022. https://doi.org/10.24908/pocus.v7i1.15020. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.24908/pocus.v7i1.15020' },
      { t: 'Seu R, Gartenberg A, Mirsky R et al. Point of Care Ultrasound (POCUS) Used to Rapidly Diagnose Both Renal Colic and a Symptomatic Abdominal Aortic Aneurysm in an Elderly Man with Left Flank Pain. POCUS Journal. 2025. https://doi.org/10.24908/pocusj.v10i01.18461. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.24908/pocusj.v10i01.18461' },
      { t: 'Akram M, Jahrreiss V, Skolarikos A et al. Urological Guidelines for Kidney Stones: Overview and Comprehensive Update. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13041114. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13041114' }
    ],
    must: ['An infected, blocked kidney: telling it apart and what to do', 'Look-alikes, including a ruptured aneurysm', 'Which scan is used to find a stone', 'Pain relief in renal colic'],
    gaps: [
      { t: 'Stone types' },
      { t: 'Which scan is used' },
      { t: 'Home treatment and tests (not yet agreed)' }
    ]
  },
  // built:Kidney stones:end
  // built:Acute kidney injury:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Acute kidney injury': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers where the problem is, spotting it, stopping harm, fluids and diuretics, high potassium, dialysis, and what follows. The gaps list what the agreed statements leave out.',
    idea: 'Acute kidney injury (AKI) is a sudden decline in how well the kidneys work. Its causes are grouped as prerenal, intrarenal and postrenal: before, inside or after the kidney.',
    steps: [
      { h: 'Before, inside or after the kidney?', section: 'Pathophysiology', rows: [3, 19, 20, 21, 25, 26, 27, 28, 29, 31, 32, 45, 46], pts: [
        'Causes of acute kidney injury (AKI) are grouped as prerenal, intrarenal and postrenal [Turgut 2023]',
        'In prerenal AKI, the kidney first compensates for reduced perfusion, but if low perfusion is sustained it can cause ischaemia, cell death and organ damage [Turgut 2023]',
        { t: 'Diuretics, ACE inhibitors and angiotensin receptor blockers are associated with AKI because they can reduce circulating volume, blood flow to the kidneys or filtration [Turgut 2023]', uk: 0 },
        { t: 'Acute interstitial nephritis is most often caused by medicines, most commonly proton pump inhibitors, NSAIDs, penicillins and cephalosporins. [Turgut 2023]', full: 'Acute interstitial nephritis, a common finding in drug-induced AKI, is most often caused by medicines, most commonly proton pump inhibitors, NSAIDs, penicillins and cephalosporins' },
        'Acute glomerulonephritis, which shows as protein and blood in the urine with high blood pressure (a nephritic pattern), frequently causes acute kidney injury (AKI) [Turgut 2023]'],
        more: [
        { t: 'It can come from problems inside or outside the kidneys: sepsis, dehydration, low blood pressure or blood loss, obstruction such as stones, long-term conditions, some medicines and scan contrast. [NHS]', full: 'Acute kidney injury can result from problems inside or outside the kidneys, including infection or sepsis, dehydration, low blood pressure or blood loss, swelling or obstruction from conditions such as stones, prostatitis, tumours or vasculitis, long-term kidney, heart or liver conditions, long-term use of some medicines such as ACE inhibitors, NSAIDs or diuretics, and contrast sometimes injected for scans such as CT or angiography' },
        { t: 'In rhabdomyolysis, myoglobin and other substances from muscle can cause AKI by blocking and damaging tubules, inflammation and narrowing of renal blood vessels. [Turgut 2023]', full: 'In rhabdomyolysis, myoglobin and other substances released from muscle can be filtered by the glomeruli and cause AKI through blockage and damage of the tubules, inflammation and narrowing of renal blood vessels' },
        'Drug-induced acute interstitial nephritis, a form of drug-induced AKI, is produced by an unpredictable delayed hypersensitivity reaction [Turgut 2023]',
        { t: 'Obstruction only causes AKI if it blocks both ureters, the ureter of a single working kidney, or below the bladder. If one side is blocked, creatinine usually stays normal. [Turgut 2023]', full: 'For AKI to develop from obstruction, bilateral ureter obstruction or unilateral obstruction in a single functioning kidney or obstruction below the bladder must occur; in patients with unilateral obstruction, serum creatinine levels usually remain normal' },
        'Sepsis and acute kidney injury have a bidirectional relationship, although the mechanisms remain unclear and warrant comprehensive updated review [Chang 2022]'],
        table: { cap: 'Where the problem is', head: ['Place', 'Example'], rows: [
          ['Blood supply (prerenal)', 'Volume depletion, poor heart or lung function, or disease of the renal arteries'],
          ['Inside the kidney', 'Acute tubular necrosis, the most common in hospital patients, mainly from poor blood supply, sepsis and toxins'],
          ['Outflow', 'Obstruction at any level. Benign prostatic hyperplasia is the most common cause in older men']], src: 'Turgut 2023', rule: 'Prerenal injury starts with poor blood flow, and obstruction is a problem with outflow.' } },
      { h: 'How would you know?', section: 'Presentation', rows: [5, 6, 7, 8, 9, 10, 18, 33], bridge: 'Many people have no symptoms, so it takes a blood test to show it.', pts: [
        'Many people with acute kidney injury have no symptoms, particularly when the injury is mild [NHS]',
        { t: 'AKI is diagnosed on a blood test: a creatinine above the person\'s usual value indicates worse kidney function. [NHS]', full: 'Acute kidney injury diagnosis uses a blood test for creatinine, a waste product made by muscles and removed by the kidneys. A level above the person\'s usual value indicates worse kidney function' },
        { t: 'Symptoms may include much less urine, marked thirst, nausea or vomiting, swollen feet or legs, tiredness, dizziness, confusion or sleepiness, and breathlessness. [NHS]', full: 'When symptoms of acute kidney injury occur they may include much less urine, marked thirst, nausea or vomiting, swollen feet or legs, tiredness, dizziness, confusion or sleepiness, and breathlessness, particularly when lying down' },
        'A person who thinks they may have acute kidney injury symptoms should seek an urgent GP appointment or help from NHS 111 [NHS]'],
        more: [
        'Even small changes in serum creatinine are associated with higher mortality risk, according to increasing evidence [Fortrie 2019]',
        'A doctor suspecting acute kidney injury may ask for a urine sample and how often the person is urinating, and may check pulse and blood pressure [NHS]',
        'Other tests for possible acute kidney injury may include an ECG (electrocardiogram) and imaging such as an X-ray, CT or ultrasound, depending on the suspected cause of the symptoms [NHS]',
        'Either complete or incomplete urinary obstruction may cause AKI; a complete obstruction causes anuria, but incomplete obstruction may be associated with varying urine volumes from low to normal or polyuria [Turgut 2023]'] },
      { h: 'Hardly any urine: give a diuretic?', section: 'Management', rows: [12, 24, 47, 48, 50], bridge: 'Treatment depends on severity and cause, so low urine output alone does not call for a diuretic.', pts: [
        'In AKI, diuretics should be kept for volume overload and not used to treat low urine output without overload [Tamargo 2024]',
        { t: 'Treatment depends on severity and cause. It may include treating infection, raising blood pressure, stopping a harmful medicine, intravenous fluids, a catheter, or surgery for an obstruction. [NHS]', full: 'Acute kidney injury treatment depends on severity and cause and may require hospital care, medicines to treat infection, raise blood pressure, reduce swelling or calm the immune system, changing or stopping a potentially harmful medicine, intravenous fluids, a flexible bladder catheter to drain urine, or surgery to remove a kidney or bladder obstruction' },
        { t: 'Prerenal AKI, caused by low circulating volume and poor kidney perfusion, is often responsive to fluids, which help maintain kidney perfusion and counteract impaired autoregulation [Tamargo 2024]', uk: 0 },
        { t: 'Excessive fluid resuscitation leads to worse outcomes, including worsening kidney function (possible reasons in the full wording). [Tamargo 2024]', full: 'Excessive fluid resuscitation leads to worse outcomes, including worsening kidney function, possibly through compartment syndrome in the kidney or abdomen, venous congestion, and a mismatch between the kidney\'s oxygen supply and demand', uk: 0 },
        { t: 'In acute kidney injury, nephrotoxic medicines such as NSAIDs and aminoglycosides should be avoided as far as possible, more to limit harm than for any unique benefit [Tamargo 2024]', uk: 0 }] },
      { h: 'What does high potassium do to the ECG?', section: 'Management', rows: [38, 40, 53], pts: [
        { t: 'A normal ECG does not exclude dangerous hyperkalaemia. Conduction abnormalities or slow heart rhythms identify patients who need immediate membrane stabilisation and continuous monitoring. [Brici 2026]', full: 'A normal ECG does not exclude dangerous hyperkalaemia, whereas conduction abnormalities or slow heart rhythms identify patients who need immediate membrane stabilisation and continuous monitoring', uk: 0 },
        'Early ECG signs of high potassium include tall T waves and wide, flat P waves, with the QRS complex lengthening as potassium rises [Kuok 2025]',
        { t: 'The first step, membrane stabilisation with intravenous calcium, is indicated whenever ECG changes are present. It works within minutes without lowering serum potassium. [Brici 2026]', full: 'In the emergency treatment of hyperkalaemia, the first step, membrane stabilisation with intravenous calcium, is indicated whenever ECG changes are present; it antagonises the effect of potassium on the cardiac membrane within minutes without lowering serum potassium', uk: 0 }] },
      { h: 'When do the kidneys need help?', section: 'Management', rows: [11, 13, 36], pts: [
        'Severe acute kidney injury may require dialysis to help clean the blood, usually for just days or weeks until the kidneys recover [NHS]',
        { t: 'In AKI, kidney replacement therapy may be delayed if the person is stable and reversible causes are being managed effectively [Tamargo 2024]', uk: 0 },
        'A person with severe acute kidney injury or an uncertain cause may be referred to a nephrologist or admitted to hospital [NHS]'] },
      { h: 'Is it over when creatinine falls?', section: 'Complications', rows: [14, 15, 16, 17, 37], bridge: 'Many people recover fully within weeks, but some are left with permanent kidney damage.', pts: [
        { t: 'AKI can be life-threatening without treatment, but many people recover fully within weeks. More serious cases can take months, and check-ups after recovery assess kidney function. [NHS]', full: 'Acute kidney injury can be life-threatening without treatment, but many people recover fully within weeks without long-term effects. More serious cases can take months to recover; regular blood tests and check-ups after recovery assess kidney function' },
        'Some people with acute kidney injury develop permanent kidney damage causing chronic kidney disease, more likely after severe injury or in people with other long-term health problems [NHS]',
        'Acute kidney injury is a common complication during hospitalisation associated with a higher risk of chronic kidney disease, end-stage renal disease and death [Fortrie 2019]',
        { t: 'After AKI, close control of high blood pressure, protein in the urine, diabetes and cardiovascular disease seems warranted to preserve kidney function [Fortrie 2019]', uk: 0 }],
        more: [
        { t: 'People with previous AKI can reduce risk by drinking enough, especially in hot weather or with vomiting or diarrhoea, and consulting a doctor before new medicines (more in the full wording). [NHS]', full: 'People with previous acute kidney injury or greater risk because of age or medication can reduce risk by drinking enough to pass pale urine regularly, especially in hot weather or with vomiting or diarrhoea; consulting a doctor before new medicines or supplements; and learning the warning signs and when to seek help, asking a doctor if unsure' }],
        read_more: [{ t: 'NHS: Acute kidney injury', url: 'https://www.nhs.uk/conditions/acute-kidney-injury/' }] }
    ],
    remember: [
      'In AKI, keep diuretics for volume overload and do not use them to treat low urine output without overload.',
      { t: 'A normal ECG does not exclude dangerous hyperkalaemia.', uk: 0 },
      'Many people with acute kidney injury have no symptoms, particularly when the injury is mild.'
    ],
    predict: { q: 'Someone with acute kidney injury has passed very little urine but is not fluid overloaded. Give a diuretic?', opts: ['No, keep diuretics for volume overload', 'Yes, it restarts the kidneys', 'Yes, if the creatinine is still rising'], a: 0, step: 2, why: 'In acute kidney injury, diuretics should be kept for volume overload and not used to treat low urine output without overload.', rows: [24] },
    explain: { q: 'Why can too little blood flow to the kidneys turn into lasting damage?', check: ['Low circulating volume means less blood reaches the kidneys (prerenal injury)', 'At first the kidneys compensate', 'If the low flow goes on, kidney tissue is starved of blood (ischaemia) and cells die'], rows: [22, 26], uk: 0 },
    sources: [
      { t: 'Turgut F, Awad AS, Abdel-Rahman EM. Acute Kidney Injury: Medical Causes and Pathogenesis. Journal of Clinical Medicine. 2023. https://doi.org/10.3390/jcm12010375. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm12010375' },
      { t: 'Acute kidney injury (AKI), www.nhs.uk (updated 2026-03-11). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/acute-kidney-injury/' },
      { t: 'Chang Y, Chou Y, Kan W et al. Sepsis and Acute Kidney Injury: A Review Focusing on the Bidirectional Interplay. International Journal of Molecular Sciences. 2022. https://doi.org/10.3390/ijms23169159. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ijms23169159' },
      { t: 'Fortrie G, de Geus HRH, Betjes MGH. The aftermath of acute kidney injury: a narrative review of long-term mortality and renal function. Critical Care. 2019. https://doi.org/10.1186/s13054-019-2314-z. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13054-019-2314-z' },
      { t: 'Tamargo C, Hanouneh M, Cervantes CE. Treatment of Acute Kidney Injury: A Review of Current Approaches and Emerging Innovations. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13092455. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13092455' },
      { t: 'Brici AC, Murariu MO, Manole A et al. Electrolyte Disturbances in Emergency and Hospital Medicine: Clinical Recognition, Acute Management and Prognostic Value. Diagnostics. 2026. https://doi.org/10.3390/diagnostics16233931. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diagnostics16233931' },
      { t: 'Kuok MCI, Chan WKY. Rhabdomyolysis in Children: A State-of-the-Art Review. Children. 2025. https://doi.org/10.3390/children12040492. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/children12040492' }
    ],
    must: ['High potassium: spotting it and treating it', 'Judging fluid balance before giving fluids', 'Which treatment goes with which cause', 'When an ultrasound scan is needed'],
    gaps: [
      { t: 'The creatinine and urine output numbers that define and stage AKI' },
      { t: 'Scanning for an obstruction, and when to do it' },
      { t: 'The later steps and the doses for treating high potassium' },
      { t: 'When emergency dialysis is needed' },
      { t: 'How much fluid to give' },
      { t: 'Which medicines to pause when unwell' }
    ]
  },
  // built:Acute kidney injury:end
  // built:Addison's disease:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Addison\'s disease': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what Addison\'s disease is, its causes, symptoms, tests, lifelong treatment, sick day rules, adrenal crisis and outlook. The gaps list the hormone levels found, pigmentation mechanism, and secondary adrenal insufficiency.',
    idea: 'In Addison\'s disease the adrenal glands do not make enough hormones, including steroid hormones, most often because the immune system damages them; people with Addison\'s disease usually need to take their medicine every day for life and may need extra medicine when unwell, and adrenal crisis is a medical emergency.',
    steps: [
      { h: 'Glands that stop working', section: 'Pathophysiology', rows: [2, 3, 4, 5], pts: [
        'Addison\'s disease (primary adrenal insufficiency) is a rare condition in which the adrenal glands, small glands above the kidneys, do not work properly [NHS]',
        'In Addison\'s disease, the adrenal glands do not produce enough hormones, including steroid hormones [NHS]',
        'The most common cause of Addison\'s disease is the immune system mistakenly attacking and damaging the adrenal glands, so they cannot produce the hormones the body needs [NHS]',
        { t: 'Other causes include congenital adrenal hyperplasia, infections such as tuberculosis, meningitis, flu, cytomegalovirus and HIV, and surgery to remove the adrenal glands. [NHS]', full: 'Other causes of Addison\'s disease include congenital adrenal hyperplasia, infections that damage the adrenal glands such as tuberculosis, meningitis, flu, cytomegalovirus and HIV, and surgery to remove the adrenal glands' }] },
      { h: 'Symptoms', section: 'Presentation', rows: [6, 7, 8, 47], pts: [
        { t: 'Symptoms include extreme tiredness, patches of darker skin, loss of appetite, weight loss, tummy pain, nausea or vomiting, salt craving and dizziness on standing. [NHS]', full: 'Symptoms of Addison\'s disease include extreme tiredness, areas of skin darker than the surrounding skin (which may be harder to see on brown or black skin), loss of appetite, weight loss, tummy pain, nausea or vomiting, salt craving and dizziness on standing' },
        'In adrenal insufficiency, skin darkening happens only in the primary type, and comes from raised proopiomelanocortin-derived peptides [Lousada 2021]',
        { t: 'Other symptoms include joint pain, muscle weakness and cramps, headache, a slightly raised temperature, thirst, passing urine often, poor concentration, anxiety and depression. [NHS]', full: 'Other symptoms of Addison\'s disease include joint pain, muscle weakness and cramps, headache, a slightly raised temperature, thirst and passing urine often, poor concentration, anxiety and depression' },
        'Many symptoms of Addison\'s disease are the same as the symptoms of other conditions [NHS]'] },
      { h: 'Testing the glands', section: 'Investigations', rows: [9, 27, 29, 48], bridge: 'A GP refers someone who may have Addison\'s disease to a specialist, and tests may include a Synacthen test.', pts: [
        { t: 'The next step in suspected primary adrenal insufficiency is paired measurement of serum cortisol and plasma ACTH [Wolff 2023]', uk: 0 },
        { t: 'A specialist may do a Synacthen test (blood samples before and after a Synacthen injection show how well the adrenals work) and blood tests of hormone levels and thyroid function. [NHS]', full: 'A specialist, after a GP refers someone (or their child) who may have Addison\'s disease, will ask about symptoms, and tests may include a Synacthen test, checking blood samples before and after a Synacthen injection to see how well the adrenal glands work, and blood tests of hormone levels and thyroid function' },
        'Raised potassium and low sodium, signs of low aldosterone, are classically seen in primary adrenal insufficiency, but are uncommon in secondary and tertiary adrenal insufficiency [Shaikh 2023]'],
        more: [
        'In a study of adrenal crisis, most patients with known primary adrenal insufficiency had normal electrolyte levels when admitted, and severe low sodium and high potassium were uncommon [Stokland 2026]'] },
      { h: 'Replace the hormones, for life', section: 'Management', rows: [10, 11, 12, 13, 14], bridge: 'There is no cure, so the missing hormones are replaced.', pts: [
        'Addison\'s disease has no cure, and its main treatment is steroid medicine to replace the missing hormones [NHS]',
        'Medicines for Addison\'s disease may include hydrocortisone, prednisolone and fludrocortisone [NHS]',
        'People with Addison\'s disease usually need to take their medicine every day for life, and it is important not to run out [NHS]',
        'People with Addison\'s disease may need extra medicine when unwell, before surgery or during stressful periods such as exams [NHS]',
        'People taking steroids for Addison\'s disease should carry a steroid emergency card at all times, showing they take steroid medicine that should not be stopped suddenly [NHS]'] },
      { h: 'Adrenal crisis', section: 'Complications', rows: [15, 16, 17, 18, 19, 39, 45], pts: [
        'Adrenal crisis, the most serious complication of Addison\'s disease, is a rapid worsening of symptoms that can be triggered by infection, an accident or injury, or surgery [NHS]',
        { t: 'With signs and symptoms of primary adrenal insufficiency, especially in someone acutely unwell, treatment should not be delayed: delays may be associated with a catastrophic adrenal crisis. [Shaikh 2023]', full: 'In patients with signs and symptoms of primary adrenal insufficiency, especially when they are acutely unwell, treatment should not be delayed, as delays may be associated with a catastrophic adrenal crisis', uk: 0 },
        'Adrenal crisis, the most serious complication of Addison\'s disease, can cause severe dehydration, low blood pressure, seizures, loss of consciousness, stroke and cardiac arrest [NHS]',
        'Adrenal crisis is a medical emergency, usually treated with an injection of steroid medicine; people should be given an emergency kit to inject themselves if needed [NHS]',
        { t: 'Call 999 for sudden worsening, a fast heart rate, feeling very dizzy on standing, severe tummy pain, vomiting, confusion or drowsiness, or loss of consciousness: signs of adrenal crisis. [NHS]', full: 'A person with Addison\'s disease should call 999 if symptoms suddenly worsen or they have a fast heart rate, feel very dizzy or light-headed (particularly on standing), have severe tummy or side pain, muscle weakness, pain or spasms, nausea or vomiting, feel very drowsy, irritable or confused, or lose consciousness: these could be signs of adrenal crisis' },
        'A person with possible adrenal crisis should still call 999 even after giving themselves an emergency steroid injection [NHS]'],
        more: [
        { t: 'Gastroenteritis may be especially dangerous in adrenal insufficiency, because vomiting and diarrhoea undermine the absorption of oral medicine and may worsen dehydration [Bizzarri 2023]', uk: 0 }],
        flow: { cap: 'Possible adrenal crisis', steps: [
          { t: 'Symptoms suddenly worsen' },
          { t: 'Inject emergency steroid if you have the kit' },
          { t: 'Call 999 even after the injection' }], src: 'NHS' } },
      { h: 'Living with it', section: 'Management', rows: [20, 21], bridge: 'With treatment, outlook is good.', pts: [
        'With treatment, people with Addison\'s disease can have a good quality of life and a normal life expectancy [NHS]',
        'Poorly managed Addison\'s disease in pregnancy can cause serious problems, including an increased risk of miscarriage [NHS]'],
        read_more: [{ t: 'NHS: Addison\'s disease', url: 'https://www.nhs.uk/conditions/addisons-disease/' }] }
    ],
    remember: [
      'In Addison\'s disease the adrenal glands do not make enough hormones, most often from immune damage.',
      'Treatment is steroid replacement every day for life, with extra when unwell, and a steroid emergency card.',
      'Adrenal crisis is an emergency: inject steroid and still call 999.'
    ],
    sources: [
      { t: 'Addison\'s disease, www.nhs.uk (updated 2025-09-19). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/addisons-disease/' },
      { t: 'Lousada LM, Mendonca BB, Bachega TASS. Adrenal crisis and mortality rate in adrenal insufficiency and congenital adrenal hyperplasia. Archives of Endocrinology and Metabolism. 2021. https://doi.org/10.20945/2359-3997000000392. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.20945/2359-3997000000392' },
      { t: 'Wolff ASB, Kucuka I, Oftedal BE. Autoimmune primary adrenal insufficiency -current diagnostic approaches and future perspectives. Frontiers in Endocrinology. 2023. https://doi.org/10.3389/fendo.2023.1285901. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fendo.2023.1285901' },
      { t: 'Shaikh S, Nagendra L, Shaikh S et al. Adrenal Failure: An Evidence-Based Diagnostic Approach. Diagnostics. 2023. https://doi.org/10.3390/diagnostics13101812. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diagnostics13101812' },
      { t: 'Stokland AM, Breivik L, Dalen I et al. Risk and outcomes of adrenal crisis in primary adrenal insufficiency: Evidence from a 24‐year nationwide cohort study. Journal of Internal Medicine. 2026. https://doi.org/10.1111/joim.70153. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1111/joim.70153' },
      { t: 'Bizzarri C, Capalbo D, Wasniewska MG et al. Adrenal crisis in infants and young children with adrenal insufficiency: Management and prevention. Frontiers in Endocrinology. 2023. https://doi.org/10.3389/fendo.2023.1133376. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fendo.2023.1133376' }
    ],
    must: ['Hospital treatment of an adrenal crisis', 'Which steroid medicines are used in the UK'],
    gaps: [
      { t: 'Secondary adrenal insufficiency' }
    ]
  },
  // built:Addison's disease:end
  // built:Parkinson's disease:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Parkinson\'s disease': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers why Parkinson\'s happens, its movement and other symptoms, diagnosis, other causes of parkinsonism, medicines, deep brain stimulation and outlook. The gaps list the medicine side effects, on-off fluctuations and who gets it (held by the figures check).',
    idea: 'In Parkinson\'s disease, dopamine-making nerve cells in the substantia nigra are lost, so movement control is disrupted, causing tremor, slowness and stiffness; most people eventually need levodopa, which the brain turns into dopamine.',
    steps: [
      { h: 'Losing dopamine', section: 'Pathophysiology', rows: [2, 3], pts: [
        'In Parkinson\'s disease, parts of the brain undergo progressive damage over many years [NHS]',
        { t: 'Parkinson\'s comes from loss of dopamine-making nerve cells in the substantia nigra; less dopamine disrupts movement control, causing slow and abnormal movements. [NHS]', full: 'Parkinson\'s disease results from loss of dopamine-producing nerve cells in the substantia nigra. Dopamine carries signals between brain and nervous system regions controlling and coordinating movement. Cell damage or death reduces dopamine and disrupts movement control, causing slow and abnormal movements' }] },
      { h: 'Movement symptoms', section: 'Presentation', rows: [5], bridge: 'Parkinson\'s symptoms usually start gradually and mildly.', pts: [
        { t: 'Symptoms start gradually. The main ones (parkinsonism) are a tremor starting in a resting hand or arm, slowness (bradykinesia) with a shuffling walk, and stiffness (rigidity). [NHS]', full: 'Parkinson\'s symptoms usually start gradually and mildly and vary in order and severity; having most or all is unlikely. Main motor features, sometimes called parkinsonism, include tremor usually starting in a resting hand or arm, bradykinesia that can impair daily tasks with a small-step shuffling gait, and rigidity that impairs movement and facial expression and may cause painful dystonia' }] },
      { h: 'Beyond movement', section: 'Presentation', rows: [6], bridge: 'Other Parkinson\'s symptoms can include impaired balance and loss of smell.', pts: [
        { t: 'Other symptoms can include poor balance and falls, loss of smell (sometimes years before), swallowing problems, anxiety or depression, memory problems and dementia. [NHS]', full: 'Other Parkinson\'s symptoms can include impaired balance with falls and injury, loss of smell sometimes years before other symptoms, dysphagia that can cause malnutrition or dehydration, anxiety or depression, mild problems with memory and planning, and dementia with worse memory, personality changes, hallucinations or delusions' }] },
      { h: 'Making the diagnosis', section: 'Investigations', rows: [7, 8, 31], bridge: 'No test for Parkinson\'s disease is conclusive.', pts: [
        { t: 'It is diagnosed from symptoms, history and examination, as no test is conclusive; a neurologist or geriatrician assesses movement, and a SPECT scan may help exclude other causes. [NHS]', full: 'Parkinson\'s disease is diagnosed using symptoms, history and detailed examination, as no test is conclusive. GPs ask about problems and may use simple mental or physical tasks such as walking. Early diagnosis can be difficult when symptoms are mild. Suspected disease is referred, usually to a neurologist or geriatrician who generally assesses movement with exercises. A scan such as SPECT may help exclude other causes in some cases' },
        { t: 'Parkinsonism means tremor, stiffness and slowness; Parkinson\'s is the commonest cause. Others include some antipsychotics, other brain diseases and multiple small strokes. [NHS]', full: 'Parkinsonism describes tremor, rigidity and slowness. Parkinson\'s disease is the most common form. Rarer causes include medicines such as certain antipsychotics, with usual improvement after stopping; progressive supranuclear palsy, multiple system atrophy and corticobasal degeneration; and cerebrovascular disease with multiple small strokes causing brain tissue death' },
        { t: 'A good response to dopaminergic therapy is typical in Parkinson\'s disease. A poor or absent response, and rapid progression, suggest an atypical parkinsonian syndrome, but not which one. [Schröter 2023]', full: 'A good response to dopaminergic therapy is typical in Parkinson\'s disease (PD), whereas a poor or absent response, and rapid progression, suggest an atypical parkinsonian syndrome but not which one' }] },
      { h: 'Replacing dopamine', section: 'Management', rows: [9, 10, 11, 12, 24, 36, 37], pts: [
        { t: 'Most people eventually need levodopa, which brain cells turn into dopamine; it is combined with benserazide or carbidopa so less breaks down in the blood. [NHS]', full: 'Most people eventually need levodopa, converted in brain nerve cells to dopamine that transmits signals for movement and usually improves motor problems. Usually taken as tablets or liquid, it is often combined with benserazide or carbidopa to reduce breakdown in blood before reaching the brain and reduce nausea or vomiting, tiredness and dizziness' },
        { t: 'Medicines help movement symptoms. Three common types are levodopa, dopamine agonists and monoamine oxidase-B inhibitors. [NHS]', full: 'Medicines can improve motor symptoms such as tremor and movement problems but vary in usefulness and short- and long-term effects. Three commonly used types are levodopa, dopamine agonists and monoamine oxidase-B inhibitors' },
        { t: 'There is no cure, but therapy, medicines and sometimes surgery reduce symptoms; mild early symptoms may not need treatment yet. [NHS]', full: 'Parkinson\'s disease has no current cure, but physiotherapy or occupational therapy, medicines and sometimes brain surgery can reduce major symptoms and preserve quality of life. Mild early symptoms may not need treatment, but specialist monitoring may be needed' },
        'Dopamine agonists for Parkinson\'s disease can cause hallucinations and increased confusion, so they need caution, particularly in older people [NHS]',
        'Dopamine agonists, especially at high doses, have been linked in some people to compulsive behaviour, including gambling, shopping and an excessive interest in sex [NHS]',
        { t: 'In Parkinson\'s disease, stopping dopaminergic medicine abruptly, especially levodopa, can bring on severe slowness, rigidity and prolonged off times. Rarely it causes parkinsonism-hyperpyrexia syndrome (features in the full wording). [Sun 2026]', full: 'In Parkinson\'s disease, stopping dopaminergic medicine abruptly, especially levodopa, can bring on severe slowness, rigidity and prolonged off times; rarely it causes parkinsonism-hyperpyrexia syndrome, with high temperature, autonomic instability, altered consciousness and raised creatine kinase' }],
        more: [
        { t: 'Some people have deep brain stimulation: a pacemaker-like device sends a tiny current to set areas of the brain. It can ease symptoms but is not a cure. [NHS]', full: 'Most people receive medicines; some may have deep brain stimulation at UK specialist neuroscience centres if suitable, with discussion of benefits and risks. A chest-wall pulse generator like a pacemaker connects to one or two fine wires under the skin positioned in specific brain areas, providing a tiny current to stimulate affected regions. Surgery can ease symptoms in some but does not cure Parkinson\'s disease' }] },
      { h: 'Outlook', section: 'Complications', rows: [13], bridge: 'Progression of Parkinson\'s disease can make symptoms and independent daily activities worse.', pts: [
        { t: 'Symptoms can get worse over time. Parkinson\'s does not directly cause death, but can make serious infections more likely; most now have normal or near-normal life expectancy. [NHS]', full: 'Progression can make symptoms and independent daily activities worse. Many respond well with mild or moderate disability, while a minority respond less well and may develop severe disability. Parkinson\'s does not directly cause death but can strain the body and increase vulnerability to serious or fatal infections in some people. Most now have normal or near-normal life expectancy with treatment advances' }],
        read_more: [{ t: 'NHS: Parkinson\'s disease', url: 'https://www.nhs.uk/conditions/parkinsons-disease/' }] }
    ],
    remember: [
      'Parkinson\'s comes from losing dopamine-making cells in the substantia nigra.',
      'The main movement signs are resting tremor, slowness and stiffness.',
      'Levodopa is turned into dopamine in the brain; there is no cure.'
    ],
    sources: [
      { t: 'Overview - Parkinson\'s disease, www.nhs.uk (updated 2022-11-03). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/parkinsons-disease/' },
      { t: 'Causes - Parkinson\'s disease, www.nhs.uk (updated 2022-11-03). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/parkinsons-disease/causes/' },
      { t: 'Symptoms - Parkinson\'s disease, www.nhs.uk (updated 2022-11-03). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/parkinsons-disease/symptoms/' },
      { t: 'Diagnosis - Parkinson\'s disease, www.nhs.uk (updated 2022-11-03). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/parkinsons-disease/diagnosis/' },
      { t: 'Schröter N, van Eimeren T, Classen J et al. Significance of clinical symptoms and red flags in early differential diagnosis of Parkinson’s disease and atypical Parkinsonian syndromes. Journal of Neural Transmission. 2023. https://doi.org/10.1007/s00702-023-02634-5. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s00702-023-02634-5' },
      { t: 'Treatment - Parkinson\'s disease, www.nhs.uk (updated 2022-11-03). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/parkinsons-disease/treatment/' },
      { t: 'Sun X, Qian D, Zhao W et al. Rotigotine transdermal patch in Parkinson’s disease: a narrative review of pharmacology, clinical evidence, special-population management, and health economics. Frontiers in Pharmacology. 2026. https://doi.org/10.3389/fphar.2026.1933610. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fphar.2026.1933610' }
    ],
    must: ['Medicines to avoid in Parkinson\'s'],
    gaps: [
      { t: 'On-off fluctuations' },
      { t: 'Who gets it' }
    ]
  },
  // built:Parkinson's disease:end
  // built:Inflammatory bowel disease:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Inflammatory bowel disease': {
    shape: 'comparison',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what IBD is, how Crohn\'s disease and ulcerative colitis compare, flares and remissions, when to get urgent help, tests, medicines, surgery and complications. The gaps list extra-intestinal features by disease, and drug monitoring.',
    idea: 'Inflammatory bowel disease means long-term conditions, including Crohn\'s disease and ulcerative colitis, that cause severe abdominal pain and diarrhoea, with flares lasting days to months; Crohn\'s can affect any part of the gut from mouth to anus, while ulcerative colitis affects the colon and rectum.',
    steps: [
      { h: 'Two diseases, one name', section: 'Pathophysiology', rows: [2, 9], pts: [
        { t: 'Inflammatory bowel disease is long-term conditions causing severe abdominal pain and diarrhoea. It is not the same as irritable bowel syndrome, though symptoms overlap. [NHS]', full: 'Inflammatory bowel disease describes long-term conditions causing severe abdominal pain and diarrhoea for which treatment can help symptoms. It differs from irritable bowel syndrome despite symptom overlap' },
        { t: 'Crohn\'s symptoms come from the immune system attacking part of the gut; risk may be greater with affected relatives, smoking, a recent stomach bug or appendectomy. [NHS]', full: 'Crohn\'s symptoms result from immune attack on part of the gut. The reason is incompletely understood and thought partly inherited. Risk may be greater with affected relatives, smoking, a recent stomach bug or appendectomy in the last few years' }] },
      { h: 'Crohn\'s or ulcerative colitis?', section: 'Presentation', rows: [3, 10, 41], bridge: 'Crohn\'s can affect any part of the gut, from mouth to anus; ulcerative colitis affects the colon and rectum.', pts: [
        { t: 'Crohn\'s is long-term inflammation in part of the gut. Symptoms depend on where it is (mouth, stomach, bowel or anus): diarrhoea, blood or mucus in stool, pain, tiredness, weight loss. [NHS]', full: 'Crohn\'s disease involves long-term inflammation in part of the gut with no current cure, although treatment helps prevent or manage symptoms. Features vary with the affected site, such as mouth, stomach, bowel or anus, and can include diarrhoea, blood or mucus in stool, abdominal or anal pain, constipation, fatigue or feeling unwell, poor appetite or weight loss and slow growth or delayed puberty in children' },
        { t: 'Ulcerative colitis is inflammation of the colon and rectum: diarrhoea possibly with blood, mucus or pus, lower left tummy pain, urgent or night-time stools and rectal bleeding. [NHS]', full: 'Ulcerative colitis involves inflammation of parts of the colon and rectum. Treatment can ease symptoms and lower recurrence risk. Features include diarrhoea possibly containing blood, mucus or pus, pain especially in the lower left abdomen that may ease after defecation, frequent, urgent or nighttime stools, the urge despite an empty bowel, rectal bleeding, wind or bloating, and sometimes constipation, fatigue, poor appetite or unintended weight loss' },
        'Crohn\'s disease has skip lesions and transmural inflammation, and may affect the whole gastrointestinal tract from the mouth to the anus [Włodarczyk 2023]'] },
      { h: 'Flares and remissions', section: 'Presentation', rows: [4, 5, 11], bridge: 'Both diseases come and go.', pts: [
        { t: 'Crohn\'s symptoms usually swing between flares lasting days to months and remissions; joint pain, sore eyes or rash can occur, and it often starts in teenagers or young adults. [NHS]', full: 'Crohn\'s symptoms can be mild or severe and usually fluctuate between flares lasting days to months and remissions. Joint pain, sore eyes or rash can occur, and symptoms most often begin in adolescents or younger adults but can start at any age' },
        { t: 'Ulcerative colitis swings between quiet spells and flares lasting days to months; flares can bring painful joints, fever, erythema nodosum, red eyes and mouth ulcers. [NHS]', full: 'Ulcerative colitis can alternate between periods of no or mild symptoms and severe flares lasting days to months. Flares can also bring swollen or painful joints, fever, swollen red or darker patches called erythema nodosum that may be harder to see on black or brown skin, red eyes possibly itchy or painful, and mouth ulcers' },
        'The NHS advises urgent GP or NHS 111 help for black or dark red stool or bloody diarrhoea in its Crohn\'s disease advice [NHS]'] },
      { h: 'Tests', section: 'Investigations', rows: [6], pts: [
        { t: 'Crohn\'s needs specialist referral: tests may include blood and stool tests, endoscopy or colonoscopy with biopsy, MRI, CT or ultrasound. No single test diagnoses it. [NHS]', full: 'Suspected Crohn\'s disease may prompt GP blood and stool tests and requires specialist hospital referral for confirmation and treatment. Tests may include camera examination via the throat or anus, such as endoscopy, gastroscopy or colonoscopy, biopsy, MRI, CT or ultrasound. No single test diagnoses it, and diagnosis often takes time because symptoms vary and overlap with other conditions' }] },
      { h: 'Medicines, then surgery', section: 'Management', rows: [7, 8, 13], bridge: 'Medicines treat and prevent flares; surgery is for disease medicines cannot control or for complications.', pts: [
        { t: 'Crohn\'s medicines include steroids, mesalazine, immunosuppressants such as azathioprine and biologics such as infliximab; liquid nutrition can replace medicines in some, including children. [NHS]', full: 'For Crohn\'s flare treatment or prevention, options include anti-inflammatory medicines such as steroids, mesalazine or sulfasalazine, immunosuppressants such as azathioprine or mercaptopurine, biologics such as adalimumab or infliximab, and symptom medicines such as painkillers, laxatives or antidiarrhoeals. Enteral liquid nutrition may replace medicines in some, including children or people unable to take steroids' },
        { t: 'Ulcerative colitis medicines include aminosalicylates such as mesalazine, short courses of steroids for flares, immunosuppressants and biologic or targeted medicines. [NHS]', full: 'Ulcerative colitis care aims to ease flares and prevent recurrence, depending on symptoms and affected bowel extent. Anti-inflammatory options include aminosalicylates such as mesalazine or sulfasalazine, usually short courses of steroids such as prednisolone for flares, immunosuppressants and biologic or targeted medicines blocking specific proteins, alone or in combination' },
        { t: 'Crohn\'s surgery removes damaged bowel for severe symptoms or complications; it can reduce symptoms, but they may return in another part of the gut. [NHS]', full: 'Crohn\'s surgery may be offered for localised symptoms or severe symptoms that do not respond to medicines, or may be needed for complications. It can involve removing damaged bowel and joining healthy ends or creating an ileostomy or colostomy. Surgery can reduce symptoms, but symptoms may return in another part of the gut' }] },
      { h: 'Acute severe ulcerative colitis', section: 'Management', rows: [20, 24, 29], pts: [
        { t: 'Intravenous corticosteroids remain the cornerstone of management and should be started promptly, along with general management measures and close monitoring. [Rosiou 2021]', full: 'In acute severe ulcerative colitis, intravenous corticosteroids remain the cornerstone of management and should be started promptly, along with general management measures and close monitoring', uk: 0 },
        { t: 'Avoid NSAIDs, which are associated with exacerbation. Withdraw anticholinergic, anti-diarrhoeal and opioid drugs, which can precipitate colonic dilatation. [Rosiou 2021]', full: 'In acute severe ulcerative colitis, a medical emergency that warrants in-patient management, NSAIDs should be avoided because they are associated with exacerbation, and anticholinergic, anti-diarrhoeal and opioid drugs should be withdrawn because they can precipitate colonic dilatation', uk: 0 },
        { t: 'Patients with acute severe ulcerative colitis who are assessed with a suitable scoring system and fail to respond to intravenous corticosteroids by day 3 should be offered rescue therapy [Rosiou 2021]', uk: 0 }] },
      { h: 'Acute severe colitis in hospital', section: 'Management', rows: [21, 27, 28, 47], pts: [
        { t: 'Corticosteroids should promptly follow clinical and endoscopic findings consistent with acute severe colitis, regardless of culture or stool assay results, to prevent complications [Kuriakose 2024]', uk: 0 },
        { t: 'In acute severe ulcerative colitis, antibiotics are not recommended routinely; they are only recommended when infection is considered or immediately before surgery [Rosiou 2021]', uk: 0 },
        'In ulcerative colitis, unlike Crohn\'s disease, continuous abdominal pain is rare; in severe ulcerative colitis, its presence suggests possible toxic megacolon [Gisbert 2024]',
        { t: 'In inflammatory bowel disease, venous thromboembolism risk is threefold higher, and rises further in flares and in hospital on steroids. Low molecular weight heparin and graduated compression stockings are advised unless contraindicated. Rectal bleeding does not rule out the heparin. [Rosiou 2021]', full: 'Because venous thromboembolism risk in inflammatory bowel disease is threefold higher and rises further in flares and in hospital on steroids, low molecular weight heparin and graduated compression stockings are advised unless contraindicated; rectal bleeding is not a contraindication to low molecular weight heparin', uk: 0 }] },
      { h: 'Complications', section: 'Complications', rows: [15], bridge: 'Ulcerative colitis is rarely life-threatening, but it can cause problems beyond the gut.', pts: [
        { t: 'Ulcerative colitis complications include poor nutrient absorption, delayed growth in children, anaemia, a higher bowel cancer risk (so screening is offered), osteoporosis, depression and anxiety. [NHS]', full: 'Ulcerative colitis is rarely life-threatening but severe flares may need emergency hospital treatment. Serious complications may include nutrient deficiency due to impaired digestion, delayed puberty or growth in children, anaemia, increased bowel cancer risk with regular screening offered, osteoporosis, depression and anxiety' }],
        read_more: [{ t: 'NHS: Inflammatory bowel disease', url: 'https://www.nhs.uk/conditions/inflammatory-bowel-disease/' }, { t: 'NHS: Crohn\'s disease', url: 'https://www.nhs.uk/conditions/crohns-disease/' }, { t: 'NHS: Ulcerative colitis', url: 'https://www.nhs.uk/conditions/ulcerative-colitis/' }] }
    ],
    remember: [
      'Crohn\'s can affect any part of the gut from mouth to anus; ulcerative colitis affects the colon and rectum.',
      'Both come and go in flares lasting days to months.'
    ],
    sources: [
      { t: 'Inflammatory bowel disease (IBD), www.nhs.uk (updated 2026-09-11). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/inflammatory-bowel-disease/' },
      { t: 'Crohn\'s disease, www.nhs.uk (updated 2025-04-14). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/crohns-disease/' },
      { t: 'Ulcerative colitis, www.nhs.uk (updated 2026-08-20). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/ulcerative-colitis/' },
      { t: 'Włodarczyk J, Burzyński J, Czerwiński B et al. Management of Pelvic Pain in Patients with Crohn’s Disease—Current Overview. Journal of Clinical Medicine. 2023. https://doi.org/10.3390/jcm12020526. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm12020526' },
      { t: 'Rosiou K, Selinger CP. Acute severe ulcerative colitis: management advice for internal medicine and emergency physicians. Internal and Emergency Medicine. 2021. https://doi.org/10.1007/s11739-021-02704-0. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s11739-021-02704-0' },
      { t: 'Kuriakose Kuzhiyanjal AJ, Limdi JK. Management of acute severe ulcerative colitis—an update for generalist and specialist clinicians. British Medical Bulletin. 2024. https://doi.org/10.1093/bmb/ldae006. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1093/bmb/ldae006' },
      { t: 'Gisbert JP, Chaparro M. Common Mistakes in Managing Patients with Inflammatory Bowel Disease. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13164795. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13164795' }
    ],
    must: ['Acute severe colitis and toxic megacolon', 'Treating left-sided ulcerative colitis'],
    gaps: [
      { t: 'Primary sclerosing cholangitis and other links by disease' },
      { t: 'Monitoring for immunosuppressants and biologics' }
    ]
  },
  // built:Inflammatory bowel disease:end
  // built:Cholecystitis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Cholecystitis': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers why the gallbladder inflames, with and without stones, how it shows, imaging, what jaundice may mean, surgery and drainage, and complications. The gaps list what the agreed statements leave out.',
    idea: 'Acute cholecystitis is inflammation of the gallbladder. The most common cause is gallstones completely blocking the gallbladder opening and trapping bile.',
    steps: [
      { h: 'What does the stone do?', section: 'Pathophysiology', rows: [13], pts: [
        { t: 'With gallstones, the key event is obstruction of the cystic duct by stones or sludge. The rise in pressure inside the gallbladder generates acute inflammation of its wall. [Mencarini 2024]', full: 'In calculous acute cholecystitis, the key event is obstruction of the cystic duct by stones or sludge; the resulting rise in pressure inside the gallbladder generates acute inflammation of its wall' }] },
      { h: 'Can it happen without a stone?', section: 'Pathophysiology', rows: [14, 15], pts: [
        'In most patients with acalculous acute cholecystitis, several factors result in stasis and ischaemia of the gallbladder wall, followed by local inflammation [Mencarini 2024]',
        { t: 'Risk factors for this type are sepsis, hypotension, cardiovascular disease, total parenteral nutrition, immunosuppression, major trauma or burns, typically with a long stay in intensive care. [Mencarini 2024]', full: 'Well-known risk factors for acalculous acute cholecystitis are sepsis, hypotension, cardiovascular disease, total parenteral nutrition, immunosuppression, major trauma or burns, typically with a long stay in intensive care' }] },
      { h: 'How would you spot it?', section: 'Presentation', rows: [3, 4, 5, 6, 19, 33], pts: [
        { t: 'The main symptom is pain in the upper right tummy that starts suddenly, is constant for several hours and can spread to the back or right shoulder. [NHS]', full: 'The main symptom of acute cholecystitis is pain in the upper right tummy that starts suddenly, is constant for several hours and can spread to the back or right shoulder; such episodes are sometimes called gallbladder attacks' },
        { t: 'There may also be nausea and vomiting, a high temperature or feeling hot, cold or shivery, and jaundice, which may be harder to see on black or brown skin. [NHS]', full: 'Other possible symptoms of acute cholecystitis include nausea and vomiting, a high temperature or feeling hot, cold or shivery, and jaundice (yellow skin and whites of the eyes, which may be harder to see on black or brown skin)' },
        { t: 'Sudden severe tummy pain that spreads to the back or right shoulder, or comes with vomiting or yellow skin or eyes: call 999 or go to A&E. [NHS]', full: 'A person with sudden severe tummy pain that spreads to the back or right shoulder, or comes with vomiting or yellow skin or eyes, should call 999 or go to A&E' },
        { t: 'Sudden severe tummy pain that does not go away, gets worse or keeps returning, or comes with a fever, needs an urgent GP appointment or NHS 111; a GP will refer to hospital immediately. [NHS]', full: 'A person with sudden severe tummy pain that does not go away, gets worse or keeps returning, or comes with a high temperature or feeling hot, cold or shivery, should get an urgent GP appointment or help from NHS 111; a GP who suspects acute cholecystitis refers them to hospital for tests immediately' },
        'Features from the history and examination that help diagnose acute calculous cholecystitis are fever, right upper quadrant pain or tenderness, vomiting or food intolerance, and Murphy\'s sign [Pisano 2020]'],
        more: [
        { t: 'CT and MRI are for a doubtful diagnosis or suspected complications. CT is the technique of choice for emphysematous cholecystitis, because it can detect minute gas bubbles. [Mencarini 2024]', full: 'CT and MRI are indicated for a doubtful diagnosis or suspected complications of acute cholecystitis, and CT is the technique of choice for emphysematous cholecystitis, because it can detect minute gas bubbles', uk: 0 }] },
      { h: 'Why is this patient yellow?', section: 'Investigations', rows: [17, 26, 27, 30], pts: [
        'Jaundice is not typical for acute cholecystitis and may suggest severe acute cholecystitis with common bile duct stones, with or without acute cholangitis [Mencarini 2024]',
        { t: 'Raised liver tests or bilirubin should not be the only method used to identify common bile duct stones. Further diagnostic tests are recommended. [Pisano 2020]', full: 'In acute calculous cholecystitis, raised liver tests or bilirubin should not be used as the only method to identify common bile duct stones; further diagnostic tests are recommended', uk: 0 },
        { t: 'At moderate risk of common bile duct stones, one of these is recommended: MRCP or endoscopic ultrasound before surgery, or cholangiography or laparoscopic ultrasound during it. [Pisano 2020]', full: 'Patients with acute calculous cholecystitis at moderate risk of common bile duct stones are recommended to have one of MRCP or endoscopic ultrasound before surgery, or cholangiography or laparoscopic ultrasound during surgery, depending on local expertise and availability', uk: 0 }],
        more: [
        'In Mirizzi syndrome, a stone impacted in the cystic duct or gallbladder neck can cause obstruction of the common hepatic duct by pressing on it from outside, with cholestasis [Mencarini 2024]'] },
      { h: 'Treatment and surgery', section: 'Management', rows: [8, 21, 23], pts: [
        { t: 'Treatment may include IV fluids, antibiotics and painkillers, a procedure to drain infected fluid, and surgery to remove the gallbladder (cholecystectomy). [NHS]', full: 'Treatment for acute cholecystitis may include fluids into a vein, medicines such as antibiotics and painkillers, a procedure to drain infected fluid from the gallbladder, and surgery to remove the gallbladder (cholecystectomy)' },
        { t: 'Laparoscopic cholecystectomy is recommended as the first-line treatment for patients with acute calculous cholecystitis [Pisano 2020]', uk: 0 },
        { t: 'In acute calculous cholecystitis, laparoscopic cholecystectomy should be avoided in septic shock or with absolute anaesthetic contraindications [Pisano 2020]', uk: 0 }] },
      { h: 'What if it is missed?', section: 'Complications', rows: [9, 20], pts: [
        { t: 'Serious complications include gallbladder tissue dying from reduced blood flow, rupture, an abscess around it, a fistula to the top of the small intestine, and sepsis. [NHS]', full: 'Complications of acute cholecystitis, which can be serious, include gallbladder tissue dying from reduced blood flow, a rupture or tear of the gallbladder wall, an abscess around it, a fistula between the gallbladder and the top of the small intestine, and sepsis' }],
        more: [
        'Emphysematous cholecystitis is characterised by gas-forming organisms, such as Klebsiella, Clostridium or Escherichia coli, multiplying in the gallbladder lumen or wall [Mencarini 2024]'],
        read_more: [{ t: 'NHS: Acute cholecystitis', url: 'https://www.nhs.uk/conditions/acute-cholecystitis/' }] }
    ],
    remember: [
      'Jaundice is not typical for acute cholecystitis. It may suggest severe acute cholecystitis with common bile duct stones.',
      { t: 'Laparoscopic cholecystectomy is recommended as the first-line treatment for acute calculous cholecystitis.', uk: 0 }
    ],
    predict: { q: 'Someone with suspected cholecystitis is also jaundiced. What might that suggest?', opts: ['Stones in the common bile duct', 'Nothing extra, jaundice is typical', 'That the gallbladder has recovered'], a: 0, step: 3, why: 'Jaundice is not typical for acute cholecystitis and may suggest severe acute cholecystitis with common bile duct stones, with or without acute cholangitis.', rows: [17], uk: 0 },
    explain: { q: 'Why does jaundice make you look beyond the gallbladder?', check: ['Jaundice is not typical of acute cholecystitis on its own', 'There may be stones in the common bile duct as well', 'Or a stone stuck in the gallbladder neck or cystic duct presses on the common hepatic duct from outside (Mirizzi syndrome)'], rows: [17, 30] },
    sources: [
      { t: 'Mencarini L, Vestito A, Zagari RM et al. The Diagnosis and Treatment of Acute Cholecystitis: A Comprehensive Narrative Review for a Practical Approach. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13092695. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13092695' },
      { t: 'Acute cholecystitis, www.nhs.uk (updated 2026-11-26). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/acute-cholecystitis/' },
      { t: 'Pisano M, Allievi N, Gurusamy K et al. 2020 World Society of Emergency Surgery updated guidelines for the diagnosis and treatment of acute calculus cholecystitis. World Journal of Emergency Surgery: WJES. 2020. https://doi.org/10.1186/s13017-020-00336-x. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13017-020-00336-x' }
    ],
    must: ['When the gallbladder is drained instead of removed'],
    gaps: [
      { t: 'The ultrasound findings' },
      { t: 'How soon to operate' },
      { t: 'Which antibiotics to use' },
      { t: 'Telling it apart from biliary colic and pancreatitis' }
    ]
  },
  // built:Cholecystitis:end
  // built:Endometriosis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Endometriosis': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what endometriosis is, where it grows, why it hurts, symptoms, why diagnosis is slow, tests and treatment. The gaps list adenomyosis, staging, specific hormone medicines and fertility treatment.',
    idea: 'In endometriosis, cells like those lining the womb grow elsewhere, most often around the womb; they break down and bleed but the blood cannot leave the body, which causes pain. There is no cure, but treatment helps manage symptoms.',
    steps: [
      { h: 'Womb-like cells in the wrong place', section: 'Pathophysiology', rows: [2, 3, 4, 9], pts: [
        'In endometriosis, cells like those lining the womb grow in other parts of the body [NHS]',
        'Endometriosis is often found around the womb (ovaries, fallopian tubes and pelvic lining), sometimes on the bladder or bowel, and sometimes outside the pelvis, such as in the chest [NHS]',
        'Endometriosis symptoms arise when patches of endometriosis break down and bleed but the blood cannot leave the body [NHS]',
        'Endometriosis is commonly diagnosed in women and girls from puberty to the menopause, and can affect anyone who has or had a womb [NHS]'] },
      { h: 'What it causes', section: 'Presentation', rows: [6, 7, 8, 21], bridge: 'Endometriosis can cause symptoms at any time.', pts: [
        'Endometriosis can cause, at any time, lower tummy and back pain, pain on opening the bowels or passing urine, pain during or after sex, and extreme tiredness [NHS]',
        'Endometriosis outside the pelvis, such as in the chest, may cause pain or bleeding there, with shortness of breath and coughing up blood [NHS]',
        'People with endometriosis may have difficulty getting pregnant and low mood or anxiety [NHS]',
        'Because endometriosis depends on oestrogen, its symptoms often worsen during menstruation and improve during pregnancy or after menopause [Ortega-Gutiérrez 2025]'] },
      { h: 'Why diagnosis takes time', section: 'Investigations', rows: [10, 11, 12, 13, 22, 26, 27, 28, 29], bridge: 'Its symptoms look like several other conditions.', pts: [
        { t: 'In primary care, suspect endometriosis in women of reproductive age with severe period pain, pelvic pain and abnormal uterine bleeding, especially with pain during sex, painful defecation, or urinary or gastrointestinal symptoms. [Ortega-Gutiérrez 2025]', full: 'In primary care, endometriosis should be suspected in women of reproductive age with severe period pain, pelvic pain and abnormal uterine bleeding, especially with pain during sex, painful defecation, or urinary or gastrointestinal symptoms', uk: 0 },
        'Diagnosing endometriosis can take a long time because its symptoms resemble adenomyosis, fibroids, pelvic inflammatory disease and irritable bowel syndrome [NHS]',
        { t: 'A GP will ask about symptoms and relatives with endometriosis, and may examine the tummy and pelvis (including an internal exam) and do blood tests. [NHS]', full: 'A GP assessing possible endometriosis will ask about symptoms and any close relatives with endometriosis, and may do a physical examination of the tummy and pelvic area (including an internal vaginal exam) and blood tests' },
        'Transvaginal ultrasound is considered the first-line imaging test for diagnosing endometriosis [Ortega-Gutiérrez 2025]',
        { t: 'Further tests include an ultrasound (of the tummy or inside the vagina), an MRI scan, and laparoscopy, a camera through a small cut, which can confirm the diagnosis. [NHS]', full: 'Further tests for endometriosis include an ultrasound scan (of the tummy or inside the vagina), an MRI scan, and laparoscopy (a camera passed through a small cut in the tummy), which can confirm the diagnosis' },
        { t: 'A normal ultrasound or MRI should not exclude endometriosis; if clinical suspicion and symptoms persist, referral to a specialised unit is recommended [Ortega-Gutiérrez 2025]', uk: 0 }],
        more: [
        'In endometriosis, examination findings may be subtle, and the absence of abnormal findings does not rule out a diagnosis [Ortega-Gutiérrez 2025]',
        { t: 'CA-125 may be raised in endometriosis but is not recommended as a standalone diagnostic marker, because its sensitivity and specificity are low [Ortega-Gutiérrez 2025]', uk: 0 },
        'During a laparoscopy, doctors may be able to remove areas of endometriosis [NHS]'] },
      { h: 'Managing it', section: 'Management', rows: [14, 15, 16, 17, 18, 19], pts: [
        'The cause of endometriosis is not known and there is no cure, but treatment can help manage symptoms such as pain [NHS]',
        { t: 'Medicines are often the first treatment: painkillers such as paracetamol and ibuprofen, and hormones such as the combined pill that can help ease pain. [NHS]', full: 'Medicines, often the first treatment for endometriosis, include painkillers such as paracetamol and ibuprofen, and hormones such as the combined contraceptive pill or other medicines that change hormone levels, which can help ease pain' },
        'Hormone treatment for endometriosis is not given to someone trying to get pregnant [NHS]',
        'Surgery for endometriosis may be offered if other treatments are not working, there is a lot of endometriosis, or it is affecting fertility [NHS]',
        { t: 'Surgery can remove areas of endometriosis or the ovarian cysts it causes, the womb or ovaries, or part of the bladder or bowel if affected. [NHS]', full: 'Surgery for endometriosis can remove areas of endometriosis or the fluid-filled ovarian cysts it causes, the womb (hysterectomy) or ovaries (oophorectomy), or part of the bladder or bowel if they are affected' },
        'Endometriosis symptoms usually stop after the menopause, although symptoms can continue after it [NHS]'],
        read_more: [{ t: 'NHS: Endometriosis', url: 'https://www.nhs.uk/conditions/endometriosis/' }] }
    ],
    remember: [
      'In endometriosis, cells like those lining the womb grow in other parts of the body.',
      'The patches bleed but the blood cannot leave the body, which causes pain.',
      'Laparoscopy can confirm the diagnosis; diagnosis often takes a long time.'
    ],
    sources: [
      { t: 'Endometriosis, www.nhs.uk (updated 2024-08-27). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/endometriosis/' },
      { t: 'Ortega-Gutiérrez M, Muñoz-Gamez A, Girón-Prieto MdlS. Primary Care Approach to Endometriosis: Diagnostic Challenges and Management Strategies—A Narrative Review. Journal of Clinical Medicine. 2025. https://doi.org/10.3390/jcm14134757. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm14134757' }
    ],
    gaps: [
      { t: 'Adenomyosis' },
      { t: 'Which hormone medicines are used' },
      { t: 'Fertility treatment' }
    ]
  },
  // built:Endometriosis:end
  // built:Diverticulitis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Diverticulitis': {
    shape: 'comparison',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers diverticulosis, diverticular disease and diverticulitis, their symptoms, tests, treatment, medicines to avoid, complications and emergency signs. The gaps list why diverticula form and fibre advice.',
    idea: 'Diverticula are small pouches in the bowel wall: having them without symptoms is diverticulosis, symptoms make it diverticular disease, and infection or inflammation of them is diverticulitis.',
    steps: [
      { h: 'Pouches in the bowel wall', section: 'Pathophysiology', rows: [2, 3], pts: [
        'Diverticular disease and diverticulitis are large bowel conditions causing tummy pain and other symptoms, caused by small bulges or pouches in the bowel wall called diverticula [NHS]',
        'Diverticulosis, is having diverticula that cause no symptoms; most people get some diverticula as they get older, but most never get symptoms [NHS]'] },
      { h: 'Three names, three stages', section: 'Presentation', rows: [3, 4, 5, 6], bridge: 'Diverticular disease causes symptoms, and diverticulitis adds infection or inflammation.', pts: [
        { t: 'Diverticular disease causes lower left tummy pain that worsens after eating and eases after a poo or passing wind, constipation, diarrhoea, blood in the stool and bloating. [NHS]', full: 'Symptoms of diverticular disease include lower left tummy pain (occasionally right-sided) that worsens after eating and eases after opening the bowels or passing wind, constipation, diarrhoea, blood in the stool and bloating' },
        'Diverticulitis, infection or inflammation of the bowel with diverticula, may also cause severe constant tummy pain, a high temperature and bleeding or mucus from the bottom [NHS]',
        'Symptoms of diverticular disease and diverticulitis can resemble other conditions such as irritable bowel syndrome [NHS]'],
        table: { cap: 'Diverticulosis, diverticular disease and diverticulitis', head: ['Name', 'What it means'], rows: [
          ['Diverticulosis', 'Diverticula that cause no symptoms'],
          ['Diverticular disease', 'Diverticula causing symptoms such as lower left tummy pain'],
          ['Diverticulitis', 'Infection or inflammation of the bowel with diverticula: severe constant pain, high temperature']], src: 'NHS', rule: 'Symptoms turn diverticulosis into diverticular disease; infection or inflammation makes it diverticulitis.' } },
      { h: 'Tests and treatment', section: 'Management', rows: [7, 8, 10, 33, 35], bridge: 'Because symptoms can look like other conditions, tests help.', pts: [
        'Tests for diverticular disease or diverticulitis may include a blood test, a stool sample, colonoscopy or flexible sigmoidoscopy, and a CT scan [NHS]',
        { t: 'In suspected acute diverticulitis, colonoscopy should be avoided because air inflation and instruments risk perforating the bowel [Tursi 2022]', uk: 0 },
        'Symptoms of diverticular disease can be helped by painkillers such as paracetamol, bulk-forming laxatives for constipation and diarrhoea, and antispasmodics for cramps [NHS]',
        { t: 'People with diverticular disease should not take NSAIDs such as ibuprofen or opioids such as codeine, which can cause stomach problems or constipation and raise the risk of perforation. [NHS]', full: 'People with diverticular disease should not take NSAIDs such as ibuprofen or opioids such as codeine, which can cause stomach problems or constipation and raise the risk of bowel perforation' }],
        more: [
        { t: 'Afterwards, evidence supports colonoscopy only for complicated disease, persistent alarm symptoms or imaging that suggests cancer, not as routine in uncomplicated cases without alarm symptoms (listed in the full wording). [Suárez 2026]', full: 'After acute diverticulitis, evidence supports colonoscopy only for complicated disease, persistent alarm symptoms (abdominal pain, weight loss, altered bowel habit, blood in the stool or iron-deficiency anaemia) or imaging that suggests cancer; it is not justified as routine in uncomplicated cases without alarm symptoms', uk: 0 }] },
      { h: 'Complications and emergencies', section: 'Complications', rows: [11, 12, 13, 14, 38], pts: [
        { t: 'Rare serious complications include an abscess, bowel blockage, a fistula to another organ such as the bladder, and perforation, which can cause peritonitis. [NHS]', full: 'Rare serious complications of diverticulitis include an abscess, bowel blockage, a fistula to another organ such as the bladder, and perforation, which can cause peritonitis' },
        'Complicated diverticulitis, with an abscess, perforation, fistula or obstruction, often shows signs of peritonitis and more marked blood test changes than uncomplicated disease [Suárez 2026]',
        { t: 'Complications may be treated with antibiotics or surgery, such as draining an abscess or removing an infected part of bowel; some people need a colostomy. [NHS]', full: 'Complications of diverticulitis may be treated with antibiotics or surgery, such as draining an abscess or removing an infected part of bowel; some people need a colostomy' },
        { t: 'Call 999 or go to A&E for severe tummy pain with vomiting, a swollen tummy, not being able to poo or pass wind, or heavy bleeding from the bottom. [NHS]', full: 'Anyone should call 999 or go to A&E if they have severe tummy pain with vomiting, a swollen tummy, or cannot open their bowels or pass wind, or are bleeding heavily from the bottom' },
        'Confusion, pale or blotchy skin, a very high or low temperature, or breathlessness or fast breathing could be signs of sepsis, which needs a 999 call or A&E [NHS]'],
        read_more: [{ t: 'NHS: Diverticular disease and diverticulitis', url: 'https://www.nhs.uk/conditions/diverticular-disease-and-diverticulitis/' }] }
    ],
    remember: [
      'Diverticula are small pouches in the large bowel wall.',
      'No symptoms is diverticulosis; symptoms make it diverticular disease; infection or inflammation is diverticulitis.',
      'Avoid NSAIDs and opioids such as codeine with diverticular disease.'
    ],
    sources: [
      { t: 'Diverticular disease and diverticulitis, www.nhs.uk (updated 2023-09-07). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/diverticular-disease-and-diverticulitis/' },
      { t: 'Tursi A, Papa V, Lopetuso LR et al. When to Perform a Colonoscopy in Diverticular Disease and Why: A Personalized Approach. Journal of Personalized Medicine. 2022. https://doi.org/10.3390/jpm12101713. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jpm12101713' },
      { t: 'Suárez M, Martínez R, Torres AM et al. Utility of Colonoscopy After Acute Colonic Diverticulitis. Diagnostics. 2026. https://doi.org/10.3390/diagnostics16071051. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diagnostics16071051' }
    ],
    must: ['When colonoscopy is safe', 'Who needs antibiotics', 'When a CT scan is needed, and when antibiotics are'],
    gaps: [
      { t: 'Why diverticula form, and fibre advice' }
    ]
  },
  // built:Diverticulitis:end
  // built:Peptic ulcer:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Peptic ulcer': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers the two main causes, how an ulcer shows, bleeding, stopping it coming back, perforation, and when to biopsy. The gaps list what the agreed statements leave out.',
    idea: 'Peptic ulcers are sores in the stomach or duodenum. The main causes of stomach ulcers are Helicobacter pylori infection and regular use of NSAIDs such as ibuprofen.',
    steps: [
      { h: 'What makes the hole?', section: 'Pathophysiology', rows: [3, 4, 15, 16], pts: [
        'The main causes of stomach ulcers are Helicobacter pylori infection and regular use of anti-inflammatory painkillers (NSAIDs) such as ibuprofen [NHS]',
        'Acid and pepsin cause peptic ulcers by damaging the lining of the stomach and duodenum: the mucosa erodes, and the tissue beneath is exposed to the digestive action of the secretions [Tarasconi 2020]',
        { t: 'Ibuprofen, naproxen and diclofenac suppress both COX-1 and COX-2. This can interfere with the protective action of COX-1 in the stomach lining, raising the risk of perforation and ulcers. [Amalia 2024]', full: 'Ibuprofen, naproxen, and diclofenac, which suppress both COX-1 and COX-2, can interfere with COX-1\'s protective mechanisms in the stomach lining, increasing the risk of perforation and ulcers' },
        'Stomach ulcers are more common in people who smoke, and the risk rises with age [NHS]'] },
      { h: 'Would you recognise one?', section: 'Presentation', rows: [5, 6, 9, 10], pts: [
        { t: 'The main symptom of a stomach ulcer is abdominal pain, usually in the upper abdomen, which may burn and is often worse at night. [NHS]', full: 'The main symptom of a stomach ulcer is tummy pain, usually in the upper tummy, which may burn and is often worse at night' },
        'A stomach ulcer may also cause indigestion, heartburn, bloating, and feeling or being sick [NHS]',
        'Tests for a suspected stomach ulcer may include a breath test for H pylori, a stool sample test and a blood test [NHS]',
        { t: 'If a GP suspects a stomach ulcer, they may arrange tests to find the cause and may refer for a gastroscopy: a thin, flexible camera tube is passed through the mouth into the stomach. [NHS]', full: 'A person whose GP thinks they may have a stomach ulcer may have tests arranged to find the cause, and may be referred for a gastroscopy, in which a thin flexible camera tube is passed through the mouth into the stomach' }] },
      { h: 'It is bleeding: how is it stopped?', section: 'Management', rows: [8, 25, 26, 38], pts: [
        { t: 'Call 999 or go to A&E for vomiting bright red or coffee-ground blood, bloody or black, sticky stools, severe abdominal pain or tenderness, or sudden chest pain. [NHS]', full: 'Anyone should call 999 or go to A&E if they vomit bright red blood or vomit that looks like ground coffee, pass bloody or black, sticky, very smelly stools, have severe tummy pain or a tummy that hurts to touch, or have sudden chest pain' },
        'In upper gastrointestinal bleeding, a common medical emergency, thorough initial assessment and appropriate resuscitation are essential to stabilise the patient [Orpen-Palmer 2023]',
        { t: 'In suspected bleeding peptic ulcer, endoscopy should be performed as soon as possible, especially in high-risk patients [Tarasconi 2020]', uk: 0 },
        'In recurrent bleeding from a peptic ulcer, endoscopy is recommended as the first-line treatment [Tarasconi 2020]'] },
      { h: 'How do you stop it coming back?', section: 'Management', rows: [11, 13, 14, 29, 33, 49], pts: [
        'Treatment of a stomach ulcer depends on its cause and may include antibiotics for H pylori infection and acid-reducing medicines such as proton pump inhibitors [NHS]',
        'People with a stomach ulcer may be offered antibiotics to treat H. pylori infection, and may need tests after treatment to make sure it has worked [NHS]',
        'A doctor treating a stomach ulcer may also recommend stopping smoking, stopping or changing medicines that worsen symptoms, and help with stress, anxiety and depression [NHS]',
        { t: 'All patients with a bleeding peptic ulcer should be tested for Helicobacter pylori [Tarasconi 2020]', uk: 0 }],
        more: [
        { t: 'In a peptic ulcer caused by an NSAID, the treatment is to stop the NSAID and give anti-ulcer medicine; if the NSAID cannot be stopped, the ulcer is treated with a proton pump inhibitor [Kamada 2021]', uk: 0 },
        'After seeing a GP, people with a stomach ulcer should not take anti-inflammatory painkillers such as ibuprofen without asking a doctor, smoke, or drink too much alcohol [NHS]'] },
      { h: 'When an ulcer goes right through', section: 'Complications', rows: [18, 19, 20, 22, 23, 24, 43], pts: [
        'A perforated stomach or duodenal ulcer usually starts with sudden abdominal pain [Tarasconi 2020]',
        { t: 'In patients with acute abdomen from suspected perforated peptic ulcer, CT scan imaging is recommended (strong recommendation based on low-quality evidence, 1C) [Tarasconi 2020]', uk: 0 },
        { t: 'A perforated ulcer with significant free gas, leaking contrast or signs of peritonitis: an operation is recommended. [Tarasconi 2020]', full: 'In patients with perforated peptic ulcer with significant pneumoperitoneum or extraluminal contrast extravasation or signs of peritonitis, operative treatment is recommended (strong recommendation based on low-quality evidence, 1C)', uk: 0 },
        { t: 'Patients with a perforated peptic ulcer should be given broad-spectrum antibiotics [Tarasconi 2020]', uk: 0 },
        { t: 'Non-operative management of a perforated ulcer is not suggested as a routine. It could be considered only in extremely selected cases where a water-soluble contrast study confirms the perforation has sealed. [Tarasconi 2020]', full: 'Non-operative management of a perforated peptic ulcer is not suggested as a routine, and could be considered only in extremely selected cases where a water-soluble contrast study confirms that the perforation has sealed', uk: 0 }],
        more: [
        { t: 'If CT isn\'t promptly available for a suspected perforated ulcer, a chest or abdominal X-ray is recommended as the first test. [Tarasconi 2020]', full: 'In patients with acute abdomen from suspected perforated peptic ulcer, chest/abdominal X-ray is recommended as the initial routine diagnostic assessment in case a CT scan is not promptly available (strong recommendation based on low-quality evidence, 1C)', uk: 0 },
        { t: 'In perforated peptic ulcer, endoscopic treatment such as clips, glue or stents is suggested to be avoided [Tarasconi 2020]', uk: 0 }] },
      { h: 'Ulcer or cancer?', section: 'Investigations', rows: [7, 32], pts: [
        { t: 'Urgent GP appointment or NHS 111 for loss of appetite, feeling full after very little food, unintentional weight loss, an abdominal lump, painful or difficult swallowing, or repeated vomiting. [NHS]', full: 'Someone with stomach ulcer symptoms needs an urgent GP appointment or NHS 111 if they have lost their appetite, feel full after very little food, lose weight without trying, feel a lump in the tummy, find swallowing painful or difficult, or keep vomiting' },
        { t: 'Bleeding gastric ulcers treated surgically should be resected or at least biopsied because of possible cancer [Tarasconi 2020]', uk: 0 }],
        read_more: [{ t: 'NHS: Stomach ulcer', url: 'https://www.nhs.uk/conditions/stomach-ulcer/' }] }
    ],
    remember: [
      'Treatment of a stomach ulcer depends on its cause and may include antibiotics for H pylori infection and acid-reducing medicines such as proton pump inhibitors.',
      'Call 999 or go to A&E for vomiting bright red or coffee-ground blood, bloody or black, sticky stools, severe abdominal pain or tenderness, or sudden chest pain.'
    ],
    sources: [
      { t: 'Stomach ulcer, www.nhs.uk (updated 2025-08-12). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/stomach-ulcer/' },
      { t: 'Tarasconi A, Coccolini F, Biffl WL et al. Perforated and bleeding peptic ulcer: WSES guidelines. World Journal of Emergency Surgery: WJES. 2020. https://doi.org/10.1186/s13017-019-0283-9. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13017-019-0283-9' },
      { t: 'Amalia R, Vidyani A, I’tishom R et al. The Prevalence, Etiology and Treatment of Gastroduodenal Ulcers and Perforation: A Systematic Review. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13041063. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13041063' },
      { t: 'Orpen-Palmer J, Stanley AJ. A Review of Risk Scores within Upper Gastrointestinal Bleeding. Journal of Clinical Medicine. 2023. https://doi.org/10.3390/jcm12113678. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm12113678' },
      { t: 'Stomach ulcer, www.nhs.uk (updated 2025-08-12). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/stomach-ulcer/treatment/' },
      { t: 'Kamada T, Satoh K, Itoh T et al. Evidence-based clinical practice guidelines for peptic ulcer disease 2020. Journal of Gastroenterology. 2021. https://doi.org/10.1007/s00535-021-01769-0. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s00535-021-01769-0' }
    ],
    must: ['Repeat endoscopy for a stomach ulcer', 'Which medicines clear H. pylori', 'What happens when a bleeding ulcer does not settle, and who needs a biopsy'],
    gaps: [
      { t: 'How soon to operate on a perforated ulcer' },
      { t: 'How long before a breath test to stop a proton pump inhibitor' },
      { t: 'Eradication drug choices and doses' },
      { t: 'Scoring how severe a bleed is' },
      { t: 'What a perforation looks like' },
      { t: 'How long to take a proton pump inhibitor after a bleed' }
    ]
  },
  // built:Peptic ulcer:end
  // built:Schizophrenia:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Schizophrenia': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what schizophrenia is, its symptoms, a common myth, how it is diagnosed, what may cause it, treatment and living with it. The gaps list positive and negative symptom groups by name, the Mental Health Act and first-episode services.',
    idea: 'Schizophrenia is a long-term mental health condition, a type of psychosis, in which a person may not always be able to tell their own thoughts and ideas apart from reality; most people are treated with antipsychotic medicines and CBT, and many recover.',
    steps: [
      { h: 'A type of psychosis', section: 'Pathophysiology', rows: [2, 3, 9], pts: [
        'Schizophrenia is a long-term mental health condition that causes a range of psychological symptoms [NHS]',
        'Schizophrenia is often described by doctors as a type of psychosis, meaning the person may not always be able to tell their own thoughts and ideas apart from reality [NHS]',
        'The exact cause of schizophrenia is unknown; most experts think genes and environment combine, making some people more vulnerable, with triggers such as a stressful life event or drug misuse [NHS]'] },
      { h: 'Two kinds of symptom', section: 'Presentation', rows: [4, 5, 6], bridge: 'Symptoms can include hallucinations, delusions and muddled thoughts and speech, and there are other symptoms too.', pts: [
        { t: 'Symptoms can include hallucinations (hearing or seeing things that do not exist outside the mind), delusions (unusual beliefs not based on reality), and muddled thoughts and speech based on them. [NHS]', full: 'Symptoms of schizophrenia can include hallucinations (hearing or seeing things that do not exist outside the mind), delusions (unusual beliefs not based on reality), and muddled thoughts and speech based on hallucinations or delusions' },
        { t: 'Other symptoms include losing interest in everyday activities, not looking after oneself, avoiding people and feeling disconnected from one\'s feelings. [NHS]', full: 'Other symptoms of schizophrenia can include losing interest in everyday activities, not wanting to look after oneself (such as personal hygiene), avoiding people including friends, and feeling disconnected from one\'s feelings' },
        'People with schizophrenia do not have a split personality, and schizophrenia does not usually make someone violent [NHS]'] },
      { h: 'Getting a diagnosis', section: 'Investigations', rows: [7, 8, 43], bridge: 'There is no single test, so the earlier someone is seen, the better.', pts: [
        'Anyone with symptoms of schizophrenia should see a GP as soon as possible, because the earlier it is treated, the better [NHS]',
        'Schizophrenia has no single test and is usually diagnosed after an assessment by a mental health professional such as a psychiatrist [NHS]',
        'A person with a first episode of psychosis may be referred to an early intervention team, set up specifically to work with people who have had their first episode [NHS]'] },
      { h: 'Treatment and recovery', section: 'Management', rows: [10, 11, 12, 13, 18, 52], pts: [
        'Schizophrenia is usually treated with a combination of medicine and therapy tailored to the person, in most cases antipsychotic medicines and cognitive behavioural therapy (CBT) [NHS]',
        'People with schizophrenia usually get help from a community mental health team, which can offer day-to-day support and treatment depending on each person\'s needs [NHS]',
        'Many people with schizophrenia recover, though symptoms may return at times (relapses), and support and treatment can reduce its impact on daily life [NHS]',
        { t: 'Recognising the signs of an acute episode, taking medicine as prescribed and talking to others about it can lower the chance of severe relapses. [NHS]', full: 'Managing schizophrenia well can lower the chance of severe relapses, for example by recognising the signs of an acute episode, taking medicine as prescribed, and talking to others about the condition' },
        { t: 'The gold-standard medicine when schizophrenia resists treatment is clozapine [Skokou 2022]', uk: 0 },
        { t: 'The cornerstone of treating neuroleptic malignant syndrome is stopping the causative drug at once and giving intensive supportive care [Özdemir 2026]', uk: 0 }],
        read_more: [{ t: 'NHS: Schizophrenia', url: 'https://www.nhs.uk/conditions/schizophrenia/' }] },
      { h: 'Choosing an antipsychotic', section: 'Management', rows: [17, 20, 40], pts: [
        'Second-generation antipsychotics for schizophrenia have a markedly lower risk of extrapyramidal side effects but an increased risk of metabolic complications [Vieta 2025]',
        { t: 'Calling schizophrenia treatment-resistant (TRS) requires failure of at least two adequate treatment episodes with different antipsychotics [Tuovinen 2023]', uk: 0 },
        'Clozapine for treatment-resistant schizophrenia can cause serious and even life-threatening adverse effects, mostly low granulocyte counts, myocarditis and constipation [Skokou 2022]'] },
      { h: 'Suicide risk', section: 'Complications', rows: [39, 42], pts: [
        { t: 'Suicide risk is substantially raised throughout the first decade of schizophrenia and stays raised during patients\' lives. Depression and past suicidal behaviour are important contributors (more in the full wording). [Sher 2019]', full: 'In schizophrenia, suicide risk is substantially raised throughout the first decade of illness and stays raised during patients\' lives, with times of worsening or improvement; depression and past suicidal behaviour are important contributors' },
        { t: 'Prevention should include recognising who is at risk, giving the best possible treatment for psychotic symptoms, and managing depression and substance misuse. [Sher 2019]', full: 'Preventing suicidal behaviour in schizophrenia should include recognising who is at risk, giving the best possible treatment for psychotic symptoms, and managing depression and substance misuse', uk: 0 }] }
    ],
    remember: [
      'Schizophrenia is a type of psychosis: a person may not always be able to tell their own thoughts apart from reality.',
      'It is not a split personality, and it does not usually make someone violent.',
      'Treatment is usually antipsychotic medicines and CBT, and many people recover.'
    ],
    sources: [
      { t: 'Overview - Schizophrenia, www.nhs.uk (updated 2023-04-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/schizophrenia/' },
      { t: 'Treatment - Psychosis, www.nhs.uk (updated 2023-09-05). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/mental-health/conditions/psychosis/treatment/' },
      { t: 'Skokou M, Karavia EA, Drakou Z et al. Adverse Drug Reactions in Relation to Clozapine Plasma Levels: A Systematic Review. Pharmaceuticals. 2022. https://doi.org/10.3390/ph15070817. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ph15070817' },
      { t: 'Özdemir F, Birtane D, Yılmaz N et al. Intensive Care Management and Outcomes of Neuroleptic Malignant Syndrome: A Single-Center Retrospective Study. Medicina. 2026. https://doi.org/10.3390/medicina62020378. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/medicina62020378' },
      { t: 'Vieta E, Montejo ÁL, Pillinger T et al. Managing schizophrenia with affective, sexual, metabolic and substance-use comorbidities: pharmacological considerations from an expert consensus. Annals of General Psychiatry. 2025. https://doi.org/10.1186/s12991-025-00620-7. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s12991-025-00620-7' },
      { t: 'Tuovinen N, Hofer A. Resting-state functional MRI in treatment-resistant schizophrenia. Frontiers in Neuroimaging. 2023. https://doi.org/10.3389/fnimg.2023.1127508. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fnimg.2023.1127508' },
      { t: 'Sher L, Kahn RS. Suicide in Schizophrenia: An Educational Overview. Medicina. 2019. https://doi.org/10.3390/medicina55070361. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/medicina55070361' }
    ],
    must: ['Suicide risk, and when someone is in danger', 'Side effects and monitoring of antipsychotics'],
    gaps: [
      { t: 'Positive and negative symptoms by name' },
      { t: 'Monitoring on antipsychotics' },
      { t: 'The Mental Health Act' }
    ]
  },
  // built:Schizophrenia:end
  // built:Haemorrhoids:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Haemorrhoids': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what haemorrhoids are, internal and external types, thrombosis, what else to consider, and treatment by grade. The gaps list what the agreed statements leave out.',
    idea: 'Haemorrhoidal disease is congestion and downward displacement of the anal vascular cushions, which are normal structures that help fine continence.',
    steps: [
      { h: 'Why do they slip down?', section: 'Pathophysiology', rows: [13, 14], pts: [
        { t: 'The anal vascular cushions become congested and displaced downwards. Loose supporting tissue, chronic congestion and repeated straining all contribute. [Vergara 2026]', full: 'Haemorrhoidal disease is congestion and downward displacement of the anal vascular cushions, normal structures that help fine continence; loose supporting tissue, chronic congestion and repeated straining all contribute' },
        'Things that make piles more likely include constipation, straining on the toilet, heavy lifting, pregnancy, getting older and being overweight [NHS]'] },
      { h: 'Do they hurt?', section: 'Presentation', rows: [4, 15, 16], pts: [
        'Internal haemorrhoids are less pain-sensitive unless complicated by thrombosis, strangulation or another anorectal problem; external disease is more often painful [Spiridon 2026]',
        'Internal haemorrhoids arise above the dentate line, covered mainly by columnar or transitional mucosa; external haemorrhoids arise below it and are covered by anoderm [Spiridon 2026]',
        { t: 'Symptoms include bright red blood after a poo, an itchy anus, feeling you still need to go, mucus on underwear or toilet paper, lumps around the anus and pain. [NHS]', full: 'Symptoms of piles include bright red blood after a bowel movement, an itchy anus, feeling of still needing to poo after going, mucus in underwear or on toilet paper, lumps around the anus, and pain around the anus' }] },
      { h: 'Sudden severe pain: what now?', section: 'Complications', rows: [9, 22, 25, 27], pts: [
        { t: 'Piles with bleeding that will not stop, a lot of blood or large clots, or severe pain: go to A&E or call 999. [NHS]', full: 'A person with piles should go to A&E or call 999 if bleeding will not stop, there is a lot of blood or large clots, or the pain is severe' },
        { t: 'External haemorrhoidal thrombosis is sudden clot formation below the dentate line, typically triggered by an abrupt rise in abdominal pressure, with severe pain out of proportion to its size. [Vergara 2026]', full: 'External haemorrhoidal thrombosis is sudden clot formation in the inferior haemorrhoidal plexus below the dentate line, typically triggered by an abrupt rise in abdominal pressure, with severe pain out of proportion to its size' },
        'A perianal abscess shows fluctuance, diffuse redness, local heat and fever, which external haemorrhoidal thrombosis does not [Vergara 2026]'],
        more: [
        { t: 'Strangulated internal haemorrhoid: an irreducible prolapse (grade IV) is squeezed by the internal sphincter, so venous and lymphatic return is impaired. It swells and thromboses and, untreated, can become necrotic. [Vergara 2026]', full: 'Strangulated internal haemorrhoids occur when a prolapse that cannot be reduced (grade IV in the Goligher classification) is squeezed by the internal anal sphincter, impairing venous and lymphatic return, with swelling, congestion, thrombosis and, if untreated, mucosal necrosis with a risk of ulceration and superinfection' }] },
      { h: 'Telling piles from something else', section: 'Investigations', rows: [8, 28, 29], pts: [
        { t: 'A sudden prolapse with no history of haemorrhoids should raise the possibility of a rectal mass, such as adenocarcinoma, a large polyp or a submucosal tumour. Urgent rectosigmoidoscopy comes before any reduction or surgery. [Vergara 2026]', full: 'A sudden prolapse in a patient with no history of haemorrhoids should raise the possibility of a rectal mass, such as adenocarcinoma, a large polyp or a submucosal tumour; urgent rectosigmoidoscopy should come before any reduction or surgery', uk: 0 },
        'Radial folds are characteristic of haemorrhoids, in contrast to concentric folds in complete rectal prolapse [Vergara 2026]',
        { t: 'Piles with a very high temperature, or feeling hot, cold or shivery and generally unwell, painless bleeding, or pus: urgent GP appointment or NHS 111. [NHS]', full: 'A person with piles should ask for an urgent GP appointment or get help from NHS 111 if they have a very high temperature or feel hot, cold or shivery and generally unwell, painless bleeding from the bottom, or pus leaking from the piles' }] },
      { h: 'The grades, and treatment', section: 'Management', rows: [5, 10, 11, 12, 17, 18, 19, 20, 21], pts: [
        { t: 'Start with home treatment. Piles that don\'t improve may need hospital treatment, and they can still come back. [NHS]', full: 'Piles that do not improve with home treatment may need hospital treatment, though treatment does not always stop piles coming back' },
        { t: 'Common hospital treatments without surgery: rubber band ligation, a sclerotherapy injection, electrotherapy and infrared coagulation. They are awake, and usually go home the same day. [NHS]', full: 'Common non-surgical hospital treatments for piles include rubber band ligation, sclerotherapy injection, electrotherapy and infrared coagulation, done awake (perhaps with numbing) and usually with going home the same day' },
        { t: 'Large piles, or ones these treatments don\'t help, may need surgery. [NHS]', full: 'Large piles, or piles not helped by other hospital treatments, may need surgery, such as haemorrhoidectomy, stapled haemorrhoidopexy or haemorrhoidal artery ligation, usually done while asleep, going home the same or the next day' }],
        more: [
        { t: 'Conservative treatment is recommended first at every Goligher grade. Office-based procedures are mainly for grades I and II, and selected grade III, after conservative measures fail. [Spiridon 2026]', full: 'For haemorrhoidal disease, conservative treatment is recommended as first-line at every Goligher grade; office-based procedures are mainly for grades I and II, and selected grade III, after conservative measures fail', uk: 0 },
        { t: 'Diet, fibre, lifestyle and bowel-habit measures are usually recommended for milder disease. Banding, infrared coagulation and sclerotherapy are commonly used for persistent symptomatic internal haemorrhoids. [Spiridon 2026]', full: 'For haemorrhoids, rubber band ligation, infrared coagulation and sclerotherapy are commonly used for persistent symptomatic internal haemorrhoids, while diet, fibre, lifestyle and bowel-habit measures are usually recommended for milder disease', uk: 0 },
        { t: 'Surgery is generally reserved for advanced, refractory or combined internal and external disease, particularly grades III and IV (radiofrequency ablation is in the full wording). [Spiridon 2026]', full: 'Surgery for haemorrhoidal disease is generally reserved for advanced, refractory or combined internal and external disease, particularly grades III and IV; radiofrequency ablation may be considered only in selected symptomatic grade II and III internal haemorrhoids', uk: 0 },
        { t: 'Excisional haemorrhoidectomy is one of the most effective treatments for bleeding and prolapse, with low recurrence. It can bring pain, slower recovery and other complications (listed in the full wording). [Spiridon 2026]', full: 'Conventional excisional haemorrhoidectomy, open or closed, is one of the most effective treatments for bleeding and prolapse, with low recurrence, but it can bring pain, slower recovery, urinary retention, anal stenosis, bleeding and continence problems', uk: 0 },
        { t: 'People with piles should not ignore the urge to defecate, strain too hard or stay too long on the toilet. Avoid codeine, which can constipate, and ibuprofen if the piles are bleeding. [NHS]', full: 'People with piles should not ignore the urge to poo, strain too hard, take codeine painkillers (which can cause constipation), take ibuprofen if piles are bleeding, or spend longer on the toilet than needed' }],
        table: { cap: 'Goligher grades', head: ['Grade', 'What it does'], rows: [
          ['I', 'Bleeds without prolapse'],
          ['II', 'Prolapses on defecation but reduces by itself'],
          ['III', 'Needs reducing by hand'],
          ['IV', 'Stays prolapsed and cannot be reduced']], src: 'Spiridon 2026', rule: 'The grades run from no prolapse to a prolapse that cannot be reduced.' },
        read_more: [{ t: 'NHS: Piles (haemorrhoids)', url: 'https://www.nhs.uk/conditions/piles-haemorrhoids/' }] }
    ],
    remember: [
      { t: 'A sudden prolapse with no history of haemorrhoids needs urgent rectosigmoidoscopy before any reduction or surgery.', uk: 0 },
      { t: 'Conservative treatment is recommended first for haemorrhoids, whatever the Goligher grade.', uk: 0 },
      'A perianal abscess shows fluctuance, diffuse redness, local heat and fever, which external haemorrhoidal thrombosis does not.'
    ],
    predict: { q: 'Something has suddenly prolapsed, but this patient has never had haemorrhoids. Push it back in?', opts: ['Not yet, look inside urgently first', 'Yes, that is what you do with any prolapse', 'Yes, then arrange surgery'], a: 0, step: 3, why: 'A sudden prolapse with no history of haemorrhoids should raise the possibility of a rectal mass. Urgent rectosigmoidoscopy should come before any reduction or surgery.', rows: [29], uk: 0 },
    explain: { q: 'Why should a first, sudden prolapse make you pause?', check: ['It could be a rectal mass, such as adenocarcinoma, a large polyp or a submucosal tumour', 'Urgent rectosigmoidoscopy comes first', 'Reduction or surgery waits until after it'], rows: [29], uk: 0 },
    sources: [
      { t: 'Vergara Torrente JA, Huerta LA, Sanchez CF et al. Benign lesions prolapsing through the anus: a differential diagnostic algorithm and evidence-based surgical management—a narrative review. Frontiers in Surgery. 2026. https://doi.org/10.3389/fsurg.2026.1825956. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fsurg.2026.1825956' },
      { t: 'Piles (haemorrhoids), www.nhs.uk (updated 2026-04-01). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/piles-haemorrhoids/' },
      { t: 'Spiridon E, Ichim C, Anderco P et al. Radiofrequency Ablation for Hemorrhoidal Disease. Life. 2026. https://doi.org/10.3390/life16061025. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/life16061025' }
    ],
    must: ['Rectal bleeding: ruling out bowel cancer'],
    gaps: [
      { t: 'How a clotted external haemorrhoid looks and when to remove it' },
      { t: 'When rectal bleeding needs an urgent cancer referral' },
      { t: 'Haemorrhoids in pregnancy' },
      { t: 'Anal fissure' }
    ]
  },
  // built:Haemorrhoids:end
  // built:Gonorrhoea:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Gonorrhoea': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what gonorrhoea is, symptoms by body site, warning signs, testing, treatment, partners and complications. The gaps list neonatal eye infection and disseminated infection.',
    idea: 'Gonorrhoea is a sexually transmitted infection, and not everyone with it gets symptoms, so testing matters; it is treated with a single dose of antibiotics, and untreated it can cause pelvic inflammatory disease and infertility.',
    steps: [
      { h: 'An STI that can hide', section: 'Pathophysiology', rows: [2, 3], pts: [
        'Gonorrhoea is a sexually transmitted infection passed on through sex without a condom; it is treated with antibiotics and can cause serious health problems if untreated [NHS]',
        'Not everyone with gonorrhoea gets symptoms, so testing matters if infection is possible [NHS]'] },
      { h: 'Symptoms depend on where it is', section: 'Presentation', rows: [4, 5, 6], bridge: 'Where symptoms do appear depends on the part of the body exposed.', pts: [
        'In anyone with a vagina, gonorrhoea may cause yellow or greenish vaginal discharge, burning on passing urine, lower abdominal pain and, rarely, bleeding between periods [NHS]',
        'In anyone with a penis, gonorrhoea may cause burning on passing urine, discharge from the penis and sore testicles [NHS]',
        'Gonorrhoea in other areas exposed to semen or vaginal fluid can cause anal pain, itching and discharge, a sore throat, or red, painful eyes with discharge [NHS]'] },
      { h: 'Test, treat, test again', section: 'Management', rows: [8, 9, 10, 12, 25, 35], bridge: 'People without symptoms can still be tested for gonorrhoea.', pts: [
        'Testing for gonorrhoea may use a swab from the penis or vagina (which may be self-taken), a urine sample, and swabs from the anus, throat or eyes if affected [NHS]',
        'Gonorrhoea is treated with a single dose of antibiotics, by injection or tablets, which can start before test results are back [NHS]',
        { t: 'Neisseria gonorrhoeae has developed resistance to all antibiotic classes used against it. Ceftriaxone is the only first-line option as a single drug before sensitivities are known. [Luckey 2026]', full: 'Because Neisseria gonorrhoeae has developed resistance to all current and previously used classes of antibiotics for gonorrhoea, ceftriaxone is the only remaining option for treating gonorrhoea first line with a single drug before sensitivities are known', uk: 0 },
        'Current and recent sexual partners of someone with gonorrhoea need testing; a sexual health clinic can help the patient contact them, or contact them itself, without naming the patient [NHS]'],
        more: [
        'People without symptoms can still be tested for gonorrhoea, including with a home self-test kit, and may be tested for other STIs too [NHS]',
        { t: 'Culture in gonorrhoea assesses which antibiotics the bacteria are susceptible to, making it valuable in antibiotic resistance or treatment failure [Raccagni 2023]', uk: 0 }] },
      { h: 'If it is not treated', section: 'Complications', rows: [14], bridge: 'Untreated gonorrhoea can cause complications in the eyes, the pelvis, and the testicles or prostate.', pts: [
        { t: 'Untreated gonorrhoea can cause conjunctivitis, pelvic inflammatory disease (which can lead to infertility), and infection of the testicles or prostate. [NHS]', full: 'Untreated gonorrhoea can cause gonococcal conjunctivitis (from touching the eyes after touching infected genital fluid), pelvic inflammatory disease (which can lead to infertility if not treated), and infection in the testicles or prostate (prostatitis)' }],
        read_more: [{ t: 'NHS: Gonorrhoea', url: 'https://www.nhs.uk/conditions/gonorrhoea/' }] }
    ],
    remember: [
      'Not everyone with gonorrhoea gets symptoms, so testing matters.',
      'Untreated, it can cause pelvic inflammatory disease and infertility.'
    ],
    sources: [
      { t: 'Gonorrhoea, www.nhs.uk (updated 2024-12-16). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/gonorrhoea/' },
      { t: 'Luckey A, Balasegaram M, Barbee LA et al. Zoliflodacin versus ceftriaxone plus azithromycin for treatment of uncomplicated urogenital gonorrhoea: an international, randomised, controlled, open-label, phase 3, non-inferiority clinical trial. Lancet (London, England). 2026. https://doi.org/10.1016/S0140-6736(25)01953-1. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1016/S0140-6736(25)01953-1' },
      { t: 'Raccagni AR, Ranzenigo M, Bruzzesi E et al. Neisseria gonorrhoeae Antimicrobial Resistance: The Future of Antibiotic Therapy. Journal of Clinical Medicine. 2023. https://doi.org/10.3390/jcm12247767. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm12247767' }
    ],
    must: ['Infection that has spread to joints or skin', 'When to re-test', 'How long to wait before sex after treatment'],
    gaps: [
      { t: 'Antibiotic dose, and when to re-test' },
      { t: 'Eye infection in newborns' },
      { t: 'Disseminated gonococcal infection' }
    ]
  },
  // built:Gonorrhoea:end
  // built:Chlamydia:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Chlamydia': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers how chlamydia spreads, symptoms by body site, testing, treatment, partners, complications and prevention. The gaps list screening programmes and lymphogranuloma venereum.',
    idea: 'Chlamydia is a sexually transmitted infection that most people with it have no symptoms of, so testing matters; it is treated with antibiotics, and untreated it can cause pelvic inflammatory disease, infertility or ectopic pregnancy.',
    steps: [
      { h: 'A silent STI', section: 'Pathophysiology', rows: [2, 3, 4, 5], pts: [
        'Chlamydia is a sexually transmitted infection, often passed on through sex without a condom, that is treated with antibiotics and can cause serious health problems if untreated [NHS]',
        'Chlamydia spreads through vaginal fluid and semen, during vaginal, oral or anal sex without a condom, or on sex toys and hands [NHS]',
        'Chlamydia in pregnancy can pass to the baby during birth [NHS]',
        'Most people with chlamydia have no symptoms [NHS]'] },
      { h: 'Symptoms when there are any', section: 'Presentation', rows: [6, 7, 8, 37, 38], bridge: 'When chlamydia does cause symptoms, they depend on where the infection is.', pts: [
        'In anyone with a vagina, chlamydia may cause unusual vaginal discharge, bleeding after sex or between periods, burning on passing urine and lower tummy pain [NHS]',
        { t: 'In anyone with a penis it may cause white, cloudy or watery discharge, burning and itching around the penis and testicles, testicular pain and swelling, and burning on passing urine. [NHS]', full: 'In anyone with a penis, chlamydia may cause white, cloudy or watery discharge from the penis, burning and itching around the testicles and penis, testicular pain and swelling, and burning on passing urine' },
        'Chlamydia in other areas exposed to semen or vaginal fluid can cause pain, bleeding and discharge from the bottom, a sore throat, or red, painful eyes with discharge [NHS]',
        { t: 'If testicular torsion is suspected, patients should be referred to a urologist immediately for urgent treatment, while waiting for imaging results [Bao 2025]', uk: "open" },
        'Sudden, severe testicle pain can be caused by testicular torsion (twisting of the testicle), a serious problem that can lead to loss of the testicle if it is not treated quickly [NHS]'] },
      { h: 'Test, treat, test again', section: 'Management', rows: [9, 10, 11, 12, 13, 30, 31, 34], pts: [
        'Testing for chlamydia may use a urine sample or a swab from the penis or vagina (which may be self-taken), and swabs from the anus, throat or eyes if affected [NHS]',
        'People without symptoms can still be tested for chlamydia, including with a home self-test kit sent to a lab, and may be offered tests for other STIs [NHS]',
        'Chlamydia is treated with antibiotics, sometimes started before the test results are back [NHS]',
        'After treatment for chlamydia, a person may need a repeat test to check the infection has gone [NHS]',
        'Current and recent sexual partners of someone with chlamydia need testing, and a sexual health clinic can help the patient contact them or contact them itself [NHS]',
        { t: 'Doxycycline is the first-line treatment for uncomplicated genital chlamydia, with other medicines as alternatives, for example when it is contraindicated [Rodrigues 2022]', uk: 0 }],
        more: [
        { t: 'NAAT for genital chlamydia uses vaginal swabs in females and urine in males, with testing at the exposed site for infection of the rectum or throat [Grygiel-Górniak 2023]', uk: 0 },
        { t: 'Nucleic acid amplification tests (NAATs) are deemed the most sensitive for detecting chlamydia and have since replaced culture as the diagnostic gold standard of choice [Grygiel-Górniak 2023]', uk: 0 }] },
      { h: 'If it is not treated', section: 'Complications', rows: [15, 16, 17, 18, 24], bridge: 'Untreated chlamydia can spread and cause lasting harm.', pts: [
        'Untreated chlamydia can lead to pelvic inflammatory disease (infection of the womb, fallopian tubes and ovaries), which can cause infertility or ectopic pregnancy [NHS]',
        'Untreated chlamydia can also cause infection in the testicles and reactive arthritis (joint pain), which usually gets better after a few months [NHS]',
        'Complications of chlamydia are easier to treat the sooner treatment starts [NHS]',
        'To avoid getting chlamydia and spreading it to others, people should not share sex toys, or should wash them and cover them with a new condom before someone else uses them [NHS]'],
        more: [
        'Reactive arthritis from chlamydia shows arthritis of a few joints on different sides, usually in the legs, with sausage-shaped digits or heel pain, and may come with urethritis and uveitis [Grygiel-Górniak 2023]'],
        read_more: [{ t: 'NHS: Chlamydia', url: 'https://www.nhs.uk/conditions/chlamydia/' }] }
    ],
    remember: [
      'Most people with chlamydia have no symptoms, so testing matters.',
      'It is treated with antibiotics; partners need testing too.',
      'Untreated, it can cause pelvic inflammatory disease, infertility or ectopic pregnancy.'
    ],
    sources: [
      { t: 'Chlamydia, www.nhs.uk (updated 2024-10-24). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/chlamydia/' },
      { t: 'Bao B, Wen H, Wang F et al. Inflammation of the male reproductive system: clinical aspects and mechanisms. Frontiers in Endocrinology. 2025. https://doi.org/10.3389/fendo.2025.1547020. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fendo.2025.1547020' },
      { t: 'Testicle pain, www.nhs.uk (updated 2025-06-26). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/testicle-pain/' },
      { t: 'Rodrigues R, Marques L, Vieira-Baptista P et al. Therapeutic Options for Chlamydia trachomatis Infection: Present and Future. Antibiotics. 2022. https://doi.org/10.3390/antibiotics11111634. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/antibiotics11111634' },
      { t: 'Grygiel-Górniak B, Folga BA. Chlamydia trachomatis —An Emerging Old Entity?. Microorganisms. 2023. https://doi.org/10.3390/microorganisms11051283. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/microorganisms11051283' }
    ],
    must: ['Sudden testicular pain: ruling out torsion', 'How long to wait before sex after treatment', 'Treatment in pregnancy'],
    gaps: [
      { t: 'Screening programmes' }
    ]
  },
  // built:Chlamydia:end
  // built:Vertigo:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Vertigo': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what vertigo is, its common causes, warning signs, assessment, treatment and driving. The gaps list the head-movement tests by name, telling central from peripheral vertigo, and repositioning manoeuvres.',
    idea: 'Vertigo is a feeling that you or everything around you is spinning, more than just feeling dizzy; it is most often caused by inner ear problems, often gets better on its own, and needs emergency help when it comes with signs such as double vision, trouble speaking or weakness.',
    steps: [
      { h: 'More than dizzy', section: 'Pathophysiology', rows: [2, 3, 4], pts: [
        'Vertigo is a feeling that you or everything around you is spinning, enough to affect balance, which is more than just feeling dizzy [NHS]',
        'A vertigo attack can last from a few seconds to hours, and severe vertigo can last many days or months [NHS]',
        'Vertigo often gets better without treatment, but a GP should be seen if it keeps coming back or affects daily life [NHS]'] },
      { h: 'Mostly the inner ear', section: 'Pathophysiology', rows: [11, 12], bridge: 'The most common causes of vertigo are inner ear problems.', pts: [
        { t: 'The commonest causes are inner ear problems: BPPV (set off by certain head movements), labyrinthitis, vestibular neuritis, and Ménière\'s disease, a rare condition that sometimes involves tinnitus or hearing loss. [NHS]', full: 'The most common causes of vertigo are inner ear problems: benign paroxysmal positional vertigo (BPPV), where specific head movements cause it, labyrinthitis (an inner ear infection from a cold or flu virus), vestibular neuritis (inflamed vestibular nerve), and Ménière\'s disease, a rare condition that sometimes involves tinnitus or hearing loss' },
        'Other causes of vertigo include migraine and some medicines (the leaflet shows if vertigo is a listed side effect), and sometimes the cause is unknown [NHS]'] },
      { h: 'Warning signs', section: 'Presentation', rows: [7], bridge: 'Some symptoms alongside vertigo need urgent help.', pts: [
        'A person with vertigo should call 999 or go to A&E if they also have double vision or vision loss, hearing loss, trouble speaking, or weakness, numbness or tingling in an arm or leg [NHS]'] },
      { h: 'Telling the ear from the brain', section: 'Investigations', rows: [19, 32], pts: [
        'People with vestibular neuritis are generally able to stand unaided, unlike the pronounced instability of the trunk seen in some acute cerebellar disorders such as stroke [Kaski 2025]',
        'In a suspected posterior circulation stroke, early non-contrast CT and diffusion-weighted MRI have limited sensitivity, so an early scan can miss it [Seetge 2026]'] },
      { h: 'Assessment and treatment', section: 'Management', rows: [5, 8, 9, 10, 26], bridge: 'A GP assessing vertigo asks about symptoms to find the cause.', pts: [
        { t: 'A GP asks about symptoms to find the cause, may test balance by moving quickly from sitting to lying (which can bring on symptoms), and may refer to a specialist. [NHS]', full: 'A GP assessing vertigo asks about symptoms to find the cause, may do a simple test of moving quickly from sitting to lying to check balance, which could bring on symptoms, and may refer to a specialist' },
        'To ease vertigo, a person with vertigo should avoid bending over to pick things up (squatting instead) and stretching the neck, for example reaching up to a high shelf [NHS]',
        'Most people with vertigo get better without treatment; otherwise treatment depends on the cause, and may include antibiotics for an infection, balance exercises, or sometimes antihistamines [NHS]',
        'Drivers with vertigo must tell the DVLA [NHS]',
        { t: 'Typical benign positional vertigo of the posterior canal can usually be treated effectively and immediately with an Epley or a Semont manoeuvre by a physiotherapist, audiologist or doctor [Halmágyi 2023]', uk: 0 }],
        read_more: [{ t: 'NHS: Vertigo', url: 'https://www.nhs.uk/conditions/vertigo/' }] }
    ],
    remember: [
      'Vertigo is a spinning feeling, more than just feeling dizzy.',
      'Most causes are inner ear problems: BPPV, labyrinthitis, vestibular neuritis and Ménière\'s disease.',
      'Vertigo with double vision, trouble speaking or limb weakness means 999.'
    ],
    sources: [
      { t: 'Vertigo, www.nhs.uk (updated 2023-05-02). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/vertigo/' },
      { t: 'Kaski D. Acute vertigo: stroke or not?. Current Opinion in Neurology. 2025. https://doi.org/10.1097/WCO.0000000000001444. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1097/WCO.0000000000001444' },
      { t: 'Seetge J, Tarnutzer AA. Diagnostic challenges in posterior circulation ischemic stroke presenting with acute dizziness and vertigo. Frontiers in Neurology. 2026. https://doi.org/10.3389/fneur.2026.1960712. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fneur.2026.1960712' },
      { t: 'Halmágyi GM, Akdal G, Welgampola MS et al. Neurological update: neuro-otology 2023. Journal of Neurology. 2023. https://doi.org/10.1007/s00415-023-11922-9. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s00415-023-11922-9' }
    ],
    must: ['Sudden severe headache with vertigo', 'Signs of a stroke at the back of the brain', 'Which treatment goes with which cause, such as repositioning manoeuvres'],
    gaps: [
      { t: 'Telling inner ear vertigo from a stroke' },
      { t: 'Head-movement tests and repositioning manoeuvres' }
    ]
  },
  // built:Vertigo:end
  // built:Giant cell arteritis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Giant cell arteritis': {
    shape: 'emergency',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and two open-access review articles (CC BY 4.0). Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what giant cell arteritis is, its main symptoms, why it is urgent, why steroids start before it is confirmed, what the tests can miss, and staying on steroids. The gaps list the age it usually starts and steroid doses.',
    idea: 'Giant cell arteritis is inflammation of arteries. Narrowing and thrombosis of the vessels cause jaw claudication and eye problems, and without quick treatment it can lead to stroke and blindness.',
    steps: [
      { h: 'What is inflamed?', section: 'Pathophysiology', rows: [2, 16, 18, 19], pts: [
        'Giant cell arteritis (temporal arteritis) is inflammation of arteries, especially those at the temples, and is serious and needs urgent treatment [NHS]',
        'In giant cell arteritis, narrowing and thrombosis of vessels from thickening of the intima is responsible for the jaw claudication and the eye problems [Szekeres 2022]'],
        more: [
        'The strongest risk factor for giant cell arteritis is ageing; other risk factors are a history of vascular disease, smoking, low body mass index and early menopause [Bilton 2023]',
        'In giant cell arteritis, cytokines, particularly interleukin-6, are responsible for constitutional signs such as fever, malaise and myalgia [Szekeres 2022]'] },
      { h: 'How does it show?', section: 'Presentation', rows: [4, 20, 21, 33, 35, 44], bridge: 'Narrowing and thrombosis explain the jaw claudication and the eye problems. The main symptoms depend on the arteries affected.', pts: [
        { t: 'Main symptoms, depending on the arteries affected: frequent, severe headaches; temple or scalp pain or tenderness; jaw pain while eating or talking; double vision or loss of vision. [NHS]', full: 'The main symptoms of giant cell arteritis (temporal arteritis), which depend on the arteries affected, are frequent, severe headaches, pain or tenderness at the temples or on the scalp, jaw pain while eating or talking, and vision problems such as double vision or loss of vision in one or both eyes' },
        'General symptoms of temporal arteritis are common, such as flu-like symptoms, unintentional weight loss, depression and tiredness [NHS]',
        'A patient may develop polymyalgia rheumatica or giant cell arteritis alone, both together, or at different times in their life [Farinango 2022]',
        { t: 'Up to 50% have constitutional symptoms such as fever, weight loss, night sweats, loss of appetite, malaise and depression. These may point to a systemic cause, not an eye cause or a pain syndrome such as migraine, but many systemic conditions show them. [Bilton 2023]', full: 'Up to 50% of people with giant cell arteritis have constitutional symptoms such as fever, weight loss, night sweats, loss of appetite, malaise and depression; these may help narrow the differential diagnosis from an eye cause or a pain syndrome, such as migraine or cluster headache, to a systemic cause, although many systemic conditions can show these symptoms' }],
        more: [
        { t: 'Large vessel disease can cause limb claudication or absent pulses, and chest or back pain if the aorta is involved. [Bilton 2023]', full: 'Large vessel giant cell arteritis can cause intermittent limb claudication or absent pulses, depending on the vessels affected, and chest or back pain if the aorta is involved' },
        { t: 'Visual symptoms include amaurosis fugax, double vision and devastating visual loss (eye findings listed in the full wording). [Bilton 2023]', full: 'Visual symptoms of giant cell arteritis include amaurosis fugax, double vision and devastating visual loss; the most common eye findings include anterior and posterior ischaemic optic neuropathy, large cotton wool spots around the disc, central or cilioretinal artery occlusion and oculomotor nerve palsy' }] },
      { h: 'Why can\'t it wait?', section: 'Complications', rows: [6, 9, 31, 32, 45, 46], bridge: 'Loss of vision is one of those symptoms, and a person being assessed who has vision problems should have a same-day hospital eye appointment.', pts: [
        'Anyone who thinks they might have temporal arteritis should ask for an urgent GP appointment or get help from NHS 111, because without quick treatment it can lead to stroke and blindness [NHS]',
        'Visual loss from giant cell arteritis has a poor outcome, with little chance of recovery [Bilton 2023]',
        'A person being assessed for temporal arteritis who has vision problems should have a same-day appointment with an ophthalmologist in a hospital eye department [NHS]',
        { t: 'Flares of giant cell arteritis may cause permanent vision loss, cerebral ischaemia or aortic aneurysm if not treated promptly with corticosteroids [Szekeres 2022]', uk: 0 }],
        more: [
        { t: 'Vision loss is often due to arteritic anterior ischaemic optic neuropathy, from blockage of the short posterior ciliary arteries. The optic disc shows "chalk white" swelling, possibly with haemorrhage and cotton-wool spots. [Szekeres 2022]', full: 'Vision loss in giant cell arteritis (GCA) is often due to arteritic anterior ischaemic optic neuropathy, caused by blockage of the short posterior ciliary arteries that supply the choroid and optic disc; on fundoscopic examination it appears as "chalk white" swelling of the optic disc, possibly with haemorrhage and cotton-wool spots' },
        'Vision loss in giant cell arteritis (GCA) may less commonly be due to posterior ischaemic optic neuropathy or central retinal artery occlusion [Szekeres 2022]'] },
      { h: 'Treat before you\'re sure', section: 'Management', rows: [6, 7, 9, 10, 27], bridge: 'Lost vision has little chance of recovery, so treatment does not wait for proof.', pts: [
        'Temporal arteritis is treated with steroid medicine, usually prednisolone, started before the diagnosis is confirmed because of the risk of vision loss if it is not treated quickly [NHS]',
        { t: 'High-dose glucocorticoids should be started once giant cell arteritis (GCA) is suspected [Bilton 2023]', uk: 0 }],
        flow: { cap: 'When giant cell arteritis is suspected', steps: [
          { t: 'Urgent GP appointment or help from NHS 111' },
          { t: 'High-dose steroids once it is suspected, before it is confirmed' },
          { ask: 'Any vision problems?', paths: [{ if: 'Yes', then: 'Same-day hospital eye appointment as well' }, { if: 'No' }] },
          { t: 'Blood tests and referral to a specialist' }], src: 'NHS; Bilton 2023', uk: 0 } },
      { h: 'Then look for proof', section: 'Investigations', rows: [7, 8, 23, 25, 40, 41], bridge: 'Steroids have started, but the diagnosis is still not confirmed. No single blood test will settle it.', pts: [
        'A GP assessing temporal arteritis asks about symptoms and examines the temples, then arranges blood tests and referral to a specialist [NHS]',
        'Further tests for temporal arteritis may include an ultrasound scan of the temples or a temporal artery biopsy under local anaesthetic to look for signs of the condition [NHS]',
        { t: 'No routine blood marker definitively diagnoses it: CRP, ESR or plasma viscosity, and platelets are not specific, but with the clinical findings, imaging or biopsy they may add certainty. [Bilton 2023]', full: 'No routine blood marker definitively diagnoses giant cell arteritis: CRP, ESR or plasma viscosity, and platelet count are not specific, but used together with the clinical findings, vascular imaging or biopsy they may add diagnostic certainty', uk: 0 },
        'ESR and CRP have been normal in some people with giant cell arteritis [Bilton 2023]',
        'A false-negative temporal artery biopsy is usually due to patchy disease, where inflamed areas of artery alternate with normal areas (skip lesions) [Monti 2023]'],
        more: [
        { t: 'Typical ultrasound finding: a dilated superficial temporal artery with a dark, non-compressible halo in its wall, though the halo is not pathognomonic. [Szekeres 2022]', full: 'The typical ultrasound finding in giant cell arteritis is a dilated superficial temporal artery with a non-compressible, dark (hypoechoic) halo in the vessel wall, though this halo sign is not unique to the condition' }] },
      { h: 'Staying safe on steroids', section: 'Management', rows: [11, 12, 13, 14, 15, 28, 29, 34], bridge: 'The lower steroid dose may go on for several years, and it should not be stopped suddenly unless a doctor says so.', pts: [
        { t: 'Steroids come in two stages: a high dose for a few weeks to control symptoms, then a lower dose for longer, possibly years; a few people need them for life. [NHS]', full: 'Steroid treatment for temporal arteritis has two stages: a high initial dose for a few weeks to control symptoms, then a lower dose over a longer time, possibly several years; a small number of people need steroids for life' },
        'A prescribed course of steroids for temporal arteritis should not be stopped suddenly unless a doctor says so, because stopping could make the person very ill [NHS]',
        { t: 'Gradual, controlled steroid reduction is imperative, to balance the risk of flare or relapse against the risk of metabolic side effects. [Bilton 2023]', full: 'In giant cell arteritis, gradual and controlled glucocorticoid reduction is imperative, to balance the risk of flare or relapse against the risk of metabolic side effects; the burden of side effects from long-term glucocorticoids, and their management, are well known', uk: 0 },
        { t: 'A bisphosphonate may protect against osteoporosis on prednisolone, and immunosuppressants can let the steroid dose come down and help stop it returning. [NHS]', full: 'People with temporal arteritis may also take a bisphosphonate to lower the risk of osteoporosis on prednisolone, and immunosuppressants to allow the steroid dose to be reduced and help stop the condition returning' },
        { t: 'Other medicines may include low-dose aspirin to lower stroke or heart attack risk, and a PPI to protect the stomach from prednisolone. [NHS]', full: 'Other medicines for temporal arteritis may include low-dose aspirin to lower the risk of stroke or heart attack, and a proton pump inhibitor to lower the risk of indigestion or a stomach ulcer from prednisolone' },
        { t: 'Sources differ on aspirin: a review finds not good enough evidence to consider it as an add-on, and its bleeding risk matters, especially with steroids. [Bilton 2023]', full: 'In giant cell arteritis, there is not good enough evidence to consider low-dose aspirin as an adjunctive (add-on) treatment, and clinicians must recognise its established bleeding (haemorrhagic) risks, especially when it is taken with glucocorticoids', uk: 0 }],
        more: [
        'People treated for temporal arteritis have regular follow-ups to check progress and look for side effects [NHS]',
        'Tocilizumab, a monoclonal antibody that blocks the interleukin-6 receptor, has significant glucocorticoid-sparing effects in new-onset and relapsing giant cell arteritis [Bilton 2023]'],
        read_more: [{ t: 'NHS: Temporal arteritis', url: 'https://www.nhs.uk/conditions/temporal-arteritis/' }] }
    ],
    remember: [
      'In suspected giant cell arteritis, vision problems need a same-day hospital eye appointment.',
      { t: 'Start high-dose steroids once giant cell arteritis is suspected, before it is confirmed.', uk: 0 },
      'Do not stop the steroids suddenly unless a doctor says so.'
    ],
    predict: { q: 'You suspect giant cell arteritis, but nothing has confirmed it yet. When should high-dose steroids start?', opts: ['Once it is suspected', 'Once a biopsy confirms it', 'Once a blood test confirms it'], a: 0, step: 3, why: 'They start before the diagnosis is confirmed because of the risk of vision loss if it is not treated quickly.', rows: [10, 27], uk: 0 },
    explain: { q: 'Why do steroids start before giant cell arteritis is confirmed?', check: ['There is a risk of vision loss if it is not treated quickly', 'Lost vision has little chance of recovery', 'So high-dose steroids start once it is suspected'], rows: [10, 27, 31], uk: 0 },
    sources: [
      { t: 'Temporal arteritis, www.nhs.uk (updated 2023-08-14). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/giant-cell-arteritis/' },
      { t: 'Szekeres D, Al Othman B. Current developments in the diagnosis and treatment of giant cell arteritis. Frontiers in Medicine. 2022. https://doi.org/10.3389/fmed.2022.1066503. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fmed.2022.1066503' },
      { t: 'Bilton EJ, Mollan SP. Giant cell arteritis: reviewing the advancing diagnostics and management. Eye. 2023. https://doi.org/10.1038/s41433-023-02433-y. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41433-023-02433-y' },
      { t: 'Farinango M, Ansary A, Dakka A et al. Is Tocilizumab Effective and Safe in Polymyalgia Rheumatica and Giant-Cell Arteritis With Polymyalgia Rheumatica?. Cureus. 2022. https://doi.org/10.7759/cureus.27606. Licensed under CC BY 3.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.27606' },
      { t: 'Monti S, Schäfer VS, Muratore F et al. Updates on the diagnosis and monitoring of giant cell arteritis. Frontiers in Medicine. 2023. https://doi.org/10.3389/fmed.2023.1125141. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fmed.2023.1125141' }
    ],
    must: ['Where methotrexate fits'],
    gaps: [
      { t: 'The age it usually starts (written, but waiting for a second source)' },
      { t: 'Steroid doses' },
      { t: 'Whether blood tests are taken before the first steroid dose' }
    ]
  },
  // built:Giant cell arteritis:end
  // built:Retinal detachment:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Retinal detachment': {
    shape: 'emergency',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what retinal detachment is, its warning signs, when floaters are harmless, why it happens, surgery and recurrence. The gaps list positioning and recovery after surgery (held by the figures check) and which surgery suits which tear.',
    idea: 'Retinal detachment is when the retina comes loose and needs rapid treatment to protect vision; new floaters, flashes or a dark curtain across vision need urgent help, and surgery usually stops the eyesight getting worse.',
    steps: [
      { h: 'The retina comes loose', section: 'Pathophysiology', rows: [2, 12, 18], pts: [
        'Retinal detachment occurs when the retina, the thin layer at the back of the eye, comes loose and needs rapid treatment to avoid permanent effects on vision [NHS]',
        { t: 'It usually follows posterior vitreous detachment, an ageing change in the eye gel; risk is higher with short sight, previous eye surgery, eye injury or a family history. [NHS]', full: 'Retinal detachment usually results from posterior vitreous detachment, a change in the gel that can happen with ageing. Why it leads to detachment in some people is unclear and there is no action to prevent it. Risk is higher with short-sightedness, previous eye surgery such as cataract surgery, eye injury or a family history of detachment' },
        'A full-thickness break in the retina is a main step in rhegmatogenous detachment because it lets liquefied vitreous reach the space beneath the retina [Davidović 2024]'] },
      { h: 'Warning signs', section: 'Presentation', rows: [3, 4, 15], pts: [
        'A detached retina can cause floaters resembling dots or lines, light flashes, a dark curtain or shadow, or visual changes such as blurring [NHS]',
        'The NHS advises urgent help from NHS 111 for floaters that appear or increase suddenly, light flashes, a dark curtain or shadow moving across vision, or sudden blurred eyesight [NHS]',
        { t: 'Get urgent optician or NHS 111 help for new or sudden floaters or flashes, a moving dark curtain, blur or eye pain, or floaters after surgery or an injury. [NHS]', full: 'The NHS recommends urgent optician or NHS 111 help for first-time or sudden floaters or flashes, a sudden increase, a moving dark curtain or shadow, accompanying blur or eye pain, or floaters after surgery or an injury. These may signal a serious problem at the back of the eye that could affect vision permanently without prompt care' }] },
      { h: 'Harmless floaters', section: 'Presentation', rows: [14, 16, 17], bridge: 'Long-standing floaters that are not getting worse are usually harmless.', pts: [
        'Floaters and flashes are usually harmless especially when longstanding, not worsening and without an effect on vision [NHS]',
        { t: 'Floaters and flashes are common, especially in older people, and usually come from harmless gel changes, but sometimes from retinal detachment. [NHS]', full: 'Floaters and flashes are common particularly in older people, and usually come from harmless changes in the eye gel called posterior vitreous detachment. They sometimes result from retinal detachment, which is serious and can permanently affect vision without treatment, and can occur for no apparent reason' },
        { t: 'An optician checks the eyes and decides if an ophthalmologist should see them; treatment is only needed if vision could be affected. [NHS]', full: 'An optician assessing problematic floaters or flashes checks the eyes to decide if an ophthalmologist should investigate or treat further. Treatment is usually needed only if the problem could affect vision' }] },
      { h: 'How urgent is surgery?', section: 'Management', rows: [23, 24], pts: [
        { t: 'Retinal detachment without macular involvement (macula on), especially of recent onset, is considered a surgical emergency [Danese 2022]', uk: 0 },
        'Delayed surgery for retinal detachment risks further detachment, proliferative vitreoretinopathy, worse function if the macula becomes involved, and blindness of the affected eye [Danese 2022]'] },
      { h: 'Surgery', section: 'Management', rows: [5, 6, 7, 8, 11, 13, 37], pts: [
        'Tests suggesting detachment or that the retina has started to come away as a tear lead to hospital referral for surgery [NHS]',
        'Retinal surgery usually prevents further deterioration in eyesight [NHS]',
        { t: 'Surgery may replace the eye gel (vitrectomy), use a band (scleral buckling), a gas bubble (pneumatic retinopexy), or seal a tear with laser or freezing. [NHS]', full: 'Surgery to reattach a retina or repair a tear may involve replacing the gel in the eye by vitrectomy, using a small band to bring the eye wall and retina together by scleral buckling, placing a gas bubble to press the retina against the back of the eye by pneumatic retinopexy, or sealing the tear by laser or freezing treatment' },
        'Retinal surgery is usually done with local anaesthesia so the patient is awake with the eye numbed, and an overnight stay is not normally needed [NHS]',
        'Worsening pain, redness or blurring after surgery warrants calling the hospital or going to A&E because further treatment may be needed [NHS]',
        'Retinal detachment can recur and people whose symptoms return should get medical help as soon as possible [NHS]'],
        more: [
        'After retinal surgery that leaves a gas bubble in the eye, people may need to avoid flying [NHS]'],
        read_more: [{ t: 'NHS: Detached retina', url: 'https://www.nhs.uk/conditions/detached-retina-retinal-detachment/' }] }
    ],
    remember: [
      'New floaters, flashes or a dark curtain across vision need urgent help.',
      'Long-standing floaters that are not getting worse are usually harmless.',
      'Surgery usually stops the eyesight getting worse.'
    ],
    sources: [
      { t: 'Detached retina (retinal detachment), www.nhs.uk (updated 2023-08-04). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/detached-retina-retinal-detachment/' },
      { t: 'Davidović S, Babović S, Miljković A et al. Updates on Treatment Modalities for Primary Rhegmatogenous Retinal Detachment Repair. Diagnostics. 2024. https://doi.org/10.3390/diagnostics14141493. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diagnostics14141493' },
      { t: 'Floaters and flashes in the eyes, www.nhs.uk (updated 2023-06-20). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/floaters-and-flashes-in-the-eyes/' },
      { t: 'Danese C, Lanzetta P. Optical Coherence Tomography Findings in Rhegmatogenous Retinal Detachment: A Systematic Review. Journal of Clinical Medicine. 2022. https://doi.org/10.3390/jcm11195819. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm11195819' }
    ],
    must: ['Same-day eye assessment when sight is affected'],
    gaps: [
      { t: 'Positioning and recovery after surgery' }
    ]
  },
  // built:Retinal detachment:end
  // built:Cushing's syndrome:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Cushing\'s syndrome': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what causes too much cortisol, Cushing\'s disease, symptoms, tests, treatment by cause and complications. The gaps list the dexamethasone suppression test, ectopic ACTH and how steroids are reduced.',
    idea: 'Cushing\'s syndrome is caused by too much cortisol, most often from taking high-dose steroid medicine for a long time, and sometimes from a small growth in the pituitary or adrenal glands; treatment depends on the cause.',
    steps: [
      { h: 'Too much cortisol', section: 'Pathophysiology', rows: [2, 3, 4, 5, 6], pts: [
        'Cushing\'s syndrome is a rare condition caused by too much of the hormone cortisol in the body [NHS]',
        'The most common cause of Cushing\'s syndrome is taking high-dose steroid medicine, such as hydrocortisone or prednisolone, for a long time [NHS]',
        { t: 'A small non-cancerous growth in the pituitary gland (near the brain) or the adrenal glands (near the kidneys) can sometimes cause too much cortisol to be released. [NHS]', full: 'A small non-cancerous growth in the pituitary gland (near the brain) or the adrenal glands (near the kidneys) can sometimes cause too much cortisol to be released, causing Cushing\'s syndrome' },
        'When Cushing\'s syndrome is caused by a problem with the pituitary gland, it is called Cushing\'s disease [NHS]',
        'Cushing\'s syndrome is much more common in women than in men, although anyone can get it [NHS]'] },
      { h: 'What too much cortisol looks like', section: 'Presentation', rows: [7, 8, 9], bridge: 'Symptoms often come on gradually.', pts: [
        { t: 'Symptoms include extra fat on the neck, upper back and tummy with thin-looking arms and legs, a red round face, easy bruising, stretch marks and weakness at the tops of the arms and legs. [NHS]', full: 'Symptoms of Cushing\'s syndrome, which often come on gradually, include extra fat on the neck, upper back, chest and tummy with arms and legs that may look thin, a red round face (redness harder to see on brown or black skin), easy bruising and stretch marks on the tummy, hips, breasts and under the arms, and muscle weakness, especially at the tops of the arms and legs' },
        { t: 'Other symptoms include low sex drive, mood changes such as irritability, anxiety or depression, irregular or stopped periods, and excess hair growth. [NHS]', full: 'Other symptoms of Cushing\'s syndrome include low sex drive, mood changes such as irritability, anxiety or depression, irregular or stopped periods, and excessive hair growth (hirsutism)' },
        'Cushing\'s syndrome is rare in children, and in a child the main symptoms are obesity and being short for their age [NHS]'] },
      { h: 'Checking cortisol', section: 'Investigations', rows: [10, 11, 12, 18, 19, 21, 22], bridge: 'Symptoms, especially in someone taking steroids, are a reason to see a GP.', pts: [
        'People with symptoms of Cushing\'s syndrome, especially if they take steroid medicine, should see a GP (non-urgent) [NHS]',
        'A GP who suspects Cushing\'s syndrome can arrange a check of the cortisol level in a blood, urine or saliva sample [NHS]',
        { t: 'First rule out long-term steroid treatment as the cause, and assess how likely Cushing\'s syndrome is from its relatively specific signs. [Yorke 2017]', full: 'Before testing for Cushing\'s syndrome, long-term steroid treatment as the cause should be ruled out first, and the likelihood of Cushing\'s syndrome assessed from its relatively specific signs' },
        { t: 'People with high cortisol may be referred to an endocrinologist for tests of the pituitary and adrenal glands, such as blood tests and scans of the brain and kidneys. [NHS]', full: 'People with suspected Cushing\'s syndrome who have high cortisol may be referred to an endocrinologist for further tests of the pituitary and adrenal glands, which may include blood tests and scans of the brain and kidneys' },
        'To diagnose Cushing\'s syndrome, at least two first-line tests should be abnormal [Yorke 2017]',
        'Once Cushing\'s syndrome (CS) is confirmed, plasma ACTH is measured to find the type: a high level suggests an ACTH-dependent cause, and a suppressed level indicates an ACTH-independent one [Wright 2023]'],
        more: [
        'In Cushing\'s syndrome, a raised ACTH is typically followed by a pituitary MRI, because ACTH-dependent disease most commonly comes from a corticotroph pituitary adenoma [Wright 2023]'] },
      { h: 'Treat the cause', section: 'Management', rows: [13, 14, 15, 20], bridge: 'Treatment depends on the cause and how severe the symptoms are.', pts: [
        { t: 'Treatment depends on the cause: gradually cutting down steroid medicine when steroids are the cause, or medicine to control how much cortisol the adrenal glands make. [NHS]', full: 'Treatment for Cushing\'s syndrome depends on the cause and how severe the symptoms are, and can include gradually cutting down steroid medicine when steroids are the cause, or medicine to control how much cortisol the adrenal glands make' },
        'If the adrenal glands are suppressed, stopping a topical steroid suddenly is dangerous, and the person is likely to need oral steroid replacement [GOV.UK]',
        { t: 'Other treatments include radiotherapy or surgery for a pituitary growth, or surgery on the adrenal glands; removing both adrenals means lifelong hormone replacement. [NHS]', full: 'Other treatments for Cushing\'s syndrome include radiotherapy to get rid of a non-cancerous pituitary growth, surgery to remove a growth in the pituitary or adrenal glands, or surgery to remove the adrenal glands, after which medicines to replace adrenal hormones are needed for life' },
        'After treatment for Cushing\'s syndrome, the cortisol level is checked again, and further treatment may be needed if it is still high [NHS]'] },
      { h: 'If it is not treated', section: 'Complications', rows: [16], bridge: 'Untreated, too much cortisol harms many systems.', pts: [
        { t: 'Untreated, it can cause heart attack and stroke, high blood pressure, type 2 diabetes, blood clots, osteoporosis and kidney stones. [NHS]', full: 'Untreated Cushing\'s syndrome can cause serious problems including heart attack and stroke, high blood pressure, type 2 diabetes, a higher risk of blood clots, weakened bones (osteoporosis) and kidney stones' }],
        read_more: [{ t: 'NHS: Cushing\'s syndrome', url: 'https://www.nhs.uk/conditions/cushings-syndrome/' }] }
    ],
    remember: [
      'Cushing\'s syndrome is too much cortisol; the commonest cause is long-term high-dose steroid medicine.',
      'Cushing\'s disease means the cause is in the pituitary gland.',
      'Treatment depends on the cause.'
    ],
    sources: [
      { t: 'Cushing\'s syndrome, www.nhs.uk (updated 2025-03-19). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/cushings-syndrome/' },
      { t: 'Yorke E, Atiase Y, Akpalu J et al. Screening for Cushing Syndrome at the Primary Care Level: What Every General Practitioner Must Know. International Journal of Endocrinology. 2017. https://doi.org/10.1155/2017/1547358. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1155/2017/1547358' },
      { t: 'Wright K, van Rossum EFC, Zan E et al. Emerging diagnostic methods and imaging modalities in cushing’s syndrome. Frontiers in Endocrinology. 2023. https://doi.org/10.3389/fendo.2023.1230447. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fendo.2023.1230447' },
      { t: 'Topical steroids: introduction of new labelling and a reminder of the possibility of severe side effects, including Topical Steroid Withdrawal Reactions , www.gov.uk (updated 2024-05-29). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/drug-safety-update/topical-steroids-introduction-of-new-labelling-and-a-reminder-of-the-possibility-of-severe-side-effects-including-topical-steroid-withdrawal-reactions' }
    ],
    must: ['Why long-term steroids are not stopped suddenly', 'Which cortisol test is used first'],
    gaps: [
      { t: 'Dexamethasone suppression test' },
      { t: 'Ectopic ACTH' },
      { t: 'How steroid doses are reduced' }
    ]
  },
  // built:Cushing's syndrome:end
  // built:Anxiety:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Anxiety': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers generalised anxiety disorder: what it is, symptoms, how it differs from ordinary worry, diagnosis, treatment steps and self-help. The gaps list panic disorder, phobias and other anxiety disorders, and screening questionnaires.',
    idea: 'Generalised anxiety disorder (GAD) is a common condition in which worry about many different things is hard to control and affects daily life; a GP usually advises talking therapy such as CBT first, then medicine such as an SSRI.',
    steps: [
      { h: 'Worry that will not let go', section: 'Pathophysiology', rows: [2, 3], pts: [
        'Generalised anxiety disorder (GAD) is a common mental health condition in which a person often feels very anxious about many different things [NHS]',
        'The main symptom of GAD is stress or worry that is hard to control and affects daily life [NHS]'] },
      { h: 'More than just worry', section: 'Presentation', rows: [4, 5, 6, 7], bridge: 'GAD shows in the body and mood as well as the mind.', pts: [
        { t: 'Other symptoms can include poor sleep, restlessness, irritability, poor concentration, tiring easily, feeling tense, stomach problems, palpitations, dizziness and low mood. [NHS]', full: 'Other symptoms of GAD may include poor sleep, restlessness, irritability, poor concentration, tiring easily, feeling tense, stomach problems, palpitations, light-headedness or dizziness, and low mood or depression' },
        'Having more than one anxiety disorder at the same time, such as panic disorder or phobias alongside GAD, is common [NHS]',
        'Feeling anxious sometimes does not always mean GAD; GAD is more likely when anxiety is present most of the time and affects everyday life [NHS]',
        'A GP may diagnose GAD when a person has the typical symptoms and often worries about many things, their anxiety affects daily life, and they find their feelings hard to control [NHS]'] },
      { h: 'Talking therapy first', section: 'Management', rows: [8, 9, 10, 11, 12], bridge: 'Treatment comes in steps.', pts: [
        'For GAD, a GP will usually advise trying talking therapies before prescribing medicine or referring to a specialist [NHS]',
        'Talking therapy that a GP may offer for GAD is usually cognitive behavioural therapy (CBT) with a therapist, alone or in a group [NHS]',
        'Medicine that a GP may offer for GAD is usually a type of antidepressant called an SSRI [NHS]',
        'A GP may refer a person with GAD to a community mental health team of specialists who can help create a treatment plan [NHS]',
        'Treatment for GAD can help manage symptoms, but it may take time [NHS]'],
        flow: { cap: 'Treatment steps for GAD', steps: [
          { t: 'Talking therapy first, usually CBT' },
          { t: 'Medicine, usually an SSRI antidepressant' },
          { t: 'Referral to a community mental health team if needed' }], src: 'NHS' } },
      { h: 'Helping yourself', section: 'Management', rows: [13, 14], bridge: 'Some habits make anxiety harder to control.', pts: [
        { t: 'People with GAD are advised not to use lots of caffeine, which can disrupt sleep and make anxiety harder to control, nor alcohol, cigarettes, gambling or drugs to relieve anxiety. [NHS]', full: 'People with GAD are advised not to use lots of coffee, tea, cola or energy drinks, as caffeine can disrupt sleep and make anxiety harder to control, nor alcohol, cigarettes, gambling or drugs to relieve anxiety, as these all contribute to poor mental health' },
        'People with GAD are advised not to avoid situations that make them anxious, but to build up time in them slowly to reduce anxiety gradually [NHS]'],
        read_more: [{ t: 'NHS: Generalised anxiety disorder in adults', url: 'https://www.nhs.uk/conditions/generalised-anxiety-disorder/' }] }
    ],
    remember: [
      'GAD is worry about many things that is hard to control and affects daily life.',
      'Feeling anxious sometimes does not always mean GAD.',
      'Talking therapy (usually CBT) comes first, then medicine, usually an SSRI.'
    ],
    sources: [
      { t: 'Generalised anxiety disorder (GAD), www.nhs.uk (updated 2024-10-22). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/generalised-anxiety-disorder/' }
    ],
    must: ['Asking about suicide and self-harm'],
    gaps: [
      { t: 'Panic disorder and phobias' },
      { t: 'How long SSRIs are taken, and side effects' }
    ]
  },
  // built:Anxiety:end
  // built:Hyperlipidaemia:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Hyperlipidaemia': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and two open-access reviews. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers how LDL makes a plaque, causes and clues, deciding on treatment, how statins work, who should not take them, interactions, and other medicines. The gaps list what the agreed statements leave out.',
    idea: 'High cholesterol means having too much cholesterol, a fatty substance, in the blood. It does not usually cause symptoms, so only a blood test can find it.',
    steps: [
      { h: 'How does LDL become a plaque?', section: 'Pathophysiology', rows: [3, 6, 8, 9, 10, 11, 15, 52, 78, 81], pts: [
        'LDL particles can pass through dysfunctional vascular endothelium and cause inflammation [Su 2021]',
        { t: 'When LDL invades the artery lining, monocytes infiltrate. Macrophages take up the modified LDL and become foam cells, named for their high cholesterol load. [Su 2021]', full: 'When LDL invades the artery lining, monocytes infiltrate the subendothelial space, and macrophages take up the modified LDL particles and become foam cells, named for their high cholesterol load' },
        'Atherosclerotic plaque formation can lead to narrowing of the artery and plaque rupture, possibly causing ischaemic or thrombotic events [Su 2021]',
        'LDL levels have been causally linked to the risk of atherosclerotic cardiovascular disease, through both how high LDL cholesterol is and how long a person is exposed to it [Su 2021]',
        'High cholesterol can cause cardiovascular disease, which can cause heart attacks, strokes and peripheral arterial disease [NHS]',
        'There is no current evidence for an established protective role for HDL against atherosclerosis [Su 2021]'],
        more: [
        'HDL carries cholesterol from peripheral cells to the liver and intestine [Su 2021]',
        { t: 'A meta-analysis showed a dose-dependent reduction in the risk of major cardiovascular events, proportional to the reduction in LDL cholesterol from treatment [Su 2021]', uk: 0 },
        'Raised lipoprotein(a) is an independent risk factor for atherosclerosis and cardiovascular disease; Lp(a) is an LDL cholesterol variant that contains apolipoprotein(a) [Merćep 2022]',
        { t: 'Dyslipidaemia, a key modifiable coronary artery disease predictor, is raised plasma total/LDL cholesterol or triglycerides, low HDL cholesterol, or combinations [Merćep 2022]', full: 'Dyslipidaemias, a crucial correctable predictive factor for coronary artery disease, are defined as alterations of the plasma lipid profile: increased levels of total cholesterol, LDL cholesterol or triglycerides, or a low plasma concentration of HDL cholesterol, or a combination of these' }] },
      { h: 'What could be raising it?', section: 'Presentation', rows: [16, 19, 20, 21, 22, 24, 29, 30], pts: [
        { t: 'Primary (familial) dyslipidaemias are genetic. Secondary ones come with conditions such as diabetes, thyroid disease, obesity or an unhealthy lifestyle, and are more common. [Merćep 2022]', full: 'Dyslipidaemias are divided into primary (familial) dyslipidaemias and dyslipidaemias secondary to other conditions such as diabetes mellitus, thyroid disease, obesity or an unhealthy lifestyle; the secondary ones are more common' },
        'Excessive VLDL production by the liver can be driven by genetic factors, high-carbohydrate diets, excessive alcohol use, obesity, insulin resistance and nephrotic syndrome [Su 2021]',
        'High cholesterol can also be caused by eating fatty food, not exercising enough, being overweight, smoking and drinking alcohol [NHS]',
        'Very high cholesterol levels, usually seen in familial hypercholesterolaemia, can show as xanthomas and corneal arcus [Su 2021]',
        { t: 'In primary dyslipidaemias, family history matters greatly, together with an examination, which can often reveal xanthomas (deposits of lipid in the skin and sometimes under it). [Merćep 2022]', full: 'In evaluating primary dyslipidaemias, family history is of great importance, together with a physical examination, which can often reveal xanthomas (deposits of lipid in the skin and sometimes the tissue under it)' }],
        more: [
        { t: 'Systemic diseases linked with dyslipidaemia include psoriasis, inflammatory bowel disease, COPD, depression, chronic pain and chronic kidney disease (more in the full wording). [Su 2021]', full: 'Systemic diseases linked with dyslipidaemia include psoriasis, Crohn\'s disease, inflammatory bowel disease, chronic obstructive pulmonary disease, depression, chronic pain and chronic kidney disease' },
        'High cholesterol can run in families [NHS]',
        'Primary dyslipidaemias are caused by a genetic defect of a single gene (monogenic) or of several genes (polygenic) [Merćep 2022]'] },
      { h: 'Treat the number or the person?', section: 'Investigations', rows: [4, 31, 32, 34, 35, 38, 40, 42, 43, 44, 47], pts: [
        { t: 'Cholesterol levels are used with other factors, such as age, blood pressure and health conditions, to estimate the risk of cardiovascular disease. [NHS]', full: 'A GP uses your cholesterol levels together with other factors, such as your age, blood pressure and health conditions, to estimate your risk of cardiovascular disease' },
        'Medicine to lower cholesterol might be needed if your cholesterol has not gone down after changing your diet and lifestyle, or you are at high risk of a heart attack or stroke [NHS]',
        'High cholesterol can be lowered by eating healthily and getting more exercise; some people also need to take medicine [NHS]',
        'To reduce cholesterol, try to cut down on fatty food, especially food with saturated fat; you can still have foods with unsaturated fat [NHS]',
        'For the levels a cholesterol test measures, it does not make much difference whether you have eaten before your test or not [NHS]',
        'Cholesterol levels may be lower or higher if you have been ill, are taking some medicines, or have recently had a baby [NHS]'],
        more: [
        { t: 'A test can measure total cholesterol, HDL, and non-HDL cholesterol, which is the difference between total cholesterol and HDL (more in the full wording). [NHS]', full: 'A cholesterol test can measure total cholesterol (the overall amount of cholesterol in the blood), good cholesterol (HDL), which may make heart problems or a stroke less likely, and non-HDL cholesterol, which is the difference between total cholesterol and HDL' },
        'A good target cholesterol level for you depends on things like your age, whether you have any health conditions and your risk of cardiovascular disease [NHS]',
        'A GP might suggest a cholesterol test because of your age, weight or a condition you have (like high blood pressure or diabetes) [NHS]',
        'For a cholesterol test, blood will usually be taken from your arm with a needle and sent to a lab, and you should get the result in a few days [NHS]',
        'A cholesterol test can be done by pricking your finger, putting a drop of blood on a strip of paper and putting it into a machine that checks cholesterol in a few minutes [NHS]'] },
      { h: 'Who should not take a statin?', section: 'Management', rows: [50, 53, 55, 57, 61, 84, 89], pts: [
        { t: 'Statins block HMG-CoA reductase. This stops the body’s own cholesterol synthesis pathway and lowers serum LDL cholesterol (more in the full wording). [Merćep 2022]', full: 'Statins approved by the EMA (atorvastatin, simvastatin, rosuvastatin, fluvastatin, pitavastatin, lovastatin and pravastatin) act as antagonists of HMG-CoA reductase; inhibiting the enzyme blocks the body\'s own cholesterol synthesis pathway, lowering serum LDL cholesterol' },
        { t: 'Statins may be offered to people at higher cardiovascular risk when lifestyle changes have not helped or are unlikely to be enough, or to anyone who already has cardiovascular disease. [NHS]', full: 'Statins may be offered if you are at higher risk of cardiovascular disease and healthy lifestyle changes have not helped or are unlikely to help on their own, or you already have cardiovascular disease (to reduce the risk of a heart attack or stroke)' },
        { t: 'Most people can take statins, but not those who have severe liver disease, are pregnant or trying to get pregnant, or are of childbearing age and not using contraception. [NHS]', full: 'Most people can take statins, but statins should not be taken by people who have severe liver disease, are pregnant or trying to get pregnant, or are of childbearing age and not using contraception' },
        { t: 'Long-term statins can lead to new type 2 diabetes, particularly with metabolic syndrome, but recent studies suggest the benefits by far exceed this risk. [Merćep 2022]', full: 'Long-term statin treatment can lead to new-onset type 2 diabetes, particularly in people with metabolic syndrome or prone to type 2 diabetes, but recent studies suggest the benefits of statins by far exceed this risk' }],
        more: [
        'Statins have been observed to stabilise atherosclerotic plaques and decrease the risk of cardiovascular events [Merćep 2022]',
        'Statins are usually taken long term, to keep the risk of a heart attack or stroke as low as possible with age [NHS]',
        'Dyslipidaemias are still unrecognised and undertreated in low-income countries, where statins are inaccessible to broad segments of the world\'s population [Merćep 2022]'] },
      { h: 'A statin and what else?', section: 'Management', rows: [63, 64, 65, 90], pts: [
        { t: 'Statins can cause problems with heart or blood pressure medicines such as verapamil or diltiazem, antifungals such as fluconazole, or antibiotics such as clarithromycin and erythromycin. [NHS]', full: 'Statins can cause problems if taken with medicines for heart problems or high blood pressure such as verapamil or diltiazem, antifungal medicines such as fluconazole, or certain antibiotics such as clarithromycin and erythromycin' },
        'When taking statins, grapefruit or grapefruit juice can increase side effects [NHS]',
        'People taking atorvastatin should avoid having too much grapefruit juice, as it can increase the chance of side effects [NHS]'],
        more: [
        'Taking statins with other medicines, herbal remedies or some foods or drinks can stop the medicines working properly or increase the risk of side effects [NHS]'] },
      { h: 'Aching on a statin: what next?', section: 'Management', rows: [58, 59, 60, 62, 85, 92, 94, 95], pts: [
        'Statins are generally well tolerated but can have significant adverse effects, including myopathy and rhabdomyolysis [Merćep 2022]',
        { t: 'Statin-associated muscle symptoms range from muscle pain with a normal creatine kinase to uncommon myopathy and very rare rhabdomyolysis or immune-mediated necrotising myopathy. [Wang 2026]', full: 'Statin-associated muscle symptoms (SAMS) range from muscle pain (myalgia) with a normal creatine kinase to uncommon myopathy and very rare rhabdomyolysis or immune-mediated necrotising myopathy' },
        'Before muscle symptoms are put down to atorvastatin, check for the dose, interacting medicines, untreated hypothyroidism, strenuous exercise, frailty and kidney impairment [Wang 2026]',
        'If you think your medicine is causing side effects, talk to a doctor, who will check what is causing your symptoms and may prescribe another statin or change your dose [NHS]',
        { t: 'True statin intolerance is rare in placebo-controlled trials. Another statin or a lower dose can be used in most people at high risk of major cardiovascular events. [Merćep 2022]', full: 'True statin intolerance is rare in placebo-controlled randomised trials, despite public concern about milder muscle symptoms, so another statin or a lower dose can be used in most people at high risk of major cardiovascular events', uk: 0 },
        'Stopping statins may affect your cholesterol levels; talk to a doctor or pharmacist before stopping [NHS]'],
        more: [
        { t: 'Common side effects include headaches, dizziness, feeling sick, tiredness, flatulence, constipation or diarrhoea, muscle pain and sleep problems. [NHS]', full: 'Common side effects of statins include headaches, dizziness, feeling sick, feeling more tired or weaker than usual, flatulence, constipation or diarrhoea, muscle pain and sleep problems' },
        'Atorvastatin can cause muscle inflammation and damage, which may show as muscle cramps, severe pain and weakness, sometimes with a high temperature and red or brown urine [NHS]'] },
      { h: 'Statin not enough: what next?', section: 'Management', rows: [48, 50, 66, 67, 70, 71, 72, 73, 74, 77], pts: [
        { t: 'If statins fail or cannot be taken, ezetimibe tablets (sometimes with bempedoic acid) or injections (e.g. alirocumab, evolocumab, inclisiran) may be used. [NHS]', full: 'Other medicines for high cholesterol may be used if statins do not work or you cannot take them, including tablets such as ezetimibe (sometimes with bempedoic acid) and injections such as alirocumab, evolocumab and inclisiran' },
        'Both monoclonal antibody PCSK9 inhibitors are safe, with an injection site reaction as the most common adverse effect [Merćep 2022]'],
        more: [
        { t: 'For PCSK9 inhibitors, the most limiting factor for wider use is their cost at the moment [Merćep 2022]', uk: 0 },
        { t: 'ApoC-III is a target for a new class of drugs meant to lower triglycerides, and indirectly to prevent cardiovascular events and pancreatitis in people with hypertriglyceridaemia [Merćep 2022]', uk: 0 }],
        table: { cap: 'Where each medicine works', head: ['Medicine', 'What it does'], rows: [
          ['Statin', 'Blocks HMG-CoA reductase, so the body makes less cholesterol'],
          ['Ezetimibe', 'Blocks cholesterol absorption in the small intestine'],
          ['Bempedoic acid', 'Blocks an enzyme upstream of HMG-CoA reductase'],
          ['Alirocumab and evolocumab', 'Block PCSK9, so more LDL receptors are recycled'],
          ['Inclisiran', 'Cuts PCSK9 messenger RNA, so less PCSK9 is made']], src: 'NHS; Merćep 2022', rule: 'Ezetimibe works in the gut, and the PCSK9 medicines work through LDL receptors.' } }
    ],
    remember: [
      'Statins can cause problems with clarithromycin, erythromycin, fluconazole, verapamil or diltiazem.',
      'Statins should not be taken in severe liver disease, in pregnancy, when trying to get pregnant, or if of childbearing age and not using contraception.',
      'Stopping statins may affect your cholesterol levels; talk to a doctor or pharmacist before stopping.'
    ],
    predict: { q: 'Someone on a statin is prescribed clarithromycin for a chest infection. Is that a problem?', opts: ['Yes, the combination can cause problems', 'No, antibiotics do not affect statins', 'No, only grapefruit juice matters'], a: 0, step: 4, why: 'Statins can cause problems if taken with certain antibiotics such as clarithromycin and erythromycin. Statins can have significant adverse effects, including myopathy and rhabdomyolysis.', rows: [60, 64] },
    explain: { q: 'Why does starting clarithromycin matter in someone on a statin?', check: ['Statins can cause problems if taken with certain antibiotics, such as clarithromycin or erythromycin', 'Statins can have significant adverse effects, including myopathy and rhabdomyolysis'], rows: [60, 64] },
    sources: [
      { t: 'Su L, Mittal R, Ramgobin D et al. Current Management Guidelines on Hyperlipidemia: The Silent Killer. Journal of Lipids. 2021. https://doi.org/10.1155/2021/9883352. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1155/2021/9883352' },
      { t: 'Statins, www.nhs.uk (updated 2026-05-05). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/medicines/statins/' },
      { t: 'Merćep I, Strikić D, Slišković AM et al. New Therapeutic Approaches in Treatment of Dyslipidaemia—A Narrative Review. Pharmaceuticals. 2022. https://doi.org/10.3390/ph15070839. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ph15070839' },
      { t: 'What is high cholesterol? - High cholesterol, www.nhs.uk (updated 2026-03-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-cholesterol/' },
      { t: 'Cholesterol levels - High cholesterol, www.nhs.uk (updated 2026-03-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-cholesterol/cholesterol-levels/' },
      { t: 'Medicines for high cholesterol - High cholesterol, www.nhs.uk (updated 2026-03-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-cholesterol/treatment/' },
      { t: 'How to lower your cholesterol - High cholesterol, www.nhs.uk (updated 2026-03-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-cholesterol/how-to-lower-your-cholesterol/' },
      { t: 'Getting tested - High cholesterol, www.nhs.uk (updated 2026-03-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-cholesterol/getting-tested/' },
      { t: 'Atorvastatin - Common brands: Lipitor, www.nhs.uk (updated 2026-06-23). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/medicines/atorvastatin/common-questions-about-atorvastatin/' },
      { t: 'Wang H, Pan Y, Li Y et al. Atorvastatin Safety Reappraised: From Pharmacogenomic Mechanisms to Personalized Risk Management. Cardiovascular Therapeutics. 2026. https://doi.org/10.1155/cdr/4127131. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1155/cdr/4127131' }
    ],
    must: ['Severe muscle pain or dark urine on a statin', 'The cholesterol target on treatment', 'What is added when a statin is not enough'],
    gaps: [
      { t: 'Target cholesterol levels and risk scores' },
      { t: 'When to suspect familial hypercholesterolaemia, and testing the family' },
      { t: 'Which statins clash most with other medicines' },
      { t: 'Which medicine to try first after a statin' },
      { t: 'Very high triglycerides' }
    ]
  },
  // built:Hyperlipidaemia:end
  // built:Systemic lupus erythematosus:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Systemic lupus erythematosus': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what lupus is, symptoms and flares, severity, assessment, monitoring and management. The gaps list specific diagnostic tests, prescribing and complication details outside the agreed statements.',
    idea: 'Lupus is an autoimmune condition in which the immune system attacks healthy parts of the body. Symptoms often flare and settle, and severe lupus can cause life-threatening damage to the heart, lungs, brain or kidneys.',
    steps: [
      { h: 'What lupus is', section: 'Pathophysiology', rows: [2, 3, 4, 5, 6], pts: [
        'Systemic lupus erythematosus (lupus) is a long-term condition causing joint pain, skin rashes and tiredness [NHS]',
        'Lupus is an autoimmune condition, which means the immune system (the body\'s natural defence system) attacks healthy parts of the body [NHS]',
        'Lupus is not contagious [NHS]',
        'The causes of lupus are not fully understood; possible causes include viral infection, certain medicines, sunlight, puberty, childbirth and menopause [NHS]',
        'Lupus affects more women than men, and is more common in women with an African, Caribbean, Asian or Chinese background [NHS]'] },
      { h: 'How symptoms and flares vary', section: 'Presentation', rows: [7, 8, 10], bridge: 'Lupus symptoms often worsen for a time and then settle. Some people have constant symptoms.', pts: [
        { t: 'Main lupus symptoms include joint/muscle pain, extreme tiredness despite rest and rashes usually after sun exposure, often over the nose and cheeks. [NHS]', full: 'The main symptoms of lupus include joint and muscle pain; extreme tiredness that will not go away however much the person rests; and rashes that usually come on after being in the sun, often over the nose and cheeks' },
        'Some people with lupus do not notice any difference between flare-ups and remission, and their symptoms are constant [NHS]'],
        table: { cap: 'Other symptoms that may occur in lupus', head: ['Where or how they show', 'Symptoms'], rows: [
          ['Head, mouth and hair', 'Headaches, mouth ulcers or hair loss'],
          ['General', 'High temperature, weight loss or swollen glands, usually in the neck, armpits or groin'],
          ['Mood and pain', 'Depression and anxiety, or chest or tummy pain'],
          ['Fingers and toes', 'Raynaud\'s involves changes in colour when cold, anxious or stressed']], src: 'NHS' } },
      { h: 'How severity differs', section: 'Complications', rows: [11, 20], pts: [
        'Lupus has no cure, but symptoms can improve if treatment starts early, and lupus is better managed if it is found and treated early [NHS]'],
        table: { cap: 'Mild, moderate and severe lupus', head: ['Severity', 'Features'], rows: [
          ['Mild', 'Joint and skin problems and tiredness'],
          ['Moderate', 'Inflammation of other parts of the skin and body, including the lungs, heart and kidneys'],
          ['Severe', 'Inflammation with severe damage to the heart, lungs, brain or kidneys, which can be life-threatening']], src: 'NHS', rule: 'The severity groups reflect which parts of the body are affected and whether there is severe organ damage.' } },
      { h: 'How doctors assess and monitor lupus', section: 'Investigations', rows: [12, 13, 14, 15, 22], bridge: 'Assessment can take work because symptoms may resemble those of other conditions.', pts: [
        'Lupus is not always easy to diagnose, because its symptoms can be similar to those of other conditions [NHS]',
        { t: 'GPs usually test blood when assessing lupus and may diagnose it when high levels of a certain antibody occur alongside typical symptoms. [NHS]', full: 'A GP assessing a person for lupus will usually do some blood tests, and may diagnose lupus if the tests show high levels of a certain type of antibody and the person also has the typical symptoms of lupus' },
        'Lupus nephritis is clinically silent for a long time and is usually revealed by protein in the urine and, in proliferative types, by abnormal urinalysis and/or impaired kidney function [Tamirou 2021]',
        'A person being assessed for lupus might be referred for X-rays and scans of the heart, kidneys and other organs if the doctor thinks they might be affected [NHS]',
        'A person with confirmed lupus is advised to have regular checks and tests, such as blood tests to check for anaemia and urine tests to check for kidney problems [NHS]'] },
      { h: 'How lupus is managed', section: 'Management', rows: [16, 17, 18, 19, 21], bridge: 'Medicines may address different symptoms and organ problems, and severe lupus sometimes needs medicines that control immune activity.', pts: [
        { t: 'Lupus therapy may include anti-inflammatories e.g. ibuprofen, hydroxychloroquine for fatigue/skin/joints, steroid tablets/injections/creams for nephritis/rash. [NHS]', full: 'Treatment for lupus may include anti-inflammatory medicines like ibuprofen; hydroxychloroquine for fatigue and skin and joint problems; and steroid tablets, injections and creams for kidney inflammation and rashes' },
        'Immunosuppressant or biological medicines are sometimes used to treat severe lupus; they help to calm or control the body\'s immune system [NHS]',
        'A person with lupus should not smoke: smoking makes lupus worse, so it is important to stop [NHS]',
        'A person with lupus should not sit in direct sunlight or spend a lot of time in rooms with fluorescent lights [NHS]',
        { t: 'Lupus can cause pregnancy complications. See a doctor before trying to get pregnant to discuss risks and check whether medicines need changing. [NHS]', full: 'Lupus can cause complications in pregnancy; a person with lupus should see a doctor before trying to get pregnant, who can discuss the risks and check whether their medicine needs to be changed' }] }
    ],
    remember: [
      'In lupus the body\'s immune system attacks healthy parts of the body.',
      'Symptoms often flare and settle, and some people have constant symptoms.',
      'After lupus is confirmed, regular checks may include blood tests for anaemia and urine tests for kidney problems.'
    ],
    predict: { q: 'What makes lupus an autoimmune condition?', opts: ['The immune system attacks healthy parts of the body', 'The condition passes from person to person'], a: 0, step: 0, why: 'In lupus the body\'s natural defence system attacks healthy parts of the body.', rows: [3, 4] },
    explain: { q: 'Why test the urine in lupus, even when someone has no kidney symptoms?', check: ['Lupus can inflame the kidneys (lupus nephritis)', 'It can stay silent for a long time', 'Protein in the urine is usually what reveals it'], rows: [11, 15, 22] },
    sources: [
      { t: 'Lupus, www.nhs.uk (updated 2023-07-19). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/lupus/' },
      { t: 'Tamirou F, Houssiau FA. Management of Lupus Nephritis. Journal of Clinical Medicine. 2021. https://doi.org/10.3390/jcm10040670. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm10040670' }
    ],
    must: ['Kidney involvement: how serious it is, and medicines to avoid', 'Where cyclophosphamide fits'],
    gaps: [
      { t: 'Named lupus subtypes, disease classification criteria and differentiating lupus from other multisystem conditions' },
      { t: 'Specific antibodies, complement and inflammatory markers and their interpretation, including when assessing a possible flare or infection' },
      { t: 'Detailed assessment and treatment of kidney involvement, including urine quantification and biopsy criteria' },
      { t: 'Medicines by disease severity, drug safety monitoring and eye screening on hydroxychloroquine' },
      { t: 'Specific complications of pregnancy, antibody screening and preventive management' },
      { t: 'Clotting complications and the longer-term cardiovascular and infection risks' }
    ]
  },
  // built:Systemic lupus erythematosus:end
  // built:Stroke:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Stroke': {
    shape: 'emergency',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers what happens in the brain, recognising a stroke, TIA, the first tests, treating a clot and a bleed, problems on the ward, who is at risk, and preventing another. The gaps list what the agreed statements leave out.',
    idea: 'A stroke happens when blood stops flowing to part of the brain. In an ischaemic stroke, the most common type, a blood clot blocks the flow; in a haemorrhagic stroke, a blood vessel bursts.',
    steps: [
      { h: 'What is happening in the brain?', section: 'Pathophysiology', rows: [2, 23], pts: [
        { t: 'A stroke happens when blood stops flowing to part of the brain. It can affect speech and movement, can be life-threatening and needs urgent hospital medical help. [NHS]', full: 'A stroke happens when blood stops flowing to part of the brain; it can affect speech and movement and take a long time to recover from, and needs urgent hospital medical help because it can be life-threatening' },
        'Neurologists\' phrase \'time is brain\' refers to saving the penumbra: ischaemic but still viable brain tissue in acute ischaemic stroke [Widimsky 2022]'] },
      { h: 'Would you recognise it?', section: 'Presentation', rows: [3, 4], pts: [
        { t: 'The main symptoms can begin suddenly: facial weakness, with one side drooping; being unable to lift both arms and keep them raised; and slurred or confused speech. FAST: face, arms, speech, time to call 999. [NHS]', full: 'The main stroke symptoms can begin suddenly and may include facial weakness with one side drooping and difficulty smiling; inability to lift both arms fully and keep them raised because one arm is weak or numb; and speech that is slurred or sounds confused. The easiest way to remember them is FAST: face, arms, speech and time to call 999' },
        { t: 'Other signs include weakness or numbness down one side, blurred vision or loss of sight, difficulty speaking or thinking of words, confusion and memory loss, dizziness or falling, a severe headache, and feeling or being sick. [NHS]', full: 'Other signs that someone is having a stroke include weakness or numbness down one side of the body; blurred vision or loss of sight in one or both eyes; finding it difficult to speak or think of words; confusion and memory loss; feeling dizzy or falling over; a severe headache; and feeling or being sick' }] },
      { h: 'The symptoms have gone. Is it over?', section: 'Presentation', rows: [35, 73], pts: [
        'A transient ischaemic attack (TIA) is a warning sign of an increased risk of a full stroke in the near future, with the highest risk in the days and weeks after it [NHS]',
        { t: 'Symptoms of a TIA or stroke: call 999 immediately. Even if they disappear while waiting for the ambulance, the person still needs to be assessed in hospital. [NHS]', full: 'Anyone with symptoms of a transient ischaemic attack (TIA) or stroke should call 999 immediately and ask for an ambulance; even if the symptoms disappear while waiting for the ambulance, they still need to be assessed in hospital' }] },
      { h: 'Tests for a clot or a bleed', section: 'Management', rows: [14, 15, 16, 27, 29, 40, 41, 43], pts: [
        { t: 'If a stroke is suspected, tests include blood tests, CT, MRI and ultrasound scans in and around the brain, and an ECG. These tests can show the stroke type. [NHS]', full: 'If a doctor thinks someone has had a stroke, they will arrange tests such as blood tests; CT, MRI and ultrasound scans to check in and around the brain; and an ECG to check the heart, with these tests able to show the stroke type' },
        { t: 'Everyone with suspected acute stroke should have a CT head or MRI brain without delay on arrival, before any specific stroke treatment. [Mead 2023]', full: 'All patients with suspected acute stroke should have brain imaging (CT of the head or MRI of the brain) without delay on arrival at hospital and before they receive any specific treatment for stroke', uk: 0 },
        { t: 'In suspected stroke, check capillary blood glucose immediately. [Mead 2023]', full: 'In suspected stroke, capillary blood glucose should be checked immediately', uk: 0 },
        { t: 'An ECG and bloods (full blood count, electrolytes, creatinine, clotting, troponin) should be done too, but should not delay the start of reperfusion therapy. [Mead 2023]', full: 'In hyperacute hospital care for stroke, an ECG and other blood tests (complete cell count, serum electrolytes and creatinine, INR and partial thromboplastin time, and serum troponin) should be obtained, but should not delay the start of reperfusion therapy', uk: 0 }],
        table: { cap: 'The two types of stroke', head: ['Type', 'What happens', 'An early treatment decision'], rows: [
          ['Ischaemic', 'A blood clot blocks blood flow to the brain', 'Eligible patients should receive intravenous thrombolysis, even if mechanical thrombectomy is being considered'],
          ['Haemorrhagic', 'A blood vessel bursts', 'If a spontaneous intracerebral haemorrhage is associated with an anticoagulant, stop it immediately and reverse its effect as soon as possible']], src: 'NHS; Mead 2023', rule: 'Ischaemic: a blood clot blocks the flow. Haemorrhagic: a blood vessel bursts.', uk: 0 } },
      { h: 'It is a clot: what opens the vessel?', section: 'Management', rows: [27, 45, 47, 62], pts: [
        'In acute ischaemic stroke, eligible patients should receive intravenous thrombolysis even if mechanical thrombectomy is being considered [Mead 2023]',
        { t: 'If a large vessel occlusion is suspected, non-invasive angiography, such as CT angiography, should be done. [Mead 2023]', full: 'In reperfusion therapy for acute ischaemic stroke, patients with a clinically suspected large vessel occlusion should have non-invasive angiography, such as CT angiography', uk: 0 },
        { t: 'Opening an artery that supplies irreversibly damaged brain tissue cannot improve the outcome, but substantially increases the risk of haemorrhagic transformation and symptomatic bleeding in the brain. [Widimsky 2022]', full: 'In early in-hospital stroke diagnosis, opening an occluded artery that supplies irreversibly damaged brain tissue cannot improve the outcome, but substantially increases the risk of haemorrhagic transformation and symptomatic bleeding within the brain', uk: 0 }],
        more: [
        { t: 'Cerebral venous sinus thrombosis is different: anticoagulation should be started immediately after diagnosis, even if there is intracranial haemorrhage. [Mead 2023]', full: 'After a diagnosis of cerebral venous sinus thrombosis, anticoagulation should be started immediately, even if there is intracranial haemorrhage', uk: 0 }] },
      { h: 'When the stroke is a bleed', section: 'Management', rows: [50, 51, 71], pts: [
        { t: 'In patients with spontaneous intracerebral haemorrhage associated with an anticoagulant, the anticoagulant should be stopped immediately and its effect reversed as soon as possible [Mead 2023]', uk: 0 },
        { t: 'Bleed related to heparin: protamine sulfate is the recommended treatment. [Mead 2023]', full: 'For intracerebral haemorrhage related to heparin, the recommended treatment is protamine sulfate', uk: 0 }],
        more: [
        { t: 'Andexanet alfa, a reversal agent for factor Xa inhibitors, was associated with more thrombotic events, including ischaemic stroke, than usual care in a trial of people with bleeding in the brain [Mukanova 2026]', uk: 0 }] },
      { h: 'What can go wrong on the ward?', section: 'Complications', rows: [53, 57, 69], pts: [
        'Difficulty swallowing (dysphagia) after a stroke has been associated with a high risk of aspiration pneumonia and death [Banda 2022]',
        { t: 'After cerebellar infarction, ventriculostomy is recommended for symptomatic obstructive hydrocephalus, with decompressive suboccipital craniectomy, then or later, if the brainstem is compressed. [Mead 2023]', full: 'After cerebellar infarction, ventriculostomy is recommended for symptomatic obstructive hydrocephalus, with decompressive suboccipital craniectomy, at the same time or afterwards, if the brainstem is compressed', uk: 0 }],
        more: [
        { t: 'Antiseizure medicines are only indicated for documented secondary seizures. [Mead 2023]', full: 'In acute in-hospital medical care after stroke, antiseizure medications are only indicated for documented secondary seizures', uk: 0 }] },
      { h: 'Who is at higher risk?', section: 'Pathophysiology', rows: [7, 8, 9, 10, 12, 13], pts: [
        { t: 'Cardiovascular diseases, especially hypertension and atrial fibrillation, are among the most frequent causes of ischaemic stroke. [Widimsky 2022]', full: 'Cardiovascular diseases, especially hypertension and atrial fibrillation, are among the most frequent causes of ischaemic stroke, which is why cardiologists, while cooperating with other specialists during the acute admission, traditionally focused on stroke prevention' },
        'Diabetes is one of the conditions that increase the risk of stroke [NHS]',
        'High cholesterol is one of the conditions that increase the risk of stroke [NHS]'],
        more: [
        { t: 'Stroke risk may increase in pregnancy with pre-eclampsia. [NHS]', full: 'Stroke can happen to anyone at any age, but its risk may increase in people who are pregnant and have pre-eclampsia' },
        { t: 'Stroke risk may increase with sickle cell disease. [NHS]', full: 'Stroke can happen to anyone at any age, but its risk may increase in people with sickle cell disease (SCD)' },
        { t: 'Stroke risk may increase with migraines. [NHS]', full: 'Stroke can happen to anyone at any age, but its risk may increase in people with migraines' }] },
      { h: 'What stops the next one?', section: 'Management', rows: [20, 21, 31, 32, 58, 59], pts: [
        { t: 'With non-valvular atrial fibrillation or flutter, whether paroxysmal, persistent or permanent, oral anticoagulation is recommended after an ischaemic stroke or TIA. [Mead 2023]', full: 'In patients with ischaemic stroke or TIA who have non-valvular atrial fibrillation or flutter, whether paroxysmal, persistent or permanent, the recommended treatment is oral anticoagulation', uk: 0 },
        { t: 'After an ischaemic stroke or TIA with non-valvular atrial fibrillation, direct oral anticoagulants are preferred over vitamin K antagonists. [Mead 2023]', full: 'In patients with ischaemic stroke or TIA who have non-valvular atrial fibrillation, direct oral anticoagulants are preferred over vitamin K antagonists', uk: 0 },
        { t: 'After a TIA, a statin may be offered even if cholesterol is not particularly high, because statins may also help to reduce the risk of stroke whatever the cholesterol level. [NHS]', full: 'After a transient ischaemic attack (TIA), a statin may be offered even if cholesterol is not particularly high, because statins may also help to reduce the risk of stroke whatever the cholesterol level' },
        { t: 'After a stroke or TIA the risk of another is higher. Quitting smoking, a balanced diet, exercise and less alcohol can lower it. Keep taking medicines for underlying conditions, and ask a GP about any medicine problems. [NHS]', full: 'After a stroke or TIA (mini-stroke), people are at higher risk of another stroke but can lower their risk by quitting smoking, eating a balanced diet, exercising and cutting down alcohol; they should not forget medicines for underlying conditions such as high blood pressure or diabetes and should talk to a GP about any medicine problems' }],
        more: [
        { t: 'After discharge, the team makes a home recovery plan. It may include physiotherapy, CBT, cognitive rehabilitation, exercises for speech, swallowing and vision, and help with bowel or bladder problems. [NHS]', full: 'In supporting recovery after a stroke, after discharge the healthcare team continues support by creating a home recovery plan that may include physiotherapy and exercises for movement and problems such as one-sided numbness; CBT for anxiety, depression and tiredness; cognitive rehabilitation for memory, concentration, thinking and mood; exercises for speech, swallowing and vision; and advice, exercises and medicines for bowel or bladder problems' },
        { t: 'Anticoagulants are usually offered to people whose TIA was caused by a blood clot in the heart, often due to atrial fibrillation. [NHS]', full: 'Anticoagulants, which help to prevent blood clots, are usually offered to people whose transient ischaemic attack (TIA) was caused by a blood clot in the heart, often due to atrial fibrillation' }] }
    ],
    remember: [
      'A TIA is a warning sign of an increased risk of a full stroke, highest in the days and weeks after it.',
      { t: 'Everyone with suspected acute stroke should have brain imaging without delay, before any specific stroke treatment.', uk: 0 },
      { t: 'If a spontaneous intracerebral haemorrhage is associated with an anticoagulant, stop the anticoagulant immediately and reverse its effect as soon as possible.', uk: 0 }
    ],
    predict: { q: 'Someone\'s face drooped and their speech slurred, but it has all gone back to normal. Is the danger over?', opts: ['No, it is a warning sign of an increased risk of a full stroke', 'Yes, once the symptoms have gone the risk has passed', 'Yes, unless the same symptoms come back'], a: 0, step: 2, why: 'A transient ischaemic attack (TIA) is a warning sign of an increased risk of a full stroke in the near future, with the highest risk in the days and weeks after it.', rows: [35] },
    sources: [
      { t: 'Stroke, www.nhs.uk (updated ). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/stroke/' },
      { t: 'Widimsky P, Snyder K, Sulzenko J et al. Acute ischaemic stroke: recent advances in reperfusion treatment. European Heart Journal. 2022. https://doi.org/10.1093/eurheartj/ehac684. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1093/eurheartj/ehac684' },
      { t: 'Symptoms of a stroke, www.nhs.uk (updated 2024-09-12). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/stroke/symptoms/' },
      { t: 'Treatment - Transient ischaemic attack (TIA), www.nhs.uk (updated 2023-06-28). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/transient-ischaemic-attack-tia/treatment/' },
      { t: 'Overview - Transient ischaemic attack (TIA), www.nhs.uk (updated 2023-06-28). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/transient-ischaemic-attack-tia/' },
      { t: 'Diagnosing a stroke, www.nhs.uk (updated 2024-09-12). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/stroke/diagnosis/' },
      { t: 'Mead GE, Sposato LA, Sampaio Silva G et al. A systematic review and synthesis of global stroke guidelines on behalf of the World Stroke Organization. International Journal of Stroke. 2023. https://doi.org/10.1177/17474930231156753. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1177/17474930231156753' },
      { t: 'Mukanova Z, Zhangelova S, Kapsultanova D et al. Epistaxis During Antiplatelet and Anticoagulant Therapy in Patients with Cardiovascular Disease: Clinical Dilemmas, Guideline Comparison, and a Personalized Management Algorithm. Diseases. 2026. https://doi.org/10.3390/diseases14110414. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diseases14110414' },
      { t: 'Banda KJ, Chu H, Kang XL et al. Prevalence of dysphagia and risk of pneumonia and mortality in acute stroke patients: a meta-analysis. BMC Geriatrics. 2022. https://doi.org/10.1186/s12877-022-02960-5. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s12877-022-02960-5' },
      { t: 'Causes of a stroke, www.nhs.uk (updated 2024-09-12). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/stroke/causes/' },
      { t: 'Recovering from a stroke, www.nhs.uk (updated 2024-09-12). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/stroke/recovery/' }
    ],
    must: ['Time limits for clot-busting and clot removal', 'Antiplatelets after a stroke that did not come from the heart', 'How fast someone with a TIA is seen', 'Reversing anticoagulants after a brain bleed', 'Anticoagulants and stockings after a stroke, and where patients are cared for'],
    gaps: [
      { t: 'The time window and dose for thrombolysis' },
      { t: 'How soon a specialist should see a TIA' },
      { t: 'Blood pressure targets after a bleed' },
      { t: 'Reversing warfarin after a bleed' },
      { t: 'What else can look like a stroke, such as a seizure or migraine' },
      { t: 'Working out which part of the brain is affected, and scoring severity' },
      { t: 'When to start aspirin if there was no thrombolysis' },
      { t: 'The blood pressure needed before thrombolysis' },
      { t: 'Antiplatelets after a stroke that did not come from the heart' },
      { t: 'Screening for swallowing problems' },
      { t: 'Who can have clot removal, and when' }
    ]
  },
  // built:Stroke:end
  // built:Sarcoidosis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Sarcoidosis': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers granulomas, common sites and symptoms, investigations, acute and chronic courses, monitoring and treatment. The gaps list details of diagnosis, treatment and follow-up outside the agreed statements.',
    idea: 'Sarcoidosis is a rare condition in which small patches of swollen tissue called granulomas develop in organs. Symptoms disappear within a few years for most people, but in some it slowly worsens and can cause organ damage.',
    steps: [
      { h: 'What sarcoidosis is', section: 'Pathophysiology', rows: [2, 3, 4, 5, 6, 7, 9], pts: [
        'Sarcoidosis is a rare condition in which small patches of swollen tissue, called granulomas, develop in the organs of the body [NHS]',
        'Sarcoidosis has no known exact cause [NHS]',
        'Sarcoidosis is not infectious, so it cannot be passed from person to person [NHS]',
        'Sarcoidosis is more common in women than men, and affects people from all ethnic backgrounds [NHS]'],
        more: [
        { t: 'Possible causes include environmental exposures (listed in full wording), viral or bacterial infections and autoimmunity (attacking one\'s own tissues/organs). [NHS]', full: 'Possible causes of sarcoidosis include exposure to substances in the environment (such as mould, wood stoves, soil, tree pollen, insecticides, silica and other substances), viral or bacterial infections, and autoimmunity (the body\'s immune system attacking its own tissues and organs)' },
        'Genetics is a possible cause of sarcoidosis, as sarcoidosis is more common in certain groups of people, such as African-Americans, and in certain areas of the world, such as Scandinavia [NHS]',
        'Sarcoidosis can occasionally occur in more than one family member, but there is no evidence that the condition is inherited [NHS]'] },
      { h: 'How organ involvement shows', section: 'Presentation', rows: [11, 13, 14, 15], pts: [
        'The organs sarcoidosis most often affects are the lungs, skin and lymph nodes (glands) [NHS]',
        'The main symptoms of pulmonary sarcoidosis are shortness of breath and a persistent dry cough; some people have pain and discomfort in their chest, but this is uncommon [NHS]',
        { t: 'Many have skin involvement, which can cause tender bumps/patches (esp. lower legs/arms) and upper-body bumps, red-brown/purple by skin colour and disease type. [NHS]', full: 'Skin involvement, which occurs in many people with sarcoidosis, can cause tender bumps or patches on the skin (particularly the lower legs and arms) as well as bumps on the upper body; these can be reddish-brown or purple, depending on skin colour and the type of sarcoidosis' },
        { t: 'If other organs are affected, symptoms may include swollen tender glands, joint pain, sore/red eyes or arrhythmia (sites and other symptoms in full wording). [NHS]', full: 'If other organs are affected, a person with sarcoidosis may also have tender and swollen glands in the face, neck, armpits or groin; tiredness and a general feeling of being unwell; painful joints; red or sore eyes; an abnormal heart rhythm (arrhythmia); a blocked or stuffy nose; pain in the bones; kidney stones; or headache' }] },
      { h: 'How doctors investigate', section: 'Investigations', rows: [10, 20, 21, 22, 35, 39, 40], bridge: 'A chest image can help investigate suspected pulmonary sarcoidosis, and an X-ray for another reason can sometimes lead to a diagnosis.', pts: [
        'Some people with sarcoidosis have no symptoms at all, and the condition is diagnosed after an X-ray carried out for another reason [NHS]',
        'A person whose symptoms suggest pulmonary sarcoidosis (sarcoidosis affecting the lungs) may have a chest X-ray or a CT scan of the lungs to look for signs of the condition [NHS]',
        { t: 'In some suspected lung cases, doctors may use a flexible camera and light down the throat to view the lungs and may take a small tissue sample for microscopy. [NHS]', full: 'In some cases of suspected pulmonary sarcoidosis, doctors may want to examine the inside of the lungs using an endoscope (a long, thin, flexible tube with a light source and a camera at the end) passed down the throat; a small sample of lung tissue may also be removed during this test to be studied under a microscope, which is known as a biopsy' },
        { t: 'Diagnosis is not standardised. It rests on a compatible clinical or radiological picture, non-necrotising granulomatous inflammation on histology, and exclusion of other causes of granulomas. [Sève 2021]', full: 'Diagnosis of sarcoidosis is not standardised but rests on a compatible clinical and/or radiological picture, non-necrotising granulomatous inflammation on histology in one or more tissues, and exclusion of other causes of granulomatous disease' },
        'High calcium in sarcoidosis is mostly explained by active vitamin D (calcitriol) made by activated macrophages inside the granulomas [Sève 2021]',
        'Having sarcoidosis does not exclude other causes of a high calcium, the most important being hyperparathyroidism and cancer, particularly lymphoma [Sève 2021]'],
        more: [
        'If doctors think sarcoidosis may be affecting other organs, such as the skin, heart or eyes, scans or examinations of these areas will usually be carried out [NHS]'] },
      { h: 'How the course can differ', section: 'Complications', rows: [16, 17, 18, 19], bridge: 'Symptoms resolve within a few years in most people. For some people, sarcoidosis slowly worsens and causes organ damage.', pts: [
        'Most people with sarcoidosis develop symptoms suddenly, but these usually clear within a few months or years and the condition does not come back; this is known as acute sarcoidosis [NHS]',
        { t: 'A few with chronic sarcoidosis have gradual symptoms that worsen until severe. Many granulomas can form in an organ and stop it working properly. [NHS]', full: 'A few people with sarcoidosis find their symptoms develop gradually and get worse over time, to the point where they become severely affected; lots of granulomas may form in an organ and prevent it from working properly. This is known as chronic sarcoidosis' },
        'Most people with sarcoidosis find their symptoms have disappeared within a few years of their diagnosis [NHS]',
        { t: 'Sarcoidosis slowly worsens in some people and can cause organ damage. For example, the lungs may stop working properly, with increasing breathlessness. [NHS]', full: 'For some people with sarcoidosis, the condition slowly gets worse over time and they end up with organ damage; for example, their lungs may stop working properly, causing increasing breathlessness' }],
        table: { cap: 'How symptoms change over time', head: ['Course', 'Onset', 'What follows'], rows: [
          ['Acute', 'Sudden in most people', 'Symptoms usually clear within a few months or years. The condition does not come back.'],
          ['Chronic', 'Gradual in a few people', 'Symptoms get worse over time and can be severe. Many granulomas may form in an organ and stop it working properly.']], src: 'NHS', rule: 'Symptoms begin suddenly and usually clear in acute sarcoidosis. In chronic sarcoidosis they develop gradually and get worse.' } },
      { h: 'When treatment is needed', section: 'Management', rows: [23, 24, 25, 26, 27, 32], bridge: 'Many people need no treatment as their sarcoidosis often goes away on its own. When treatment is recommended, steroid tablets are usually used.', pts: [
        'Sarcoidosis currently has no cure, but its symptoms can usually be managed with medicine [NHS]',
        'Many people with sarcoidosis do not need treatment, as the condition often goes away on its own, usually within a few months or years [NHS]',
        { t: 'Many do not need treatment as it often clears, usually in a few months/years. Doctors monitor for change, e.g. regular X-rays, breathing and blood tests. [NHS]', full: 'Many people with sarcoidosis do not need treatment, as the condition often goes away on its own, usually within a few months or years; doctors will monitor the condition of people not having treatment to check whether it is getting any better or worse without treatment; this can be done with regular X-rays, breathing tests and blood tests' },
        { t: 'If treatment is recommended, steroid tablets are usual. They relieve symptoms and protect affected organs by reducing inflammation and preventing scarring. [NHS]', full: 'If treatment for sarcoidosis is recommended, steroid tablets are usually used; this helps relieve symptoms and prevent damage to affected organs by reducing inflammation and preventing scarring' },
        { t: 'If steroids fall short or side effects worry, other drugs may be used. An immunosuppressant may be advised and may help symptoms by dampening immune activity. [NHS]', full: 'In sarcoidosis, other medicines may sometimes be used if steroids are not enough or there are concerns about side effects; in these cases an immunosuppressant might be recommended, which may help to improve symptoms by reducing the activity of the immune system' }],
        more: [
        { t: 'If sarcoidosis is resolving without treatment, lifestyle changes and OTC painkillers (e.g. paracetamol/ibuprofen) are often enough to control flare-up pain. [NHS]', full: 'When sarcoidosis is going away on its own and does not need treatment, simple lifestyle changes and over-the-counter painkillers (such as paracetamol or ibuprofen) are often all that is needed to control the pain of any flare-ups' }] },
      { h: 'What to watch during treatment', section: 'Management', rows: [28, 29, 31], bridge: 'When steroid tablets are used, doctors monitor how well treatment works. Side effects can depend on the dose and how long the medicine is used.', pts: [
        { t: 'High-dose steroid tablets can cause weight gain or mood swings and long-term use can weaken bones (osteoporosis). In sarcoidosis, use them only when necessary. [NHS]', full: 'Steroid tablets used to treat sarcoidosis can cause side effects such as weight gain and mood swings if taken in high doses, and other side effects such as weakening of the bones (osteoporosis) if taken for a long time; they are therefore only used when necessary' },
        { t: 'When steroid tablets are advised in sarcoidosis, a brief high dose may precede low dose for months/years. Monitor how well treatment works during this time. [NHS]', full: 'If treatment for sarcoidosis is recommended and steroid tablets are used, a person may initially be given a high dose for a short period of time, before switching to a low dose for the months or years that follow; their condition will be monitored during this time to see how well the treatment is working' },
        'Taking steroid medicine may increase the risk of complications, including kidney stones, in some people with sarcoidosis [NHS]'] }
    ],
    remember: [
      'Sarcoidosis causes small patches of swollen tissue called granulomas in organs.',
      'The lungs, skin and lymph nodes are the organs most often affected.',
      'Many people need no treatment as the condition often goes away on its own, usually within a few months or years.'
    ],
    predict: { q: 'What develops in the organs in sarcoidosis?', opts: ['Small patches of swollen tissue called granulomas', 'Weakened bone from long-term steroid use', 'Stones in the kidney'], a: 0, step: 0, why: 'Granulomas are small patches of swollen tissue that develop in the organs in sarcoidosis.', rows: [2, 28, 31] },
    explain: { q: 'How can steroid tablets protect an organ in sarcoidosis?', check: ['Patches of swollen tissue (granulomas) form in the organ', 'Lots of them can stop it working properly', 'Steroids reduce inflammation and prevent scarring, which helps prevent that damage'], rows: [2, 17, 27] },
    sources: [
      { t: 'Sarcoidosis, www.nhs.uk (updated 2022-10-06). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/sarcoidosis/' },
      { t: 'Sève P, Pacheco Y, Durupt F et al. Sarcoidosis: A Clinical Overview from Symptoms to Diagnosis. Cells. 2021. https://doi.org/10.3390/cells10040766. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/cells10040766' }
    ],
    must: ['Who should not take vitamin D or calcium supplements', 'Ruling out tuberculosis and lymphoma'],
    gaps: [
      { t: 'Granuloma histology and how to exclude other causes of granulomas' },
      { t: 'Specific named skin, eye, cardiac, musculoskeletal and neurological manifestations and syndromes' },
      { t: 'Characteristic chest imaging findings and stages, lung function patterns, and interpretation of calcium and serum ACE' },
      { t: 'Distinguishing sarcoidosis from tuberculosis, lymphoma and other multisystem diseases' },
      { t: 'When to start treatment, detailed steroid or immunosuppressant regimens, and long-term complication surveillance' }
    ]
  },
  // built:Sarcoidosis:end
  // built:Respiratory failure:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Respiratory failure': {
    shape: 'mechanism',
    status: 'Written by AI from the agreed open-source statements. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers the two jobs of gas exchange, why carbon dioxide rises, what the saturation can miss, what oxygen does and lung injury during breathing support. The gaps list topics outside the agreed statements.',
    idea: 'Respiratory failure is when the respiratory system fails to carry out its gas exchange functions, which include oxygenation and removing carbon dioxide.',
    steps: [
      { h: 'Which job has failed?', section: 'Pathophysiology', rows: [2, 17, 27], pts: [
        'Respiratory failure is when the respiratory system fails to carry out its gas exchange functions, which include oxygenation and removing carbon dioxide [Thille 2024]',
        'Patients with acute respiratory failure almost always develop gas exchange derangements that may result in hypercapnia [Morales-Quinteros 2019]',
        { t: 'In ARDS, ventilation and perfusion are mismatched. Perfusing collapsed or consolidated lung causes shunting and arterial hypoxaemia. Ventilating non-perfused lung increases dead space, which may need more ventilation to avoid hypercapnia. [Slobod 2022]', full: 'In acute respiratory distress syndrome (ARDS), mismatch of ventilation and perfusion is a hallmark: perfusion of collapsed or consolidated lung causes intrapulmonary shunting and arterial hypoxaemia, while ventilation of non-perfused lung increases dead space, which may need more ventilation to avoid hypercapnia' }] },
      { h: 'Why does carbon dioxide build up?', section: 'Pathophysiology', rows: [21, 22, 25, 26, 36, 37], pts: [
        'In acute hypercapnic respiratory failure, progressive carbon dioxide retention is due to both reduced alveolar ventilation and increased production from high metabolic demand [Pintaudi 2024]',
        { t: 'In acute hypercapnic respiratory failure, alveolar hypoventilation impairs removal of carbon dioxide. The hypercapnia decreases the ratio of bicarbonate to arterial carbon dioxide, which leads to acidaemia. [Trethewey 2018]', full: 'In acute hypercapnic respiratory failure, alveolar hypoventilation impairs removal of carbon dioxide, causing hypercapnia, which decreases the ratio of bicarbonate to arterial carbon dioxide and leads to acidaemia' },
        'Obesity hypoventilation syndrome is defined as obesity with chronic alveolar hypoventilation, leading to daytime hypercapnia and hypoxia, and sleep-disordered breathing [Orozco 2024]',
        { t: 'In obesity hypoventilation syndrome, chronic carbon dioxide retention leads to less bicarbonate clearance by the kidneys. This compensates for the fall in pH: chronic hypercapnia with compensated respiratory acidosis. [Orozco 2024]', full: 'In obesity hypoventilation syndrome, chronic retention of carbon dioxide leads to less bicarbonate clearance by the kidneys, which compensates for the fall in pH and gives chronic hypercapnia with compensated respiratory acidosis' }],
        more: [
        'Hypercapnic acidosis impairs diaphragmatic function in spontaneously breathing patients, through effects on afferent transmission by the vagal nerve [Morales-Quinteros 2019]',
        'Hypercapnia potentiates hypoxic pulmonary vasoconstriction, reducing intrapulmonary shunt and improving gas exchange in normal and diseased lungs [Morales-Quinteros 2019]'] },
      { h: 'Is a normal saturation enough?', section: 'Investigations', rows: [35, 38, 42], pts: [
        'The diagnosis of obesity hypoventilation syndrome is often delayed because pulse oximetry is used alone, which neglects possible hypercapnia at onset, even without hypoxaemia [Orozco 2024]',
        { t: 'In Guillain-Barré syndrome, respiratory muscle weakness can lead to respiratory failure. Pulse oximetry is rarely useful, because desaturation typically occurs late. Head lift and forced vital capacity are commonly used to assess patients. [Weiss 2025]', full: 'In Guillain-Barré syndrome, where respiratory muscle weakness can lead to respiratory failure, pulse oximetry is rarely useful, because desaturation typically occurs late; the ability to lift the head and forced vital capacity are commonly used to assess patients' },
        { t: 'In opioid-induced respiratory depression, extra oxygen may keep the oxygen saturation normal while breathing falls and carbon dioxide rises, so oximetry shows the problem late (more in the full wording). [Wen 2026]', full: 'In opioid-induced respiratory depression, which may develop after extubation and go unrecognised during intermittent postoperative observation, supplemental oxygen may preserve the oxygen saturation (SpO2) while minute ventilation falls and arterial carbon dioxide rises, because SpO2 reflects haemoglobin saturation, not ventilation, which delays detection of hypoventilation by oximetry', uk: 0 }] },
      { h: 'How can oxygen raise carbon dioxide?', section: 'Management', rows: [13, 28, 30, 31, 49], pts: [
        { t: 'Oxygen is a treatment for hypoxaemia, not breathlessness, and supplemental oxygen does not improve dyspnoea and breathlessness in patients who are not hypoxaemic [Thille 2024]', uk: 0 },
        'High-concentration oxygen therapy increases arterial carbon dioxide in patients with COPD, asthma, pneumonia, obesity and acute lung injury [Pilcher 2020]',
        { t: 'Low oxygen in the alveoli or mixed venous blood normally triggers hypoxic pulmonary vasoconstriction. This redirects blood towards ventilated lung and reduces shunting. The response is impaired in lung injury. [Slobod 2022]', full: 'Low oxygen in the alveoli or mixed venous blood normally triggers hypoxic pulmonary vasoconstriction, which redirects blood towards ventilated lung and reduces shunting; this response is impaired in lung injury' },
        { t: 'Two proposed mechanisms for that rise in carbon dioxide: less hypoxic drive to breathe, which decreases ventilation; and release of hypoxic pulmonary vasoconstriction, which worsens ventilation-perfusion mismatch and increases alveolar dead space. [Pilcher 2020]', full: 'The proposed mechanisms by which oxygen therapy raises arterial carbon dioxide include less hypoxic drive to breathe, which decreases ventilation, and release of hypoxic pulmonary vasoconstriction, which worsens ventilation-perfusion mismatch and increases alveolar dead space' },
        { t: 'Non-invasive ventilation with two levels of positive pressure (BiPAP) is a first-line treatment for selected patients with acute hypercapnic respiratory failure [Ovtcharenko 2022]', uk: 0 }] },
      { h: 'Can breathing support harm the lungs?', section: 'Complications', rows: [15, 16, 29], pts: [
        { t: 'Tidal volumes do not increase when switching from conventional oxygen to high-flow nasal oxygen. Patients with strong inspiratory efforts could still develop lung injury, whatever the type of non-invasive support. [Thille 2024]', full: 'Although tidal volumes do not increase when switching from conventional oxygen to high-flow nasal oxygen, patients with strong inspiratory efforts could still develop lung injury, whatever the type of non-invasive respiratory support' },
        'In ARDS, ventilation with a high inspired oxygen fraction can worsen shunt by washing out alveolar nitrogen and promoting atelectasis [Slobod 2022]'],
        table: { cap: 'Large tidal volumes and lung injury', head: ['Patients', 'Effect of large tidal volumes'], rows: [
          ['Strong inspiratory efforts under non-invasive ventilation', 'May worsen lung injury by increasing transpulmonary pressures'],
          ['ARDS on invasive mechanical ventilation', 'Harmful']], src: 'Thille 2024' } }
    ],
    remember: [
      'Gas exchange includes both oxygenation and removing carbon dioxide.',
      'In obesity hypoventilation syndrome, pulse oximetry used alone neglects possible hypercapnia, even without hypoxaemia.',
      { t: 'Oxygen treats hypoxaemia. Supplemental oxygen does not improve breathlessness in people without hypoxaemia.', uk: 0 }
    ],
    predict: { q: 'You are worried about a patient\'s breathing, but their oxygen saturation is normal. Does that rule out respiratory failure?', opts: ['No, carbon dioxide can be high without low oxygen', 'Yes, a normal saturation means gas exchange is working', 'Yes, the saturation always falls early'], a: 0, step: 2, why: 'Pulse oximetry used alone neglects possible hypercapnia, even without hypoxaemia, as in obesity hypoventilation syndrome. In Guillain-Barré syndrome, desaturation typically occurs late.', rows: [2, 35, 38] },
    explain: { q: 'Why can a normal oxygen saturation miss respiratory failure?', check: ['Gas exchange includes removing carbon dioxide as well as oxygenation', 'Pulse oximetry used alone neglects possible hypercapnia in obesity hypoventilation syndrome', 'In Guillain-Barré syndrome, desaturation typically occurs late'], rows: [2, 35, 38] },
    sources: [
      { t: 'Thille AW, Balen F, Carteaux G et al. Oxygen therapy and noninvasive respiratory supports in acute hypoxemic respiratory failure: a narrative review. Annals of Intensive Care. 2024. https://doi.org/10.1186/s13613-024-01389-w. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13613-024-01389-w' },
      { t: 'Morales-Quinteros L, Camprubí-Rimblas M, Bringué J et al. The role of hypercapnia in acute respiratory failure. Intensive Care Medicine Experimental. 2019. https://doi.org/10.1186/s40635-019-0239-0. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s40635-019-0239-0' },
      { t: 'Slobod D, Damia A, Leali M et al. Pathophysiology and Clinical Meaning of Ventilation-Perfusion Mismatch in the Acute Respiratory Distress Syndrome. Biology. 2022. https://doi.org/10.3390/biology12010067. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/biology12010067' },
      { t: 'Pintaudi G, Cutuli SL, Rosà T et al. High-Flow Nasal Oxygen in Patients with Acute Hypercapnic Respiratory Failure: A Narrative Review of the Physiological Rationale and Clinical Evidence. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13216350. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13216350' },
      { t: 'Trethewey SP, Edgar RG, Turner AM et al. Ward-Based Non-Invasive Ventilation in Acute Exacerbations of COPD: A Narrative Review of Current Practice and Outcomes in the UK. Healthcare. 2018. https://doi.org/10.3390/healthcare6040145. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/healthcare6040145' },
      { t: 'Orozco González BN, Rodriguez Plascencia N, Palma Zapata JA et al. Obesity hypoventilation syndrome, literature review. Sleep Advances: A Journal of the Sleep Research Society. 2024. https://doi.org/10.1093/sleepadvances/zpae033. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1093/sleepadvances/zpae033' },
      { t: 'Weiss N, Marois C, Le Guennec L et al. Critical insights for intensivists on Guillain-Barré syndrome. Annals of Intensive Care. 2025. https://doi.org/10.1186/s13613-025-01464-w. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13613-025-01464-w' },
      { t: 'Wen J, Fu Q. Postoperative opioid-induced respiratory depression monitoring in the context of supplemental oxygen: current limitations and emerging machine-learning approaches. Frontiers in Medicine. 2026. https://doi.org/10.3389/fmed.2026.1961833. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fmed.2026.1961833' },
      { t: 'Pilcher J, Thayabaran D, Ebmeier S et al. The effect of 50% oxygen on PtCO 2 in patients with stable COPD, bronchiectasis, and neuromuscular disease or kyphoscoliosis: randomised cross-over trials. BMC Pulmonary Medicine. 2020. https://doi.org/10.1186/s12890-020-1132-z. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s12890-020-1132-z' },
      { t: 'Ovtcharenko N, Ho E, Alhazzani W et al. High-flow nasal cannula versus non-invasive ventilation for acute hypercapnic respiratory failure in adults: a systematic review and meta-analysis of randomized trials. Critical Care. 2022. https://doi.org/10.1186/s13054-022-04218-3. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13054-022-04218-3' }
    ],
    must: ['Oxygen targets, including people who retain carbon dioxide', 'Blood gases, non-invasive ventilation and when to escalate', 'Common causes, including pulmonary oedema and COPD'],
    gaps: [
      { t: 'Blood gas definitions and thresholds for respiratory failure subtypes' },
      { t: 'Oxygen saturation targets, escalation criteria and settings for ventilatory support' },
      { t: 'Treatment pathways for specific causes and follow-up' }
    ]
  },
  // built:Respiratory failure:end
  // built:Pulmonary embolism:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Pulmonary embolism': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access reviews. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers where the clot comes from, how it shows, testing, why the right ventricle fails, risk groups, treatment, and what can follow. The gaps list what the agreed statements leave out.',
    idea: 'Pulmonary embolism (PE) is the obstruction of a pulmonary artery, mostly by clot material dislodged from the lower limbs. Its effects range from none at all to a life-threatening emergency.',
    steps: [
      { h: 'Where does the clot come from?', section: 'Pathophysiology', rows: [5, 12, 18, 19, 20], pts: [
        'Pulmonary embolism (PE) is defined as the obstruction of a pulmonary artery, mostly resulting from the dislodgement of thrombotic material from the lower limbs [Leidi 2022]',
        { t: 'Virchow’s triad has historically summarised how these clots form: blood flow stasis, hypercoagulability, and endothelial dysfunction and injury. The most commonly identified risk factors play a role in at least one. [Pastori 2023]', full: 'Virchow\'s triad has historically summarised the pathophysiology of VTE as blood flow stasis, hypercoagulability, and endothelial dysfunction and injury; it is still valid, and the most commonly identified risk factors of VTE play a role in at least one element of it' },
        'Combined oral contraceptives and hormonal replacement therapy are established risk factors for thrombosis, both arterial and venous, with a higher incidence for venous thrombosis [Pastori 2023]'],
        more: [
        'Most venous thromboembolism (VTE) events share one or more identifiable risk factors that may cause or facilitate the VTE, although some occur without any apparent major reason (so-called "unprovoked" VTE) [Pastori 2023]',
        'Factor V Leiden (FVL) is the most prevalent inherited thrombophilia in the general population, but is rarely found in non-Caucasian populations [Pastori 2023]'] },
      { h: 'Would you spot it?', section: 'Presentation', rows: [6, 7, 8, 9], pts: [
        { t: 'Sudden difficulty breathing, pain in the chest or upper back, a very fast heartbeat, or passing out: call 999 or go to A&E. It could be a pulmonary embolism or another serious condition. [NHS]', full: 'Someone with symptoms of a pulmonary embolism needs urgent medical help, and should call 999 or go to A&E if they have difficulty breathing which comes on suddenly, pain in the chest or upper back, a heart beating very fast, or if someone has passed out, as these could be signs of a pulmonary embolism or another serious condition' },
        { t: 'Presentations range widely, from an asymptomatic incidental finding to circulatory collapse and sudden death. [Leidi 2022]', full: 'PE, defined as the obstruction of a pulmonary artery, mostly resulting from thrombotic material dislodged from the lower limbs, has a wide variety of presentations, ranging from an asymptomatic incidental finding to circulatory collapse and sudden death' },
        'Symptoms of a pulmonary embolism include difficulty breathing that comes on suddenly, chest pain that is worse when breathing in, and coughing up blood [NHS]',
        { t: 'There may also be pain and swelling in the leg (usually the calf) or arm, and red, blue or darker skin, which is harder to see on black or brown skin. These are symptoms of a deep vein thrombosis (DVT). [NHS]', full: 'With a pulmonary embolism, you may also have pain and swelling in your leg (usually the calf) or arm, and the skin may become red, blue or darker than usual (harder to see on black or brown skin); these are symptoms of a blood clot, also called DVT (deep vein thrombosis)' }] },
      { h: 'Which test comes first?', section: 'Investigations', rows: [11, 36, 73, 74, 75, 76, 77, 79], pts: [
        'Diagnosis of PE often requires a sequential strategy combining a pre-test probability assessment, D-dimer measurement when indicated, and thoracic imaging [Leidi 2022]',
        { t: 'In a patient with a low or intermediate clinical probability of pulmonary embolism (PE), a D-dimer below the threshold means PE is considered excluded and imaging can safely be withheld [van 2023]', uk: 0 },
        { t: 'CT pulmonary angiography (CTPA) is the current gold standard for diagnosis. It shows the clot inside the vessel and measures the pressure load on the right ventricle at the same time. [Lucki 2026]', full: 'CT pulmonary angiography (CTPA) is the current gold standard for diagnosing pulmonary embolism; it shows the clot inside the vessel and measures the pressure load on the right ventricle at the same time' },
        { t: 'In haemodynamically unstable patients in whom CTPA is not feasible or would delay treatment, transthoracic echocardiography is the initial test of choice [Lucki 2026]', uk: 0 },
        'The ECG changes of pulmonary embolism, such as sinus tachycardia, right bundle branch block, right axis deviation or the S1Q3T3 pattern, may be absent even in a massive embolism [Moroi 2024]',
        { t: 'Who can have a V/Q scan instead? Patients who cannot have intravenous contrast (such as renal failure or contrast allergy), young females, and patients who cannot fit into the CT scanner. [Ngarmukos 2021]', full: 'A ventilation-perfusion (V/Q) scan is an alternative test for pulmonary embolism in patients who cannot have intravenous contrast, for example with renal failure or contrast allergy, in young females, and in patients who cannot fit into the CT scanner' }],
        more: [
        { t: 'CT angiography is more widely accessible than echocardiography and is often the first imaging used when assessing PE risk from right ventricular dysfunction. [Machanahalli 2022]', full: 'In risk stratifying PE based on right ventricular dysfunction, CT angiography (CTA) is more widely accessible than echocardiography (both are used) and is often the first imaging modality pursued', uk: 0 },
        { t: 'In pregnancy, European Society of Cardiology guidelines suggest a chest X-ray first. If it is normal, a V/Q scan is recommended, because it gives a low radiation dose to the fetus and the mother. [Moroi 2024]', full: 'In pregnant women with suspected pulmonary embolism, a chest X-ray should be done first, and if it is normal a V/Q scan is recommended, because it gives a low radiation dose to both the fetus and the mother (European Society of Cardiology guidelines)' }] },
      { h: 'Why can the heart fail?', section: 'Pathophysiology', rows: [24, 25, 27], pts: [
        { t: 'An abrupt rise in pulmonary artery pressure increases right ventricular afterload. The right ventricle dilates, the left ventricle underfills and coronary supply falls, so the right ventricle becomes ischaemic. [Machanahalli 2022]', full: 'In pulmonary embolism, the abrupt increase in pulmonary artery pressure increases right ventricular afterload and right ventricular tension; as afterload rises, the right ventricle dilates, the left ventricle underfills and coronary artery blood supply falls, resulting in decreased right ventricular perfusion and dysfunction from ischaemia' },
        { t: 'Hypoxia from the emboli worsens afterload further: it causes localised vasoconstriction by stimulating release of mediators such as serotonin, thromboxane and histamine. [Bryce 2019]', full: 'In acute pulmonary embolus, right ventricular afterload is further worsened when hypoxia induced by the emboli causes localised vasoconstriction by stimulating the release of vasoactive mediators such as serotonin, thromboxane and histamine' }],
        more: [
        { t: 'The right ventricle is built to push against low resistance. A rise in afterload, from acute PE or chronic thromboembolic pulmonary hypertension, may lead to haemodynamic collapse and death. [Bryce 2019]', full: 'The right ventricle is constructed to accommodate a low-resistance afterload; increases in afterload from acute massive and submassive pulmonary embolism (PE) and from chronic thromboembolic pulmonary hypertension (CTEPH) may markedly compromise its function, leading to hemodynamic collapse and death' }] },
      { h: 'Is the right heart struggling?', section: 'Investigations', rows: [35, 37, 38, 39, 65], pts: [
        { t: 'Haemodynamic instability makes a PE high-risk. In a stable patient, right heart strain makes it intermediate-risk, and no evidence of right heart strain makes it low-risk. [Machanahalli 2022]', full: 'Among patients with pulmonary embolism (PE) who are haemodynamically stable, right heart strain makes it intermediate-risk, and no evidence of right heart strain makes it low-risk; PE with haemodynamic instability is high-risk', uk: 0 },
        { t: 'Right ventricular dysfunction on CT angiogram or echocardiogram is associated with adverse clinical outcomes, so both are used to risk-stratify PE. [Machanahalli 2022]', full: 'In pulmonary embolism (PE), right ventricular dysfunction identified by CT angiogram (CTA) or echocardiogram is associated with adverse clinical outcomes, so CTA and echocardiogram are used to risk-stratify PE by the presence of right ventricular dysfunction' },
        { t: 'Troponin release theoretically results from acute right ventricular pressure overload, impaired coronary flow and severe hypoxaemia. A raised troponin was associated with short-term mortality and adverse outcomes. [Machanahalli 2022]', full: 'In pulmonary embolism (PE), the release of cardiac troponin theoretically results from acute right ventricular pressure overload, impaired coronary blood flow and severe hypoxaemia caused by PE, and elevated troponin was associated with a significant risk of short-term mortality and adverse outcomes in a recent meta-analysis' },
        { t: 'BNP and NT-proBNP are markers of ventricular dysfunction and pressure overload. High concentrations are linked with clinical worsening in acute PE. [Machanahalli 2022]', full: 'BNP and NT-proBNP are markers of ventricular dysfunction and pressure overload, and numerous studies have linked high concentrations with clinical worsening in patients with acute pulmonary embolism' }],
        more: [
        { t: 'CT signs of right ventricular dysfunction include a raised right to left ventricle diameter ratio (cut-off 0.9 or 1.0), bowing of the septum, pulmonary artery enlargement, and contrast refluxing into the vena cava. [Leidi 2022]', full: 'CTPA signs of right ventricular dysfunction (RVD) include an elevated right ventricle to left ventricle end-diastolic diameter ratio (cut-off of 0.9 or 1.0), bowing of the interventricular septum, pulmonary artery enlargement, and retrograde reflux of contrast into the vena cava' }] },
      { h: 'Treating the clot', section: 'Management', rows: [44, 49, 53], pts: [
        { t: 'Systemic thrombolysis clears thrombus rapidly, improving haemodynamics more quickly than anticoagulation alone. Patients with major PE have a lower mortality rate, but the benefit in intermediate-risk PE is unclear. [Machanahalli 2022]', full: 'Systemic thrombolysis achieves rapid thrombus clearance, improving pulmonary pressure, right ventricular dysfunction and haemodynamics more quickly than anticoagulation alone; while patients with major PE have a lower mortality rate, the benefit in patients with intermediate-risk PE is unclear', uk: 0 },
        { t: 'If a GP suspects a PE, the person is sent to hospital, where an anticoagulant injection may be given before any test results. If tests confirm it, anticoagulant treatment starts, as tablets or injections. [NHS]', full: 'Someone a GP thinks has a pulmonary embolism is sent to hospital, where they may be given an injection of anticoagulant medicine before any test results; anticoagulants stop blood clots getting bigger and prevent new clots forming, and if tests confirm a pulmonary embolism, anticoagulant treatment starts, as tablets or injections depending on what is most suitable' }],
        more: [
        { t: 'Filters reduce the short-term risk of another PE but increase the long-run risk of deep vein thrombosis and have no impact on overall mortality. Retrieve them at the earliest when no longer necessary. [Machanahalli 2022]', full: 'Inferior vena cava (IVC) filters reduce the short-term risk of subsequent PE, according to a meta-analysis, but increase the risk of deep vein thrombosis in the long run and have no impact on overall mortality; they have their own complications, including filter thrombosis, IVC penetration, perforation, fracture or migration of the filter, device tilt and others, so it is important to retrieve them at the earliest when deemed no longer necessary', uk: 0 }] },
      { h: 'What happens afterwards?', section: 'Complications', rows: [46, 57, 59, 60], pts: [
        { t: 'Chronic thromboembolic pulmonary hypertension can complicate PE. Right ventricular dilatation and wall hypertrophy raise oxygen demand beyond what coronary flow can meet, causing ischaemia, necrosis and fibrosis. [Bryce 2019]', full: 'In chronic thromboembolic pulmonary hypertension (CTEPH), a complication of pulmonary embolism, right ventricular dilatation and wall hypertrophy increase oxygen demand that coronary artery blood flow cannot meet, resulting in ischaemia, necrosis and fibrosis of the right ventricular wall' },
        { t: 'In someone in hospital for another condition, the medical team should help reduce the risk of deep vein thrombosis. [NHS]', full: 'The risk of a pulmonary embolism can be lowered, and if someone is staying in hospital being treated for another condition, their medical team should help reduce the risk of them getting deep vein thrombosis (DVT)' }],
        more: [
        'Pulmonary embolism (PE) is the third most frequent cardiovascular disease and is associated with a high mortality burden, accounting for approximately 300,000 deaths in Europe every year [Leidi 2022]',
        'Someone with a pulmonary embolism should make a full recovery if it is spotted and treated early [NHS]'] }
    ],
    remember: [
      'In PE, a sudden rise in pulmonary artery pressure increases right ventricular afterload, and the right ventricle dilates and becomes ischaemic.',
      { t: 'Haemodynamic instability makes a PE high-risk. In a stable patient, right heart strain makes it intermediate-risk.', uk: 0 }
    ],
    predict: { q: 'A clot blocks an artery in the lung. Why can the heart be what fails?', opts: ['The right ventricle has to push against a sudden rise in pressure', 'The left ventricle fills with too much blood', 'The clot moves on into the coronary arteries'], a: 0, step: 3, why: 'The abrupt increase in pulmonary artery pressure increases right ventricular afterload. The right ventricle dilates, the left ventricle underfills and coronary blood supply falls.', rows: [25] },
    explain: { q: 'How does a clot in the lung make the heart fail?', check: ['Pulmonary artery pressure rises abruptly, which increases right ventricular afterload', 'The right ventricle dilates and the left ventricle underfills', 'Coronary artery blood supply falls, so the right ventricle becomes ischaemic'], rows: [25] },
    sources: [
      { t: 'Leidi A, Bex S, Righini M et al. Risk Stratification in Patients with Acute Pulmonary Embolism: Current Evidence and Perspectives. Journal of Clinical Medicine. 2022. https://doi.org/10.3390/jcm11092533. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm11092533' },
      { t: 'Pastori D, Cormaci VM, Marucci S et al. A Comprehensive Review of Risk Factors for Venous Thromboembolism: From Epidemiology to Pathophysiology. International Journal of Molecular Sciences. 2023. https://doi.org/10.3390/ijms24043169. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ijms24043169' },
      { t: 'Pulmonary embolism, www.nhs.uk (updated 2026-10-15). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/pulmonary-embolism/' },
      { t: 'van Es N, Takada T, Kraaijpoel N et al. Diagnostic management of acute pulmonary embolism: a prediction model based on a patient data meta-analysis. European Heart Journal. 2023. https://doi.org/10.1093/eurheartj/ehad417. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1093/eurheartj/ehad417' },
      { t: 'Lucki M, Grygiel-Górniak B, Lucka E et al. Pulmonary Embolism in Antiphospholipid Syndrome (APS)—Where Are We and Where Are We Going?. International Journal of Molecular Sciences. 2026. https://doi.org/10.3390/ijms27020895. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ijms27020895' },
      { t: 'Moroi Ș, Weiss E, Stanciu S et al. Pregnancy-Related Thromboembolism—Current Challenges at the Emergency Department. Journal of Personalized Medicine. 2024. https://doi.org/10.3390/jpm14090926. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jpm14090926' },
      { t: 'Ngarmukos S, Kim K, Wongsak S et al. Asia-Pacific venous thromboembolism consensus in knee and hip arthroplasty and hip fracture surgery: Part 1. Diagnosis and risk factors. Knee Surgery & Related Research. 2021. https://doi.org/10.1186/s43019-021-00099-y. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s43019-021-00099-y' },
      { t: 'Machanahalli Balakrishna A, Reddi V, Belford PM et al. Intermediate-Risk Pulmonary Embolism: A Review of Contemporary Diagnosis, Risk Stratification and Management. Medicina. 2022. https://doi.org/10.3390/medicina58091186. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/medicina58091186' },
      { t: 'Bryce YC, Perez-Johnston R, Bryce EB et al. Pathophysiology of right ventricular failure in acute pulmonary embolism and chronic thromboembolic pulmonary hypertension: a pictorial essay for the interventional radiologist. Insights into Imaging. 2019. https://doi.org/10.1186/s13244-019-0695-9. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13244-019-0695-9' }
    ],
    must: ['Who should not have thrombolysis', 'Which anticoagulant is used in intermediate-risk PE', 'How intermediate-risk PE is treated, and when a vena cava filter is used'],
    gaps: [
      { t: 'The blood pressure cut-offs for high-risk PE' },
      { t: 'How to score PESI or the Wells score' },
      { t: 'How long to give anticoagulation' }
    ]
  },
  // built:Pulmonary embolism:end
  // built:Infective endocarditis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Infective endocarditis': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers routes of infection, predisposition, symptoms, investigation, complications, recovery and prevention. The gaps list decisions about criteria, prescribing and procedures outside the agreed statements.',
    idea: 'Infective endocarditis usually develops after bacteria or fungi reach the heart through the blood. A vegetation can sustain bloodstream infection, damage valves and send emboli elsewhere.',
    steps: [
      { h: 'How the infection reaches the heart', section: 'Pathophysiology', rows: [5], pts: [
        { t: 'Endocarditis usually develops when bacteria or fungi enter blood via the mouth or skin and reach the heart, e.g. during dental work or through a cut or graze. [NHS]', full: 'Endocarditis usually develops when bacteria or fungi enter the blood through the mouth or skin and travel to the heart. Entry may occur during a dental procedure or through a cut or graze, for example' }] },
      { h: 'Who is at higher risk', section: 'Pathophysiology', rows: [4, 7, 26], pts: [
        'In low-income countries, rheumatic heart disease is reported as the principal risk factor in two-thirds of infective endocarditis cases [Nappi 2022]',
        'In low-income countries, streptococci cause infective endocarditis, with the oral viridans group remaining the most common cause [Nappi 2022]'],
        table: { cap: 'Examples of factors associated with higher risk', head: ['Factor', 'Examples'], rows: [
          ['Heart conditions', 'Heart valve disease, some types of congenital heart disease or hypertrophic cardiomyopathy'],
          ['Devices and history', 'Artificial valve, pacemaker, implantable cardioverter defibrillator, previous heart transplant or prior endocarditis'],
          ['Exposures', 'Working closely with farm animals or injecting illegal drugs']], src: 'NHS' } },
      { h: 'How the infection shows', section: 'Presentation', rows: [10, 12, 14, 22], pts: [
        'Endocarditis symptoms often develop slowly over weeks or months, but sometimes appear quickly over a few days [NHS]',
        'If you have symptoms of endocarditis, get help from NHS 111 online or by calling 111 [NHS]'],
        table: { cap: 'Symptoms and signs that may occur in endocarditis', head: ['Where or how it shows', 'What a person may notice'], rows: [
          ['Temperature and general symptoms', 'High temperature or feeling hot, cold or shivery. Headache, marked tiredness, joint or muscle pain, frequent heavy night sweats, breathlessness, loss of appetite or unintended weight loss may also occur.'],
          ['Skin, nails, fingers and toes', 'Small dark spots on the skin or red spots on palms or soles, which can be less obvious on brown or black skin. Dark spots or lines under the fingernails or small painful lumps on fingers or toes.'],
          ['Other pain', 'Chest or back pain']], src: 'NHS' } },
      { h: 'How doctors investigate', section: 'Investigations', rows: [3, 13, 24, 41, 42, 44], bridge: 'When doctors suspect infective endocarditis, blood cultures and imaging are central to diagnosis.', bridge_uk: 0, pts: [
        { t: 'For symptoms, doctors examine you, listen to the chest and ask about recent dental/medical procedures. Suspected endocarditis usually gets cardiology referral. [NHS]', full: 'If you have symptoms of endocarditis, a doctor will examine you, listen to your chest and ask about recent dental treatment or other medical procedures. If they suspect endocarditis, you will usually be referred to a heart specialist (cardiologist)' },
        { t: 'Modified Duke criteria use clinical, microbiology and imaging findings. Diagnosis relies mainly on blood cultures and imaging for vegetations or complications. [Cuervo 2021]', full: 'The modified Duke criteria for infective endocarditis combine clinical, microbiological and imaging information. Diagnosis relies mainly on blood cultures and imaging tests that can detect anatomical changes such as valve vegetations or associated complications', uk: 0 },
        { t: 'Pulmonary emboli on chest CT may help diagnose right-sided IE of the native tricuspid valve in IV drug use, or right-sided IE linked to a pacemaker. [Cuervo 2021]', full: 'Pulmonary emboli on chest CT may help diagnose right-sided endocarditis involving a native tricuspid valve in people who inject drugs intravenously, or right-sided endocarditis associated with a pacemaker' },
        { t: 'Transthoracic echocardiography is a mainstay of diagnosis but has limited sensitivity in prosthetic valve endocarditis and paravalvular complications [Cuervo 2021]', uk: 0 },
        { t: 'Transoesophageal echocardiography, a mainstay of diagnosis, is indicated in prosthetic valve endocarditis and for detecting and characterising valvular and paravalvular complications [Cuervo 2021]', uk: 0 },
        { t: 'In endocarditis caused by Streptococcus gallolyticus or Enterococcus faecalis, colonoscopy is used to detect colorectal disease or neoplastic processes [Cuervo 2021]', uk: 0 }] },
      { h: 'What can go wrong', section: 'Complications', rows: [9, 21, 23], bridge: 'Damage to heart tissue or valves may require surgery.', pts: [
        { t: 'About half with IE need surgery to remove/repair damaged heart tissue/valves. By site, pacemaker may need fitting for normal rhythm or removal/replacement. [NHS]', full: 'About half of people with endocarditis need surgery to remove or repair damaged heart tissue or valves. Depending on the site of infection, a pacemaker may need to be fitted to maintain a normal heartbeat, or an existing pacemaker may need to be removed and replaced' }],
        table: { cap: 'Vegetations are the hallmark of infective endocarditis', head: ['What happens', 'Effect'], rows: [
          ['The vegetation grows', 'Continuous bacteraemia with a high bacterial load can seed infections at distant sites.'],
          ['It invades nearby structures', 'It can destroy valves and impair haemodynamics.'],
          ['Pieces break away', 'Distant emboli can substantially affect function and prognosis.']], src: 'Cuervo 2021' },
        flow: { cap: 'Possible stroke symptoms need an emergency response', steps: [
          { t: 'Stroke can complicate endocarditis.' },
          { ask: 'Does the person have possible stroke symptoms?', paths: [{ if: 'Facial weakness, potentially one-sided droop and difficulty smiling', then: 'Call 999 immediately' }, { if: 'Weakness or numbness in an arm or one side, or inability to raise and hold up both arms', then: 'Call 999 immediately' }, { if: 'Slurred or confused-sounding speech, difficulty speaking or finding words', then: 'Call 999 immediately' }, { if: 'Blurred vision or loss of sight in one or both eyes', then: 'Call 999 immediately' }] },
          { t: 'Stroke needs immediate treatment.' }], src: 'NHS' } },
      { h: 'How it is treated', section: 'Management', rows: [37, 45, 56], pts: [
        { t: 'Endocarditis treatment usually involves medicine and sometimes surgery. Someone who feels well enough, with tests showing the infection is under control, may be able to finish IV medicine at home. Some people may need tablets for a few more weeks afterwards. [NHS]', full: 'Treatment for endocarditis usually involves medicine and sometimes surgery; a person who feels well enough, and whose tests show the infection is under control, may be able to finish having the IV medicine at home, and some people may need to continue taking tablets for a few more weeks after the IV treatment has finished' },
        { t: 'To eradicate the organism, it has been postulated that treatment of infective endocarditis must involve bactericidal antibiotics given parenterally, in high doses and for prolonged periods [Cuervo 2021]', uk: 0 },
        { t: 'In left-sided valve endocarditis, surgery is indicated for heart failure when severe acute regurgitation, obstruction or a fistula causes refractory pulmonary oedema or cardiogenic shock [Cuervo 2021]', uk: 0 }] },
      { h: 'How recovery and prevention fit together', section: 'Management', rows: [18, 20, 25], bridge: 'Endocarditis is more likely to recur in someone who has already had it.', pts: [
        { t: 'During and after endocarditis recovery, regular checks and blood tests verify the infection is gone and look for damage that could lead to e.g. heart failure. [NHS]', full: 'During and after recovery from endocarditis, regular check-ups and blood tests are needed to make sure the infection has gone and look for damage that could cause other complications such as heart failure' },
        'A person who has had endocarditis is more likely to get it again so it is important to know the symptoms and seek help quickly if symptoms suggest it has returned [NHS]'],
        table: { cap: 'Precautions for people at higher risk of endocarditis', head: ['Area', 'Action or advice'], rows: [
          ['Teeth and gums', 'Take care of teeth and gums and have regular dental check-ups. A doctor may recommend discussing any dental procedure in advance.'],
          ['Cuts, grazes and hygiene', 'Clean and cover cuts and grazes properly to prevent infections. Wash hands regularly.'],
          ['Symptoms', 'Know the symptoms of endocarditis and make sure family, friends or carers know them too.'],
          ['Piercings and tattoos', 'Do not get any without speaking to a doctor first.']], src: 'NHS' } }
    ],
    remember: [
      { t: 'Diagnosis relies mainly on blood cultures and imaging that can detect valve vegetations or associated complications.', uk: 0 },
      'People who have had endocarditis are more likely to get it again and should seek help quickly if symptoms suggest recurrence.'
    ],
    predict: { q: 'Which process can produce distant emboli in infective endocarditis?', opts: ['Pieces of the vegetation break away', 'The vegetation invades a valve where it is attached'], a: 0, step: 4, why: 'Pieces of a friable vegetation can detach and cause distant emboli.', rows: [9] },
    sources: [
      { t: 'Endocarditis, www.nhs.uk (updated 2026-02-16). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/endocarditis/' },
      { t: 'Nappi F, Martuscelli G, Bellomo F et al. Infective Endocarditis in High-Income Countries. Metabolites. 2022. https://doi.org/10.3390/metabo12080682. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/metabo12080682' },
      { t: 'Cuervo G, Escrihuela-Vidal F, Gudiol C et al. Current Challenges in the Management of Infective Endocarditis. Frontiers in Medicine. 2021. https://doi.org/10.3389/fmed.2021.641243. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fmed.2021.641243' }
    ],
    must: ['Fever with a new murmur, and the other signs', 'Antibiotic treatment', 'Stroke in endocarditis: what is different', 'How long the antibiotics are given for'],
    gaps: [
      { t: 'Organism patterns across risk groups and settings and the differences from transient bacteraemia or non-bacterial thrombotic endocarditis' },
      { t: 'Full modified Duke criteria, blood culture timing and assessment of culture-negative disease' },
      { t: 'Other cardiac, peripheral and extracardiac findings and detailed imaging for complications' },
      { t: 'Antimicrobial selection and duration, antibiotic prophylaxis and reducing injection-related risk' },
      { t: 'Specific reasons and timelines for surgery and pacemaker management' },
      { t: 'Diagnosis and follow-up where blood cultures or echocardiography are scarce' }
    ]
  },
  // built:Infective endocarditis:end
  // built:COPD:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'COPD': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and an open-access review paper. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers how air gets trapped, who gets COPD, testing, which inhaler suits whom, long-term oxygen, flare-ups that need ventilation, and why too much oxygen can be dangerous. The gaps list what the agreed statements leave out.',
    idea: 'COPD brings progressive airflow limitation that is not fully reversible. It is caused by damage to the airways and lungs.',
    steps: [
      { h: 'Why is breathing in so hard?', section: 'Pathophysiology', rows: [4, 5, 6, 7, 43, 44, 45], pts: [
        { t: 'Airflow limitation is the hallmark, but breathlessness is the main symptom. Dynamic hyperinflation progressively raises the volume left after breathing out, making it harder to breathe in. [Rodrigues 2021]', full: 'In COPD, airflow limitation is the hallmark but the main symptom is breathlessness, which is related to increased resistive work; disease progression and dynamic lung hyperinflation progressively increase residual volume after expiration, making inspiration more difficult' },
        { t: 'Air is hard to push out. Airway resistance is raised, and in emphysema the lungs have also lost the elastic recoil that helps drive air out. [D\'Cruz 2026]', full: 'In COPD, airflow out of the lungs is limited because airway resistance is raised, and in emphysema the loss of elastic recoil also reduces the pressure that drives air out' },
        { t: 'The next breath starts before the lungs have emptied, so gas is trapped and more air is left behind each time (dynamic hyperinflation). Breathing faster on exercise makes it worse. [D\'Cruz 2026]', full: 'In COPD, dynamic hyperinflation occurs when there is not enough time to empty the lungs before the next breath, so gas is trapped and more air is left at the end of each breath out; faster breathing during exercise makes this worse' },
        { t: 'With the lungs already this full, each breath in takes more effort. [D\'Cruz 2026]', full: 'When patients with COPD develop dynamic hyperinflation, during exercise or an exacerbation, breathing in needs greater effort to expand the tidal volume' },
        'Dynamic hyperinflation in COPD puts the diaphragm at a mechanical disadvantage, leading to diaphragm dysfunction [Rodrigues 2021]'],
        more: [
        'Destruction of alveolar walls in emphysema leads to reduced gas exchange, permanent airspace enlargement, loss of elastic recoil, hyperinflation and expiratory flow limitation [Rodrigues 2021]'],
        table: { cap: 'Two processes in the lungs', head: ['', 'Emphysema', 'Bronchitis'], rows: [
          ['What happens', 'Destroys alveoli', 'Increases mucus production'],
          ['What it does', 'Reduces lung function', 'Narrows the airways and reduces airflow']], src: 'Rodrigues 2021', rule: 'Emphysema destroys alveoli, and bronchitis increases mucus.' } },
      { h: 'Never smoked: can it be COPD?', section: 'Presentation', rows: [8, 9, 10, 20], pts: [
        { t: 'Yes. In developing countries, biomass exposure can be a risk factor for COPD unrelated to smoking. [Rodrigues 2021]', full: 'In developing countries, biomass exposure can be a risk factor for COPD unrelated to smoking, affecting prevention and treatment strategies' },
        { t: 'COPD may be more likely in smokers and former smokers, with dust, fumes or chemicals at work, after childhood asthma, or with regular exposure to other people’s cigarette smoke. [NHS]', full: 'COPD may be more likely in people who smoke or used to smoke, have a job where they might breathe in dust, fumes, chemicals or other pollution, had a lung condition such as asthma as a child, or regularly breathed in other people\'s cigarette smoke' },
        'Symptoms of COPD include shortness of breath during or after activities that used to be easy, such as walking uphill, a persistent cough with mucus (phlegm), and frequent chest infections [NHS]',
        { t: 'Symptoms usually start gradually and get worse over time. In advanced COPD, breathlessness may be constant. [NHS]', full: 'COPD symptoms usually start gradually and get worse over time. For example, in advanced COPD you may be short of breath all the time' }] },
      { h: 'How do you check?', section: 'Investigations', rows: [13, 14, 21], pts: [
        { t: 'Tests may include spirometry, a chest X-ray and blood tests. [NHS]', full: 'Tests for COPD may include spirometry to check how much air you breathe out, a chest X-ray and blood tests. These assess how well the lungs work and check for problems' },
        { t: 'Assess breathlessness (MRC scale), symptom burden (CAT), walking distance, oxygen saturation, and past admissions and exacerbations. Also check for comorbidities and alpha-1 antitrypsin deficiency. [Fu 2022]', full: 'Assessment of people with COPD should cover breathlessness on the MRC scale, symptom burden on the COPD Assessment Test, walking distance, oxygen saturation, and past admissions and exacerbations; comorbidities and alpha-1 antitrypsin deficiency should also be assessed' }],
        more: [
        { t: 'COPD is underdiagnosed. Reasons include a lack of robust diagnostic standards, variation in lung function tests and inconsistent terminology (more in the full wording). [Rodrigues 2021]', full: 'COPD prevalence is generally higher than estimated by health authorities, making COPD underdiagnosed. Reasons include a lack of robust diagnostic standards, variation in lung function tests, inconsistent COPD terminology and limited government funding' }] },
      { h: 'Inhalers for COPD', section: 'Management', rows: [15, 16, 24, 40], pts: [
        { t: 'In COPD, stopping smoking is the most effective way to limit progression, with less breathlessness, fewer exacerbations, slower loss of lung function and fewer deaths [Khan 2023]', uk: 0 },
        { t: 'Inhalers containing bronchodilators, which help widen the airways, may be offered for symptoms. [NHS]', full: 'Medicines offered for COPD symptoms may include inhalers containing medicines that help widen the airways (bronchodilators)' },
        { t: 'Regimens with an inhaled corticosteroid carry a higher risk of pneumonia than long-acting bronchodilators alone, and more oral thrush, mycobacterial and upper respiratory tract infections. [Quint 2023]', full: 'The major clinical benefit of inhaled corticosteroids (ICS) in COPD is a ~25% reduction in exacerbations in frequent or severe exacerbators, with no significant benefits in terms of lung function or mortality; ICS-containing regimens are associated with a higher risk of pneumonia vs. single or dual long-acting bronchodilator therapy, as well as a higher risk of oropharyngeal candidiasis, mycobacterial infections and upper respiratory tract infections' }],
        more: [
        'People with COPD may be given a rescue pack of antibiotics and steroids to keep at home for use if they have a chest infection [NHS]'] },
      { h: 'Oxygen at home', section: 'Management', rows: [29], pts: [
        { t: 'In severe COPD, long-term oxygen therapy is only recommended for patients with chronic severe hypoxaemia [Fu 2022]', uk: 0 }] },
      { h: 'What happens in a bad flare?', section: 'Management', rows: [11, 30, 32], pts: [
        { t: 'In a flare, airway inflammation may increase hyperinflation. This flattens and weakens the diaphragm, causing alveolar hypoventilation, impaired gas exchange and breathlessness. [Pintaudi 2024]', full: 'In an acute exacerbation of COPD, airway inflammation may increase expiratory flow resistance and dynamic hyperinflation, which flattens the diaphragm and reduces its strength, causing alveolar hypoventilation, impaired gas exchange and breathlessness' }],
        more: [
        { t: 'Flare-ups are periods when symptoms may worsen. Triggers can include chest infections, smoke, strong smells such as cleaning products, extreme weather and high pollen (more in the full wording). [NHS]', full: 'COPD flare-ups are periods when symptoms may worsen. Triggers can include chest infections, breathing in smoke or a strong smell such as cleaning products, hairspray or perfume, very hot, cold or windy weather, high pollen or high humidity' },
        { t: 'Non-invasive ventilation added to standard care for acute hypercapnic respiratory failure in a COPD exacerbation is associated with a 46% reduction in mortality and a 65% reduction in the need for intubation [Trethewey 2018]', uk: 0 }] },
      { h: 'Why can too much oxygen be dangerous?', section: 'Management', rows: [46, 47, 48, 49, 50, 51, 52], pts: [
        { t: 'Oxygen is still the treatment for low oxygen levels in the blood. It does not ease breathlessness in someone whose oxygen is not low. [Thille 2024]', full: 'Oxygen is a treatment for hypoxaemia, not breathlessness, and supplemental oxygen does not improve dyspnoea and breathlessness in patients who are not hypoxaemic', uk: 0 },
        { t: 'Low oxygen in part of the lung normally makes the blood vessels there constrict, which sends blood to lung that is ventilated (hypoxic pulmonary vasoconstriction). [Slobod 2022]', full: 'In normally functioning lungs, low oxygen in the alveoli or mixed venous blood makes local blood vessels constrict (hypoxic pulmonary vasoconstriction), which redirects blood flow towards ventilated lung and so reduces functional shunting' },
        { t: 'In COPD, extra oxygen can undo this. Air and blood no longer match up (V/Q mismatch) and carbon dioxide rises. Less hypoxic drive can also lower ventilation. [Pilcher 2020]', full: 'Oxygen therapy can raise arterial carbon dioxide in patients with COPD; proposed mechanisms include less hypoxic drive to breathe, which decreases ventilation, and release of hypoxic pulmonary vasoconstriction, which worsens ventilation-perfusion mismatch and increases alveolar dead space' },
        { t: 'Haemoglobin full of oxygen also carries less carbon dioxide. This is the Haldane effect. [Mallat 2025]', full: 'As haemoglobin becomes saturated with oxygen, it carries less carbon dioxide as a carbamino compound, because carbon dioxide has a greater affinity for deoxygenated than for oxygenated haemoglobin (the Haldane effect)' },
        { t: 'The Haldane effect raises carbon dioxide in the blood. In severe COPD, people cannot increase their breathing to bring it back to normal. [Vasileiadis 2019]', full: 'In hypercapnia induced by too much oxygen, one mechanism is the Haldane effect, which raises arterial carbon dioxide; patients with severe COPD cannot bring it back to normal because they are unable to increase their ventilation' }],
        more: [
        { t: 'The older view was that some people with COPD breathe only on hypoxic drive. Later studies did not confirm it. [Vasileiadis 2019]', full: 'The older view that patients with chronic COPD and hypercapnia breathe only on hypoxic drive, because their drive from carbon dioxide is blunted, was not confirmed by later studies, mainly in patients with COPD' },
        { t: 'In acute respiratory failure, a high carbon dioxide level lowers the ratio of bicarbonate to carbon dioxide, which leads to acidaemia. [Trethewey 2018]', full: 'In acute hypercapnic respiratory failure, including in an acute exacerbation of COPD, a high carbon dioxide level lowers the ratio of bicarbonate to arterial carbon dioxide, leading to acidaemia' }] }
    ],
    remember: [
      'Airflow limitation is the hallmark of COPD, but the main symptom is breathlessness.',
      'Symptoms usually start gradually and get worse over time. In advanced COPD, breathlessness may be constant.',
      'Inhalers containing bronchodilators, which help widen the airways, may be offered for symptoms.'
    ],
    predict: { q: 'Someone with COPD is given too much oxygen and their carbon dioxide rises. Is losing their hypoxic drive the whole reason?', opts: ['No, blood flow in the lungs and haemoglobin matter too', 'Yes, low oxygen is the only thing that makes them breathe', 'No, extra oxygen never affects breathing'], a: 0, step: 6, why: 'Less hypoxic drive can lower ventilation, but it is only one of the proposed mechanisms. Extra oxygen also worsens ventilation-perfusion mismatch and makes haemoglobin carry less carbon dioxide.', rows: [46, 48, 50] },
    explain: { q: 'Why does COPD make someone breathless?', check: ['Air is hard to push out: airway resistance is raised, and in emphysema the lungs have lost elastic recoil', 'There is not enough time to empty before the next breath, so air is trapped (hyperinflation)', 'With more air left in the lungs, each breath in takes more effort', 'Hyperinflation also puts the diaphragm at a mechanical disadvantage'], rows: [6, 7, 43, 44, 45], full: 'In COPD it is hard to push air out, so the lungs have not emptied before the next breath starts. Trapped air builds up. Breathing in from already full lungs takes more effort, with the diaphragm at a mechanical disadvantage.', step: 0 },
    sources: [
      { t: 'Rodrigues SdO, da Cunha CMC, Soares GMV et al. Mechanisms, Pathophysiology and Currently Proposed Treatments of Chronic Obstructive Pulmonary Disease. Pharmaceuticals. 2021. https://doi.org/10.3390/ph14100979. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ph14100979' },
      { t: 'D\'Cruz RF, Wilkins D, Jolley CJ. Exercise‐induced dynamic hyperinflation in chronic obstructive pulmonary disease. Experimental Physiology. 2026. https://doi.org/10.1113/EP091459. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1113/EP091459' },
      { t: 'Chronic obstructive pulmonary disease (COPD), www.nhs.uk (updated 2026-11-02). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/' },
      { t: 'Fu Y, Chapman EJ, Boland AC et al. Evidence-based management approaches for patients with severe chronic obstructive pulmonary disease (COPD): A practice review. Palliative Medicine. 2022. https://doi.org/10.1177/02692163221079697. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1177/02692163221079697' },
      { t: 'Khan KS, Jawaid S, Memon UA et al. Management of Chronic Obstructive Pulmonary Disease (COPD) Exacerbations in Hospitalized Patients From Admission to Discharge: A Comprehensive Review of Therapeutic Interventions. Cureus. 2023. https://doi.org/10.7759/cureus.43694. Licensed under CC BY 3.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.43694' },
      { t: 'Quint JK, Ariel A, Barnes PJ. Rational use of inhaled corticosteroids for the treatment of COPD. NPJ Primary Care Respiratory Medicine. 2023. https://doi.org/10.1038/s41533-023-00347-6. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41533-023-00347-6' },
      { t: 'Pintaudi G, Cutuli SL, Rosà T et al. High-Flow Nasal Oxygen in Patients with Acute Hypercapnic Respiratory Failure: A Narrative Review of the Physiological Rationale and Clinical Evidence. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13216350. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13216350' },
      { t: 'Trethewey SP, Edgar RG, Turner AM et al. Ward-Based Non-Invasive Ventilation in Acute Exacerbations of COPD: A Narrative Review of Current Practice and Outcomes in the UK. Healthcare. 2018. https://doi.org/10.3390/healthcare6040145. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/healthcare6040145' },
      { t: 'Thille AW, Balen F, Carteaux G et al. Oxygen therapy and noninvasive respiratory supports in acute hypoxemic respiratory failure: a narrative review. Annals of Intensive Care. 2024. https://doi.org/10.1186/s13613-024-01389-w. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13613-024-01389-w' },
      { t: 'Slobod D, Damia A, Leali M et al. Pathophysiology and Clinical Meaning of Ventilation-Perfusion Mismatch in the Acute Respiratory Distress Syndrome. Biology. 2022. https://doi.org/10.3390/biology12010067. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/biology12010067' },
      { t: 'Pilcher J, Thayabaran D, Ebmeier S et al. The effect of 50% oxygen on PtCO 2 in patients with stable COPD, bronchiectasis, and neuromuscular disease or kyphoscoliosis: randomised cross-over trials. BMC Pulmonary Medicine. 2020. https://doi.org/10.1186/s12890-020-1132-z. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s12890-020-1132-z' },
      { t: 'Mallat J, Jozwiak M, Orozco N et al. Use of CO 2 -derived variables in critically ill patients. Annals of Intensive Care. 2025. https://doi.org/10.1186/s13613-025-01569-2. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13613-025-01569-2' },
      { t: 'Vasileiadis I, Alevrakis E, Ampelioti S et al. Acid-Base Disturbances in Patients with Asthma: A Literature Review and Comments on Their Pathophysiology. Journal of Clinical Medicine. 2019. https://doi.org/10.3390/jcm8040563. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm8040563' }
    ],
    must: ['Treating a flare-up in hospital, including oxygen targets', 'Which inhalers are used, and when an inhaled steroid is added', 'Treating COPD with asthma, and ventilation in a flare-up'],
    gaps: [
      { t: 'The oxygen saturation target in a flare' },
      { t: 'The oxygen level that qualifies for oxygen at home' },
      { t: 'Which long-acting inhalers to start with' },
      { t: 'Pulmonary rehabilitation' },
      { t: 'Spirometry values used for diagnosis' },
      { t: 'The spirometry pattern that shows airflow obstruction' },
      { t: 'Bronchodilators and antibiotics in a flare' }
    ]
  },
  // built:COPD:end
  // built:Asthma:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Asthma': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers why airways narrow, testing, inhaler plans, signs of a dangerous attack, trapped air, emergency treatment and ventilation. The gaps list what the agreed statements leave out.',
    idea: 'Asthma is an inflammatory disease of the airways that may result from exposure to allergens or other irritants. The airways tighten, causing wheeze and shortness of breath.',
    steps: [
      { h: 'What narrows the airway?', section: 'Presentation', rows: [4, 6, 7, 8, 9, 10, 11, 29], pts: [
        { t: 'Variable airflow limitation comes from bronchoconstriction, airway oedema, mucus secretion, hyper-responsiveness and remodelling together. In some patients it may become persistent or fixed. [Hough 2020]', full: 'In asthma, variable airflow limitation is due to bronchoconstriction, airway oedema, mucus secretion, airway hyper-responsiveness and airway remodelling in combination. In a subset of patients it may progress to persistent airflow limitation or fixed airway obstruction' },
        'The main symptoms of asthma are problems with breathing, such as wheezing, coughing, shortness of breath and chest tightness [NHS]',
        'In people with asthma, allergies, exercise, smoke, cold air or infections are examples of things that can trigger symptoms [NHS]',
        'Asthma symptoms can range from mild to severe, usually come and go, and may be worse at night and early in the morning [NHS]',
        'Workplace exposures, such as breathing in certain chemicals, can also cause asthma [NHS]'],
        more: [
        'In type 2 asthma, interleukin-5 is the key cytokine in the differentiation, maturation and survival of eosinophils [Maniscalco 2023]',
        'Four subgroups of adults with asthma were identified: eosinophilic, neutrophilic, mixed granulocytic with both sputum eosinophils and neutrophils, and paucigranulocytic with neither [Hough 2020]',
        { t: 'Asthma may be more likely with allergies such as eczema or hay fever, relatives with asthma or allergies, premature birth, childhood smoke exposure or being overweight (more in the full wording). [NHS]', full: 'Asthma may be more likely in people who have allergies such as eczema, hay fever or food allergies, have relatives with asthma, hay fever, eczema or allergies, were born prematurely or at low birth weight, had childhood exposure to high air pollution or cigarette smoke, had childhood illnesses affecting breathing such as bronchiolitis or croup, or are overweight' }] },
      { h: 'How do you prove it?', section: 'Investigations', rows: [13, 26, 27, 28], pts: [
        { t: 'Tests may include a simple breathing test, sometimes a blood test, and a peak flow meter to use at home for a few weeks. [NHS]', full: 'To check for signs of asthma, you may need a simple breathing test and sometimes a blood test. You may also be given a handheld peak flow meter to use at home for a few weeks to check how well your lungs work' },
        { t: 'FeNO testing has a greater role in confirming than in excluding asthma. Its specificity is higher than its sensitivity, especially early in the disease. [Maniscalco 2023]', full: 'Fractional exhaled nitric oxide (FeNO) testing for asthma suggests a greater role in confirming than in excluding the diagnosis, because specificity is higher than sensitivity, especially early in the disease, when spirometric changes in reversibility have not yet appeared', uk: 0 }],
        more: [
        { t: 'FeNO is used with history, spirometry and other biomarkers to support the diagnosis, predict response to inhaled corticosteroids and find the best dose (more in the full wording). [Maniscalco 2023]', full: 'In asthma, FeNO has been used with clinical history, spirometry and other biomarkers to support the diagnosis, as a surrogate marker of airway eosinophilic inflammation, to predict response to inhaled corticosteroids and to establish the optimal dose for asthma control', uk: 0 },
        { t: 'Cough variant asthma shows as a dry cough without wheeze or breathlessness. Key criteria are a positive bronchial provocation test and bronchodilators preventing the cough. [Maniscalco 2023]', full: 'Cough variant asthma, an atypical asthma phenotype with airway hyperresponsiveness and chronic eosinophilic inflammation, shows itself as a non-productive cough without wheezing or shortness of breath; the most important diagnostic criteria are a positive bronchial provocation test and bronchodilator therapy preventing the cough' }] },
      { h: 'Which inhaler?', section: 'Management', rows: [15, 16, 17, 18, 23, 24, 49, 52], pts: [
        { t: 'Options are an anti-inflammatory reliever (AIR) for symptoms only, one maintenance and reliever (MART) inhaler, or a daily preventer plus a blue reliever. A blue reliever should not be given on its own. [NHS]', full: 'Depending on symptom severity, people with asthma may be offered an anti-inflammatory reliever (AIR) inhaler for symptoms only, a maintenance and reliever therapy (MART) inhaler for daily prevention and symptom relief, or two separate inhalers: a daily preventer and a blue reliever for symptoms. A blue reliever should not be given on its own' },
        { t: 'Inhaled corticosteroids are the mainstay of asthma medicines: they suppress eosinophilic inflammation, with fewer symptoms, attacks and asthma deaths [Couillard 2020]', uk: 0 },
        'If inhalers fail to stop asthma symptoms, the care team may recommend a stronger inhaler or tablets that make breathing easier, such as montelukast [NHS]',
        'Montelukast can cause neuropsychiatric effects, including irritability, agitation, nightmares, depression, anxiety, hallucinations, sleep problems, and suicidal thoughts and attempts [Altaş 2023]',
        'People with asthma should have check-ups at least yearly to see how well treatment works, including checking inhaler use and whether the asthma action plan is up to date [NHS]',
        { t: 'The care team explains medicines, monitoring, avoiding triggers and what to do if symptoms worsen. These go in an action plan to take to every appointment. [NHS]', full: 'The asthma care team explains when and how to use medicines, how to monitor asthma, ways to avoid triggers and reduce symptoms, and what to do if symptoms worsen. These go in an action plan, provided in print, digitally or both, to take to every asthma appointment' }],
        more: [
        'Asthma is often lifelong, although asthma in young children sometimes goes away by the time they are teenagers or adults [NHS]',
        { t: 'In pregnancy, managing asthma is important for the health of mother and baby. Tell the doctor or midwife. [NHS]', full: 'If you are pregnant and have asthma, tell your doctor or midwife. Managing asthma during pregnancy is important for keeping you and your baby well' }] },
      { h: 'Quiet chest, normal gas: better?', section: 'Presentation', rows: [21, 43, 45, 47], pts: [
        'During an asthma attack, call 999 if the person starts to feel worse at any time, does not feel better after taking the maximum reliever dose, or has no asthma inhaler [NHS]',
        'In a severe asthma exacerbation (life-threatening, requiring emergency management, or both) a normal or a raised carbon dioxide level is a criterion of severity [Le 2019]',
        { t: 'Signs of imminent respiratory arrest include paradoxical thoraco-abdominal movement, a silent chest without wheeze, and bradycardia (more in the full wording). [Kostakou 2019]', full: 'In an asthma exacerbation, signs of an imminent respiratory arrest that are crucial to identify include paradoxical thoraco-abdominal movement, a silent chest with absence of wheeze, and bradycardia, while the absence of pulsus paradoxus might imply muscle fatigue' },
        { t: 'In acute severe asthma, it is imperative to look for pneumothorax, pneumomediastinum and pneumonia, which might worsen the exacerbation and need their own treatment. [Kostakou 2019]', full: 'When examining a patient with acute severe asthma, it is imperative to diagnose any condition that might worsen the exacerbation and needs its own treatment: pneumothorax, pneumomediastinum and pneumonia', uk: 0 }] },
      { h: 'Treating a severe attack', section: 'Management', rows: [32, 33, 37, 38, 39, 40, 56], pts: [
        { t: 'In acute asthma exacerbations, repeated or continuous short-acting beta-2-agonist treatment is considered the cornerstone of therapy [Gayen 2024]', uk: 0 },
        { t: 'In adults with moderate-to-severe exacerbations, ipratropium with a short-acting beta-2-agonist is recommended in the emergency department, and is associated with fewer hospitalisations. [Gayen 2024]', full: 'In adults with moderate-to-severe asthma exacerbations, ipratropium with a short-acting beta-2-agonist in the emergency department is recommended and is associated with fewer hospitalisations', uk: 0 },
        { t: 'Main indications for invasive ventilation are respiratory arrest, extreme respiratory muscle fatigue and encephalopathy, often showing as worsening respiratory acidosis or progressive fatigue. [Gayen 2024]', full: 'The primary indications for invasive mechanical ventilation in severe asthma exacerbations are respiratory arrest, extreme respiratory muscle fatigue and encephalopathy, often showing as worsening respiratory acidosis and/or progressive respiratory fatigue', uk: 0 },
        { t: 'Oral corticosteroids have been the standard of care for acute exacerbations for decades. They reduce the risk of relapse, the need for short-acting beta-2 agonists and hospital admissions. [Stâncoi 2026]', full: 'Oral corticosteroids have been the standard of care for acute asthma exacerbations for several decades; systematic reviews confirm they reduce the risk of relapse, the need for short-acting beta-2 agonists and the rate of hospital admission in the acute phase', uk: 0 }],
        more: [
        { t: 'High-dose beta-2-agonist therapy can cause a type B lactic acidosis that does not indicate tissue hypoperfusion, though it is important to rule hypoperfusion out first. [Gayen 2024]', full: 'High-dose beta-2-agonist therapy, used in acute asthma, can cause a type B lactic acidosis that does not indicate tissue hypoperfusion, though it is important to rule hypoperfusion out first', uk: 0 },
        { t: 'Non-invasive ventilation reduces invasive ventilation and mortality in COPD exacerbations with respiratory failure, but similarly robust evidence does not exist for acute asthma. [Gayen 2024]', full: 'Non-invasive ventilation has been shown to reduce invasive ventilation and mortality in respiratory failure from COPD exacerbations, but similarly robust evidence does not exist for acute asthma exacerbations', uk: 0 },
        'Life-threatening complications of traditional ventilation strategies in asthma exacerbations include systemic hypotension from hyperinflation, air trapping and pneumothoraces [Gayen 2024]'] },
      { h: 'What does trapped air do?', section: 'Pathophysiology', rows: [30, 31], pts: [
        { t: 'In an acute exacerbation, limited expiratory flow is thought to compromise alveolar emptying and trap air. This raises end-expiratory lung volume and lowers inspiratory capacity. [Gayen 2024]', full: 'Dynamic hyperinflation in an acute asthma exacerbation is thought to be due to expiratory flow limitation, which compromises alveolar emptying and traps air, raising end-expiratory lung volume and decreasing inspiratory capacity' },
        { t: 'These large lung volumes can reduce blood flow in thoracic vessels. This can lower cardiac output, raise pulmonary vascular resistance and even cause pulsus paradoxus (more in the full wording). [Gayen 2024]', full: 'In an acute asthma exacerbation, the large lung volumes of dynamic hyperinflation can reduce blood flow in thoracic vessels, which can lower left ventricular preload and afterload and cardiac output, raise pulmonary vascular resistance and even cause pulsus paradoxus in unassisted breathing' }] }
    ],
    remember: [
      'In a severe asthma exacerbation, a normal or a raised carbon dioxide level is a criterion of severity.',
      'A silent chest with absence of wheeze is a sign of imminent respiratory arrest.',
      'A blue reliever inhaler should not be given on its own for asthma.'
    ],
    predict: { q: 'In a severe asthma attack, the carbon dioxide level comes back normal. Is that reassuring?', opts: ['No, a normal level is a sign of severity', 'Yes, gas exchange is fine', 'Yes, only a raised level matters'], a: 0, step: 3, why: 'In a severe asthma exacerbation, a normal or a raised carbon dioxide level is a criterion of severity.', rows: [45] },
    explain: { q: 'Which findings in an asthma attack look better than they are?', check: ['A normal carbon dioxide level is a criterion of severity', 'A silent chest without wheeze signals imminent respiratory arrest', 'Absent pulsus paradoxus might imply muscle fatigue'], rows: [43, 45] },
    sources: [
      { t: 'Hough KP, Curtiss ML, Blain TJ et al. Airway Remodeling in Asthma. Frontiers in Medicine. 2020. https://doi.org/10.3389/fmed.2020.00191. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fmed.2020.00191' },
      { t: 'Asthma, www.nhs.uk (updated 2025-04-07). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/asthma/' },
      { t: 'Maniscalco M, Fuschillo S, Mormile I et al. Exhaled Nitric Oxide as Biomarker of Type 2 Diseases. Cells. 2023. https://doi.org/10.3390/cells12212518. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/cells12212518' },
      { t: 'Couillard S, Connolly C, Borg C et al. Asthma in pregnancy: An update. Obstetric Medicine. 2020. https://doi.org/10.1177/1753495X20965072. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1177/1753495X20965072' },
      { t: 'Altaş U, Altaş ZM, Öz F et al. Evaluation of Neuropsychiatric Effects of Montelukast–Levocetirizine Combination Therapy in Children with Asthma and Allergic Rhinitis. Children. 2023. https://doi.org/10.3390/children10081301. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/children10081301' },
      { t: 'Le Conte P, Terzi N, Mortamet G et al. Management of severe asthma exacerbation: guidelines from the Société Française de Médecine d’Urgence, the Société de Réanimation de Langue Française and the French Group for Pediatric Intensive Care and Emergencies. Annals of Intensive Care. 2019. https://doi.org/10.1186/s13613-019-0584-x. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13613-019-0584-x' },
      { t: 'Kostakou E, Kaniaris E, Filiou E et al. Acute Severe Asthma in Adolescent and Adult Patients: Current Perspectives on Assessment and Management. Journal of Clinical Medicine. 2019. https://doi.org/10.3390/jcm8091283. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm8091283' },
      { t: 'Gayen S, Dachert S, Lashari BH et al. Critical Care Management of Severe Asthma Exacerbations. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13030859. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13030859' },
      { t: 'Stâncoi AA, Pallag A, Burlou-Nagy (Fati) C et al. Glucocorticoids in the Management of Bronchial Asthma: From Pathophysiology to Precision Medicine. Biomedicines. 2026. https://doi.org/10.3390/biomedicines14102181. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/biomedicines14102181' }
    ],
    must: ['Grading an attack, including the life-threatening signs', 'Treating an acute attack in hospital', 'Which reliever inhaler is used, and when'],
    gaps: [
      { t: 'Peak flow cut-offs for severe and life-threatening attacks' },
      { t: 'When to give steroids and magnesium in an attack' },
      { t: 'Inhaler steps and doses' },
      { t: 'Biologic medicines' },
      { t: 'Why a reliever should not be used alone' }
    ]
  },
  // built:Asthma:end
  // built:Aortic stenosis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Aortic stenosis': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers how the valve calcifies, what pressure does to the ventricle, hidden symptoms, echocardiography, why medicines do not slow it, and valve replacement. The gaps list what the agreed statements leave out.',
    idea: 'In aortic stenosis, calcification restricts leaflet movement, makes the valve area smaller and obstructs flow. The left ventricle works under pressure overload, which in the long term can eventually lead to heart failure.',
    steps: [
      { h: 'What stiffens the valve?', section: 'Pathophysiology', rows: [5, 9, 11, 13, 14, 15, 16], pts: [
        { t: 'Calcification is an active process. Damage to the valve lining, lipid build-up and inflammation activate bone-forming cells, leading to fibrosis, thickening and severe calcification (more in the full wording). [Manzo 2023]', full: 'Degenerative calcific aortic stenosis is an active process: disruption of the aortic valve lining with endothelial dysfunction, lipid build-up and infiltration of lymphocytes and macrophages, which release pro-inflammatory molecules, recruit fibroblasts and activate osteoblasts, leading to valve fibrosis and progressive thickening that over time evolve into severe valve calcification' },
        'In calcific aortic stenosis, whether the underlying valve is tricuspid or bicuspid depends on age, as bicuspid valves are much more frequent in younger patients [Manzo 2023]',
        'Old age, male sex, diabetes, coronary artery disease, chronic kidney disease, high blood pressure, high cholesterol and smoking are known to increase the risk of aortic valve calcification [Zebhi 2021]'],
        more: [
        'In aortic stenosis, calcification along the edges of the cusps leading to commissural fusion, with a triangular systolic orifice, suggests rheumatic heart disease as the cause [Manzo 2023]',
        'Plasma lipoprotein (a) is an independent risk factor for aortic stenosis, identified through genome-wide association studies [Zebhi 2021]',
        'Congenital aortic stenosis is rarely diagnosed in adults, as it is usually discovered in newborns or at a young age [Manzo 2023]',
        'Aortic stenosis is the most frequent valvular heart disease worldwide, expected to increase in prevalence due to the ageing population [Manzo 2023]'] },
      { h: 'Why is thick muscle a bad bargain?', section: 'Pathophysiology', rows: [19, 21, 22, 69, 74, 76, 77], pts: [
        { t: 'Pressure overload thickens the heart muscle, which helps early on but raises oxygen demand without enough extra capillaries. Muscle cells die, fibrosis follows and contraction declines (more in the full wording). [Manzo 2023]', full: 'In severe aortic stenosis, chronic pressure overload raises left ventricular wall stress and causes cardiomyocyte hypertrophy, which helps early on but increases myocardial oxygen demand without a matching increase in the coronary capillary network; this progressively leads to heart muscle cell degeneration, death and fibrosis, and when wall stress exceeds the compensating mechanism, left ventricular contractile function declines' },
        'Cardiac damage in aortic stenosis is not limited to the aortic valve: it affects the whole cardiovascular system and can significantly alter the other heart chambers [Manzo 2023]'],
        more: [
        'In aortic stenosis, pressure overload in the left ventricle can lead to hypertrophy when left untreated, and long-term pressure overload can eventually lead to systolic failure and congestive heart failure [Zebhi 2021]',
        'In severe aortic stenosis managed conservatively increasing peak velocity was associated with an incrementally higher risk of aortic valve-related death or heart failure hospitalisation [Manzo 2023]',
        'In aortic stenosis, reduced global longitudinal strain is the earliest change seen [Manzo 2023]',
        'Possible complications of heart valve disease include heart failure, atrial fibrillation, stroke and endocarditis [NHS]',
        { t: 'Good dental hygiene and regular dental cleaning likely play an important role in preventing infective endocarditis and should be emphasised [Rwebembera 2022]', uk: 0 }] },
      { h: 'No symptoms, or no stairs?', section: 'Presentation', rows: [24, 25, 26, 27, 73], bridge: 'Symptoms matter here, but people with severe aortic stenosis often limit what they do to avoid them.', pts: [
        'Patients with severe aortic stenosis can experience a heart murmur, chest pain, shortness of breath, tiredness and fainting (syncope) [Zebhi 2021]',
        'People with severe aortic stenosis often limit their daily activities to avoid symptoms such as breathlessness, so they can be mistakenly classed as having no symptoms [Manzo 2023]',
        'Some people with heart valve disease have no symptoms, and it is sometimes found by chance when a doctor hears an unusual sound (a heart murmur) when listening to the chest [NHS]',
        { t: 'AS can cause gut, skin and mucosal bleeding, partly via acquired von Willebrand syndrome (Heyde’s) from turbulent flow, often relieved after valve replacement. [Zebhi 2021]', full: 'Aortic stenosis can lead to gastrointestinal, skin and mucosal bleeding, partly due to acquired von Willebrand syndrome (Heyde\'s syndrome), which stems from turbulent flow and is often relieved once the valve is replaced' }],
        more: [
        { t: 'Valve disease can cause dyspnoea, tiredness or weakness, dizziness, palpitations (sudden irregular or faster beats), ankle/foot swelling, chest pain/discomfort. [NHS]', full: 'Symptoms of heart valve disease can include shortness of breath, feeling tired or weak, feeling dizzy, heart palpitations (suddenly feeling the heart beat irregularly or faster than usual), swollen ankles and feet, and chest pain or discomfort' }] },
      { h: 'How tight is it?', section: 'Investigations', rows: [28, 29, 30, 31, 32, 33, 35, 40, 46, 48, 49, 50], pts: [
        { t: 'Echocardiography is the most important diagnostic tool in assessing aortic stenosis [Manzo 2023]', uk: 0 },
        'Aortic stenosis severity can be assessed from the flow velocity through the valve, the valve opening area and the pressure gradient across the valve [Zebhi 2021]',
        { t: 'The first measurement to make when looking for aortic stenosis is the aortic jet velocity, measured with continuous-wave Doppler [Manzo 2023]', uk: 0 },
        { t: 'In the echocardiographic assessment of aortic stenosis severity, multiple acoustic windows should always be used to determine the highest velocity [Manzo 2023]', uk: 0 },
        'The criteria for grading aortic stenosis are not always consistent, and the proportion of patients with discordant measurements is not negligible [Manzo 2023]'],
        more: [
        { t: 'Start the AS echo with parasternal long- and short-axis views of the valve to see cusp count, motion, thickness and calcification and find the cause. [Manzo 2023]', full: 'Echocardiography in aortic stenosis begins by looking at the valve in parasternal long- and short-axis views to identify the number, movement, thickness and calcification of the cusps and to find the cause', uk: 0 },
        { t: 'The mean gradient should always be measured. It averages the whole of systole and correlates better with the peak-to-peak gradient at catheterisation. [Manzo 2023]', full: 'In aortic stenosis, the mean gradient across the valve should always be measured; the average gradient during the whole of systole and has been shown to correlate better with the peak-to-peak gradient obtained at cardiac catheterisation', uk: 0 },
        'Calcific aortic stenosis can also be assessed by computed tomography, which gives a high-resolution assessment of calcification and accurate measurement of leaflet anatomy and annulus geometry [Zebhi 2021]',
        { t: 'In aortic stenosis, cardiac catheterisation is used in rare cases where Doppler echocardiography measurements disagree, to measure pressure directly [Zebhi 2021]', uk: 0 },
        { t: 'In AS, colour and pulsed-wave Doppler plus LV outflow tract and ascending aorta anatomy distinguish valvular, supravalvular and subvalvular obstruction. [Manzo 2023]', full: 'In aortic stenosis, colour Doppler and pulsed-wave Doppler, together with anatomical evaluation of the left ventricular outflow tract and the ascending aorta, allow valvular, supravalvular and subvalvular obstruction to be told apart' },
        { t: 'Dynamic subvalvular obstruction often linked to HCM varies in severity during the cardiac cycle and prevails mid-to-late systole with a late velocity peak. [Manzo 2023]', full: 'Dynamic subvalvular obstruction, often linked to hypertrophic cardiomyopathy, changes in severity during the cardiac cycle and prevails in mid-to-late systole, with a late peak in the velocity curve' },
        { t: 'Heart valve disease tests may include heart ultrasound (echocardiogram), chest X-ray and ECG, with sensors on the chest to check the heart. [NHS]', full: 'Tests for heart valve disease may include an ultrasound scan of the heart (echocardiogram), an X-ray of the chest and an electrocardiogram (ECG), where sensors are put on the chest to check the heart' }] },
      { h: 'Check-ups and medicines', section: 'Management', rows: [51, 52, 54], pts: [
        { t: 'In aortic valve calcification, LDL suppression or lipid-lowering therapy with statins does not slow the progression of disease, even when given at early stages of calcification [Zebhi 2021]', uk: 0 },
        'People with mild heart valve disease and no symptoms may not need treatment, and usually have regular check-ups to see if the condition is getting worse [NHS]'],
        more: [
        { t: 'In calcific aortic stenosis, medicines have not been shown to slow the progression of the disease or to reverse the calcification process [Zebhi 2021]', uk: 0 }] },
      { h: 'Replacing the valve', section: 'Management', rows: [53, 56, 57, 58, 61, 65, 66, 67, 70, 71, 78], pts: [
        { t: 'In symptomatic severe aortic stenosis, valve replacement is advocated. Once the valve is classified as severe, the timing depends on the development of symptoms. [Zebhi 2021]', full: 'In symptomatic severe aortic stenosis, for which ACC and AHA guidelines advocate aortic valve replacement, the timing of intervention depends on the development of clinical symptoms once the valve is classified as severe', uk: 0 },
        { t: 'At late stages of calcific aortic stenosis the only effective treatment is valve repair or replacement, as no therapies can manage the progression of calcification [Zebhi 2021]', uk: 0 },
        { t: 'Balloon valvuloplasty does not give long-term improvement, as the valve can narrow again. It is a bridge to replacement for high-risk patients needing urgent intervention. [Zebhi 2021]', full: 'Balloon aortic valvuloplasty in adults with aortic stenosis does not provide long-term improvement, as the valve can narrow again, so it is a temporary option and a bridge to SAVR or TAVR for high-risk patients needing urgent intervention', uk: 0 }],
        more: [
        { t: 'Balloon aortic valvuloplasty dilates the narrowed native opening by passing a balloon up the femoral artery and inflating it at the stenosed valve. [Zebhi 2021]', full: 'Balloon aortic valvuloplasty is a catheter-based technique that dilates the native valve\'s narrowed opening by delivering and inflating a balloon at the site of the stenosed valve through the femoral artery', uk: 0 },
        { t: 'Frequent complications of TAVR include malpositioning, coronary obstruction, paravalvular leak, thrombosis and conduction abnormalities (more in the full wording). [Zebhi 2021]', full: 'Some of the most frequent complications of TAVR procedures are valve malpositioning, coronary obstruction, paravalvular leak, leaflet damage from crimping, thrombosis, conduction abnormalities and prosthesis-patient mismatch' },
        { t: 'Conduction abnormalities after TAVR can be caused by tissue damage as the valve is deployed. Balloon-expandable valves generally need pacemakers less often than self-expanding ones. [Zebhi 2021]', full: 'Conduction abnormalities after TAVR for aortic stenosis can be caused by tissue damage during valve deployment, and balloon-expandable valves generally need pacemakers less often than self-expanding valves' },
        { t: 'In rheumatic heart disease affecting the aortic valve surgical aortic valve replacement is still the first choice, because of less valve calcification in most cases, younger patients and limited evidence for TAVR [Rwebembera 2022]', uk: 0 },
        { t: 'Balloon aortic valvuloplasty is also used as a palliative option in terminal patients with under a year to live, often in the hospice population, to improve quality of life in the short term [Zebhi 2021]', uk: 0 }],
        table: { cap: 'Two ways to replace the valve', head: ['', 'Surgical (SAVR)', 'Transcatheter (TAVR)'], rows: [
          ['What it does', 'Improves symptoms and survival', 'A stented valve is delivered through a catheter and expanded in the native valve'],
          ['Who', 'First choice when rheumatic heart disease affects the aortic valve', 'First for older patients who were inoperable or at high surgical risk, now common practice for lower-risk patients'],
          ['Watch for', 'Thrombosis with mechanical valves, and calcification of bioprosthetic valves', 'Paravalvular leak and conduction abnormalities']], src: 'Zebhi 2021; Rwebembera 2022', rule: 'TAVR is the less invasive one: the new valve goes in through a catheter.', uk: 0 } }
    ],
    remember: [
      'People with severe aortic stenosis often cut back on daily activity to avoid symptoms such as breathlessness and can appear symptom-free.',
      { t: 'Medicines have not been shown to slow the progression of calcific aortic stenosis.', uk: 0 },
      { t: 'In symptomatic severe aortic stenosis, valve replacement is advocated.', uk: 0 }
    ],
    predict: { q: 'Severe aortic stenosis, and they say they have no symptoms. What should you wonder?', opts: ['Have they cut down what they do?', 'Is the echocardiogram wrong?', 'Has the valve got better?'], a: 0, step: 2, why: 'People with severe aortic stenosis often limit their daily activities to avoid symptoms such as breathlessness, so they can be mistakenly classed as having no symptoms.', rows: [27] },
    explain: { q: 'Why check carefully when someone with severe aortic stenosis reports no symptoms?', check: ['People often limit daily activities to avoid symptoms', 'They can be mistakenly classed as having no symptoms'], rows: [27] },
    sources: [
      { t: 'Manzo R, Ilardi F, Nappa D et al. Echocardiographic Evaluation of Aortic Stenosis: A Comprehensive Review. Diagnostics. 2023. https://doi.org/10.3390/diagnostics13152527. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/diagnostics13152527' },
      { t: 'Zebhi B, Lazkani M, Bark D. Calcific Aortic Stenosis—A Review on Acquired Mechanisms of the Disease and Treatments. Frontiers in Cardiovascular Medicine. 2021. https://doi.org/10.3389/fcvm.2021.734175. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fcvm.2021.734175' },
      { t: 'Heart valve disease, www.nhs.uk (updated 2025-01-22). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/heart-valve-disease/' },
      { t: 'Rwebembera J, Nascimento BR, Minja NW et al. Recent Advances in the Rheumatic Fever and Rheumatic Heart Disease Continuum. Pathogens. 2022. https://doi.org/10.3390/pathogens11020179. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/pathogens11020179' }
    ],
    must: ['When someone with symptoms is referred for a new valve', 'Who should not have an exercise test', 'When to get urgent help', 'Which echo measurements are needed, and when a stress echo is used'],
    gaps: [
      { t: 'The echo numbers for mild, moderate and severe' },
      { t: 'Low-flow, low-gradient disease' },
      { t: 'The murmur, pulse and second heart sound' },
      { t: 'Testing someone who says they have no symptoms, and who should not have an exercise test' },
      { t: 'When to get urgent help' },
      { t: 'Blood thinners after a new valve, and how long each type lasts' }
    ]
  },
  // built:Aortic stenosis:end
  // built:Aortic dissection:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Aortic dissection': {
    shape: 'emergency',
    status: 'Written by AI from the agreed open-source statements. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers the tear, anatomical types, risk factors, presentation and limitations of tests. The gaps list topics outside the agreed statements.',
    idea: 'Blood entering the media through an intimal tear creates a flap that divides the vessel into true and false lumens. Stanford classification depends on whether the ascending aorta is involved.',
    steps: [
      { h: 'Where the tear leads', section: 'Pathophysiology', rows: [2, 19], pts: [
        'Aortic dissection is a lethal condition in which an intimal tear is followed by bleeding within the aortic wall and separation of its layers into a full dissection [Yuan 2022]',
        'In acute aortic dissection, a tear in the intima allows blood to enter the media, creating an intimal flap that divides the original vessel into true and false lumens [Yuan 2022]'] },
      { h: 'How the types differ', section: 'Pathophysiology', rows: [3, 4], bridge: 'The location of the dissection helps classify it.', pts: [
        { t: 'Dissection can be classified by anatomy or onset. The commonest anatomical systems are DeBakey (where the tear starts) and Stanford (ascending aorta involved or not). [Yuan 2022]', full: 'Aortic dissection can be classified in different ways by anatomy and symptom onset. The two most frequent anatomical classifications are DeBakey, based on the site of origin of the intimal tear, and Stanford, based on whether the ascending aorta is involved' },
        { t: 'Types depend on site and/or tear origin and extent. Stanford A (DeBakey I/II) involves ascending aorta; B (IIIa/IIIb) descending thoracic and abdominal aorta. [Yuan 2022]', full: 'Aortic dissection is classified clinically by the location of the dissection and/or the origin of the intimal tear and the extent of the dissection. Stanford type A (DeBakey types I and II) involves the ascending aorta, while Stanford type B (DeBakey IIIa and IIIb) involves the descending thoracic and abdominal aorta' }],
        table: { cap: 'Two Stanford types', head: ['Type', 'Distribution', 'DeBakey'], rows: [
          ['A', 'Involves the ascending aorta', 'I and II'],
          ['B', 'Involves the descending thoracic and abdominal aorta', 'IIIa and IIIb']], src: 'Yuan 2022', rule: 'Ascending aortic involvement identifies Stanford type A.' } },
      { h: 'Who is at higher risk', section: 'Pathophysiology', rows: [6, 8, 29], bridge: 'In pregnancy, inherited aortic disease such as Marfan syndrome is the biggest risk factor.', pts: [
        'Syndromic heritable thoracic aortic diseases such as Marfan syndrome are the most significant risk factor for pregnancy-associated acute aortic dissection [Zhou 2022]',
        { t: 'Pregnancy brings haemodynamic and rapid hormonal changes, raising thoracic aortic aneurysm/dissection risk. Genetic/environmental wall damage also raises risk. [Zhou 2022]', full: 'Pregnancy leads to haemodynamic changes and rapid hormonal alterations and is a risk factor for thoracic aortic aneurysms and dissections (TAD). Identified genetic variants and environmental conditions that disrupt aortic wall integrity also increase TAD risk' },
        'Bicuspid aortic valve is a well-known risk factor for dilatation of the ascending aorta and aortic root, aneurysm formation, and aortic dissection or rupture [Yuan 2022]'] },
      { h: 'How it can present', section: 'Presentation', rows: [9, 10, 13], pts: [
        'The presentation of aortic dissection can vary with age, comorbidities and complexities. The classic presentation is severe, tearing pain in the chest or back with an acute onset [Yuan 2022]',
        { t: 'Most type A cases give sudden sharp or stabbing chest pain; type B presents with local back pain or pain migrating to the abdomen, suggesting distal extension. [Yuan 2022]', full: 'Most patients with type A dissection have sudden sharp or stabbing chest pain, whereas those with type B dissection present with localised back pain or pain migrating to the abdomen, suggesting extension into the distal aorta' },
        { t: 'Presentation varies with age, comorbidities and complexity. Examine to consider and rule out ischaemia/malperfusion of brain, viscera, organs, cord and limbs. [Yuan 2022]', full: 'The presentation of aortic dissection can vary with age, comorbidities and complexities. Physical and neurological examinations should consider and rule out other ischaemia and malperfusion, including in the brain, viscera, end organs, spinal cord and extremities', uk: 0 }] },
      { h: 'What tests can miss', section: 'Investigations', rows: [17, 46, 55], bridge: 'D-dimer is much higher in dissection than in other causes of chest pain such as acute coronary syndrome, though not pulmonary embolism.', pts: [
        { t: 'CT angiography of the aorta remains the primary diagnostic test in suspected acute aortic dissection. It has high sensitivity and specificity, and shows the flap and which branch vessels are involved. [Androutsopoulou 2026]', full: 'CT angiography (CTA) of the aorta remains the primary diagnostic modality in suspected acute aortic dissection (AAD), offering high sensitivity and specificity for detecting the dissection, characterising the flap and showing branch vessel involvement' },
        { t: 'If it is misdiagnosed as acute coronary syndrome, the patient is typically given antithrombotic medicine, which increases bleeding, the need for blood products and possibly mortality. [Eggleton 2026]', full: 'People with aortic dissection misdiagnosed as acute coronary syndrome are typically given antithrombotic medicine, which increases bleeding, the need for blood products and possibly mortality', uk: 0 },
        { t: 'D-dimer is significantly higher in acute aortic dissection than in other conditions with prominent chest pain (e.g. ACS), except acute pulmonary embolism. [Yao 2021]', full: 'D-dimer levels in acute aortic dissection are significantly higher than in other diseases where chest pain is prominent, such as acute coronary syndrome, with acute pulmonary embolism as the exception' }] },
      { h: 'How it is treated', section: 'Management', rows: [21, 22, 24, 31, 35], pts: [
        { t: 'In aortic dissection, an intravenous labetalol or esmolol infusion (preferred for its shorter half-life), with or without morphine, is usually considered first line to lower blood pressure [Kulkarni 2022]', uk: 0 },
        { t: 'In aortic dissection, medicines that make the heart beat faster, such as nitroprusside and/or glyceryl trinitrate (GTN), are used only after beta blockade [Kulkarni 2022]', uk: 0 },
        { t: 'Type A aortic dissection is generally considered a life-threatening condition that requires emergency open surgical repair [Yuan 2022]', uk: "open" },
        'Type B aortic dissection is considered clinically to be complicated or uncomplicated, depending on high-risk features [Yuan 2022]',
        { t: 'Surgery is preferred in type A, and in some type B, including a leak or threatened rupture cutting blood flow to internal organs. Medical management is the choice for acute uncomplicated type B and chronic dissections. [Kulkarni 2022]', full: 'Surgical treatment is preferred in type A aortic dissection, and in some type B dissections, including where there is evidence of a leak or impending rupture compromising blood flow to the visceral (internal) organs, whereas medical management is the treatment of choice for acute uncomplicated type B and chronic dissections', uk: 0 }] }
    ],
    remember: [
      'Stanford type A involves the ascending aorta. Type B involves the descending aorta.',
      'Type A dissection usually gives sudden sharp or stabbing chest pain; type B gives localised back pain or pain moving to the abdomen.'
    ],
    sources: [
      { t: 'Yuan X, Mitsis A, Nienaber CA. Current Understanding of Aortic Dissection. Life. 2022. https://doi.org/10.3390/life12101606. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/life12101606' },
      { t: 'Zhou Z, Cecchi AC, Prakash SK et al. Risk Factors for Thoracic Aortic Dissection. Genes. 2022. https://doi.org/10.3390/genes13101814. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/genes13101814' },
      { t: 'Androutsopoulou V, Magouliotis DE, Xanthopoulos A et al. Acute Aortic Dissection in Women: A Comprehensive Review of Sex-Specific Differences, Clinical Management, and Outcomes. Journal of Cardiovascular Development and Disease. 2026. https://doi.org/10.3390/jcdd13040158. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcdd13040158' },
      { t: 'Eggleton S, Ryan J, Gallego B. Deep learning in the early diagnosis of acute aortic dissection. Frontiers in Cardiovascular Medicine. 2026. https://doi.org/10.3389/fcvm.2026.1828870. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fcvm.2026.1828870' },
      { t: 'Yao J, Bai T, Yang B et al. The diagnostic value of D-dimer in acute aortic dissection: a meta-analysis. Journal of Cardiothoracic Surgery. 2021. https://doi.org/10.1186/s13019-021-01726-1. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13019-021-01726-1' },
      { t: 'Kulkarni S, Glover M, Kapil V et al. Management of hypertensive crisis: British and Irish Hypertension Society Position document. Journal of Human Hypertension. 2022. https://doi.org/10.1038/s41371-022-00776-9. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41371-022-00776-9' }
    ],
    must: ['The scan that confirms it', 'What to avoid giving when it is suspected', 'When to call 999'],
    gaps: [
      { t: 'How dissections that start in the arch without involving the ascending aorta are classified' },
      { t: 'First-line imaging and escalation pathways for suspected dissection' },
      { t: 'Endovascular treatment and follow-up' },
      { t: 'Distinguishing dissection from other acute causes of chest pain using a validated pathway' }
    ]
  },
  // built:Aortic dissection:end
  // built:Acute coronary syndrome:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Acute coronary syndrome': {
    shape: 'emergency',
    status: 'Written by AI from the agreed open-source statements. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers warning signs and emergency help, what blocks the artery, why a raised troponin is not enough on its own, hospital treatment and preventing another heart attack. The gaps list topics outside the agreed statements.',
    idea: 'A heart attack happens when blood flow to the heart is blocked. Prolonged lack of oxygen kills heart muscle cells.',
    steps: [
      { h: 'What does it look like?', section: 'Presentation', rows: [3, 10, 21, 33, 39], pts: [
        { t: 'Myocardial infarction may have atypical symptoms or no symptoms at all. The symptoms linked with ischaemia are not specific for it, however long they last. [DeFilippis 2019]', full: 'Symptoms associated with myocardial ischaemia include, in various combinations, chest, upper-limb, mandibular or epigastric discomfort and dyspnoea or fatigue during exertion or at rest; regardless of duration these symptoms are not specific for myocardial ischaemia, and myocardial infarction may have atypical symptoms or no symptoms at all' },
        { t: 'Pericarditis pain is different: usually sharp or stabbing, worse on breathing in deeply, swallowing, coughing or lying down, and better when leaning forward (more in the full wording). [NHS]', full: 'Pericarditis is inflammation of the lining around the heart that causes chest pain, which usually feels sharp or stabbing, spreads to the shoulders, arms or tummy, gets worse on breathing in deeply, swallowing, coughing or lying down (especially on the left side) and gets better when leaning forward; it is not usually serious but can sometimes cause serious health problems' }],
        more: [
        { t: 'Heart attack risk is higher with smoking, high blood pressure or cholesterol, a close relative with prior heart attack, diabetes, overweight or obesity. [NHS]', full: 'A heart attack is more likely in people who smoke, have high blood pressure or high cholesterol, have a close relative who has had a heart attack, have diabetes, or live with overweight or obesity' },
        'Cardiac arrest is when the heart stops suddenly and causes loss of consciousness; it is life-threatening but different to a heart attack, and needs different treatment [NHS]'],
        table: { cap: 'Possible heart attack symptoms', head: ['Feature', 'Examples'], rows: [
          ['Chest and spreading pain', 'Crushing or squeezing chest pain that may spread to the arm, neck or jaw.'],
          ['Breathing and digestion', 'Breathlessness, nausea or vomiting, indigestion with chest burning or feeling full or bloated.'],
          ['Other changes', 'Sweating and pale, blue or grey skin, which may be easier to see on the palms in black or brown skin.']], src: 'NHS' } },
      { h: 'Do you wait and see?', section: 'Management', rows: [2, 16, 22], bridge: 'Symptoms come in various combinations, and myocardial infarction may have no symptoms at all.', pts: [
        'A heart attack occurs when blood flow to the heart is blocked; it can be life-threatening and needs emergency hospital treatment [NHS]'],
        more: [
        'A heart attack is life-threatening and cannot always be treated; there is a chance the affected person may die [NHS]'],
        flow: { cap: 'Possible heart attack', steps: [
          { ask: 'Tight or squeezing chest pain, pain spreading to arms, neck or jaw, severe breathing difficulty, pale/blue/grey lips or skin, or someone who has passed out and is not responding normally?', paths: [{ if: 'Any of these signs', then: 'Call 999. Do not drive yourself to A&E. The call handler will advise you.' }] },
          { t: 'Severe breathing difficulty includes gasping, choking or being unable to speak. Pale, blue or grey changes may be easier to see on the palms in brown or black skin.' }], src: 'NHS' } },
      { h: 'Is it always a clot?', section: 'Pathophysiology', rows: [4, 5, 6, 7, 44, 51, 54, 57], bridge: 'A heart attack is usually caused by a blood clot, but type 2 myocardial infarction happens without atherothrombosis.', pts: [
        'Acute coronary syndrome covers a spectrum that runs from unstable angina through non-ST-elevation myocardial infarction (NSTEMI) to ST-elevation myocardial infarction (STEMI) [Yuan 2025]',
        'A heart attack is usually caused by a blood clot preventing enough blood from reaching the heart [NHS]',
        'Type 1 myocardial infarction is a primary coronary arterial event caused by atherothrombotic plaque rupture or erosion [DeFilippis 2019]',
        { t: 'Type 2 myocardial infarction is an acute oxygen supply-demand imbalance without atherothrombosis. Hypoxaemia, anaemia or hypotension may reduce supply; tachyarrhythmia or severe hypertension may increase demand (full list in the full wording). [DeFilippis 2019]', full: 'Type 2 myocardial infarction results from an acute myocardial oxygen supply-demand imbalance without atherothrombosis: reduced perfusion may occur with fixed coronary atherosclerosis without plaque disruption, coronary spasm, microvascular dysfunction, embolism, dissection, hypoxaemia, anaemia, hypotension or bradyarrhythmia, while tachyarrhythmia or severe hypertension may increase oxygen demand' }],
        more: [
        'Myocardial infarction is pathologically defined as myocardial cell death due to prolonged myocardial ischaemia, meaning inadequate oxygen supply to the myocardium [DeFilippis 2019]',
        'In acute coronary syndrome, plaque rupture, in which a thin-cap fibroatheroma fissures and exposes its lipid core, remains the commonest substrate; plaque erosion (endothelial denudation over proteoglycan-rich plaque without cap rupture) and calcified nodules (eruptive calcific protrusions through a disrupted cap) are much less frequent causes but may carry distinct clinical implications [Yuan 2025]',
        'Spontaneous coronary artery dissection, an increasingly recognised cause of acute coronary syndrome, is seen particularly in younger women, and is often associated with fibromuscular dysplasia or the peripartum or postpartum state [Yuan 2025]',
        'Epicardial coronary vasospasm can precipitate acute coronary syndrome through transient, intense vasoconstriction [Yuan 2025]'] },
      { h: 'Is a raised troponin enough?', section: 'Investigations', rows: [8, 9, 12, 13, 14, 23, 35, 36, 59, 82, 84], bridge: 'Type 1 and type 2 cannot be reliably told apart by dynamic ST-segment changes.', pts: [
        'To find out if someone is having a heart attack, they will need tests including an electrocardiogram (ECG) and blood tests [NHS]',
        { t: 'In suspected ACS, a 12-lead ECG is the recommended frontline test. It can show where the heart is affected (e.g. inferior, anterior, posterior) and guides urgent reperfusion decisions. [Bdir 2025]', full: 'In suspected acute coronary syndrome (ACS), a 12-lead ECG is the recommended frontline test; it can show where the heart is affected (e.g. inferior, anterior, posterior) and guides urgent reperfusion decisions' },
        'Dynamic ST-segment changes are present in only a minority of people with myocardial infarction and cannot reliably distinguish type 1 from type 2 myocardial infarction [DeFilippis 2019]',
        { t: 'On serial cardiac troponin measurement, acute myocardial injury shows dynamic changes; chronic injury shows stable or minimally changing concentrations. [DeFilippis 2019]', full: 'Myocardial injury may be acute or chronic: acute injury shows dynamic cardiac troponin changes on serial measurements, whereas chronic injury shows stable or minimally changing concentrations on serial measurements' },
        { t: 'In acute myocardial injury, acute myocardial infarction is diagnosed when there are ischaemic symptoms, ischaemic ECG signs (such as ST changes or pathological Q waves) or a new regional wall-motion abnormality. [DeFilippis 2019]', full: 'In acute myocardial injury, a diagnosis of acute myocardial infarction applies when there are myocardial-ischaemia symptoms, ischaemic ECG signs such as ST-segment changes or pathological Q waves, or evidence of a new regional wall-motion abnormality', uk: 0 },
        { t: 'Troponin changes must be interpreted in clinical context, because they may also reflect type 2 myocardial infarction or non-ischaemic myocardial injury, which need different management. [Yuan 2025]', full: 'In the diagnostic work-up of acute coronary syndrome, high-sensitivity cardiac troponins have revolutionised testing by detecting myocardial injury earlier and at lower thresholds, but troponin changes must be interpreted in clinical context, because they may also reflect type 2 myocardial infarction (supply–demand mismatch) or non-ischaemic myocardial injury, which need different management', uk: 0 }],
        more: [
        { t: 'Baseline or peak troponin levels cannot accurately distinguish causes of myocardial injury because their ranges overlap, despite significant differences in distributions in several studies. [DeFilippis 2019]', full: 'Baseline or peak cardiac troponin levels cannot accurately distinguish myocardial-injury aetiologies because their ranges overlap, despite significant differences in distributions in several studies' },
        'Acute myocardial infarction is of two kinds: non-ST-segment elevation myocardial infarction (NSTEMI) and ST-segment elevation myocardial infarction (STEMI), in which ST-segment elevation is seen on the ECG [Sarda 2022]',
        { t: 'The 12-lead ECG remains the mainstay of early STEMI diagnosis and the key indicator of which patients with ST-elevation myocardial infarction need emergency reperfusion treatment [Sarda 2022]', uk: 0 },
        'Chronic myocardial injury is categorised by persistently elevated cardiac troponin without the dynamic rise or fall of acute myocardial infarction or acute nonischaemic injury; structural abnormalities such as left ventricular hypertrophy or dysfunction and noncardiac conditions such as diabetes or chronic kidney disease may contribute [DeFilippis 2019]',
        'Acute pericarditis and ST-elevation myocardial infarction (STEMI) are hard to tell apart because both cause acute chest pain and ST elevation on the ECG [Liu 2022]'] },
      { h: 'How is blood flow restored?', section: 'Management', rows: [15, 18, 55, 58, 62, 67], pts: [
        { t: 'If initial tests show a heart attack, further tests may include an echocardiogram to check for heart damage or a coronary angiogram to find the blockage, which may be treated at the same time. [NHS]', full: 'If initial tests show a heart attack, further tests may include an echocardiogram to check heart damage or a coronary angiogram to find exactly where blood flow is blocked, with the blockage possibly treated at the same time; a doctor will discuss what the results may mean' },
        { t: 'Depending on severity, treatment may include medicines to improve blood flow, coronary angioplasty with a stent to open blocked arteries, or bypass surgery to take blood around the blockage. [NHS]', full: 'A heart attack needs hospital treatment depending on severity, which may include medicines to treat the arterial blockage and improve blood flow, coronary angioplasty using a small plastic tube called a stent to open blocked arteries, or coronary bypass surgery using arteries from elsewhere in the body to take blood around the blockage' }],
        more: [
        { t: 'In ST-elevation myocardial infarction with multivessel disease, complete revascularisation improves outcomes compared with treating only the culprit lesion by percutaneous coronary intervention [Yuan 2025]', uk: 0 },
        { t: 'For patients at high risk of gastrointestinal bleeding who are taking dual antiplatelet therapy or triple therapy, proton-pump inhibitor co-therapy is recommended, and routine prescription can be guided by risk tools or factors such as a history of ulcer or bleeding, anaemia and advanced age [Yuan 2025]', uk: 0 },
        { t: 'Spontaneous coronary artery dissection in a haemodynamically stable patient is managed conservatively as the prevailing approach, given high rates of spontaneous healing and the hazards of passing a wire. [Yuan 2025]', full: 'Spontaneous coronary artery dissection, an increasingly recognised cause of acute coronary syndrome, particularly in younger women and often associated with fibromuscular dysplasia or the peripartum or postpartum state, is managed conservatively in a haemodynamically stable patient as the prevailing approach, given high rates of spontaneous healing and the technical hazards of passing a wire for percutaneous coronary intervention in dissected segments', uk: 0 },
        { t: 'Treatment of vasomotor causes differs: calcium-channel blockers and nitrates for spasm, and tailored anti-anginal and risk-factor therapy for coronary microvascular dysfunction. [Yuan 2025]', full: 'Epicardial coronary vasospasm can precipitate acute coronary syndrome through transient, intense vasoconstriction; recognising vasomotor causes matters because treatment differs from purely atherothrombotic strategies: calcium-channel blockers and nitrates for spasm, and tailored anti-anginal and risk-factor therapy for coronary microvascular dysfunction; treatment targeted appropriately is associated with improved outcomes', uk: 0 }] },
      { h: 'What stops the next one?', section: 'Management', rows: [19, 20, 71, 72, 73, 86, 87], bridge: 'Hospital treatment depends on severity. After a heart attack, long-term medicines are given to treat its causes.', pts: [
        { t: 'Long-term medicines after a heart attack may include antiplatelets, statins to lower cholesterol, and high-blood-pressure medicines such as ACE inhibitors and beta-blockers. [NHS]', full: 'After a heart attack, long-term medicines will be given to treat its causes and help reduce the risk of another heart attack; they may include antiplatelets to help stop arterial blockage, statins to lower cholesterol and high-blood-pressure medicines such as ACE inhibitors and beta-blockers' },
        { t: 'Smoking cessation is imperative. Every tobacco user should be offered evidence-based medicines, such as a nicotine patch plus a rapid-acting form, or varenicline. [Yuan 2025]', full: 'Smoking cessation is imperative, including after ST-elevation myocardial infarction, where outcomes are worse in smokers; evidence-based medicines should be offered to every tobacco user: combination nicotine replacement (a patch plus a rapid-acting form) improves long-term abstinence compared with a single form, and varenicline is among the most effective single treatments', uk: 0 },
        'For stopping smoking, there is good evidence that combination nicotine replacement therapy (NRT) is more effective than using a single product [GOV.UK]',
        'A nicotine patch releases nicotine slowly into the body to help keep it at a constant level, while a fast-acting product such as an inhaler, lozenge or gum helps with immediate cravings [GOV.UK]',
        { t: 'Cardiac rehabilitation remains among the highest-value therapies in secondary prevention [Yuan 2025]', uk: 0 }],
        more: [
        { t: 'After myocardial infarction in patients without heart failure, routine beta-blocker therapy showed no significant reduction in the primary composite outcome of the REBOOT trial, questioning blanket, indefinite use when left ventricular ejection fraction is preserved and revascularisation is complete [Yuan 2025]', uk: 0 },
        { t: 'After a heart attack, people usually need rest (including time off work) and cardiac rehab referral. Rehab may be in person or remote via video calls/apps. [NHS]', full: 'After a heart attack, people usually need rest, including time off work, and referral to cardiac rehabilitation for recovery, which may be delivered in person or remotely using video calls or apps' }] }
    ],
    remember: [
      'A possible heart attack with emergency warning signs calls for 999. Do not drive yourself to A&E.',
      'In myocardial injury, troponin that changes on serial measurements marks acute injury; stable or minimally changing levels mark chronic injury.',
      { t: 'In acute myocardial injury, evidence of ischaemia makes the diagnosis acute myocardial infarction.', uk: 0 }
    ],
    predict: { q: 'A patient\'s troponin is raised and changing on repeat tests. Is that enough to call it a heart attack?', opts: ['No, not without evidence of ischaemia', 'Yes, a changing troponin always means a heart attack', 'Yes, if the level is high enough'], a: 0, step: 3, why: 'A changing troponin shows acute heart muscle injury. Ischaemic symptoms, ischaemic ECG signs or a new regional wall-motion abnormality make it a heart attack.', rows: [8, 9, 13, 59], uk: 0 },
    explain: { q: 'Why is a raised troponin not enough to diagnose a heart attack?', check: ['Troponin changes may also reflect non-ischaemic myocardial injury', 'Changes on serial measurements show that the injury is acute', 'Acute myocardial infarction also needs evidence of ischaemia'], rows: [8, 9, 59], uk: 0 },
    sources: [
      { t: 'DeFilippis AP, Chapman AR, Mills NL et al. Assessment and Treatment of Patients With Type 2 Myocardial Infarction and Acute Nonischemic Myocardial Injury. Circulation. 2019. https://doi.org/10.1161/CIRCULATIONAHA.119.040631. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1161/CIRCULATIONAHA.119.040631' },
      { t: 'Pericarditis, www.nhs.uk (updated 2023-07-17). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/pericarditis/' },
      { t: 'Heart attack, www.nhs.uk (updated 2026-03-31). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/heart-attack/' },
      { t: 'Yuan X, Nienaber S, Akin I et al. Acute Coronary Syndromes: State-of-the-Art Diagnosis, Management, and Secondary Prevention. Journal of Clinical Medicine. 2025. https://doi.org/10.3390/jcm15010016. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm15010016' },
      { t: 'Bdir S, Jaber M, Tanbouz O et al. Artificial Intelligence for Myocardial Infarction Detection via Electrocardiogram: A Scoping Review. Journal of Clinical Medicine. 2025. https://doi.org/10.3390/jcm14196792. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm14196792' },
      { t: 'Sarda AK, Thute P. Importance of ECG in the Diagnosis of Acute Pericarditis and Myocardial Infarction: A Review Article. Cureus. 2022. https://doi.org/10.7759/cureus.30633. Licensed under CC BY 3.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.30633' },
      { t: 'Liu Y, Lin C, Cheng C et al. A Deep Learning Algorithm for Detecting Acute Pericarditis by Electrocardiogram. Journal of Personalized Medicine. 2022. https://doi.org/10.3390/jpm12071150. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jpm12071150' },
      { t: 'Health matters: stopping smoking – what works?, www.gov.uk (updated 2019-12-17). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/government/publications/health-matters-stopping-smoking-what-works/health-matters-stopping-smoking-what-works' }
    ],
    must: ['How fast the ECG is done, and what happens next in STEMI', 'Aspirin and opening the artery', 'Which antiplatelets are given, and to whom', 'Beta-blockers after a heart attack', 'Coronary artery dissection, and which scan is used in suspected NSTEMI'],
    gaps: [
      { t: 'The full treatment pathways for unstable angina, NSTEMI and STEMI' },
      { t: 'First aid while waiting for the ambulance, including aspirin' },
      { t: 'How long dual antiplatelet treatment lasts' },
      { t: 'Serial troponin cut-offs and timing, detailed ECG criteria and risk scoring' },
      { t: 'Drug doses, reperfusion timing and the choice of emergency treatment' },
      { t: 'Long-term follow-up and individualised rehabilitation pathways' }
    ]
  },
  // built:Acute coronary syndrome:end
  // built:Abdominal aortic aneurysm:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Abdominal aortic aneurysm': {
    shape: 'presentation',
    status: 'Written by AI from the agreed open-source statements. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers aortic weakness and swelling, risk, how aneurysms are found, monitoring and rupture. The gaps list topics outside the agreed statements.',
    idea: 'An abdominal aortic aneurysm develops when the aorta weakens. It often causes no symptoms and is usually found during screening or tests for something else.',
    steps: [
      { h: 'How the artery changes', section: 'Pathophysiology', rows: [2, 4, 35], pts: [
        'An abdominal aortic aneurysm (AAA) is a swelling in the aorta, the artery that carries blood from the heart to the abdomen [NHS]',
        'An abdominal aortic aneurysm develops when the aorta, the main artery carrying blood from the heart to the abdomen, weakens [NHS]',
        'Smoking is the key modifiable risk factor for abdominal aortic aneurysm, contributing to its development, growth and rupture [Kessler 2022]'] },
      { h: 'How it is found', section: 'Investigations', rows: [5, 8, 36], bridge: 'An aneurysm often causes no symptoms and is usually found during screening or another investigation.', pts: [
        'Abdominal aortic aneurysms often cause no symptoms and are usually found at screening or during tests for another condition [NHS]',
        'A pulsating abdominal mass may point to an abdominal aortic aneurysm, but palpation of the abdomen is insensitive for detecting one [Kessler 2022]',
        'An abdominal ultrasound scan is the main test for finding out whether you have an abdominal aortic aneurysm [NHS]'] },
      { h: 'What happens during monitoring', section: 'Management', rows: [13, 14, 16, 18, 19, 30, 47], bridge: 'Regular scans are usually needed to see if the aneurysm is growing.', pts: [
        'Abdominal aortic aneurysms often enlarge over time, and regular scans are usually needed to see whether the aneurysm is growing [NHS]',
        'If the abdominal aortic aneurysm is small, lifestyle changes such as stopping smoking and eating healthily may be recommended to help stop it growing [NHS]',
        'Medicines to lower blood pressure and cholesterol may sometimes be needed in treating an abdominal aortic aneurysm and may help stop it getting bigger [NHS]',
        { t: 'In abdominal aortic aneurysm, antiplatelet drugs and statins help to reduce long-term cardiovascular risk, but no known drug reduces the aneurysm\'s growth or rupture [Scali 2023]', uk: 0 },
        { t: 'Other biological factors affect AAA morbidity, but diameter is the single most important rupture-risk predictor used in perioperative assessment. [Scali 2023]', full: 'Despite other biological factors implicated in abdominal aortic aneurysm morbidity, diameter remains the single most important predictor used in perioperative assessments of rupture risk' },
        { t: 'In abdominal aortic aneurysm, watchful waiting with best medical care is indicated for as long as the risk of elective surgical repair exceeds the risk of rupture [Kessler 2022]', uk: 0 }],
        more: [
        { t: 'Endovascular repair of an abdominal aortic aneurysm needs lifelong surveillance with regular imaging, because of the risk of late endoleak, stent graft migration or infection [Kessler 2022]', uk: 0 }] },
      { h: 'When rupture is suspected', section: 'Management', rows: [7, 17], pts: [
        'Emergency surgery is needed if an abdominal aortic aneurysm ruptures [NHS]'],
        flow: { cap: 'When to call 999', steps: [
          { ask: 'Sudden severe abdominal or back pain, struggling to breathe or stopped breathing, pale/grey skin, or loss of consciousness?', paths: [{ if: 'Any of these signs', then: 'Call 999. Possible rupture is life-threatening and needs hospital treatment as soon as possible.' }] },
          { t: 'Pale or grey skin may be easier to see on the palms or soles on brown or black skin.' },
          { t: 'Confirmed rupture requires emergency surgery.' }], src: 'NHS' } }
    ],
    remember: [
      'Ultrasound is the main test for finding out whether an abdominal aortic aneurysm is present.',
      'Possible rupture is an emergency needing hospital treatment as soon as possible.'
    ],
    sources: [
      { t: 'Abdominal aortic aneurysm, www.nhs.uk (updated 2023-06-14). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/abdominal-aortic-aneurysm/' },
      { t: 'Kessler V, Klopf J, Eilenberg W et al. AAA Revisited: A Comprehensive Review of Risk Factors, Management, and Hallmarks of Pathogenesis. Biomedicines. 2022. https://doi.org/10.3390/biomedicines10010094. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/biomedicines10010094' },
      { t: 'Scali ST, Stone DH. Modern management of ruptured abdominal aortic aneurysm. Frontiers in Cardiovascular Medicine. 2023. https://doi.org/10.3389/fcvm.2023.1323465. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fcvm.2023.1323465' }
    ],
    must: ['New pain in someone with a known aneurysm', 'How a ruptured aneurysm is repaired', 'Fluids before surgery in a ruptured aneurysm'],
    gaps: [
      { t: 'Diagnostic diameter, size bands and surveillance intervals' },
      { t: 'Screening eligibility and referral pathways' },
      { t: 'Elective repair thresholds and choice of repair technique' }
    ]
  },
  // built:Abdominal aortic aneurysm:end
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
          ['Secondary', 'Left ventricular dysfunction and/or high left atrial pressure', 'An imbalance between closing and tethering forces leads to poor or incomplete leaflet contact']], src: 'Altes 2023; Iliakis 2024', rule: 'Primary regurgitation involves organic leaflet abnormalities. Secondary regurgitation involves left ventricular dysfunction and/or high left atrial pressure.', uk: 0 } },
      { h: 'What changes with worsening disease', section: 'Complications', rows: [5, 11, 23], bridge: 'Chronic primary mitral regurgitation first overloads the left atrium with volume and later with pressure.', pts: [
        { t: 'Chronic primary MR overloads LA volume then pressure. LV stroke volume must offset backflow to keep forward flow. LV gradually dilates via Frank–Starling. [Altes 2023]', full: 'Chronic primary mitral regurgitation causes left atrial volume overload and later pressure overload. Left ventricular stroke volume must compensate for the regurgitant volume to maintain forward stroke volume. This gradually dilates the left ventricle through the Frank-Starling mechanism' },
        { t: 'With advanced or acutely worsening MR (e.g. sudden chordal rupture), symptoms occur with LV systolic dysfunction and/or pulmonary hypertension. [Altes 2023]', full: 'In advanced mitral regurgitation, or after it worsens acutely, for example after sudden chordal rupture, symptoms occur alongside left ventricular systolic dysfunction and/or pulmonary hypertension' },
        { t: 'Recent studies suggest cardiac damage staging with RV damage could add independent prognostic information in asymptomatic moderate/severe primary MR. [Altes 2023]', full: 'In patients with asymptomatic moderate or severe primary mitral regurgitation, recent studies suggest that a new staging classification of cardiac damage, which includes right ventricular damage, could provide independent and additional prognostic information' }] },
      { h: 'How imaging guides assessment', section: 'Investigations', rows: [14, 16, 17, 26], bridge: 'Transthoracic echocardiography is the main imaging test to assess the leak and whether repair is likely.', bridge_uk: 0, pts: [
        { t: 'Transthoracic echocardiography is the main imaging test for assessing the mechanism, cause, severity and likelihood of repair in mitral regurgitation [Altes 2023]', uk: 0 }],
        more: [
        { t: 'Wider echo access (esp. portable) found undiagnosed rheumatic heart disease in many children/adults in low-resource settings. Global burden persists and varies. [Rwebembera 2022]', full: 'More widespread availability of echocardiography, especially portable echocardiography, identified many children and adults with undiagnosed rheumatic heart disease in low-resource settings and showed that the global burden persists and varies across settings' }],
        table: { cap: 'Imaging roles in mitral regurgitation', head: ['Test', 'Role'], rows: [
          ['Transthoracic echocardiography', 'Main test for mechanism, cause, severity and likelihood of repair'],
          ['Cardiac MRI and/or transoesophageal echocardiography', 'Complement transthoracic echo if it quantifies regurgitation suboptimally or inconclusively. Transoesophageal echo also grades severity and is especially helpful for detailed lesion and mechanism assessment when planning surgery.'],
          ['Exercise transthoracic echocardiography in primary regurgitation', 'Provides key information on clinical and haemodynamic tolerance']], src: 'Altes 2023', uk: 0 } },
      { h: 'How care is planned', section: 'Management', rows: [18, 19, 20, 33], bridge: 'The care team gives advice based on the person\'s experience of heart valve disease.', pts: [
        { t: 'Valve disease varies by person. Care teams explain what to expect and advise on needed changes such as healthy habits and avoiding strenuous exercise. [NHS]', full: 'People experience heart valve disease differently and their care team will explain what to expect and advise about any needed changes. Advice can include healthy lifestyle changes and avoiding strenuous exercise' },
        { t: 'For symptomatic severe primary mitral regurgitation (PMR) with acceptable operative risk, as judged by the Heart Team, the treatment of choice is surgery [Sonaglioni 2025]', uk: 0 },
        'People with symptoms of heart valve disease or severe heart valve disease may need medicines such as diuretics to reduce fluid build-up in the body and lungs [NHS]',
        { t: 'Severe valve disease usually needs surgery to repair valves without serious damage or replace irreparable ones with artificial or human/animal tissue valves. [NHS]', full: 'People with severe heart valve disease usually need surgery to repair a valve that is not seriously damaged, or to replace a valve that cannot be repaired with an artificial valve or a valve made of human or animal tissue' }] },
      { h: 'When to seek urgent or specialist help', section: 'Management', rows: [21, 22, 24, 36], bridge: 'A GP may arrange tests or refer someone with valve disease symptoms. Pregnancy or plans for pregnancy are reasons to get advice from a heart specialist.', pts: [
        { t: 'Acute mitral regurgitation after a heart attack, typically papillary muscle rupture, needs immediate vasodilators, diuretics and mechanical circulatory support, then urgent surgery (more in the full wording). [Gaspardone 2026]', full: 'Acute mitral regurgitation complicating a heart attack, typically from papillary muscle rupture, is a haemodynamic emergency that requires immediate stabilisation with vasodilators, diuretics and mechanical circulatory support (an intra-aortic balloon pump or other devices), followed by urgent surgery', uk: 0 },
        'For symptoms of heart valve disease, a GP will listen to your heart and may arrange tests or refer you to a heart specialist (cardiologist) [NHS]',
        { t: 'Pregnant/planning with valve disease? Get heart specialist advice. Symptoms can worsen. Safe pregnancy usually possible. Extra checks/treatment may be needed. [NHS]', full: 'If you have heart valve disease and are pregnant or want to get pregnant, it is important to get advice from a heart specialist. Pregnancy can worsen symptoms. A safe pregnancy is usually possible, though you may need extra monitoring and treatment' }],
        flow: { cap: 'When severe breathing difficulty needs emergency help', steps: [
          { t: 'Struggling to breathe, choking, gasping and unable to speak' },
          { t: 'Get immediate help. Call 999 or go to A&E. Do not drive yourself. Ask someone to take you or call 999 for an ambulance.' },
          { t: 'Bring any medicines you take.' }], src: 'NHS' } }
    ],
    remember: [
      'In isolated mitral regurgitation, left ventricular stroke volume includes aortic forward flow and backflow through the valve.',
      { t: 'Transthoracic echocardiography is the main imaging test for mechanism, cause, severity and likelihood of repair.', uk: 0 },
      'Severe heart valve disease usually needs surgery to repair a valve that is not seriously damaged or to replace a valve that cannot be repaired.'
    ],
    predict: { q: 'What makes up the total left ventricular stroke volume in isolated mitral regurgitation?', opts: ['Forward aortic flow and mitral backflow', 'Forward aortic flow alone', 'Mitral backflow alone'], a: 0, step: 0, why: 'Some blood is ejected forwards into the aorta and some goes backwards through the mitral valve.', rows: [2] },
    explain: { q: 'Why can ejection fraction overestimate left ventricular contractility in mitral regurgitation?', check: ['Total stroke volume includes forward and backward flow in isolated mitral regurgitation', 'Reduced left ventricular afterload maintains a normal or above-normal ejection fraction until advanced disease'], rows: [2] },
    sources: [
      { t: 'Altes A, Vermes E, Levy F et al. Quantification of primary mitral regurgitation by echocardiography: A practical appraisal. Frontiers in Cardiovascular Medicine. 2023. https://doi.org/10.3389/fcvm.2023.1107724. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fcvm.2023.1107724' },
      { t: 'Iliakis P, Dimitriadis K, Pyrpyris N et al. Atrial Functional Mitral Regurgitation: From Diagnosis to Current Interventional Therapies. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13175035. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13175035' },
      { t: 'Rwebembera J, Nascimento BR, Minja NW et al. Recent Advances in the Rheumatic Fever and Rheumatic Heart Disease Continuum. Pathogens. 2022. https://doi.org/10.3390/pathogens11020179. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/pathogens11020179' },
      { t: 'Heart valve disease, www.nhs.uk (updated 2025-01-22). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/mitral-valve-problems/' },
      { t: 'Sonaglioni A, Nicolosi GL, Lombardo M et al. Does Preliminary Chest Shape Assessment Improve the Prognostic Risk Stratification of Symptomatic Individuals with Primary Mitral Regurgitation? A Narrative Review of Traditional and Innovative Prognostic Indicators. Journal of Clinical Medicine. 2025. https://doi.org/10.3390/jcm14238297. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm14238297' },
      { t: 'Gaspardone C, Costa P, Barone G et al. Mitral Regurgitation in Contemporary Practice: From Diagnosis to Management. Reviews in Cardiovascular Medicine. 2026. https://doi.org/10.31083/RCM49149. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.31083/RCM49149' }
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
      { h: 'How it is found', section: 'Investigations', rows: [3, 5, 22, 23, 40], bridge: 'A blood or urine test for another reason can reveal a possible kidney problem before symptoms appear.', pts: [
        'Early kidney disease usually has no symptoms and may only be diagnosed when blood or urine tests performed for another reason show a possible kidney problem [NHS]',
        'CKD can be diagnosed using blood and urine tests looking for high levels of certain substances that indicate the kidneys are not working properly [NHS]',
        { t: 'Measuring albumin or protein in the urine helps to show the type of CKD and its prognosis, and can also be a target for treatment [Borg 2023]', uk: 0 },
        { t: 'Kidney ultrasound and specific blood tests are further tools for finding the cause of CKD, with a kidney biopsy in selected or severe cases [Borg 2023]', uk: 0 },
        'Blood in the urine must be checked, because it can be a sign of cancer [NHS]'] },
      { h: 'What else kidney disease affects', section: 'Complications', rows: [14, 16, 21, 39], bridge: 'Chronic kidney disease carries a high risk of heart problems and can contribute to anaemia.', pts: [
        'CKD conveys a high risk for coronary artery disease, heart failure, arrhythmias and sudden cardiac death [Zoccali 2023]',
        { t: 'In CKD, inappropriately low erythropoietin synthesis by failing kidneys, uraemic toxin build-up, iron deficiency and inflammation all contribute to anaemia. [Zoccali 2023]', full: 'Inappropriately low erythropoietin synthesis by failing kidneys, accumulation of uremic toxins, iron deficiency and inflammation all participate in the pathogenesis of anaemia in patients with CKD' },
        'Most people with progressive CKD die before reaching kidney failure, because cardiovascular disease causes so many deaths [Zoccali 2023]'],
        table: { cap: 'CKD-mineral bone disorder is a systemic disorder caused by CKD. It can involve one or a combination of these abnormalities.', head: ['Area', 'Possible changes'], rows: [
          ['Mineral metabolism', 'Abnormalities of calcium, phosphate, parathyroid hormone or vitamin D metabolism'],
          ['Bone', 'Abnormalities of turnover, mineralisation, volume, linear growth or strength'],
          ['Blood vessels and other soft tissues', 'Calcification']], src: 'Zoccali 2023' } },
      { h: 'Treatment', section: 'Management', rows: [28, 30, 33, 43], pts: [
        { t: 'High potassium is managed by reviewing other medicines, moderating dietary potassium and considering bicarbonate for acidosis, diuretics for fluid overload or potassium binders, so kidney-protective medicines can continue. [Kog 2025]', full: 'Management of high potassium in CKD includes reviewing other medicines, moderating dietary potassium and considering bicarbonate for acidosis, diuretics for fluid overload or potassium binders, so that kidney-protective medicines can continue', uk: 0 },
        { t: 'Severe effects of uraemia, namely encephalopathy, bleeding and pericarditis, justify starting renal replacement therapy such as dialysis [Jourdain 2025]', uk: 0 },
        { t: 'The benefit of the SGLT2 inhibitor dapagliflozin on kidney outcomes in CKD was present in people with and without diabetes [Borg 2023]', uk: 0 },
        'High potassium in advanced CKD is made worse by medicines that slow progression, including ACE inhibitors, angiotensin receptor blockers and mineralocorticoid receptor antagonists [Kog 2025]'] }
    ],
    remember: [
      'Early kidney disease usually causes no symptoms. It may be diagnosed after blood or urine tests for another reason.',
      'Chronic kidney disease brings a high risk of coronary artery disease, heart failure, arrhythmias and sudden cardiac death.'
    ],
    explain: { q: 'How can high blood pressure and diabetes contribute to chronic kidney disease?', check: ['High blood pressure strains small kidney blood vessels over time', 'Too much glucose in the blood can damage the kidneys\' tiny filters'], rows: [6, 7] },
    sources: [
      { t: 'Overview - Chronic kidney disease, www.nhs.uk (updated 2023-03-22). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/kidney-disease/' },
      { t: 'Ben Khadda Z, Lahmamsi H, El Karmoudi Y et al. Chronic Kidney Disease of Unknown Etiology: A Global Health Threat in Rural Agricultural Communities—Prevalence, Suspected Causes, Mechanisms, and Prevention Strategies. Pathophysiology. 2024. https://doi.org/10.3390/pathophysiology31040052. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/pathophysiology31040052' },
      { t: 'Borg R, Carlson N, Søndergaard J et al. The Growing Challenge of Chronic Kidney Disease: An Overview of Current Knowledge. International Journal of Nephrology. 2023. https://doi.org/10.1155/2023/9609266. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1155/2023/9609266' },
      { t: 'Blood in urine, www.nhs.uk (updated 2026-09-25). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/blood-in-urine/' },
      { t: 'Zoccali C, Mallamaci F, Adamczak M et al. Cardiovascular complications in chronic kidney disease: a review from the European Renal and Cardiovascular Medicine Working Group of the European Renal Association. Cardiovascular Research. 2023. https://doi.org/10.1093/cvr/cvad083. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1093/cvr/cvad083' },
      { t: 'Kog ZX, Lee IWZ, Teh SP. Rethinking Potassium Management in Chronic Kidney Disease—A Modern Approach. Journal of Clinical Medicine. 2025. https://doi.org/10.3390/jcm14248917. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm14248917' },
      { t: 'Jourdain M, Chatti IG, Housni B et al. Renal replacement therapy in an intensive care unit: guidelines from the SRLF-GFRUP consensus conference. Annals of Intensive Care. 2025. https://doi.org/10.1186/s13613-025-01517-0. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13613-025-01517-0' }
    ],
    must: ['Slowing progression, medicines to stop, and when dialysis is urgent', 'Blood in the urine: ruling out other causes', 'Newer medicines that protect the kidneys, and who gets them'],
    gaps: [
      { t: 'Duration criteria, specific blood and urine tests, severity staging and how to assess progression' },
      { t: 'Imaging, examination findings and how to distinguish chronic kidney disease from acute kidney injury or other causes of swelling and fatigue' },
      { t: 'Screening and referral criteria and how to recognise or prevent acute deterioration' },
      { t: 'Choice, timing and monitoring of specific therapies, kidney replacement and supportive care' },
      { t: 'Management in pregnancy, childhood and other groups who need individual assessment' }
    ]
  },
  // built:Chronic kidney disease:end
  // built:Deep vein thrombosis:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Deep vein thrombosis': {
    shape: 'mechanism',
    status: 'Written by AI from the agreed open-source statements. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers why clots form, how DVT shows, D-dimer and ultrasound, treating proximal and distal DVT, pregnancy, and what can follow. The gaps list what the agreed statements leave out.',
    idea: 'Deep vein thrombosis (DVT) means a blood clot in a vein, usually in the leg. It can be very serious because blood clots can travel to the lungs, which is called a pulmonary embolism.',
    steps: [
      { h: 'Why does a clot form?', section: 'Pathophysiology', rows: [4, 12, 43], pts: [
        'Virchow’s triad summarises the pathophysiology of venous thromboembolism as blood flow stasis, hypercoagulability, and endothelial dysfunction and injury [Pastori 2023]',
        { t: 'DVT is more likely with a previous DVT, cancer or heart failure, or when taking HRT, the combined contraceptive pill or using contraception that contains oestrogen such as the patch or vaginal ring. [NHS]', full: 'DVT is more likely if you have had DVT before, take HRT, take the combined contraceptive pill or use contraception that contains oestrogen such as the patch or vaginal ring, or have cancer or heart failure' },
        'HRT tablets can raise the risk of blood clots, though the risk is still very low, whereas HRT patches, sprays and gels do not increase the risk of blood clots [NHS]'] },
      { h: 'Which leg would worry you?', section: 'Presentation', rows: [5, 6, 8, 9, 16, 17], pts: [
        'Symptoms of DVT in the leg include throbbing pain, usually in the calf or thigh, and swelling. Pain and swelling each usually affect one leg and rarely both legs [NHS]',
        'Symptoms of DVT in the leg include red, blue or darkened skin around the painful area, which may be harder to see on brown or black skin, and swollen veins [NHS]',
        'DVT can occasionally mimic cellulitis by causing erythema [Akram 2023]',
        'Anyone with symptoms of DVT, such as pain and swelling, and shortness of breath or chest pain should call 999 or go to A&E [NHS]',
        'Anyone who thinks they have DVT should ask for an urgent GP appointment or get help from NHS 111 [NHS]'],
        more: [
        { t: 'Lower abdominal pain can sometimes be the only symptom of pelvic vein thrombosis, which is rare. [NHS]', full: 'Pain in your lower tummy can sometimes be the only symptom of pelvic vein thrombosis, which is rare' }] },
      { h: 'Does a raised D-dimer prove a clot?', section: 'Investigations', rows: [14, 23, 24, 25, 26, 27, 38], pts: [
        { t: 'In suspected venous thromboembolism, which includes DVT, any one symptom or sign is never enough to confirm or exclude the diagnosis [Liederman 2020]', uk: 0 },
        'D-dimer testing for venous thromboembolism, which includes DVT, often gives false-positive results in people with advanced age, cancer or inflammation, because its specificity is poor [Bedrouni 2025]',
        { t: 'A negative D-dimer effectively excludes DVT when the pretest probability is low or moderate [Liederman 2020]', uk: 0 },
        { t: 'Compression ultrasound is the imaging test used most often for DVT [Liederman 2020]', uk: 0 },
        { t: 'A negative ultrasound of the proximal leg veins rules out an important proximal DVT but does not exclude an isolated distal DVT, so the proximal scan may need to be repeated [Liederman 2020]', uk: 0 }],
        more: [
        { t: 'Complete duplex ultrasound, the preferred protocol, compresses deep veins from the inguinal ligament to the ankle and assesses Doppler waveforms in the common femoral and popliteal veins. Pooled sensitivity is 94% and specificity 97.3%. [Akram 2023]', full: 'Complete duplex ultrasound, the preferred venous ultrasound protocol for diagnosing acute DVT, has pooled sensitivity of 94% and specificity of 97.3%. It involves compressing deep veins from the inguinal ligament to the ankle and assessing Doppler waveforms in the common femoral and popliteal veins' },
        'In someone with a previous DVT, thrombus that looks unchanged from earlier imaging suggests chronic thrombus and post-thrombotic syndrome and not an acute DVT [Liederman 2020]'] },
      { h: 'Treating the clot', section: 'Management', rows: [3, 29, 30, 31, 35, 36, 45, 47], pts: [
        { t: 'DVT is treated with blood-thinning medicines. Other treatments may also be needed if a condition has caused it. If the cause is not clear, further tests may be needed to find it. [NHS]', full: 'DVT is treated with blood-thinning medicines; other treatments may also be needed if a condition has caused the DVT, and if the cause is not clear, further tests may be needed to find out what caused it' },
        { t: 'Anticoagulation is the cornerstone of deep vein thrombosis (DVT) treatment; if it is contraindicated, an inferior vena cava filter is an option, preferably a retrievable one [Zhang 2025]', uk: 0 },
        { t: 'For venous thromboembolism, which includes DVT, direct oral anticoagulants are considered the first-line treatment for most patients [Bedrouni 2025]', uk: 0 }],
        more: [
        { t: 'In cancer-associated clots, low-molecular-weight heparin is favoured for people at risk of poor absorption of oral drugs, at high risk of bleeding, or at risk of significant drug interactions (examples in the full wording). [Bedrouni 2025]', full: 'In cancer-associated venous thromboembolism, including DVT, low-molecular-weight heparin is favoured for people at risk of poor absorption of oral drugs, at high risk of bleeding (for example with thrombocytopenia, liver insufficiency, or gastrointestinal or genitourinary cancer) or at risk of significant drug interactions', uk: 0 },
        { t: 'Catheter-directed thrombolysis is recommended for extensive iliofemoral DVT, particularly with phlegmasia cerulea dolens. Some, such as ASH guidance, recommend it for younger patients with a low bleeding risk. [Bedrouni 2025]', full: 'Catheter-directed thrombolysis is recommended for extensive iliofemoral DVT, particularly when it is associated with phlegmasia cerulea dolens; some, such as ASH guidance, recommend it for younger patients with a low bleeding risk', uk: 0 }],
        table: { cap: 'Proximal and distal DVT', head: ['', 'Proximal', 'Isolated distal'], rows: [
          ['Where', 'Popliteal, femoral or iliac veins', 'Calf veins below the knee, without a proximal component'],
          ['Risk of embolism', 'Far more likely to embolise', 'Less likely'],
          ['Blood thinners', 'All patients unless there is a contraindication', 'Recommended over observation for higher-risk people, such as those with active cancer, extensive thrombus or previous venous thromboembolism, and hospital inpatients']], src: 'Kabashneh 2020; Liederman 2020', rule: 'A proximal DVT is far more likely to embolise than an isolated distal DVT.', uk: 0 } },
      { h: 'DVT in pregnancy', section: 'Management', rows: [33, 34, 41, 44], pts: [
        'In pregnancy with clinical concern for DVT, ultrasound is the recommended first imaging test, even when pulmonary embolism is also a concern [Liederman 2020]',
        { t: 'Low-molecular-weight heparin is the anticoagulant of choice, except with heparin-induced thrombocytopenia or severe renal dysfunction, because it has an established safety profile and does not cross the placenta. [Bedrouni 2025]', full: 'For venous thromboembolism, including DVT, in pregnancy, low-molecular-weight heparin is the anticoagulant of choice, except in patients with heparin-induced thrombocytopenia or severe renal dysfunction, because it has an established safety profile and does not cross the placenta', uk: 0 },
        { t: 'Vitamin K antagonists and direct oral anticoagulants are avoided when treating venous thromboembolism in pregnancy because they cross the placenta and may harm the developing fetus. [Bedrouni 2025]', full: 'Vitamin K antagonists and direct oral anticoagulants are avoided when treating venous thromboembolism, including DVT, in pregnancy because they cross the placenta and may harm the developing fetus', uk: 0 },
        { t: 'In pregnancy, if suspected pulmonary embolism has a high or intermediate pre-test probability, start therapeutic anticoagulation before waiting for the diagnosis. [Moroi 2024]', full: 'In pregnancy, if suspected pulmonary embolism has a high or intermediate pre-test probability, therapeutic anticoagulation should be started before waiting for the diagnosis to be confirmed or ruled out', uk: 0 }] },
      { h: 'What can follow a DVT?', section: 'Complications', rows: [22, 37, 39, 40], pts: [
        'A significant number of patients with DVT continue to have leg swelling and pain despite anticoagulation, and these patients are at risk of post-thrombotic syndrome [Akram 2023]',
        { t: 'Post-thrombotic syndrome occurs in up to 50% of DVT patients. It can cause swelling, redness and pain in one leg like acute DVT, but rapid, progressive worsening suggests acute DVT. [Liederman 2020]', full: 'Post-thrombotic syndrome, which occurs in up to 50% of DVT patients, can cause swelling, redness and pain in one leg like acute DVT, but rapid, progressive worsening of the leg symptoms suggests acute DVT' },
        'An unprovoked DVT carries a high risk of future venous thromboembolism [Akram 2023]',
        'Venous thromboembolism, which includes DVT, is often the first and only sign that leads to the diagnosis of a hidden cancer, especially when it affects an atypical site [Pastori 2023]'] }
    ],
    remember: [
      { t: 'A negative D-dimer effectively excludes DVT when the pretest probability is low or moderate.', uk: 0 },
      'With DVT symptoms and chest pain or shortness of breath, the advice is to call 999 or go to A&E.',
      { t: 'In pregnancy, vitamin K antagonists and direct oral anticoagulants are avoided because they cross the placenta and may harm the developing fetus.', uk: 0 }
    ],
    predict: { q: 'An older person with cancer has a raised D-dimer. Does that prove a DVT?', opts: ['No, false-positive results are common in this group', 'Yes, a raised D-dimer confirms a clot', 'Yes, as long as the leg is also painful'], a: 0, step: 2, why: 'D-dimer testing for venous thromboembolism often gives false-positive results in people with advanced age, cancer or inflammation, because its specificity is poor.', rows: [25] },
    explain: { q: 'Why does a raised D-dimer not prove a DVT?', check: ['Its specificity is poor', 'False positives are common with advanced age, cancer or inflammation'], rows: [25] },
    sources: [
      { t: 'Pastori D, Cormaci VM, Marucci S et al. A Comprehensive Review of Risk Factors for Venous Thromboembolism: From Epidemiology to Pathophysiology. International Journal of Molecular Sciences. 2023. https://doi.org/10.3390/ijms24043169. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ijms24043169' },
      { t: 'DVT (deep vein thrombosis), www.nhs.uk (updated 2026-04-30). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' },
      { t: 'Benefits and risks of hormone replacement therapy (HRT), www.nhs.uk (updated 2023-02-08). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/medicines/hormone-replacement-therapy-hrt/benefits-and-risks-of-hormone-replacement-therapy-hrt/' },
      { t: 'Akram F, Fan BE, Tan CW et al. The clinical application of venous ultrasound in diagnosis and follow-up of lower extremity deep vein thrombosis (DVT): a case-based discussion. Thrombosis Journal. 2023. https://doi.org/10.1186/s12959-023-00550-y. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s12959-023-00550-y' },
      { t: 'Liederman Z, Chan N, Bhagirath V. Current Challenges in Diagnosis of Venous Thromboembolism. Journal of Clinical Medicine. 2020. https://doi.org/10.3390/jcm9113509. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm9113509' },
      { t: 'Bedrouni W, Bedrouni M, Douketis J. New Horizons in Venous Thromboembolism Management: A Narrative Review. Journal of Clinical Medicine. 2025. https://doi.org/10.3390/jcm14217668. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm14217668' },
      { t: 'Zhang Y, Guo S, Xu J. Multifunctional applications and research advances of low-molecular-weight heparin. Frontiers in Pharmacology. 2025. https://doi.org/10.3389/fphar.2025.1585762. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3389/fphar.2025.1585762' },
      { t: 'Kabashneh S, Singh V, Alkassis S. A Comprehensive Literature Review on the Management of Distal Deep Vein Thrombosis. Cureus. 2020. https://doi.org/10.7759/cureus.8048. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.7759/cureus.8048' },
      { t: 'Moroi Ș, Weiss E, Stanciu S et al. Pregnancy-Related Thromboembolism—Current Challenges at the Emergency Department. Journal of Personalized Medicine. 2024. https://doi.org/10.3390/jpm14090926. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jpm14090926' }
    ],
    must: ['Treatment: which anticoagulant and for how long', 'Treating a clot in pregnancy: tablets or injections, and for how long'],
    gaps: [
      { t: 'How long to give anticoagulation' },
      { t: 'How to work out the pretest probability, such as with the Wells score' },
      { t: 'Clots after surgery, bed rest or a long journey, and how to prevent them' },
      { t: 'How soon to repeat a negative scan of the proximal veins' },
      { t: 'Clots in pregnancy: how much the risk rises' }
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
      { h: 'When chest symptoms need help', section: 'Management', rows: [8], bridge: 'Diagnosed angina that worsens, comes more often, lasts longer or occurs at rest warrants help.', pts: [
        { t: 'In diagnosed angina, if chest pain does not stop after a few minutes of rest or angina medicine, call 999 immediately. Do not drive yourself to A&E. [NHS]', full: 'The NHS angina emergency advice is to call 999 immediately for diagnosed angina with chest pain not stopping after a few minutes of rest or angina medicine; sudden persistent chest pain or discomfort like squeezing, pressure, burning or indigestion; pain spreading to either arm, neck, jaw, shoulder, stomach or back; or chest pain with sweating, sickness, lightheadedness or breathlessness; this could be a heart attack needing immediate hospital treatment, so do not drive yourself to A&E and the 999 call-handler will advise what to do' }],
        flow: { cap: 'Emergency advice for chest symptoms', steps: [
          { ask: 'Do any of these emergency patterns apply?', paths: [{ if: 'Diagnosed angina with chest pain that does not stop after a few minutes of rest or angina medicine', then: 'Call 999 immediately' }, { if: 'Sudden, persistent chest pain or discomfort like squeezing, pressure, burning or indigestion', then: 'Call 999 immediately' }, { if: 'Pain spreading to either arm, neck, jaw, shoulder, stomach or back', then: 'Call 999 immediately' }, { if: 'Chest pain with sweating, sickness, lightheadedness or breathlessness', then: 'Call 999 immediately' }] },
          { t: 'These symptoms could be a heart attack needing immediate hospital treatment. Do not drive yourself to A&E. The 999 call-handler will advise what to do.' }], src: 'NHS' } },
      { h: 'How suspected angina is assessed', section: 'Investigations', rows: [10, 11], bridge: 'When a GP suspects angina, they refer the person to a heart specialist.', pts: [
        'If a GP thinks someone may have angina, they will be referred to a heart specialist, a cardiologist [NHS]',
        'Tests for angina may include blood tests, an ECG to check cardiac electrical activity, measurement of blood oxygen and scans such as an angiogram, MRI or CT [NHS]'] },
      { h: 'What treatment aims to do', section: 'Management', rows: [14, 15, 16, 17, 18], bridge: 'Treatment can address an attack, reduce the chance of attacks or help reduce heart attack or stroke risk.', pts: [
        { t: 'Angina drugs may include glyceryl trinitrate for attacks, e.g. beta blockers to cut attack risk or e.g. low-dose aspirin or statins to cut MI or stroke risk. [NHS]', full: 'People with angina may receive medicines to treat an attack with glyceryl trinitrate, reduce the chance of an attack with medicines such as beta blockers, or reduce stroke or heart-attack risk with medicines such as low-dose aspirin or statins' },
        'People with angina may sometimes be recommended a coronary angioplasty or a coronary artery bypass to increase blood flow to the heart [NHS]',
        'Angina means a higher risk of heart attack or stroke, making treatment and healthy lifestyle changes important to reduce that risk [NHS]',
        'With treatment, angina symptoms should improve over time and may eventually stop [NHS]',
        'If angina symptoms are well controlled, angina will not usually have a major impact on life, and most activities, including exercise and sex, can usually continue [NHS]'] },
      { h: 'Medicines for angina', section: 'Management', rows: [26, 42, 44, 46], pts: [
        'Glyceryl trinitrate under the tongue, as tablets or spray, should be used to relieve angina at once, and also before activities known to bring it on [Ford 2020]',
        { t: 'Nitrates are contraindicated in people taking a phosphodiesterase-5 inhibitor, such as sildenafil or tadalafil [Hachulla 2021]', uk: 0 },
        { t: 'Beta-blockers should usually be avoided in patients with asthma, bronchospasm or obstructive airways disease, unless no alternative treatment is available [Conti-Ramsden 2024]', uk: 0 },
        { t: 'In chronic coronary syndromes, which include stable angina, a high-intensity statin at the highest tolerated dose is the first-line lipid-lowering treatment [Giubilato 2023]', uk: 0 }] }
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
      { t: 'Rehan R, Weaver J, Yong A. Coronary Vasospastic Angina: A Review of the Pathogenesis, Diagnosis, and Management. Life. 2022. https://doi.org/10.3390/life12081124. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/life12081124' },
      { t: 'Hachulla E, Agard C, Allanore Y et al. French recommendations for the management of systemic sclerosis. Orphanet Journal of Rare Diseases. 2021. https://doi.org/10.1186/s13023-021-01844-y. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1186/s13023-021-01844-y' },
      { t: 'Conti-Ramsden F, de Marvao A, Chappell LC. Pharmacotherapeutic options for the treatment of hypertension in pregnancy. Expert Opinion on Pharmacotherapy. 2024. https://doi.org/10.1080/14656566.2024.2398602. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1080/14656566.2024.2398602' },
      { t: 'Giubilato S, Lucà F, Abrignani MG et al. Management of Residual Risk in Chronic Coronary Syndromes. Clinical Pathways for a Quality-Based Secondary Prevention. Journal of Clinical Medicine. 2023. https://doi.org/10.3390/jcm12185989. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm12185989' }
    ],
    must: ['Unstable angina: telling it apart and what to do', 'When beta blockers are the wrong choice'],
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
    idea: 'Atrial fibrillation is a heart rhythm problem in which the heartbeat is not steady, from a problem in the heart\'s electrical system. It sometimes causes no symptoms, but it raises the risk of complications such as blood clots, stroke and heart failure, so medicines may be given to control the rate and rhythm and to lower the risk of blood clots or stroke.',
    steps: [
      { h: 'The palpitations stopped: is it over?', section: 'Presentation', rows: [4, 21, 25, 26], pts: [
        { t: 'The main symptoms include an irregular heartbeat, where the pulse is not steady, and palpitations: suddenly feeling the heart pound, race, flutter, skip or miss a beat, for a few seconds up to a few minutes. [NHS]', full: 'In people with atrial fibrillation (AF), the main symptoms include an irregular heartbeat, where the pulse is not steady, and palpitations: suddenly feeling the heart pounding, racing, fluttering, skipping or missing a beat, which may last from a few seconds up to a few minutes' },
        { t: 'Other main symptoms include feeling very tired, finding it harder to exercise, chest pain or tightness, and feeling short of breath, lightheaded, dizzy or about to faint. [NHS]', full: 'In people with atrial fibrillation (AF), the main symptoms include feeling very tired, finding it harder to exercise, chest pain or tightness, and feeling short of breath, lightheaded, dizzy or about to faint' },
        'Atrial fibrillation sometimes causes no symptoms and is discovered during a routine check-up or tests for something else [NHS]',
        'In intermittent atrial fibrillation, symptoms and heart rhythm correlate poorly because symptoms are not specific and may result from coexisting comorbidities [Rienstra 2024]'] },
      { h: 'Does it matter if they feel fine?', section: 'Complications', rows: [16, 24, 41], bridge: 'Atrial fibrillation sometimes causes no symptoms, but the risk of stroke is still there.', pts: [
        'People with atrial fibrillation (AF) are at higher risk of stroke and death; anticoagulation lowers both risks, but raises the risk of bleeding [Apenteng 2022]',
        'Atrial fibrillation currently has no cure, but treatment should help manage symptoms and lower the risk of complications such as blood clots, stroke and heart failure [NHS]'],
        more: [
        { t: 'In chronic Chagas cardiomyopathy (Chagas is endemic across continental Latin America), atrial fibrillation, apical aneurysms and hypercoagulability give more embolic events [Echeverría 2020]', full: 'Chagas disease is endemic to all continental Latin American countries; in chronic Chagas cardiomyopathy, the association of atrial fibrillation and apical aneurysms, along with a hypercoagulable state from T. cruzi infection, produces higher rates of embolic events than in heart failure of other causes' }] },
      { h: 'What will you check?', section: 'Investigations', rows: [6, 7, 33], pts: [
        'Atrial fibrillation (AF) is most often diagnosed from a 12-lead ECG showing an irregular rhythm with no P waves, or with rapid irregular fibrillatory waves [Lindow 2019]',
        { t: 'Tests check the heart rhythm and whether something else is causing the symptoms: they may include an electrocardiogram, echocardiogram, chest X-ray and blood tests [NHS]', full: 'Testing for atrial fibrillation will check the heart rhythm and whether something else could be causing the symptoms; tests may include an electrocardiogram, echocardiogram, chest X-ray and blood tests' },
        'If a GP thinks a person could have atrial fibrillation, they will refer them to a heart specialist, who at the appointment will ask about symptoms and check the heart rate [NHS]'] },
      { h: 'What set it off?', section: 'Pathophysiology', rows: [10, 12, 13, 17, 18, 19, 22, 23], pts: [
        'Atrial fibrillation results from a problem in the electrical system that makes the heart beat [NHS]',
        { t: 'Causes include high blood pressure, heart failure, mitral valve problems, Wolff-Parkinson-White syndrome, heart attack, chronic kidney disease, overactive thyroid, diabetes, sleep apnoea [NHS]', full: 'Atrial fibrillation can also be caused by another condition such as high blood pressure; heart failure, mitral valve problems or Wolff-Parkinson-White syndrome; a heart attack; chronic kidney disease; an overactive thyroid; diabetes; or sleep apnoea' },
        'Atrial fibrillation can sometimes be caused by another health condition or medicine; in these cases, treating that condition or stopping the medicine can improve symptoms [NHS]'],
        more: [
        { t: 'Electrical and structural remodelling of atrial tissue is proposed to drive it, and fibrosis has been studied thoroughly and confirmed to play a significant role [Sagris 2021]', full: 'Several mechanisms involving electrical and structural remodelling of atrial tissue have been proposed to contribute to atrial fibrillation, and fibrosis has been studied thoroughly, confirming its significant role in this process' },
        'Fibrosis is a significant factor maintaining atrial fibrillation, and it has been proposed that increased fibroblasts or myofibroblasts and extracellular matrix in fibrotic tissue disrupt myocardial-bundle continuity and interfere with cardiomyocyte gap-junction formation, leading to conduction abnormalities, slower conduction and eventually unidirectional conduction blocks [Sagris 2021]',
        'Accumulating evidence links inflammation to the onset and maintenance of atrial fibrillation; inflammation contributes to structural and electrophysiological atrial remodelling that forms the basis for the disease [Sagris 2021]',
        'Atrial fibrosis has emerged as a significant pathophysiological component of atrial fibrillation, linked with recurrence, resistance to medication and complications [Sagris 2021]',
        { t: 'In low-income regions where surgery is limited, atrial fibrillation is a major cause of illness and death in people with symptomatic rheumatic heart disease [Rwebembera 2022]', full: 'Symptomatic rheumatic heart disease is a burden in low-income regions where surgical treatment options are limited; atrial fibrillation is a major cause of morbidity and mortality in patients with rheumatic heart disease' }] },
      { h: 'What does treatment do?', section: 'Management', rows: [8, 9, 11, 30], pts: [
        'For atrial fibrillation, medicines may be given to control the rate and rhythm of the heart, such as beta blockers, and to lower the risk of blood clots or stroke, using anticoagulants [NHS]',
        { t: 'Oral anticoagulation, preferably a direct oral anticoagulant, is advised for all eligible patients except those at low risk of stroke or thromboembolism. Antiplatelets alone are not indicated for stroke prevention. [Rienstra 2024]', full: 'In atrial fibrillation, oral anticoagulation, preferably a direct oral anticoagulant, is advised for all eligible patients except those at low risk of stroke or thromboembolism; antiplatelets alone are not indicated for stroke prevention', uk: 0 },
        { t: 'Other treatments: ablation (burning, freezing or electrical pulses destroy a section of heart), electrical cardioversion to reset the rhythm, or a pacemaker or implantable cardioverter defibrillator [NHS]', full: 'Other possible treatments for atrial fibrillation include ablation, using burning, freezing or high-energy electrical pulses to destroy a section of the heart; electrical cardioversion to reset the heart rhythm; and fitting a pacemaker or implantable cardioverter defibrillator' },
        { t: 'People should be able to continue most usual activities, exercise included, but should avoid intense exercise, try not to exercise during symptoms, and check with a doctor if unsure [NHS]', full: 'People with atrial fibrillation should be able to continue most usual activities, including exercise, but should avoid intense exercise, try not to exercise while having atrial fibrillation symptoms and check with their doctor if unsure what exercise they can do' }] },
      { h: 'When is it 999?', section: 'Management', rows: [15], bridge: 'Some symptoms that come with a fast or irregular heartbeat mean calling 999.', pts: [
        { t: 'Call 999: fast or irregular heartbeat now with chest pain, breathlessness, fainting, severe headache, one-sided weakness, sight loss, confusion or trouble speaking. Do not drive to A&E [NHS]', full: 'The emergency advice on the NHS atrial fibrillation page is to call 999 if you currently have a fast or irregular heartbeat with chest pain, shortness of breath, sweating, feeling or being sick, fainting or dizziness or falling over, a severe headache, one-sided facial or body weakness or numbness, blurred vision or loss of sight, or confusion or difficulty speaking; do not drive yourself to A&E, and the person answering 999 will advise what to do' }] }
    ],
    remember: [
      'In intermittent atrial fibrillation, symptoms and heart rhythm correlate poorly.',
      'People with atrial fibrillation (AF) are at higher risk of stroke and death; anticoagulation lowers both risks, but raises the risk of bleeding.',
      'Atrial fibrillation (AF) is most often diagnosed from a 12-lead ECG showing an irregular rhythm with no P waves, or with rapid irregular fibrillatory waves.'
    ],
    predict: { q: 'Someone\'s palpitations from atrial fibrillation have stopped and they feel fine. Is the problem over?', opts: ['No, symptoms are a poor guide to the rhythm', 'Yes, no symptoms means a normal rhythm', 'Yes, as long as the pulse is not fast'], a: 0, step: 0, why: 'In intermittent atrial fibrillation, symptoms and heart rhythm correlate poorly. Atrial fibrillation sometimes causes no symptoms, and people who have it are at higher risk of stroke.', rows: [21, 4, 41] },
    explain: { q: 'Why can someone whose palpitations have stopped still need treatment for atrial fibrillation?', check: ['In intermittent atrial fibrillation, symptoms and heart rhythm correlate poorly', 'People with atrial fibrillation are at higher risk of stroke and death', 'Anticoagulation lowers both risks, but raises the risk of bleeding'], rows: [21, 41] },
    sources: [
      { t: 'Atrial fibrillation, www.nhs.uk (updated 2025-01-13). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/atrial-fibrillation/' },
      { t: 'Rienstra M, Tzeis S, Bunting KV et al. Spotlight on the 2024 ESC/EACTS management of atrial fibrillation guidelines: 10 novel key aspects. Europace. 2024. https://doi.org/10.1093/europace/euae298. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1093/europace/euae298' },
      { t: 'Apenteng PN, Virdone S, Hobbs FR et al. Two-year outcomes of UK patients newly diagnosed with atrial fibrillation: findings from the prospective observational cohort study GARFIELD-AF. The British Journal of General Practice. 2022. https://doi.org/10.3399/BJGP.2021.0548. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3399/BJGP.2021.0548' },
      { t: 'Echeverría LE, Marcus R, Novick G et al. WHF IASC Roadmap on Chagas Disease. Global Heart. 2020. https://doi.org/10.5334/gh.484. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.5334/gh.484' },
      { t: 'Lindow T, Kron J, Thulesius H et al. Erroneous computer-based interpretations of atrial fibrillation and atrial flutter in a Swedish primary health care setting. Scandinavian Journal of Primary Health Care. 2019. https://doi.org/10.1080/02813432.2019.1684429. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1080/02813432.2019.1684429' },
      { t: 'Sagris M, Vardas EP, Theofilis P et al. Atrial Fibrillation: Pathogenesis, Predisposing Factors, and Genetics. International Journal of Molecular Sciences. 2021. https://doi.org/10.3390/ijms23010006. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ijms23010006' },
      { t: 'Rwebembera J, Nascimento BR, Minja NW et al. Recent Advances in the Rheumatic Fever and Rheumatic Heart Disease Continuum. Pathogens. 2022. https://doi.org/10.3390/pathogens11020179. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/pathogens11020179' }
    ],
    must: ['Who is offered an anticoagulant', 'Anticoagulation before cardioversion', 'Emergency cardioversion: when it is used'],
    gaps: [
      { t: 'How stroke risk is scored', url: 'https://cks.nice.org.uk/topics/atrial-fibrillation/' },
      { t: 'Anticoagulation before cardioversion' },
      { t: 'Emergency cardioversion: when it is used' },
      { t: 'Choosing between rate and rhythm control' },
      { t: 'The patterns: paroxysmal, persistent and permanent' }
    ]
  },
  // built:Atrial fibrillation:end
  // built:Heart failure:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Heart failure': {
    shape: 'mechanism',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and six open-access review papers. Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers reduced and preserved ejection fraction, the hormone response that makes it worse, the kidneys, tests and their limits, treatment, the medicines that help people live longer, acute pulmonary oedema, and when to call 999. The gaps list what the agreed statements leave out.',
    idea: 'Heart failure means the heart cannot pump blood properly. It does not mean the heart has stopped or is about to stop.',
    steps: [
      { h: 'Weak pump or stiff pump?', section: 'Pathophysiology', rows: [4, 5, 19, 20, 28], pts: [
        'Heart failure can develop suddenly, for example after a heart attack or infection, or through long-term cardiac strain from conditions such as high blood pressure or coronary heart disease [NHS]'],
        more: [
        { t: 'Other possible causes include valve disease, cardiomyopathy, rhythm problems, chronic kidney disease, anaemia, haemochromatosis and thyroid problems. [NHS]', full: 'Other possible causes of heart failure include heart valve disease, cardiomyopathy, rhythm problems, chronic kidney disease, anaemia, haemochromatosis causing too much iron in the blood, and thyroid problems' },
        'Chagas disease is endemic to all continental Latin American countries; patients with chronic Chagas cardiomyopathy may suffer sudden cardiac death, thromboembolic phenomena, syncope and congestive heart failure [Echeverría 2020]'],
        table: { cap: 'Two kinds of heart failure', head: ['', 'Reduced ejection fraction', 'Preserved ejection fraction'], rows: [
          ['Main problem', 'Systolic dysfunction', 'Diastolic dysfunction'],
          ['Often follows', 'Direct damage, such as an acute coronary syndrome, cardiomyopathy or valve disease', 'Comorbidities such as obesity, chronic kidney disease or COPD, or disorders such as cardiac amyloidosis']], src: 'Castiglione 2021', rule: 'Reduced is mainly systolic, and preserved is mainly diastolic.' } },
      { h: 'Why does the body make it worse?', section: 'Pathophysiology', rows: [21, 25], pts: [
        { t: 'In reduced ejection fraction, sympathetic and renin–angiotensin–aldosterone activation is not adequately opposed by natriuretic peptides. The chambers thicken and dilate, which impairs pumping. [Castiglione 2021]', full: 'Although preserved-ejection-fraction heart failure likely has multifactorial pathophysiology, reduced-ejection-fraction heart failure has a central imbalance of cardiovascular neuroendocrine systems: sympathetic and renin–angiotensin–aldosterone activation is not adequately opposed by increased natriuretic-peptide release, promoting progressive chamber hypertrophy and dilatation that impair pumping, cause symptoms and increase susceptibility to arrhythmias and conduction disorders' },
        { t: 'Heart failure can cause chronic kidney disease through raised venous pressure and low output. In turn, poor kidney function may worsen heart failure through sodium and fluid retention (more in the full wording). [Lam 2019]', full: 'Renal disease in heart failure has complex mechanisms: heart failure can cause chronic kidney disease through increased venous pressure and low cardiac output causing renal hypoperfusion, inflammation and sympathetic activation; conversely, renal dysfunction may worsen heart failure through sodium and fluid retention, accelerated atherosclerosis, inflammation, anaemia, uraemic toxins and neurohormonal activation' }] },
      { h: 'Who gets missed?', section: 'Presentation', rows: [3, 23, 26, 44], pts: [
        { t: 'Symptoms include breathlessness on everyday activity or lying down, tiredness, light-headedness, swollen legs or tummy, sudden weight gain and coughing at night (more in the full wording). [NHS]', full: 'Symptoms of heart failure include feeling out of breath when doing everyday activities or lying down; being more out of breath than expected when doing physical activity; feeling weak, light-headed or very tired, particularly after moving or doing physical activity; feeling light-headed or dizzy; swelling in the feet, ankles, legs or tummy, or feeling bloated; sudden weight gain; coughing at night; and coughing up frothy pink phlegm' },
        { t: 'Older people with preserved ejection fraction may lack classic symptoms. Reduced exercise tolerance may also reflect ageing or noncardiac causes, and comorbidities can mimic the signs. [Upadhya 2019]', full: 'In older adults, reduced exercise tolerance may reflect normal physiological ageing or noncardiac causes, and comorbidities can mimic heart-failure signs and complicate diagnosis; older people with preserved-ejection-fraction heart failure may lack classic symptoms and have subtle presentations' },
        { t: 'Think you have symptoms of heart failure? Get them checked. Breathless lying down or from everyday activity, or sudden weight gain: urgent GP appointment or help from NHS 111. [NHS]', full: 'Someone who thinks they have symptoms of heart failure should get them checked, and needs an urgent GP appointment or help from NHS 111 if they feel breathless when lying down or from everyday activity, or have suddenly gained weight' }],
        more: [
        { t: 'It can be hard to diagnose early. Breathlessness and exercise intolerance overlap with chronic obstructive pulmonary disease, chronic kidney disease, anaemia and diabetes. [Lam 2019]', full: 'Even symptomatic heart failure can be difficult to diagnose and treat early because of poor public awareness and suboptimal nonspecialist diagnosis with potentially limited access to tests such as echocardiography; its variable presentation includes breathlessness and exercise intolerance overlapping with chronic obstructive pulmonary disease, chronic kidney disease, anaemia and diabetes' }] },
      { h: 'Can you trust a low BNP?', section: 'Investigations', rows: [7, 8, 22, 24, 43, 47, 49], pts: [
        'Transthoracic echocardiography is the standard imaging test in suspected heart failure, and may show cardiomyopathy or valve disease [Harding 2025]',
        { t: 'BNP is produced mainly by ventricular cardiomyocytes in response to volume or pressure overload. BNP and NT-proBNP are normally very low, but increase significantly in heart failure. [Castiglione 2021]', full: 'BNP is produced primarily by ventricular cardiomyocytes in response to volume or pressure overload; circulating BNP and NT-proBNP are normally very low but increase significantly in heart failure as a mechanism to restore normal haemodynamics' },
        'Up to one-third of outpatients with preserved-ejection-fraction heart failure may have BNP below typical diagnostic thresholds, which can challenge using BNP to diagnose heart failure [Upadhya 2019]'],
        more: [
        'Natriuretic peptides are more accurate in heart failure with reduced than with preserved ejection fraction, because their release is linked to left ventricular wall stress [Lucà 2024]',
        'In heart failure with preserved ejection fraction, NT-proBNP is significantly lower in patients with obesity than in those without [Lucà 2024]',
        { t: 'Tests may include blood and urine samples, an ECG, a chest X-ray, echocardiogram or MRI, and lung tests such as peak flow and spirometry. [NHS]', full: 'Tests for heart failure may include blood and urine samples, an ECG, scans such as chest X-ray or echocardiogram or MRI, and lung tests such as peak flow and spirometry; some tests may require going to hospital' },
        'If a doctor suspects heart failure, they will arrange tests of how well the heart and lungs are working and refer the person to a cardiologist [NHS]'] },
      { h: 'What does each treatment do?', section: 'Management', rows: [10, 11, 12, 13, 14, 18], pts: [
        { t: 'Medicines may include diuretics such as furosemide to reduce fluid, candesartan or enalapril to widen vessels so the heart does less work, and beta blockers to slow it so it needs less oxygen. [NHS]', full: 'For heart failure symptoms, different medicines may be given to increase urination and reduce fluid build-up, such as the diuretic furosemide; widen blood vessels so the heart does less work pumping, such as candesartan or enalapril; and slow the heart so it needs less oxygen, such as beta blockers' },
        { t: 'Surgery may improve flow through blocked arteries, repair or replace valves, or fit a pacemaker or implantable cardioverter defibrillator. [NHS]', full: 'Surgery for heart failure may be needed to improve blood flow through blocked or damaged arteries, repair or replace damaged valves, or fit a pacemaker or implantable cardioverter defibrillator to control heart rate or correct an irregular heartbeat' },
        'In severe heart failure, people may be offered a left ventricular assist device to help the heart pump properly, or a heart transplant if treatments are not helping [NHS]',
        { t: 'Everyone diagnosed with heart failure should be offered cardiac rehabilitation, which may include safe-exercise advice and support (more in the full wording). [NHS]', full: 'Everyone diagnosed with heart failure should be offered cardiac rehabilitation; depending on their condition and local availability, it may include safe-exercise assessment and advice, classes or an individual exercise programme, lifestyle information and support such as healthy eating, and support groups sharing experiences; programmes may run in hospital, clinics or the community with in-person or online sessions' }],
        more: [
        'Heart failure currently has no cure, but treatment aims to ease symptoms and help prevent worsening, with the treatment depending on the type and stage of heart failure and the person\'s overall health [NHS]',
        { t: 'Treatment should include referral to a palliative or symptom-control team. Palliative care focuses on quality of life for anyone with a lifelong incurable illness (more in the full wording). [NHS]', full: 'As part of heart failure treatment, referral should be made to a doctor-and-nurse palliative or symptom-control team; palliative care focuses on quality of life for anyone with a lifelong incurable illness and includes symptom management, comfort, practical needs such as home equipment, family support and end-of-life care if appropriate' }] },
      { h: 'Medicines and living longer', section: 'Management', rows: [37, 38, 45, 56], pts: [
        { t: 'Reduced ejection fraction: NICE has recommended three classes, as trials showed fewer deaths and hospital stays. They are a renin-angiotensin system inhibitor (such as an ACE inhibitor), a beta-blocker and a mineralocorticoid receptor antagonist. [Seghezzo 2026]', full: 'For people with heart failure with reduced ejection fraction (HFrEF), UK guidance from NICE recommended three classes of treatment: renin-angiotensin system inhibitors (ACE inhibitors, angiotensin receptor blockers or angiotensin receptor-neprilysin inhibitors), beta-blockers and mineralocorticoid receptor antagonists, based on strong evidence from randomised controlled trials of fewer hospitalisations and deaths' },
        { t: 'Large-scale trials such as COPERNICUS have shown that beta blockers, including carvedilol, reduce mortality and hospitalisation rates [Kourek 2024]', uk: 0 },
        { t: 'In heart failure with reduced ejection fraction, loop and thiazide diuretics do not provide a mortality benefit, but are essential for treating congestion [Kourek 2024]', uk: 0 },
        { t: 'In heart failure with preserved ejection fraction, SGLT2 inhibitors reduce the combined risk of cardiovascular death or hospital admission for heart failure [Lucà 2024]', uk: 0 }] },
      { h: 'When is it an emergency?', section: 'Complications', rows: [16, 30, 31, 41, 42, 48], pts: [
        { t: 'Call 999 for severe breathing difficulty with gasping, choking or inability to speak, pale, blue or grey lips or skin, or someone who has passed out (more in the full wording). [NHS]', full: 'The NHS emergency advice for heart failure is to call 999 for severe breathing difficulty with gasping or choking or inability to speak, pale or blue or grey lips or skin that may be easier to see on palms or soles or gums in brown or black skin, or someone who has passed out and is not responding normally; do not drive yourself to A&E, and the person answering 999 will advise what to do' },
        'Signs of acute heart failure may include a raised jugular venous pressure, crackles in the lungs and peripheral oedema [Cole 2022]',
        'In severe cardiogenic pulmonary oedema there may be pink, frothy sputum [Zanza 2023]',
        { t: 'Intravenous loop diuretics such as furosemide are considered the cornerstone of treatment for cardiogenic pulmonary oedema [Zanza 2023]', uk: 0 }],
        more: [
        { t: 'Vasodilators in cardiogenic pulmonary oedema: avoid or use with caution in right ventricular infarction or aortic stenosis. Lower or stop them if symptomatic hypotension develops. [Zanza 2023]', full: 'Vasodilators for cardiogenic pulmonary oedema, which can be needed to reduce high filling pressures or left ventricular afterload, should be avoided or used with caution in right ventricular infarction or aortic stenosis, and lowered or stopped entirely if symptomatic hypotension develops', uk: 0 },
        { t: 'In pulmonary oedema, a cough could be an early clue to it worsening. Lungs generally have fine crackles, and may wheeze. No crackles does not mean pulmonary venous pressure is normal. [Zanza 2023]', full: 'In pulmonary oedema, cough is a common complaint and could be an early clue to it worsening; auscultation of the lungs generally reveals fine crackles (crepitant rales), but wheezes may also be present, and an absence of rales does not imply a lack of pulmonary venous pressure elevation' }] }
    ],
    remember: [
      'Heart failure with preserved ejection fraction is mainly diastolic dysfunction, and with reduced ejection fraction mainly systolic dysfunction.',
      'Up to one-third of outpatients with preserved-ejection-fraction heart failure may have BNP below typical diagnostic thresholds.',
      'Severe breathing difficulty with gasping, choking or being unable to speak needs a 999 call.'
    ],
    predict: { q: 'The heart’s ejection fraction is normal. Can this still be heart failure?', opts: ['Yes, with diastolic dysfunction', 'No, the ejection fraction must be low', 'Only after a heart attack'], a: 0, step: 0, why: 'Heart failure with preserved ejection fraction is predominantly characterised by diastolic dysfunction. It often results from comorbidities such as obesity, chronic kidney disease or chronic obstructive pulmonary disease.', rows: [19] },
    explain: { q: 'How can someone have heart failure with a normal ejection fraction?', check: ['Heart failure with preserved ejection fraction is mainly diastolic dysfunction', 'It often follows comorbidities such as obesity or chronic kidney disease', 'Up to one-third of outpatients with it may have BNP below typical thresholds'], rows: [19, 24] },
    sources: [
      { t: 'Heart failure, www.nhs.uk (updated 2026-06-26). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/heart-failure/' },
      { t: 'Echeverría LE, Marcus R, Novick G et al. WHF IASC Roadmap on Chagas Disease. Global Heart. 2020. https://doi.org/10.5334/gh.484. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.5334/gh.484' },
      { t: 'Castiglione V, Aimo A, Vergaro G et al. Biomarkers for the diagnosis and management of heart failure. Heart Failure Reviews. 2021. https://doi.org/10.1007/s10741-021-10105-w. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s10741-021-10105-w' },
      { t: 'Lam CSP, Chandramouli C, Ahooja V et al. SGLT ‐2 Inhibitors in Heart Failure: Current Management, Unmet Needs, and Therapeutic Prospects. Journal of the American Heart Association: Cardiovascular and Cerebrovascular Disease. 2019. https://doi.org/10.1161/JAHA.119.013389. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1161/JAHA.119.013389' },
      { t: 'Upadhya B, Kitzman DW. Heart failure with preserved ejection fraction: New approaches to diagnosis and management. Clinical Cardiology. 2019. https://doi.org/10.1002/clc.23321. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1002/clc.23321' },
      { t: 'Harding WC, Halawa AR, Aiche MM et al. Pleural Effusion: Shedding Light on Pleural Disease Beyond Infection and Malignancy. Medicina. 2025. https://doi.org/10.3390/medicina61030443. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/medicina61030443' },
      { t: 'Lucà F, Oliva F, Abrignani MG et al. Heart Failure with Preserved Ejection Fraction: How to Deal with This Chameleon. Journal of Clinical Medicine. 2024. https://doi.org/10.3390/jcm13051375. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/jcm13051375' },
      { t: 'Seghezzo G, Costello RE, Martineau F et al. Treatment of heart failure with reduced ejection fraction in England: nationwide studies using the OpenSAFELY platform from 2018 to 2024. BMJ Open. 2026. https://doi.org/10.1136/bmjopen-2026-117766. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1136/bmjopen-2026-117766' },
      { t: 'Kourek C, Briasoulis A, Papamichail A et al. Beyond Quadruple Therapy and Current Therapeutic Strategies in Heart Failure with Reduced Ejection Fraction: Medical Therapies with Potential to Become Part of the Therapeutic Armamentarium. International Journal of Molecular Sciences. 2024. https://doi.org/10.3390/ijms25063113. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/ijms25063113' },
      { t: 'Cole A, Ong VH, Denton CP. Renal Disease and Systemic Sclerosis: an Update on Scleroderma Renal Crisis. Clinical Reviews in Allergy & Immunology. 2022. https://doi.org/10.1007/s12016-022-08945-x. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1007/s12016-022-08945-x' },
      { t: 'Zanza C, Saglietti F, Tesauro M et al. Cardiogenic Pulmonary Edema in Emergency Medicine. Advances in Respiratory Medicine. 2023. https://doi.org/10.3390/arm91050034. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.3390/arm91050034' }
    ],
    must: ['Treating acute pulmonary oedema', 'Which medicines come first in heart failure', 'Starting a beta blocker: who it is for and when'],
    gaps: [
      { t: 'The BNP level that makes heart failure unlikely, and the one that needs a quick referral' },
      { t: 'The NYHA classes' },
      { t: 'The doses of each medicine' },
      { t: 'The blood pressure needed before an ARNI, ACE inhibitor or ARB' }
    ]
  },
  // built:Heart failure:end
  // built:Hypertension:start (by tools/build-story.mjs from the topic's story.json; edit that, not this)
  'Hypertension': {
    shape: 'presentation',
    status: 'Written by AI from public sector information under the Open Government Licence v3.0 and six open-access papers (five British and Irish Hypertension Society position statements and a Clinical Medicine review). Every point comes from a statement that at least two independent AI models checked against its source\'s own words; short versions, tables and diagrams are Mess\'s own summaries of those statements. It has not been checked against a clinical guideline. It covers measuring and confirming blood pressure, causes, looking for damage, lifestyle, starting drugs, targets, resistant hypertension, emergencies and the groups that change the plan. The open sources used did not cover the stages of hypertension, which drug to start first and the steps after it, drug choice in diabetes and kidney disease, or blood tests after a drug change: they are listed at the end with where to read them.',
    idea: 'High blood pressure is usually silent, and the leading modifiable risk factor for premature illness and death from cardiovascular disease. Outside a hypertensive crisis, one raised reading is not a diagnosis: it is confirmed with home or ambulatory readings. Then: know what untreated pressure damages, and bring it down, with lifestyle interventions for everyone.',
    steps: [
      { h: 'What counts as high', section: 'Investigations', rows: [10, 11, 44, 45], pts: [
        { t: 'One raised reading is not a diagnosis: blood pressure varies markedly, so diagnosis and treatment decisions should not be made on a single occasion, except in a hypertensive crisis [Kulkarni 2024]', full: 'A diagnosis of hypertension, and the management decisions that follow, should not be made on a single occasion, because blood pressure varies markedly within an individual; a hypertensive crisis is the exception', learn: { k: 'u', why: 'A diagnosis of hypertension, and the management decisions that follow, should not be made on a single occasion, because blood pressure varies markedly within an individual; a hypertensive crisis is the exception' }, r: 11 },
        { t: 'If blood pressure is raised, a diagnosis of hypertension should be confirmed by ambulatory or home blood pressure monitoring [Kulkarni 2024]', learn: { k: 'u', why: 'A diagnosis of hypertension, and the management decisions that follow, should not be made on a single occasion, because blood pressure varies markedly within an individual; a hypertensive crisis is the exception', at: [{ n: 'Hypertension', row: 11 }] }, r: 10 },
        { t: 'High blood pressure does not usually cause any symptoms, and many people have it without realising [NHS]', learn: { k: 'm' }, r: 44 }],
        more: [
        { t: 'Rarely, high blood pressure can cause symptoms such as headaches, blurred vision and chest pain [NHS]', learn: { k: 'm' }, r: 45 }] },
      { h: 'Measuring it properly', section: 'Investigations', rows: [5, 8, 9], bridge: 'Semi-automatic devices are unreliable when the heart rhythm is abnormal, so blood pressure is then measured by hand', pts: [
        { t: 'In atrial fibrillation and other abnormal rhythms, semi-automatic devices are unreliable, so blood pressure should be measured manually by auscultation [Faconti 2024]', full: 'Semi-automatic blood pressure devices are unreliable in people with abnormal heart rhythms, including bradycardia, frequent extrasystoles and atrial fibrillation; in these people blood pressure should be measured manually by auscultation', learn: { k: 'u', why: 'Semi-automatic blood pressure devices are unreliable in people with abnormal heart rhythms, including bradycardia, frequent extrasystoles and atrial fibrillation; in these people blood pressure should be measured manually by auscultation' }, r: 9 }],
        more: [
        { t: 'In people where there is a significant difference in blood pressure between the arms, the arm with the higher measurements should be used [Faconti 2024]', learn: { k: 'm' }, r: 5 },
        { t: 'Blood pressure can be affected by many factors, including ambient noise, low temperature, stress, a full bladder, recent exercise, and caffeine or tobacco taken within the last 30 minutes [Faconti 2024]', learn: { k: 'm' }, r: 8 }] },
      { h: 'When clinic and home disagree', section: 'Investigations', rows: [13, 14, 15, 16], bridge: 'Readings outside the clinic show two patterns a clinic reading hides', pts: [
        { t: 'White coat hypertension: high clinic blood pressure, normal home or ambulatory readings. It predicts sustained hypertension and cardiovascular disease [Kulkarni 2024]', full: 'White coat hypertension is a high office or clinic blood pressure with a normal ambulatory or home blood pressure; it is more common among women and predicts developing sustained hypertension and cardiovascular disease', learn: { k: 'm' }, r: 13 },
        { t: 'Masked hypertension: normal clinic blood pressure, raised home or ambulatory readings. It is more common in men, smokers and people with a higher body mass index [Kulkarni 2024]', full: 'Masked hypertension is a normal office or clinic blood pressure with a raised ambulatory or home blood pressure; it is more common in men, smokers and people with a higher body mass index and systolic blood pressure', learn: { k: 'm' }, r: 14 },
        { t: 'If masked hypertension is shown on ambulatory or home monitoring, treatment decisions should be based on out-of-office blood pressure targets [Kulkarni 2024]', learn: { k: 'u', why: 'Masked hypertension is a normal office or clinic blood pressure with a raised ambulatory or home blood pressure; it is more common in men, smokers and people with a higher body mass index and systolic blood pressure', at: [{ n: 'Hypertension', row: 14 }] }, r: 15 },
        { t: 'In people with diagnosed white-coat hypertension, out-of-office blood pressure measurements should always be used to evaluate treatment [Faconti 2025]', learn: { k: 'u', why: 'White coat hypertension is a high office or clinic blood pressure with a normal ambulatory or home blood pressure; it is more common among women and predicts developing sustained hypertension and cardiovascular disease', at: [{ n: 'Hypertension', row: 13 }] }, r: 16 }],
        table: { cap: 'Two patterns a clinic reading can hide', head: ['Pattern', 'Clinic', 'Home or ambulatory', 'Judge treatment by'], rows: [
          ['White coat hypertension', 'High', 'Normal', 'Out-of-office readings'],
          ['Masked hypertension', 'Normal', 'Raised', 'Out-of-office targets']], src: 'Kulkarni 2024; Faconti 2025' } },
      { h: 'Why it happens', section: 'Pathophysiology', rows: [19, 21, 43], bridge: 'Most cases have no single treatable cause; several risk factors raise the chance', pts: [
        { t: 'Primary (essential) hypertension is the most common form of hypertension: no specific cause that can be treated, thought to come from genes, environment and age-related stiffening of the blood vessels [Clark 2026]', full: 'Primary (essential) hypertension is the most common form of hypertension; it has no specific, identifiable underlying cause that can be treated, and its pathophysiology is not fully understood but is thought to come from a complex interplay of genetic predisposition, environmental influences and age-related stiffening of the blood vessels', learn: { k: 'm' }, r: 19 },
        { t: 'Risk rises with older age, a family history, a Black African, Black Caribbean or South Asian background, a salty diet, being overweight, smoking, too much alcohol and long-term stress [NHS]', full: 'The chance of having high blood pressure is increased by older age, having close relatives with high blood pressure, a Black African, Black Caribbean or South Asian ethnic background, an unhealthy diet (especially one high in salt), being overweight, smoking, drinking too much alcohol and feeling stressed over a long period', learn: { k: 'm' }, r: 21 }],
        more: [
        { t: 'The pathophysiology of resistant hypertension is complex: inherited and environmental factors are both likely to contribute to salt and water retention, which in turn contributes to volume expansion, raised peripheral resistance and increased arterial stiffness, through the interplay of neurohormonal factors including raised aldosterone, vasopressin and sympathetic activity [Faconti 2024]', learn: { k: 'm' }, r: 43 }] },
      { h: 'What it damages, and looking for it', section: 'Complications', rows: [46, 47, 48, 49, 82, 94, 95], bridge: 'Next, what raised pressure damages and the investigations the sources name', pts: [
        { t: 'Untreated, it strains the blood vessels, heart, brain, kidneys and eyes, raising the risk of heart disease, heart attacks, strokes, heart failure, kidney disease and vascular dementia [NHS]', full: 'Blood pressure that is too high puts extra strain on the blood vessels, heart and other organs such as the brain, kidneys and eyes; if not treated, it can increase the risk of serious conditions such as heart disease, heart attacks, strokes, heart failure, kidney disease and vascular dementia', learn: { k: 'u', why: 'Blood pressure that is too high puts extra strain on the blood vessels, heart and other organs such as the brain, kidneys and eyes; if not treated, it can increase the risk of serious conditions such as heart disease, heart attacks, strokes, heart failure, kidney disease and vascular dementia' }, r: 94 },
        { t: 'High blood pressure is the leading modifiable risk factor for premature illness and death from cardiovascular disease worldwide [Faconti 2025]', full: 'High blood pressure is the leading modifiable risk factor for premature morbidity and mortality from cardiovascular disease worldwide, and contributes significantly to chronic kidney disease, heart failure and dementia', learn: { k: 'm' }, r: 95 },
        { t: 'All adults with young-onset hypertension, investigations to consider: clinic and ambulatory or home blood pressure, ECG, echocardiogram, blood tests (listed in the full wording), fundoscopy, height, weight and waist, urine dipstick [Kulkarni 2024]', full: 'The investigations to consider for all adults with young-onset hypertension, to look for end-organ damage and assess cardiovascular risk, are clinic or office blood pressure; ambulatory or home blood pressure monitoring; an ECG; an echocardiogram (to assess end-organ damage and coarctation of the aorta); blood tests including creatinine, eGFR, total cholesterol, triglycerides, HDL, total cholesterol to HDL ratio, LDL, non-HDL cholesterol, glucose, HbA1c and liver function; fundoscopy; height, weight and waist circumference; and an office dipstick urinalysis', learn: { k: 'u', why: 'The investigations to consider for all adults with young-onset hypertension, to look for end-organ damage and assess cardiovascular risk, are clinic or office blood pressure; ambulatory or home blood pressure monitoring; an ECG; an echocardiogram (to assess end-organ damage and coarctation of the aorta); blood tests including creatinine, eGFR, total cholesterol, triglycerides, HDL, total cholesterol to HDL ratio, LDL, non-HDL cholesterol, glucose, HbA1c and liver function; fundoscopy; height, weight and waist circumference; and an office dipstick urinalysis' }, r: 47 },
        { t: 'Albuminuria and/or haematuria without a urinary tract infection may indicate renal parenchymal disease or end-organ damage and should be investigated further; for albuminuria, a formal albumin:creatinine ratio is more robust than a dipstick [Kulkarni 2024]', full: 'Albuminuria and/or haematuria in the absence of a urinary tract infection may indicate renal parenchymal disease or hypertension-associated end-organ damage and should be investigated further; a formal urinary albumin:creatinine ratio is recommended as a more robust measure of albuminuria than a dipstick', learn: { k: 'm' }, r: 46 },
        { t: 'Fundoscopy should be performed in all patients presenting with severely raised blood pressure, with a slit lamp and pupil dilation if necessary: retinal changes are key to diagnosing malignant hypertension [Kulkarni 2022]', full: 'Retinal changes are key to the diagnosis of malignant hypertension, so fundoscopy should be performed in all patients presenting with severely raised blood pressure, with a slit lamp and pupil dilation if necessary', learn: { k: 'u', why: 'Retinal changes are key to the diagnosis of malignant hypertension, so fundoscopy should be performed in all patients presenting with severely raised blood pressure, with a slit lamp and pupil dilation if necessary', uk: 0 }, r: 49, uk: 0 }],
        more: [
        { t: 'The BIHS simplified screening protocol to exclude secondary hypertension in all people with resistant hypertension, in non-specialist settings, is history, symptoms, physical examination and factors affecting adherence; a blood test including kidney function, liver enzymes, full blood count, calcium and TSH; a urine dipstick; an ECG; renal imaging, such as ultrasound, to detect renal scarring and other gross abnormalities; and excluding obstructive sleep apnoea [Faconti 2024]', learn: { k: 'm' }, r: 48 },
        { t: 'Because hypertension-mediated end-organ damage is not fully reversible, prompt identification and management of people with young-onset hypertension is important to reduce their increased lifetime risk of cardiovascular disease [Kulkarni 2024]', learn: { k: 'm' }, r: 82 }] },
      { h: 'Lifestyle, for everyone', section: 'Management', rows: [54, 56], bridge: 'Bringing it down starts with what the person can change', pts: [
        { t: 'Lifestyle interventions should be recommended for all individuals with hypertension; there is a consensus on this despite the uncertainties [Kulkarni 2024]', learn: { k: 'm' }, r: 54 },
        { t: 'A causal association between alcohol consumption and increased blood pressure has been established by randomised controlled trials and Mendelian randomisation studies [Faconti 2024]', learn: { k: 'm' }, r: 56 }] },
      { h: 'Starting a drug, and the target', section: 'Management', rows: [62, 64, 69, 70, 105], bridge: 'Alongside lifestyle, the next decision is when to add a drug', pts: [
        { t: 'There are lots of different medicines for high blood pressure, and the medicine recommended depends on things like how high the blood pressure is, the person\'s age and their ethnicity [NHS]', learn: { k: 'm' }, r: 62 },
        { t: 'Taking an ACE inhibitor and an angiotensin receptor blocker together is not recommended because of an increased risk of high potassium, low blood pressure and impaired kidney function [GOV.UK]', learn: { k: 'u', why: 'Taking an ACE inhibitor and an angiotensin receptor blocker together is not recommended because of an increased risk of high potassium, low blood pressure and impaired kidney function' }, r: 105 },
        { t: 'Long-acting blood pressure drugs are strongly preferred, to minimise the impact of a missed dose and reduce blood pressure variability [Lewis 2024]', learn: { k: 'u', why: 'Long-acting blood pressure drugs are strongly preferred, to minimise the impact of a missed dose and reduce blood pressure variability' }, r: 64 }],
        more: [
        { t: 'In people who cannot tolerate standard doses of amlodipine because of ankle oedema, switching to a more lipophilic agent, such as lercanidipine or lacidipine, may be helpful [Faconti 2024]', learn: { k: 'm' }, r: 69 },
        { t: 'Low-dose thiazides have no placebo-controlled randomised trial evidence of mortality or morbidity benefit, and concerns have been raised about the risk of skin cancer with long-term use of hydrochlorothiazide, on which the MHRA has issued guidance for the UK; people need to be warned of the cancer risk and the need to avoid sun exposure, and hydrochlorothiazide should not be used in people with a history of skin cancer [Faconti 2024]', learn: { k: 'm' }, r: 70 }] },
      { h: 'When it won\'t come down', section: 'Management', rows: [66, 76, 77, 115], bridge: 'If pressure stays above target on treatment, check the readings and adherence first, then optimise the drugs', pts: [
        { t: 'Pseudo-resistant hypertension commonly results from inaccurate measurement (an inaccurate device or wrong-sized cuff, the white-coat phenomenon, or marked brachial artery calcification); non-adherence is also a frequent cause [Faconti 2024]', full: 'Pseudo-resistant hypertension commonly results from inaccurate blood pressure measurement: causes include an inaccurate device or wrong-sized cuff, the white-coat phenomenon, or marked brachial artery calcification (the Osler phenomenon), which makes the brachial artery incompressible; non-adherence to antihypertensive therapy is also a frequent cause', learn: { k: 'l', hook: 'White coat hypertension is a high office or clinic blood pressure with a normal ambulatory or home blood pressure; it is more common among women and predicts developing sustained hypertension and cardiovascular disease', at: [{ n: 'Hypertension', row: 13 }] }, r: 76 },
        { t: 'If blood pressure stays raised on optimal triple therapy, a fourth-line drug should be added; the PATHWAY-2 trial found spironolactone lowered it most [Faconti 2024]', full: 'If blood pressure remains raised despite optimal triple therapy, a fourth-line drug should be added; the classes available include alpha receptor antagonists, beta-blockers and mineralocorticoid receptor antagonists, and the PATHWAY-2 randomised controlled trial compared these three classes head to head and reported that spironolactone was the most effective at lowering blood pressure', learn: { k: 'u', why: 'If blood pressure remains raised despite optimal triple therapy, a fourth-line drug should be added; the classes available include alpha receptor antagonists, beta-blockers and mineralocorticoid receptor antagonists, and the PATHWAY-2 randomised controlled trial compared these three classes head to head and reported that spironolactone was the most effective at lowering blood pressure' }, r: 66 },
        { t: 'The British and Irish Hypertension Society says spironolactone should be the fourth-line drug of choice in resistant hypertension. If it is not tolerated or is contraindicated (such as by clinically significant hyperkalaemia), consider referral to a hypertension specialist for alternatives. [Faconti 2024]', full: 'The British and Irish Hypertension Society says spironolactone should be the fourth-line drug of choice in resistant hypertension; if adding it is not tolerated or is contraindicated (e.g. clinically significant hyperkalaemia), referral to a hypertension specialist for advice on alternative agents should be considered', learn: { k: 'm' }, r: 115 }],
        more: [
        { t: 'If blood pressure remains above target after confirming the diagnosis of resistant hypertension, excluding pseudo-resistant hypertension and using drug and non-drug interventions, referral to a hypertension specialist should be considered [Faconti 2024]', learn: { k: 'm' }, r: 77 }] },
      { h: 'Severe and emergency', section: 'Management', rows: [78, 79, 84, 85, 86, 88, 89, 90], bridge: 'In severe hypertension without life-threatening end-organ damage, blood pressure should be reduced over days to weeks rather than hours.', bridge_uk: 0, pts: [
        { t: 'Hypertensive emergency: raised blood pressure that, if sustained over hours, may lead to life-threatening organ damage, as in pulmonary oedema, encephalopathy, aortic dissection or intracerebral haemorrhage [Kulkarni 2022]', full: 'A hypertensive emergency is raised blood pressure which, if sustained over the next few hours, may lead to progressive life-threatening end-organ damage; it mainly includes conditions such as acute pulmonary oedema, hypertensive encephalopathy, acute renal failure, aortic dissection, intracerebral haemorrhage, severe pre-eclampsia or eclampsia, phaeochromocytoma crisis and acute coronary syndrome', learn: { k: 'm' }, r: 85 },
        { t: 'Malignant hypertension: typically diastolic 120 mmHg or higher, with bilateral grade 3 or grade 4 hypertensive retinopathy [Kulkarni 2022]', full: 'Malignant hypertension is a distinct pathophysiological form of severe hypertension characterised by vascular damage from failure or loss of autoregulation of blood flow, usually in patients with chronic, uncontrolled hypertension; typically diastolic blood pressure is 120 mmHg or higher, and the clinical diagnosis requires concurrent bilateral grade 3 hypertensive retinopathy (flame or dot-shaped haemorrhages, cotton-wool spots, hard exudates and microaneurysms) or grade 4 hypertensive retinopathy (bilateral papilloedema), as defined by the Keith and Wagner classification', learn: { k: 'm' }, r: 86 },
        { t: 'Severe hypertension without life-threatening damage: lowered over days to weeks rather than hours, by mouth rather than intravenously [Kulkarni 2022]', full: 'In patients with severe hypertension without life-threatening end-organ damage, blood pressure should be reduced over days to weeks rather than hours, and managed with oral rather than intravenous therapy', learn: { k: 'u', why: 'In chronic hypertension, cerebral autoregulation is shifted upwards, to higher mean arterial pressures, so organs cannot compensate for a sudden fall in pressure below the new lower limit of autoregulation, and in malignant hypertension autoregulation itself is impaired; this means that lowering blood pressure to low values can compromise blood flow to vital organs', at: [{ n: 'Hypertension', row: 88 }] }, r: 84, uk: 0 },
        { t: 'In chronic hypertension autoregulation is reset higher, so lowering blood pressure to low values can compromise blood flow to vital organs [Kulkarni 2022]', full: 'In chronic hypertension, cerebral autoregulation is shifted upwards, to higher mean arterial pressures, so organs cannot compensate for a sudden fall in pressure below the new lower limit of autoregulation, and in malignant hypertension autoregulation itself is impaired; this means that lowering blood pressure to low values can compromise blood flow to vital organs', learn: { k: 'u', why: 'In chronic hypertension, cerebral autoregulation is shifted upwards, to higher mean arterial pressures, so organs cannot compensate for a sudden fall in pressure below the new lower limit of autoregulation, and in malignant hypertension autoregulation itself is impaired; this means that lowering blood pressure to low values can compromise blood flow to vital organs' }, r: 88 }],
        more: [
        { t: 'For patients with hypertensive emergencies, who need immediate attention with management in most cases beginning in parallel with assessment, the choice of antihypertensive agents mainly includes labetalol (a combined alpha and beta blocker), which is commonly used first line, especially in hypertensive encephalopathy, intracerebral haemorrhage and aortic dissection, along with vasodilators [Kulkarni 2022]', learn: { k: 'm' }, r: 89, uk: 0 },
        { t: 'By far the safest management of uncomplicated malignant hypertension is oral rather than intravenous therapy, unless there is a co-existent emergency condition or hypertension multi-organ damage [Kulkarni 2022]', learn: { k: 'm' }, r: 90, uk: 0 },
        { t: 'The British and Irish Hypertension Society (BIHS) criteria for emergency or same-day referral include malignant (accelerated phase) hypertension, hypertensive crisis, and pre-eclampsia and severe hypertension in pregnancy [Lewis 2024]', learn: { k: 'm' }, r: 79 },
        { t: 'National and international guidelines advise that adult referrals to secondary care hypertension specialists are targeted at patients in whom further investigations are likely to change management; referral is recommended as an emergency or same-day referral when patients have raised blood pressure with life-threatening target-organ damage, and as a routine referral when patients have, for example, suspected secondary hypertension, resistant hypertension or complex polypharmacy [Lewis 2024]', learn: { k: 'm' }, r: 78 }] },
      { h: 'Groups that change the plan', section: 'Management', rows: [40, 80, 93, 98], bridge: 'Some people need the plan adjusted', pts: [
        { t: 'When pregnancy is diagnosed, an ACE inhibitor or angiotensin receptor blocker should be stopped as soon as possible and, if appropriate, another treatment started [GOV.UK]', learn: { k: 'm' }, r: 98 },
        { t: 'Young-onset hypertension, women of childbearing potential: discuss plans for future pregnancy and contraception use and, where appropriate, the potential harmful effects of ACE inhibitors and angiotensin II receptor antagonists in pregnancy; drugs routinely used in pregnancy are named in the full wording [Kulkarni 2024]', full: 'In the investigation and treatment of young-onset hypertension, among women of childbearing potential it is important to discuss plans for future pregnancy and contraception use and, where appropriate, the potential harmful effects of ACE inhibitors and angiotensin II receptor antagonists in pregnancy; an informed decision can then be made about whether drugs that can be routinely used during pregnancy (such as modified-release nifedipine, amlodipine or beta blockers) should be used in place of drugs that block the renin-angiotensin-aldosterone system', learn: { k: 'm' }, r: 93 },
        { t: 'Contraceptive options for women with hypertension include non-hormonal options, progesterone-only pills and intra-uterine devices [Faconti 2024]', learn: { k: 'm' }, r: 40 }],
        more: [
        { t: 'Before making a routine referral for hypertension, clinicians should have confirmed that hypertension is present, by either ambulatory or home blood pressure monitoring [Lewis 2024]', learn: { k: 'm' }, r: 80 }] }
    ],
    remember: [
      'Outside a hypertensive crisis, a diagnosis is not made on a single occasion: it is confirmed by ambulatory or home monitoring.',
      'Lifestyle interventions should be recommended for all individuals with hypertension.',
      { t: 'In patients with severe hypertension without life-threatening end-organ damage, blood pressure should be reduced over days to weeks rather than hours.', uk: 0 }
    ],
    predict: { q: 'A clinic blood pressure reading is raised and there is no hypertensive crisis. What should come next?', opts: ['Start a blood pressure drug today', 'Confirm it with home or ambulatory readings', 'Refer to a specialist', 'Recheck it in a year'], a: 1, step: 0, why: 'Blood pressure varies markedly within a person, so a diagnosis should not be made on a single occasion, except in a hypertensive crisis: it should be confirmed by ambulatory or home monitoring.', rows: [10, 11] },
    explain: { q: 'Explain why, outside a hypertensive crisis, one raised clinic reading is not enough to diagnose hypertension, and what is done instead.', check: ['Blood pressure varies markedly within a person', 'A hypertensive crisis is the exception', 'The diagnosis should be confirmed by ambulatory or home monitoring', 'Clinic and home can disagree: white coat and masked hypertension'], rows: [10, 11, 13, 14] },
    sources: [
      { t: 'Kulkarni S, Faconti L, Partridge S et al. Investigation and management of young-onset hypertension: British and Irish hypertension society position statement. Journal of Human Hypertension. 2024. https://doi.org/10.1038/s41371-024-00922-5. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41371-024-00922-5' },
      { t: 'High blood pressure, www.nhs.uk (updated 2024-07-19). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.nhs.uk/conditions/high-blood-pressure/' },
      { t: 'Faconti L, George J, Partridge S et al. Investigation and management of resistant hypertension: British and Irish Hypertension Society position statement. Journal of Human Hypertension. 2024. https://doi.org/10.1038/s41371-024-00983-6. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41371-024-00983-6' },
      { t: 'Faconti L, Tantirige N, Poulter NR et al. Call to action: British and Irish hypertension society position statement on blood pressure treatment thresholds and targets. Journal of Human Hypertension. 2025. https://doi.org/10.1038/s41371-025-01055-z. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41371-025-01055-z' },
      { t: 'Clark CE, George A. Secondary hypertension for the generalist: When do you refer to hypertension specialist clinics, and how do you screen for secondary hypertension?. Clinical Medicine. 2026. https://doi.org/10.1016/j.clinme.2026.100597. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1016/j.clinme.2026.100597' },
      { t: 'Kulkarni S, Glover M, Kapil V et al. Management of hypertensive crisis: British and Irish Hypertension Society Position document. Journal of Human Hypertension. 2022. https://doi.org/10.1038/s41371-022-00776-9. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41371-022-00776-9' },
      { t: 'Spironolactone and renin-angiotensin system drugs in heart failure: risk of potentially fatal hyperkalaemia—February 2016 article, www.gov.uk (updated 2016-12-14). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/drug-safety-update/spironolactone-and-renin-angiotensin-system-drugs-in-heart-failure-risk-of-potentially-fatal-hyperkalaemia' },
      { t: 'Lewis P, George J, Kapil V et al. Adult hypertension referral pathway and therapeutic management: British and Irish Hypertension Society position statement. Journal of Human Hypertension. 2024. https://doi.org/10.1038/s41371-023-00882-2. Licensed under CC BY 4.0. Reworded by Mess.', url: 'https://doi.org/10.1038/s41371-023-00882-2' },
      { t: 'ACE inhibitors and angiotensin II receptor antagonists: not for use in pregnancy, www.gov.uk (updated 2014-12-11). Contains public sector information licensed under the Open Government Licence v3.0.', url: 'https://www.gov.uk/drug-safety-update/ace-inhibitors-and-angiotensin-ii-receptor-antagonists-not-for-use-in-pregnancy' },
      { t: 'Demiselle J, Florens N, Garnier-Kepka S et al. Hypertensive crisis in the critically ill. Annals of Intensive Care. 2026. https://doi.org/10.1016/j.aicoj.2026.100158. Licensed under CC BY 4.0. Used to check a figure.', url: 'https://doi.org/10.1016/j.aicoj.2026.100158' }
    ],
    must: ['Checking potassium before a fourth drug', 'Who should not have labetalol', 'Which drug to start first, and what is added next', 'Drug choice in diabetes and kidney disease, and blood tests after a change'],
    gaps: [
      { t: 'The stages of hypertension', url: 'https://www.nice.org.uk/guidance/ng136' },
      { t: 'Which drug to start first, by age, ethnicity and diabetes, and the steps after it', url: 'https://www.nice.org.uk/guidance/ng136' },
      { t: 'Drug choice in diabetes and chronic kidney disease', url: 'https://www.nice.org.uk/guidance/ng136' },
      { t: 'Blood tests after starting or changing a drug', url: 'https://www.nice.org.uk/guidance/ng136' }
    ]
  },
  // built:Hypertension:end
};
