# Closing the Gap: practice exercises

Interactive exercises for the handbook *Closing the Gap: a Communication Guide for New Project Managers in Technology Consulting*. Plain HTML, CSS and JavaScript. There is no build step and no dependencies.

Each of sections 1.0 to 4.0 has a Predict, Practice, Recall sequence. A review deck (Leitner-style spaced repetition) interleaves cards from all four sections. Progress is saved in the browser's localStorage only.

## Deploy to GitHub Pages

1. Create an empty repo on GitHub (for example `pm-handbook-practice`).
2. From this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Add handbook practice site"
   git remote add origin https://github.com/<your-username>/pm-handbook-practice.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/pages.yml` runs on every push to `main` and publishes the `site/` folder. The URL appears in the Actions run and in Settings → Pages: `https://<your-username>.github.io/pm-handbook-practice/`.

## Run locally

```bash
cd site && python3 -m http.server 8000
# then open http://localhost:8000
```

## Edit the content

All exercise text lives in `site/assets/content.js`. Exercise types: `reveal`, `recalllist`, `quiz` (single and multi-select), `sort`, `order`, `table`, `calc` and `rate`. Review cards are in the `cards` array at the bottom of that file. Change text there and push. No other file needs to change.

## Layout

```
site/index.html          page shell
site/assets/app.js       exercise engine, router, review deck
site/assets/content.js   all exercise and card content
site/assets/styles.css   styling (light and dark mode)
.github/workflows/       GitHub Pages deploy
```
