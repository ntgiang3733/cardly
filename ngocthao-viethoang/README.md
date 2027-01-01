# Wedding card

Static wedding invitation. No build step and no dependencies: open `index.html` in a browser.

## Where to change things

| To change | Edit |
| --- | --- |
| Headings, invitation text, timeline, addresses | `index.html` |
| Ceremony time, map places, gallery, Google Sheet URL, music | `js/config.js` |
| Colours, fonts, card width | variables at the top of `css/base.css` |
| Buttons, forms, carousel, section titles | `css/components.css` |
| Opening screen | text in `index.html`, gradient in `css/base.css`, timing in `js/opening.js` |
| The look of one section | its block in `css/sections.css` |

When the date changes, update `ceremonyAt` and `holidays` in `js/config.js`, and the written dates in
`index.html` (search for `2027`, `17TH`, `17th`, `10:30`, `16:30` and `Bính Ngọ`). When a venue changes, also
update `places` in `js/config.js`, which drives the maps.

Entries marked `TODO` in `js/config.js` are still placeholders.

## Two cards

`ngocthao-viethoang` is the bride's family card, `viethoang-ngocthao` the groom's. They are separate copies:
a change to shared code or styles has to be made in both.

## Personal links

`get-links/` makes a link per guest (`?to=<name>`) and keeps the list in that browser's localStorage.
`js/guest.js` shows the name on the card. Do not add `og:url` or a canonical link: chat apps would drop `?to=`.

## RSVP and guestbook

Both forms write to a Google Sheet, and the guestbook lists the wishes found there.
Set it up with `google-sheet/README.md`, then fill in `sheetEndpoint` in `js/config.js`.

## Loaded from the internet

Web fonts, the Google Maps embeds and the snow video (still hosted by theirmood.com).
