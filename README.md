# Royal Palace Hotel & Suites

Ultra-luxury 5-star hotel website built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **TypeScript**, **framer-motion**, **swiper**, **lucide-react**, and **next-intl** (English + Arabic with full RTL).

## Quick start

```bash
npm install   # or pnpm install / bun install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you will be redirected to `/en` (or `/ar`).

## Project structure

```
app/
  layout.tsx              Root layout
  globals.css             Tailwind v4 + design tokens (gold #c49b5b, ivory, deep black)
  [locale]/
    layout.tsx            Locale layout (sets dir="rtl" for Arabic)
    page.tsx              Home (Hero + Rooms + Gallery + Reviews)
    rooms/
      page.tsx            Suites listing
      [slug]/page.tsx     Single suite detail
    gallery/page.tsx
    contact/page.tsx
components/
  Navbar.tsx
  Hero.tsx                Cinematic 100svh hero with cross-fade
  RoomsGrid.tsx
  RoomDetail.tsx          Sticky booking widget + amenities + masonry gallery
  Gallery.tsx             CSS columns masonry
  Reviews.tsx             Swiper coverflow with initials badges
  ContactForm.tsx
  Chatbot.tsx             Pre-scripted concierge chat (Telegram-style)
  Footer.tsx
i18n/
  routing.ts              en + ar locales
  request.ts
messages/
  en.json
  ar.json
lib/
  data.ts                 Suites, hero images, gallery images
middleware.ts             next-intl locale middleware
```

## Design system

- **Background**: Deep black `#050505`
- **Text**: Ivory `#f4efe6`, muted `#b9b3a7`
- **Accent**: Signature gold `#c49b5b`, gold-soft `rgba(196,155,91,0.3)`
- **Fonts**: Cormorant Garamond (serif headings) + Inter (sans body) — loaded from Google Fonts in the locale layout
- **Borders**: 1px solid gold-soft (`hairline` utility)
- **Glass**: `.glass` utility (backdrop blur + dark wash)
- **Glow**: `.gold-glow` utility

All tokens live in `app/globals.css` under `@theme` (Tailwind v4 syntax).

## i18n

- Locales: `en`, `ar`
- Default: `en`
- URL prefix: always (`/en/...`, `/ar/...`)
- Arabic automatically renders with `dir="rtl"` on `<html>`
- Switch languages via the globe button in the navbar

## Notes

- Images are hot-linked from Unsplash for convenience. For production, download them into `public/images/` and switch to `next/image`.
- The chatbot is intentionally pre-scripted (no backend). Add your own Q&A under `messages/{locale}.json` → `chatbot.questions`.
- The booking widget is UI only — wire it to your reservation backend.
