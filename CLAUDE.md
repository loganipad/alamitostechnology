# CLAUDE.md

Alamitos Technology (alamitostechnology.com), the business Logan Thomas is
building with his friend Corey. Next.js App Router, static export, no server
runtime. Deploys on Vercel from `main`; live at https://www.alamitostechnology.com.

- All business facts and status flags live in `lib/site.js`. Never hardcode
  the phone, email, "LLC", or the form key in a page.
- README.md "Copy rules" are hard constraints (no install language, LLC
  only through `llcActive` in lib/site.js, no used-device buying or trade-in
  offers, no address, no em or en dashes, no client name without permission,
  no tagline).
- The logo is the palm tree emoji in `components/Mark.jsx` and `public/`.
  Do not redraw it as an illustration. Colors are palm green and trunk brown:
  ink #143528, frond #2e8a4e, link #1b6b3c, trunk #d4924a, paper #f6f3e8.
  Helvetica Neue, wordmark bold
  uppercase letterspaced .2em.
- Corey is a partner. Public pages say "Logan and Corey", first names only.
  Do not invent Corey's last name, title, or bio, and do not write the
  practice as one person.
- Commit as `loganipad <49549873+loganipad@users.noreply.github.com>` (set in
  this repo's git config). Vercel blocks other author emails.
- Verify by `npm run build` and checking out/*.html. No test suite.
