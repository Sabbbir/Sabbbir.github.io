# sabbbir.github.io

Plain static site (no build step). Everything you see is in `content.js`.

## Update the site
- Bio, news, papers, projects, CV: edit `content.js`, then commit and push.
- Add a news item: put a new line at the top of `news`.
- Add a paper link: add `{ label: "arXiv", url: "..." }` to that item's `links` in `work`.
- Use a real figure on a card: put it in assets/ and set `image: "assets/fig.png"` on the item.
- Colors: the two variable blocks at the top of `styles.css` (light and dark).

## Dark mode
Follows the visitor's system setting until they click the sun/moon button; the choice is saved in localStorage.

## Install
Copy everything in this folder into the repo root, replacing the old files.
cv.html and contact.html were removed (CV links straight to the PDF; email is in the sidebar). Delete them from the repo too.
