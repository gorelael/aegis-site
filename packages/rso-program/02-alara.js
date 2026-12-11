const { brk, P, H1, H2, H3, UL, OL, Ref, table, note, sp, sig, build, COMMON_NOTE } = require("./lib");

module.exports = (out) => build(out + "/02 ALARA Program.docx", "ALARA Program", "RSO-02", [
  H1("ALARA Program"),
  P("**Facility:** [[Facility name]]   **License number:** [[License no.]]   **Effective date:** [[Date]]   **Revision:** [[0]]"),
  note(COMMON_NOTE),

  H2("1. Management commitment"),
  P("[[Facility name]] is committed to keeping occupational doses and doses to members of the public as low as is reasonably achievable (ALARA), as required by 10 CFR 20.1101(b). Management will provide the resources, training and authority needed to do so, and will review this program and its results at least annually."),
  sig(["Senior management: [[Name, title]]"]),
  Ref("10 CFR 20.1101(b) requires the licensee to use, to the extent practical, procedures and engineering controls based on sound radiation protection principles to achieve occupational doses and doses to members of the public that are ALARA."),

  H2("2. Responsibilities"),
  table([2400, 6960], ["Who", "ALARA responsibility"], [
    ["Management", "Provides resources and authority; reviews ALARA results at least annually; supports the RSO in stopping unsafe work."],
    ["Radiation Safety Officer", "Runs the program: reviews dosimetry each monitoring period, investigates doses above investigation levels, recommends controls, reports to the RSC or management, and conducts the annual program review."],
    ["Radiation Safety Committee (if any)", "Reviews ALARA reports at least [[quarterly]] and the effectiveness of the program; approves changes to investigation levels."],
    ["Authorized users", "Make sure the people they supervise follow ALARA practices and procedures."],
    ["Every worker", "Wears assigned dosimeters correctly, follows procedures, uses time, distance and shielding, and reports unusual exposures, lost dosimeters and spills right away."],
  ]),

  H2("3. Who is monitored"),
  P("The facility monitors occupational exposure and supplies dosimetry as required by 10 CFR 20.1502:"),
  UL([
    "Adults likely to receive, in one year, more than 10% of the applicable annual limit (more than 5 mSv (500 mrem) deep-dose equivalent, 15 mSv (1.5 rem) lens dose, or 50 mSv (5 rem) shallow dose to the skin or an extremity) from sources external to the body.",
    "Minors likely to receive more than 1 mSv (0.1 rem) deep-dose equivalent, 1.5 mSv (0.15 rem) lens dose, or 5 mSv (0.5 rem) shallow dose in a year.",
    "Declared pregnant women likely to receive more than 1 mSv (0.1 rem) during the entire pregnancy.",
    "Individuals entering a high or very high radiation area.",
    "Internal monitoring when an adult is likely to receive, in one year, an intake above 10% of the applicable annual limit on intake (ALI), or a minor or declared pregnant woman a committed effective dose equivalent above 1 mSv (0.1 rem) (for example, [[radioiodine therapy staff, if applicable]]).",
  ]),
  P("**Facility practice:** [[e.g., whole-body dosimeters for all nuclear medicine technologists, nurses on therapy units and radiopharmacy staff; ring dosimeters for anyone who elutes generators, prepares or administers doses]]. Monitoring period: [[monthly / quarterly]]."),
  Ref("10 CFR 20.1502; occupational dose limits in 10 CFR 20.1201, 20.1207 and 20.1208."),

  H2("4. Investigation levels"),
  P("Investigation levels are set well below the regulatory limits so that rising doses are caught early. They are not dose limits. The levels below are per calendar quarter and follow the two-level model long used in NRC guidance for medical programs; the RSO may set different levels for a person or group with documented justification, approved by [[the RSC / management]]."),
  table([3760, 1800, 1800, 2000], ["Dose per calendar quarter", "Level I", "Level II", "Annual limit (reference)"], [
    ["Deep-dose equivalent or total effective dose equivalent", "1.25 mSv\n(125 mrem)", "3.75 mSv\n(375 mrem)", "50 mSv (5 rem) TEDE"],
    ["Lens dose equivalent", "3.75 mSv\n(375 mrem)", "11.25 mSv\n(1,125 mrem)", "150 mSv (15 rem)"],
    ["Shallow dose equivalent, skin or extremity", "12.5 mSv\n(1,250 mrem)", "37.5 mSv\n(3,750 mrem)", "500 mSv (50 rem)"],
    ["Facility-specific: [[e.g., declared pregnant worker, monthly]]", "[[value]]", "[[value]]", "5 mSv (0.5 rem) per pregnancy"],
  ]),
  sp(),
  H3("Actions"),
  table([1900, 7460], ["Result", "Required action"], [
    ["Below Level I", "No action beyond routine RSO review of the dosimetry report."],
    ["Level I or above, below Level II", "The RSO reviews the dose, compares it with the worker's history and workload, and informs the worker. Reported to [[the RSC / management]] at the next review. No formal investigation is required unless the RSO judges one useful."],
    ["Level II or above", "The RSO investigates promptly: interviews the worker, reviews work practices and workload, confirms the dosimeter result, and documents causes and corrective actions on the ALARA Investigation Form (below). Reported to [[the RSC / management]], which reviews the corrective actions."],
    ["Any dose that may exceed a limit, or a lost or damaged dosimeter", "Notify the RSO immediately. The RSO determines whether a report to the regulator is required (10 CFR 20.2202, 20.2203) and assigns a dose for any lost dosimeter, with the method documented."],
  ]),

  H2("5. ALARA practices"),
  UL([
    "**Time, distance, shielding:** prepare and assay doses behind L-block shields; use syringe and vial shields; handle sources with tongs or forceps; keep patients who have received radiopharmaceuticals at a practical distance when you are not caring for them.",
    "**Contamination control:** gloves and lab coats in use areas; absorbent pads; no eating, drinking or applying cosmetics where unsealed material is used; survey hands and shoes before leaving the area.",
    "**Planning:** plan therapy administrations and generator handling in advance; use mock-ups or dry runs for new procedures.",
    "**Engineering controls:** [[fume hood, ventilated dispensing station, shielded waste containers, syringe shields with leaded glass]].",
    "**Workload balance:** rotate high-dose tasks such as elution and dose preparation when practical.",
  ]),

  H2("6. Declared pregnant workers"),
  P("A woman may voluntarily declare her pregnancy to the RSO in writing, including her estimated date of conception. Once declared, the dose to the embryo or fetus is limited to 5 mSv (0.5 rem) for the entire pregnancy, and the facility makes efforts to avoid substantial variation above a uniform monthly exposure rate. A worker may withdraw her declaration in writing at any time. All workers receive the prenatal radiation exposure instruction described in NRC Regulatory Guide 8.13."),
  Ref("10 CFR 20.1208; 10 CFR 20.1003 (definition of declared pregnant woman); Regulatory Guide 8.13."),

  H2("7. Members of the public"),
  P("The facility demonstrates that no member of the public receives more than 1 mSv (0.1 rem) in a year from licensed operations, and that the dose in any unrestricted area does not exceed 0.02 mSv (2 mrem) in any one hour, by [[surveys of adjacent unrestricted areas / calculation of the dose to the most exposed individual]] (10 CFR 20.1301, 20.1302). Air emissions of radioactive material are kept low enough that the most exposed member of the public is not expected to receive more than 0.1 mSv (10 mrem) per year from them (10 CFR 20.1101(d)). Release of patients is handled under 10 CFR 35.75 (see the Patient Release SOP)."),

  H2("8. Reviews and records"),
  UL([
    "The RSO reviews each dosimetry report within [[30 days]] of receipt and initials it.",
    "The RSO reports ALARA results to [[the RSC / management]] at least [[quarterly]].",
    "This program's content and implementation are reviewed at least annually (10 CFR 20.1101(c)) using the Annual Program Review checklist (RSO-03).",
    "Each worker receives an annual report of their dose when required by 10 CFR 19.13.",
    "Records of individual monitoring results (NRC Form 5 or equivalent) and of the radiation protection program are kept until the license is terminated (10 CFR 20.2102, 20.2106).",
  ]),

  brk(),
  H2("Attachment: ALARA investigation form"),
  table([3000, 6360], null, [
    ["Worker name / ID", "[[ ]]"],
    ["Monitoring period", "[[ ]]"],
    ["Dosimeter type and location", "[[whole body / ring, left or right]]"],
    ["Reported dose", "[[ ]]"],
    ["Level exceeded", "[[Level I / Level II]]"],
    ["Previous 4 periods", "[[ ]]"],
    ["Workload this period", "[[number of elutions, doses prepared, patients, therapies]]"],
  ]),
  sp(),
  table([9360], ["Findings (interview, work practices, dosimeter validity)"], [[""]], { blank: 0, rowH: 1600 }),
  sp(),
  table([9360], ["Cause and corrective actions"], [[""]], { blank: 0, rowH: 1600 }),
  sp(),
  table([3000, 6360], null, [
    ["Dose result accepted as reported?", "[[Yes / No, explain]]"],
    ["Worker informed (date)", "[[ ]]"],
    ["Reported to RSC / management (date)", "[[ ]]"],
  ]),
  sp(),
  sig(["RSO: [[Name]]", "Worker: [[Name]]"]),
]);
