# Next push (saved, not yet published)

Nothing waiting. Add items here as changes are saved but held back.

## Paid courses
- Each paid course lives in courses-src/ (not public). After editing one, run: node scripts/build-courses.mjs
- Add a course to netlify/functions/_courses.mjs (price in cents, access days, store path) and to scripts/build-courses.mjs and course.mjs PAGES.
- Store page per course: public/courses/<id>/index.html
