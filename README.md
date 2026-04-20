# Harbor & Ash — Website

**7-page restaurant website with real photography. Drag, drop, done.**

---

## Deploy to GitHub Pages (no terminal needed)

1. Go to [github.com](https://github.com) → create a new repository
2. Click **"uploading an existing file"**
3. Drag **all files from this folder** into the upload area → click **Commit changes**
4. Go to **Settings → Pages** → set Branch to `main` → click **Save**
5. Live at: `https://YOUR-USERNAME.github.io/REPO-NAME/`

---

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About |
| `menu.html` | Menu — tabbed Dinner / Tasting / Brunch / Sides |
| `bar.html` | Bar & Drinks |
| `private.html` | Private Dining |
| `reservations.html` | Reservations |
| `contact.html` | Location & Contact |
| `style.css` | Shared design system |
| `main.js` | Nav, mobile menu, scroll effects, forms |
| `.nojekyll` | Required for GitHub Pages to serve plain HTML |

---

## Images

All images load from **Unsplash CDN** — no files to upload or manage. They are free, high-resolution, and licensed for commercial use. An internet connection is required for visitors to see them.

If you want to replace any image with your own photography, find the `<img src="https://images.unsplash.com/...">` tag in the relevant HTML file and replace the URL with your own image path or URL.

---

## Before going live — replace these placeholders

| What | Where to search | Replace with |
|---|---|---|
| Phone | `(555) 842-1190` in all files | Real phone number |
| Address | `12 Harbor View Drive` | Real address |
| Email | `harborandash.com` | Real email domain |
| Hours | `reservations.html`, `contact.html` footer | Real hours |

---

## Making forms send emails

The forms currently show a success message but don't send data.
To make them live using [Formspree](https://formspree.io) (free):

1. Sign up at formspree.io and create a form
2. In `reservations.html`, change `<form id="resForm" data-v>` to `<form action="https://formspree.io/f/YOUR_ID" method="POST">`
3. Delete the custom submit script at the bottom of that file
4. Do the same for `contact.html` (`id="contactForm"`)

---

## Editing colors

All colors are CSS variables in `style.css` under `:root {}` at the top of the file.
