# How To Change Images

This file explains the easiest way to replace images in the website.

## Main Image Folder

Put website images inside:

`C:\xampp\htdocs\Darwoodbh\public\uploads`

## Logo File

The company logo file is:

`C:\xampp\htdocs\Darwoodbh\public\company-logo.png`

If you want to replace the logo:

1. keep the same file name
2. replace the file with the new logo
3. refresh the site

## Best Image Rules

- use clear original photos
- avoid blurry screenshots
- avoid WhatsApp-compressed images if better originals exist
- use simple file names
- avoid spaces in file names

Good example:

`project-lobby-02.jpeg`

Bad example:

`WhatsApp Image 2026-03-23 at 12.06.36 PM (12).jpeg`

## Best Recommended Sizes

- hero images: `1600px` wide or more
- project images: `1200px` wide or more
- logo: transparent PNG preferred

## Where Most Images Are Controlled

Most website image references are stored in:

`C:\xampp\htdocs\Darwoodbh\lib\data.ts`

This file controls:

- homepage gallery
- services images
- projects images
- portfolio images

## Main Sections That Use Images

### Home page

- `C:\xampp\htdocs\Darwoodbh\components\sections\hero-section.tsx`
- `C:\xampp\htdocs\Darwoodbh\components\sections\featured-showcase-section.tsx`
- `C:\xampp\htdocs\Darwoodbh\components\sections\image-ribbon-section.tsx`
- `C:\xampp\htdocs\Darwoodbh\components\sections\featured-case-study-section.tsx`
- `C:\xampp\htdocs\Darwoodbh\components\sections\projects-gallery-section.tsx`

### About page

- `C:\xampp\htdocs\Darwoodbh\app\about\page.tsx`

### Projects page

- `C:\xampp\htdocs\Darwoodbh\app\projects\page.tsx`
- `C:\xampp\htdocs\Darwoodbh\components\sections\projects-filter-grid.tsx`

### Contact page

- `C:\xampp\htdocs\Darwoodbh\app\contact\page.tsx`

## Quick Steps To Replace One Image

Example: replace hero image

1. copy the new image into:
   `public/uploads`
2. give it a clean name, for example:
   `hero-new.jpeg`
3. open:
   `C:\xampp\htdocs\Darwoodbh\components\sections\hero-section.tsx`
4. find the current image path
5. replace it with:

```ts
"/uploads/hero-new.jpeg"
```

6. save and refresh the site

## Quick Steps To Replace Project Gallery Images

1. copy new images into:
   `public/uploads`
2. open:
   `C:\xampp\htdocs\Darwoodbh\lib\data.ts`
3. update these sections if needed:
   - `projects`
   - `portfolioImages`
   - `homepageGallery`
   - `services`

## If Image Looks Cropped Wrong

Some sections use:

- `object-cover`

That means the image fills the area and may crop.

If needed, adjust the section file and change:

```ts
className="object-cover"
```

to:

```ts
className="object-contain"
```

But usually `object-cover` looks better for premium layouts.

## After Replacing Images

Run or keep running:

```powershell
npm run dev
```

Then refresh your site in browser.

## Most Important Reminder

Only publish images if:

- your company owns them
- or you have permission to use them on the website
