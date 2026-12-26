# 安妮格思台灣網站 (Onyx Taiwan website)

The Taiwan site, hosted on Netlify. Every change pushed to `main` goes live on Netlify automatically.

## Folders

| Path | What's in it |
| --- | --- |
| `site/` | The pages and images. Edit these to change the site. |
| `site/images/` | Photos. `tw-showroom/` holds the Taipei showroom slideshow. |
| `netlify/functions/google-reviews.mjs` | Loads the showroom's Google rating and 5 newest reviews onto the home page. |
| `scripts/build.mjs` | Copies `site/` for Netlify and keeps the site hidden from Google while `NOINDEX` is on. |

## Netlify settings

| Setting | Value |
| --- | --- |
| Build command | `node scripts/build.mjs` (already in `netlify.toml`) |
| Publish directory | `_site` |
| `NOINDEX` | `true` until launch day. Delete it to let Google list the site. |
| `GOOGLE_PLACES_KEY` | A Google Cloud key with "Places API (New)" turned on. Without it, the reviews section stays hidden. |

## Before launch

- [ ] Rename pages to match the current WordPress addresses, or add redirects, so Google rankings carry over
- [ ] Fill in the content from the stakeholder questions (indoor shades, fabrics and colors, lead times, warranty)
- [ ] Add `GOOGLE_PLACES_KEY` in Netlify
- [ ] Delete `NOINDEX` and point onyxshutters.com.tw to Netlify
- [ ] Set up TinaCMS so the team can edit text and photos without code

## Changing the design

Download the code, ask your AI tool to make the change in `site/`, check the Netlify preview, then push to `main`.
