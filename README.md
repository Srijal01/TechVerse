# TechVerse Blog (Next.js + Tailwind CSS)

A modern, fully-featured blog built with Next.js (App Router) and Tailwind CSS. It includes a fresh teal/cyan/emerald theme, per-post images, a reusable SVG logo, and a subscription modal (dummy) ready to connect to your email provider.

## Features

- Theme: contemporary teal/cyan/emerald palette with subtle animations
- Images: unique, high-quality Unsplash images per post (configurable)
- Content: 8 rich posts with categories, tags, featured flag, read time
- Search & Filters: by keyword, category, and tag
- Post Pages: author section, tags, social sharing, related posts
- Navigation: responsive header + mobile menu
- Footer: social links and brand area
- Branding: custom SVG logo component and favicon
- Subscription: modal with name/email (simulated submit) integrated across the site

## Project Structure

```
app/
   components/
      Logo.js             # Reusable SVG logo
      SubscribeModal.js   # Dummy subscription modal
   blog/[slug]/page.js   # Post detail page
   page.js               # Home (search, filters, featured, newsletter)
   layout.js             # Root layout, header, footer, modal hooks
   globals.css           # Animations and utilities
   posts.json            # Source of truth for posts and images
public/
   favicon.svg           # Browser tab icon (derived from Logo)
```

## Getting Started

1) Install dependencies
```bash
npm install
```

2) Run the dev server
```bash
npm run dev
```

3) Open the app
```
http://localhost:3000
```

Build and start (production):
```bash
npm run build
npm start
```

## Customization

- Posts and Images: edit `app/posts.json` to change titles, excerpts, meta, and the `image` URL per post.
- Logo: tweak `app/components/Logo.js` (SVG) to adjust colors or geometry.
- Favicon: update `public/favicon.svg` (kept in sync with the logo).
- Theme: adjust Tailwind classes in components or extend `tailwind.config.js` as needed. Utility animations live in `app/globals.css`.
- Social Links: update the links in `app/layout.js` footer.
- Subscription Modal: `app/components/SubscribeModal.js` currently simulates an API call (1.5s). Replace the simulated promise with a real request to your provider (e.g., SendGrid/Mailchimp/ConvertKit).

## Notes

- This project uses Next.js App Router and React Server/Client Components.
- Tailwind is already set up (see `tailwind.config.js` and `postcss.config.js`).
- If port 3000 is busy, Next.js will suggest another port. Use the URL printed in your terminal.

## License

This repository is for personal/demo use unless a license is added.
