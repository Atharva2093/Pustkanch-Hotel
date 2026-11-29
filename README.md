# पुस्तकांचं हॉटेल — pustakanchhotel.com

Static, mobile-first responsive website for Pustakanch Hotel Relax Corner, Ozar, Nashik. Built with Next.js (App Router) as a fully static export: no backend, no database, no API.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm start        # serve out/ locally
```

Deploy by uploading the contents of `out/` to any static host (cPanel public_html, Netlify, Cloudflare Pages, S3…).

## Editing content

| What | Where |
| --- | --- |
| Phone, email, address, hours, social links, top nav | `data/site.js` |
| Home copy, अभिनव प्रयोग, services, आजी विषयी story, About Us | `data/content.js` |
| Menu (sections, dishes, prices) | `data/menu.js` |
| News clippings | `data/news.js` |
| Published articles | `data/articles.js` |
| Videos (YouTube; channel uploads are added automatically at build time) | `data/videos.js` |
| Updates, awards, gallery, social work | `data/collections.js` |
| Images | `public/images/` (WebP, about 900px wide) |

Each list page shows a friendly empty state until its array in `data/collections.js` has items. Each update gets its own page at `/update/<id>/`.

Contact and feedback forms are emailed to pustakanchhotel@gmail.com with a plain HTML form posted to FormSubmit (formsubmit.co), using the alias `formsubmitId` in `data/site.js` so the address isn't exposed in the page. After sending, visitors land on `/thank-you/`.
