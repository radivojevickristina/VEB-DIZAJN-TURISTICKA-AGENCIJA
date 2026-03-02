

document.addEventListener("DOMContentLoaded", () => {
  const srNazivi = {
    malta: "Malta",
    kipar: "Kipar",
    prag: "Prag",
    istanbul: "Istanbul",
    budimpesta: "Budimpešta",
    antalija: "Antalija",
    madonna: "Madonna di Campiglio",
    kranjska: "Kranjska Gora",
    stara: "Stara Planina"
  };

  const enNazivi = {
    malta: "Malta",
    kipar: "Cyprus",
    prag: "Prague",
    istanbul: "Istanbul",
    budimpesta: "Budapest",
    antalija: "Antalya",
    madonna: "Madonna di Campiglio",
    kranjska: "Kranjska Gora",
    stara: "Stara Planina"
  };

  const kategorijaMap = {
    "Evropa": "europe",
    "Leto 2025": "summer",
    "Zima 2025": "winter"
  };

  const gradovi = {
    Evropa: [
      { naziv: "Istanbul", link: "istanbul.html" },
      { naziv: "Budimpešta", link: "budimpesta.html" },
      { naziv: "Prag", link: "prag.html" }
    ],
    "Leto 2025": [
      { naziv: "Antalija", link: "antalija.html" },
      { naziv: "Kipar", link: "kipar.html" },
      { naziv: "Malta", link: "malta.html" }
    ],
    "Zima 2025": [
      { naziv: "Madonna di Campiglio", link: "madonna.html" },
      { naziv: "Kranjska Gora", link: "kranjska.html" },
      { naziv: "Stara Planina", link: "stara.html" }
    ]
  };

  const aranzmani = {
    "istanbul.html": {
      bus: [{ datum: "2025-10-30", cena: { jednosobna: 200, dvosobna: 180, trosobna: 150 } }, { datum: "2025-11-05", cena: { jednosobna: 220, dvosobna: 190, trosobna: 160 } }],
      avio: [{ datum: "2025-11-05", cena: { jednosobna: 220, dvosobna: 190, trosobna: 160 } }, { datum: "2025-10-30", cena: { jednosobna: 200, dvosobna: 180, trosobna: 150 } }]
    },
    "budimpesta.html": {
      bus: [{ datum: "2025-10-28", cena: { jednosobna: 150, dvosobna: 139, trosobna: 129 } }, { datum: "2025-08-15", cena: { jednosobna: 160, dvosobna: 149, trosobna: 139 } }],
      avio: [{ datum: "2025-08-01", cena: { jednosobna: 270, dvosobna: 259, trosobna: 249 } }, { datum: "2025-08-15", cena: { jednosobna: 290, dvosobna: 279, trosobna: 269 } }] },
    "prag.html": {
       bus: [{ datum: "2025-06-15", cena: { jednosobna: 210, dvosobna: 185, trosobna: 155 } }], 
       avio: [{ datum: "2025-06-20", cena: { jednosobna: 260, dvosobna: 230, trosobna: 200 } }] },
    "antalija.html": { 
      bus: [], 
      avio: [{ datum: "2025-07-10", cena: { jednosobna: 400, dvosobna: 360, trosobna: 320 } }, { datum: "2025-07-20", cena: { jednosobna: 420, dvosobna: 380, trosobna: 340 } }] },
    "kipar.html": { 
      bus: [], 
      avio: [{ datum: "2025-08-01", cena: { jednosobna: 390, dvosobna: 350, trosobna: 310 } }] },
    "malta.html": { 
      bus: [], 
      avio: [{ datum: "2026-07-15", cena: { jednosobna: 410, dvosobna: 370, trosobna: 330 } }] },
    "madonna.html": { 
      bus: [], 
      avio: [{ datum: "2025-12-20", cena: { jednosobna: 500, dvosobna: 450, trosobna: 400 } }] },
    "kranjska.html": { 
        bus: [{ datum: "2025-10-30", cena: { jednosobna: 200, dvosobna: 180, trosobna: 150 } }, { datum: "2025-11-05", cena: { jednosobna: 220, dvosobna: 190, trosobna: 160 } }],
      avio: []},
    "stara.html": { 
      bus: [{ datum: "2025-12-22", cena: { jednosobna: 280, dvosobna: 250, trosobna: 220 } }], 
      avio: [] }
  };

  const I18N = {
    sr: {
      home: "Početna",
      gallery: "Galerija",
      deals: "Aranžmani",
      account: "Moj nalog",
      about: "O nama",
      europe: "Evropa",
      summer: "Leto 2025",
      winter: "Zima 2025"
    },
    en: {
      home: "Home",
      gallery: "Gallery",
      deals: "Packages",
      account: "My account",
      about: "About",
      europe: "Europe",
      summer: "Summer 2025",
      winter: "Winter 2025"
    }
  };

  const prevozPrevodi = { sr: { bus: "Autobus", avio: "Avion" }, en: { bus: "Bus", avio: "Plane" } };
  const sobePrevodi = {
  sr: { jednosobna: "Jednosobna", dvosobna: "Dvosobna", trosobna: "Trosobna" },
  en: { jednosobna: "Single room", dvosobna: "Double room", trosobna: "Triple room" }};

  const html = document.documentElement;
  let lang = localStorage.getItem("lang") || "sr";
  html.setAttribute("data-lang", lang);

  const langLabel = document.getElementById("langLabel");
  function applyTranslations(lang) {
    const dict = I18N[lang] || I18N.sr;

    document.querySelectorAll("#menu a.nav-link").forEach((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (href.includes("index")) a.textContent = dict.home;
      else if (href.includes("galerija")) a.textContent = dict.gallery;
      else if (href.includes("aranzmani")) a.textContent = dict.deals;
      else if (href.includes("nalog")) a.textContent = dict.account;
      else if (href.includes("onama") || href.includes("o-nama")) a.textContent = dict.about;
    });

    document.querySelectorAll(".secondMenu .dropdown-toggle").forEach((t) => {
      const val = t.textContent.trim().toLowerCase();
      if (val.startsWith("evropa") || val.startsWith("europe")) t.textContent = dict.europe;
      else if (val.startsWith("leto") || val.startsWith("summer")) t.textContent = dict.summer;
      else if (val.startsWith("zima") || val.startsWith("winter")) t.textContent = dict.winter;
    });

    if (langLabel) langLabel.textContent = lang.toUpperCase();
  }

    document.querySelectorAll(".lang-choice").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        lang = a.dataset.lang || "sr";
        localStorage.setItem("lang", lang);
        html.setAttribute("data-lang", lang);

        applyTranslations(lang);
        populateGradoviDropdown(); 

        if (typeof window.promeniJezik === "function") {
          window.promeniJezik(lang);
        }
      });
    });


  const savedTheme = localStorage.getItem("theme") || "light";
  html.setAttribute("data-theme", savedTheme);

  const themeBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  if (themeIcon) themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

  themeBtn?.addEventListener("click", () => {
    const now = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", now);
    localStorage.setItem("theme", now);
    if (themeIcon) themeIcon.textContent = now === "dark" ? "☀️" : "🌙";
  });

  const glavniMeni = document.getElementById("menu");
  const meniGradovi = document.getElementById("grad");
  populateGradoviDropdown();

  const meniItems = [
    { name: "Početna", href: "index.html" },
    { name: "Galerija", href: "galerija.html" },
    { name: "Aranžmani", href: "aranzmani.html" },
    { name: "Moj nalog", href: "nalog.html" },
    { name: "O nama", href: "onama.html" }
  ];

  if (glavniMeni) {
    const currentPage = window.location.pathname.split("/").pop();
    meniItems.forEach((item) => {
      const li = document.createElement("li");
      li.classList.add("nav-item");
      const a = document.createElement("a");
      a.className = "nav-link";
      a.href = item.href;
      a.textContent = item.name;
      if (item.href === currentPage) a.classList.add("active");
      li.appendChild(a);
      glavniMeni.appendChild(li);
    });
  }

  function populateGradoviDropdown() {
    if (!meniGradovi) return;

    meniGradovi.innerHTML = ""; 

    for (let kategorija in gradovi) {
      const li = document.createElement("li");
      li.className = "nav-item dropdown";

      const a = document.createElement("a");
      a.className = "nav-link dropdown-toggle";
      a.setAttribute("role", "button");
      a.setAttribute("data-bs-toggle", "dropdown");
      a.textContent = I18N[lang][kategorijaMap[kategorija]];

      const ul = document.createElement("ul");
      ul.className = "dropdown-menu";

      gradovi[kategorija].forEach((g) => {
        const liGrad = document.createElement("li");
        const aGrad = document.createElement("a");
        aGrad.className = "dropdown-item";
        aGrad.href = g.link;
        const key = g.link.replace(".html", "").toLowerCase();
        aGrad.textContent = lang === "sr" ? srNazivi[key] : enNazivi[key];
        liGrad.appendChild(aGrad);
        ul.appendChild(liGrad);
      });

      li.appendChild(a);
      li.appendChild(ul);
      meniGradovi.appendChild(li);
    }
  }

  function populateDestinacijaDropdown() {
    if (!selectDestinacija) return;

    Object.values(gradovi).flat().forEach((g) => {
      const option = document.createElement("option");
      option.value = g.link;
      const key = g.link.replace(".html", "").toLowerCase();
      option.textContent = lang === "sr" ? srNazivi[key] : enNazivi[key];
      selectDestinacija.appendChild(option);
    });
    
}

function initForm(lang) {
  const selectDestinacija = document.getElementById("destinacija");
  const selectDatum = document.getElementById("datum");
  const selectTipSobe = document.getElementById("tipSobe");
  const selectTipPrevoza = document.getElementById("tipPrevoza");

  if (!selectDestinacija || !selectTipSobe || !selectTipPrevoza) return;

  const resetSelect = (sel, placeholder) => {
    sel.innerHTML = "";
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = placeholder;
    sel.appendChild(opt);
  };

  function popuniDestinacije() {
    resetSelect(selectDestinacija, lang === "sr" ? "Izaberi destinaciju" : "Choose destination");
    Object.values(gradovi).flat().forEach((g) => {
      const option = document.createElement("option");
      option.value = g.link;
      const key = g.link.replace(".html", "").toLowerCase();
      option.textContent = lang === "sr" ? srNazivi[key] : enNazivi[key];
      selectDestinacija.appendChild(option);
    });
  }

  function popuniSobe() {
    resetSelect(selectTipSobe, lang === "sr" ? "Izaberi sobu" : "Choose room");
    Object.keys(sobePrevodi.sr).forEach((tip) => {
      const opt = document.createElement("option");
      opt.value = tip;
      opt.textContent = sobePrevodi[lang][tip];
      selectTipSobe.appendChild(opt);
    });
  }

  popuniDestinacije();
  popuniSobe();
  resetSelect(selectTipPrevoza, lang === "sr" ? "Izaberi prevoz" : "Choose transport");
  resetSelect(selectDatum, lang === "sr" ? "Izaberi datum" : "Choose date");

  const prikazCene = document.createElement("div");
  prikazCene.id = "prikazCene";
  prikazCene.style.marginTop = "10px";
  selectTipSobe.insertAdjacentElement("afterend", prikazCene);

  function azurirajCenu() {
    const datumOption = selectDatum.selectedOptions[0];
    const soba = selectTipSobe.value;
    if (datumOption && soba) {
      const cena = JSON.parse(datumOption.dataset.cena);
      const ukupno = cena[soba];
      prikazCene.innerHTML =
        lang === "sr"
          ? `Ukupna cena: <strong>${ukupno} €</strong>`
          : `Total price: <strong>${ukupno} €</strong>`;
    } else {
      prikazCene.innerHTML = "";
    }
  }

  selectDestinacija.addEventListener("change", () => {
    const destinacija = selectDestinacija.value;
    prikazCene.innerHTML = "";
    resetSelect(selectTipPrevoza, lang === "sr" ? "Izaberi prevoz" : "Choose transport");
    resetSelect(selectDatum, lang === "sr" ? "Izaberi datum" : "Choose date");

    if (aranzmani[destinacija]) {
      ["bus", "avio"].forEach((tip) => {
        if (aranzmani[destinacija][tip]?.length) {
          const opt = document.createElement("option");
          opt.value = tip;
          opt.textContent = prevozPrevodi[lang][tip];
          selectTipPrevoza.appendChild(opt);
        }
      });
    }
  });

  selectTipPrevoza.addEventListener("change", () => {
    const destinacija = selectDestinacija.value;
    const tip = selectTipPrevoza.value;
    prikazCene.innerHTML = "";
    resetSelect(selectDatum, lang === "sr" ? "Izaberi datum" : "Choose date");

    if (aranzmani[destinacija]?.[tip]) {
      aranzmani[destinacija][tip].forEach((a) => {
        const option = document.createElement("option");
        option.value = a.datum;
        option.textContent = a.datum;
        option.dataset.cena = JSON.stringify(a.cena);
        selectDatum.appendChild(option);
      });
    }
  });

  selectDatum.addEventListener("change", azurirajCenu);
  selectTipSobe.addEventListener("change", azurirajCenu);

  const formaRezervacija = document.getElementById("formaRezervacija");
  const porukaDiv = document.getElementById("porukaRezervacija");

  if (formaRezervacija) {
    formaRezervacija.addEventListener("submit", function(e) {
      e.preventDefault();

      const destinacija = selectDestinacija.value;
      const tip = selectTipSobe.value;
      const datumOption = selectDatum.selectedOptions[0];

      if (!destinacija || !datumOption || !tip) {
        alert(lang === "sr" ? "Molimo popunite sve podatke!" : "Please fill all fields!");
        return;
      }

      const cenaObj = JSON.parse(datumOption.dataset.cena);
      let brojOsoba = tip === "jednosobna" ? 1 : tip === "dvosobna" ? 2 : 3;
      let cena = tip === "jednosobna" ? cenaObj.jednosobna :
                tip === "dvosobna" ? cenaObj.dvosobna :
                cenaObj.trosobna;

      const ukupnaCena = cena * brojOsoba;

      const rezervacija = {
        ime: document.getElementById("imePrezime").value,
        email: document.getElementById("email").value,
        destinacija,
        tip,
        datum: datumOption.value,
        ukupnaCena
      };

      let sveRezervacije = JSON.parse(localStorage.getItem("rezervacije")) || [];
      sveRezervacije.push(rezervacija);
      localStorage.setItem("rezervacije", JSON.stringify(sveRezervacije));

      if (porukaDiv) {
        porukaDiv.innerHTML = `<div class="alert alert-success" role="alert">
          ${lang === "sr" ? "Rezervacija uspešno napravljena!" : "Reservation successfully created!"}
        </div>`;
      }

      this.reset();
      prikaziAranzmane();
    });
  }


  window.promeniJezik = function (noviLang) {
    lang = noviLang;
    popuniDestinacije();
    popuniSobe();

    Array.from(selectTipPrevoza.options).forEach((opt) => {
      if (prevozPrevodi[lang][opt.value]) {
        opt.textContent = prevozPrevodi[lang][opt.value];
      }
    });

    selectTipPrevoza.options[0].textContent =
      lang === "sr" ? "Izaberi prevoz" : "Choose transport";
    selectDatum.options[0].textContent =
      lang === "sr" ? "Izaberi datum" : "Choose date";

    azurirajCenu();
  };
}

  function datumProsao(datum) {
    return new Date(datum + "T00:00:00") < new Date();
  }

  function prikaziAranzmane() {
    const rezervacijeDiv = document.getElementById("rezervacije");
    const zavrseneDiv = document.getElementById("zavrsene");
    if (!rezervacijeDiv || !zavrseneDiv) return;

    rezervacijeDiv.innerHTML = "";
    zavrseneDiv.innerHTML = "";

    const rezervacije = JSON.parse(localStorage.getItem("rezervacije")) || [];

    rezervacije.forEach((r, index) => {
      const kartica = document.createElement("div");
      kartica.className = "col-md-4 mb-3";

      const aktivno = !datumProsao(r.datum);
      const danas = new Date();
      const datumPolaska = new Date(r.datum + "T00:00:00");
      const razlikaMS = datumPolaska - danas;
      const razlikaDana = Math.ceil(razlikaMS / (1000 * 60 * 60 * 24));

      const key = r.destinacija.replace(".html", "").toLowerCase();
      const destinacijaSr = srNazivi[key] || key;
      const destinacijaEn = enNazivi[key] || key;

      const tipSr = sobePrevodi.sr[r.tip] || r.tip;
      const tipEn = sobePrevodi.en[r.tip] || r.tip;


      const dugmeOtkazi = `<button class="btn btn-danger btn-otkazi" data-index="${index}" ${razlikaDana < 5 ? "disabled" : ""}>
        <span class="lang-sr">Otkazi</span>
        <span class="lang-en">Cancel</span>
      </button>`;

      const dugmeOceni = `<button class="btn btn-primary btn-oceni mt-2" data-destinacija="${r.destinacija}" data-datum="${r.datum}" ${JSON.parse(localStorage.getItem("oceneRezervacije") || "[]").includes(r.destinacija + r.datum) ? "disabled" : ""}>
        <span class="lang-sr">Ostavi ocenu</span>
        <span class="lang-en">Rate</span>
      </button>`;

      const card = document.createElement("div");
      card.className = "card";
      const cardBody = document.createElement("div");
      cardBody.className = "card-body";

      const h5 = document.createElement("h5");
      h5.className = "card-title";
      h5.innerHTML = `<span class="lang-sr">${destinacijaSr} - ${tipSr}</span>
                       <span class="lang-en">${destinacijaEn} - ${tipEn}</span>`;

      const p = document.createElement("p");
      p.className = "card-text";
      p.innerHTML = `<span class="lang-sr">Polazak:</span><span class="lang-en">Departure:</span> ${r.datum}<br>
                     <span class="lang-sr">Ukupna cena:</span><span class="lang-en">Total price:</span> ${r.ukupnaCena}$`;

      cardBody.appendChild(h5);
      cardBody.appendChild(p);

      if (aktivno) cardBody.insertAdjacentHTML("beforeend", dugmeOtkazi);
      else cardBody.insertAdjacentHTML("beforeend", dugmeOceni);

      card.appendChild(cardBody);
      kartica.appendChild(card);

      if (aktivno) rezervacijeDiv.appendChild(kartica);
      else zavrseneDiv.appendChild(kartica);
    });

    document.querySelectorAll(".btn-otkazi").forEach((btn) => {
      btn.onclick = function () {
        const i = parseInt(this.dataset.index);
        let sveRezervacije = JSON.parse(localStorage.getItem("rezervacije")) || [];
        sveRezervacije.splice(i, 1);
        localStorage.setItem("rezervacije", JSON.stringify(sveRezervacije));
        prikaziAranzmane();
      };
    });

    document.querySelectorAll(".btn-oceni").forEach(btn => {
        const destinacija = btn.dataset.destinacija;
        const datum = btn.dataset.datum; 
        let ocenjeno = JSON.parse(localStorage.getItem("oceneRezervacije")) || [];
        if (ocenjeno.includes(destinacija + datum)) {
            btn.disabled = true;
            return; 
        }

        btn.addEventListener("click", function() {
            const karticaBody = this.closest(".card-body");

            if (karticaBody.querySelector(".ocena-input")) return;

            const input = document.createElement("input");
            input.type = "number";
            input.min = 1;
            input.max = 5;
            input.className = "ocena-input form-control mb-2";

            const dugme = document.createElement("button");
            dugme.textContent = "Pošalji ocenu";
            dugme.className = "btn btn-success btn-sm";

            karticaBody.appendChild(input);
            karticaBody.appendChild(dugme);

            dugme.addEventListener("click", () => {
                const ocena = parseInt(input.value);
                if (!ocena || ocena < 1 || ocena > 5) {
                    alert("Nevažeća ocena! Unesite broj od 1 do 5.");
                    return;
                }

                let ocene = JSON.parse(localStorage.getItem("ocene")) || {};
                if (!ocene[destinacija]) ocene[destinacija] = [];
                ocene[destinacija].push(ocena);
                localStorage.setItem("ocene", JSON.stringify(ocene));

                ocenjeno.push(destinacija + datum);
                localStorage.setItem("oceneRezervacije", JSON.stringify(ocenjeno));

                input.remove();
                dugme.remove();
                btn.disabled = true;
            });
        });
    });

  }

  initForm(lang);
  prikaziAranzmane();

  applyTranslations(lang);
});


