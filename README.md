# Formal Portfolio

Source and deployment configuration for Sourodeep Kundu's formal academic portfolio.

## Run locally

This site has no framework or package dependency. Any current Node.js installation can validate and build it:

```powershell
node scripts/validate-site.mjs
node scripts/build.mjs
```

Open `dist/index.html` in a browser, or serve `dist/` with a local static server.

## Publish

1. Create a branch.
2. Change a content or design file.
3. Run both commands above.
4. Open a Pull Request and wait for **Validate formal portfolio**.
5. Merge to `main`. GitHub Actions deploys the generated `dist/` folder to GitHub Pages.
