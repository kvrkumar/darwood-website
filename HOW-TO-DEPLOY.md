# How To Deploy The Website

This website is built with `Next.js`, so the best hosting method is:

- domain from `GoDaddy`
- hosting on `Vercel`

Current production domain prepared in the project:

`darwoodbh.com`

## Best Deployment Method

Use:

1. GitHub
2. Vercel
3. GoDaddy DNS

## Step 1: Make Sure Project Is Ready

Before deployment, confirm:

- company name is correct
- phone number is correct
- email is correct
- images are final
- logo is final
- privacy policy is acceptable

## Step 2: Test Locally

Open terminal in:

`C:\xampp\htdocs\Darwoodbh`

Run:

```powershell
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Step 3: Upload Project To GitHub

Create a GitHub repository and upload the full project.

Project folder:

`C:\xampp\htdocs\Darwoodbh`

## Step 4: Deploy On Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Sign in
3. Click `Add New Project`
4. Import your GitHub repository
5. Vercel will detect `Next.js`
6. Click `Deploy`

## Step 5: Add Domain In Vercel

After deployment:

1. open your Vercel project
2. go to `Settings`
3. go to `Domains`
4. add:

`darwoodbh.com`

You can also add:

`www.darwoodbh.com`

## Step 6: Update GoDaddy DNS

GoDaddy will need DNS records pointing to Vercel.

Usually Vercel will show the exact records to add.

Common setup:

- root domain `A` record
- `www` `CNAME` record

Important:

Always follow the exact values shown by Vercel in your project domain settings.

## Step 7: Wait For DNS Propagation

After saving DNS:

- sometimes it works in minutes
- sometimes it takes a few hours

## Files Already Prepared For Production Domain

These files are already updated for:

`https://darwoodbh.com`

- `C:\xampp\htdocs\Darwoodbh\app\layout.tsx`
- `C:\xampp\htdocs\Darwoodbh\app\sitemap.ts`
- `C:\xampp\htdocs\Darwoodbh\app\robots.ts`

## If Domain Changes Later

Update these files:

- `app/layout.tsx`
- `app/sitemap.ts`
- `app/robots.ts`

## Important Hosting Note

This is **not** a normal PHP/XAMPP website.

Do not treat it like plain HTML upload to shared hosting unless your host fully supports Node.js and Next.js.

Best option is still:

- `Vercel`

## Production Commands

If you want to test production locally:

```powershell
npm run build
npm run start
```

Then open the local production URL shown in terminal.

## If Website Does Not Open After Deploy

Check:

- Vercel deployment status
- domain DNS records in GoDaddy
- domain spelling
- whether root domain and `www` are both configured correctly

## Recommended Future Production Additions

- analytics
- speed insights
- final business email
- final WhatsApp number
- final favicon if needed
- SSL is automatic on Vercel once domain is connected

## Final Reminder

The website can be hosted online.

Best and easiest method:

- GoDaddy domain
- Vercel hosting
