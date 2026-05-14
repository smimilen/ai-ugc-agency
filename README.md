# AI UGC Model Agency — Static Website

A fully static multi-page website for AI UGC Model Agency, ready to deploy on GitHub Pages.

## Pages

- `/` — Homepage (Hero, Metrics, How It Works, Creator Carousel, Pricing, Compliance)
- `/creators/` — For AI Creators + Application Form
- `/brands/` — For Brands + Brand Inquiry Form
- `/catalog/` — Creator Catalog with Filters
- `/about/` — About + AI Ethics Code
- `/blog/` — Insights / Blog + Newsletter
- `/privacy/` — Privacy Policy
- `/terms/` — Terms of Service
- `/thank-you/` — Post-form submission page

## Deploy to GitHub Pages

### Option 1 — Drag & Drop (fastest)

1. Go to [github.com](https://github.com) → create a new repository (e.g. `ai-ugc-agency`)
2. Upload all files from this folder to the repo
3. Go to **Settings → Pages → Source → Deploy from branch → main / (root)**
4. Your site will be live at: `https://yourusername.github.io/ai-ugc-agency/`

### Option 2 — Git CLI

```bash
git init
git add .
git commit -m "Initial deploy"
git remote add origin https://github.com/YOUR_USERNAME/ai-ugc-agency.git
git push -u origin main
```

Then enable Pages in repo Settings → Pages.

## Connect Real Forms (Optional)

Forms currently show a success state on submission (no server needed).
To receive real form submissions, replace the form tag attribute:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" data-validate>
```

Sign up free at formspree.io — 50 submissions/month free.

## File Structure

```
├── index.html
├── css/style.css
├── js/main.js
├── creators/index.html
├── brands/index.html
├── catalog/index.html
├── about/index.html
├── blog/index.html
├── privacy/index.html
├── terms/index.html
└── thank-you/index.html
```

## Design System

- Fonts: Cormorant Garamond + DM Mono + Mulish
- Colors: Cream #F8F5F0, Black #0A0A0A, Ink #1A1A2E
- Aesthetic: Luxury editorial minimalism
- All animations: CSS-only, no heavy dependencies
