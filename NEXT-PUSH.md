# Next push (saved, not yet published)

## Queued for the next update
Nothing waiting.

## Paid courses
- Each paid course lives in courses-src/ (not public). After editing one, run: node scripts/build-courses.mjs
- Add a course to netlify/functions/_courses.mjs (price in cents, access days, store path) and to scripts/build-courses.mjs and course.mjs PAGES.
- Store page per course: public/courses/<id>/index.html

## Saved for later (Lael, Dec 9): longest answer is usually the correct one
- Count on Dec 9: X-ray 64 of 83 questions (77%), DOT 31 of 54 (57%) have the correct answer as the longest (or tied).
- Fix: trim correct answers and lengthen wrong ones so length gives nothing away; target under ~35% longest.
- Also check CHP Part I practice bank and the free sample for the same pattern.

## Queued (Lael, Dec 10): pricing and group discounts. Build, but DO NOT push until Lael says.
- Price X-ray editions just under the closest competitor:
  - GA med/dent/vet $159 (competitor $169)
  - SC vet $95 (competitor $99)
  - AL $129 (no direct competitor)
  - KY dent $159 (comparable courses $169)
  - TN and MS: set when approved.
- Group tiers, shown on every course page and applied at checkout (seat quantity in Stripe):
  - 10% off for 3–5 seats
  - 15% off for 6–10 seats
  - 20% off for 11+ seats, plus a "contact us for an invoice" option

## Done Dec 10 (pushed): prices, group seats, answer-length fix, privacy note, Contact page merge
- Lael must run supabase/schema.sql section 10 (course_seats) in the Supabase SQL editor before group orders go live.

## Held for one combined push (Lael, Dec 11): therapy, ancillary and RSO courses
Therapy, ancillary and RSO courses reviewed and pushed Dec 11, 2026. RSO $250; others $150.
Held: fluoroscopy course; CHP question bank (filters, flashcards, timed exams, flags); owner question review at /admin/review/. Run supabase/chp-bank-update.sql in Supabase before or right after this push.

- Concept notes and weak areas now organized by ABHP Part I sub-area (codes 1.1–5.2). Run supabase/chp-notes.sql AFTER chp-bank-update-2.sql to load the 27 notes.
