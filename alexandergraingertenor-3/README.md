# Alexander Grainger — Tenor (static website)

Plain HTML5 + Bootstrap 5.3.9 (CDN). No build step: upload the folder to any static host
(GitHub Pages, Netlify, Cloudflare Pages, or ordinary web hosting).

## Pages
| File | Content |
|---|---|
| index.html | Split hero (text + photo), upcoming highlights, news, current roles, press quote |
| tenor.html | Schedule: upcoming rows with date blocks (copy an `<article class="schedule-row">`), past performances as cards |
| media.html | Featured + secondary YouTube videos, staggered photo gallery with lightbox |
| biography.html | Banner photo, biography, sidebar with portrait, repertoire and press downloads |
| teaching.html | Lessons, ABRSM pathway (grades → diplomas), fees table, FAQ |
| contact.html | Details panel + contact form (Web3Forms) |

Placeholder text is in [square brackets]; search for `[` and `TODO` to find everything to fill in.
The menu and footer are repeated in each page, so edit all six if you change them.

## Images to add
- `images/hero.jpg`: home page hero (right half), ~1600px wide (shown in black & white)
- `images/portrait.jpg`: biography sidebar portrait, 4:5 ratio; then update the `src` in biography.html
- `images/events/*.jpg`: 4:3 thumbnails for each event
- `images/gallery/*.jpg`: photographs of any shape; update `href` and `src` in media.html
Compress photos (e.g. squoosh.app) to keep pages fast.

## Contact form setup (free)
1. Visit https://web3forms.com and enter the email address that should receive messages.
2. Copy the access key they email you into `contact.html`, replacing `YOUR_ACCESS_KEY_HERE`.
Free plan: 250 submissions/month. A hidden honeypot field filters basic spam.

## Social links
Replace the `#` links for YouTube/Instagram in the footer of each page.

## Design notes
Black and ivory with a deep red accent (`--ag-accent` in css/style.css, with `--ag-accent-dark` and `--ag-accent-light` for hover and dark backgrounds; change them there to re-colour the whole site).
Photos are shown in black and white and turn to colour on hover. Until real photos are added, plain dark placeholders show.
