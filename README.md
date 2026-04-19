# Harbor & Ash — Website

**7-page restaurant website. Drag, drop, done.**

---

## How to publish on GitHub Pages

1. Go to [github.com](https://github.com) and create a new repository  
   *(Name it anything — e.g. `harbor-ash-website`)*

2. Click **"uploading an existing file"** on the new repo page

3. Drag all files from this folder into the upload area and click **Commit changes**

4. Go to **Settings → Pages**

5. Under **Branch**, select `main` and click **Save**

6. Your site will be live at:  
   `https://YOUR-USERNAME.github.io/harbor-ash-website/`

That's it. No terminal, no build step, no plugins.

---

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About |
| `menu.html` | Menu (tabbed: Dinner / Tasting / Brunch / Sides) |
| `bar.html` | Bar & Drinks |
| `private.html` | Private Dining |
| `reservations.html` | Reservations |
| `contact.html` | Location & Contact |
| `style.css` | All shared styles |
| `main.js` | Nav, mobile menu, scroll effects, forms |

---

## Things to replace before going live

- **Phone number:** Search `555-842-1190` across all files → replace with real number
- **Address:** Search `12 Harbor View Drive` → replace with real address
- **Email:** Search `harborandash.com` → replace with real email domain
- **Forms:** The reservation and contact forms show a success message on submit but don't send data yet. To make them send emails, sign up at [formspree.io](https://formspree.io), get a form ID, and replace the `<form>` tag's action with `https://formspree.io/f/YOUR_ID` on `reservations.html` and `contact.html`
- **Photos:** Replace the emoji visuals with real `<img>` tags pointing to your photos

---

## Editing content

All content is plain HTML — open any file in a text editor (Notepad, TextEdit, VS Code) and edit directly.

- Menu prices are in `menu.html` — look for `.item-price`
- Hours are in `reservations.html` and `contact.html`
- Colors are CSS variables at the top of `style.css` under `:root {}`
