# Next push (saved, not yet published)

## Queued for the next update (not started)
1. Education page cleanup: it looks clunky. Put the courses available now at the top, above everything else. Keep a yellow-tinted background to set the available offerings apart from the ones not yet released (Lael likes that look).

## Paid courses
- Each paid course lives in courses-src/ (not public). After editing one, run: node scripts/build-courses.mjs
- Add a course to netlify/functions/_courses.mjs (price in cents, access days, store path) and to scripts/build-courses.mjs and course.mjs PAGES.
- Store page per course: public/courses/<id>/index.html
