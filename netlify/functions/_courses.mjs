// Training courses sold one at a time. Price in cents; access in days.
// sellable: false = listed but not for sale yet (awaiting a state or board confirmation).
const xr = (ed, state, aud, price, sellable, status) => ({
  name: `X-ray Operator Radiation Safety: ${state} Edition${aud ? " (" + aud + ")" : ""}`,
  price, days: 365, path: `/courses/xr-${ed}/`, page: "xray", edition: ed, sellable, status,
});
export const COURSES = {
  "dot-ram": { name: "DOT Hazmat Shipper Training: Radioactive Materials", price: 7500, days: 365, path: "/courses/dot-ram/", page: "dot-ram", sellable: true },
  "xr-ga-med": xr("ga-med", "Georgia", "Medical", 12900, true),
  "xr-ga-dent": xr("ga-dent", "Georgia", "Dental", 12900, true),
  "xr-ga-vet": xr("ga-vet", "Georgia", "Veterinary", 12900, true),
  "xr-al": xr("al", "Alabama", "", 9900, true),
  "xr-sc-vet": xr("sc-vet", "South Carolina", "Veterinary", 8900, true),
  "xr-ky-dent": xr("ky-dent", "Kentucky", "Dental", 12900, false, "Pending confirmation from the Kentucky Board of Dentistry"),
  "xr-tn": xr("tn", "Tennessee", "Medical", 9900, false, "Pending Tennessee Board of Medical Examiners approval"),
  "xr-ms": xr("ms", "Mississippi", "Limited operators", 12900, false, "Pending Mississippi Board of Medical Licensure approval"),
};
