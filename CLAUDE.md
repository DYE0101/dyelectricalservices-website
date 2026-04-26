@AGENTS.md

# DY Electrical Services — Website Project

## Stack
- Next.js 16.2.1 (App Router), React 19, TypeScript, Tailwind CSS v4
- Nodemailer for contact form email delivery

## Brand
- **Colors**: Gold `#D4AF37`, white `#FFFFFF`, charcoal `#1a1a1a`
- **Fonts**: Playfair Display (headings), Inter (body)
- **Style**: Premium, luxury trades — NOT cheap/budget feel

## Business Details
- **Business**: DY Electrical Services
- **Owner**: Dayne
- **Phone**: 0477 766 678
- **Email**: admin@dyelectricalservices.com
- **Location**: Bahrs Scrub, QLD (serves Brisbane & Gold Coast)
- **Domain**: dyelectricalservices.com.au

## Pages
- `/` — Home
- `/services` — Services overview
- `/about` — About Dayne/the business
- `/contact` — Contact form
- `/emergency` — 24/7 emergency electrical
- `/portfolio` — Work gallery
- `/service-areas` — Areas served

## Key Files
- `app/layout.tsx` — Root layout, metadata, GA4, JSON-LD schema
- `app/globals.css` — Tailwind config + CSS variables
- `components/sections/` — Homepage section components
- `components/Navbar.tsx`, `components/Footer.tsx`
- `app/actions/` — Server actions (contact form)

## Outstanding TODOs
- Replace `G-XXXXXXXXXX` in `layout.tsx` with real GA4 Measurement ID
- Add real images to `public/images/`
- Configure Nodemailer SMTP credentials
- Deploy to Vercel
