# Nguyễn Trần Minh Huy — Portfolio

Personal portfolio and project archive (analytics engineering).

## Add a project

1. Put a screenshot in `images/` (optional).
2. Open `projects.js`, copy the template at the bottom into the `PROJECTS` list and fill it in.
3. `type` decides the filter and colour: `pipeline`, `modeling`, `analysis` or `bi`.

The page renders, filters and searches the list automatically — no HTML to edit.

With 4 or more projects the cards scroll past in an endless loop (paused on hover, with a Pause button).
Fewer than 4 are shown as a grid. Change `MARQUEE_MIN` / `PX_PER_SECOND` in `index.html` to tune it.

To preview the layout with more projects, open the page with `?demo` (or `?demo=8`) at the end of the URL.
Sample cards are only added in that mode.

## Contact form

Messages from the contact form are sent to `CONTACT_EMAIL` (top of the `<script>` in `index.html`)
through [FormSubmit](https://formsubmit.co). The first message triggers a one-time activation email
from FormSubmit to that inbox — click **Activate Form** in it, and every later message is delivered.

## Edit the toolkit

The logo rows come from the `TOOLS` list in `index.html` (`[name, file]` pairs, two rows).
Logos live in `images/tools/` as SVG files; add a new `.svg` there and reference its file name.
