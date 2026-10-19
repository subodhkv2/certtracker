export interface Certification {
  slug: string
  name: string
  shortName: string
  industry: 'Trucking' | 'Construction' | 'Healthcare' | 'Food Service'
  industryPath: string
  description: string
  whoNeeds: string
  renewalFrequency: string
  penalties: string
  requirements: string[]
  howCertTrackerHelps: string[]
  relatedCertifications: string[]
  /** Optional CTR-optimized SEO title override (falls back to `${name} Tracking | CertTracker`) */
  seoTitle?: string
  /** Optional CTR-optimized meta description override */
  seoDescription?: string
}

export const certifications: Certification[] = [
  {
    slug: 'cdl',
    name: 'CDL Class A/B Commercial Driver\'s License',
    shortName: 'CDL',
    industry: 'Trucking',
    industryPath: '/trucking',
    description:
      'A Commercial Driver\'s License (CDL) is a federally mandated credential required to operate large or heavy vehicles in the United States. Class A covers combination vehicles with a gross combination weight rating (GCWR) of 26,001 pounds or more, while Class B covers single vehicles with a gross vehicle weight rating (GVWR) of 26,001 pounds or more. The CDL program is governed by the Federal Motor Carrier Safety Administration (FMCSA) under 49 CFR Part 383.',
    whoNeeds:
      'Any driver operating a commercial motor vehicle (CMV) on public roads must hold a valid CDL. This includes long-haul truck drivers, delivery drivers operating heavy vehicles, bus drivers carrying 16 or more passengers, and drivers transporting hazardous materials in quantities requiring placarding. Owner-operators and company drivers alike are subject to this requirement.',
    renewalFrequency:
      'CDLs must be renewed every 4 to 8 years depending on the issuing state. Most states require renewal every 5 years. Drivers must also complete Entry-Level Driver Training (ELDT) requirements that took effect in February 2022 for new applicants.',
    penalties:
      'Operating a CMV without a valid CDL carries fines of up to $5,000 for the driver and up to $10,000 for the employer under FMCSA regulations. A first offense can result in a civil penalty of $2,500 to $5,000. Employers who knowingly allow unlicensed drivers to operate CMVs face fines up to $10,000 per violation. Repeated violations can lead to CDL disqualification for 60 days to one year, or lifetime disqualification for certain offenses.',
    requirements: [
      'Be at least 18 years old (intrastate) or 21 years old (interstate) and hold a valid non-commercial driver\'s license',
      'Pass the DOT physical examination and obtain a valid Medical Examiner\'s Certificate (DOT medical card)',
      'Complete Entry-Level Driver Training (ELDT) from a registered training provider listed on the FMCSA Training Provider Registry',
      'Pass the CDL knowledge test (general knowledge plus any endorsement-specific sections) at your state DMV',
      'Pass the CDL skills test consisting of a pre-trip vehicle inspection, basic vehicle control maneuvers, and an on-road driving test',
      'Provide a 10-year employment history and pass a pre-employment drug and alcohol screening as required by FMCSA',
    ],
    howCertTrackerHelps: [
      'Automatically tracks CDL expiration dates for every driver and sends escalating reminders at 90, 60, 30, 7, and 1 day before expiry so renewals are never missed',
      'Monitors associated endorsements (HAZMAT, tanker, doubles/triples) alongside the CDL, ensuring all credentials stay current simultaneously',
      'Generates compliance-ready reports showing fleet-wide CDL status, making DOT audit preparation fast and stress-free',
      'Stores digital copies of each driver\'s CDL and links them to their DOT medical card, HAZMAT endorsement, and other required documents in one unified profile',
    ],
    relatedCertifications: ['dot-medical-card', 'hazmat'],
  },
  {
    slug: 'dot-medical-card',
    name: 'DOT Medical Examiner\'s Certificate',
    shortName: 'DOT Medical Card',
    industry: 'Trucking',
    industryPath: '/trucking',
    seoTitle: 'DOT Medical Card Expiration Tracking for Fleets (2026)',
    seoDescription:
      'Never let a driver go out-of-service over an expired DOT medical card. Auto-track every 2-year (and 1-year) medical certificate with 90/60/30-day renewal alerts, CDL linkage, and audit-ready records.',
    description:
      'The DOT Medical Examiner\'s Certificate, commonly called the DOT medical card, certifies that a commercial motor vehicle (CMV) driver meets the physical qualifications required by the Federal Motor Carrier Safety Administration (FMCSA) under 49 CFR Part 391. The exam must be performed by a certified medical examiner listed on the FMCSA National Registry. Without a valid medical card, a CDL holder cannot legally operate a CMV in interstate commerce.',
    whoNeeds:
      'Every driver who operates a commercial motor vehicle in interstate commerce must carry a valid DOT medical card. This includes CDL holders, as well as drivers of vehicles with a GVWR over 10,001 pounds, vehicles designed to transport 9-15 passengers for compensation, or vehicles transporting hazardous materials requiring placarding. Intrastate drivers may also be required to hold a DOT medical card depending on state regulations.',
    renewalFrequency:
      'The standard DOT medical card is valid for up to 24 months (2 years). However, drivers with certain health conditions such as high blood pressure, diabetes treated with insulin (under the Federal Diabetes Exemption Program), or other monitored conditions may receive a certificate valid for only 12 months or less, requiring more frequent examinations.',
    penalties:
      'Driving a CMV without a valid DOT medical card is an out-of-service violation. The driver is immediately prohibited from operating the vehicle until a valid certificate is obtained. Fines for operating without a valid medical certificate range from $1,000 to $2,750 per violation. Employers who allow drivers to operate without valid medical cards face fines up to $16,000 per violation. Repeated violations can lead to a driver\'s CDL being downgraded by the state DMV.',
    requirements: [
      'Schedule an examination with a medical examiner listed on the FMCSA National Registry of Certified Medical Examiners',
      'Pass vision testing with at least 20/40 acuity in each eye (with or without correction) and a 70-degree field of vision in each eye',
      'Pass hearing testing — must perceive a forced whisper at 5 feet or less, or pass an audiometric test with specific frequency thresholds',
      'Meet blood pressure requirements: readings above 140/90 require annual certification; readings above 180/110 result in disqualification until controlled',
      'Complete a urinalysis to screen for underlying medical conditions such as diabetes or kidney disease',
      'Disclose all medications, medical conditions, and surgical history on the MCSA-5875 examination form for the examiner\'s review',
    ],
    howCertTrackerHelps: [
      'Tracks the exact expiration date of each driver\'s medical card — including shortened certificates for drivers with monitored health conditions — and sends timely renewal alerts',
      'Links each DOT medical card to the driver\'s CDL record so fleet managers can see at a glance whether both credentials are current',
      'Provides a centralized dashboard that flags any driver whose medical card is expiring within 30, 60, or 90 days, allowing proactive scheduling of re-examinations',
      'Stores scanned copies of the Medical Examiner\'s Certificate and examination forms, keeping all documentation audit-ready in one place',
    ],
    relatedCertifications: ['cdl', 'hazmat'],
  },
  {
    slug: 'hazmat',
    name: 'HAZMAT Endorsement',
    shortName: 'HAZMAT',
    industry: 'Trucking',
    industryPath: '/trucking',
    description:
      'The Hazardous Materials (HAZMAT) endorsement is an add-on credential to a Commercial Driver\'s License that authorizes a driver to transport hazardous materials requiring placarding under 49 CFR Part 172. The endorsement is regulated by both the FMCSA and the Transportation Security Administration (TSA), which conducts a security threat assessment on every applicant. Drivers carrying placarded quantities of explosives, flammable gases, poisons, radioactive materials, or other dangerous goods must hold this endorsement.',
    whoNeeds:
      'Any CDL holder who transports hazardous materials in quantities that require vehicle placarding must obtain a HAZMAT endorsement. This includes fuel tanker drivers, chemical transport operators, drivers hauling explosives or munitions, and drivers transporting industrial gases, corrosives, or radioactive materials. Even if a driver only occasionally hauls HAZMAT loads, the endorsement must be current before accepting any such assignment.',
    renewalFrequency:
      'The HAZMAT endorsement must be renewed every 5 years. However, the TSA security threat assessment must also be renewed every 5 years, and the timing may not align with the CDL renewal cycle. Drivers should begin the TSA background check process at least 60 days before their endorsement expires to avoid gaps in eligibility. Some states require retesting of the HAZMAT knowledge exam at each renewal.',
    penalties:
      'Transporting placarded hazardous materials without a valid HAZMAT endorsement is a serious federal violation. Drivers face fines of $2,500 to $5,000 for a first offense and up to $5,000 for subsequent offenses. The carrier can be fined up to $10,000 per violation. Violations can also result in CDL disqualification for 120 days to one year. Criminal penalties, including imprisonment, may apply for willful violations involving certain classes of hazardous materials under 49 U.S.C. 5124.',
    requirements: [
      'Hold a valid CDL (Class A or B) and be at least 21 years old for interstate transport of hazardous materials',
      'Submit fingerprints and pass a TSA security threat assessment, which includes criminal history records check and intelligence database review',
      'Pass the state-administered HAZMAT knowledge test covering hazardous materials identification, handling, loading, placarding, and emergency procedures',
      'Maintain a valid DOT medical card throughout the endorsement period',
      'Complete HAZMAT-specific training including general awareness, function-specific, safety, and security training as required by 49 CFR Part 172 Subpart H',
      'Have no disqualifying criminal offenses as defined by 49 CFR Part 1572, including convictions related to terrorism, espionage, or certain felonies within the past 7 years',
    ],
    howCertTrackerHelps: [
      'Tracks both the HAZMAT endorsement expiration and the TSA security threat assessment renewal deadline independently, so neither lapses unexpectedly',
      'Sends renewal reminders early enough (90 days out) for drivers to complete the TSA background check process before their endorsement expires',
      'Maintains a compliance dashboard showing which drivers are HAZMAT-endorsed and current, making it easy to assign loads to qualified drivers',
      'Stores all HAZMAT training records and endorsement documentation alongside the driver\'s CDL and medical card for streamlined DOT audit responses',
    ],
    relatedCertifications: ['cdl', 'dot-medical-card'],
  },
  {
    slug: 'osha-10',
    name: 'OSHA 10-Hour Safety Training',
    shortName: 'OSHA 10',
    industry: 'Construction',
    industryPath: '/construction',
    description:
      'The OSHA 10-Hour Safety Training course is an entry-level occupational safety and health program developed by the Occupational Safety and Health Administration (OSHA) for workers in construction and general industry. The construction-focused version covers common jobsite hazards including fall protection, electrical safety, scaffolding, personal protective equipment, and hazard communication. Upon completion, workers receive a Department of Labor (DOL) OSHA 10-Hour card, which is widely recognized across the construction industry.',
    whoNeeds:
      'The OSHA 10-Hour course is designed for entry-level workers, laborers, and tradespeople in the construction industry. While OSHA does not mandate this training federally, many states and municipalities require it by law. New York City, Connecticut, Massachusetts, Missouri, Nevada, New Hampshire, and Rhode Island all have OSHA 10 requirements for construction workers. Many general contractors and project owners also require OSHA 10 cards as a condition of employment on their jobsites.',
    renewalFrequency:
      'OSHA 10-Hour cards do not technically expire under federal OSHA guidelines. However, many employers, unions, and state/local jurisdictions require the card to be renewed every 3 to 5 years to ensure workers are current on safety standards. New York City, for example, requires Site Safety Training (SST) cards that must be refreshed. Best practice in the industry is to retake the course every 5 years.',
    penalties:
      'While there is no federal OSHA fine specifically for lacking an OSHA 10 card, employers can face OSHA citations for failing to provide adequate safety training. Serious violations carry penalties of up to $16,131 per violation (2024 adjusted amount). Willful or repeated violations can result in fines up to $161,323 per violation. In states and cities that mandate OSHA 10, employers who allow untrained workers on site face additional state-level fines ranging from $500 to $5,000 per worker per day.',
    requirements: [
      'Complete 10 hours of OSHA-authorized safety training through an OSHA-authorized trainer or an approved online training provider',
      'Cover mandatory topics including Introduction to OSHA, OSHA Focus Four Hazards (falls, struck-by, caught-in/between, electrocution), and at least one elective topic',
      'Pass quizzes or assessments at the end of each module with a minimum passing score (typically 70%)',
      'Receive the official DOL OSHA 10-Hour Construction card, which is mailed within 6-8 weeks of course completion',
      'Some states require the training to be completed within a specified timeframe of beginning work on a construction site (e.g., within 120 days in NYC)',
    ],
    howCertTrackerHelps: [
      'Tracks OSHA 10-Hour card dates for every worker and alerts managers when renewals are recommended based on employer policy or local jurisdiction requirements',
      'Provides a crew-level compliance view so project managers can verify that every worker assigned to a jobsite has a current OSHA 10 card before mobilization',
      'Stores digital copies of OSHA 10-Hour DOL cards alongside other safety certifications, eliminating the risk of lost or damaged physical cards',
      'Generates compliance reports for general contractors and project owners who require proof of OSHA 10 training for all subcontractor employees',
    ],
    relatedCertifications: ['osha-30', 'fall-protection'],
  },
  {
    slug: 'osha-30',
    name: 'OSHA 30-Hour Safety Training',
    shortName: 'OSHA 30',
    industry: 'Construction',
    industryPath: '/construction',
    description:
      'The OSHA 30-Hour Safety Training course is an advanced occupational safety and health program designed for supervisors, foremen, and workers with safety responsibilities on construction sites. It provides a more comprehensive education than the OSHA 10-Hour course, covering in-depth topics such as excavation and trenching, crane safety, steel erection, concrete and masonry, stairways and ladders, and detailed regulatory standards. Graduates receive a Department of Labor (DOL) OSHA 30-Hour card recognized industrywide.',
    whoNeeds:
      'The OSHA 30-Hour course is intended for construction supervisors, foremen, site safety officers, project managers, and any worker with responsibility for directing or overseeing the safety of others. Many general contractors require OSHA 30 certification for anyone in a supervisory role on a construction project. Some states, including New York and Connecticut, mandate OSHA 30 for site safety managers and supervisors on certain project types. Government contracts and large commercial projects frequently list OSHA 30 as a bid requirement.',
    renewalFrequency:
      'Like the OSHA 10, the OSHA 30-Hour card has no federal expiration date. However, most employers, unions, and jurisdictions treat the card as valid for 5 years. Many collective bargaining agreements and contractor prequalification programs require supervisors to maintain a current OSHA 30 card, with "current" typically defined as completed within the last 5 years. Retaking the course ensures familiarity with updated OSHA standards and newly identified hazards.',
    penalties:
      'There is no standalone federal penalty for lacking an OSHA 30 card, but employers who fail to ensure supervisory personnel are adequately trained face OSHA citations for training deficiencies. Serious violations carry fines up to $16,131 per violation. Willful violations can reach $161,323 per violation. In jurisdictions requiring OSHA 30 for supervisors, state-level penalties can include stop-work orders and fines of $2,500 to $10,000 per day. Contractors may also be disqualified from bidding on public works projects.',
    requirements: [
      'Complete 30 hours of OSHA-authorized safety training through an OSHA-authorized trainer or an approved online training provider, typically spread over 4 to 5 days',
      'Cover all mandatory topics including OSHA Focus Four Hazards, personal protective equipment, health hazards in construction, scaffolding, excavation, and crane safety',
      'Complete a minimum of 6 elective topics chosen from OSHA\'s approved curriculum covering areas such as steel erection, concrete and masonry, confined spaces, and powered industrial trucks',
      'Pass module-level assessments and a comprehensive final examination with a minimum passing score',
      'Receive the official DOL OSHA 30-Hour Construction card, mailed within 6-8 weeks of course completion',
      'Maintain documentation of training completion including trainer credentials, course outline, and attendance records for employer and regulatory verification',
    ],
    howCertTrackerHelps: [
      'Tracks OSHA 30-Hour card dates for all supervisory personnel and sends renewal reminders aligned with employer policies, union requirements, or local mandates',
      'Flags any supervisor or foreman whose OSHA 30 certification has lapsed beyond the 5-year recommended renewal window, preventing non-compliant jobsite assignments',
      'Integrates OSHA 30 tracking with OSHA 10, fall protection, and other safety certifications so you can see each worker\'s complete safety training profile at a glance',
      'Produces audit-ready reports listing all OSHA 30-certified personnel, perfect for contractor prequalification submissions and government contract compliance documentation',
    ],
    relatedCertifications: ['osha-10', 'fall-protection', 'crane-operator'],
  },
  {
    slug: 'fall-protection',
    name: 'Fall Protection Certification',
    shortName: 'Fall Protection',
    industry: 'Construction',
    industryPath: '/construction',
    description:
      'Fall Protection Certification verifies that a construction worker has been trained in the proper use of fall protection systems and understands OSHA\'s fall protection standards under 29 CFR 1926 Subpart M. Falls are the leading cause of death in the construction industry, accounting for over one-third of all construction fatalities each year. The certification covers personal fall arrest systems, guardrails, safety nets, positioning devices, and fall prevention planning. Competent person training for fall protection is also available for supervisors who must identify and correct fall hazards.',
    whoNeeds:
      'Any construction worker who works at heights of 6 feet or more above a lower level must receive fall protection training under OSHA standards. This includes roofers, ironworkers, carpenters, electricians, painters, window installers, and any tradesperson who works on scaffolds, ladders, aerial lifts, or elevated platforms. Supervisors and competent persons designated to oversee fall protection plans on a jobsite need additional training in hazard identification and system inspection.',
    renewalFrequency:
      'OSHA does not specify an exact renewal interval for fall protection training, but the standard (29 CFR 1926.503) requires retraining when there is reason to believe a worker does not have the understanding or skill required. Most employers and safety programs require annual refresher training for fall protection. Many jurisdictions and general contractors mandate retraining every year, especially for workers on high-risk projects such as steel erection, roofing, and bridge construction.',
    penalties:
      'Fall protection violations are consistently the most-cited OSHA standard in the construction industry. A serious violation of fall protection standards carries a fine of up to $16,131 per instance. Willful violations can result in penalties up to $161,323 per instance. In cases of worker fatality due to fall protection failures, employers may face criminal prosecution with fines up to $250,000 for individuals and $500,000 for corporations, plus up to 6 months imprisonment for a first offense and up to 12 months for repeat offenses under the OSH Act.',
    requirements: [
      'Complete employer-provided or third-party fall protection training that covers the recognition of fall hazards and the proper use of fall protection systems',
      'Demonstrate hands-on proficiency with personal fall arrest systems (PFAS) including harnesses, lanyards, self-retracting lifelines, and anchorage points',
      'Understand the differences between fall arrest, fall restraint, and fall prevention systems, and know when each is appropriate',
      'Learn proper inspection procedures for all fall protection equipment, including how to identify wear, damage, and conditions requiring equipment retirement',
      'Know the rescue plan requirements — OSHA mandates that employers have a prompt rescue plan in place before any worker uses a personal fall arrest system',
      'Competent person training (for supervisors) must additionally cover hazard assessment, fall protection plan development, and the authority to stop work for unsafe conditions',
    ],
    howCertTrackerHelps: [
      'Tracks annual fall protection training dates for every worker and sends automated reminders when retraining is due, ensuring no lapse in compliance',
      'Distinguishes between standard worker-level fall protection training and competent person certification, so you always know who is qualified to supervise fall protection on a jobsite',
      'Maintains a complete training history for each employee, including initial training dates, refresher courses, and any retraining triggered by incidents or observed deficiencies',
      'Generates site-specific compliance reports that verify every worker assigned to elevated tasks has current fall protection training, reducing the risk of OSHA citations',
    ],
    relatedCertifications: ['osha-10', 'osha-30'],
  },
  {
    slug: 'crane-operator',
    name: 'Crane Operator Certification - NCCCO',
    shortName: 'NCCCO Crane',
    industry: 'Construction',
    industryPath: '/construction',
    description:
      'The National Commission for the Certification of Crane Operators (NCCCO) certification is the most widely recognized crane operator credential in the United States. Under OSHA\'s Cranes and Derricks in Construction standard (29 CFR 1926 Subpart CC), all crane operators on construction sites must be certified by an accredited testing organization, and NCCCO is the leading certifying body. The certification covers mobile cranes (lattice boom, telescopic boom), tower cranes, overhead cranes, and articulating cranes, with separate credentials for each type.',
    whoNeeds:
      'Any individual who operates a crane on a construction site must hold a valid operator certification under OSHA\'s final rule, which took effect on February 7, 2019. This includes operators of mobile hydraulic cranes, lattice boom crawler cranes, tower cranes, and overhead/gantry cranes used in construction activities. General industry (non-construction) crane operators may also be required to hold certification depending on state regulations and employer policies. Signal persons and riggers working with cranes must also meet separate OSHA qualification requirements.',
    renewalFrequency:
      'NCCCO certification is valid for 5 years from the date of issuance. To recertify, operators must pass the applicable written (computer-based) retest examination before their current certification expires. Practical examinations are not required for recertification if the operator has been continuously active. Operators should begin the recertification process at least 90 days before expiration to ensure uninterrupted credential status.',
    penalties:
      'Operating a crane on a construction site without valid certification is a direct violation of OSHA\'s Cranes and Derricks standard. Serious violations carry fines of up to $16,131 per instance. Willful violations can result in penalties up to $161,323. If an uncertified operator is involved in a crane accident resulting in injury or death, the employer faces potential criminal prosecution, wrongful death lawsuits, and dramatically increased workers\' compensation insurance premiums. Many project owners and general contractors will immediately remove non-compliant crane operators from the jobsite.',
    requirements: [
      'Meet the minimum age and experience prerequisites set by NCCCO (typically 18 years old with documented crane operating experience)',
      'Pass the NCCCO written examination covering core knowledge areas: crane operations, load charts, rigging, site conditions, and regulatory compliance',
      'Pass the NCCCO practical examination demonstrating safe crane operation skills including load handling, boom positioning, and controlled placement',
      'Maintain a valid medical certification — operators must meet medical fitness requirements similar to those for commercial vehicle operators, including adequate vision and hearing',
      'Complete any employer-required site-specific crane training addressing unique jobsite conditions, hazards, and lift plans',
      'Carry the NCCCO certification card at all times while operating a crane and make it available for inspection upon request by OSHA, project owners, or general contractors',
    ],
    howCertTrackerHelps: [
      'Tracks NCCCO certification expiration dates for every crane operator and sends renewal reminders 90 days in advance, giving operators ample time to schedule and pass their recertification exams',
      'Manages multiple crane type certifications per operator (mobile, tower, overhead) with independent expiration tracking for each credential',
      'Provides instant verification that any operator assigned to a crane on your project holds the correct, current certification for that specific crane type',
      'Stores digital copies of NCCCO cards, medical certificates, and training records so compliance documentation is always accessible during OSHA inspections or project audits',
    ],
    relatedCertifications: ['osha-30', 'osha-10', 'fall-protection'],
  },
  {
    slug: 'servsafe',
    name: 'ServSafe Food Protection Manager',
    shortName: 'ServSafe',
    industry: 'Food Service',
    industryPath: '/food-service',
    description:
      'ServSafe Food Protection Manager Certification is the leading food safety credential in the United States, administered by the National Restaurant Association. The program trains food service managers and supervisors in critical food safety principles including foodborne illness prevention, proper food handling temperatures, cross-contamination prevention, personal hygiene, cleaning and sanitizing procedures, and HACCP (Hazard Analysis Critical Control Points) principles. The certification is accredited by the American National Standards Institute (ANSI) under the Conference for Food Protection (CFP) standards.',
    whoNeeds:
      'Most states and local health departments require at least one certified food protection manager (CFPM) on duty at every food service establishment during all hours of operation. This includes restaurants, cafeterias, catering companies, food trucks, hotel kitchens, hospital food service departments, school cafeterias, and assisted living facility kitchens. The person-in-charge (PIC) at a food establishment is typically required to hold this certification. Some jurisdictions require all food handlers to have a higher-level manager certification if they supervise others.',
    renewalFrequency:
      'ServSafe Food Protection Manager Certification is valid for 5 years from the date of the exam. To recertify, the individual must retake and pass the ServSafe Manager Certification Exam. Some states and local jurisdictions impose shorter validity periods — for example, some Texas counties require renewal every 2 years, and some California counties require renewal every 3 years. Always check local health department requirements.',
    penalties:
      'Operating a food service establishment without a certified food protection manager on duty is a critical violation during health department inspections. Fines vary by jurisdiction but typically range from $200 to $1,000 for a first offense. Repeated violations can result in fines up to $2,000 to $10,000 per violation, mandatory closure until compliance is achieved, and conditional permit status. In severe cases, the establishment\'s food service permit can be suspended or revoked. Health inspection scores are often publicly posted, and critical violations for lack of a certified manager negatively impact ratings on public health department websites.',
    requirements: [
      'Complete the ServSafe Manager course, available as a classroom-based instructor-led program (approximately 8 hours) or a self-paced online course',
      'Pass the ServSafe Food Protection Manager Certification Exam with a score of 75% or higher (the exam consists of 90 multiple-choice questions with a 2-hour time limit)',
      'Demonstrate knowledge of the FDA Food Code, including proper cooking temperatures, cold holding requirements, time/temperature control for safety (TCS) foods, and allergen management',
      'Understand HACCP principles and how to implement food safety management systems in a food service operation',
      'The exam must be proctored by a ServSafe-certified proctor, whether taken in person or through an approved online proctoring platform',
    ],
    howCertTrackerHelps: [
      'Tracks ServSafe certification expiration dates for every manager and PIC across all locations, accounting for varying renewal periods by state and local jurisdiction',
      'Sends automated renewal reminders well in advance of expiration so managers can schedule and complete the recertification exam without a gap in coverage',
      'Provides a multi-location dashboard that shows at a glance which establishments have a certified food protection manager on staff and which need attention',
      'Stores digital copies of ServSafe certificates and links them to each employee\'s profile, making health department inspection documentation instant and paperless',
    ],
    relatedCertifications: ['food-handler', 'hipaa'],
  },
  {
    slug: 'food-handler',
    name: 'Food Handler Permit/Card',
    shortName: 'Food Handler',
    industry: 'Food Service',
    industryPath: '/food-service',
    description:
      'A Food Handler Permit or Food Handler Card is a basic food safety credential required for employees who prepare, cook, serve, or otherwise handle food in a commercial food service setting. The training covers fundamental topics such as personal hygiene, handwashing techniques, preventing cross-contamination, proper food storage temperatures, allergen awareness, and recognizing symptoms of foodborne illness. The permit is typically issued by state or local health departments after the employee completes an approved training program and passes a basic assessment.',
    whoNeeds:
      'Nearly every employee who works with food in a commercial setting needs a food handler permit. This includes line cooks, prep cooks, servers, bartenders who handle food, dishwashers, buffet attendants, deli workers, bakery staff, food truck employees, and catering staff. Requirements vary by state — California, Texas, Illinois, Arizona, and many other states require all food handlers to obtain a permit within 30 days of hire. Some states allow employers to provide the training in-house, while others require state-approved third-party courses.',
    renewalFrequency:
      'Food handler permits must typically be renewed every 2 to 3 years, depending on the issuing jurisdiction. California requires renewal every 3 years. Texas requires renewal every 2 years. Arizona, Illinois, and New York have varying renewal periods. Some jurisdictions require renewal whenever an employee changes employers, even if the permit has not expired. The training course typically takes 1 to 2 hours and can usually be completed online.',
    penalties:
      'Employers who allow food handlers to work without a valid permit face fines during health department inspections. First-offense fines typically range from $100 to $500 per employee lacking a permit. Repeated violations can escalate to $500 to $2,000 per employee. In some jurisdictions, having multiple employees without valid food handler permits constitutes a critical violation that can result in a lowered health inspection score, mandatory reinspection fees of $200 to $500, and potential temporary closure of the establishment until all staff are compliant.',
    requirements: [
      'Complete an approved food handler training course from a state or locally approved training provider (typically 1 to 2 hours online or in-person)',
      'Pass a food handler assessment exam with a minimum passing score (usually 70-80% depending on jurisdiction)',
      'Cover required topics including personal hygiene, handwashing, time and temperature control, cross-contamination prevention, cleaning and sanitizing, and allergen awareness',
      'Obtain the food handler permit or card within the timeframe required by your jurisdiction (often within 14 to 30 days of starting employment)',
      'Keep the permit accessible at the workplace for health department inspections — many jurisdictions require the permit to be posted or available on-site during all hours of operation',
    ],
    howCertTrackerHelps: [
      'Automatically tracks food handler permit expiration dates for every employee and sends renewal reminders before permits lapse, even when renewal periods vary by state or county',
      'Monitors new-hire deadlines so managers know exactly when each new employee must complete their food handler training to stay compliant with local requirements',
      'Provides a location-level compliance dashboard showing the permit status of every food handler at each establishment, making pre-inspection preparation effortless',
      'Stores digital copies of food handler cards and training certificates, eliminating the scramble to locate paperwork during surprise health department inspections',
    ],
    relatedCertifications: ['servsafe', 'hipaa'],
  },
  {
    slug: 'bls-cpr',
    name: 'BLS/CPR Certification - AHA',
    shortName: 'BLS/CPR',
    industry: 'Healthcare',
    industryPath: '/healthcare',
    description:
      'Basic Life Support (BLS) and CPR Certification from the American Heart Association (AHA) is the gold standard in emergency cardiovascular care training for healthcare professionals. The BLS course teaches high-quality CPR for adults, children, and infants; the use of automated external defibrillators (AEDs); relief of foreign-body airway obstruction (choking); and team-based resuscitation techniques. BLS is a prerequisite for most clinical roles and is required by virtually every hospital, clinic, and healthcare facility in the United States.',
    whoNeeds:
      'BLS/CPR certification is required for nearly all healthcare professionals including registered nurses (RNs), licensed practical nurses (LPNs), certified nursing assistants (CNAs), physicians, physician assistants (PAs), paramedics, EMTs, respiratory therapists, physical therapists, occupational therapists, dentists, dental hygienists, pharmacists, and medical students. Many non-clinical healthcare workers such as medical office staff and health administrators also need BLS certification. Nursing schools, medical schools, and allied health programs require current BLS certification for enrollment or clinical rotations.',
    renewalFrequency:
      'AHA BLS Provider certification is valid for 2 years from the date of issue. Renewal requires completing a BLS renewal course (either instructor-led or blended learning with an online component and in-person skills session) and passing the skills assessment and written exam. Many employers require employees to renew their BLS certification before it expires, with some organizations requiring annual CPR refresher training in addition to the 2-year recertification.',
    penalties:
      'Healthcare facilities that employ staff without current BLS certification risk violations during accreditation surveys by The Joint Commission (TJC), Det Norske Veritas (DNV), or state health department inspections. Accreditation deficiencies can result in corrective action plans, conditional accreditation status, and in severe cases, loss of accreditation — which can lead to loss of Medicare/Medicaid reimbursement. Individual healthcare workers with expired BLS may be suspended from clinical duties until recertified, resulting in lost wages and scheduling disruptions. Malpractice liability also increases if a healthcare provider cannot demonstrate current BLS competency.',
    requirements: [
      'Complete the AHA BLS Provider course, which includes both cognitive (knowledge-based) and psychomotor (hands-on skills) components',
      'Demonstrate high-quality CPR skills including proper hand placement, compression depth (at least 2 inches for adults), compression rate (100-120 per minute), and full chest recoil',
      'Demonstrate proper use of a bag-mask device for ventilation and an AED, including pad placement and following device prompts',
      'Successfully perform multi-rescuer CPR scenarios including 2-rescuer adult and infant CPR with proper role switching and team communication',
      'Pass the written examination with a minimum score of 84% and pass the hands-on skills evaluation assessed by an AHA-certified BLS instructor',
      'Complete the course through an AHA-authorized Training Center or via the HeartCode BLS blended learning option (online portion plus in-person skills session)',
    ],
    howCertTrackerHelps: [
      'Tracks BLS/CPR certification expiration dates for every healthcare worker and sends escalating reminders at 90, 60, 30, 7, and 1 day before expiry so no one lapses',
      'Manages organization-wide BLS compliance across departments, shifts, and locations — instantly see which staff members are current and which need renewal',
      'Integrates BLS tracking with RN license, HIPAA training, and other healthcare certifications to provide a complete compliance profile for each employee',
      'Generates accreditation-ready reports for Joint Commission surveys, state inspections, and internal audits showing 100% BLS compliance across your workforce',
    ],
    relatedCertifications: ['rn-license', 'hipaa'],
  },
  {
    slug: 'rn-license',
    name: 'Registered Nurse License',
    shortName: 'RN License',
    industry: 'Healthcare',
    industryPath: '/healthcare',
    description:
      'A Registered Nurse (RN) License is a state-issued professional license that authorizes an individual to practice nursing in that state. To obtain an RN license, candidates must graduate from an approved nursing program (Associate Degree in Nursing or Bachelor of Science in Nursing) and pass the National Council Licensure Examination for Registered Nurses (NCLEX-RN). Each state\'s Board of Nursing regulates RN licensure, sets renewal requirements, and enforces practice standards. The Nurse Licensure Compact (NLC) allows RNs in participating states to practice across state lines with a single multistate license.',
    whoNeeds:
      'Any individual who wishes to practice as a registered nurse in the United States must hold a valid, unencumbered RN license in the state where they practice. This includes hospital nurses, clinic nurses, school nurses, public health nurses, home health nurses, nurse educators, nurse managers, and nurses working in long-term care facilities, rehabilitation centers, and outpatient surgery centers. Travel nurses must hold licenses in each state where they practice, unless covered by the Nurse Licensure Compact. Advanced practice registered nurses (APRNs) must also hold a base RN license.',
    renewalFrequency:
      'RN license renewal periods vary by state but are typically every 2 years. Some states renew annually (e.g., California for initial renewal) and a few states have 3-year cycles. Most states require completion of continuing education (CE) hours for renewal — commonly 20 to 30 CE hours per renewal period. Some states also require specific CE topics such as substance abuse, domestic violence recognition, or infection control. Nurses must track their CE credits and maintain documentation for audit purposes.',
    penalties:
      'Practicing nursing without a valid RN license is a criminal offense in all 50 states, typically classified as a misdemeanor but potentially elevated to a felony for repeat offenses or if patient harm occurs. Fines range from $1,000 to $10,000 depending on the state. Criminal penalties can include imprisonment for up to one year. Healthcare facilities that employ nurses with expired licenses face regulatory sanctions, potential loss of Medicare/Medicaid certification, and significant malpractice liability exposure. The nurse may also face disciplinary action by the state Board of Nursing, including permanent license revocation.',
    requirements: [
      'Graduate from a state-approved nursing education program — either an Associate Degree in Nursing (ADN, typically 2-3 years) or a Bachelor of Science in Nursing (BSN, typically 4 years)',
      'Pass the NCLEX-RN examination, a computerized adaptive test administered by Pearson VUE that measures competency for safe and effective entry-level nursing practice',
      'Submit a license application to the state Board of Nursing, including proof of education, NCLEX-RN results, and any required background check or fingerprinting',
      'Complete required continuing education hours each renewal cycle — typically 20 to 30 hours every 2 years, with some states mandating specific topics',
      'Maintain current BLS/CPR certification, which most employers and some state Boards of Nursing require as a condition of active practice',
      'For multistate licensure under the Nurse Licensure Compact, meet uniform licensure requirements including a federal criminal background check and declaration of primary state of residence',
    ],
    howCertTrackerHelps: [
      'Tracks RN license expiration dates for every nurse in your organization and sends automated renewal reminders, ensuring no nurse\'s license lapses unexpectedly',
      'Monitors continuing education hour completion against state-specific requirements, alerting nurses and managers when CE hours are falling behind the pace needed for renewal',
      'Manages multistate licenses for travel nurses and per-diem staff, tracking each state license independently with its own expiration date and CE requirements',
      'Provides a centralized compliance dashboard for nursing directors and HR departments showing real-time license status across the entire nursing staff, with exportable reports for regulatory surveys',
    ],
    relatedCertifications: ['bls-cpr', 'hipaa'],
  },
  {
    slug: 'hipaa',
    name: 'HIPAA Compliance Training',
    shortName: 'HIPAA',
    industry: 'Healthcare',
    industryPath: '/healthcare',
    description:
      'HIPAA Compliance Training educates healthcare workers and business associates on the requirements of the Health Insurance Portability and Accountability Act of 1996, including the Privacy Rule, Security Rule, and Breach Notification Rule. The training covers how to properly handle protected health information (PHI), electronic PHI (ePHI) security safeguards, patient rights regarding their health information, minimum necessary standards, and procedures for reporting suspected breaches. HIPAA is enforced by the U.S. Department of Health and Human Services (HHS) Office for Civil Rights (OCR).',
    whoNeeds:
      'HIPAA training is required for all members of a covered entity\'s workforce, which the law defines broadly to include employees, volunteers, trainees, and any person whose conduct is under the direct control of the organization, whether or not they are paid. This encompasses physicians, nurses, medical assistants, billing and coding staff, front desk personnel, IT staff with access to health information systems, hospital administrators, and even custodial staff who may encounter PHI. Business associates — including cloud service providers, billing companies, medical transcription services, EHR vendors, and law firms handling patient data — must also train their employees on HIPAA requirements.',
    renewalFrequency:
      'HIPAA does not specify an exact training frequency, but the Privacy Rule (45 CFR 164.530) requires training for new workforce members within a reasonable period after hire and retraining whenever material changes are made to policies and procedures. Industry best practice and most compliance programs mandate annual HIPAA training for all workforce members. The HHS OCR has indicated in enforcement actions that annual training is the expected standard. Many healthcare organizations conduct training quarterly or whenever significant regulatory updates occur.',
    penalties:
      'HIPAA violations carry a tiered penalty structure enforced by the HHS OCR. Tier 1 (lack of knowledge): $137 to $68,928 per violation. Tier 2 (reasonable cause): $1,379 to $68,928 per violation. Tier 3 (willful neglect, corrected): $13,785 to $68,928 per violation. Tier 4 (willful neglect, not corrected): $68,928 per violation. The annual maximum penalty is $2,067,813 per violation category. Criminal penalties under 42 U.S.C. 1320d-6 can include fines up to $250,000 and imprisonment up to 10 years for offenses committed with intent to sell or use PHI for personal gain. Organizations that fail to provide adequate HIPAA training are frequently cited in OCR enforcement actions and settlement agreements.',
    requirements: [
      'Complete initial HIPAA training within a reasonable period after joining the organization\'s workforce, covering the Privacy Rule, Security Rule, and Breach Notification Rule',
      'Complete annual refresher training that addresses current HIPAA regulations, organizational policies and procedures, and any regulatory changes from the prior year',
      'Understand the definition and examples of protected health information (PHI) and electronic PHI (ePHI), and know the minimum necessary standard for accessing and disclosing health information',
      'Know the procedures for reporting suspected HIPAA breaches and security incidents to the organization\'s Privacy Officer or Compliance Officer, including the 60-day breach notification timeline',
      'Understand patient rights under HIPAA, including the right to access their medical records, request amendments, receive an accounting of disclosures, and file complaints with the HHS OCR',
      'Pass an assessment or quiz demonstrating comprehension of key HIPAA concepts, with training completion documented and retained for a minimum of 6 years as required by HIPAA\'s documentation retention standard',
    ],
    howCertTrackerHelps: [
      'Tracks annual HIPAA training completion dates for every workforce member and sends automated reminders when annual retraining is due, ensuring continuous compliance',
      'Monitors new-hire HIPAA training deadlines so that no employee works beyond their onboarding period without completing required HIPAA education',
      'Provides organization-wide compliance reporting showing training completion rates by department, location, and role — critical documentation for OCR audits and investigations',
      'Maintains a 6-year archive of all HIPAA training records as required by the HIPAA documentation retention standard, with digital storage that eliminates paper-based recordkeeping risks',
    ],
    relatedCertifications: ['bls-cpr', 'rn-license'],
  },
]

export function getCertificationBySlug(
  slug: string
): Certification | undefined {
  return certifications.find((cert) => cert.slug === slug)
}

export function getCertificationsByIndustry(
  industry: Certification['industry']
): Certification[] {
  return certifications.filter((cert) => cert.industry === industry)
}

export function getAllCertifications(): Certification[] {
  return certifications
}
