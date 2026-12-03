# Quán Nướng Vỉa Hè (Sidewalk Grill) — Official 5-Language Next.js SEO Landing & Legal Site

Trang giới thiệu chính thức chuẩn SEO đa ngôn ngữ xây dựng bằng **Next.js 15 (App Router + TypeScript + Static Export)** hỗ trợ trọn vẹn **5 ngôn ngữ khớp 100% với game** (`Tiếng Việt`, `English`, `한국어`, `ภาษาไทย`, `Tagalog`) với 20 trang tĩnh pre-rendered kèm đầy đủ `hreflang`, `canonical`, `OpenGraph`, `Twitter Card`, `JSON-LD` và `sitemap.xml`.

## Live Multi-Language URLs (GitHub Pages)

| Language | Landing Page | Privacy & Security | Terms | Support & Deletion |
|---|---|---|---|---|
| **Tiếng Việt (`vi-VN`, default)** | https://manekoin.github.io/grill-cooking-landing/ | [/privacy/](https://manekoin.github.io/grill-cooking-landing/privacy/) | [/terms/](https://manekoin.github.io/grill-cooking-landing/terms/) | [/support/](https://manekoin.github.io/grill-cooking-landing/support/) |
| **English (`en-US`)** | https://manekoin.github.io/grill-cooking-landing/en/ | [/en/privacy/](https://manekoin.github.io/grill-cooking-landing/en/privacy/) | [/en/terms/](https://manekoin.github.io/grill-cooking-landing/en/terms/) | [/en/support/](https://manekoin.github.io/grill-cooking-landing/en/support/) |
| **한국어 (`ko-KR`)** | https://manekoin.github.io/grill-cooking-landing/ko/ | [/ko/privacy/](https://manekoin.github.io/grill-cooking-landing/ko/privacy/) | [/ko/terms/](https://manekoin.github.io/grill-cooking-landing/ko/terms/) | [/ko/support/](https://manekoin.github.io/grill-cooking-landing/ko/support/) |
| **ภาษาไทย (`th-TH`)** | https://manekoin.github.io/grill-cooking-landing/th/ | [/th/privacy/](https://manekoin.github.io/grill-cooking-landing/th/privacy/) | [/th/terms/](https://manekoin.github.io/grill-cooking-landing/th/terms/) | [/th/support/](https://manekoin.github.io/grill-cooking-landing/th/support/) |
| **Tagalog (`fil-PH`)** | https://manekoin.github.io/grill-cooking-landing/tl/ | [/tl/privacy/](https://manekoin.github.io/grill-cooking-landing/tl/privacy/) | [/tl/terms/](https://manekoin.github.io/grill-cooking-landing/tl/terms/) | [/tl/support/](https://manekoin.github.io/grill-cooking-landing/tl/support/) |

- **Sitemap (all 20 localized URLs + hreflang):** https://manekoin.github.io/grill-cooking-landing/sitemap.xml
- **Robots:** https://manekoin.github.io/grill-cooking-landing/robots.txt

## Local Development & Build

```bash
npm install
npm run dev

# Build static export for GitHub Pages:
NEXT_PUBLIC_BASE_PATH=/grill-cooking-landing \
NEXT_PUBLIC_SITE_URL=https://manekoin.github.io/grill-cooking-landing \
npm run build
```
