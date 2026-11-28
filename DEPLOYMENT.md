# Rivisha Studio — Deployment & Launch Checklist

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

- `VITE_SITE_URL` — Final production domain (e.g. `https://rivishastudio.com`)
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
1. Update `public/sitemap.xml` and `public/robots.txt` if your final domain differs from `https://rivishastudio.com`.
2. Connect your custom domain and enforce HTTPS.
3. Submit `sitemap.xml` in Google Search Console.
4. Test the Contact Form end-to-end once `VITE_CONTACT_FORM_ENDPOINT` is connected.
