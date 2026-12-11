const { P, H1, H2, Ref, table, note, sp, build, COMMON_NOTE } = require("./lib");
const { Paragraph, PageBreak } = require("docx");
const brk = () => new Paragraph({ children: [new PageBreak()] });

// Landscape usable width 13680 DXA
const log = (title, intro, widths, head, rows, refs) => [
  brk(), H2(title), P(intro), table(widths, head, [], { blank: rows, rowH: 440, size: 16 }), Ref(refs),
];
const meta = (extra = []) => table([2200, 4640, 2200, 4640], null, [
  ["Facility", "[[Facility name]]", "License no.", "[[License no.]]"],
  ...extra,
]);

module.exports = (out) => build(out + "/05 Forms and Logs.docx", "Forms and Logs", "RSO-05", [
  H1("Forms and Logs"),
  note([...COMMON_NOTE,
    "Print each log, or keep it electronically, as long as records are complete, legible and retrievable for the full retention period. Add rows as needed. Retention periods shown are the NRC minimums; your state or license may require longer."]),
  table([700, 7380, 5600], ["#", "Form", "Retention (NRC minimum)"], [
    ["1", "Package receipt log", "Per 10 CFR 20.2103 (surveys); facility practice [[3 years]]"],
    ["2", "Area survey and wipe test log", "3 years for 35.70 surveys (35.2070)"],
    ["3", "Survey meter calibration and daily check log", "Calibrations 3 years (35.2061)"],
    ["4", "Dose calibrator constancy log; linearity and accuracy record", "3 years (35.2060)"],
    ["5", "Generator eluate test log (Mo-99, Sr-82, Sr-85)", "3 years (35.2204)"],
    ["6", "Sealed source leak test and semiannual inventory", "3 years (35.2067)"],
    ["7", "Decay-in-storage log", "3 years (35.2092)"],
    ["8", "Training roster", "Facility practice [[3 years / duration of employment]]; 35.310 and 35.410 safety instruction 3 years (35.2310)"],
    ["9", "Spill and incident report", "Decommissioning records until license termination (30.35(g)) when contamination remains"],
  ]),

  ...log("1. Package receipt log", "Monitor labeled packages within 3 hours of receipt during working hours (SOP 1).",
    [1300, 900, 1400, 1300, 1300, 1200, 1300, 1300, 1300, 1080, 1800],
    ["Date", "Time", "Supplier / carrier", "Radionuclide", "Activity", "Label (W-I, Y-II, Y-III)", "Surface (mrem/h)", "1 m (mrem/h)", "Wipe (dpm/cm²)", "Initials", "Packaging defaced? Notes"],
    16, "10 CFR 20.1906"),

  ...log("2. Area survey and wipe test log", "Attach the area map with numbered survey and wipe points. Trigger levels: ambient [[ ]] mrem/h; removable [[ ]] dpm/100 cm² restricted, [[ ]] dpm/100 cm² unrestricted.",
    [1300, 1800, 1500, 1500, 1500, 1500, 1500, 1080, 2000],
    ["Date", "Area / point #", "Survey type (end-of-day, weekly)", "Ambient (mrem/h)", "Wipe (cpm)", "Wipe (dpm/100 cm²)", "Instrument S/N", "Initials", "Above trigger? Action"],
    16, "10 CFR 35.70, 35.2070; 20.1501"),

  ...log("3. Survey meter calibration and daily check log", "Before each day of use, check the meter with its check source and battery. Out-of-tolerance readings: remove from service and notify the RSO.",
    [1300, 2200, 1600, 1700, 1700, 1600, 1080, 2500],
    ["Date", "Meter / probe S/N", "Battery OK?", "Check source reading", "Expected range", "Background", "Initials", "Calibration due date / notes"],
    16, "10 CFR 35.61 (calibrate before first use, annually and after repair; do not use if more than 20% off); 35.2061"),

  brk(), H2("4. Dose calibrator constancy log"),
  meta([["Dose calibrator", "[[Make, model, S/N]]", "Reference source", "[[Cs-137 S/N, activity, cal. date]]"]]),
  sp(),
  table([1300, 1300, 1700, 1700, 1700, 1700, 1300, 1080, 1900],
    ["Date", "Background", "Cs-137 setting reading", "Expected (decay-corrected)", "% difference", "Other settings checked", "Within ±[[10]]%?", "Initials", "Notes"], [], { blank: 14, rowH: 440, size: 16 }),
  Ref("10 CFR 35.60, 35.2060. Constancy before first patient measurement each day of use (SOP 4)."),
  brk(), H2("4b. Dose calibrator linearity, accuracy and geometry record"),
  meta([["Dose calibrator", "[[Make, model, S/N]]", "Test date", "[[Date]]"]]),
  sp(),
  table([2600, 2600, 2600, 2600, 3280], ["Test", "Method / sources", "Result", "Acceptable?", "Performed by / reviewed by"],
    [["Linearity", "", "", "", ""], ["Accuracy: source 1", "", "", "", ""], ["Accuracy: source 2", "", "", "", ""], ["Geometry: syringe", "", "", "", ""], ["Geometry: vial", "", "", "", ""]], { rowH: 700 }),
  Ref("Attach data sheets or software printouts."),

  ...log("5. Generator eluate test log", "Mo-99: test each eluate; limit 0.15 µCi Mo-99 per mCi Tc-99m. Sr-82/Rb-82: test before first patient use each day; limits 0.02 µCi Sr-82 and 0.2 µCi Sr-85 per mCi Rb-82 (SOP 5).",
    [1300, 1000, 1800, 1600, 1600, 1600, 1500, 1080, 2200],
    ["Date", "Time", "Generator lot / S/N", "Tc-99m or Rb-82 (mCi)", "Mo-99 or Sr-82 (µCi)", "Sr-85 (µCi)", "Ratio (µCi/mCi)", "Initials", "Within limit? Action"],
    16, "10 CFR 35.204, 35.2204, 35.3204"),

  brk(), H2("6. Sealed source leak test and semiannual inventory"),
  P("Leak test at intervals not exceeding 6 months with a method able to detect 185 Bq (0.005 µCi). If 185 Bq or more of removable contamination is found, withdraw the source from use immediately and file a report within 5 days (35.67, 35.3067). Exempt: sources with a half-life of less than 30 days, gases, and sources of 3.7 MBq (100 µCi) or less of beta- or gamma-emitting material or 0.37 MBq (10 µCi) or less of alpha-emitting material."),
  table([2000, 1400, 1700, 1700, 1800, 1500, 1500, 2080],
    ["Source ID / S/N", "Radionuclide", "Activity (on cal. date)", "Location", "Leak test date", "Result (µCi)", "Pass (< 0.005 µCi)?", "Inventory verified (date, initials)"], [], { blank: 12, rowH: 440, size: 16 }),
  Ref("10 CFR 35.67, 35.2067. Inventory at intervals not exceeding 6 months."),

  ...log("7. Decay-in-storage log", "Survey each container at the surface, on the most sensitive scale, with no interposed shielding, in a low-background area (SOP 8).",
    [1500, 1700, 1500, 1500, 1500, 1600, 1600, 1080, 1700],
    ["Container ID", "Radionuclide(s)", "Date sealed", "Survey date", "Background", "Surface reading (highest)", "Instrument S/N", "Initials", "Labels removed? Disposed as"],
    16, "10 CFR 35.92, 35.2092"),

  ...log("8. Training roster", "Record every training session: initial, annual refresher and any special instruction.",
    [2600, 2000, 1800, 2000, 2000, 1300, 1980],
    ["Name", "Role / department", "Date", "Course or topic", "Instructor / provider", "Score (if tested)", "Signature"],
    16, "10 CFR 19.12; 35.27; 35.310, 35.410 (if applicable); 49 CFR 172.704 (hazmat)"),

  brk(), H2("9. Spill and incident report"),
  table([3000, 10680], null, [
    ["Date and time", "[[ ]]"],
    ["Location", "[[ ]]"],
    ["Radionuclide and estimated activity", "[[ ]]"],
    ["Minor or major", "[[ ]]"],
    ["People involved / contaminated", "[[ ]]"],
    ["How it happened", ""],
    ["Actions taken", ""],
    ["Survey results before cleanup", ""],
    ["Survey and wipe results after cleanup", ""],
    ["Skin contamination and dose estimate", ""],
    ["Contamination left in place?", "[[No / Yes: location, level; keep for decommissioning per 30.35(g)]]"],
    ["Reportable?", "[[No / Yes: rule, to whom, date]]"],
    ["Corrective actions", ""],
  ], { rowH: 520 }),
  sp(),
  table([4560, 4560, 4560], ["Name and title", "Signature", "Date"], [["Reported by: [[Name]]", "", ""], ["RSO review: [[Name]]", "", ""]], { rowH: 560 }),
], { landscape: true });
