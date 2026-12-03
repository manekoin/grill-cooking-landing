# Quán Nướng Vỉa Hè (Sidewalk Grill) — Official Next.js Landing & Legal Site

Trang giới thiệu chính thức chuẩn SEO xây dựng bằng **Next.js 15 (App Router + TypeScript + Static Export)** mang đúng phong cách đồ hoạ ấm áp của game **Quán Nướng Vỉa Hè** (`com.toanbuiduc.quannuongviahe`), hỗ trợ song ngữ **VI / EN** tức thì cùng đầy đủ trang pháp lý cho **Apple App Store** và **Google Play Console**.

## Live URLs (GitHub Pages)

- **Landing Page:** https://manekoin.github.io/grill-cooking-landing/
- **Privacy Policy & Data Security:** https://manekoin.github.io/grill-cooking-landing/privacy/
- **Terms of Service:** https://manekoin.github.io/grill-cooking-landing/terms/
- **Support & Account Deletion:** https://manekoin.github.io/grill-cooking-landing/support/
- **Sitemap:** https://manekoin.github.io/grill-cooking-landing/sitemap.xml
- **Robots:** https://manekoin.github.io/grill-cooking-landing/robots.txt

## SEO & Technical Highlights

- **Next.js App Router Metadata API**: `metadataBase`, `title.template`, `canonical`, `OpenGraph` (`1200×630` custom cover), `Twitter Card`, `robots`, `appleWebApp`, `manifest.webmanifest`.
- **Rich JSON-LD Structured Data**: `WebSite`, `Organization`, `VideoGame`, `BreadcrumbList`, `FAQPage`.
- **Static Export Ready**: Builds cleanly to `./out` for **GitHub Pages**, **Vercel**, or **Cloudflare Pages**.
- **Authentic Game Assets**: Official game logos (`VI`/`EN`), 12 localized `16:9` real in-game screenshots (`VI`/`EN`), all 5 transparent `1★–5★` shop rank badges, VIP dishes, and night-market decor sprites.

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Production Build

```bash
# For root domain (Vercel / Cloudflare Pages / custom domain):
npm run build

# For GitHub Pages subpath:
NEXT_PUBLIC_BASE_PATH=/grill-cooking-landing \
NEXT_PUBLIC_SITE_URL=https://manekoin.github.io/grill-cooking-landing \
npm run build
```
