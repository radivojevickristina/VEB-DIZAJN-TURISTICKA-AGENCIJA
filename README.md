# Around the World: Travel Agency Website

A website for a travel agency, made with HTML, CSS and JavaScript. It has a home page, holiday packages, a page for each destination, a photo gallery and a booking form.

I made it for the Web Design course at the University of Belgrade, School of Electrical Engineering.

<!-- TODO: after you turn on GitHub Pages, add the link here -->

## What the website has

- home, packages, gallery, about us and contact pages
- destination pages: Istanbul, Antalya, Budapest, Prague, Malta, Cyprus, Kranjska Gora, Madonna di Campiglio and others
- a booking form where you choose the destination, dates, room type and transport. The price updates while you choose.
- a "my bookings" page that shows the bookings saved in the browser (`localStorage`)
- switching between Serbian and English
- light and dark theme, which the browser remembers
- a layout that works on phones and on computers (Bootstrap)

There is no server, so bookings are saved only in your browser and are not sent anywhere.

## Technologies

HTML, CSS, Bootstrap, JavaScript

## Project structure

```text
Test/
  index.html          home page
  aranzmani.html      packages and booking form
  nalog.html          saved bookings
  galerija.html       gallery
  onama.html          about us
  kontakt.html        contact
  istanbul.html ...   one page for each destination
  assets/
    css/style.css
    js/skripta.js
    img/
```

## How to run it

The website doesn't need to be installed or built.

**Option 1: open the file**

1. Download the project: on GitHub, click *Code → Download ZIP* and unpack it. If you use git, run `git clone https://github.com/radivojevickristina/VEB-DIZAJN-TURISTICKA-AGENCIJA.git` instead.
2. Open the `Test` folder.
3. Double-click `index.html`. The website opens in your browser.

**Option 2: a local server**

Some browsers limit `localStorage` for files opened directly from disk. If saving bookings doesn't work, start a small local server. In the project folder, run:

```bash
cd Test
python -m http.server 8000
```

Then open **http://localhost:8000**. This needs Python installed.

In VS Code, the *Live Server* extension does the same: right-click `index.html` and choose *Open with Live Server*.

## Author

Kristina Radivojević, https://github.com/radivojevickristina
