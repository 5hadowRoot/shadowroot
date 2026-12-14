# ShadowRoot

> **Beyond the Flags — A Journey Through CTFs & Cybersecurity.**

Personal CTF portfolio, cybersecurity writeups, and OSINT research archive for **ShadowRoot** (Founding Member of **FL4GHUN73RS**). Static-first, Markdown-driven, zero database, zero tracking cookies, and built for automatic deployment on Netlify from GitHub.

---

## Project Structure

```text
├── netlify.toml                         # Netlify build, redirects, and security headers
├── public/
│   ├── favicon.svg                      # Original ShadowRoot vector favicon
│   ├── robots.txt                       # Search engine crawl rules
│   └── sitemap.xml                      # XML sitemap (update domain after deployment)
└── src/
    ├── config/site.ts                   # Brand settings, Discord/Instagram links, site URL
    ├── content/
    │   ├── _templates/                  # Copy-and-edit Markdown templates
    │   ├── writeups/<slug>/
    │   │   ├── index.md                 # Writeup Markdown + frontmatter
    │   │   └── screenshots/             # Inline writeup screenshots
    │   ├── achievements/                # Verified competition achievements (.md)
    │   ├── blog/                        # Blog articles & research notes (.md)
    │   └── platforms/                   # CTF platform profiles (.md)
    ├── lib/                             # Frontmatter parser, collection loader, SEO, router
    ├── components/                      # Sidebar layout, global search, Markdown renderer
    └── pages/                           # Home, Writeups, Achievements, About, Platforms, Blog, Contact, 404
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the local dev server (http://localhost:3000)
npm run dev

# 3. Verify TypeScript types and production build
npm run lint
npm run build
```

---

## Publishing Content via GitHub Markdown

You never need to edit React components to publish new writeups, blog posts, achievements, or platforms. Everything inside `src/content/` is bundled automatically at build time.

### 1. Adding a New Writeup (with Screenshots)

1. Create a new folder inside `src/content/writeups/` using a lowercase URL-friendly name, e.g.:
   `src/content/writeups/my-first-web-challenge/`
2. Copy `src/content/_templates/writeup-template.md` into that folder and rename it to `index.md`.
3. Create a `screenshots/` folder inside the same writeup folder and place your PNG/JPG images inside it.
4. Reference screenshots inline using relative paths:
   ```markdown
   ![Inspecting the response headers](./screenshots/screenshot-1.png)
   ```
5. Fill in the frontmatter fields (`title`, `date`, `platform`, `category`, `summary`, `seoDescription`, `challengeDetails`, `tags`, `flag`, `references`) and ensure `draft: false`.
   - Valid `category` values: `Web`, `OSINT`, `Cryptography`, `Forensics / DFIR`, `Miscellaneous`, `Steganography`, `Networking`.
   - Setting `platform: "TryHackMe"` automatically surfaces the writeup under the dedicated **TryHackMe** platform filter on the Writeups page.
   - The `flag` renders inside the purple glowing card at the bottom of the writeup and is automatically excluded from global search snippets.
   - The Homepage **Featured Writeups** section automatically displays your 3 most recent writeups by `date`.

### 2. Adding a Verified Achievement

1. Copy `src/content/_templates/achievement-template.md` into `src/content/achievements/2026-event-name.md` (do **not** start the filename with `_`).
2. Fill in `competition`, `rank`, `date`, and `description`, with `draft: false`.

### 3. Adding a Blog / Note

1. Copy `src/content/_templates/blog-template.md` into `src/content/blog/my-note.md`.
2. Fill in `title`, `slug`, `date`, `category`, `summary`, `seoDescription`, and `tags` with `draft: false`.

### 4. Updating Personal Details & Social Links

- **Discord & Instagram**: Edit `src/config/site.ts` and set the `url` fields.
- **About Me bio**: Replace the `[EDITABLE PLACEHOLDER]` blocks in `src/pages/AboutPage.tsx`.
- **CTF Platform profiles**: Edit the files inside `src/content/platforms/` and add your real `profileUrl`.

---

## Git & GitHub Workflows

### Using the Terminal

```bash
git status
git add .
git commit -m "Add new CTF writeup: my-first-web-challenge"
git push origin main
```

### Using GitHub Desktop

1. Open your repository in **GitHub Desktop**.
2. Review the new Markdown file and screenshot files under **Changes**.
3. Enter a short commit summary (for example, `Add writeup: my-first-web-challenge`) and click **Commit to main**.
4. Click **Push origin**. Netlify will automatically trigger a fresh build.

---

## Netlify Automatic Deployment

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project → GitHub** and select your repo.
3. Configure build settings:
   - **Base directory**: leave blank if this project is at the repo root, or set `website` if placed inside a `website/` folder.
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Under **Site configuration → Environment variables**, add:
   - `VITE_SITE_URL` = `https://your-actual-domain.com`
5. Update `public/sitemap.xml` and `public/robots.txt` with your live domain.

---

## Google Search Console Setup

1. Open [Google Search Console](https://search.google.com/search-console) and add your live domain as a **URL prefix** or **Domain** property.
2. Verify ownership using the DNS TXT record (recommended) or HTML verification file placed in `public/`.
3. Open **Indexing → Sitemaps**, enter `sitemap.xml`, and click **Submit**.
4. Use the **URL Inspection** tool to check indexing status for your homepage and newly published writeup URLs.

---

## Troubleshooting

- **New writeup does not appear**: Confirm the file is named `index.md` inside `src/content/writeups/<slug>/`, `draft` is not `true`, and `category` exactly matches one of the 7 supported category names.
- **Screenshot not displaying**: Confirm the image is inside `src/content/writeups/<slug>/screenshots/` and the Markdown path matches the exact filename (case-sensitive on Linux/Netlify).
- **404 on page refresh in Netlify**: Ensure `netlify.toml` (with the `/* -> /index.html 200` redirect) is committed in your repository root (or inside `website/` if using a base directory).
