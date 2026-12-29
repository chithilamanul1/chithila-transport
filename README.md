# Chithila Transport Service Website

Official website for **Chithila Transport** — Sri Lanka's #1 Lorry for Hire & House Moving Service.
Hosted at: **[https://chithilatransport.lk](https://chithilatransport.lk)**

---

## 🚀 Key Features & SEO Architecture

- **Primary Service Hubs:** Fast 15–30 minute dispatch across **Seeduwa**, **Negombo**, **Ja-Ela**, **Gampaha**, **Katunayake**, **Wattala**, **Kelaniya**, **Colombo**, and 24/7 **Islandwide Service** across all 25 districts of Sri Lanka.
- **Fleet:** Dimo Batta, Isuzu 10.5 ft, Isuzu 14.5 ft, Isuzu 16.5 ft, and 20 ft / 40 ft Container carriers.
- **Superb SEO Optimization:**
  - Google Search Local & National SEO for keywords: *"lorry for hire in sri lanka"*, *"lorry for hire near seeduwa"*, *"lorry for hire negombo"*, *"lorry for hire ja ela"*, *"lorry for hire gampaha"*, *"house moving sri lanka"*.
  - Full Schema.org JSON-LD Structured Data: `LocalBusiness`, `MovingCompany`, `LogisticsService`, `FAQPage`, and `BreadcrumbList`.
  - Geo tags for Western Province & Gampaha District (`geo.region`, `geo.placename`, `geo.position`, `ICBM`).
  - Open Graph & Twitter Cards with rich imagery and branding for WhatsApp and social media link previews.
  - Interactive Sri Lanka Service Areas & City Guides.
  - Interactive FAQ accordion addressing high-intent search queries.
  - Auto-generated `sitemap.xml` and `robots.txt`.
- **Instant Booking & Contact:**
  - Hotline: **078 522 0563** / **077 413 9621**
  - WhatsApp: **077 522 0563**
  - Email: **info@chithilatransport.lk**

---

## 🛠️ Build & Deployment

### Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
```
The output directory is `dist/`.

### Hosting on https://chithilatransport.lk
- **Vercel / Netlify / Cloudflare Pages:** Connect this repository to automatically build and point domain `chithilatransport.lk`. (`vercel.json` and `netlify.toml` are preconfigured).
- **cPanel / Apache Web Hosting:** Upload contents of the `dist/` directory to `public_html`. The included `.htaccess` handles SPA routing and Gzip compression automatically.
