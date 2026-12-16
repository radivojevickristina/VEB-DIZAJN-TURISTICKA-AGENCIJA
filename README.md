# 🌍 Around the World — Travel Agency Website

A multi-page, responsive travel agency website built with plain **HTML, CSS, and JavaScript**. Visitors can explore destinations, browse holiday packages, view photo galleries, and try a client-side booking form.

Built for the *Web Design* course at the University of Belgrade, School of Electrical Engineering.

<!-- TODO: after enabling GitHub Pages, add: **Live site:** https://radivojevickristina.github.io/VEB-DIZAJN-TURISTICKA-AGENCIJA/Test/ -->

## Features

- Homepage, packages, gallery, about us, and contact pages
- Destination pages: Istanbul, Antalya, Budapest, Prague, Malta, Cyprus, Kranjska Gora, Madonna di Campiglio, and more
- Booking form with destination, dates, room type, and transport. The price is calculated as you choose.
- "My bookings" page that reads data saved in `localStorage`
- Serbian / English language switch
- Light and dark theme, remembered between visits
- Responsive layout for mobile and desktop

## Tech stack

HTML5 · CSS3 · Bootstrap · JavaScript (DOM manipulation, `localStorage`)

## Structure

```text
Test/
├── index.html          # Homepage
├── aranzmani.html      # Packages and booking form
├── nalog.html          # Saved bookings
├── galerija.html       # Gallery
├── onama.html          # About us
├── kontakt.html        # Contact
├── <destination>.html  # Destination pages
└── assets/
    ├── css/style.css
    ├── js/skripta.js
    └── img/
```

## Running locally

No build step is needed. Open `Test/index.html` in a browser, or start a local server:

```bash
cd Test
python -m http.server 8000     # http://localhost:8000
```

> This is a front-end demo. Bookings are stored only in your browser; nothing is sent to a server.

## Author

**Kristina Radivojević** · [GitHub](https://github.com/radivojevickristina)
