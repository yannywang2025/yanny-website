# Yanny Wang — portfolio site

Static personal site for GitHub Pages.

## Add your hero photo

Place a vertical photo (Western/varsity gear works well) at:

`images/hero-western.jpg`

Until then, the hero shows initials on a branded fallback.

## Publish on GitHub Pages

1. Create a new repository on GitHub and push this folder (or make this folder the repo root).
2. In the repo: **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **main** (or **master**) and folder **`/ (root)`**, then save.

Your site will be available at `https://<username>.github.io/<repo>/` (project site) or `https://<username>.github.io/` if the repo is named `<username>.github.io`.

## Local preview

```bash
cd /path/to/yanny-website
python3 -m http.server 8080
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080).

## LinkedIn URL

Confirm your public profile slug in LinkedIn and update the `href` in `index.html` if it differs from the PDF export.
