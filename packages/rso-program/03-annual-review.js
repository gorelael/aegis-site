const { P, H1, H2, Ref, table, note, sp, sig, build, COMMON_NOTE } = require("./lib");

// Landscape: usable width 15840 - 2160 = 13680 DXA
const W = [700, 6300, 2200, 1200, 3280];
const HEAD = ["#", "Question", "Reference", "Yes / No / N/A", "Evidence reviewed, finding"];
let n = 0;
const sec = (title, rows) => [H2(title), table(W, HEAD, rows.map(([q, r]) => [String(++n), q, r, "", ""]), { size: 17, zebra: true })];

module.exports = (out) => build(out + "/03 Annual Radiation Protection Program Review.docx", "Annual Program Review", "RSO-03", [
  H1("Annual Radiation Protection Program Review"),
  P("**Facility:** [[Facility name]]   **License number:** [[License no.]]   **Review period:** [[From]] to [[To]]   **Reviewer:** [[Name]]   **Date completed:** [[Date]]"),
  note([...COMMON_NOTE,
    "10 CFR 20.1101(c) requires the licensee to review the radiation protection program content and implementation at least annually. Use this checklist to document that review. For each question, look at the actual records, not just the procedure. Record every \"No\" on the corrective action log at the end, with an owner and due date."]),

  ...sec("A. License and program management", [
    ["Is the current license on file, and do possession limits, radionuclides, forms, uses and locations match what is actually in use?", "License; 10 CFR 30.34"],
    ["Is the RSO's written agreement on file, and are the RSO's authority, duties and responsibilities established in writing?", "35.24(b), (e); 35.2024"],
    ["Did management approve in writing each new AU, ANP and AMP before they worked in that role, and each license request before submittal?", "35.24(a); 35.2024"],
    ["If the license authorizes two or more types of use under Subparts E, F and H, does a Radiation Safety Committee exist with the required members, and did it meet as committed?", "35.24(f)"],
    ["Were program changes that did not require an amendment recorded, and were required notifications made within 30 days?", "35.26, 35.2026; 35.14"],
    ["Were all license amendments obtained before the change they cover was made?", "35.13"],
    ["Have previous inspection findings and prior annual review findings been corrected?", "Prior reports"],
  ]),
  ...sec("B. Training and supervision", [
    ["Did every worker likely to receive more than 1 mSv (100 mrem) in a year receive the instruction required by 10 CFR 19.12, commensurate with their duties?", "19.12"],
    ["Were individuals working under the supervision of an AU instructed in the safety procedures and written directive procedures that apply to their work, and do they follow them?", "35.27"],
    ["Did ancillary staff (environmental services, security, transport, nursing as applicable) receive annual radiation safety instruction?", "19.12; license commitment"],
    ["Did nursing staff caring for therapy patients who cannot be released receive the training required for that therapy?", "35.310, 35.410 (as applicable)"],
    ["Were hazmat employees who prepare or receive radioactive material packages trained, with training within the last 3 years?", "49 CFR 172.704"],
  ]),
  ...sec("C. Occupational dose and ALARA", [
    ["Were dosimeters issued to everyone who meets the monitoring criteria, and exchanged and processed on schedule (NVLAP-accredited processor)?", "20.1501(d), 20.1502"],
    ["Did the RSO review each dosimetry report, and were Level I and Level II investigations performed and documented?", "ALARA program"],
    ["Were all doses within the limits for adults, minors and declared pregnant women?", "20.1201, 20.1207, 20.1208"],
    ["Were prior dose histories obtained where required, and are dose records (NRC Form 5 or equivalent) complete?", "20.2104, 20.2106"],
    ["Did workers receive their annual dose reports where required?", "19.13"],
    ["Is the dose to members of the public demonstrated to be within 1 mSv per year and 0.02 mSv in any one hour?", "20.1301, 20.1302"],
  ]),
  ...sec("D. Instruments", [
    ["Is the dose calibrator calibrated and tested (constancy, linearity, accuracy, geometry) per nationally recognized standards or the manufacturer's instructions, with records?", "35.60, 35.2060"],
    ["Were survey meters calibrated before first use, annually and after repair, with all scales up to 10 mSv/h checked, and not used when more than 20% off?", "35.61, 35.2061"],
    ["Are daily or before-use check source readings recorded for survey meters and well counters?", "License commitment"],
  ]),
  ...sec("E. Dosages, generators and labeling", [
    ["Was the activity of each dosage determined and recorded before medical use, and were dosages within the prescribed range or 20%, unless the AU directed otherwise?", "35.63, 35.2063"],
    ["Was Mo-99 measured in each Mo-99/Tc-99m generator eluate, and Sr-82 and Sr-85 measured before the first patient use each day for Sr-82/Rb-82 generators, with records?", "35.204, 35.2204"],
    ["Were any generator results above the limits reported as required?", "35.204(e), 35.3204"],
    ["Are syringes, vials and their shields labeled with the radioactive drug?", "35.69"],
  ]),
  ...sec("F. Surveys", [
    ["Were end-of-day surveys done in all areas where unsealed material requiring a written directive was prepared or administered?", "35.70, 35.2070"],
    ["Were routine ambient and removable contamination surveys done at the frequency and trigger levels in the license commitment, and were results over trigger levels acted on?", "20.1501; license commitment"],
    ["Were packages received monitored within the required time, and were any results above the limits reported?", "20.1906"],
  ]),
  ...sec("G. Sealed sources", [
    ["Were sealed sources leak tested at intervals not exceeding 6 months, with a test able to detect 185 Bq (0.005 µCi)?", "35.67(c), (d); 35.2067"],
    ["Was a physical inventory of all sealed sources and brachytherapy sources conducted at intervals not exceeding 6 months?", "35.67(g); 35.2067"],
    ["Are sources in storage secured and labeled?", "20.1801, 20.1904"],
  ]),
  ...sec("H. Written directives and medical events", [
    ["Was a written directive dated and signed by an AU before each administration requiring one (I-131 sodium iodide above 1.11 MBq (30 µCi), and any therapeutic dosage of unsealed material)?", "35.40, 35.2040"],
    ["Do written procedures exist and get followed to verify patient identity by more than one method, and that each administration follows the written directive?", "35.41, 35.2041"],
    ["Were any medical events or embryo, fetus or nursing child doses identified, and if so, reported and notified on time?", "35.3045, 35.3047"],
  ]),
  ...sec("I. Release of patients", [
    ["Was each patient released only when the dose to others is not likely to exceed 5 mSv (0.5 rem)?", "35.75(a)"],
    ["Were instructions given when the dose to others is likely to exceed 1 mSv (0.1 rem), including breastfeeding instructions when needed?", "35.75(b)"],
    ["Are release records kept where required (patient-specific release calculations, breastfeeding instructions)?", "35.75(c), (d); 35.2075"],
  ]),
  ...sec("J. Waste and effluents", [
    ["Was decay-in-storage waste (half-life of 120 days or less) surveyed at the surface on the most sensitive scale with no shielding, found indistinguishable from background, and labels removed before disposal?", "35.92, 35.2092"],
    ["Were sewer releases, if any, within 10 CFR 20.2003 and Appendix B, Table 3 limits?", "20.2003"],
    ["Were air effluents, if any, evaluated against the 0.1 mSv (10 mrem) constraint?", "20.1101(d)"],
    ["Were waste transfers made only to authorized recipients, with records?", "20.2001, 20.2006"],
  ]),
  ...sec("K. Security, posting and labeling", [
    ["Is licensed material in storage secured from unauthorized removal, and material in use under constant surveillance and control?", "20.1801, 20.1802"],
    ["Are areas posted as required (radiation area, radioactive materials) and is NRC Form 3 (or the state equivalent) posted?", "20.1902; 19.11"],
    ["Are containers labeled as required?", "20.1904"],
  ]),
  ...sec("L. Emergencies and incidents", [
    ["Are spill and emergency procedures posted and current, and was any spill handled and documented according to them?", "License commitment"],
    ["Were any lost or stolen material, overexposures or other reportable events reported as required?", "20.2201, 20.2202, 20.2203; 30.50"],
  ]),
  ...sec("M. Records", [
    ["Are all Part 35 Subpart L and Part 20 Subpart L records complete, retrievable and kept for the required period?", "35 Subpart L; 20 Subpart L"],
    ["Are records important to decommissioning (spills, contamination left in place) kept?", "30.35(g)"],
  ]),

  H2("Corrective action log"),
  table([700, 5400, 2600, 1800, 3180], ["Item #", "Finding", "Corrective action", "Owner", "Due / completed"], [], { blank: 8, rowH: 560 }),
  sp(),
  H2("Summary and sign-off"),
  table([13680], ["Overall summary of program content and implementation"], [[""]], { rowH: 1800 }),
  sp(),
  table([4560, 4560, 4560], ["Name and title", "Signature", "Date"], [["RSO: [[Name]]", "", ""], ["Management: [[Name, title]]", "", ""], ["RSC chair (if any): [[Name]]", "", ""]], { rowH: 560 }),
  Ref("Keep this review for 3 years as a record of an audit and review of program content and implementation (10 CFR 20.2102(a)(2), (b)). Present the results to the RSC or management."),
], { landscape: true });
