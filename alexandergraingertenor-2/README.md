# Alexander Grainger — Tenor (single-page website)

One page of plain HTML, CSS and a little JavaScript. No framework and no build step: upload the folder to any static host
(GitHub Pages, Netlify, Cloudflare Pages, or ordinary web hosting).

## Sections (all in index.html)
| Section | Content |
|---|---|
| Hero | Full-width photo with name and strapline |
| Tenor | Short biography and engagements |
| Performances | Photo alongside the upcoming dates (copy an `<li class="date-row">` to add one) |
| Teacher | Singing lessons, ABRSM grades & diplomas, button that preselects "Singing lessons" in the form |
| Media | YouTube video and a six-photo gallery with lightbox |
| Contact | Contact form (Web3Forms) |

Placeholder text is in [square brackets]; search for `[` and `TODO` to find everything to fill in.

## Images to add
Placeholders are SVG files; replace each with a photo and update the `src` (and `href` for the gallery) in index.html.
- `images/hero.svg` → e.g. `images/hero.jpg`: landscape, ~2400×1400 px. The text sits bottom-left, so leave space there.
- `images/performance.svg` → portrait photo, 4:5 ratio, e.g. 800×1000 px
- `images/gallery/photo-1.svg` … `photo-6.svg` → photographs of any shape; they are shown as squares and open full size in the lightbox
Compress photos (e.g. squoosh.app) to keep the page fast.

## YouTube
Replace the placeholder link in the Media section with the `<iframe>` shown in the HTML comment above it,
and set the "More on YouTube" link to the channel URL.

## Contact form setup (free)
1. Visit https://web3forms.com and enter the email address that should receive messages.
2. Copy the access key they email you into index.html, replacing `YOUR_ACCESS_KEY_HERE`.
Free plan: 250 submissions/month. A hidden honeypot field filters basic spam.

## Social links
Replace the `#` links for YouTube/Instagram in the footer.

## Design notes
Warm paper, dark ink and a deep blue accent (`--sp-accent` in css/style.css; change it there to re-colour the whole site).
Fonts: Newsreader (headings) and Inter (text), from Google Fonts.
