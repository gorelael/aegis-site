const { P, H1, H2, H3, UL, OL, Ref, table, note, sp, build, COMMON_NOTE } = require("./lib");
const { Paragraph, PageBreak } = require("docx");
const brk = () => new Paragraph({ children: [new PageBreak()] });

// Consecutive plain steps form one numbered list; {h, items} blocks get a subheading and their own list.
function groupSteps(steps) {
  const out = []; let run = [];
  const flush = () => { if (run.length) { out.push(...OL(run)); run = []; } };
  for (const s of steps) { if (typeof s === "string") run.push(s); else { flush(); out.push(H3(s.h), ...OL(s.items)); } }
  flush(); return out;
}
function sop(no, title, o) {
  return [
    brk(),
    H2(`SOP ${no}. ${title}`),
    table([2400, 6960], null, [
      ["Purpose", o.purpose],
      ["Applies to", o.scope],
      ["Responsible", o.resp],
      ...(o.equip ? [["Equipment", o.equip]] : []),
    ]),
    H3("Procedure"),
    ...groupSteps(o.steps),
    ...(o.extra || []),
    H3("Records"),
    ...UL(o.records),
    Ref(o.refs),
  ];
}

module.exports = (out) => build(out + "/04 Core Standard Operating Procedures.docx", "Core SOPs", "RSO-04", [
  H1("Core Standard Operating Procedures"),
  P("**Facility:** [[Facility name]]   **License number:** [[License no.]]   **Effective date:** [[Date]]   **Approved by RSO:** [[Name]]"),
  note([...COMMON_NOTE,
    "Each SOP is written for a nuclear medicine program using unsealed byproduct material. Replace the trigger levels and frequencies in highlighted fields with the commitments in your license application. Where your license commits to an NRC model procedure in NUREG-1556, Vol. 9, Rev. 3, make sure this SOP matches it."]),
  table([1200, 6000, 2160], ["SOP", "Title", "Key reference"], [
    ["1", "Receiving and opening packages", "10 CFR 20.1906"],
    ["2", "Area surveys and wipe tests", "10 CFR 35.70; 20.1501"],
    ["3", "Spills and personnel contamination", "License commitment"],
    ["4", "Dose calibrator quality control", "10 CFR 35.60, 35.63"],
    ["5", "Generator eluate testing (Mo-99, Sr-82, Sr-85)", "10 CFR 35.204"],
    ["6", "Written directives and administrations that require one", "10 CFR 35.40, 35.41"],
    ["7", "Release of patients", "10 CFR 35.75"],
    ["8", "Decay-in-storage waste", "10 CFR 35.92"],
  ]),

  ...sop(1, "Receiving and opening packages", {
    purpose: "Receive packages of radioactive material safely, find contamination or damage early, and make the notifications 10 CFR 20.1906 requires.",
    scope: "All packages containing radioactive material received at [[Facility name]], including radiopharmacy deliveries.",
    resp: "[[Nuclear medicine technologists / receiving staff]] perform; RSO reviews the log [[monthly]].",
    equip: "Survey meter with a pancake GM probe, calibrated; wipes; well counter or other counter for wipes; gloves; package receipt log.",
    steps: [
      { h: "On arrival", items: [
        "Accept packages during working hours at [[location]]. If a package containing more than a Type A quantity is expected, arrange to receive it when the carrier delivers it, or pick it up promptly after notice that it has arrived at the carrier's terminal (20.1906(a)).",
        "Inspect the outside. If the package is crushed, wet or damaged, put on gloves, isolate it in [[location]] and notify the RSO; it must be monitored for both contamination and radiation levels (20.1906(b)(3)).",
      ]},
      { h: "Monitor within 3 hours", items: [
        "Monitor as soon as practical, and no later than 3 hours after receipt if received during normal working hours, or 3 hours from the start of the next working day if received after hours (20.1906(c)).",
        "For packages labeled Radioactive White I, Yellow II or Yellow III: wipe the external surface for removable contamination (unless the contents are only gas or special form material), covering about 300 cm², and count the wipe.",
        "For labeled packages containing more than a Type A quantity: measure the radiation level at the surface and at 1 meter.",
        "Compare results with the limits below. If removable contamination exceeds the limits referenced in 10 CFR 71.87(i), or external radiation levels exceed the limits of 10 CFR 71.47, immediately notify the final delivery carrier and, by telephone, the NRC Headquarters Operations Center (or your state agency) (20.1906(d)). Notify the RSO right away.",
      ]},
      { h: "Open the package", items: [
        "Put on gloves and a lab coat. Open the package in [[a designated area / fume hood]], following any special instructions from the shipper.",
        "Check that the contents match the packing slip and order: radionuclide, activity, chemical form and number of items.",
        "Monitor the inner packaging and the final source container. If contamination is found, stop and call the RSO.",
        "Wipe the empty packing material. If clean, remove or deface radioactive labels before discarding it as ordinary trash.",
        "Record the results on the Package Receipt Log (RSO-05).",
      ]},
    ],
    extra: [
      H3("Notification limits (verify against current rules)"),
      table([4680, 4680], ["Measurement", "Notify carrier and regulator if"], [
        ["Removable contamination, external surface (10 CFR 71.87(i), referencing 49 CFR 173.443)", "Above 4 Bq/cm² (about 240 dpm/cm²) beta, gamma and low-toxicity alpha emitters, or 0.4 Bq/cm² (about 24 dpm/cm²) all other alpha emitters, averaged over 300 cm²"],
        ["Radiation level, non-exclusive-use package (10 CFR 71.47(a))", "Above 2 mSv/h (200 mrem/h) at any point on the external surface, or a transport index above 10"],
        ["Facility action level for the RSO: [[ ]]", "[[e.g., any wipe above 3 times background; any reading not matching the label category]]"],
      ]),
    ],
    records: ["Package receipt log: date and time received, carrier, radionuclide and activity, survey and wipe results, initials, and any notification made."],
    refs: "10 CFR 20.1906; 10 CFR 71.47, 71.87(i); 49 CFR 173.443. Written procedures for safely opening packages are required by 20.1906(e).",
  }),

  ...sop(2, "Area surveys and wipe tests", {
    purpose: "Find radiation and contamination in use and storage areas before they spread or cause unnecessary dose, as required by 10 CFR 20.1501 and 35.70.",
    scope: "Hot lab, dose administration areas, imaging rooms, storage and waste areas, therapy rooms and [[other areas]].",
    resp: "[[Technologists]] perform; RSO reviews results [[weekly]] and investigates anything above trigger levels.",
    equip: "Calibrated survey meter (checked with its check source before use); wipes; well counter or other counter, checked daily.",
    steps: [
      { h: "End-of-day survey (each day of use)", items: [
        "At the end of each day of use, survey with a radiation detection survey instrument all areas where unsealed byproduct material requiring a written directive was prepared or administered (35.70). Confined patient rooms that hold patients who cannot yet be released are surveyed under the therapy procedure instead.",
        "Record the date, locations, readings, instrument and initials.",
      ]},
      { h: "Routine ambient and wipe surveys", items: [
        "At [[the frequency in your license commitment, e.g., weekly]], measure ambient dose rates at the survey points on the area map.",
        "Wipe [[about 100 cm²]] at each wipe point, count the wipes, and convert to dpm using the counter efficiency for [[Tc-99m / the radionuclides used]].",
        "Compare with the facility trigger levels: ambient [[ ]] µSv/h ([[ ]] mrem/h); removable contamination [[ ]] dpm/100 cm² in restricted areas and [[ ]] dpm/100 cm² in unrestricted areas.",
        "If a result is above a trigger level: decontaminate, re-survey, and notify the RSO. The RSO decides whether further action is needed and documents it.",
      ]},
    ],
    records: ["Survey records: date, area map with readings, instrument and serial number, wipe results in dpm, trigger levels, corrective actions and initials. Keep end-of-day survey records for 3 years (35.2070) and other survey records as 10 CFR 20.2103 requires."],
    refs: "10 CFR 35.70, 35.2070; 10 CFR 20.1501, 20.2103; NUREG-1556, Vol. 9, Rev. 3 (model survey procedures).",
  }),

  ...sop(3, "Spills and personnel contamination", {
    purpose: "Contain spills of radioactive material quickly, keep contamination from spreading, and protect people.",
    scope: "Any spill or release of unsealed radioactive material at [[Facility name]].",
    resp: "The person who discovers the spill starts the response; the RSO directs major spill cleanup.",
    equip: "Spill kit at [[location]]: gloves, shoe covers, absorbent pads, plastic bags, tape, survey meter, wipes, signs, decontamination solution.",
    steps: [
      { h: "Decide: minor or major", items: [
        "A spill is **major** if it involves more than [[facility threshold, e.g., 100 mCi of Tc-99m, 1 mCi of I-131 / thresholds from your license commitment]], if people are contaminated, if it spreads outside the immediate area, or if anyone is unsure. Otherwise it is minor.",
      ]},
      { h: "Minor spill", items: [
        "Tell everyone in the area.",
        "Cover the spill with absorbent paper to prevent spread.",
        "Wearing gloves, clean up working from the outside in, and put all materials in a labeled radioactive waste bag.",
        "Survey the area, your hands, clothing and shoes. Wipe the area and count the wipes; repeat cleaning until results are below [[trigger level]].",
        "Report the spill to the RSO the same day and record it on the Spill and Incident Report (RSO-05).",
      ]},
      { h: "Major spill", items: [
        "Clear the area of everyone not involved in the spill. Attend to injured people first: medical care comes before decontamination.",
        "Cover the spill with absorbent pads, but do not try to clean it up. Limit movement of anyone who may be contaminated.",
        "Shield the source if it can be done without further contamination or significant dose.",
        "Close the room and post it to keep people out. Call the RSO at [[phone]] immediately.",
        "Contaminated people stay nearby until surveyed. Remove contaminated clothing and bag it.",
        "The RSO directs cleanup, surveys, dose assessment and any required report, and documents the event.",
      ]},
      { h: "Personnel decontamination", items: [
        "Wash contaminated skin gently with lukewarm water and mild soap for 2 to 3 minutes. Do not scrub hard or use anything that breaks the skin.",
        "Re-survey. Repeat washing up to [[3]] times. If contamination remains, notify the RSO, who estimates skin dose and decides on further action.",
        "Contamination of a wound, the eyes or the mouth: flush with water and get medical care, then notify the RSO.",
      ]},
    ],
    records: ["Spill and Incident Report: date, location, radionuclide and estimated activity, people involved, survey results before and after cleanup, skin contamination and dose estimates, actions and RSO review. Records of spills that leave contamination after cleanup are kept for decommissioning (10 CFR 30.35(g))."],
    refs: "License commitment (model emergency procedures in NUREG-1556, Vol. 9, Rev. 3); 10 CFR 30.35(g); 10 CFR 20.2202, 20.2203 for reportable exposures.",
  }),

  ...sop(4, "Dose calibrator quality control", {
    purpose: "Make sure each patient dosage is measured accurately, as 10 CFR 35.60 and 35.63 require.",
    scope: "Dose calibrator [[make, model, serial number]] in [[location]].",
    resp: "[[Technologists]] perform constancy; [[RSO / medical physicist]] performs linearity, accuracy and geometry tests.",
    equip: "Long-lived reference sources traceable to NIST (for example Cs-137 and Co-57); [[linearity method: decay of Tc-99m or calibrated shields]].",
    steps: [
      "Calibrate and test the dose calibrator in accordance with nationally recognized standards or the manufacturer's instructions (35.60(b)). This SOP follows [[AAPM Task Group 181 / ANSI N42.13 / the manufacturer's manual]].",
      { h: "Tests and frequencies", items: [
        "**Constancy:** each day of use, before the first patient measurement. Measure the reference source on the commonly used radionuclide settings. Acceptable: within [[±10%]] of the decay-corrected expected reading.",
        "**Linearity:** at installation, after repair, and [[quarterly]], over the full range of activities used, from the highest dosage down to [[1.1 MBq (30 µCi)]]. Acceptable: within [[±10%]].",
        "**Accuracy:** at installation, after repair, and [[annually]], with at least two reference sources of different energies. Acceptable: within [[±10%]] of the certified activity.",
        "**Geometry:** at installation and after repair, for each type of syringe and vial used. Determine correction factors for any volume or container that differs by more than [[±10%]].",
        "**Background and high-voltage checks:** [[each day of use, per the manufacturer]].",
      ]},
      { h: "If a test fails", items: [
        "Stop using the dose calibrator for patient dosages. Tag it out of service and notify the RSO.",
        "Repair or re-calibrate, and repeat the failed test before returning it to service. Correction factors may be used only when the RSO approves and documents them.",
      ]},
      { h: "Patient dosages", items: [
        "Measure each dosage before medical use (35.63). Do not use a dosage outside the prescribed range, or one that differs from the prescribed dosage by more than 20%, unless the authorized user directs otherwise.",
      ]},
    ],
    records: ["Dose calibrator test records: date, results, model and serial number, and name of the person performing the test, kept 3 years (35.2060). Dosage records kept 3 years (35.2063)."],
    refs: "10 CFR 35.60, 35.63, 35.2060, 35.2063; AAPM Report of Task Group 181 (2012); ANSI N42.13.",
  }),

  ...sop(5, "Generator eluate testing", {
    purpose: "Make sure no patient receives a radiopharmaceutical with parent radionuclide breakthrough above the limits in 10 CFR 35.204.",
    scope: "Mo-99/Tc-99m generators [[and Sr-82/Rb-82 generators, if used]].",
    resp: "[[Technologists]] test and record; RSO reviews and makes any required report.",
    equip: "Dose calibrator; molybdenum breakthrough shield; [[Rb-82 generator manufacturer's test equipment]].",
    steps: [
      { h: "Mo-99/Tc-99m generators", items: [
        "Measure the Mo-99 concentration in **each** eluate, following the manufacturer's procedure and the dose calibrator's molybdenum assay setting.",
        "Calculate µCi of Mo-99 per mCi of Tc-99m, decay-corrected to the time of administration if needed. The limit is 0.15 µCi Mo-99 per mCi Tc-99m (0.15 kBq per MBq).",
        "If the result exceeds the limit, do not use the eluate. Notify the RSO.",
      ]},
      { h: "Sr-82/Rb-82 generators", items: [
        "Before the first patient use each day, measure the Sr-82 and Sr-85 concentrations as directed by the manufacturer.",
        "Limits: 0.02 µCi Sr-82 per mCi Rb-82 (0.02 kBq per MBq) and 0.2 µCi Sr-85 per mCi Rb-82 (0.2 kBq per MBq). Follow the manufacturer's alert limits, which may be lower.",
        "If a limit is exceeded, stop patient use and notify the RSO.",
      ]},
      { h: "Reporting", items: [
        "The RSO reports any measurement that exceeds a limit at the time of generator elution, as required by 10 CFR 35.3204: by telephone to the NRC Operations Center (or your state agency) and the generator distributor within 7 calendar days after discovery, followed by a written report within 30 calendar days. [[Confirm your state's reporting rule.]]",
      ]},
    ],
    records: ["Record each measurement (ratio, date and time, name of the person who made it) and keep it for 3 years (35.2204)."],
    refs: "10 CFR 35.204, 35.2204, 35.3204.",
  }),

  ...sop(6, "Written directives and administrations that require one", {
    purpose: "Provide high confidence that each administration requiring a written directive is given as the authorized user intended (10 CFR 35.41).",
    scope: "I-131 sodium iodide above 1.11 MBq (30 µCi), and every therapeutic dosage of unsealed byproduct material [[list therapies used: e.g., I-131, Lu-177 dotatate, Lu-177 PSMA-617, Ra-223]].",
    resp: "Authorized user signs the written directive; the [[technologist / AU]] who administers verifies it; RSO reviews records [[monthly]].",
    steps: [
      { h: "Before the administration", items: [
        "The authorized user dates and signs a written directive before the administration. It includes the patient's name and: for I-131 sodium iodide, the dosage; for other unsealed therapy, the radioactive drug, dosage and route of administration (35.40(b)).",
        "If delay would jeopardize the patient's health because of an emergency, an oral directive is acceptable; it is documented in the patient's record as soon as possible and a written directive is prepared within 48 hours (35.40(a)).",
        "Revisions are dated and signed by the AU before the administration (35.40(c)).",
      ]},
      { h: "At the administration", items: [
        "Verify the patient's identity by more than one method, for example name and date of birth, checked against the written directive and the patient's ID band or ID card (35.41(b)(1)).",
        "Verify that the radioactive drug, dosage and route match the written directive (35.41(b)(2)). Assay the dosage and compare it with the prescribed dosage.",
        "Check manual and computer-generated dose calculations, where used (35.41(b)(3)).",
        "Use a time-out with two staff members [[facility practice]] immediately before administration.",
        "Record the administered dosage and sign the record.",
      ]},
      { h: "Medical events", items: [
        "If an administration differs from the written directive in a way that may meet the definition of a medical event in 10 CFR 35.3045(a), notify the RSO and the AU immediately.",
        "The RSO notifies the NRC Operations Center (or your state agency) by telephone no later than the next calendar day after discovery, makes sure the referring physician and the patient are notified (generally no later than 24 hours after discovery), and submits a written report within 15 days (35.3045).",
        "The same urgency applies to a dose to an embryo or fetus, or a nursing child, reportable under 35.3047.",
      ]},
    ],
    records: ["Keep each written directive for 3 years (35.2040). Keep a copy of these procedures for the duration of the license (35.2041)."],
    refs: "10 CFR 35.40, 35.41, 35.2040, 35.2041, 35.3045, 35.3047.",
  }),

  ...sop(7, "Release of patients", {
    purpose: "Release patients who received radioactive material only when the dose to other people is not likely to exceed the limit in 10 CFR 35.75, and give the instructions required.",
    scope: "Every patient who receives unsealed byproduct material [[or implants]] before leaving the facility's control.",
    resp: "AU or [[designee]] determines release eligibility; [[technologist / nurse]] gives instructions; RSO maintains the release criteria.",
    steps: [
      { h: "Release decision", items: [
        "A patient may be released if the total effective dose equivalent to any other individual from exposure to the released patient is not likely to exceed 5 mSv (0.5 rem) (35.75(a)).",
        "Use NRC Regulatory Guide 8.39, Rev. 1, and the release guidance in NUREG-1556, Vol. 9, Rev. 3, to decide whether release can be based on administered activity, measured dose rate, or a patient-specific calculation. Record the method: [[activity table / dose rate / patient-specific calculation]].",
      ]},
      { h: "Instructions", items: [
        "If the dose to any other individual is likely to exceed 1 mSv (0.1 rem), give the patient written instructions on actions recommended to keep doses to others ALARA (35.75(b)). Use the instruction sheet for each therapy: [[list]].",
        "If the patient is breastfeeding and the dose to a nursing infant or child could exceed 1 mSv (0.1 rem) assuming no interruption, the instructions also include guidance on interrupting or discontinuing breastfeeding and the consequences of not following it.",
        "Review the instructions with the patient, answer questions, and document that they were given.",
      ]},
    ],
    records: ["Keep a record of the basis for release when it is based on patient-specific factors, and of breastfeeding instructions when required, for 3 years after the release date (35.75(c), (d); 35.2075)."],
    refs: "10 CFR 35.75, 35.2075; NRC Regulatory Guide 8.39, Rev. 1 (2020); NUREG-1556, Vol. 9, Rev. 3.",
  }),

  ...sop(8, "Decay-in-storage waste", {
    purpose: "Dispose of short-lived radioactive waste as ordinary or medical waste only after it has decayed to background, as 10 CFR 35.92 allows.",
    scope: "Waste containing byproduct material with a physical half-life of 120 days or less.",
    resp: "[[Technologists]] segregate, store and survey; RSO reviews the decay-in-storage log [[monthly]].",
    equip: "Labeled, shielded waste containers; survey meter with a pancake GM probe; low-background survey location.",
    steps: [
      "Segregate waste by half-life at the point of use: [[e.g., Tc-99m and F-18; I-123 and In-111; I-131; Lu-177]]. Keep sharps in sharps containers.",
      "Label each container with the radionuclide(s), the date it was sealed, and the earliest release date [[at least 10 half-lives of the longest-lived radionuclide, as facility practice]].",
      "Store sealed containers in a secured, posted area.",
      "On or after the release date, take the container to a low-background area. With the survey meter on its most sensitive scale and no interposed shielding, survey all surfaces of the container (35.92(a)(1)).",
      "If any reading is distinguishable from background, return the container to storage and resurvey later.",
      "If readings are indistinguishable from background, remove or obliterate all radiation labels, except labels on materials that stay within containers that will be managed as biomedical waste after release (35.92(a)(2)), and dispose of the waste in [[ordinary trash / regulated medical waste]].",
      "Record the disposal on the Decay-in-Storage Log (RSO-05).",
    ],
    records: ["For each disposal: date, survey instrument used, background radiation level, radiation level measured at the surface of each container, and name of the individual who performed the survey. Keep for 3 years (35.2092)."],
    refs: "10 CFR 35.92, 35.2092.",
  }),
]);
