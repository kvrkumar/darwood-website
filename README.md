# Dar Wood Design W.L.L. Website

This project is a modern corporate website for `Dar Wood Design W.L.L.` built with `Next.js`, `React`, `TypeScript`, and `Tailwind CSS`.

## Tech Stack

- `Next.js 15`
- `React 19`
- `TypeScript`
- `Tailwind CSS 4`
- `next/image` for optimized images
- `next/font` for Google Fonts

## What Is Included

- Home page
- About page
- Services page
- Projects page
- Contact page
- Privacy Policy page
- SEO metadata
- `sitemap.xml`
- `robots.txt`
- responsive design
- image lightbox / enlarge viewer

## Project Structure

Main folders:

- `app`
  App Router pages and SEO files
- `components`
  Reusable UI and section components
- `lib`
  Shared content and data
- `public`
  Logo, icons, and images

Important files:

- `app/page.tsx`
  Home page
- `app/about/page.tsx`
  About page
- `app/services/page.tsx`
  Services page
- `app/projects/page.tsx`
  Projects page
- `app/contact/page.tsx`
  Contact page
- `app/privacy-policy/page.tsx`
  Privacy page
- `app/layout.tsx`
  Global layout, fonts, metadata
- `app/sitemap.ts`
  Sitemap
- `app/robots.ts`
  Robots file
- `app/globals.css`
  Global styles and theme tokens
- `lib/data.ts`
  Main company content, services, projects, stats, contact details

## How The Site Was Built

The site uses the `Next.js App Router` structure.

Page layout was created as separate reusable sections so future changes are easier. Instead of hardcoding all text into every page, most shared business content is stored in:

- `lib/data.ts`

This means you can update many parts of the website from one place.

Examples:

- company name
- phone number
- email
- WhatsApp number
- services
- projects
- gallery image lists
- testimonials

## Fonts And Styling

Fonts are loaded in:

- `app/layout.tsx`

Current fonts:

- `Cormorant Garamond`
- `Manrope`

Color system and spacing are defined in:

- `app/globals.css`

If you want to change brand colors later, update the color variables in `app/globals.css`.

## How To Run Locally

Open terminal inside:

`C:\xampp\htdocs\Darwoodbh`

Run:

```powershell
npm install
npm run dev
```

Then open the local URL shown in terminal, for example:

- `http://localhost:3000`
- `http://localhost:3001`
- `http://localhost:3002`

Important:

- leave the terminal open while testing
- if the port is busy, Next.js automatically uses the next free port

## How To Change Text Content

### Shared content

Update:

- `lib/data.ts`

This is where you should change:

- company name
- company description
- contact details
- services
- projects
- testimonials
- stats

### Page-specific text

If a heading or paragraph is only for one page, edit the page or section component directly.

Examples:

- `components/sections/hero-section.tsx`
- `components/sections/featured-case-study-section.tsx`
- `components/sections/contact-cta-section.tsx`
- `app/projects/page.tsx`

## How To Replace Images

Main images are stored in:

- `public/uploads`

Logo is stored in:

- `public/company-logo.png`

### To replace a current image

1. Put the new image inside `public/uploads`
2. Use a clean filename
3. Update the image path in the relevant file

Example path:

```ts
"/uploads/project-lobby-01.jpeg"
```

### Where image paths are controlled

Most gallery and project image references are in:

- `lib/data.ts`

Other major image sections are in:

- `components/sections/hero-section.tsx`
- `components/sections/featured-case-study-section.tsx`
- `app/projects/page.tsx`
- `app/about/page.tsx`
- `app/contact/page.tsx`

### Recommended image sizes

- Hero images: `1600px` wide or more
- Project images: `1200px` wide or more
- Logo: transparent PNG preferred

### Image notes

- keep filenames simple
- avoid spaces in new filenames
- use `.jpg`, `.jpeg`, `.png`, or `.webp`
- use original company-owned images only

## How To Change The Logo

Replace:

- `public/company-logo.png`

Header and footer already read from that file.

If logo proportions change a lot, also check:

- `components/site-header.tsx`
- `components/site-footer.tsx`

## How To Add New Pages

Inside the `app` folder, add a new folder with `page.tsx`.

Example:

```text
app/new-page/page.tsx
```

Then add the link in:

- `lib/data.ts`

inside the `navigation` array if you want it in the menu.

## Image Viewer / Lightbox

Click-to-enlarge image functionality is built in:

- `components/ui/lightbox-image.tsx`

Used in:

- homepage gallery sections
- services image cards
- projects page galleries

## SEO And Domain Settings

Main SEO setup is in:

- `app/layout.tsx`

Current production domain:

- `https://darwoodbh.com`

If domain changes later, update:

- `app/layout.tsx`
- `app/sitemap.ts`
- `app/robots.ts`

## Hosting Online

Recommended hosting:

- `Vercel`

Recommended domain setup:

- buy/manage domain in `GoDaddy`
- host site on `Vercel`

This is the best option because the website is a `Next.js` app, not a normal PHP/XAMPP site.

### Deployment steps

1. Create a GitHub repository
2. Upload this project to GitHub
3. Sign in to `Vercel`
4. Import the GitHub repository
5. Vercel will detect `Next.js`
6. Click `Deploy`
7. Add custom domain `darwoodbh.com` in Vercel
8. Update DNS records in GoDaddy as instructed by Vercel

### Important

Do not upload this site to basic shared hosting as plain files unless the host supports Node.js properly.

## Future Changes You Can Make Easily

- replace logo
- replace project images
- update service list
- add more projects
- add testimonials
- add Arabic version
- connect a real form backend
- add analytics
- add CMS later if needed

## Suggested Future Improvements

- add Arabic + English support
- add real backend contact form
- add brochure download
- add project detail pages
- add analytics and speed monitoring
- replace any remaining temporary contact details with final business details

## Legal / Publishing Checklist

Before going live, confirm:

- logo belongs to your company
- all photos are company-owned or authorized for website use
- public project names are approved for use
- contact email is final
- phone and WhatsApp are correct
- privacy policy text matches your business needs

## Notes

- current company email in the project is still:
  `info@aldarwoodfactory.com`
- if you have a final Dar Wood email, update it in:
  `lib/data.ts`

## Quick Edit Summary

If you only remember three files, use these:

- `lib/data.ts` for business content
- `public/uploads` for images
- `app/layout.tsx` for global site metadata/domain settings
