# Trisha Chakrabarti · Engineering portfolio

**[Visit the portfolio](https://trisha-professional-portfolio.vercel.app/)** · [View the résumé](resume.pdf) · [GitHub profile](https://github.com/Trisharcc20)

A static site with a filterable project gallery and an on-demand explorer for additional GitHub repositories. The featured projects are bundled with the page, so they stay available even if the GitHub API is rate-limited.

## Preview locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000). No build or package installation is required.

## Edit the site

| File | What to change |
| --- | --- |
| [index.html](index.html) | Introduction, experience, education and contact links |
| [app.js](app.js) | Featured projects, filters, skills, navigation and repository loading |
| [style.css](style.css) | Layout, colours, motion and mobile breakpoints |
| [portrait.webp](portrait.webp) and [resume.pdf](resume.pdf) | Profile photo and downloadable résumé |

The repository explorer fetches public results in pages and skips projects already featured. When adding a card, match its repository name to GitHub so it appears only once.

## Publish and check

Deploy the root folder as a static site with no build command. Check the résumé download, mobile menu, category filters and project links. Load the additional repositories twice to confirm that refreshing replaces the list without duplicating it.
