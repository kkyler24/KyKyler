# Busy Bee Portfolio

The Busy Bee homepage and project directory form a lightweight static portfolio with shared black, gold and teal styling. No build step or third-party runtime dependencies.

- `index.html`: homepage, navigation, About, featured projects, credentials, contact.
- `projects.html`: project directory; duplicate a card here to add a project.
- `styles.css`: theme variables, layouts, animation, responsive breakpoints.
- `assets/`: WebP artwork for the homepage and project cards; thumbnails are illustrative, not application screenshots.

## Preview

Run `python3 -m http.server 8000` from the repository root, then visit http://localhost:8000.

## GitHub Pages

In Settings → Pages, select Deploy from a branch, master, /(root). The site uses relative paths so it works under the repository URL. Historical source files in src/ are preserved.

## Editing

Each major HTML section and CSS group has comments. The LinkedIn profile URL appears in both HTML pages. Replace project cards as new governance projects become ready. CSS honors reduced-motion preferences.
