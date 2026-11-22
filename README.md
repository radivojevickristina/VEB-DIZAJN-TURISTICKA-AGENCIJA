# Around the World — Travel Agency Website

A multi-page travel agency website created as an academic web design project. Visitors can explore travel destinations, browse holiday packages, view photo galleries, and interact with client-side booking features.

## Tech stack

- **HTML5** — semantic page structure
- **CSS3** — layout, styling, and responsive presentation
- **JavaScript** — interactions, form behavior, and browser-based state
- **localStorage** — saving selected user preferences and booking-related information locally

## Features

- Homepage introducing the travel agency
- Travel packages and destination-specific pages
- Destinations including Istanbul, Antalya, Budapest, Prague, Malta, Cyprus, Kranjska Gora, and Madonna di Campiglio
- Photo gallery, About Us, and Contact pages
- Booking interface with destination, date, room type, transport, and price-related selections
- Booking/account page for reviewing locally stored information
- Serbian and English page text/translation logic
- Saved appearance/theme preferences

## Repository structure

```text
Test/
├── index.html          # Homepage
├── aranzmani.html      # Packages and booking form
├── galerija.html       # Gallery
├── nalog.html          # Booking/account view
├── kontakt.html        # Contact
├── onama.html          # About us
├── istanbul.html       # Destination pages
├── antalija.html
├── budimpesta.html
├── ...
└── assets/
    ├── css/style.css
    ├── js/skripta.js
    └── img/             # Destination and layout images
```

## Run locally

This is a static frontend project; no server-side framework or database setup is included.

1. Download or clone the repository.
2. Open `Test/index.html` in a modern web browser.
3. Alternatively, start a local development server from the `Test` folder:

```bash
cd Test
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## How the booking demo works

JavaScript manages the booking form selections and browser-side information. **This is a client-side demonstration, not a live reservation service**: the archive does not contain a backend API, payment gateway, or database-driven reservation system. Browser storage is not suitable for storing sensitive personal or payment information.

## Notes

The project demonstrates multi-page navigation, responsive web design, interactive forms, JavaScript DOM manipulation, and browser storage. Before publishing, verify the rights to included destination photographs and optimize large image files for faster loading.
