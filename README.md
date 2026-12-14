# Techbird Labs — Official Website & Lead Generation Platform

> **"Your Business. Your Requirements. Our Technology."**  
> Custom Business Software, Websites, Digital Marketing & Graphic Design in **Pune / PCMC, Maharashtra**.

---

## Business Details Configured

- **Name:** Techbird Labs
- **Phone / WhatsApp:** `+91-9763626413`
- **Email:** `contact.techbirdlabs@gmail.com`
- **Website:** `techbirdlabs.com`
- **Location:** Pune / PCMC, Maharashtra

---

## Project Folder Structure

```text
Techbird-Labs/
├── database/
│   ├── schema.sql                  # MySQL 8+ table & index definitions
│   └── mongodb-setup.md            # MongoDB index & document guide
├── public/
│   └── images/
│       ├── design/                 # Sample graphic design SVGs for Lightbox
│       └── prototypes/             # Sample-first prototype UI previews
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── admin/page.tsx          # Password-protected /admin lead dashboard
│   │   ├── api/
│   │   │   ├── admin/auth/route.ts
│   │   │   ├── admin/leads/route.ts
│   │   │   ├── brochure/route.ts
│   │   │   ├── brochure/pdf/route.ts
│   │   │   ├── demo/route.ts
│   │   │   └── leads/route.ts
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── digital-marketing/page.tsx
│   │   ├── faq/page.tsx
│   │   ├── graphic-design/page.tsx
│   │   ├── how-we-work/page.tsx
│   │   ├── industries/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx     # 8 local SEO industry landing pages
│   │   ├── portfolio/page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   ├── software-solutions/page.tsx
│   │   ├── terms-and-conditions/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── AdminDashboardClient.tsx
│   │   ├── AnalyticsScripts.tsx
│   │   ├── BrochureGate.tsx
│   │   ├── ContactView.tsx
│   │   ├── CookieConsent.tsx
│   │   ├── DesignGalleryLightbox.tsx
│   │   ├── FinalCtaBanner.tsx
│   │   ├── Footer.tsx
│   │   ├── GearBackdrop.tsx
│   │   ├── HeroSection.tsx
│   │   ├── JsonLd.tsx
│   │   ├── LanguageContext.tsx
│   │   ├── LeadForm.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProcessStep.tsx
│   │   ├── PrototypeShowcase.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── SmartWizard.tsx
│   │   ├── TestimonialSlider.tsx
│   │   └── WhatsAppButton.tsx
│   ├── data/
│   │   ├── industries.ts
│   │   ├── portfolio.ts
│   │   ├── process.ts
│   │   ├── services.ts
│   │   └── site.ts
│   └── lib/
│       ├── analytics.ts
│       ├── auth.ts
│       ├── db.ts
│       ├── notifications.ts
│       └── types.ts
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Create environment file:**
   ```bash
   cp .env.example .env.local
   ```
   Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` in `.env.local`. By default (`DB_DRIVER=local`), leads are stored in `data/local-db.json` for zero-config local development.
3. **Run development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`. Visit `http://localhost:3000/admin` to test the lead dashboard.

---

## Database Setup (Production)

### Option A: MySQL
1. Run `database/schema.sql` on your MySQL 8+ server (PlanetScale, AWS RDS, Railway, DigitalOcean, or cPanel/VPS).
2. Set `DB_DRIVER=mysql` along with `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`, and `MYSQL_SSL=true` (if required).

### Option B: MongoDB
1. Create a free MongoDB Atlas cluster and copy the connection string.
2. Follow `database/mongodb-setup.md` to add indexes on the `leads` collection.
3. Set `DB_DRIVER=mongodb`, `MONGODB_URI`, and `MONGODB_DB=techbird_labs`.

---

## Email & WhatsApp Lead Alerts

- **Nodemailer (Gmail SMTP):** Set `EMAIL_PROVIDER=nodemailer`, `SMTP_USER=contact.techbirdlabs@gmail.com`, and a Gmail App Password in `SMTP_PASS`.
- **Resend:** Set `EMAIL_PROVIDER=resend` and `RESEND_API_KEY`.
- **WhatsApp Alerts:** Set `WHATSAPP_WEBHOOK_URL` (e.g., n8n / Make / Zapier / Wati) **or** `WHATSAPP_CLOUD_TOKEN` + `WHATSAPP_PHONE_NUMBER_ID` for Meta WhatsApp Cloud API.

---

## Deploying to Vercel

1. Push this repository to GitHub (`git push origin main`).
2. Import the repository in **Vercel** (`vercel.com/new`).
3. Add all environment variables from `.env.example` in **Vercel Project Settings → Environment Variables** (`DB_DRIVER=mysql` or `mongodb`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL=https://techbirdlabs.com`, email/WhatsApp keys).
4. Click **Deploy**, then point your custom domain `techbirdlabs.com` in **Vercel → Domains**.

---

## Checklist Before Launch (Adding Real Content)

- [ ] **Brand Logo:** Replace the `"TB"` monogram in `src/components/Navbar.tsx` and `src/components/Footer.tsx` with your official SVG/PNG logo in `public/images/`.
- [ ] **Team Photos & Names:** Update `TEAM_MEMBERS` in `src/data/portfolio.ts` with real team names, roles, and photos.
- [ ] **Testimonials:** Replace the 3 placeholder quotes in `TESTIMONIALS` (`src/data/portfolio.ts`) with real client quotes.
- [ ] **Case Studies:** Update `PORTFOLIO_CASE_STUDIES` (`src/data/portfolio.ts`) with real project details, approved client descriptions, and verified outcomes.
- [ ] **Design Gallery:** Replace sample SVGs in `public/images/design/` with real brochures, logos, visiting cards, and catalogues.
- [ ] **Google Business Profile Link:** Update `gbpUrlPlaceholder` in `src/data/site.ts` and the Google Map iframe query in `src/components/ContactView.tsx` with your exact GBP pin URL.
- [ ] **Analytics:** Add your real `NEXT_PUBLIC_GA_MEASUREMENT_ID` and `NEXT_PUBLIC_META_PIXEL_ID` in environment variables.
- [ ] **Admin Security:** Change `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` from defaults before going live.
