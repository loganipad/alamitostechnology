# CLAUDE.md

Alamitos Technology (alamitostechnology.com), a two-person practice. Next.js
App Router, static export, no server
runtime. Deploys on Vercel from `main`; live at https://www.alamitostechnology.com.

- All business facts and status flags live in `lib/site.js`. Never hardcode
  the phone, email, "LLC", or the form key in a page.
- README.md "Copy rules" are hard constraints (no install language, LLC
  only through `llcActive` in lib/site.js, no used-device buying or trade-in
  offers, no address, no em or en dashes, no client name without permission,
  no tagline).
- The logo is the drawn palm at `public/palm-logo.png`, shown by
  `components/Mark.jsx` in the header, hero, and footer. Colors are palm green and trunk brown:
  ink #143528, frond #2e8a4e, link #1b6b3c, trunk #d4924a, paper #f6f3e8.
  Helvetica Neue, wordmark bold
  uppercase letterspaced .2em.
- Two people run the practice. Public pages say "the two of us" and do not
  use either name. Do not add names, a title, or a bio, and do not write the
  practice as one person.
- Commit as the GitHub user who is pushing. Do not change git user.name or
  user.email to someone else. The commit email must already be on that
  person's GitHub account, or Vercel cannot tell who authored it. The
  repository is public, so either collaborator can deploy. Do not rewrite
  the author to loganipad.
- Verify by `npm run build` and checking out/*.html. No test suite.
