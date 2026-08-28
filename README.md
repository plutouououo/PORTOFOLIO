# Rahma Putri Anjani — Portfolio

A single-page personal portfolio built with **React (Vite)** + **Tailwind CSS v4**.
Static output, ready to deploy on Netlify.

---

## Run it locally

```bash
npm install     # first time only
npm run dev     # http://localhost:5173
```

Other commands:

```bash
npm run build     # production build into dist/
npm run preview   # serve the built dist/ locally to double-check it
```

---

## Where to edit content

Almost everything lives in **`src/data/`** — you should rarely need to touch the components.

| What you want to change | File |
| --- | --- |
| Name, tagline, intro, bio, quick facts, social links, profile photo | `src/data/site.js` |
| Projects (title, description, tech tags, links, screenshots) + filter tabs | `src/data/projects.js` |
| Skills / tech stack pills and their categories | `src/data/skills.js` |
| Page title + meta description (SEO, link previews) | `index.html` |
| Accent colour and fonts | `src/index.css` |

Anything still needing your words is marked **`EDIT ME`** or **`PLACEHOLDER`** in the code.

### Checklist of placeholders to replace

- [ ] **Profile photo** — save it as `public/profile.jpg`, then set `photo: '/profile.jpg'` in `src/data/site.js`
- [ ] **Bio paragraphs** — `bio: [...]` in `src/data/site.js`
- [ ] **Quick facts** — especially `Education` (add university + year)
- [ ] **LinkedIn URL** — `socials.linkedin` in `src/data/site.js` (currently a placeholder)
- [ ] **Instagram / Twitter** — currently `null`; add a URL to make the link appear
- [ ] **Project descriptions** — each one starts with `EDIT ME` in `src/data/projects.js`
- [ ] **Project screenshots** — see below
- [ ] **Live demo links** — set `demo: 'https://...'`; the demo button only shows when a URL exists

### Adding a project screenshot

1. Save the image into `public/projects/` — e.g. `public/projects/yield.png` (1200×675 / 16:9 looks best).
2. In `src/data/projects.js`, set `image: '/projects/yield.png'` for that project.

Leave `image: null` and a labelled placeholder box is drawn instead, so the layout never breaks.

### Adding a new project

Append an object to the `projects` array in `src/data/projects.js`:

```js
{
  title: 'My New Project',
  description: 'What it does, in a sentence or two.',
  type: 'Personal',                  // 'Personal' or 'School'
  categories: ['web'],               // 'web' | 'blockchain' | 'mobile' | 'other'
  tech: ['React', 'Tailwind'],
  repo: 'https://github.com/plutouououo/my-new-project',
  demo: null,                        // or 'https://my-demo.netlify.app'
  image: null,                       // or '/projects/my-new-project.png'
}
```

The grid and the filter tabs update automatically. `categories` drives which
filter tab a project shows under; `type` drives the Personal/School tabs and badge.

### Changing the accent colour

Open `src/index.css` and swap the `--color-accent-*` values in the `@theme` block.
A teal palette is included as a comment right there. Nothing else needs to change.

---

## Project structure

```
src/
├── components/
│   ├── Navbar.jsx            sticky nav + active-section highlight + mobile menu
│   ├── Hero.jsx              name, tagline, CTA buttons, profile photo
│   ├── About.jsx             bio paragraphs + quick facts
│   ├── Skills.jsx            skill pills grouped by category
│   ├── Projects.jsx          filter tabs + project grid
│   ├── ProjectCard.jsx       a single project card
│   ├── ProjectThumbnail.jsx  screenshot slot / placeholder box
│   ├── Contact.jsx           contact links (no form)
│   ├── Footer.jsx            copyright + back to top
│   ├── Section.jsx           shared section wrapper (padding, heading)
│   └── Reveal.jsx            fade/slide-in-on-scroll wrapper
├── data/
│   ├── site.js               ← personal info, bio, socials
│   ├── projects.js           ← projects + filter tabs
│   └── skills.js             ← tech stack
├── hooks/
│   └── useActiveSection.js   which nav link to highlight
├── App.jsx
├── main.jsx
└── index.css                 theme tokens (colours, font) + animations
public/
├── favicon.svg
├── profile.jpg               ← add your photo here
└── projects/                 ← add screenshots here
```

---

## Deploy to Netlify

`netlify.toml` is already set up (`npm run build` → publish `dist`), so both routes work.

### Option A — drag and drop (fastest, no account setup beyond signup)

1. Run `npm run build`.
2. Go to <https://app.netlify.com/drop>.
3. Drag the **`dist`** folder onto the page.
4. Done — you get a live URL immediately. Rename the site under
   *Site configuration → Change site name*.

To update the site later: rebuild and drag the new `dist` folder onto the same
site's *Deploys* tab.

### Option B — Netlify CLI

```bash
npm install -g netlify-cli
netlify login          # opens the browser
npm run build
netlify deploy         # draft URL to preview
netlify deploy --prod  # publish for real
```

When prompted, use **`dist`** as the publish directory.

### Option C — connect the GitHub repo (auto-deploy on push)

1. Push this folder to a GitHub repo.
2. Netlify → *Add new site* → *Import an existing project* → pick the repo.
3. Netlify reads `netlify.toml`, so the build command (`npm run build`) and
   publish directory (`dist`) are filled in already. Click **Deploy**.
4. Every `git push` now redeploys automatically.

---

Built with React, Vite, Tailwind CSS and react-icons.
