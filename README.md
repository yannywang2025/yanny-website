# Yanny Wang — portfolio site

Static personal site hosted on **GitHub Pages**.

- **Repository:** [github.com/yannywang2025/yanny-website](https://github.com/yannywang2025/yanny-website)
- **Live site (after Pages is enabled):** [yannywang2025.github.io/yanny-website](https://yannywang2025.github.io/yanny-website/)

Source PDFs (resume, LinkedIn export) stay on your machine only — they are listed in `.gitignore` and are not required for the live site.

## Local preview

```bash
cd /path/to/yanny-website
python3 -m http.server 8080
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080).

## LinkedIn URL

Confirm your public profile slug in LinkedIn and update the `href` in `index.html` if it differs from the PDF export.
