# Grace Way Stores

Plain HTML/CSS/JS — no build step, no npm install required.

## Run it

Open a terminal in this folder and start any static server:

```
npx serve .
```
or, if you have Python installed:
```
python3 -m http.server 5500
```

Then open the printed address (e.g. `http://localhost:5500`) in your browser.

In VS Code you can also right-click `index.html` → **Open with Live Server** if you have that extension installed.

## Files

- `index.html` — page structure
- `style.css` — all styling and design tokens (colours/fonts at the top)
- `products.js` — your product catalogue (edit this to add/remove/change items)
- `script.js` — renders products, handles filtering and the WhatsApp "Buy now" links

## Adding a product

Open `products.js` and copy an existing entry inside the matching category, e.g.:

```js
{
  id: "pf-07",
  name: "Amber Wood Parfum",
  category: "Perfumes & Colognes", // must match an existing category exactly
  price: 39000,
  note: "50ml · amber & cedar",
  tone: "amber",   // amber | sand | forest | clay
  icon: "bottle",  // bottle | jar | shoe | bag
},
```

Save the file and refresh the page.

## WhatsApp number

Set once at the top of `script.js`:

```js
const WHATSAPP_NUMBER = "2349116249020";
```

Every "Buy now" button opens WhatsApp to this number with a message pre-filled with that exact product's name and price.

## Product photos

Each product in `products.js` has an `image` field pointing to a real stock photo (free-to-use, from Pexels), so the store isn't blank while you build. Swap any of them for your actual product photo:

1. Drop your photo into the `images/` folder.
2. In `products.js`, change that product's `image` value to `"images/yourfile.jpg"`.

That's it — no other file needs to change.

## Colour theme

Tokens are at the top of `style.css` under `:root`. Change `--red` to retheme every button/accent in one place; `--bg`/`--paper`/`--panel` control the dark background layers.
