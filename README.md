# 安妮格思台灣網站 (Onyx Taiwan website)

The Taiwan site, hosted on Netlify. Every change pushed to `main` goes live on Netlify automatically.

## Folders

| Path | What's in it |
| --- | --- |
| `site/` | The pages and images. Edit these to change the site. |
| `site/images/` | Photos. `tw-showroom/` holds the Taipei showroom slideshow. |
| `site/furnishings/`, `site/life-style/`, `site/children-safty-and-pets/` | The 35 blog articles, moved from WordPress at their original addresses so Google rankings carry over. |
| `site/css/blog.css` | Shared styles for the article pages. |
| `netlify/functions/google-reviews.mjs` | Not used right now. The site shows only the Google rating and a link to Google Maps. |
| `scripts/build.mjs` | Copies `site/` for Netlify and keeps the site hidden from Google while `NOINDEX` is on. |

## Netlify settings

| Setting | Value |
| --- | --- |
| Build command | `node scripts/build.mjs` (already in `netlify.toml`) |
| Publish directory | `_site` |
| `NOINDEX` | `true` until launch day. Delete it to let Google list the site. |

## Before launch

- [ ] Rename pages to match the current WordPress addresses, or add redirects, so Google rankings carry over
- [ ] Fill in the content from the stakeholder questions (indoor shades, fabrics and colors, lead times, warranty)
- [ ] Update the Google rating number (4.9 · 41 則) by hand now and then
- [ ] Delete `NOINDEX` and point onyxshutters.com.tw to Netlify
- [ ] Set up TinaCMS so the team can edit text and photos without code

## Changing the design

Download the code, ask your AI tool to make the change in `site/`, check the Netlify preview, then push to `main`.
