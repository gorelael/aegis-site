-- CHP concept notes, one per ABHP Part I sub-area (December 2026).
-- Paste into Supabase > SQL Editor > New query, then Run. Run chp-bank-update-2.sql first.
-- Re-running updates the notes. You can edit any note afterward on the owner question review page.

insert into public.topic_notes (topic, body, refs) values ('1.1', $n$This sub-area asks what you would measure to answer a radiation protection question: external dose rate, surface contamination (fixed versus removable), airborne concentration, bioassay, environmental media, or non-ionizing fields.

Match the measurement to the hazard. Removable contamination is sampled with smears (about 100 cm² wiped with moderate pressure) and counted. Fixed plus removable is measured by direct scan or static count. Bioassay is in vivo (whole-body, thyroid or lung counting for photon emitters) or in vitro (urine, feces, breath) for alpha and pure beta emitters such as H-3, Sr-90, Pu-239 and uranium. Environmental programs sample air, water, sediment, soil, vegetation, milk and biota along the exposure pathways.

Common traps: H-3, C-14 and Ni-63 betas are too weak for a pancake GM, so use smears and liquid scintillation counting. Thyroid counting for radioiodine must be timed against its effective half-life. Breath radon reflects radium body burden.$n$, '["Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017", "NUREG-1575 Rev. 1 (MARSSIM), 2000", "NCRP Report No. 87, Use of Bioassay Procedures for Assessment of Internal Radionuclide Deposition, 1987"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('1.2', $n$Choose the detector by radiation type, energy, field intensity and the quantity you need.

Gas-filled detectors: ion chambers measure exposure or dose rate with flat energy response and handle high fields; proportional counters separate alpha from beta by pulse height; GM detectors are sensitive and cheap but energy dependent, cannot identify energy, and can saturate (read low or zero) in very high fields. Scintillators: NaI(Tl) for gamma detection and modest-resolution spectroscopy; ZnS(Ag) for alpha; plastic for beta and fast timing; LaBr3 for better resolution, with intrinsic La-138 background. Semiconductors: HPGe for high-resolution gamma spectroscopy (needs cooling); silicon for alpha and charged particles; CZT for room-temperature spectroscopy. Neutrons: BF3 and He-3 thermal counters inside moderators (rem meters, Bonner spheres); TLD-600/700 pairs; bubble dosimeters.

Know dosimeter types too: TLD, OSL, electronic personal dosimeters, and their energy and fading characteristics.$n$, '["Knoll GF. Radiation Detection and Measurement, 4th ed., 2010", "Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017", "Turner JE. Atoms, Radiation, and Radiation Protection, 3rd ed., 2007"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('1.3', $n$Sampling questions test how to collect a representative sample and convert a count into a concentration.

Air: concentration = activity collected ÷ (flow rate × time × collection efficiency), with decay correction during and after sampling where half-lives are short. Particulate filters, charcoal or silver zeolite for radioiodine, and silica gel or bubblers for tritiated water vapor. Breathing-zone samples represent worker intake better than area samples. Stack and duct sampling must be isokinetic: if the sample velocity is lower than the stream, large particles are over-sampled, and if higher, under-sampled. Cascade impactors size particles by aerodynamic diameter (AMAD).

To reach a required minimum detectable concentration, increase sample volume or count time. Keep chain of custody, clean containers and documented preservation for any sample that may support a regulatory or legal decision.$n$, '["ANSI/HPS N13.1-2011, Sampling and Monitoring Releases of Airborne Radioactive Substances from the Stacks and Ducts of Nuclear Facilities", "NUREG-1576 (MARLAP), 2004", "Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('1.4', $n$Measurement methods cover how counts become results: efficiency, geometry, background and counting statistics.

Activity = net count rate ÷ (efficiency × branching yield × any self-absorption or geometry factor). For counting statistics, the standard deviation of N counts is √N; the standard deviation of a rate is √(R/t); for a net rate, combine variances: σ = √(Rg/tg + Rb/tb). Optimum split of a fixed counting time between sample and background: tg/tb = √(Rg/Rb).

Detection limits (Currie): critical level LC ≈ 2.33√B and detection limit LD ≈ 2.71 + 4.65√B counts for paired blanks at 5% error rates. Convert LD to an MDA or MDC with efficiency, time, yield and sample size.

Spectroscopy: identify peaks by energy, watch for sum peaks, escape peaks, Compton edges and backscatter peaks, and correct for dead time at high count rates.$n$, '["Knoll GF. Radiation Detection and Measurement, 4th ed., 2010", "Currie LA. Limits for qualitative detection and quantitative determination. Anal Chem 1968;40:586\u2013593", "NUREG-1507, Minimum Detectable Concentrations with Typical Radiation Survey Instruments, 1998"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('1.5', $n$Interpretation asks what a result means and how to report it correctly.

Compare results with the right limit: derived air concentrations (DAC) and annual limits on intake (ALI) for workers, effluent concentrations for releases, release criteria for surfaces and sites, and investigation levels in your program. Report results with uncertainty and the MDA. Values below the MDA are reported as such or as the measured value with its uncertainty, not as zero.

Internal dose from bioassay requires a model: intake = measured activity ÷ the intake retention fraction for that time after intake, route and absorption type. Then committed dose = intake × dose coefficient. Timing matters: a sample taken soon after intake gives a much more reliable intake estimate than one taken months later.

Environmental results are judged against background or reference areas with statistical tests, as in MARSSIM's Wilcoxon Rank Sum and Sign tests.$n$, '["10 CFR 20.1201\u201320.1204 and Appendix B", "ICRP Publication 130, Occupational Intakes of Radionuclides Part 1, 2015", "NUREG-1575 Rev. 1 (MARSSIM), 2000"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('1.6', $n$Quality control and data quality objectives (DQOs) make sure data are good enough for the decision they support.

The DQO process defines the problem, the decision, the inputs, the boundaries, the decision rule, acceptable decision error rates (Type I and Type II) and the sampling design. Instrument QC includes daily or pre-use source checks against an acceptance range (often ±20% or a control-chart limit), background checks, and trending. Laboratory QC uses blanks, duplicates, spikes and performance-evaluation samples.

Control charts plot check-source results against mean ± 2σ (warning) and ± 3σ (action) limits. A chi-square test checks whether a counter's variability matches Poisson statistics.

Know the difference between accuracy (closeness to the true value) and precision (reproducibility), and between bias and random error.$n$, '["NUREG-1576 (MARLAP), 2004, Chapters 2 and 18", "EPA QA/G-4, Guidance on Systematic Planning Using the Data Quality Objectives Process, 2006", "Knoll GF. Radiation Detection and Measurement, 4th ed., 2010"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('1.7', $n$Calibration ties an instrument's reading to a known radiation field; performance testing confirms it still works.

Survey meters are calibrated at least annually and after repair, at points on each scale (commonly near one-third and two-thirds of full scale), with sources traceable to NIST. In NRC medical rules, a meter may not be used if it reads more than 20% from the calculated value. Contamination monitors are calibrated for efficiency with sources of the right energy and geometry. Dose calibrators get constancy, linearity, accuracy and geometry tests.

Energy response matters: calibrating a GM with Cs-137 and then measuring low-energy photons gives large errors. Correct ion chambers for temperature and pressure when they are open to air. Calibrate in a low-scatter geometry, and correct for source decay.

Maintenance and performance checks include battery, high voltage, response check, and background.$n$, '["ANSI N323AB-2013, Radiation Protection Instrumentation Test and Calibration, Portable Survey Instruments", "10 CFR 35.61", "Knoll GF. Radiation Detection and Measurement, 4th ed., 2010"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('2.1', $n$This sub-area covers keeping a license, registration or permit in good standing.

NRC and Agreement State specific licenses list radionuclides, forms, possession limits, uses, locations and authorized individuals. Changes that need an amendment (new radionuclide, new use, new location, change of RSO) must be approved before they are made; some changes only need notification. Licenses are renewed before expiration; a timely renewal keeps the old license in effect.

Regulators inspect on a schedule set by risk, and violations are cited under an enforcement policy by severity level. Licensees must post notices to workers, keep records, report events, and give inspectors access.

Machine-produced radiation is regulated by the states, not NRC; facilities register x-ray machines and follow state rules. DOE facilities self-regulate under 10 CFR 835. Transport is regulated by DOT (49 CFR) and NRC (10 CFR 71).$n$, '["10 CFR Parts 19, 20, 30 and 35", "NRC Enforcement Policy", "NUREG-1556 series, Consolidated Guidance About Materials Licenses"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('2.2', $n$Know how radiation standards developed and who sets what.

Scientific bodies recommend: ICRP (international) and NCRP (United States) publish recommendations; UNSCEAR and the BEIR committees review health effects. Regulators turn recommendations into law: NRC and Agreement States for byproduct, source and special nuclear material; DOE for its sites; EPA for environmental standards and guidance; OSHA for some workplace radiation; FDA for radiation-emitting products.

Milestones: tolerance doses in the early twentieth century; the Atomic Energy Act of 1954; ICRP 26 (1977) introduced effective dose equivalent and ALARA optimization, the basis of the 1991 10 CFR 20 revision; ICRP 60 (1990) and ICRP 103 (2007) introduced effective dose and updated tissue and radiation weighting factors, which U.S. regulations have only partly adopted.

The linear no-threshold model underlies regulatory limits, as a prudent assumption at low doses.$n$, '["ICRP Publication 103, 2007", "NCRP Report No. 180, Management of Exposure to Ionizing Radiation, 2018", "Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('2.3', $n$Use and application asks you to apply limits and requirements to a situation.

Occupational limits in 10 CFR 20.1201: 50 mSv (5 rem) total effective dose equivalent a year; 500 mSv to any organ or tissue and to skin or extremities; 150 mSv to the lens. Minors: 10% of adult limits. Embryo or fetus of a declared pregnant worker: 5 mSv over the pregnancy. Members of the public: 1 mSv a year and 0.02 mSv in any hour in unrestricted areas.

Monitoring is required for workers likely to receive more than 10% of a limit. Postings follow dose-rate thresholds: radiation area above 0.05 mSv in an hour at 30 cm; high radiation area above 1 mSv in an hour at 30 cm; very high radiation area above 5 Gy in an hour at 1 m.

Effluents are compared with Appendix B, Table 2 concentrations; sewer disposal with Table 3.$n$, '["10 CFR 20.1201\u201320.1302, 20.1502, 20.1902 and Appendix B", "10 CFR 835 (DOE equivalents)", "Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('2.4', $n$Types of regulations: know which agency and which part applies.

NRC: 10 CFR 19 (notices and worker rights), 20 (standards for protection), 30–33 (byproduct licenses), 34 (industrial radiography), 35 (medical), 36 (irradiators), 37 (security of category 1 and 2 quantities), 39 (well logging), 40 (source material), 50 (power reactors), 61 (low-level waste disposal), 70 (special nuclear material), 71 (transport packaging). DOE: 10 CFR 835. EPA: 40 CFR 190 (fuel cycle), 40 CFR 61 (radionuclide NESHAPs), 40 CFR 141 (drinking water MCLs), 40 CFR 191 and 197 (repositories). DOT: 49 CFR 171–180 (hazardous materials transport). OSHA: 29 CFR 1910.1096 (ionizing radiation in workplaces not covered by NRC). FDA: 21 CFR 1000–1050 (product performance standards, including x-ray and lasers).

Agreement States adopt rules compatible with NRC's and also regulate x-ray machines and NORM.$n$, '["Code of Federal Regulations, Titles 10, 21, 29, 40 and 49", "Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('2.5', $n$Interpretation and knowledge tests reading a rule carefully and knowing its purpose.

Watch the exact wording: "likely to receive," "in any one hour," "at 30 cm from the source," "removable" versus "total." Reporting rules have time limits that differ by severity: immediate, 24 hours, and 30 days under 10 CFR 20.2202 and 20.2203. Lost or stolen material reporting depends on multiples of Appendix C quantities.

Know the difference between regulations (binding), license conditions (binding for that licensee), regulatory guides and NUREGs (acceptable methods, not binding), and consensus standards (binding only when a rule or license adopts them).

When rules conflict or overlap, the more restrictive applicable requirement governs, and licensees may commit to stricter limits in their programs.$n$, '["10 CFR 20.2201\u201320.2203 and Appendix C", "NRC Regulatory Guides, Division 8", "NRC Enforcement Policy"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('3.1', $n$Hazard identification is recognizing what can expose people and how.

Consider the source (radionuclide, activity, half-life, emissions, physical and chemical form), the pathways (external, inhalation, ingestion, skin absorption, wounds), and the people (workers, public, patients). For external hazards, gamma and neutron fields matter at a distance; betas matter for skin and eyes; alphas matter only internally. For internal hazards, dispersibility, volatility (iodine, tritium) and solubility class drive the risk.

Also identify non-radiological hazards in the same work: chemical toxicity of uranium, oxygen deficiency in confined spaces, high voltage on x-ray equipment, magnetic fields in MRI, laser and RF fields.

Process knowledge, historical site assessments and characterization surveys come before controls.$n$, '["Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017", "NUREG-1575 Rev. 1 (MARSSIM), 2000, Chapter 3", "Turner JE. Atoms, Radiation, and Radiation Protection, 3rd ed., 2007"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('3.2', $n$Assess significance by estimating dose and comparing it with limits and constraints.

External: point-source gamma dose rate ≈ Γ × A ÷ d², with the specific gamma ray constant Γ for the nuclide; a rule of thumb is about 0.5 × E(MeV) × activity(Ci) R/h at 1 foot for each photon. Inverse square applies to point sources; line sources fall as 1/d close in. Beta skin dose rates from contamination can be large.

Internal: committed dose = intake × dose coefficient, or intake ÷ ALI × 50 mSv. Airborne exposure in DAC-hours: 2,000 DAC-hours ≈ 50 mSv.

Effective half-life: 1/Te = 1/Tp + 1/Tb.

Risk: about 5% per sievert for fatal cancer in a population (ICRP 103 detriment-adjusted). Deterministic effects have thresholds: skin erythema near 2 Gy, cataract threshold now about 0.5 Gy.$n$, '["ICRP Publication 103, 2007", "ICRP Publication 118, 2012", "Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('3.3', $n$Devising controls follows the hierarchy: eliminate or substitute, engineer, administer, then protect the person.

Time, distance and shielding for external exposure; containment, ventilation and contamination control for internal exposure. ALARA planning sets dose goals, uses mockups and prework briefings, and weighs dose saved against cost. Controls are verified by surveys and dosimetry after they are in place.

Radiation work permits (RWPs) specify conditions, controls, dosimetry and stop-work criteria. Access controls for high radiation areas include locks, alarms, or continuous surveillance.

Contamination control uses step-off pads, protective clothing, frisking at exits, and limits on removable contamination. Respiratory protection is used only after engineering controls, and only within an approved program.$n$, '["10 CFR 20.1101, 20.1601\u201320.1703", "NRC Regulatory Guide 8.10, Operating Philosophy for Maintaining Occupational Radiation Exposures ALARA", "Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('3.4', $n$Engineered controls are built-in barriers that do not depend on behavior.

Shielding: for narrow beams I = I0 e^(−μx); for broad beams add a buildup factor B. Half-value and tenth-value layers simplify design (1 TVL ≈ 3.32 HVL). Use low-Z materials (plastic, aluminum) first for betas to limit bremsstrahlung, then high-Z if needed. Neutrons: moderate with hydrogen (water, polyethylene, concrete), capture with boron or lithium, then shield the capture gammas.

Ventilation: fume hoods with adequate face velocity (often 100 linear feet per minute), glove boxes under negative pressure, HEPA filtration with efficiency testing, and charcoal for iodine. Interlocks and warning lights for x-ray rooms, accelerators and irradiators. Area monitors with alarms.$n$, '["NCRP Report No. 147, Structural Shielding Design for Medical X-Ray Imaging Facilities, 2004", "NCRP Report No. 151, Structural Shielding Design for Megavoltage X- and Gamma-Ray Facilities, 2005", "Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('3.5', $n$Designs and specifications apply shielding and facility design methods to real rooms and equipment.

Medical x-ray rooms (NCRP 147): required barrier transmission B = P d² ÷ (W U T), where P is the design goal (5 mGy a year in controlled areas, 1 mGy a year in uncontrolled areas, as air kerma), W the workload, U the use factor, T the occupancy factor and d the distance. Megavoltage rooms (NCRP 151) add leakage, scatter, neutrons for energies above about 10 MV, and maze and door design.

Hot labs and radioactive material areas specify surfaces that can be decontaminated, fume hoods, sinks, ventilation balance and shielded storage. Package design for transport follows 10 CFR 71 and 49 CFR 173 by Type A, Type B and excepted categories.

Know occupancy factors: offices 1, corridors 1/5, toilets 1/20, outdoor areas 1/40 in NCRP 147.$n$, '["NCRP Report No. 147, 2004", "NCRP Report No. 151, 2005", "10 CFR 71 and 49 CFR 173"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('3.6', $n$Selection and evaluation of protective equipment and controls.

Respirators: assigned protection factors (APFs) from 10 CFR 20 Appendix A, for example half-face air-purifying 10, full-face air-purifying 50, supplied-air and SCBA much higher depending on mode. The maximum use concentration is APF × DAC. Fit testing, medical clearance and training are required in a respiratory protection program.

Protective clothing controls contamination, not external gamma dose. Lead aprons (0.25 to 0.5 mm lead equivalent) work for diagnostic x-ray scatter but not for high-energy gamma such as 511 keV or Cs-137. Beta shields and safety glasses protect eyes from betas.

Evaluate whether a control works: compare survey or air sample results before and after, and check dosimetry trends.$n$, '["10 CFR 20.1701\u201320.1704 and Appendix A", "NUREG-0041 Rev. 1, Manual of Respiratory Protection Against Airborne Radioactive Material, 2001", "ANSI Z88.2, Practices for Respiratory Protection"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('3.7', $n$Use and operation of controls in daily work.

Controls only protect when used correctly: shields in place before work starts, hoods operating with verified airflow, interlocks never bypassed without authorization and a documented compensatory measure, respirators worn with a good seal. Postings, barriers and radiation work permits must match current conditions; update them after surveys.

During work, monitor dose with direct-reading dosimeters and stop when alarm or stay-time limits are reached. Use remote handling tools and shortest practical times. Rotate workers in high-dose jobs to keep individual doses ALARA.

After work, survey people, tools and areas, decontaminate, and document what was done.$n$, '["10 CFR 20.1101, 20.1601", "NRC Regulatory Guide 8.10", "Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('3.8', $n$Documenting and communicating hazards and controls.

Required records include surveys, dose records (NRC Form 4 histories and Form 5 annual), bioassay results, instrument calibrations, effluent and environmental reports, and program audits. Workers are entitled to their dose reports (10 CFR 19.13), and notices must be posted (NRC Form 3).

Risk communication: explain dose in context (natural background is about 3 mSv a year in the United States; a chest x-ray is about 0.1 mSv), acknowledge uncertainty, avoid jargon, and be consistent.

Labels and postings are a form of communication: CAUTION, RADIOACTIVE MATERIAL labels with nuclide, activity and date; area postings by dose-rate thresholds.$n$, '["10 CFR 19.11\u201319.13; 10 CFR 20 Subpart L", "NCRP Report No. 160, Ionizing Radiation Exposure of the Population of the United States, 2009", "NCRP Report No. 184, Medical Radiation Exposure of Patients in the United States, 2019"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('4.1', $n$Standard operating practices and procedures make routine work safe and repeatable.

Written procedures cover receipt and opening of packages (10 CFR 20.1906: survey labeled packages within 3 hours during working hours), material use and storage, surveys and their frequencies, waste handling, leak testing of sealed sources (typically every 6 months), inventory, and decontamination.

Good procedures state purpose, scope, responsibilities, prerequisites, precautions, steps, acceptance criteria and records. They are reviewed periodically and changed under control.

Contamination limits for release of items and areas come from regulatory guidance or license conditions, for example values in NRC Regulatory Guide 1.86 or DOE 10 CFR 835 Appendix D for removable and total surface contamination.$n$, '["10 CFR 20.1906", "NRC Regulatory Guide 1.86, Termination of Operating Licenses for Nuclear Reactors, 1974 (surface contamination table)", "10 CFR 835 Appendix D"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('4.2', $n$Emergency response covers planning for and responding to radiological incidents.

Priorities: lifesaving and medical care first, then protection of responders and public, then control of the source. Protective action guides (EPA PAG Manual) for the early phase: evacuation or sheltering when projected dose exceeds 10 to 50 mSv; potassium iodide for thyroid dose above set levels, lower for children. Emergency worker dose guidelines: up to 50 mSv for routine response, 100 mSv to protect valuable property, 250 mSv for lifesaving, with higher doses only by informed volunteers.

Nuclear power plants use emergency classes (unusual event, alert, site area emergency, general emergency) and planning zones of about 10 miles (plume) and 50 miles (ingestion).

Medical response: contaminated injured patients are treated first and decontaminated as care allows; radiation does not delay lifesaving care.$n$, '["EPA, PAG Manual: Protective Action Guides and Planning Guidance for Radiological Incidents, 2017", "NUREG-0654/FEMA-REP-1 Rev. 2, 2019", "NCRP Report No. 165, Responding to a Radiological or Nuclear Terrorism Incident, 2010"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('4.3', $n$The basis for operations and program is the radiation protection program itself.

10 CFR 20.1101 requires a radiation protection program commensurate with the licensed activities, use of procedures and engineering controls to achieve ALARA doses, an annual review of program content and implementation, and a constraint on air emissions of 0.1 mSv a year to the public.

The program assigns authority (an RSO with the independence and resources to stop unsafe work), sets training, dosimetry, surveys, instrument control, ALARA reviews with investigation levels, audits and corrective action.

Management commitment and a questioning attitude are part of a strong safety culture.$n$, '["10 CFR 20.1101", "NRC Regulatory Guide 8.10", "NUREG-1556 series"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('4.4', $n$Program types: the health physics program looks different in each setting.

Medical: unsealed radiopharmaceuticals, written directives and medical events (10 CFR 35), patient release (10 CFR 35.75, RG 8.39), x-ray and fluoroscopy under state rules. University and research: broad-scope licenses with a radiation safety committee, many users, many radionuclides. Power reactors: N-16 and activation products, fission products, high-radiation areas, outage dose management, effluent technical specifications. Fuel cycle: uranium chemical toxicity, criticality safety, alpha airborne hazards. Accelerators: prompt radiation including neutrons, activation of air, water and components. Environmental and decommissioning: MARSSIM surveys, NORM and TENORM. Industrial: radiography, gauges, well logging, irradiators.

Questions often ask which hazard dominates in a given setting.$n$, '["10 CFR Parts 34, 35, 36, 39 and 50", "NCRP Report No. 144, Radiation Protection for Particle Accelerator Facilities, 2003", "Cember H, Johnson TE. Introduction to Health Physics, 5th ed., 2017"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('4.5', $n$Records: what to keep and for how long.

Under 10 CFR 20 Subpart L, records of the radiation protection program provisions, individual monitoring results (Form 5 or equivalent), dose to the public, and waste disposal are kept until the license is terminated. Surveys, calibrations, and program audits and reviews are generally kept for 3 years. Prior occupational dose histories use NRC Form 4.

Records must be legible and retrievable for their full period, on paper or electronically. Medical licensees keep written directives, dosage records and patient release records for 3 years (10 CFR 35 Subpart L).

DOE (10 CFR 835) and states have their own retention rules; transport shipping papers and training records follow DOT rules.$n$, '["10 CFR 20.2101\u201320.2110", "10 CFR 35 Subpart L", "10 CFR 835 Subpart H"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('5.1', $n$Skills of the trade are the fundamentals every health physicist must explain and use.

Radioactive decay: A = A0 e^(−λt), λ = ln 2 ÷ T½; secular and transient equilibrium; activity units (1 Ci = 3.7 × 10^10 Bq). Interactions: photoelectric, Compton and pair production for photons; ionization and bremsstrahlung for charged particles; elastic scatter and capture for neutrons. Dose quantities: absorbed dose (Gy), equivalent dose (radiation weighting factors), effective dose (tissue weighting factors), and operational quantities such as Hp(10) and Hp(0.07).

Biology: dose-response models (linear no-threshold for stochastic effects; threshold models for tissue reactions), cell sensitivity (law of Bergonié and Tribondeau), acute radiation syndrome stages and LD50/60 near 3 to 5 Gy without treatment, and in utero effects by gestational age.$n$, '["Turner JE. Atoms, Radiation, and Radiation Protection, 3rd ed., 2007", "Hall EJ, Giaccia AJ. Radiobiology for the Radiologist, 8th ed., 2019", "BEIR VII Phase 2, Health Risks from Exposure to Low Levels of Ionizing Radiation, 2006"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
insert into public.topic_notes (topic, body, refs) values ('5.2', $n$Training and education: who must be trained, on what, and how often.

10 CFR 19.12 requires instruction for workers likely to receive more than 1 mSv a year: where radioactive material is, the health risks, precautions and procedures, applicable rules and license conditions, reporting, response to warnings and alarms, and their right to dose reports. Specific programs add their own requirements: radiographers (10 CFR 34), medical authorized users and RSOs (10 CFR 35 Subpart B), hazmat employees under DOT (49 CFR 172.704, initial and every 3 years), and declared pregnant worker guidance (Regulatory Guide 8.13).

Effective training is tailored to the audience, tested, documented, and refreshed. Prenatal radiation exposure instruction and risk communication are common Part I topics.$n$, '["10 CFR 19.12", "NRC Regulatory Guide 8.13, Instruction Concerning Prenatal Radiation Exposure", "49 CFR 172.704"]'::jsonb) on conflict (topic) do update set body = excluded.body, refs = excluded.refs, updated_at = now();
