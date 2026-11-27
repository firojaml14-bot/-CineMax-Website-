# CineMax Website

A responsive movie and TV discovery website for GitHub Pages.

## 1. Add your TMDB API key
1. Create/sign in to your TMDB account and request an API key for a developer application.
2. Open `app.js`.
3. Replace `PASTE_YOUR_TMDB_V3_API_KEY_HERE` with your **TMDB v3 API key**.
4. Save and upload the files.

**Important:** This is a static website, so a v3 API key placed in `app.js` is visible to visitors in a public repository. Do not put your TMDB API Read Access Token, Telegram bot token, passwords, or other secrets in this repository. If you prefer to keep all API credentials private, a backend/proxy is needed.

## 2. Publish with GitHub Pages
1. Open your repository `cinemax-website`.
2. Upload `index.html`, `style.css`, `app.js`, and `README.md` to the repository root (not inside another folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish. Your address will look like `https://YOUR-USERNAME.github.io/cinemax-website/`.

## Notes
- Movie metadata and images are supplied by TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
- The Telegram button links to `https://t.me/CineMax_PlayBot`.
- Use legal streaming-service links only; this site is for discovery, not hosting copyrighted movies.
