# Zaytoonah Stickers — standalone portfolio demo

**Double-click `index.html` in Windows File Explorer.** The store runs immediately in a current browser. No installation, build command, .NET runtime, Node.js, local server, API or database is required.

This directory is the complete ready-to-upload website:

```text
index.html
styles.css
app.js
assets/
.nojekyll
README.md
```

## Design and assets

The demo preserves Zaytoonah's green palette, original logo, local Cairo typography and font weights, home hero composition, category photography, product artwork, rounded cards, responsive product grids, product detail layout, cart drawer, checkout and account/order layouts. Original product/detail/cart/account/header CSS rules are reused as plain CSS. Native HTML controls and JavaScript replace the former component runtime. All images and fonts are local, and the Cairo font license is in `assets/fonts/OFL.txt`.

There is no Blazor, WebAssembly, component framework, module loader, CDN, external font request, dependency bundle or service worker. All fictional data and translations are embedded in `app.js`; the site does not request local JSON or use `fetch()`.

## Screens and interactions

- **Home:** original hero, three features, four collections, four featured stickers, reviews and working add-to-cart actions.
- **Categories and catalog:** four collections and 24 existing products with prices, stock, descriptions and original illustrations. Search English or Arabic names/descriptions and combine it with category filtering. Clear filters restores the full catalog.
- **Product details:** large product image, stock, quantity controls, related products, Add to Cart and Buy Now. Quantity cannot exceed available stock.
- **Cart:** starts with five items across three products, totaling 7.75 JOD. Add, increase, decrease, remove and review totals. The cart remains available through the original floating button.
- **Bundle discounts:** Game On Pack is 3.00 JOD instead of 3.75 JOD, and Good Days Duo is 2.00 JOD instead of 2.50 JOD: both retain their 20% savings in the existing product descriptions and reduced prices.
- **Checkout:** fictional delivery information is prefilled and editable. Required fields are validated; placing an order creates an in-memory order, reduces local stock and empties the cart. No payment is collected and no real purchase is made.
- **Profile and orders:** fictional Lina Haddad account, two seeded orders and any orders placed in the current tab. Details preserve the products, quantities, price, total, delivery information and status recorded at purchase.
- **Language and appearance:** Arabic/RTL and English/LTR across all pages, product text, controls and dialogs; original light and dark palettes. Changes remain intact during navigation.
- **Keyboard and mobile:** native dialog focus containment, Escape to close, labeled controls, responsive stacking and the original small-screen full-width cart.

All business state exists only in memory in the current tab. Reloading or **Reset demo** restores the sample products, stock, cart and orders. A reload also restores the original Arabic/light defaults. No credentials, delivery data, purchases or preferences are uploaded or written to browser storage. The demo remains usable when browser storage is blocked.

## GitHub Pages and navigation

Upload the **contents of this directory** together, including `assets/` and `.nojekyll`. No build step or path configuration is needed. The same files work at a repository subpath such as `https://example.github.io/ZaytoonahStickers/` and directly through `file://`.

Navigation uses relative fragments on the existing entry file: `index.html#home`, `#categories`, `#stickers`, `#stickers?categoryId=3`, `#sticker/13`, `#cart`, `#checkout` and `#profile`. Deep links, reloads, and browser Back/Forward therefore need no server routing or rewrite rules. Keep the asset directory beside the entry file.

Nothing has been deployed. The original production application was not modified by this replacement. The previous WebAssembly output has been replaced in this upload directory; its archive is outside this directory and should not be uploaded.

## Verification

Development-only Playwright tools, two visual review captures and a JSON report are in `../web-demo-tests/`, outside this deployable directory. Node and Playwright are needed only to rerun those optional tests, never to open or host the website.

The test runner checks direct `file://` execution and HTTP under `/portfolio/ZaytoonahStickers/`, each at desktop and mobile sizes. It covers both languages, RTL/LTR, dark/light, navigation/history/reload, product images, search and filters, quantities and totals, both bundle discounts, Buy Now, validation, local checkout, and historical/new order details. External requests, HTTP business operations and browser storage are blocked during the runs; browser and console errors are checked.
