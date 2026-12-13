# Leinard Luces | Developer portfolio

React and Vite single-page portfolio styled with Tailwind CSS. Run these commands from WEBPROG_midterms with Node 22.13 or newer.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

App.jsx manages the saved theme. Navbar.jsx tracks section links. Profile.jsx contains the introduction, skills, email draft form and footer. Projects.jsx filters course projects and opens native dialogs.

Repositories.jsx loads the three most recently pushed public repositories from GitHub.

The local site runs at http://localhost:5173/IT252_WEBPROG_PORTFOLIO/ by default. Git ignores the original HTML folder.

## Manual GitHub Pages deployment

Run these commands from WEBPROG_midterms to check the site locally.

```sh
npm run lint
npm run build
npm run preview
```

Stop the preview with Ctrl+C. When you are ready to publish publicly, run `npx gh-pages -d dist` to push the built files to the gh-pages branch on origin.

For the first deployment, open the repository's Settings > Pages. Choose **Deploy from a branch**, select **gh-pages** and **/(root)**, then save.

Repeat the build and publish commands for updates. Pushing to main alone will not deploy the portfolio.
