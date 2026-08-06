export interface GlossaryTerm {
  term: string
  title: string
  definition: string
  details: string
  relatedTerms: string[]
  industry: 'Trucking' | 'Construction' | 'Healthcare' | 'Food Service' | 'General'
  relatedLinks: { label: string; href: string }[]
}

export const glossaryTerms: GlossaryTerm[] = [
  // ─────────────────────────────────────────────
  // Trucking (8)
  // ─────────────────────────────────────────────
  {
    term: 'fmcsa',
    title: 'FMCSA (Federal Motor Carrier Safety Administration)',
    definition:
      'The FMCSA is the federal agency within the U.S. Department of Transportation responsible for regulating and overseeing the safety of commercial motor vehicles (CMVs). It establishes rules for driver qualifications, vehicle maintenance, hours of service, and carrier operating authority. The agency was created by the Motor Carrier Safety Improvement Act of 1999.',
    details:
      'The Federal Motor Carrier Safety Administration is the primary regulatory body governing the trucking and bus industries in the United States. Its mission is to reduce crashes, injuries, and fatalities involving large trucks and buses through enforcement, education, and regulatory action. The FMCSA oversees approximately 500,000 motor carriers and 6 million commercial driver\'s license holders across the country.\n\nThe agency administers several critical programs that directly affect trucking companies. The Compliance, Safety, Accountability (CSA) program uses roadside inspection data and crash reports to identify high-risk carriers for intervention. The agency also manages the CDL program, the Drug and Alcohol Clearinghouse, the Entry-Level Driver Training (ELDT) registry, and the National Registry of Certified Medical Examiners. Carriers must register with the FMCSA to obtain operating authority (MC number) and a USDOT number before conducting interstate commerce.\n\nFor fleet managers and safety directors, maintaining compliance with FMCSA regulations is an ongoing responsibility. Violations can result in fines ranging from a few hundred dollars to over $16,000 per offense, and patterns of non-compliance can trigger comprehensive audits or even revocation of operating authority. Tracking driver certifications, medical cards, and endorsement expirations is one of the most effective ways to stay ahead of FMCSA requirements and avoid costly enforcement actions.',
    relatedTerms: ['csa-score', 'dot-audit'],
    industry: 'Trucking',
    relatedLinks: [
      { label: 'Trucking Compliance Solutions', href: '/trucking' },
      { label: 'CDL Compliance Guide', href: '/blog/cdl-compliance-guide' },
    ],
  },
  {
    term: 'csa-score',
    title: 'CSA Score (Compliance, Safety, Accountability)',
    definition:
      'A CSA score is a safety measurement system used by the FMCSA to identify high-risk commercial motor carriers and drivers. The system evaluates seven Behavior Analysis and Safety Improvement Categories (BASICs) using data from roadside inspections, crash reports, and investigation results. Carriers with scores exceeding intervention thresholds face alerts, warning letters, or targeted investigations.',
    details:
      'The Compliance, Safety, Accountability program replaced the older SafeStat system in 2010 and represents the FMCSA\'s data-driven approach to safety oversight. CSA scores are calculated across seven BASICs: Unsafe Driving, Hours-of-Service Compliance, Driver Fitness, Controlled Substances/Alcohol, Vehicle Maintenance, Hazardous Materials Compliance, and Crash Indicator. Each BASIC uses a percentile ranking from 0 to 100, with higher numbers indicating worse performance relative to peer carriers.\n\nThe scoring methodology weights recent violations more heavily than older ones, and more severe violations carry greater point values. Violations from the most recent 12 months carry three times the weight of violations from 13 to 24 months ago. This time-weighting means that a single bad roadside inspection can significantly impact a carrier\'s score for up to two years. When a carrier exceeds the intervention threshold for any BASIC — typically in the 65th to 80th percentile depending on the category — the FMCSA may issue a warning letter, schedule an on-site investigation, or propose penalties.\n\nCSA scores have far-reaching business implications beyond regulatory enforcement. Insurance underwriters review CSA data when setting premium rates, and many shippers and brokers use CSA scores as a screening tool when selecting carriers. A poor CSA score can mean higher insurance costs and lost freight contracts. Proactive certification tracking helps carriers maintain strong Driver Fitness and Hours-of-Service scores by ensuring all driver qualifications remain current and properly documented.',
    relatedTerms: ['fmcsa', 'dot-audit'],
    industry: 'Trucking',
    relatedLinks: [
      { label: 'Avoid DOT Fines', href: '/blog/avoid-dot-fines-fleet-managers' },
      { label: 'Trucking Compliance Solutions', href: '/trucking' },
    ],
  },
  {
    term: 'dot-audit',
    title: 'DOT Audit (Compliance Review)',
    definition:
      'A DOT audit, formally known as a compliance review, is an on-site examination of a motor carrier\'s operations conducted by FMCSA or state safety investigators. The audit evaluates compliance with federal safety regulations covering driver qualifications, hours of service, vehicle maintenance, drug and alcohol testing, and financial responsibility. Audits can be triggered by poor CSA scores, complaints, crashes, or new carrier status.',
    details:
      'DOT audits are one of the most consequential regulatory events a trucking company can face. During a compliance review, investigators examine the carrier\'s safety management controls across six regulatory areas known as the "Six Factors": general compliance, driver qualifications, operational compliance (hours of service), vehicle maintenance, hazardous materials (if applicable), and accident history. The investigator reviews driver qualification files, maintenance records, hours-of-service logs, drug and alcohol testing records, and financial responsibility documentation.\n\nNew carriers are subject to a New Entrant Safety Audit within the first 18 months of receiving operating authority. This audit is designed to verify that the carrier has the basic safety management controls in place. Failing a new entrant audit can result in revocation of operating authority before the carrier has fully established its business. Existing carriers may face audits triggered by CSA score alerts, complaints filed against the carrier, involvement in serious crashes, or random selection.\n\nThe outcome of a DOT audit is a safety rating of Satisfactory, Conditional, or Unsatisfactory. A Conditional rating means the carrier has deficiencies that must be corrected, while an Unsatisfactory rating can lead to an operations out-of-service order — effectively shutting down the carrier. The most commonly cited deficiency in DOT audits is incomplete or missing driver qualification files. Maintaining complete, current records for every driver through systematic certification tracking is the single most effective way to prepare for a DOT audit and ensure a Satisfactory rating.',
    relatedTerms: ['fmcsa', 'driver-qualification-file'],
    industry: 'Trucking',
    relatedLinks: [
      { label: 'Avoid DOT Fines', href: '/blog/avoid-dot-fines-fleet-managers' },
      { label: 'CDL Certification Tracking', href: '/certification-types/cdl' },
    ],
  },
  {
    term: 'driver-qualification-file',
    title: 'Driver Qualification File (DQ File)',
    definition:
      'A Driver Qualification File is a mandatory personnel record that every motor carrier must maintain for each driver who operates a commercial motor vehicle. Required under 49 CFR Part 391, the DQ file must contain specific documents proving the driver is qualified and medically fit to operate a CMV. Missing or incomplete DQ files are among the most frequently cited violations during DOT audits.',
    details:
      'The Driver Qualification File is the cornerstone of regulatory compliance for trucking companies. Under FMCSA regulations, every motor carrier must maintain a DQ file for each driver from the date of hire and retain it for three years after the driver leaves the company. The file must contain the driver\'s employment application (going back 10 years), a motor vehicle record (MVR) from every state where the driver held a license in the past three years, a road test certificate or equivalent, the annual review of driving record, a current medical examiner\'s certificate, and the driver\'s annual certification of violations.\n\nThe DQ file is a living document that requires ongoing maintenance. The annual MVR review must be conducted and documented every 12 months. The medical examiner\'s certificate must be current at all times — for most drivers this means renewal every 24 months, but drivers with certain health conditions may require annual or more frequent medical examinations. If any required document expires or is missing, the driver is technically unqualified to operate a CMV, and the carrier is in violation of federal regulations.\n\nDuring a DOT audit, investigators review a sample of DQ files and assess whether each file is complete and current. A single missing document — such as an expired medical card or a missed annual MVR review — constitutes a violation that can contribute to a Conditional or Unsatisfactory safety rating. For fleets of any size, tracking the multiple expiration dates and renewal deadlines across all DQ files manually is error-prone. Automated certification tracking ensures that every component of every driver\'s DQ file stays current and that no renewal deadline is missed.',
    relatedTerms: ['dot-audit', 'medical-examiner-certificate'],
    industry: 'Trucking',
    relatedLinks: [
      { label: 'DOT Medical Card Tracking', href: '/certification-types/dot-medical-card' },
      { label: 'Avoid DOT Fines', href: '/blog/avoid-dot-fines-fleet-managers' },
    ],
  },
  {
    term: 'eldt',
    title: 'ELDT (Entry-Level Driver Training)',
    definition:
      'Entry-Level Driver Training is a federally mandated training program required for all first-time CDL applicants and drivers seeking to upgrade their CDL class or add certain endorsements. Effective February 7, 2022, the ELDT rule (49 CFR Part 380) requires completion of both theory and behind-the-wheel training through a provider registered on the FMCSA Training Provider Registry. Training results must be reported electronically before a driver can take the CDL skills test.',
    details:
      'The ELDT rule was one of the most significant regulatory changes in the trucking industry in recent years. Before its implementation, there was no federal standard for CDL training — requirements varied widely by state, and some states had no mandatory training at all. The ELDT rule established uniform minimum training standards that apply nationwide, ensuring that every new CDL holder has received a baseline level of professional instruction before operating a commercial motor vehicle on public roads.\n\nThe training curriculum includes both theory (classroom or online instruction) and behind-the-wheel (BTW) components. Theory instruction covers basic operation, safe operating procedures, vehicle systems, and advanced operating practices. The BTW training includes range exercises (backing, coupling/uncoupling, pre-trip inspection) and on-road driving in various traffic and road conditions. Training providers must be registered on the FMCSA Training Provider Registry (TPR), and they must electronically transmit each student\'s training completion to the TPR before the student can take the state CDL skills test.\n\nFor motor carriers, the ELDT requirement adds a verification step to the hiring process. When hiring a new CDL driver, carriers should confirm that the driver\'s ELDT training is recorded in the TPR. For carriers that operate their own training programs, registration as an ELDT provider with the FMCSA is required. Tracking ELDT completion alongside CDL issuance dates and endorsement additions helps carriers maintain complete driver qualification records and demonstrate compliance during DOT audits.',
    relatedTerms: ['fmcsa', 'driver-qualification-file'],
    industry: 'Trucking',
    relatedLinks: [
      { label: 'CDL Compliance Guide', href: '/blog/cdl-compliance-guide' },
      { label: 'CDL Certification Tracking', href: '/certification-types/cdl' },
    ],
  },
  {
    term: 'twic-card',
    title: 'TWIC Card (Transportation Worker Identification Credential)',
    definition:
      'The Transportation Worker Identification Credential is a tamper-resistant biometric card issued by the Transportation Security Administration (TSA) that grants unescorted access to secure areas of maritime facilities and vessels regulated under the Maritime Transportation Security Act (MTSA). TWIC cards are required for port truck drivers, longshoreworkers, and other workers who need access to secure port and maritime areas. The program is administered jointly by the TSA and the U.S. Coast Guard.',
    details:
      'The TWIC program was established under the Maritime Transportation Security Act of 2002 and the SAFE Port Act of 2006 to ensure that individuals with unescorted access to secure areas of the nation\'s maritime transportation system have undergone a thorough security threat assessment. While primarily a maritime security credential, the TWIC card is especially relevant to the trucking industry because thousands of truck drivers regularly pick up and deliver freight at port terminals, refineries, and other MTSA-regulated facilities.\n\nTo obtain a TWIC card, applicants must visit a TWIC enrollment center for fingerprinting and an in-person identity verification. The TSA then conducts a security threat assessment that includes a criminal history records check, an immigration status check, and a review against the terrorist screening database. The entire enrollment-to-issuance process typically takes 8 to 12 weeks, though expedited processing is sometimes available. Applicants with certain criminal convictions or immigration violations may be permanently or temporarily disqualified.\n\nTWIC cards are valid for five years from the date of issuance and must be renewed before expiration to maintain unescorted access to secure facilities. Because the renewal process also requires a new security threat assessment and can take several weeks, drivers should begin the renewal process at least 60 to 90 days before their card expires. For trucking companies that serve port customers, tracking TWIC card expirations alongside CDL and medical card renewals is essential to avoiding disruptions in freight delivery. A driver with an expired TWIC cannot enter a secure port facility, which can delay loads and damage customer relationships.',
    relatedTerms: ['fmcsa', 'driver-qualification-file'],
    industry: 'Trucking',
    relatedLinks: [
      { label: 'Trucking Compliance Solutions', href: '/trucking' },
      { label: 'HAZMAT Endorsement Tracking', href: '/certification-types/hazmat' },
    ],
  },
  {
    term: 'medical-examiner-certificate',
    title: 'Medical Examiner\'s Certificate (DOT Medical Card)',
    definition:
      'The Medical Examiner\'s Certificate, commonly called the DOT medical card, is a federally required document certifying that a commercial motor vehicle driver meets the physical qualification standards established by the FMCSA under 49 CFR Part 391. The examination must be performed by a certified medical examiner listed on the FMCSA National Registry. A driver cannot legally operate a CMV in interstate commerce without a valid, unexpired medical card.',
    details:
      'The DOT physical examination evaluates a driver\'s overall physical fitness to safely operate a commercial motor vehicle. The examination covers vision (at least 20/40 acuity in each eye), hearing (ability to perceive a forced whisper at five feet), blood pressure and cardiovascular health, musculoskeletal function, neurological health, and the absence of conditions that could impair driving ability such as uncontrolled epilepsy, insulin-dependent diabetes (without an exemption), or substance use disorders. The examiner also reviews the driver\'s medication history, as certain medications can disqualify a driver from operating a CMV.\n\nThe standard medical card is valid for up to 24 months, but drivers with certain monitored health conditions may receive certificates valid for only 12 months or less. For example, drivers with stage 1 hypertension (blood pressure between 140/90 and 159/99) are typically certified for one year, while drivers with blood pressure at or above 160/100 may receive only a temporary certificate. Drivers with diabetes who are granted a Federal Diabetes Exemption may also be subject to more frequent medical evaluations.\n\nThe medical examiner\'s certificate must be kept in the driver qualification file, and the driver must carry a copy while operating a CMV. When a medical card expires, the driver\'s CDL is automatically downgraded by the state DMV to a non-commercial status, which means the driver cannot legally operate a CMV until a new valid certificate is obtained. This automatic downgrade makes medical card expiration tracking critically important for fleet operations — a single missed renewal can ground a driver without warning and disrupt delivery schedules.',
    relatedTerms: ['driver-qualification-file', 'fmcsa'],
    industry: 'Trucking',
    relatedLinks: [
      { label: 'DOT Medical Card Tracking', href: '/certification-types/dot-medical-card' },
      { label: 'CDL Compliance Guide', href: '/blog/cdl-compliance-guide' },
    ],
  },
  {
    term: 'hours-of-service',
    title: 'Hours of Service (HOS)',
    definition:
      'Hours of Service regulations are federal rules established by the FMCSA under 49 CFR Part 395 that limit the number of hours a commercial motor vehicle driver may drive and work before taking mandatory rest breaks. The rules are designed to prevent fatigue-related crashes by ensuring drivers get adequate rest. HOS compliance is monitored through Electronic Logging Devices (ELDs) and is one of the most frequently inspected areas during roadside stops and DOT audits.',
    details:
      'The current Hours of Service rules for property-carrying CMV drivers include several key limits: a driver may drive a maximum of 11 hours after 10 consecutive hours off duty; the 14-hour driving window begins when the driver starts any work activity and cannot be extended with off-duty time; a mandatory 30-minute break is required after 8 cumulative hours of driving; and the 60/70-hour limit restricts total on-duty time over a rolling 7-day or 8-day period. Drivers may restart the 60/70-hour clock by taking 34 or more consecutive hours off duty.\n\nSince December 2017, most CMV drivers have been required to use Electronic Logging Devices to record their driving time. ELDs automatically capture driving data when the vehicle is in motion, reducing the potential for falsification that existed with paper logbooks. The ELD mandate applies to most carriers and drivers subject to HOS rules, with limited exceptions for short-haul drivers, driveaway-towaway operations, and vehicles manufactured before the year 2000.\n\nHOS violations are among the most common findings during roadside inspections and are a significant factor in CSA scoring. A driver found operating beyond HOS limits faces an out-of-service order, meaning they must stop driving immediately and rest for the required period before resuming. Carriers accumulate HOS violation points in their CSA profile, and patterns of violations can trigger FMCSA intervention. Proper scheduling and dispatch practices, combined with real-time ELD monitoring, help carriers maintain HOS compliance and avoid the operational disruptions and financial penalties associated with violations.',
    relatedTerms: ['fmcsa', 'csa-score'],
    industry: 'Trucking',
    relatedLinks: [
      { label: 'Trucking Compliance Solutions', href: '/trucking' },
      { label: 'Avoid DOT Fines', href: '/blog/avoid-dot-fines-fleet-managers' },
    ],
  },

  // ─────────────────────────────────────────────
  // Construction (7)
  // ─────────────────────────────────────────────
  {
    term: 'osha-recordkeeping',
    title: 'OSHA Recordkeeping',
    definition:
      'OSHA Recordkeeping refers to the federal requirements under 29 CFR Part 1904 that obligate employers to record and report work-related injuries and illnesses. Covered employers must maintain OSHA Form 300 (Log of Work-Related Injuries and Illnesses), Form 300A (Summary), and Form 301 (Injury and Illness Incident Report). The annual summary must be posted in the workplace from February 1 through April 30 each year.',
    details:
      'OSHA Recordkeeping is a foundational compliance obligation for construction companies and other employers with more than 10 employees in most industries. The regulations require employers to record any work-related injury or illness that results in death, days away from work, restricted work or transfer, medical treatment beyond first aid, loss of consciousness, or a significant diagnosis by a physician. Employers must also report any work-related fatality within 8 hours and any amputation, loss of an eye, or inpatient hospitalization within 24 hours.\n\nThe three core recordkeeping forms serve distinct purposes. OSHA Form 300 is a running log maintained throughout the year that records each recordable injury or illness. Form 301 captures detailed information about each individual incident, including the circumstances, the nature of the injury, and the treatment provided. Form 300A is an annual summary that tallies the year\'s recorded injuries by category and must be certified by a company executive and posted where employees can see it. Since 2017, certain employers are also required to electronically submit injury and illness data to OSHA through the Injury Tracking Application (ITA).\n\nAccurate recordkeeping is important beyond mere regulatory compliance. OSHA uses submitted data to identify industries, employers, and worksites with elevated injury rates for targeted inspection. Inaccurate or incomplete recordkeeping is itself a citable violation, with penalties of up to $16,131 per violation for serious recordkeeping deficiencies and up to $161,323 per violation for willful failures. For construction companies, maintaining precise injury records also supports workers\' compensation management, helps identify safety training gaps, and demonstrates a commitment to workplace safety during prequalification evaluations.',
    relatedTerms: ['competent-person', 'jha-job-hazard-analysis'],
    industry: 'Construction',
    relatedLinks: [
      { label: 'OSHA Construction Certifications', href: '/blog/osha-certification-requirements-construction' },
      { label: 'Construction Compliance Solutions', href: '/construction' },
    ],
  },
  {
    term: 'competent-person',
    title: 'Competent Person',
    definition:
      'Under OSHA regulations, a Competent Person is an individual who is capable of identifying existing and predictable hazards in the workplace and has the authority to take prompt corrective measures to eliminate them. Multiple OSHA construction standards (including scaffolding, excavation, and fall protection) specifically require a designated competent person on the jobsite. The competent person must have both training and the empowerment to stop work when unsafe conditions are found.',
    details:
      'The concept of a "competent person" appears throughout OSHA\'s construction standards and is one of the most important designations on a construction jobsite. OSHA defines a competent person in 29 CFR 1926.32(f) as someone who is capable of identifying existing and predictable hazards in the surroundings or working conditions that are unsanitary, hazardous, or dangerous to employees, and who has authorization to take prompt corrective measures to eliminate them. This dual requirement — both knowledge and authority — is essential. A worker who can spot hazards but lacks the power to stop work does not meet the standard.\n\nSeveral specific OSHA standards mandate a designated competent person for particular activities. The excavation standard (29 CFR 1926.651) requires a competent person to inspect excavations daily and after every rainstorm for evidence of cave-in hazards, failure of protective systems, or hazardous atmospheres. The scaffolding standard (29 CFR 1926.451) requires a competent person to inspect scaffolds before each work shift and to supervise erection and dismantling. The fall protection standard requires a competent person to evaluate fall hazards and develop site-specific fall protection plans where conventional methods are infeasible.\n\nFor construction companies, properly training and designating competent persons is a core compliance requirement. The competent person must receive training specific to the hazards they will oversee — a competent person for excavation needs different training than one for scaffolding or confined space entry. Documentation of competent person training and designation should be maintained in each individual\'s training record. During OSHA inspections, investigators commonly ask to speak with the designated competent person and review their training documentation, making accurate certification tracking essential for demonstrating compliance.',
    relatedTerms: ['osha-recordkeeping', 'toolbox-talk'],
    industry: 'Construction',
    relatedLinks: [
      { label: 'Construction Compliance Solutions', href: '/construction' },
      { label: 'OSHA Certification Requirements', href: '/blog/osha-certification-requirements-construction' },
    ],
  },
  {
    term: 'toolbox-talk',
    title: 'Toolbox Talk (Safety Briefing)',
    definition:
      'A toolbox talk is a short, focused safety meeting conducted at the jobsite, typically at the start of a work shift or before beginning a specific task. Lasting 5 to 15 minutes, toolbox talks address a single safety topic relevant to the day\'s work, such as fall protection, heat illness prevention, electrical safety, or proper lifting techniques. While not explicitly mandated as a standalone OSHA requirement, toolbox talks fulfill multiple OSHA training obligations and are considered an industry best practice.',
    details:
      'Toolbox talks — also called tailgate meetings, safety moments, or pre-task briefings — are one of the most practical and effective safety communication tools available to construction companies. They provide a regular forum for discussing hazards specific to the current work environment and reinforcing safe work practices. A well-run toolbox talk program covers the OSHA "Focus Four" hazards (falls, struck-by, caught-in/between, and electrocution) as well as site-specific hazards, seasonal concerns like heat and cold stress, and any recent incidents or near-misses.\n\nWhile OSHA does not have a standalone regulation requiring toolbox talks by name, the General Duty Clause (Section 5(a)(1) of the OSH Act) requires employers to provide a workplace free from recognized hazards. Multiple specific OSHA standards require employers to inform workers about hazards and safe procedures, and toolbox talks are a widely accepted method of meeting these requirements. During OSHA inspections, investigators frequently ask what safety training workers have received, and documented toolbox talks serve as evidence of an active safety training program.\n\nDocumentation is the key to making toolbox talks count for compliance purposes. Each talk should be recorded with the date, topic, presenter, and a sign-in sheet of attendees. These records demonstrate to OSHA inspectors, insurance auditors, and general contractors that safety communication is happening consistently. Many construction companies track toolbox talk completion alongside other certifications and training records to ensure every worker receives regular safety briefings. Maintaining these records digitally allows instant retrieval during inspections and supports a culture of continuous safety improvement.',
    relatedTerms: ['competent-person', 'jha-job-hazard-analysis'],
    industry: 'Construction',
    relatedLinks: [
      { label: 'Construction Compliance Solutions', href: '/construction' },
      { label: 'OSHA 10-Hour Training', href: '/certification-types/osha-10' },
    ],
  },
  {
    term: 'jha-job-hazard-analysis',
    title: 'JHA (Job Hazard Analysis)',
    definition:
      'A Job Hazard Analysis is a systematic process for identifying potential hazards associated with each step of a work task and determining the best way to eliminate or control those hazards. Also known as a Job Safety Analysis (JSA), the JHA breaks a job into individual steps, identifies the hazards at each step, and prescribes preventive measures. OSHA recommends JHAs as a key component of an effective safety and health program under its Recommended Practices for Safety and Health Programs.',
    details:
      'The Job Hazard Analysis is a proactive safety tool that helps construction companies identify and mitigate hazards before work begins rather than reacting to incidents after they occur. The process involves three core steps: breaking the job down into a sequence of tasks, identifying the hazards associated with each task (including struck-by, fall, caught-in, electrical, chemical, and ergonomic hazards), and determining preventive measures for each identified hazard such as engineering controls, administrative controls, or personal protective equipment.\n\nOSHA strongly recommends JHAs for jobs with the highest injury or illness rates, jobs where a single error could lead to a severe injury or death, jobs that are new to the operation, and jobs complex enough to require written instructions. In construction, JHAs are commonly performed for activities such as excavation and trenching, steel erection, concrete pours, crane lifts, demolition, and work at heights. Many general contractors require subcontractors to submit JHAs as part of their site-specific safety plans before mobilizing to a project.\n\nThe JHA serves as both a planning document and a training tool. Before starting a task, the crew reviews the JHA to understand the hazards they will encounter and the protective measures they should follow. This review process often takes the form of a toolbox talk. Completed JHAs should be documented and retained as part of the company\'s safety records. During OSHA inspections, having current JHAs for active work tasks demonstrates a proactive approach to hazard identification and can influence the outcome of any citations. Tracking JHA completion alongside worker certifications and training records provides a comprehensive picture of a company\'s safety management system.',
    relatedTerms: ['toolbox-talk', 'competent-person'],
    industry: 'Construction',
    relatedLinks: [
      { label: 'Construction Compliance Solutions', href: '/construction' },
      { label: 'OSHA Certification Requirements', href: '/blog/osha-certification-requirements-construction' },
    ],
  },
  {
    term: 'silica-exposure',
    title: 'Silica Exposure (Respirable Crystalline Silica)',
    definition:
      'Respirable crystalline silica exposure refers to the inhalation of fine silica dust particles generated by cutting, grinding, drilling, or crushing materials containing crystalline silica such as concrete, brick, stone, morite, and sand. OSHA\'s silica standard for construction (29 CFR 1926.1153) sets a permissible exposure limit (PEL) of 50 micrograms per cubic meter of air over an 8-hour time-weighted average. Overexposure can cause silicosis, lung cancer, chronic obstructive pulmonary disease, and kidney disease.',
    details:
      'Crystalline silica is one of the most significant occupational health hazards in the construction industry. Activities that generate respirable silica dust are ubiquitous on construction sites, including concrete cutting and sawing, tuckpointing and mortar grinding, jackhammering, rock drilling, tunnel boring, and abrasive blasting with sand. OSHA estimates that approximately 2.3 million workers in the United States are exposed to respirable crystalline silica on the job, with construction workers accounting for a substantial portion of that number.\n\nOSHA\'s construction silica standard, which took full effect in 2018, establishes specific compliance requirements beyond the PEL. The standard includes Table 1, which specifies engineering controls and work practices for 18 common construction tasks that generate silica dust. Employers who fully implement the controls listed in Table 1 for a given task are not required to conduct air monitoring for that task. For tasks not covered by Table 1, employers must assess exposure through air monitoring and implement controls to keep exposure below the PEL. When exposures exceed the action level (25 micrograms per cubic meter), employers must provide medical surveillance including chest X-rays and lung function tests every three years.\n\nCompliance with the silica standard requires a multi-faceted approach including exposure assessments, engineering controls (wet methods, local exhaust ventilation, enclosed cabs), respiratory protection programs, medical surveillance, worker training, and detailed recordkeeping. Workers exposed above the action level must receive training on health hazards of silica, control methods, the purpose and use of respirators, and the medical surveillance program. Training records, exposure assessment results, and medical surveillance documentation must all be maintained and made available to workers and OSHA upon request. Integrating silica training tracking with other safety certifications ensures that construction companies meet every element of this comprehensive standard.',
    relatedTerms: ['osha-recordkeeping', 'competent-person'],
    industry: 'Construction',
    relatedLinks: [
      { label: 'Construction Compliance Solutions', href: '/construction' },
      { label: 'OSHA Certification Requirements', href: '/blog/osha-certification-requirements-construction' },
    ],
  },
  {
    term: 'confined-space-entry',
    title: 'Confined Space Entry',
    definition:
      'Confined space entry refers to the regulated process of entering and working in a space that has limited openings for entry and exit, is not designed for continuous worker occupancy, and is large enough for a worker to enter and perform work. Under OSHA\'s construction standard for confined spaces (29 CFR 1926.1200-1213), employers must evaluate the workplace for permit-required confined spaces, develop entry procedures, and train workers in hazard recognition and emergency response before any entry occurs.',
    details:
      'Confined spaces in construction include manholes, utility vaults, tanks, silos, tunnels, crawl spaces, attics, storm drains, and excavations deeper than four feet. These spaces present unique hazards because they can contain hazardous atmospheres (oxygen deficiency, toxic gases, combustible vapors), engulfment hazards (grain, sand, water), or entrapment hazards from converging walls or floors. Confined space incidents in construction are frequently fatal — in many cases, multiple workers die in a single incident when rescuers enter the space without proper equipment and training.\n\nOSHA\'s confined space standard for construction requires employers to classify each confined space as either a permit-required or non-permit confined space. A permit-required confined space has one or more of the following characteristics: a hazardous atmosphere, potential for engulfment, internal configuration that could trap a worker, or any other recognized serious safety or health hazard. Before any worker enters a permit-required confined space, the employer must develop a written permit program that includes atmospheric testing procedures, ventilation requirements, entry and rescue procedures, and communication protocols. An entry supervisor, authorized entrants, and at least one attendant must be designated for each entry.\n\nTraining is a critical component of confined space compliance. Authorized entrants must be trained to recognize hazards, use entry equipment, communicate with attendants, and evacuate when necessary. Attendants must know how to monitor entrants, maintain communication, and summon rescue services. Entry supervisors must verify that all permit conditions are met before authorizing entry. Rescue team members need additional training in confined space rescue techniques. All training must be documented and repeated whenever there is a change in entry procedures, new hazards are identified, or there is evidence that workers do not have adequate understanding. Tracking confined space entry training certifications alongside other safety credentials ensures every worker assigned to a confined space task is properly qualified.',
    relatedTerms: ['competent-person', 'lockout-tagout'],
    industry: 'Construction',
    relatedLinks: [
      { label: 'Construction Compliance Solutions', href: '/construction' },
      { label: 'Fall Protection Certification', href: '/certification-types/fall-protection' },
    ],
  },
  {
    term: 'lockout-tagout',
    title: 'Lockout/Tagout (LOTO)',
    definition:
      'Lockout/Tagout refers to safety procedures used to ensure that machines and equipment are properly shut down, de-energized, and secured before maintenance or service work is performed. Governed by OSHA standard 29 CFR 1910.147 (General Industry) and applied in construction through 29 CFR 1926 Subpart K, LOTO procedures prevent unexpected startup or release of stored energy that could cause injury or death. Workers must be trained in both lockout and tagout procedures specific to the equipment they service.',
    details:
      'Lockout/Tagout is one of the most critical safety programs in both construction and general industry. OSHA\'s standard covers the servicing and maintenance of machines and equipment in which the unexpected energization, startup, or release of stored energy could harm workers. The standard addresses multiple forms of hazardous energy including electrical, mechanical, hydraulic, pneumatic, chemical, thermal, and gravitational energy. Each energy source associated with a piece of equipment must be identified and controlled before service work begins.\n\nThe LOTO program requires employers to develop machine-specific energy control procedures that detail the steps for shutting down, isolating, blocking, and securing machines to prevent the release of hazardous energy. Each authorized employee performing the service work must apply their own individual lock and tag to the energy isolation device, ensuring that only the person who applied the lock can remove it. When multiple employees are working on the same equipment, each person applies their own lock under a group lockout procedure. Before starting work, the authorized employee must verify that the equipment is fully de-energized by attempting to start it using normal controls.\n\nOSHA requires three levels of LOTO training: authorized employees (who perform the actual lockout), affected employees (who operate the equipment being serviced), and other employees (who work in areas where LOTO is in use). Authorized employees must receive detailed training in recognizing hazardous energy sources, the type and magnitude of energy present, and the specific procedures for energy isolation and control. Retraining is required whenever there is a change in job assignments, a change in energy control procedures, a new hazard is introduced, or whenever there is reason to believe an employee\'s knowledge is inadequate. LOTO training must be documented, including the employee\'s name, the date of training, and the identity of the trainer. Tracking LOTO training certifications ensures every worker authorized to perform energy control procedures has current, documented training.',
    relatedTerms: ['confined-space-entry', 'competent-person'],
    industry: 'Construction',
    relatedLinks: [
      { label: 'Construction Compliance Solutions', href: '/construction' },
      { label: 'OSHA Certification Requirements', href: '/blog/osha-certification-requirements-construction' },
    ],
  },

  // ─────────────────────────────────────────────
  // Healthcare (7)
  // ─────────────────────────────────────────────
  {
    term: 'cms-conditions-of-participation',
    title: 'CMS Conditions of Participation (CoPs)',
    definition:
      'CMS Conditions of Participation are the health and safety standards that healthcare organizations must meet to participate in the Medicare and Medicaid programs. Administered by the Centers for Medicare & Medicaid Services, the CoPs establish minimum requirements for hospitals, home health agencies, hospices, ambulatory surgical centers, and other provider types. Facilities are surveyed for compliance by state survey agencies or CMS-approved accreditation organizations such as The Joint Commission.',
    details:
      'The Conditions of Participation represent the regulatory foundation for healthcare facility operations in the United States. Because the vast majority of hospitals and healthcare facilities depend on Medicare and Medicaid reimbursement for a significant portion of their revenue, meeting the CoPs is effectively a business requirement, not merely a regulatory one. The CoPs cover a wide range of operational areas including patient rights, quality assessment and performance improvement, medical staff credentialing, nursing services, infection control, discharge planning, dietary services, and emergency preparedness.\n\nCompliance with the CoPs is verified through periodic surveys conducted by state survey agencies on behalf of CMS. Alternatively, facilities accredited by CMS-approved accreditation organizations such as The Joint Commission, DNV GL Healthcare, or the Healthcare Facilities Accreditation Program are "deemed" to meet the CoPs through their accreditation survey process. Surveys assess whether the facility has implemented the required systems, policies, and procedures and whether those systems are functioning effectively. Surveyors review documentation, observe clinical practices, interview staff and patients, and examine credentialing files.\n\nOne of the most scrutinized areas during CoP surveys is staff qualifications and credentialing. The CoPs require that all staff providing patient care hold the appropriate licenses, certifications, and training required by their role and by state law. This means maintaining current records for nursing licenses, BLS/ACLS certifications, HIPAA training, specialty board certifications, background checks, and any other credentials required for each staff member\'s role. Deficiencies in staff credentialing records are among the most common survey findings. Automated certification tracking ensures that every healthcare worker\'s credentials are current and properly documented, reducing the risk of survey deficiencies that could jeopardize Medicare/Medicaid participation.',
    relatedTerms: ['joint-commission-accreditation', 'credentialing'],
    industry: 'Healthcare',
    relatedLinks: [
      { label: 'Healthcare Compliance Solutions', href: '/healthcare' },
      { label: 'Healthcare Staff Certifications', href: '/blog/healthcare-compliance-staff-certifications' },
    ],
  },
  {
    term: 'joint-commission-accreditation',
    title: 'Joint Commission Accreditation',
    definition:
      'Joint Commission accreditation is a voluntary quality and safety evaluation process for healthcare organizations conducted by The Joint Commission (TJC), the largest and most recognized healthcare accreditation body in the United States. Accreditation demonstrates that a facility meets rigorous performance standards and is committed to continuous improvement. TJC accreditation provides "deemed status" for Medicare certification, meaning accredited facilities are presumed to meet CMS Conditions of Participation without a separate government survey.',
    details:
      'The Joint Commission accredits more than 22,000 healthcare organizations and programs in the United States, including hospitals, ambulatory care facilities, behavioral health organizations, home care agencies, laboratory services, and nursing care centers. The accreditation process involves an on-site survey conducted every three years (or at unannounced intervals under the current survey model) by a team of Joint Commission surveyors who are themselves experienced healthcare professionals — physicians, nurses, administrators, and other specialists.\n\nDuring an accreditation survey, TJC evaluators use a "tracer" methodology that follows a patient\'s experience through the facility to assess compliance with standards. Surveyors examine clinical care processes, infection control practices, medication management, patient safety protocols, emergency management plans, and staff qualifications. A critical component of every survey is the review of credentialing files — surveyors select individual staff members and verify that their licenses, certifications, and training records are current and complete. Hospitals found to have significant deficiencies must submit evidence of correction, and in serious cases, accreditation can be placed in preliminary denial or revoked.\n\nFor healthcare administrators, maintaining Joint Commission readiness requires a continuous state of compliance rather than a periodic preparation effort. The transition to unannounced surveys means that facilities must be survey-ready at all times. This is particularly challenging for staff credentialing, where the sheer volume of credentials across hundreds or thousands of employees creates countless opportunities for lapses. Centralized certification tracking with automated expiration alerts is one of the most effective tools for maintaining continuous survey readiness. When a surveyor asks to review any staff member\'s credentials, the facility should be able to produce current documentation instantly.',
    relatedTerms: ['cms-conditions-of-participation', 'credentialing'],
    industry: 'Healthcare',
    relatedLinks: [
      { label: 'Healthcare Compliance Solutions', href: '/healthcare' },
      { label: 'Healthcare Staff Certifications', href: '/blog/healthcare-compliance-staff-certifications' },
    ],
  },
  {
    term: 'hipaa-compliance',
    title: 'HIPAA Compliance',
    definition:
      'HIPAA compliance refers to adherence to the regulations established by the Health Insurance Portability and Accountability Act of 1996, which sets national standards for the protection of individually identifiable health information. The law includes the Privacy Rule (governing uses and disclosures of protected health information), the Security Rule (requiring safeguards for electronic PHI), and the Breach Notification Rule (mandating reporting of data breaches). Compliance is enforced by the HHS Office for Civil Rights.',
    details:
      'HIPAA compliance is a comprehensive, ongoing obligation that affects every healthcare organization, health plan, healthcare clearinghouse, and their business associates. The law establishes national standards for protecting the privacy and security of patients\' health information across all formats — paper, electronic, and oral. The Privacy Rule governs who can access protected health information (PHI) and under what circumstances it can be used or disclosed. The Security Rule establishes administrative, physical, and technical safeguards that covered entities must implement to protect electronic PHI (ePHI). The Breach Notification Rule requires covered entities to notify affected individuals, the HHS Secretary, and in some cases the media, when unsecured PHI is breached.\n\nAchieving HIPAA compliance requires a multi-layered approach. Organizations must conduct regular risk assessments to identify vulnerabilities in their handling of PHI. They must implement and maintain written policies and procedures for privacy and security. They must designate a Privacy Officer and a Security Officer (which can be the same person). They must establish business associate agreements with all vendors who access PHI. And critically, they must train all workforce members on HIPAA requirements — not just at hire, but on an ongoing basis with annual refresher training being the expected standard.\n\nThe training and documentation requirements make HIPAA compliance particularly relevant to certification tracking. Every workforce member must complete HIPAA training within a reasonable period after joining the organization, and annual refresher training must be documented and retained for at least six years. During an HHS Office for Civil Rights investigation or audit, organizations must be able to produce training records for every current and former workforce member. Automated tracking of HIPAA training completion dates and renewal deadlines ensures that no employee works without current HIPAA training and that documentation is always available for regulatory review.',
    relatedTerms: ['cms-conditions-of-participation', 'credentialing'],
    industry: 'Healthcare',
    relatedLinks: [
      { label: 'HIPAA Training Tracking', href: '/certification-types/hipaa' },
      { label: 'Healthcare Compliance Solutions', href: '/healthcare' },
    ],
  },
  {
    term: 'credentialing',
    title: 'Credentialing',
    definition:
      'Credentialing is the formal process of verifying that healthcare practitioners possess the required qualifications, education, training, licensure, and competency to provide patient care within a healthcare organization. The process involves primary source verification of medical school graduation, residency completion, board certification, state licensure, malpractice history, and work history. Credentialing is required by CMS, The Joint Commission, and state regulations before a practitioner can be granted privileges to practice at a facility.',
    details:
      'Credentialing is one of the most critical and resource-intensive compliance functions in healthcare administration. The process serves as a gatekeeper to ensure that every practitioner providing care at a facility meets established standards of qualification and competency. Initial credentialing typically requires verification of medical education and training (including medical school, residency, and fellowship), current state licensure in every state where the practitioner will practice, board certification status, DEA registration (for prescribing practitioners), malpractice insurance coverage, malpractice claims history, National Practitioner Data Bank (NPDB) queries, and work history verification.\n\nOnce initially credentialed, practitioners must undergo re-credentialing at least every two years, as required by CMS, The Joint Commission, and most state regulations. The re-credentialing process reverifies all credentials and additionally evaluates the practitioner\'s performance at the facility through peer review, quality metrics, and review of any complaints, malpractice actions, or disciplinary actions since the last credentialing cycle. The medical staff office or credentialing department is responsible for managing this process, which can involve tracking dozens of individual credentials per practitioner across a medical staff of hundreds or thousands.\n\nThe sheer volume of credentials that must be tracked makes credentialing one of the areas where healthcare organizations are most vulnerable to compliance gaps. A single expired license or lapsed board certification can expose the facility to regulatory sanctions, malpractice liability, and payer audit issues. When a practitioner\'s license expires, any services rendered after the expiration date may be considered performed by an unlicensed provider, creating both legal and reimbursement problems. Centralized certification tracking with automated expiration alerts and primary source verification reminders is essential for maintaining a continuously compliant medical staff and meeting the credentialing requirements of CMS, TJC, and insurance payers.',
    relatedTerms: ['joint-commission-accreditation', 'scope-of-practice'],
    industry: 'Healthcare',
    relatedLinks: [
      { label: 'Healthcare Compliance Solutions', href: '/healthcare' },
      { label: 'RN License Tracking', href: '/certification-types/rn-license' },
    ],
  },
  {
    term: 'continuing-education-credits',
    title: 'Continuing Education Credits (CEUs/CMEs)',
    definition:
      'Continuing Education credits — referred to as CEUs (Continuing Education Units), CMEs (Continuing Medical Education), or CE hours depending on the profession — are standardized units of learning that healthcare professionals must complete to maintain their licensure and certifications. State licensing boards, professional organizations, and credentialing bodies require practitioners to complete a specified number of approved CE credits during each renewal cycle to ensure they maintain current knowledge and competency.',
    details:
      'Continuing Education requirements are a cornerstone of professional licensure in healthcare. The underlying principle is that healthcare knowledge and practices evolve continuously, and practitioners must stay current to provide safe, effective care. Each profession and each state has its own CE requirements. For example, registered nurses typically need 20 to 30 CE hours every two years, physicians generally need 50 CME credits per year for board certification maintenance, pharmacists need 15 to 30 CE hours per renewal period, and physical therapists need 20 to 40 hours every two years. Some states mandate specific topics — California requires RNs to complete CE hours in implicit bias training, and many states require courses in pain management, opioid prescribing, or infection control.\n\nCE credits can be earned through multiple channels including accredited classroom courses, online modules, conferences and seminars, grand rounds, journal-based learning activities, teaching and preceptorship, and research activities. The accreditation of CE activities varies by profession — nursing CE is typically accredited by the American Nurses Credentialing Center (ANCC) or state nursing boards, physician CME is accredited by the Accreditation Council for Continuing Medical Education (ACCME), and pharmacy CE is accredited by the Accreditation Council for Pharmacy Education (ACPE). Each accrediting body has its own standards for what constitutes an acceptable learning activity.\n\nTracking CE credits is a significant administrative challenge for both individual practitioners and healthcare organizations. Practitioners must maintain records of all CE activities including certificates of completion, course descriptions, and accreditation information. Organizations that employ licensed healthcare professionals must verify that each practitioner has met their CE requirements as part of the credentialing and re-credentialing process. When CE credits fall short at license renewal time, the practitioner cannot renew their license, which creates an immediate staffing and compliance crisis. Automated tracking that monitors CE accumulation against renewal deadlines helps both individuals and organizations stay ahead of CE requirements and avoid last-minute compliance gaps.',
    relatedTerms: ['credentialing', 'scope-of-practice'],
    industry: 'Healthcare',
    relatedLinks: [
      { label: 'Healthcare Compliance Solutions', href: '/healthcare' },
      { label: 'Healthcare Staff Certifications', href: '/blog/healthcare-compliance-staff-certifications' },
    ],
  },
  {
    term: 'scope-of-practice',
    title: 'Scope of Practice',
    definition:
      'Scope of practice defines the procedures, actions, and processes that a licensed or certified healthcare professional is permitted to perform based on their education, training, credentials, and state law. Each healthcare profession has a scope of practice established by the relevant state practice act and licensing board. Practicing beyond one\'s scope — or employing someone to practice beyond their scope — can result in disciplinary action, criminal charges, and malpractice liability.',
    details:
      'Scope of practice is one of the most fundamental concepts in healthcare regulation and directly ties to certification tracking. Each healthcare profession has a defined scope of practice that describes what the practitioner is qualified and legally authorized to do. A registered nurse\'s scope of practice, for example, is different from a licensed practical nurse\'s, which is different from a certified nursing assistant\'s. A physician assistant\'s scope differs from a nurse practitioner\'s, even when they may perform some overlapping functions. These boundaries are established by state practice acts, interpreted by state licensing boards, and can vary significantly from state to state.\n\nScope of practice is not static — it can expand or contract based on additional training, certifications, and credentials. A registered nurse who completes a nurse anesthesia program and obtains CRNA certification has an expanded scope that includes administering anesthesia. A paramedic who completes critical care transport certification can perform procedures that a basic paramedic cannot. These scope expansions are tied to specific credentials that must be maintained. If the underlying certification lapses, the practitioner\'s scope of practice contracts accordingly, and they can no longer legally perform those expanded functions.\n\nFor healthcare organizations, ensuring that every practitioner operates within their legal scope of practice requires accurate, current tracking of all credentials that define or expand an individual\'s scope. When a specialty certification expires, the organization must be aware immediately so that the practitioner is not assigned duties that exceed their current authorized scope. This is particularly critical in multi-state healthcare systems and telehealth operations, where scope of practice rules may differ by state. Centralized credential tracking that links each practitioner\'s certifications to their authorized scope of practice helps organizations prevent scope violations and the significant legal and patient safety risks they create.',
    relatedTerms: ['credentialing', 'clinical-competency'],
    industry: 'Healthcare',
    relatedLinks: [
      { label: 'Healthcare Compliance Solutions', href: '/healthcare' },
      { label: 'RN License Tracking', href: '/certification-types/rn-license' },
    ],
  },
  {
    term: 'clinical-competency',
    title: 'Clinical Competency',
    definition:
      'Clinical competency is the demonstrated ability of a healthcare practitioner to perform specific clinical skills, procedures, and tasks safely and effectively according to established standards of care. Healthcare organizations are required to assess and validate clinical competency at hire and periodically thereafter, typically annually, under CMS Conditions of Participation, Joint Commission standards, and state regulations. Competency assessment includes direct observation, skills testing, simulation, and review of clinical outcomes.',
    details:
      'Clinical competency assessment goes beyond simply verifying that a practitioner holds the required licenses and certifications — it evaluates whether the practitioner can actually perform the skills their credentials authorize them to perform, in the specific clinical environment where they practice. The Joint Commission standards require healthcare organizations to assess clinical competency at hire, during orientation, and on an ongoing basis, with the specific frequency and methods determined by the organization based on the complexity and risk of the clinical activities involved.\n\nCompetency assessment methods vary based on the skill being evaluated and may include direct observation of clinical performance, skills demonstrations on simulators or mannequins, written or computer-based knowledge assessments, peer review of clinical outcomes, review of procedure logs and complication rates, and mock scenarios such as code blue drills or emergency response exercises. For high-risk, low-volume procedures — such as emergency intubation, chest tube insertion, or neonatal resuscitation — competency assessment is particularly important because practitioners may have limited opportunities to perform these skills in actual patient care situations.\n\nDocumenting clinical competency assessments is a critical compliance requirement. Surveyors from The Joint Commission and state health departments review competency files during accreditation and licensing surveys. Each practitioner\'s competency record should include the competencies assessed, the method of assessment used, the date of assessment, the assessor\'s name and qualifications, and the outcome (competent, not competent, or needs additional training). Managing competency assessment schedules across a large clinical workforce is a complex administrative task that benefits greatly from automated tracking. By integrating competency assessment dates and results with license and certification tracking, healthcare organizations can maintain a comprehensive, always-current view of each practitioner\'s qualifications and demonstrated abilities.',
    relatedTerms: ['scope-of-practice', 'credentialing'],
    industry: 'Healthcare',
    relatedLinks: [
      { label: 'Healthcare Compliance Solutions', href: '/healthcare' },
      { label: 'BLS/CPR Tracking', href: '/certification-types/bls-cpr' },
    ],
  },

  // ─────────────────────────────────────────────
  // Food Service (4)
  // ─────────────────────────────────────────────
  {
    term: 'haccp',
    title: 'HACCP (Hazard Analysis and Critical Control Points)',
    definition:
      'HACCP is a systematic, science-based food safety management system designed to identify, evaluate, and control hazards that are significant to food safety. Developed originally for NASA\'s space program and endorsed by the FDA and USDA, HACCP focuses on prevention rather than end-product testing. The system is built around seven principles that guide food establishments in identifying biological, chemical, and physical hazards and establishing controls at critical points in the production process.',
    details:
      'The Hazard Analysis and Critical Control Points system is considered the gold standard for food safety management worldwide and is required by federal regulation for certain food production sectors in the United States. The USDA requires HACCP plans for meat and poultry processing facilities, the FDA mandates HACCP for seafood processors and juice manufacturers, and the FDA Food Safety Modernization Act (FSMA) extended preventive controls requirements based on HACCP principles to most other food manufacturing facilities. While HACCP is not universally mandated for retail food service establishments, many jurisdictions and corporate food service operations require HACCP-based food safety plans.\n\nThe seven principles of HACCP form a structured framework: (1) Conduct a hazard analysis to identify potential biological, chemical, and physical hazards at each step of the food production process; (2) Determine the Critical Control Points (CCPs) where controls can be applied to prevent, eliminate, or reduce hazards to acceptable levels; (3) Establish critical limits for each CCP — measurable parameters such as cooking temperatures and times; (4) Establish monitoring procedures to ensure each CCP is under control; (5) Establish corrective actions to be taken when monitoring indicates a CCP is not under control; (6) Establish verification procedures to confirm the HACCP system is working effectively; (7) Establish documentation and recordkeeping procedures.\n\nImplementing and maintaining a HACCP system requires trained personnel. The FDA recommends that at least one person in a food establishment with a HACCP plan has completed a recognized HACCP training course. ServSafe and other food safety certification programs include HACCP principles in their curricula, but dedicated HACCP training courses provide deeper coverage. HACCP team members need to understand hazard analysis, CCP identification, critical limit establishment, and the verification and recordkeeping requirements. Tracking HACCP training certifications alongside other food safety credentials ensures that every person responsible for food safety in an establishment has the required training and that training remains current.',
    relatedTerms: ['critical-control-point', 'food-code'],
    industry: 'Food Service',
    relatedLinks: [
      { label: 'Food Service Compliance Solutions', href: '/food-service' },
      { label: 'ServSafe Certification Tracking', href: '/certification-types/servsafe' },
    ],
  },
  {
    term: 'food-code',
    title: 'FDA Food Code',
    definition:
      'The FDA Food Code is a model set of guidelines published by the U.S. Food and Drug Administration that provides a scientifically sound technical and legal basis for regulating the retail and food service industries. Updated every four years, the Food Code covers food safety practices including employee hygiene, food temperature controls, equipment standards, and facility sanitation. While not federal law itself, the Food Code is adopted in whole or in part by state and local jurisdictions as the basis for their food safety regulations.',
    details:
      'The FDA Food Code serves as a comprehensive reference document that state, local, and tribal governments use when developing or updating their own food safety regulations. As of the most recent adoption data, all 50 states and several territories have adopted regulations modeled on some version of the Food Code, though the specific edition and the degree of customization varies by jurisdiction. The Food Code is developed through a collaborative process involving the FDA, the Centers for Disease Control and Prevention (CDC), the USDA, and the Conference for Food Protection (CFP), which includes input from industry, academia, and consumer groups.\n\nThe Food Code addresses virtually every aspect of food safety in retail establishments and food service operations. Key provisions include requirements for a certified Person in Charge (PIC) at every food establishment, employee health policies and symptom reporting requirements, handwashing procedures and frequencies, time and temperature controls for TCS (Time/Temperature Control for Safety) foods, cooking temperature requirements for various food types, proper cooling and reheating procedures, cross-contamination prevention measures, allergen management, equipment cleanliness and maintenance standards, pest control requirements, and water supply and wastewater disposal standards.\n\nFor food service operators, understanding the Food Code is essential because it forms the basis for health department inspection criteria. Health inspectors evaluate establishments against their jurisdiction\'s adopted version of the Food Code, and violations are categorized as critical (posing an immediate health risk) or non-critical (conditions that, if not corrected, could become critical). The Food Code also establishes the requirement for certified food protection managers — at least one person in charge during all hours of operation must demonstrate knowledge of food safety principles through certification. Tracking food protection manager certifications, food handler permits, and other food safety credentials ensures continuous compliance with Food Code requirements and smooth health department inspections.',
    relatedTerms: ['haccp', 'critical-control-point'],
    industry: 'Food Service',
    relatedLinks: [
      { label: 'Food Service Compliance Guide', href: '/blog/food-service-certification-compliance-guide' },
      { label: 'Food Handler Permit Tracking', href: '/certification-types/food-handler' },
    ],
  },
  {
    term: 'critical-control-point',
    title: 'Critical Control Point (CCP)',
    definition:
      'A Critical Control Point is a step in the food handling or production process at which control can be applied to prevent, eliminate, or reduce a food safety hazard to an acceptable level. CCPs are a core component of the HACCP system and must have established critical limits, monitoring procedures, corrective actions, and verification activities. Common CCPs in food service include cooking temperatures, cold holding temperatures, hot holding temperatures, and receiving inspections.',
    details:
      'Critical Control Points are the operational backbone of any HACCP-based food safety system. A CCP is identified through hazard analysis — the systematic evaluation of each step in the food production or handling process to determine where hazards can be prevented, eliminated, or reduced. Not every step in a process is a CCP; a step becomes a CCP only when control at that point is essential to food safety and no subsequent step can adequately address the hazard. The CCP decision tree, published in the FDA\'s HACCP guidelines, provides a structured method for determining whether a given step is a true CCP.\n\nIn a typical food service operation, common CCPs include cooking (where adequate temperature and time destroy pathogenic organisms), cooling (where rapid temperature reduction prevents bacterial growth), hot holding (where food must be maintained at 135 degrees F or above), cold holding (where food must be maintained at 41 degrees F or below), and receiving (where incoming ingredients must meet temperature and quality specifications). For each CCP, the food establishment must define critical limits — the maximum or minimum values to which a parameter must be controlled. For cooking ground beef, for example, the critical limit is an internal temperature of 155 degrees F for 17 seconds.\n\nEffective CCP management requires trained staff who understand why each control point matters and how to monitor and document compliance. When monitoring indicates that a critical limit has not been met — for instance, a batch of chicken reaches only 150 degrees F instead of the required 165 degrees F — the trained employee must know the corrective action to take (continue cooking until the correct temperature is reached) and document the deviation and correction. HACCP and food safety training certifications ensure that employees responsible for monitoring CCPs have the knowledge to do so correctly. Tracking these certifications prevents the situation where an untrained employee is assigned to a critical food safety role without the requisite knowledge.',
    relatedTerms: ['haccp', 'time-temperature-abuse'],
    industry: 'Food Service',
    relatedLinks: [
      { label: 'Food Service Compliance Solutions', href: '/food-service' },
      { label: 'ServSafe Certification Tracking', href: '/certification-types/servsafe' },
    ],
  },
  {
    term: 'time-temperature-abuse',
    title: 'Time-Temperature Abuse',
    definition:
      'Time-temperature abuse occurs when food is allowed to remain in the temperature "danger zone" between 41 degrees F and 135 degrees F for longer than the time allowed by food safety standards. This condition promotes the rapid growth of pathogenic bacteria that can cause foodborne illness. The FDA Food Code establishes specific time and temperature requirements for cooking, cooling, reheating, hot holding, and cold holding to prevent abuse. Time-temperature abuse is one of the leading contributing factors in foodborne illness outbreaks.',
    details:
      'Time-temperature abuse is one of the most common and most preventable causes of foodborne illness. Pathogenic bacteria such as Salmonella, E. coli O157:H7, Listeria monocytogenes, and Clostridium perfringens thrive in the temperature danger zone and can multiply to dangerous levels in as little as four hours. The FDA Food Code establishes strict parameters: TCS (Time/Temperature Control for Safety) foods must be cooked to specific internal temperatures (e.g., 165 degrees F for poultry, 155 degrees F for ground meat, 145 degrees F for whole cuts of meat and fish), held at 135 degrees F or above for hot holding, and held at 41 degrees F or below for cold holding.\n\nCooling is one of the most critical and frequently violated time-temperature requirements. The Food Code mandates a two-stage cooling process: cooked foods must be cooled from 135 degrees F to 70 degrees F within two hours, and then from 70 degrees F to 41 degrees F within an additional four hours, for a total cooling time of no more than six hours. Foods that are not cooled properly must be reheated to 165 degrees F and the cooling process restarted, or the food must be discarded. Reheating for hot holding must bring food to 165 degrees F within two hours.\n\nPreventing time-temperature abuse requires properly trained staff, functioning equipment, and consistent monitoring procedures. Employees must understand why temperature control matters, how to properly use thermometers, the correct cooking temperatures for different food products, and the critical limits for holding times and temperatures. These competencies are covered in food handler training programs and ServSafe certification courses. When employees lack current food safety training, the risk of time-temperature abuse increases significantly. Maintaining current food safety certifications for all employees who handle TCS foods is a fundamental preventive control and a direct investment in preventing foodborne illness.',
    relatedTerms: ['critical-control-point', 'haccp'],
    industry: 'Food Service',
    relatedLinks: [
      { label: 'Food Service Compliance Guide', href: '/blog/food-service-certification-compliance-guide' },
      { label: 'Food Service Compliance Solutions', href: '/food-service' },
    ],
  },

  // ─────────────────────────────────────────────
  // General (4)
  // ─────────────────────────────────────────────
  {
    term: 'compliance-audit',
    title: 'Compliance Audit',
    definition:
      'A compliance audit is a systematic review of an organization\'s adherence to regulatory requirements, industry standards, and internal policies. In regulated industries such as trucking, construction, healthcare, and food service, compliance audits may be conducted by federal agencies (FMCSA, OSHA, CMS, FDA), state regulators, accreditation bodies, or internal audit teams. The audit evaluates whether the organization maintains required records, follows mandated procedures, and employs properly qualified and certified personnel.',
    details:
      'Compliance audits serve as the enforcement mechanism for the regulatory frameworks that govern workplace safety, public health, and industry standards. The specific form an audit takes depends on the industry and the regulatory body: in trucking, the FMCSA conducts compliance reviews that examine driver qualification files, hours-of-service records, and drug testing programs; in construction, OSHA inspections review training records, safety programs, and worksite conditions; in healthcare, CMS surveys and Joint Commission accreditation reviews evaluate patient care processes and staff credentialing; in food service, health department inspections assess food safety practices and employee certifications.\n\nRegardless of the industry, compliance audits share common elements. Auditors typically request documentation including employee certifications and training records, policy and procedure manuals, incident reports, corrective action documentation, and operational records. They may interview employees, observe work practices, and inspect physical conditions. The audit results in findings that are categorized by severity — from minor deficiencies requiring documentation corrections to critical violations that demand immediate corrective action or can trigger operational shutdowns.\n\nThe single most effective way to prepare for a compliance audit is to maintain continuously current records rather than scrambling to compile them when an audit is announced. This is particularly true for employee certifications and training records, which are among the most commonly examined documents across all industries. Organizations that use automated certification tracking can produce audit-ready reports instantly, demonstrating a systematic approach to compliance that auditors view favorably. The cost of audit preparation using manual methods — staff time spent gathering records, identifying gaps, and rushing to renew expired credentials — almost always exceeds the cost of an automated tracking system that maintains continuous compliance.',
    relatedTerms: ['regulatory-compliance', 'certification-tracking'],
    industry: 'General',
    relatedLinks: [
      { label: 'Spreadsheets vs. Software', href: '/blog/certification-tracking-spreadsheets-vs-software' },
      { label: 'Avoid DOT Fines', href: '/blog/avoid-dot-fines-fleet-managers' },
    ],
  },
  {
    term: 'regulatory-compliance',
    title: 'Regulatory Compliance',
    definition:
      'Regulatory compliance is the process by which an organization adheres to the laws, regulations, guidelines, and specifications relevant to its industry and operations. In the United States, regulated industries must comply with federal standards set by agencies such as OSHA, FMCSA, CMS, the FDA, and the EPA, as well as state and local regulations that may impose additional requirements. Non-compliance can result in fines, operational restrictions, loss of licensure, and criminal penalties.',
    details:
      'Regulatory compliance is not a one-time achievement but an ongoing operational discipline that requires continuous monitoring, updating, and documentation. The regulatory landscape in the United States is complex and dynamic — federal agencies regularly update their standards, states may adopt rules that exceed federal minimums, and new regulations can emerge in response to emerging risks or legislative action. For businesses operating in regulated industries, staying current with applicable regulations and maintaining compliance across all operational areas is a fundamental business responsibility.\n\nThe scope of regulatory compliance varies by industry but commonly includes employee qualifications and certifications, workplace safety programs, environmental standards, reporting and recordkeeping requirements, and operational procedures. In trucking, compliance encompasses FMCSA regulations for driver qualifications, vehicle maintenance, hours of service, and drug testing. In construction, it includes OSHA safety standards, training requirements, and recordkeeping obligations. In healthcare, it covers CMS Conditions of Participation, HIPAA privacy and security, and staff credentialing. In food service, it includes FDA Food Code adherence, food handler certifications, and health department standards.\n\nA common thread across all of these industries is the requirement to maintain qualified, properly certified employees and to document their qualifications. Employee certification tracking is a foundational component of regulatory compliance because expired or missing credentials can trigger violations, fines, and operational disruptions regardless of the industry. The financial impact of non-compliance is substantial — OSHA fines can exceed $161,000 per willful violation, FMCSA fines can reach $16,000 per offense, HIPAA violations can cost up to $2 million per category per year, and food safety violations can result in establishment closures. Investing in systematic compliance management, including automated certification tracking, is consistently more cost-effective than paying the penalties for non-compliance.',
    relatedTerms: ['compliance-audit', 'certification-tracking'],
    industry: 'General',
    relatedLinks: [
      { label: 'Trucking Compliance', href: '/trucking' },
      { label: 'Construction Compliance', href: '/construction' },
    ],
  },
  {
    term: 'certification-tracking',
    title: 'Certification Tracking',
    definition:
      'Certification tracking is the systematic process of monitoring, recording, and managing employee certifications, licenses, training completions, and their associated expiration dates. Effective tracking ensures that every employee maintains current credentials required by regulatory agencies, industry standards, and employer policies. Modern certification tracking uses software-based systems with automated expiration alerts, document storage, and compliance reporting to replace manual methods like spreadsheets and paper files.',
    details:
      'Certification tracking is a critical operational function for any organization that employs workers in regulated industries. The challenge grows with organizational size and complexity — a trucking company with 50 drivers may need to track CDLs, medical cards, endorsements, drug testing records, and ELDT completions, resulting in hundreds of individual credential records with different expiration dates. A healthcare facility with 500 employees might manage thousands of active certifications across nursing licenses, BLS/CPR, specialty board certifications, HIPAA training, and competency assessments. In construction, each worker may hold OSHA cards, fall protection training, crane operator certifications, confined space entry training, and equipment-specific qualifications.\n\nTraditional tracking methods — paper filing systems, spreadsheets, and calendar reminders — were adequate when workforces were smaller and regulatory requirements were fewer. Today, these manual methods create unacceptable risk. Spreadsheets lack automated reminders, making it easy for expirations to slip through unnoticed. Paper files are vulnerable to loss, damage, and disorganization. Calendar reminders depend on the person who set them remaining in their role. When a certification expires unnoticed, the consequences can be immediate and severe: drivers cannot operate vehicles, nurses cannot provide patient care, construction workers cannot access jobsites, and the organization faces regulatory penalties.\n\nModern certification tracking software addresses these challenges through centralized digital record management, automated multi-stage expiration alerts (typically at 90, 60, 30, 7, and 1 day before expiry), secure document storage for scanned copies of certificates and licenses, compliance dashboards showing organization-wide credential status at a glance, and one-click report generation for audits and inspections. Many systems also include employee self-service portals where workers can upload renewed certifications, reducing the administrative burden on compliance staff. The return on investment for certification tracking software is typically realized the first time it prevents a single regulatory fine or operational disruption from an expired credential.',
    relatedTerms: ['expiration-management', 'compliance-audit'],
    industry: 'General',
    relatedLinks: [
      { label: 'Spreadsheets vs. Software', href: '/blog/certification-tracking-spreadsheets-vs-software' },
      { label: 'Trucking Compliance', href: '/trucking' },
    ],
  },
  {
    term: 'expiration-management',
    title: 'Expiration Management',
    definition:
      'Expiration management is the practice of proactively monitoring credential expiration dates and initiating renewal processes well before deadlines are reached. Effective expiration management uses escalating reminder sequences — typically at 90, 60, 30, 7, and 1 day before expiry — to give organizations and individuals sufficient lead time to complete renewal requirements. The goal is to eliminate compliance gaps caused by expired certifications, licenses, or training records.',
    details:
      'Expiration management is the operational heart of any certification tracking program. While knowing what credentials exist is important, the real value lies in preventing any credential from expiring unnoticed. In regulated industries, the consequences of an expired credential are immediate: a driver with an expired DOT medical card cannot operate a commercial vehicle, a nurse with an expired license cannot provide patient care, a construction worker with expired fall protection training cannot work at heights, and a food establishment without a certified food protection manager on duty is in violation of the health code.\n\nThe most effective expiration management systems use a multi-stage escalating alert approach. At 90 days before expiration, a notification is sent to begin the renewal process — this gives ample time for scheduling exams, completing training courses, or filing renewal applications. At 60 days, a follow-up confirms that the renewal is underway. At 30 days, an escalation alerts the employee\'s supervisor or compliance manager if renewal has not been confirmed. At 7 days, an urgent notification goes to senior management. At 1 day, a final notice is sent as a last chance to act before the credential lapses. This escalating approach ensures that even if an individual misses the initial reminder, the organization has multiple safety nets before a credential actually expires.\n\nThe channels used for expiration notifications also matter. Email reminders work well for office-based staff, but field workers — truck drivers, construction crews, restaurant employees — may not check email regularly. SMS notifications and mobile push alerts reach these workers more reliably. Some organizations also display expiration status on compliance dashboards visible to dispatchers, shift managers, and safety officers, creating organizational visibility that reinforces individual accountability. The combination of automated alerts, multiple notification channels, and dashboard visibility transforms expiration management from a reactive scramble into a proactive, systematic process that virtually eliminates compliance gaps from expired credentials.',
    relatedTerms: ['certification-tracking', 'regulatory-compliance'],
    industry: 'General',
    relatedLinks: [
      { label: 'Spreadsheets vs. Software', href: '/blog/certification-tracking-spreadsheets-vs-software' },
      { label: 'Healthcare Compliance', href: '/healthcare' },
    ],
  },
]

export function getTermBySlug(slug: string): GlossaryTerm | undefined {
  return glossaryTerms.find((t) => t.term === slug)
}

export function getAllTerms(): GlossaryTerm[] {
  return glossaryTerms
}

export function getTermsByIndustry(industry: string): GlossaryTerm[] {
  return glossaryTerms.filter((t) => t.industry === industry)
}
