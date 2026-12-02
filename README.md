# A little hope — neighbour card

A phone-friendly animated envelope and personal letter from Malusi Nkosi. Plain HTML, CSS and JavaScript; no build, dependencies, accounts, analytics or backend.

## Publish with GitHub Pages

1. Create a public repository called `a-little-hope`.
2. Upload `index.html`, `style.css`, `script.js`, `icon.svg` and `.nojekyll` to its root.
3. In Settings → Pages, select **Deploy from a branch**, then **main** and **/ (root)**. Save.
4. Wait for the Pages deployment to complete. Share the website URL shown in Settings → Pages (not the repository URL).

For the GitHub account `MalNko`, the expected URL for this repository name is `https://malnko.github.io/a-little-hope/`.

Viewers tap the status link, then tap the envelope to open the animated card. WhatsApp status itself displays a static link preview. The animation plays on the website.

## Edit

Letter content, date, article and WhatsApp links: `index.html`.
Colours and animation: `style.css`.
Open/replay/share behaviour: `script.js`.

The supplied number `+27 082 875 3456` is formatted as `27828753456` for WhatsApp (remove the domestic leading zero after +27).

The address, name and WhatsApp number in this card are visible to anyone who visits the public site or repository, as requested. The letter date remains 14 November 2026.

## Preview locally

From this folder, run `python -m http.server 4173 --bind 127.0.0.1` and open `http://127.0.0.1:4173`.
