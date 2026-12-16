# CalcLocal — static website package

## Included pages
- `/` — home page
- `/scientific-calculator/` — scientific calculator
- `/kg-to-lb/` — kilograms / pounds converter
- `/savings-calculator/` — compound savings estimate
- `/number-base-converter/` — integer base converter (2–36)
- `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`

## Before publishing
1. Buy and connect your own domain.
2. Replace every `YOUR-DOMAIN.example` occurrence in:
   - all HTML canonical URLs and contact placeholders
   - `robots.txt`
   - `sitemap.xml`
3. Replace `hello@YOUR-DOMAIN.example` with a monitored email address.
4. Review the privacy policy against your real hosting, analytics, cookie and advertising setup. It is a starter template, not legal advice.
5. Check every page and calculator on mobile and desktop.
6. If adding Google AdSense, add only the exact ad code supplied by Google after your account/site setup. Do not leave placeholder ad boxes as if they were live ads.
7. If serving personalized ads to visitors in the EEA, UK or Switzerland, configure a Google-certified CMP integrated with the IAB TCF as required by Google's publisher consent policy. Review the current Google requirements before enabling ads.
8. Submit the sitemap in Google Search Console after the domain is live.

## Deploy to Cloudflare Pages (direct upload)
1. Open Cloudflare Dashboard → Workers & Pages → Create → Pages → Upload assets (wording may vary).
2. Upload the contents of this folder (not the ZIP file itself, unless the upload flow explicitly accepts ZIP).
3. Deploy. Cloudflare will provide a temporary `*.pages.dev` address.
4. In the Pages project, add your custom domain and follow the DNS instructions.
5. Confirm HTTPS works, then update canonical URLs and sitemap to the final domain if you did not do so before deployment.

## Deploy using Git
1. Put this folder in a Git repository.
2. Connect the repository to Cloudflare Pages.
3. Framework preset: None / Static HTML.
4. Build command: leave empty.
5. Build output directory: `/` (or the repository root, depending on the dashboard form).

## Notes
- This is a static site: no server, backend, database, build step or environment variables are required.
- Calculator logic is in `assets/js/main.js`; shared styles are in `assets/css/styles.css`.
- Savings calculator assumptions: constant nominal annual rate, monthly deposits at month-end, no tax, fees or withdrawals. Treat results as estimates.
- Number-base converter supports signed whole numbers only, not fractions.
- The scientific calculator is a lightweight general-purpose tool. Validate important results independently.
- Ad placeholders are visual placeholders only. They do not serve ads.
- Adding pages does not guarantee Google AdSense approval. Google reviews the complete site, content quality, navigation, policy compliance and other factors.
