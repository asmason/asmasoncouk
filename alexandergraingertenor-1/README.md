# Alexander Grainger — Tenor (static website)

Plain HTML5 + Bootstrap 5.3.9 (CDN). No build step: upload the folder to any static host
(GitHub Pages, Netlify, Cloudflare Pages, or ordinary web hosting).

## Pages
| File | Content |
|---|---|
| index.html | Hero image, news list, current roles |
| tenor.html | Upcoming / past performances (copy an `<article class="event">` block to add one) |
| media.html | YouTube embeds + photo gallery with lightbox (instructions in HTML comments) |
| biography.html | Portrait, biography, repertoire |
| teaching.html | Singing lessons, ABRSM grades & diplomas, fees, FAQ |
| contact.html | Contact form (Web3Forms) |

Placeholder text is in [square brackets]; search for `[` and `TODO` to find everything to fill in.
The menu and footer are repeated in each page, so edit all six if you change them.

## Images to add
- `images/hero.jpg`: home page hero, landscape, about 2400×1400 px (until it's added, the wood tone shows)
- `images/portrait.jpg`: biography portrait, 4:5 ratio; then update the `src` in biography.html
- `images/events/*.jpg`: 4:3 thumbnails for each event
- `images/gallery/*.jpg`: photographs; update `href` and `src` in media.html
Compress photos (e.g. squoosh.app) to keep pages fast.

## Contact form setup (free)
1. Visit https://web3forms.com and enter the email address that should receive messages.
2. Copy the access key they email you into `contact.html`, replacing `YOUR_ACCESS_KEY_HERE`.
Free plan: 250 submissions/month. A hidden honeypot field filters basic spam.

## Social links
Replace the `#` links for YouTube/Instagram in the footer of each page.
