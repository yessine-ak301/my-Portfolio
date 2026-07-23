# Yessine Akaichi — Portfolio

A single-page portfolio built with React + Vite. Dark, terminal/ops-dashboard aesthetic,
with an animated SVG diagram of a gateway → RabbitMQ → microservices architecture.

## Project structure

```
src/
  data/content.js       ← ALL your text content lives here (jobs, projects, links, etc.)
  components/
    Hero.jsx / .css
    Stack.jsx / .css     ← the animated architecture diagram + skill cards
    Experience.jsx / .css
    Projects.jsx / .css
    Education.jsx / .css
    Contact.jsx / .css
    Nav.jsx / .css
    Footer.jsx / .css
  assets/yessine.png     ← your photo
  App.jsx                ← wires all sections together
public/
  Yessine_akaichi-EN.pdf ← your résumé, served at /Yessine_akaichi-EN.pdf
```

**To update your content** (new job, new project, change a link, swap the photo),
edit `src/data/content.js` — you almost never need to touch the component files.
To change colors or fonts, edit the `:root` variables at the top of `src/index.css`.

## Run it locally

You need [Node.js](https://nodejs.org) installed (v18+).

```bash
npm install      # first time only
npm run dev      # starts a local dev server, usually at http://localhost:5173
```

Edit any file, save, and the browser updates instantly (hot reload).

## Build for production

```bash
npm run build    # outputs static files into /dist
npm run preview  # serve the production build locally to double check
```

## Deploy for free — pick one

All three are free for a personal portfolio and auto-redeploy whenever you push to
GitHub.

### Option A — Netlify (what you used before)
1. Push this folder to a GitHub repo.
2. [netlify.com](https://netlify.com) → "Add new site" → "Import an existing project" → pick your repo.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Deploy. You get a free `*.netlify.app` URL (and can add a custom domain later).

### Option B — Vercel
1. Push this folder to a GitHub repo.
2. [vercel.com](https://vercel.com) → "Add New Project" → import the repo.
3. Vercel auto-detects Vite; just click Deploy.
4. You get a free `*.vercel.app` URL.

### Option C — GitHub Pages (no separate hosting account needed)
1. `npm install -D gh-pages`
2. In `package.json`, add:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```
3. In `vite.config.js`, set `base: '/your-repo-name/'`.
4. `npm run deploy` — publishes to `https://<your-username>.github.io/<repo-name>/`.

Netlify and Vercel are the simplest — connect once, then every `git push` redeploys
automatically. GitHub Pages is the most "free forever, zero accounts beyond GitHub"
option if you'd rather not connect a third-party host.

## Notes

- The résumé download button points to `/Yessine_akaichi-EN.pdf`. If you replace that
  file in `public/`, keep the same filename or update `resumeFile` in
  `src/data/content.js`.
- Fonts (Space Grotesk, JetBrains Mono, Inter) load from Google Fonts via `index.html`.
