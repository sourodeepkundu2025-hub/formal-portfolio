# Formal Portfolio

Source and deployment configuration for Sourodeep Kundu's formal academic portfolio.

## Run locally

This site has no framework or package dependency. Node.js 22 matches the GitHub Actions runner and can validate and build it:

```powershell
node scripts/validate-site.mjs
node scripts/build.mjs
node scripts/validate-site.mjs dist
```

Open `dist/index.html` in a browser, or serve `dist/` with a local static server.

## Continue work from another computer

The GitHub repository is the shared source of truth; no copy of the Philips workspace or local knowledge base is needed to edit the public site. Clone it on a machine where you have GitHub access:

```powershell
git clone https://github.com/sourodeepkundu2025-hub/formal-portfolio.git
cd formal-portfolio
```

Edit `index.html`, `styles.css`, or add public-safe files under `assets/`. Run all three checks above. Push changes to a feature branch and open a pull request. To continue an existing pull request, check out its source branch and push another commit to that same branch; GitHub updates the pull request and reruns CI automatically. A GitHub account with repository write access is required to push. Never put access tokens or private work files in the repository.

## Publish

Pull requests run **Validate formal portfolio** but do not replace the live page. After review and merge to `main`, GitHub Actions builds `dist/` and deploys it to [the public portfolio](https://sourodeepkundu2025-hub.github.io/formal-portfolio/). A push to `main` also triggers deployment; manual deployment is restricted to `main`. A change pushed to a pull-request branch becomes live only after that pull request is merged.
