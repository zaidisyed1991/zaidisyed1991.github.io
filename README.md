# zaidisyed1991.github.io

Personal site, hosted on GitHub Pages. Plain HTML/CSS/JS, no build step.

| To change… | Edit |
|---|---|
| Bio, experience, publications, education, leadership, skills | `data.js` |
| TACTIC / SMART-MASIA write-ups | `research/tactic.html`, `research/smart-masia.html` |
| CV | replace `Syed_Zaidi_CV.pdf` (keep the filename) |
| Photo | replace `images/profile.jpg` |
| Colors / layout | `style.css` (variables at the top) |

Preview locally: `python3 -m http.server 8000` then open http://localhost:8000
Publish: `git add -A && git commit -m "Update" && git push` (live in ~1 minute).

## Saved design: hero redesign (a55e8e0)
A banner + circular-photo + icon-row hero (modeled on afloresv.com) is saved as tag
`hero-redesign-a55e8e0` and branch `hero-redesign`. The live site currently uses the earlier hero.
To restore it: `git checkout hero-redesign-a55e8e0 -- . && git commit -am "Restore hero redesign" && git push`
