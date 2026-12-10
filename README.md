# Symbiux — website

Single-page marketing site for Symbiux, served at https://symbiux.com with GitHub Pages.
HTML, CSS and vanilla JavaScript.

## Files

```
index.html               page content and meta tags
404.html                 "page not found" page
assets/css/site.css      styles (minified)
assets/js/site.js        behaviour, services and demo data (minified)
assets/img/              logo, app icons, social share banner (og-image.png)
assets/fonts/            Instrument Serif and Inter, with their OFL licences
favicon.ico, favicon.png, apple-touch-icon.png, site.webmanifest
robots.txt, sitemap.xml  search engine files
CNAME                    custom domain
```

## Run locally

```bash
python3 -m http.server 8080
```

## Deploy

Every push to `main` deploys through `.github/workflows/jekyll-gh-pages.yml`.

## Contact form

There is no backend: the form opens WhatsApp or the visitor's email app with the enquiry pre-filled.
