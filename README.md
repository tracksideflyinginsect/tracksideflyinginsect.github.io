# Christian Schnalzger — homepage and first subpages

Current iteration:
- Smaller ART / LEARN category headlines.
- Books moved to the first position under LERNEN | LEARN.
- The category is labelled LEARN (not LEARNING).
- INTERACT column and newsletter removed.
- Informelle visuelle Exploration moved to second position under ART.
- Contact link centered in the bottom footer drawer.
- No top or bottom hairline rules.
- Gallery subpage uses the three supplied gallery strips in a horizontal, right-scrolling track.
- Books subpage shows the three distinct covers side by side; the alternate cover is excluded.
- The three book entries now include the supplied original German publication details and review excerpts, with their wording and attributions retained.
- Book-order information remains in German and English.

The supplied book text is integrated as provided. The three covers appear in the supplied text's order: *Digitale Spiegelreflex-Fotografie*, *Digitale Fotopraxis*, and *Der perfekte Moment*.


## Gallery maintenance

The gallery now opens as a full-screen overlay from “galerie | gallery” on the homepage. It contains the supplied wide-format illustration photographs.

To change the gallery:
1. Put new wide landscape JPG files in `gallery/images/`.
2. Edit `gallery/images.json` and add each filename as an entry, for example `"images/my-new-photo.jpg"`.
3. Remove filenames from the JSON list to hide images. You can also replace a file while keeping its filename.

The JSON list controls the display order. Images are shown at their natural proportions, scaled to the available screen width. The gallery supports the on-screen arrow, keyboard arrows, Escape, and touch swipes.

Because this is a static website, browsers cannot automatically enumerate the contents of a folder. The JSON file is the simple, portable image list that makes the gallery work reliably on ordinary web hosting.


### Note about opening the site locally

The gallery script now contains its image list directly, so it also works when you open `index.html` from your computer. When you change the gallery, update both `gallery/images.json` and the `images` list near the top of `gallery.js`. This avoids browser restrictions on fetching local JSON files.


## Gallery image replacement

The gallery uses exactly 32 fixed image filenames in `gallery/images/`: `1.jpg` through `32.jpg`. To replace a photograph, overwrite the matching numbered file with a new JPG using exactly the same filename. No JSON or JavaScript editing is needed. Keep images close to a 3:1 landscape ratio for the most consistent presentation; differing resolutions are supported and images are scaled proportionally.

The gallery also displays the line “schreib mir für hochwertige kunstdrucke | contact me for fine art prints” beneath the photograph, styled to match the copyright line.
