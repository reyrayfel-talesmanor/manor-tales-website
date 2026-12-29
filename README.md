# MANOR TALES

A premium gothic-horror studio website for **Fameliya Liebi Labs**, built as a portable static site with plain HTML, CSS and vanilla JavaScript.

- **Live domain:** https://ameliongtalesmanor.web.id
- **Developer:** Fameliya Liebi Labs
- **Tagline:** Not Every Story Ends Happily.
- **Stack:** HTML5, CSS3, vanilla JavaScript — no frameworks, no build step, no backend, no external APIs.

## What is included

| Path | Purpose |
| --- | --- |
| `index.html` | Homepage: hero, featured story, latest stories, editorial, About, developer profile, Apps, TALES MANOR showcase, Contact |
| `about.html` | About the house and the Fameliya Liebi Labs developer profile |
| `stories/index.html` | Story collection — six original stories |
| `stories/*.html` | Six individual story reading pages (opening chapters) |
| `articles/index.html` | Editorial index — five long-form essays |
| `articles/*.html` | Five individual article reading pages |
| `styles.css` | Responsive mobile-first design, burgundy/antique-gold palette, animations |
| `script.js` | Mobile nav, scroll reveal, active nav, app demo, contact mailto handoff, copy-email |
| `images/` | Six original gothic illustrations, favicon |
| `fonts/` | Self-hosted Cinzel, Cormorant Garamond and Manrope (WOFF2) |
| `CNAME` | Custom domain for GitHub Pages |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |

## Content

**Editorial articles (5)** — 800–1,200 words each:

1. The Architecture of Fear: Why Gothic Mansions Never Feel Empty
2. The Psychology of Darkness: Why Humans Are Drawn to Horror Stories
3. Whispers Behind the Walls: The Forgotten History of Haunted Houses
4. Beautifully Broken: The Dark Romance Between Love and Obsession
5. When Reality Cracks: The Thin Line Between Mystery and Madness

**Original stories (6)** — one per genre, each with an opening chapter of 700+ words:

1. The House That Counts — Gothic Horror
2. The Quiet Room — Psychological Thriller
3. The Last Train to Ashby — Mystery
4. The Cartographer of Ash — Dark Fantasy
5. The Weight of a Name — Dark Romance
6. The Thing in the Wallpaper — Supernatural Horror

## APK download

Every TALES MANOR download button points to the GitHub Releases page:

```
https://github.com/reyrayfel-talesmanor/tales-manor/releases/latest
```

The links open in a new tab. There is no JavaScript interception — the browser navigates normally.

## Run locally

No build step is required. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a new GitHub repository (for example `manor-tales`).
2. Upload **the contents of this folder** to the repository root — `index.html` must sit at the top level, not inside a subfolder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then save.
5. Wait for the Pages deployment to finish. The site will be available at `https://<username>.github.io/<repo>/`.
6. Under **Settings → Pages → Custom domain**, enter `ameliongtalesmanor.web.id` and save. The included `CNAME` file already contains this value.
7. At your DNS provider, add the records GitHub shows for the custom domain (typically four `A` records for the apex domain and a `CNAME` for `www`). Enable **Enforce HTTPS** once the certificate is issued.

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub or GitLab repository (or use **Direct Upload** in the Cloudflare dashboard).
2. In the Cloudflare dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository. Use these build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (the repository root)
4. Deploy. Cloudflare serves the site at `https://<project>.pages.dev`.
5. Under **Custom domains**, add `ameliongtalesmanor.web.id` and follow the DNS instructions. The `CNAME` file is harmless on Cloudflare Pages and is used by GitHub Pages.

## Things to update before launch

- **Contact email:** the contact form opens the visitor's email app addressed to `admin@ameliongtalesmanor.web.id`. Change `CONTACT_EMAIL` in `script.js` and the `data-email` attribute on the "Copy address" button if you use a different address. The form does not send or store anything itself.
- **Social preview image:** `og:image` points to `https://ameliongtalesmanor.web.id/images/manor-hero.png`. Update it if the domain changes.

## Notes

- All fonts and images are local, so the site works offline and on any static host (GitHub Pages, Cloudflare Pages, Netlify, etc.).
- All internal links are relative, so the site works from a subdirectory as well as a domain root.
- The contact form is intentionally a `mailto:` handoff — a static site cannot send email on its own. No data is collected or stored.
- Motion respects `prefers-reduced-motion`.
