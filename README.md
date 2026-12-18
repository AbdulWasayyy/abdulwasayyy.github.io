# Abdul Wasay — Portfolio

Personal portfolio of **Abdul Wasay**, Machine Learning & AI Developer.
Design concept: **“The AI Systems Workspace”** — the site reads like a pipeline,
with each section a stage, architecture diagrams for every project and a small
working terminal.

**Live site:** https://abdulwasayyy.github.io

---

## Tech stack (and why)

| Tool | Why it’s used |
|---|---|
| **React + TypeScript** | Reusable components; TypeScript catches content mistakes (e.g. a missing project field) before they reach the live site. |
| **Vite** | Fast development server and production build. |
| **Pre-rendering** (`scripts/prerender.mjs`) | Every page is saved as finished HTML at build time, so LinkedIn previews, search engines and visitors without JavaScript all see real content, and refreshing a project page never 404s on GitHub Pages. |
| **Tailwind CSS** | Design tokens (colours, fonts) defined once in `src/index.css`. |
| **Motion** (Framer Motion) | Small UI animations; loaded after first paint and disabled for reduced-motion users. |
| **Lucide** | Consistent icon set. |

No backend: the site is fully static. The projects it describes (Python, Ollama,
LangChain, Streamlit) run elsewhere — the site links to their code and demos.

---

## Run it locally

You need **Node.js 20.19+** (22 recommended).

```bash
npm install        # once
npm run dev        # development server → http://localhost:5173
```

Other commands:

```bash
npm run build      # type-check, build and pre-render into dist/
npm run preview    # serve the built site → http://localhost:4173
npm run lint       # code lint
```

---

## Editing content (no design changes needed)

All text lives in **`src/content/`**:

| File | What it controls |
|---|---|
| `profile.ts` | Name, headline, introduction, email, GitHub, LinkedIn, **photo**, **resume** |
| `projects.ts` | The three projects: summaries, fact tables, detail-page sections, **diagrams**, **live demo URL** |
| `skills.ts` | Skill categories, and which project uses each skill |
| `education.ts` | Education entries |
| `courses.ts` | Courses, with **completion dates, certificate links and images** |
| `exploring.ts` | Currently exploring + future experiments |
| `process.ts` | “How I build AI systems” steps |
| `site.ts` | Site URL, SEO title/description, section order |

### Updating the photo, resume, demo link and courses

- **Photo** — `public/abdul-wasay.webp` (background removed, 640×800). To change it,
  replace the file or point `photo.src` in `profile.ts` at a new one.
- **Resume** — `public/Abdul-Wasay-Resume.pdf`, linked from the hero’s
  “Download resume” button (`resume.href` in `profile.ts`). Replace the file to update it.
- **Live demo** — none is shown. To add one later, give a project a
  `live: { url: 'https://…', label: 'Live demo' }` entry in `projects.ts`.
- **Courses** — add or edit entries in `courses.ts`.
- **Manga project lessons** — replace the `placeholder` note in the
  “Challenges & lessons learned” section of `projects.ts` with your own notes.

The terminal, skills explorer, project pages and SEO tags all read from these
files, so they update automatically.

> Content rule for this site: only real, verifiable information — no invented
> metrics, grades, experience or features. The phone number is not shown on any
> page; it appears only inside the downloadable resume PDF.

---

## Deploy to GitHub Pages

The site is set up as a **user site**, which must live in a repository named
exactly **`abdulwasayyy.github.io`** (your username + `.github.io`). It is then
served at `https://abdulwasayyy.github.io`.

1. On GitHub, create a new **public** repository named `abdulwasayyy.github.io`
   (no README/licence — this project already has them).
2. From this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/AbdulWasayyy/abdulwasayyy.github.io.git
   git push -u origin main
   ```
3. In the repository: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
   Watch it under the **Actions** tab; it takes about a minute. After that,
   every push to `main` redeploys automatically.

If you ever deploy to a *project* repository instead (e.g. `username.github.io/portfolio`),
set `base: '/portfolio/'` in `vite.config.ts` and update `site.url` in `src/content/site.ts`.

---

## Run with Docker (optional)

GitHub Pages doesn’t need Docker. This is for running the site in a container
elsewhere (a VPS, or locally):

```bash
docker compose up --build    # → http://localhost:8080
```

`Dockerfile` builds the site with Node, then serves `dist/` with Nginx
(`docker/nginx.conf`) — the final image contains only static files.

---

## Project structure

```
src/
  content/          ← all editable text and data
  components/
    layout/         header, mobile menu, pipeline rail, footer, scroll handling
    hero/           hero section + embedding-field canvas
    sections/       one file per home-page section
    projects/       shared project UI (spec table, result figure, links)
    diagrams/       SystemDiagram — renders the architecture diagrams
    terminal/       Terminal + commands.tsx (add terminal commands here)
    ui/             small shared pieces (buttons, headings, placeholders)
  pages/            Home, ProjectPage, NotFound
  hooks/            theme, active section, scroll reveal, page metadata
  index.css         design tokens and global styles
scripts/
  prerender.mjs     writes static HTML for every page + sitemap.xml/robots.txt
  social/           source + script for og-image.png and PNG icons
public/             favicon, social preview image, (photo, resume, certificates)
```

### Regenerating the social preview image

`public/og-image.png` (1200×630) is rendered from `scripts/social/og-image.html`.
After editing that file: `npx playwright install chromium`, then
`node scripts/social/render.mjs`.

---

## Accessibility & performance notes

- Works without JavaScript (pre-rendered HTML); dark and light themes both meet
  WCAG AA contrast (checked with axe-core).
- Respects “reduce motion”: no animations, no smooth scrolling, everything visible.
- Keyboard: skip link, visible focus, arrow-key skill tabs, focus kept inside the
  mobile menu, Escape to close.
- Fonts are self-hosted; animation code loads after first paint; the hero canvas
  pauses when off-screen.
