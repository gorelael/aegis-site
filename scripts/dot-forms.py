"""Draws four completed Class 7 shipping documents (highway, rail, air, vessel) as Letter PDFs.
Each form is drawn twice: clean (for download) and annotated with numbered callouts (for the course page)."""
import sys
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import Color, black, white

pdfmetrics.registerFont(TTFont("Sig", "/home/claude/work/dotforms/HomemadeApple.ttf"))
W, H = letter
RED = Color(0.82, 0.07, 0.10)
MAG = Color(0.54, 0.12, 0.48)
GREY = Color(0.35, 0.35, 0.35)
TYPE = "Courier"


class F:
    def __init__(self, path, annotate):
        self.c = canvas.Canvas(path, pagesize=letter)
        self.a = annotate

    def box(self, x, y, w, h, label=None, lw=0.8, size=6.3, bold=False):
        """x, y = top-left corner (y measured from the page top)."""
        c = self.c
        c.setLineWidth(lw); c.setStrokeColor(black)
        c.rect(x, H - y - h, w, h)
        if label:
            c.setFillColor(black)
            c.setFont("Helvetica-Bold" if bold else "Helvetica", size)
            yy = H - y - size - 2
            for ln in label.split("\n"):
                c.drawString(x + 3, yy, ln); yy -= size + 1

    def text(self, x, y, s, size=9, font=TYPE, color=black, width=None, lead=None):
        c = self.c; c.setFillColor(color); c.setFont(font, size)
        lead = lead or size + 2
        lines = []
        for para in s.split("\n"):
            lines += simpleSplit(para, font, size, width) if width else [para]
        yy = H - y - size
        for ln in lines:
            c.drawString(x, yy, ln); yy -= lead
        return len(lines) * lead

    def ctext(self, x, y, w, s, size=9, font="Helvetica-Bold"):
        c = self.c; c.setFillColor(black); c.setFont(font, size)
        c.drawCentredString(x + w / 2, H - y - size, s)

    def strike(self, x, y, w):
        c = self.c; c.setLineWidth(1.1); c.setStrokeColor(black)
        c.line(x - 1, H - y, x + w + 1, H - y)

    def check(self, x, y, on):
        c = self.c; c.setLineWidth(0.7); c.rect(x, H - y - 8, 8, 8)
        if on:
            c.setFont("Helvetica-Bold", 9); c.drawString(x + 1.3, H - y - 7, "X")

    def sig(self, x, y, s, size=13):
        self.text(x, y, s, size=size, font="Sig", color=Color(0.08, 0.15, 0.45))

    def n(self, x, y, k):
        if not self.a:
            return
        c = self.c
        c.setFillColor(MAG); c.setStrokeColor(white); c.setLineWidth(1.2)
        c.circle(x, H - y, 8, stroke=1, fill=1)
        c.setFillColor(white); c.setFont("Helvetica-Bold", 9)
        c.drawCentredString(x, H - y - 3.2, str(k))

    def save(self):
        self.c.showPage(); self.c.save()


CERT_DOT = ("This is to certify that the above-named materials are properly classified, described, packaged, "
            "marked and labeled, and are in proper condition for transportation according to the applicable "
            "regulations of the Department of Transportation.")


def bill_of_lading(path, annotate, mode):
    f = F(path, annotate)
    L, R = 36, W - 36
    hw = mode == "highway"
    f.ctext(L, 30, R - L, "STRAIGHT BILL OF LADING - SHORT FORM - NOT NEGOTIABLE", 12)
    f.box(L, 50, 150, 26, "Date"); f.text(L + 4, 62, "12/14/2026")
    f.box(L + 150, 50, 90, 26, "Page"); f.text(L + 154, 62, "1 of 1")
    f.box(L + 240, 50, R - L - 240, 26, "Bill of Lading Number", bold=True)
    f.text(L + 244, 62, "RMC-2026-1214" if hw else "TCR-2026-0418", 10, "Courier-Bold")
    mid = L + 270
    # Left column
    f.box(L, 76, mid - L, 74, "SHIP FROM", bold=True)
    f.text(L + 4, 90, ("Riverside Medical Center Radiopharmacy\n100 Main Street\nSpringfield, IL 62701\nSID No.: RMC-RP" if hw else
                       "Tri-County Industrial Radiography\n45 Foundry Road\nBirmingham, AL 35203\nSID No.: TCR-01"), 9)
    f.box(L, 150, mid - L, 74, "SHIP TO", bold=True)
    f.text(L + 4, 164, ("Lakeview Hospital, Nuclear Medicine\n200 Lake Road\nColumbus, OH 43210\nAttn: Hot Lab Receiving" if hw else
                        "Gulf Source Services, Receiving\n900 Harbor Drive\nMobile, AL 36602\nAttn: Source Vault"), 9)
    f.box(L, 224, mid - L, 52, "THIRD PARTY FREIGHT CHARGES BILL TO", bold=True)
    f.text(L + 4, 238, "None", 9)
    # Right column
    f.box(mid, 76, R - mid, 30, "CARRIER NAME", bold=True)
    f.text(mid + 4, 90, "Example Medical Courier, Inc." if hw else "Example Railroad Company", 9)
    f.box(mid, 106, R - mid, 30, "Trailer / vehicle number" if hw else "Car initials and number", bold=True)
    f.text(mid + 4, 120, "Van 12" if hw else "ABCX 123456", 9)
    if not hw: f.n(R - 14, 121, 1)
    f.box(mid, 136, (R - mid) / 2, 30, "Seal number(s)"); f.text(mid + 4, 150, "n/a" if hw else "0045821", 9)
    f.box(mid + (R - mid) / 2, 136, (R - mid) / 2, 30, "SCAC"); f.text(mid + (R - mid) / 2 + 4, 150, "EXMC" if hw else "EXRR", 9)
    f.box(mid, 166, R - mid, 30, "Pro number / waybill number"); f.text(mid + 4, 180, "MC-55821" if hw else "WB-209931", 9)
    f.box(mid, 196, R - mid, 80, "Freight charge terms (freight charges are prepaid unless marked otherwise)", bold=True)
    for i, (t, on) in enumerate([("Prepaid", True), ("Collect", False), ("3rd Party", False)]):
        f.check(mid + 8 + i * 80, 214, on); f.text(mid + 20 + i * 80, 214, t, 8, "Helvetica")
    f.text(mid + 8, 236, "Master bill of lading with attached underlying bills", 6.5, "Helvetica")
    f.check(mid + 8, 248, False)
    # Carrier information table
    y = 286
    f.box(L, y, R - L, 14, None); f.ctext(L, y + 2, R - L, "CARRIER INFORMATION", 8)
    cols = [("HANDLING\nUNIT QTY", 46), ("TYPE", 40), ("PACKAGE\nQTY", 42), ("TYPE", 40), ("WEIGHT", 50), ("H.M.\n(X)", 28),
            ("COMMODITY DESCRIPTION\nCommodities requiring special care in handling or\nstowing must be so marked and packaged.", 0), ("NMFC #", 44), ("CLASS", 36)]
    fixed = sum(w for _, w in cols); cols[6] = (cols[6][0], (R - L) - fixed)
    x = L; y += 14
    for lab, w in cols:
        f.box(x, y, w, 34, lab, size=5.6, bold=True); x += w
    y += 34
    rows = ([("1", "BOX", "1", "BOX", "9 kg", "X",
              "UN2915, Radioactive material, Type A package, non-special form, non fissile or fissile-excepted, 7\n"
              "Lu-177, liquid (lutetium chloride in 0.05 M HCl), 7.4 GBq (200 mCi)\nRADIOACTIVE YELLOW-II, Transport Index 0.4", "", "")]
            if hw else
            [("1", "CRATE", "1", "PKG", "180 kg", "X",
              "UN2915, Radioactive material, Type A package, non-special form, non fissile or fissile-excepted, 7\n"
              "Co-60, solid (cobalt metal), 37 GBq (1 Ci)\nRADIOACTIVE YELLOW-III, Transport Index 1.5", "", ""),
             ("1", "PLT", "12", "BOX", "640 kg", "", "Steel pipe fittings", "", "")])
    for r in rows:
        x = L
        rh = 76 if r[5] else 22
        for (lab, w), v in zip(cols, r):
            f.box(x, y, w, rh)
            if lab.startswith("COMMODITY"):
                f.text(x + 4, y + 5, v, 8.2, width=w - 8, lead=10)
            else:
                f.text(x + 4, y + 5, v, 8.5)
            x += w
        if r[5]:
            hmx = L + 46 + 40 + 42 + 40 + 50
            f.n(hmx + 14, y + 40, 2 if not hw else 1)
            f.n(R + 14, y + 12, 3 if not hw else 2)
            f.n(R + 14, y + 42, 4 if not hw else 3)
        y += rh
    for _ in range(3 if hw else 2):
        x = L
        for lab, w in cols:
            f.box(x, y, w, 18); x += w
        y += 18
    x = L
    tot = [("1", 46), ("", 40), ("1" if hw else "13", 42), ("", 40), ("9 kg" if hw else "820 kg", 50), ("", 28), ("GRAND TOTAL", cols[6][1]), ("", 44), ("", 36)]
    for v, w in tot:
        f.box(x, y, w, 18); f.text(x + 4, y + 4, v, 8.5, "Courier-Bold"); x += w
    y += 26
    # Emergency response and placards
    f.box(L, y, (R - L) / 2, 46, "EMERGENCY RESPONSE TELEPHONE (monitored 24 hours)", bold=True)
    f.text(L + 4, y + 16, "1-800-555-0100\nRiverside Medical Center Radiation Safety" if hw else "1-800-555-0100\nTri-County Radiation Safety Officer", 8.5)
    f.n((L + R) / 2 - 14, y + 22, 4 if hw else 6)
    f.box((L + R) / 2, y, (R - L) / 2, 46, "EMERGENCY RESPONSE INFORMATION / PLACARDS", bold=True)
    f.text((L + R) / 2 + 4, y + 16, ("ERG Guide 163 attached\nPlacards: not required (Yellow-II only)" if hw else
                                     "ERG Guide 163 attached\nPlacards: RADIOACTIVE, all 4 sides of car"), 8.5)
    if not hw: f.n(R + 14, y + 30, 5)
    y += 46
    # Certification
    f.box(L, y, (R - L) * 0.58, 92, "SHIPPER CERTIFICATION", bold=True)
    f.text(L + 4, y + 14, CERT_DOT, 7.6, "Helvetica", width=(R - L) * 0.58 - 8, lead=9.4)
    f.text(L + 4, y + 52, "Shipper signature / date", 6.3, "Helvetica")
    f.sig(L + 10, y + 62, "J. Melton" if hw else "J. Melton")
    f.text(L + 150, y + 72, "12/14/2026", 9)
    f.n(L + (R - L) * 0.58 - 14, y + 70, 5 if hw else 7)
    x2 = L + (R - L) * 0.58
    f.box(x2, y, R - x2, 92, "CARRIER SIGNATURE / PICKUP DATE", bold=True)
    f.text(x2 + 4, y + 14, "Carrier acknowledges receipt of packages and required placards. Carrier certifies emergency response "
                           "information was made available and/or carrier has the DOT emergency response guidebook or equivalent "
                           "documentation in the vehicle.", 6.4, "Helvetica", width=R - x2 - 8, lead=7.8)
    f.sig(x2 + 10, y + 60, "J. Melton" if hw else "J. Melton", 12)
    f.text(x2 + 140, y + 72, "12/14/2026", 9)
    y += 100
    f.text(L, y, "Shipper's name and title: J. Melton, Radiation Safety Officer" if hw else "Shipper's name and title: J. Melton, Radiation Safety Officer", 7.5, "Helvetica")
    f.save()


def dgd_air(path, annotate):
    f = F(path, annotate)
    c = f.c
    # Red diagonal hatching on both vertical margins, as on every declaration
    for x0 in (14, W - 32):
        c.saveState(); p = c.beginPath(); p.rect(x0, 18, 18, H - 36); c.clipPath(p, stroke=0)
        c.setStrokeColor(RED); c.setLineWidth(3.2)
        for k in range(-40, int(H) + 40, 9):
            c.line(x0 - 4, k, x0 + 22, k + 26)
        c.restoreState()
    L, R = 40, W - 40
    mid = L + 280
    f.box(L, 20, mid - L, 74, "Shipper", bold=True)
    f.text(L + 4, 34, "Riverside Medical Center Radiopharmacy\n100 Main Street\nSpringfield, IL 62701, USA\nTel. +1 217 555 0142", 9)
    f.box(mid, 20, R - mid, 36, "Air Waybill No.", bold=True); f.text(mid + 6, 34, "000-12345675", 11, "Courier-Bold")
    f.box(mid, 56, 100, 38, "Page"); f.text(mid + 6, 70, "1  of  1  Pages", 9)
    f.box(mid + 100, 56, R - mid - 100, 38, "Shipper's Reference Number\n(optional)"); f.text(mid + 106, 78, "RP-2026-1214", 9)
    f.box(L, 94, mid - L, 74, "Consignee", bold=True)
    f.text(L + 4, 108, "Lakeview Hospital, Nuclear Medicine\n200 Lake Road\nColumbus, OH 43210, USA\nTel. +1 614 555 0187", 9)
    f.box(mid, 94, R - mid, 30)
    f.text(mid + 4, 99, "Two completed and signed copies of this Declaration must be handed to the operator.", 7, "Helvetica", width=R - mid - 8, lead=8.4)
    f.box(mid, 124, R - mid, 44)
    f.text(mid + 4, 128, "WARNING", 8, "Helvetica-Bold")
    f.text(mid + 4, 139, "Failure to comply in all respects with the applicable Dangerous Goods Regulations may be in breach of the "
                         "applicable law, subject to legal penalties.", 6.6, "Helvetica", width=R - mid - 8, lead=7.8)
    # Transport details
    f.box(L, 168, mid - L, 58, "TRANSPORT DETAILS", bold=True)
    f.text(L + 4, 179, "This shipment is within the limitations prescribed for: (delete non-applicable)", 6.4, "Helvetica")
    f.box(L + 4, 190, 130, 32); f.ctext(L + 4, 196, 130, "PASSENGER", 7.5); f.ctext(L + 4, 206, 130, "AND CARGO AIRCRAFT", 7.5)
    f.box(L + 138, 190, 134, 32); f.ctext(L + 138, 196, 134, "CARGO", 7.5); f.ctext(L + 138, 206, 134, "AIRCRAFT ONLY", 7.5)
    c.setLineWidth(1.3); c.line(L + 140, H - 220, L + 270, H - 192); c.line(L + 140, H - 192, L + 270, H - 220)
    f.n(L + 100, 174, 1)
    f.box(mid, 168, R - mid, 58, "Airport of Departure (optional):"); f.text(mid + 6, 186, "Springfield, IL (SPI)", 9)
    f.box(L, 226, mid - L, 34, "Airport of Destination (optional):"); f.text(L + 6, 240, "Columbus, OH (CMH)", 9)
    f.box(mid, 226, R - mid, 34, "Shipment type: (delete non-applicable)")
    f.text(mid + 30, 241, "NON-RADIOACTIVE", 8.5, "Helvetica-Bold"); f.strike(mid + 30, 245, 78)
    f.text(mid + 140, 241, "RADIOACTIVE", 8.5, "Helvetica-Bold")
    f.n(R - 12, 236, 2)
    # Nature and quantity
    f.box(L, 260, R - L, 14); f.ctext(L, 263, R - L, "NATURE AND QUANTITY OF DANGEROUS GOODS", 8)
    cols = [("UN or\nID No.", 44), ("Proper Shipping Name", 150), ("Class\nor Division\n(subsidiary\nhazard)", 52), ("Packing\nGroup", 40),
            ("Quantity and\nType of Packing", 0), ("Packing\nInst.", 38), ("Authorization", 62)]
    fixed = sum(w for _, w in cols); cols[4] = (cols[4][0], (R - L) - fixed)
    x = L; y = 274
    for lab, w in cols:
        f.box(x, y, w, 42, lab, size=6.2, bold=True); x += w
    y += 42; bh = 210
    vals = ["UN2915", "Radioactive material, Type A package, non-special form, non fissile or fissile-excepted", "7", "",
            "1 Type A package\n\nLu-177\nLiquid, lutetium chloride in dilute hydrochloric acid\n7.4 GBq\n\nII-Yellow\nTI 0.4\n\nDimensions\n30 x 30 x 30 cm", "", ""]
    x = L
    for (lab, w), v in zip(cols, vals):
        f.box(x, y, w, bh)
        f.text(x + 4, y + 6, v, 8.4, width=w - 8, lead=10)
        x += w
    f.n(L + 22, y + bh - 16, 3)
    f.n(L + 44 + 150 + 52 + 20, y + bh - 16, 4)
    f.n(R - 100 - 14, y + bh - 16, 5)
    y += bh
    f.box(L, y, R - L, 44, "Additional Handling Information", bold=True)
    f.text(L + 6, y + 15, "24-hour emergency contact: 1-800-555-0100 (Riverside Medical Center Radiation Safety)", 8.8)
    f.n(R - 14, y + 20, 6)
    y += 44
    cw = (R - L) * 0.6
    f.box(L, y, cw, 110)
    f.text(L + 5, y + 6, "I hereby declare that the contents of this consignment are fully and accurately described above by the proper "
                         "shipping name, and are classified, packaged, marked and labelled/placarded, and are in all respects in proper "
                         "condition for transport according to applicable international and national governmental regulations. "
                         "I declare that all of the applicable air transport requirements have been met.",
           7.4, "Helvetica", width=cw - 10, lead=9.6)
    f.box(L + cw, y, R - L - cw, 34, "Name/Title of Signatory"); f.text(L + cw + 5, y + 16, "J. Melton, Radiation Safety Officer", 8)
    f.box(L + cw, y + 34, R - L - cw, 30, "Place and Date"); f.text(L + cw + 5, y + 47, "Springfield, IL, 14 Dec 2026", 8)
    f.box(L + cw, y + 64, R - L - cw, 46, "Signature\n(see warning above)"); f.sig(L + cw + 30, y + 80, "J. Melton")
    f.n(L + cw - 14, y + 90, 7)
    f.save()


def imdg(path, annotate):
    f = F(path, annotate)
    L, R = 30, W - 30
    f.ctext(L, 16, R - L, "MULTIMODAL DANGEROUS GOODS FORM", 12)
    mid = L + 276
    f.box(L, 36, mid - L, 64, "Shipper / Consignor / Sender", bold=True)
    f.text(L + 4, 50, "Northgate Research Chemicals\n12 Science Park\nRaleigh, NC 27606, USA", 8.8)
    f.box(mid, 36, R - mid, 26, "Transport document number"); f.text(mid + 4, 48, "BL-2026-000123", 9)
    f.box(mid, 62, 90, 38, "Page"); f.text(mid + 4, 80, "1 of 1", 9)
    f.box(mid + 90, 62, (R - mid - 90) / 2, 38, "Shipper's reference"); f.text(mid + 94, 80, "NRC-4471", 8.5)
    f.box(mid + 90 + (R - mid - 90) / 2, 62, (R - mid - 90) / 2, 38, "Freight forwarder's\nreference"); f.text(mid + 94 + (R - mid - 90) / 2, 84, "FF-88213", 8.5)
    f.box(L, 100, mid - L, 64, "Consignee", bold=True)
    f.text(L + 4, 114, "Europa Life Sciences B.V., Receiving\nHavenweg 5\n3089 Rotterdam, Netherlands", 8.8)
    f.box(mid, 100, R - mid, 64, "Carrier (to be completed by the carrier)"); f.text(mid + 4, 116, "Example Ocean Line", 9)
    f.box(L, 164, mid - L, 58, "This shipment is within the limitations prescribed for:\n(delete non-applicable)")
    f.box(L + 4, 184, 128, 32); f.ctext(L + 4, 190, 128, "PASSENGER AND", 7.2); f.ctext(L + 4, 200, 128, "CARGO AIRCRAFT", 7.2)
    f.box(L + 136, 184, 128, 32); f.ctext(L + 136, 190, 128, "CARGO AIRCRAFT", 7.2); f.ctext(L + 136, 200, 128, "ONLY", 7.2)
    f.text(L + 8, 222 - 2, "", 6)
    c = f.c; c.setLineWidth(1.2)
    for xx in (L + 6, L + 138):
        c.line(xx, H - 214, xx + 124, H - 186); c.line(xx, H - 186, xx + 124, H - 214)
    f.box(mid, 164, R - mid, 58, "Additional handling information"); f.text(mid + 4, 178, "24-hour emergency contact:\n+1 800 555 0100", 8.8)
    f.n(R - 14, 184, 6)
    f.box(L, 222, (mid - L) / 2, 30, "Vessel / flight no. and date"); f.text(L + 4, 231, "MV Example Star 512E\n20 Dec 2026", 7.4, lead=8.6)
    f.box(L + (mid - L) / 2, 222, (mid - L) / 2, 30, "Port / place of loading"); f.text(L + (mid - L) / 2 + 4, 236, "Savannah, GA, USA", 8.4)
    f.box(mid, 222, (R - mid) / 2, 30, "Port / place of discharge"); f.text(mid + 4, 236, "Rotterdam, NL", 8.4)
    f.box(mid + (R - mid) / 2, 222, (R - mid) / 2, 30, "Destination"); f.text(mid + (R - mid) / 2 + 4, 236, "Rotterdam, NL", 8.4)
    # Goods
    y = 252
    cols = [("Shipping marks", 80), ("* Number and kind of packages; description of goods", 0), ("Gross mass (kg)", 56), ("Net mass", 46), ("Cube (m3)", 44)]
    fixed = sum(w for _, w in cols); cols[1] = (cols[1][0], (R - L) - fixed)
    x = L
    for lab, w in cols:
        f.box(x, y, w, 18, lab, size=6.2, bold=True); x += w
    y += 18; bh = 150
    vals = ["NRC-4471\nROTTERDAM\nUN2915",
            "1 fibreboard box, Type A package\n\nUN2915, RADIOACTIVE MATERIAL, TYPE A PACKAGE, non-special form, non fissile or fissile-excepted, 7\n"
            "C-14, solid (labelled organic compound)\n3.7 GBq\nCategory I-WHITE\n\nEmS F-I, S-S",
            "4.2", "0.1", "0.03"]
    x = L
    for (lab, w), v in zip(cols, vals):
        f.box(x, y, w, bh); f.text(x + 4, y + 6, v, 8.3, width=w - 8, lead=10); x += w
    f.n(L + 70, y + 20, 1); f.n(L + 70, y + 42, 2); f.n(L + 70, y + 72, 3)
    y += bh
    cw = [110, 80, 120, 80, 0]; cw[4] = (R - L) - sum(cw[:4])
    labs = ["Container identification no. /\nvehicle registration no.", "Seal number(s)", "Container / vehicle size and type", "Tare mass (kg)", "Total gross mass\n(including tare) (kg)"]
    vv = ["ABCU 1234567", "0012345", "20 ft general purpose", "2,200", "2,204.2"]
    x = L
    for w, lb, v in zip(cw, labs, vv):
        f.box(x, y, w, 36, lb, size=6); f.text(x + 4, y + 22, v, 8.4); x += w
    y += 36
    # Packing certificate, receipt, shipper declaration
    third = (R - L) / 3
    f.box(L, y, third, 196, "CONTAINER / VEHICLE PACKING CERTIFICATE", bold=True)
    f.text(L + 4, y + 13, "I hereby declare that the goods described above have been packed/loaded into the container/vehicle "
                          "identified above in accordance with the applicable provisions.\nMUST BE COMPLETED AND SIGNED FOR ALL "
                          "CONTAINER/VEHICLE LOADS BY PERSON RESPONSIBLE FOR PACKING/LOADING", 6.3, "Helvetica", width=third - 8, lead=7.6)
    f.text(L + 4, y + 84, "Name of company", 6, "Helvetica"); f.text(L + 4, y + 93, "Coastal Freight Consolidators", 8)
    f.text(L + 4, y + 110, "Name/status of declarant", 6, "Helvetica"); f.text(L + 4, y + 119, "J. Melton, Warehouse Supervisor", 8)
    f.text(L + 4, y + 136, "Place and date", 6, "Helvetica"); f.text(L + 4, y + 145, "Savannah, GA, 17 Dec 2026", 8)
    f.text(L + 4, y + 162, "Signature of declarant", 6, "Helvetica"); f.sig(L + 10, y + 170, "J. Melton", 12)
    f.n(L + third - 12, y + 6, 5)
    f.box(L + third, y, third, 196, "RECEIVING ORGANIZATION RECEIPT", bold=True)
    f.text(L + third + 4, y + 13, "Received the above number of packages/containers/trailers in apparent good order and condition, "
                                  "unless stated hereon. RECEIVING ORGANIZATION REMARKS:", 6.3, "Helvetica", width=third - 8, lead=7.6)
    for i, (lb, v) in enumerate([("Haulier's name", "Example Drayage LLC"), ("Vehicle reg. no.", "GA TRK 55821"),
                                 ("Signature and date", ""), ("Driver's signature", "")]):
        f.text(L + third + 4, y + 58 + i * 34, lb, 6, "Helvetica"); f.text(L + third + 4, y + 67 + i * 34, v, 8)
    f.sig(L + third + 10, y + 136, "J. Melton  18 Dec 2026", 10); f.sig(L + third + 10, y + 170, "J. Melton", 11)
    f.box(L + 2 * third, y, third, 196, "SHIPPER'S DECLARATION", bold=True)
    f.text(L + 2 * third + 4, y + 13, "I hereby declare that the contents of this consignment are fully and accurately described above "
                                      "by the proper shipping name, and are classified, packaged, marked and labelled/placarded and are "
                                      "in all respects in proper condition for transport according to the applicable international and "
                                      "national governmental regulations.", 6.3, "Helvetica", width=third - 8, lead=7.6)
    f.text(L + 2 * third + 4, y + 84, "Name of company", 6, "Helvetica"); f.text(L + 2 * third + 4, y + 93, "Northgate Research Chemicals", 8)
    f.text(L + 2 * third + 4, y + 110, "Name/status of declarant", 6, "Helvetica"); f.text(L + 2 * third + 4, y + 119, "J. Melton, Radiation Safety Officer", 7.6)
    f.text(L + 2 * third + 4, y + 136, "Place and date", 6, "Helvetica"); f.text(L + 2 * third + 4, y + 145, "Raleigh, NC, 15 Dec 2026", 8)
    f.text(L + 2 * third + 4, y + 162, "Signature of declarant", 6, "Helvetica"); f.sig(L + 2 * third + 10, y + 170, "J. Melton", 12)
    f.n(R - 12, y + 6, 4)
    f.text(L, y + 204, "* For dangerous goods: the UN number, proper shipping name, class and the Class 7 entries must be given.", 6.2, "Helvetica")
    f.save()


if __name__ == "__main__":
    out = sys.argv[1]
    for ann in (False, True):
        sfx = "-annotated" if ann else ""
        bill_of_lading(f"{out}/highway{sfx}.pdf", ann, "highway")
        bill_of_lading(f"{out}/rail{sfx}.pdf", ann, "rail")
        dgd_air(f"{out}/air{sfx}.pdf", ann)
        imdg(f"{out}/vessel{sfx}.pdf", ann)
    print("ok")
