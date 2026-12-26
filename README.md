# Game corner

Simple touch-screen games for a preschooler. Plain HTML, no build step.

- `index.html`: the home page listing the games (edit the `GAMES` list to add one)
- `games/<name>/index.html`: one folder per game
  - `trace`: trace lines, shapes, numbers and letters
  - `picnic`: count, add, take away, share, and cut food into fractions
- `assets/kid-guard.js`: include in every page; blocks pinch/double-tap zoom and resets the page when fingers lift (`data-lock` on `<html>` for pages that never scroll)
- `sw.js`: offline support (add each new game's page to its `CORE` list)
- `manifest.webmanifest` + `icons/`: lets it be added to a tablet's home screen as an app

Hosted with GitHub Pages: every push to `main` updates the site.
