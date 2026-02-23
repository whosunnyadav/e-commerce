# Two-Wheeler Spare Parts E-Commerce (Frontend Only)

A frontend-only e-commerce site for **two-wheeler spare parts in India**, built with **HTML, CSS, and vanilla JavaScript**. No frameworks, no backend, no database—everything is simulated with `localStorage`.

## How to run

1. Open `index.html` in a browser (double-click or use **File → Open**).
2. Or serve the folder with any static server, e.g.:
   - `npx serve .`
   - `python -m http.server 8000`

## Pages

| Page        | File          | Description                                      |
|------------|---------------|--------------------------------------------------|
| Home       | `index.html`  | Hero, featured products, footer                  |
| Login      | `login.html`  | Email + password; redirects to home on success   |
| Sign up    | `signup.html` | Name, email, password; stores user in localStorage |
| Products   | `products.html` | All parts, search, category filter, add to cart |
| Cart       | `cart.html`   | Items, quantity, remove, total (persisted)       |

## Features

- **Products**: Indian two-wheeler parts (brake pads, engine oil, clutch, mirrors, chains, filters, etc.) with ₹ pricing and star ratings.
- **Cart**: Add/remove/update quantity; total in ₹; cart persisted in `localStorage`.
- **Auth**: Sign up stores `{ name, email, password }` in `localStorage`; login checks email/password and redirects to home.
- **Search & filter**: Products page has search box and category dropdown.
- **Toast notifications**: Shown on add to cart and cart updates.
- **Responsive**: Flex/Grid layout, mobile-friendly.

## File structure

```
├── index.html
├── login.html
├── signup.html
├── products.html
├── cart.html
├── style.css
├── script.js
└── README.md
```

## Constraints (as required)

- No React, Bootstrap, Tailwind, or external libraries.
- No backend or API calls.
- All data and “login” simulated with JavaScript and `localStorage`.
