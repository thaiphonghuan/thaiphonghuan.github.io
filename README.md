# Thai Phong Huan - Portfolio

Static website (HTML + CSS + JS), no build step.

## Structure
- `index.html` - page content
- `assets/css/style.css` - styles (colors are CSS variables at the top: Ink & Coral palette)
- `assets/js/main.js` - figure zoom (lightbox)
- `assets/img/` - avatar and paper figures

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Deploy
Upload the whole folder to GitHub Pages, Netlify, Vercel or Cloudflare Pages.

## Edit
- Add a paper: copy a `<div class="pub">` block in `index.html`.
- Add a figure: put the image in `assets/img/` and add a `<figure class="fig">` block inside the paper.
- Change colors: edit the `:root[data-palette="coral"]` block in `style.css`.
