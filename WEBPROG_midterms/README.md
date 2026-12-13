# Leinard Luces | Developer portfolio

React and Vite single-page portfolio styled with Tailwind CSS. Run these commands from WEBPROG_midterms with Node 22.13 or newer.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

App.jsx manages the saved theme. Navbar.jsx handles mobile navigation. Profile.jsx contains the introduction, skills and contact links. Projects.jsx filters course projects and opens native dialogs.

The Pages workflow publishes dist on pushes to main. Select GitHub Actions as the Pages source. The Vite base matches the repository name.

Repositories.jsx loads the three most recently pushed public repositories from GitHub. Add a source URL to a project in Projects.jsx to replace its demo request link.

The local site runs at http://localhost:5173/IT252_WEBPROG_Midterms/ by default. Git ignores the original HTML folder.
