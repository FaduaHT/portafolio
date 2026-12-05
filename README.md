![fadouahathouti.es](assets/banner.png)

# fadouahathouti.es

My personal portfolio as a full stack developer. It's handmade with plain HTML, CSS and JavaScript, with no frameworks and no build step, and it's available in Spanish and English.

**Live site:** [fadouahathouti.es](https://fadouahathouti.es) · English version: [fadouahathouti.es/?lang=en](https://fadouahathouti.es/?lang=en)

## Features

- **Retro pixel-floral design:** old-school desktop windows, pixel art flowers drawn cell by cell with JavaScript, and a burgundy and pink palette.
- **Spanish / English switch:** every text lives in a JSON file per language. The site remembers the visitor's choice, follows the browser language the first time, and accepts `?lang=en` in the URL.
- **CV in both languages:** the "Download CV" button serves the Spanish or English PDF depending on the active language.
- **Active menu on scroll** with `IntersectionObserver`.
- **Responsive and accessible:** works on mobile, has a skip link, ARIA labels and respects `prefers-reduced-motion`.

## Tech stack

| Part | Technology |
|------|------------|
| Structure | HTML5 |
| Styles | CSS (custom properties, grid, flexbox) |
| Behaviour | Vanilla JavaScript (`fetch`, `IntersectionObserver`, `localStorage`) |
| Fonts | Playfair Display, Pixelify Sans and Space Grotesk (Google Fonts) |
| Hosting | GitHub Pages with a custom domain |

## Project structure

```
.
├── index.html                  # Content and structure (Spanish by default)
├── style.css                   # Styles
├── script.js                   # Active menu, pixel flowers and language switch
├── i18n/
│   ├── es.json                 # Spanish texts
│   └── en.json                 # English texts
├── assets/                     # Profile photo and images
├── CV_Fadoua_Hathouti.pdf      # CV in Spanish
├── CV_Fadoua_Hathouti-en.pdf   # CV in English
└── CNAME                       # Custom domain for GitHub Pages
```

## How the translation works

Each translatable element has a `data-i18n` attribute with a key:

```html
<p data-i18n="hero.lead">Desarrolladora full stack con .NET y Angular…</p>
```

When the visitor switches language, `script.js` loads `i18n/en.json` (or `es.json`) and replaces the content of every element with the value of its key. Attributes are translated the same way with `data-i18n-alt`, `data-i18n-aria-label` and `data-i18n-href`. That's how the CV button points to a different PDF in each language.

To change a text, edit it in both JSON files.

## Run it locally

The language files are loaded with `fetch`, so the page needs a local server. Opening `index.html` with a double click won't load the translations.

- **VS Code:** right-click `index.html` → *Open with Live Server*.
- **Python:** run `python -m http.server` in the project folder and open `http://localhost:8000`.

## Deployment

The site is deployed with GitHub Pages from the `main` branch (root folder). The domain is set in the `CNAME` file and in the DNS settings of the domain provider, with HTTPS enforced.

Workflow: new branch → commit → push → pull request → merge into `main`. GitHub Pages publishes the changes in a couple of minutes.

## Contact

- Email: hathoutifadoua@gmail.com
- LinkedIn: [linkedin.com/in/fadouahathouti](https://www.linkedin.com/in/fadouahathouti/)
- GitHub: [@FaduaHT](https://github.com/FaduaHT)
