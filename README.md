# Nguyễn Trần Minh Huy — Portfolio

Personal portfolio and project archive (analytics engineering).

## Add a project

1. Put a screenshot in `images/` (optional).
2. Open `projects.js`, copy the template at the bottom into the `PROJECTS` list and fill it in.
3. `type` decides the filter and colour: `pipeline`, `modeling`, `analysis` or `bi`.

No HTML to edit: both pages read this list.

- **Home (`index.html`)** shows a selection of up to 6 projects (`HOME_LIMIT`): the ones marked
  `featured: true`, or the first 6 in the list if none are marked. Put newest projects first.
  With 4 or more, the cards scroll past in an endless loop (paused on hover, with a Pause button);
  fewer are shown as a grid. Tune `MARQUEE_MIN` / `PX_PER_SECOND` in `assets/site.js`.
- **All projects (`projects.html`)** lists every project in a grid with search and type filters.
  The filter and search are kept in the URL, e.g. `projects.html?type=bi&q=sql`, so a filtered view can be shared.

To preview with more projects, add `?demo` (or `?demo=30`) to either page's URL.
Sample cards are only added in that mode.

## Files

- `index.html` — home page; `projects.html` — project archive
- `assets/site.css` — all styles; `assets/site.js` — all behaviour and the icon sprite
- `projects.js` — the project list

## Contact form

Messages from the contact form are sent to `CONTACT_EMAIL` (top of `assets/site.js`)
through [FormSubmit](https://formsubmit.co). The first message triggers a one-time activation email
from FormSubmit to that inbox — click **Activate Form** in it, and every later message is delivered.

## Edit the toolkit

The toolkit comes from the `TOOLS` list in `assets/site.js` (`[name, file]` pairs, two rows).
Logos live in `images/tools/` as SVG files; add a new `.svg` there and reference its file name.
All logos are shown at once; the Play button sets them scrolling.
