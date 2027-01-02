# Symbiux — website

Marketing site for Symbiux, served at https://symbiux.com with GitHub Pages.
HTML, CSS and vanilla JavaScript.

## Files

```
index.html               page content and meta tags
404.html                 "page not found" page
web-presence/                        Web Presence page
operations-business-system/          Operations Business System page
custom-software-ai/                  Custom Software and AI page
website-design-development/          Website design and development page
mobile-app-development/              Mobile app development page
ai-ads-video-social-media/           AI ads, video and social media page
business-automation-mis-dashboards/  Business automation, MIS and dashboards page
payroll-attendance-software-pune/    Attendance and payroll software page
blog/                                blog list, with one folder for each post
online-store-website-development/    online stores
mock-test-website-development/       mock test websites for coaching classes
website-redesign/                    website redesign
privacy/                             privacy policy
*.html (the other six)               forward the old .html addresses to the folders above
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

## Shared header and footer

Every page carries its own copy of the header and footer: change a link in one, change it in all of them.
