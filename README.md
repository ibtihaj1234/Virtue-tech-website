# Virtue Tech website

A responsive single-page corporate website built with React + Vite.

## 1. Requirements

Install Node.js LTS from https://nodejs.org/ and Git from https://git-scm.com/ if you do not already have them.

## 2. Run locally

Open this folder in VS Code, open its terminal, and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## 3. Add your existing logo

Your supplied logo is already included at `public/Logo.webp`. The site is configured to use it. To replace it later, overwrite that file or update `logoPath` in `src/siteConfig.js`.

The website currently displays a text-based Virtue Tech mark if the logo file is missing.

## 4. Update contact information

Edit `src/siteConfig.js`:
- `email`: your public business email
- `phoneDisplay`: your business phone number
- `whatsappNumber`: country code + number, digits only (Pakistan example format: 92 followed by the mobile number)
- `location`: your business location

The contact form opens the visitor's email application with the enquiry pre-filled. It does not store submissions on a server.

## 5. Build and preview

```bash
npm run build
npm run preview
```

Vite creates the production website in the `dist` folder.

## 6. Deploy to Cloudflare Pages

1. Create or sign in to a Cloudflare account: https://dash.cloudflare.com/
2. Push this project to a GitHub repository.
3. In Cloudflare, open **Workers & Pages** and choose **Create application** / **Pages** (the labels may vary).
4. Choose **Import an existing Git repository** and connect GitHub.
5. Select this repository.
6. Set the build configuration:
   - Framework preset: Vite (or None if Vite is not listed)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`
7. Deploy. Cloudflare will provide a `*.pages.dev` address.

For this static single-page site, no environment variables are required.

## 7. Before publishing

- Add your real logo.
- Replace all contact placeholders.
- Replace the portfolio capability examples with genuine projects when you are ready.
- Check all text, contact links and mobile layout.
- Do not publish client names, project photos or logos unless you have permission.
# Virtue-tech-website
# Virtue-tech-website
