# Aarohan Estates — landing page

**This is a concept project by Smanv Info Tech**, built as portfolio work. The brand (Aarohan Estates, fictional), listings, prices, stats, testimonials and contact details are all illustrative.

Astro 7 + Tailwind 4 + GSAP/Lenis, static output, deployed on Vercel.

## 1. Open and run (Windows, VS Code)

Requirements: [Node.js 22 LTS](https://nodejs.org), [Git](https://git-scm.com), VS Code with the **Claude Code** extension.

```powershell
cd "C:\Users\apurr\Desktop\Dr. Sam Projects\aarohan-estates-web"
code .
```

In the VS Code terminal:

```powershell
npm install        # first time only
npm run images     # downloads the photos into src/assets/images
npm run dev        # http://localhost:4321
```

Then open Claude Code and paste **Prompt 1** from `PROMPT.md`.

## 2. Project map

| Path | What it is |
|------|------------|
| `CLAUDE.md` | Rules and context Claude Code reads automatically |
| `PROMPT.md` | Kick-off prompt + optional phase prompts |
| `docs/section-spec.md` | Every section to build, in order, with behaviour |
| `docs/design-benchmark.md` | What we take from getsync.si (and what we don't) |
| `docs/aarohan-estates-audit.md` | Problems in the original draft |
| `src/data/site.ts` | All page content (listings, FAQs, contact…) |
| `src/data/images.json` | Photo list: 6 from the original draft + 12 added |
| `src/styles/global.css` | Design tokens (colours, fonts, radii) |
| `src/scripts/motion.ts` | Smooth scroll + reveal animations |
| `reference/original-draft/` | The ChatGPT version, for reference only |

## 3. Publish to GitHub

The repo already exists at https://github.com/rahulreddy2704/aarohan-estates-web, with `main` as its only branch. To clone it on a new machine:

```powershell
git clone https://github.com/rahulreddy2704/aarohan-estates-web.git
cd aarohan-estates-web
npm install
```

To push changes:

```powershell
git add -A
git commit -m "Describe the change"
git push origin main
```

**Make the repo public** unless the client's Vercel account is on the Pro plan. See the next section.

## 4. Deploy on the client's Vercel account

Vercel only auto-deploys commits from a **private** repo when the commit author belongs to the Vercel account/team. On the free Hobby plan, that means only the account owner. Your commits on your personal GitHub would be blocked on the client's Hobby account.

Pick one:

- **A. Public repo + client's Vercel (simplest).** The client (or you, logged in as the client) goes to Vercel → *Add New → Project* → *Import Git Repository* → paste your public repo URL → Framework *Astro* (auto-detected) → Deploy.
- **B. Client's Vercel on Pro.** The client invites your email to their Vercel team; then you import the private repo and every push deploys.

Environment variables (Vercel → Project → Settings → Environment Variables), all optional:

| Key | Example |
|-----|---------|
| `PUBLIC_SITE_URL` | `https://aarohan-estates.vercel.app` (or the custom domain) |
| `PUBLIC_WHATSAPP_NUMBER` | `919XXXXXXXXX` (digits only) |
| `PUBLIC_FORM_ENDPOINT` | Formspree/Web3Forms endpoint; leave empty to send enquiries to WhatsApp |

Note: Vercel's Hobby plan is meant for personal, non-commercial use. A client's commercial site should be on Pro.

## 5. Content honesty

Everything on this page is illustrative: brand, listings, prices, stats, testimonials and contact details. The labels saying so must stay on the page. Before using this for a real agency, replace the content in `src/data/site.ts` with verified data, including RERA registration numbers for any real project.

Photos: Unsplash (free licence).
