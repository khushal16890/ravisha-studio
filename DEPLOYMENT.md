# Ravisha Studios — Deployment & Launch Checklist

## 1. Local Development
```bash
npm install
npm run dev
```

## 2. Production Build Verification
```bash
npm run build
npm run preview
```

## 3. Environment Variables
Copy `.env.example` to `.env.local` (for local testing) or configure these variables in your hosting provider's dashboard (Vercel, Netlify, or Cloudflare Pages):

- `VITE_SITE_URL` — Final production domain (e.g. `https://ravishastudios.com`)
- `VITE_CONTACT_EMAIL` — Official studio email address
- `VITE_WHATSAPP_NUMBER` — WhatsApp business number in international digits only (e.g. `919876543210`)
- `VITE_DISPLAY_PHONE` — Formatted phone display text
- `VITE_STUDIO_LOCATION` — Studio city/region or remote status
- `VITE_INSTAGRAM_URL` — Official Instagram profile URL
- `VITE_LINKEDIN_URL` — Official LinkedIn page URL
- `VITE_CONTACT_FORM_ENDPOINT` — Live form submission endpoint (e.g., Formspree `https://formspree.io/f/your-id`, Web3Forms, or your backend API)

> **Security Note:** Never commit `.env.local` or secret server keys to source control. Only `VITE_*` public configuration values are exposed to the client bundle.

## 4. Hosting & SPA Routing
This project includes pre-configured Single Page Application (SPA) fallback rules so direct visits to `/about`, `/services/*`, `/portfolio`, and `/contact` work seamlessly:
- **Vercel:** `vercel.json` is configured with `rewrites` to `/index.html`.
- **Netlify / Cloudflare Pages:** `public/_redirects` is included in the build output.

## 5. Post-Deploy Domain & SEO Steps
1. Update `public/sitemap.xml` and `public/robots.txt` if your final domain differs from `https://ravishastudios.com`.
2. Connect your custom domain and enforce HTTPS.
3. Submit `sitemap.xml` in Google Search Console.
4. Test the Contact Form end-to-end once `VITE_CONTACT_FORM_ENDPOINT` is connected.

## 6. Backend Deployment Requirement
The frontend can be deployed to Vercel or a static host, but `/api/enquiries` is implemented as a Node/Express process using SQLite and SMTP:

- Deploy `server/index.mjs` on a persistent Node 22+ host (for example, a VPS or container platform).
- Set `VITE_CONTACT_FORM_ENDPOINT` to the deployed API URL, such as `https://api.example.com/api/enquiries`.
- Configure `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_TO_EMAIL`, `DATABASE_PATH`, and `PORT` on the backend host.
- Do not deploy this SQLite-backed Express server to Vercel/Netlify serverless hosting without replacing SQLite with a persistent managed database.
- Never commit `.env`, `.env.local`, database files, SMTP passwords, or app passwords.

## 7. Google Search Console
1. Deploy and verify HTTPS on the final production domain.
2. Add the exact domain property in Google Search Console.
3. Complete domain verification using DNS TXT or another supported method.
4. Submit `https://YOUR-DOMAIN/sitemap.xml`.
5. Inspect `/`, `/about`, `/services`, `/portfolio`, and `/contact`.
6. Request indexing for priority URLs after deployment.
7. Monitor Coverage, Page Indexing, Core Web Vitals, Experience, and Manual Actions.
