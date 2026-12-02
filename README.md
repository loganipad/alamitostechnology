# Alamitos Technology website

Site for **alamitostechnology.com**. Next.js (App Router, static export), no
server runtime, meant to deploy on Vercel from this repo the same way
lcservice does.

## Develop

```
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

Requires Node 20 or newer.

## Deploy (Vercel)

1. vercel.com, Add New Project, import `loganipad/alamitostechnology`.
   Framework preset Next.js, no env vars, no extra config. Every push to
   `main` deploys.
2. Add the domain `alamitostechnology.com` (and `www`) in the Vercel project
   settings. Vercel shows the A record and the CNAME to add at Namecheap.
3. At Namecheap, Advanced DNS: delete the parking URL Redirect Record on `@`
   and the parking CNAME on `www` first, then add the A and CNAME Vercel asks
   for. Do not touch any MX or TXT records once Google Workspace is set up.

The repository is public, so either collaborator can deploy. Commit as
yourself. The email in `git config user.email` has to be an email already
on your GitHub account, or Vercel cannot match the commit to you and blocks
the deployment. Do not set the author to the other person's name or email.

## Where things live

- `lib/site.js`: every business fact and every status flag. Edit here, not in pages.
- `app/layout.jsx`: metadata, favicon links, nav and footer wrapper
- `app/page.jsx`, `app/services`, `app/about`, `app/contact`, `app/privacy`
- `app/globals.css`: all styling; brand tokens in `:root`
- `components/`: Mark (the drawn palm in `public/palm-logo.png`), Nav, Footer, ContactForm
- `public/`: favicons, manifest, logo files, og.png
- Two people run the practice. Public pages say "the two of us" and do not use either name. Do not add names, a title, or a bio, and do not write the practice as one person. The logo is the drawn palm in `public/palm-logo.png`.
- `app/sitemap.js`, `app/robots.js`: generated at build; robots follows `indexable`
- `components/JsonLd.jsx`: LocalBusiness structured data (city only, no street address)

## Status flags in lib/site.js and when to flip them

| Flag | Now | Flip when |
|---|---|---|
| `indexable` | false (noindex) | The site is live on the real domain and the copy is final |
| `emailLive` | true (shown at Logan's request; mailbox not yet created, so it bounces) | Set up Google Workspace as soon as possible |
| `staticFormsKey` | empty (no form, phone and text only) | A key is registered at staticforms.dev for the receiving address |
| `llcActive` | true (Logan's choice, September 12, 2026) | Already on; the LLC itself is planned for January 1, 2027 |

## Copy rules that must hold on every page

1. **No installation work.** Never say install, cable run, camera install,
   TV mounting, or wiring. Do not mention installers or licensing either
   (Logan's call, September 12, 2026). Phone, internet, and meeting room
   work is "help choosing" and "setting up." California treats the installs
   themselves as licensed C-7 contractor work and advertising them without a
   license is a misdemeanor.
2. **LLC.** The context file said not to say "LLC" before the LLC exists
   (planned January 1, 2027). Logan overrode that on September 12, 2026 and
   chose to show "Alamitos Technology, LLC" wherever the legal name appears
   with the location (footer, privacy page, page title, sharing image).
   `llcActive: true` in lib/site.js drives it; do not hardcode LLC in pages.
3. **No buying, selling, or trade-in of used devices** until the secondhand
   dealer license and Long Beach permit are issued. Then the line is:
   "We buy, sell, and trade in used computers and phones. California
   Secondhand Dealer License No. [number]." and the number must appear with it.
4. **No home address anywhere**, and no walk-in or shopping invitations.
5. **Say "used," never "refurbished"** unless the manufacturer refurbished it.
6. **No em dashes or en dashes** in any copy.
7. The construction website may be named and linked: Limpus Construction
   Services, https://lcservicesllc.com. Do not publish that client's phone,
   email, or office address.
8. No service-specific tagline. The business may branch into other industries.

## Launch checklist

- [ ] Google Workspace set up so contact@alamitostechnology.com actually receives mail (it is already shown on the site)
- [ ] Static Forms key registered, `staticFormsKey` filled in, form tested
- [ ] Vercel project created, domain added, Namecheap records changed
- [ ] Long Beach business license obtained (required now for paid work)
- [ ] Confirm whether using "Alamitos Technology" before the LLC needs an LA County fictitious business name filing
- [ ] Copy read once more against the rules above
- [ ] `indexable: true`, push, confirm the noindex tag is gone in the live page source
