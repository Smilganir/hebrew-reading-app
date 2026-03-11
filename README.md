# Hebrew Reading App

Web app for practicing Hebrew reading fluency: sentences with and without niqqud (vowel marks). For kids who already read full sentences and want to improve speed and flow.

## Run locally

```bash
npm install
npm run web
```

Open the URL shown in the terminal (e.g. http://localhost:8081).

## Publish to GitHub ([Smilganir](https://github.com/Smilganir))

### Option A: Upload from the browser (no install)

1. Go to [github.com/new](https://github.com/new) and create a new repository named `hebrew-reading-app` (or another name).
2. In the repo, click **Add file** → **Upload files**.
3. Drag and drop **all folders and files** from the project folder – **except** `node_modules` (do not upload it; it is too large). Upload: `app`, `components`, `constants`, `data`, `assets`, `hooks`, and root files (`package.json`, `app.json`, `README.md`, `.gitignore`, etc.).
4. Click **Commit changes**. The project is now on GitHub.

### Option B: Using Git from the terminal

If you have [Git](https://git-scm.com/download/win) installed, run from the project folder:

```bash
git init
git add .
git commit -m "Hebrew reading app - initial release"
git remote add origin https://github.com/Smilganir/hebrew-reading-app.git
git branch -M main
git push -u origin main
```

## Publish for free (no Git) – Netlify Drop

**If your Netlify site shows a blank page**, the usual cause is that the **`_expo`** folder (with the JavaScript bundle) was not uploaded. Fix by redeploying with the full `dist` contents:

1. **Build** (includes Netlify redirects):  
   `npm run build:netlify`
2. Go to **[app.netlify.com/drop](https://app.netlify.com/drop)**.
3. **Drag the whole `dist` folder** from your project into the drop zone (drag the folder, not only some files). That way Netlify gets `index.html`, `_expo/`, `(tabs)/`, `assets/`, and the `_redirects` file at the site root. If you prefer to drag contents: open `dist`, select **everything** (including the **`_expo`** folder and everything inside it), then drag that selection.
4. Netlify will give you a live link. Open it; the app should load instead of a blank page.

To update the site after code changes: run `npm run build:netlify`, then drag the **`dist`** folder (or its full contents) to Netlify Drop again.

## GitHub Pages (after push to GitHub)

1. In your repo on GitHub go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push the `main` branch (the repo includes a workflow that builds and deploys on every push).
4. After the first push, wait a minute, then open: **https://Smilganir.github.io/hebrew-reading-app/** (or your username + repo name).

## Other free hosting

- **Surge** – run `npx surge dist` and follow the prompts (one-time email signup).

## Tech stack

- Expo 54, React Native (web)
- expo-router, React Navigation
- Heebo font, RTL layout
