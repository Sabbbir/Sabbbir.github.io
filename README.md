# sabbbir.github.io

Plain static site (no build step). Everything you see is in `content.js`.

## Update the site
- Bio, news, papers, projects, CV: edit `content.js`, then commit and push.
- Add a news item: put a new line at the top of `news`.
- Link a title: set `url` on that item in `work` or `projects` (leave "" for no link).
- Use a real figure on a card: put it in assets/ and set `image: "assets/fig.png"` on the item.
- Colors: the two variable blocks at the top of `styles.css` (light and dark).

## Dark mode
Follows the visitor's system setting until they click the sun/moon button; the choice is saved in localStorage.

## Install
Copy everything in this folder into the repo root, replacing the old files.
cv.html was removed (the CV menu item opens the PDF). contact.html has the email form (Formspree).

## ~/likes (the fun side)
`likes/` is a separate mini-site (ESP32, Linux, Fedora, CLI) with its own look. It's reached only through the small `>_` button in the masthead, not the main nav.
- Page list, colors and one-line tags: `LIKES` at the top of `likes/likes.js`.
- Page text lives in each `likes/*.html`; the terminal's commands and files are in `cli.html` (`C` and `FILES`).
- Styles: `likes/likes.css`.
