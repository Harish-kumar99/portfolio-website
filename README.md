# Harish — Backend-Focused Full-Stack Engineer Portfolio

A responsive, static React portfolio built with Vite, Tailwind CSS v4 and Lucide icons. It is designed for free GitHub Pages hosting and requires no backend, database, paid API or runtime secrets.

## Included

- Responsive dark-first design with a light/dark theme toggle
- Photo-led introduction, bio, skills, professional experience, articles and research, selected work, courses/certificates and contact sections
- Resume PDF and profile portrait stored locally in `public/` and served from the hero section
- SEO metadata and accessible navigation labels
- GitHub Actions deployment workflow for GitHub Pages
- No client-side router, so refresh/deep-link routing issues are avoided

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The generated static site is in `dist/`.

## Deploy to GitHub Pages

1. Create a new GitHub repository. For example: `harish-portfolio`.
2. Copy this project into the repository and push the `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Open the **Actions** tab and allow the workflow to run. The included `.github/workflows/deploy.yml` builds the Vite site and publishes `dist/`.
6. After a successful deployment, the Pages URL will be shown in the workflow deployment summary. For a repository named `harish-portfolio`, the expected URL format is `https://harish-kumar99.github.io/harish-portfolio/`.

The workflow sets `VITE_BASE_PATH` to `/<repository-name>/`, so Vite generates correct asset paths for a project site. If you rename the repository, the workflow automatically uses the new name on the next deployment.

### Optional: publish at the account root

If you instead name the repository `Harish-kumar99.github.io`, adjust the workflow build environment to `VITE_BASE_PATH: /` (or remove that environment variable). The account-root site uses `https://harish-kumar99.github.io/`.

## Update your resume

Replace `public/Harish_AI_Backend_FullStack_Engineer_Resume.pdf` with the latest PDF while keeping the same filename. The Download Resume link points to this local asset and works after deployment.

## Update profile links and content

- Main links and contact details: `src/App.jsx`, in the `links` object.
- Profile photo: `public/harish-profile.webp`. Replace this file to update the hero portrait.
- Articles: `articles` array in `src/App.jsx`.
- Skills: `skillGroups` array.
- Experience: `experiences` array.
- Selected work: `work` array.
- Visual styles and responsive breakpoints: `src/styles.css`.

## Content accuracy notes

Professional experience and achievements are based on the supplied December 2026 resume. Client work is described at a generalized level because no public source-code links were supplied for those engagements. Public GitHub learning repositories are labelled as such and are not presented as commercial production projects. Certificate titles are taken from the supplied LinkedIn profile export; dates and issuing organizations were not available in that export.

## Tech stack

- React 19
- Vite 6
- Tailwind CSS 4 (Vite plugin)
- Lucide React
- GitHub Pages + GitHub Actions
# portfolio-website
