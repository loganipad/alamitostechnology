# CLAUDE.md

Logan Thomas's own business site, Alamitos Technology (alamitostechnology.com).
Next.js App Router, static export, no server runtime. Deploys on Vercel from
`main`; live at https://www.alamitostechnology.com.

- All business facts and status flags live in `lib/site.js`. Never hardcode
  the phone, email, "LLC", or the form key in a page.
- README.md "Copy rules" are hard constraints (no install language, no LLC
  before 2027-01-01, no used-device buying or trade-in offers, no address,
  no em or en dashes, no client name without permission, no tagline).
- Brand tokens and the mark geometry must match the brand folder exactly:
  ink #06333d, sea #0f9aa8, sand #e0a95f, paper #f8f6f1, Helvetica Neue,
  wordmark bold uppercase letterspaced .2em. Do not redraw the logo.
- Commit as `loganipad <49549873+loganipad@users.noreply.github.com>` (set in
  this repo's git config). Vercel blocks other author emails.
- Verify by `npm run build` and checking out/*.html. No test suite.
