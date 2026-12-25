# Trisha Chakrabarti · Engineering portfolio

[Visit the portfolio](https://trisha-professional-portfolio.vercel.app/) · [Download the résumé](resume.pdf) · [GitHub profile](https://github.com/Trisharcc20)

A personal portfolio for my work in machine learning, computer vision and backend engineering. The project gallery opens with Verdant, CarbonX, credit card fraud detection and waste classification. Each project has a short technical overview and a source link where the code is public.

## Run locally

From the repository root, run `python -m http.server 8000` and visit [localhost:8000](http://localhost:8000). The site uses plain HTML, CSS and JavaScript. No build step or API key is required.

## How the animation works

[particles.js](particles.js) draws the background on a canvas. Each particle has a position in a wave, a sphere and other patterns. The scroll position controls how far each point moves between those shapes. Pointer movement displaces nearby points, which ease back into place as the pointer moves away.

The animation starts paused for visitors who prefer reduced motion. The home screen also has a pause control and a light/dark theme switch.

## Update the site

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Introduction, skills, experience, education and contact links |
| [app.js](app.js) | Projects, filters, detail dialogs, navigation and GitHub repository discovery |
| [style.css](style.css) | Themes, glass panels and responsive layouts |
| [portrait.webp](portrait.webp) and [resume.pdf](resume.pdf) | Profile photo and downloadable résumé |
| [OFL.txt](OFL.txt) | License for the bundled Manrope fonts |

The featured projects are stored locally. Expanding the GitHub explorer requests additional public repositories, with a local list available if GitHub cannot be reached.

## Deployment

Vercel serves the static files from the repository root. After a deployment, check the résumé download, navigation on a phone, project filters, source links and motion controls.
