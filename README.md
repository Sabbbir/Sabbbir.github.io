# sabbbir.github.io

Plain static site (no build step). Everything you see is in `content.js`.

## Update the site
- Bio, news, papers, projects, CV: edit `content.js`, then commit and push.
- Add a news item: put a new line at the top of `news`.
- Add a paper link: add `{ label: "arXiv", url: "..." }` to that paper's `links`.
- Colors: the two variable blocks at the top of `styles.css` (light and dark).

## Dark mode
Follows the visitor's system setting until they click the sun/moon button; the choice is saved in localStorage.

## Install
Copy everything in this folder into the repo root, replacing the old files.
The old FIX-*.md, DEPLOY-git-commands.md and generate-favicon.py are no longer needed and can be deleted.
