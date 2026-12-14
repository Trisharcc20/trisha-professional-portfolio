# Trisha Chakrabarti — Engineering Portfolio

A responsive static HTML/CSS/JavaScript site with no build step, dependencies, API keys, or required backend.

## Preview locally
Extract the ZIP, open `index.html` in Chrome, or use VS Code Live Server. For a local HTTP server, open a terminal in the folder and run `python -m http.server 8000`, then visit http://localhost:8000.

## Deploy on Vercel
1. Open https://vercel.com/drop (sign in if required) and upload the ZIP, or upload the extracted folder containing `index.html` at its root.
2. If using GitHub for continuous deployment, create a new repository at https://github.com/new and upload the extracted files and `assets` folder at the repository root. Import it at https://vercel.com/new.
3. Use Framework Preset: Other. No build or install command is required. Leave output directory at its default (root for this static site). Deploy.
4. Open the deployment URL and test the navigation, résumé, email and project links. Vercel provides the public URL; choose a project name or add a domain as desired.

## Update the content
- `index.html`: profile, about, experience, education, certifications, leadership and contact.
- `app.js`: featured projects, repository URLs, icons, skills and interaction logic.
- `style.css`: navy/blue glassmorphism visual design, responsive layout and motion.
- `assets/portrait.webp`: optimized supplied portrait.
- `assets/resume.pdf`: the original supplied two-page résumé, including its contact details and hyperlinks.

The featured projects reproduce the eight resume entries; the ISRO card links to the GitHub profile as in the resume. The additional repository explorer fetches public repositories via GitHub's unauthenticated API when requested; it can be rate limited or blocked and has a profile-link fallback. The project graphics are original symbolic icons, not official brand logos or app screenshots. Contact uses email links (no backend or contact database). No analytics or tracking scripts are included.

Privacy: the resume PDF includes a phone number. If you do not want your number publicly downloadable, replace `assets/resume.pdf` with a public-safe version before deploying. No phone number is displayed on the web page itself.
