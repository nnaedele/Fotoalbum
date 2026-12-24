/* ==========================================================
   1. EIGENE BILDER & BESCHREIBUNGEN HIER EINTRAGEN
   ----------------------------------------------------------
   "datum" wird als rote Überschrift direkt unter dem Foto angezeigt.
   ========================================================== */
const FOTOS = [
  {
    bild: "bilder/alterUrlaub.jpg",
    datum: "Urlaub 2023 in Kroatien",
    beschreibung: "Urlaubsbild halt, gleich wirds spannender... Sieht aber schon warm aus."
  },
  {
    bild: "bilder/penny.png",
    datum: "Legendärer Pennymarkt Besuch",
    beschreibung: "Der Captain zur See mit einem leicht beschwipsten Lächeln und bewaffnet mit 3 Dosen Astra meldet sich zum Dienst."
  },
  {
    bild: "bilder/tequila.jpg",
    datum: "Hörst du was?",
    beschreibung: "Tequila kann doch ganz lecker sein... PS: der Song 'Tequila' von 'The Champs' eignet sich hervorragend für eine eindrucksvolle Karaokeeinlage"
  },
  {
    bild: "bilder/ubootEins.jpg",
    datum: "Der Captain zur See...",
    beschreibung: "...hat beim Pennymarkt leider mit dem Tequila übertrieben und jetzt gehen wir unter!"
  },
  {
    bild: "bilder/ubootZwei.jpg",
    datum: "Beeindruckend!",
    beschreibung: "Die Macht des Astra-Biers aus dem Pennymarkt konnte uns retten und der Captain zur See hat Das Uboot sicher ins Museum manövriert."
  },
  {
    bild: "bilder/wandern.jpg",
    datum: "Steiniger Weg",
    beschreibung: "Da kommt man schon mal ins Schwitzen."
  },
  {
    bild: "bilder/stich.jpg",
    datum: "Abgestochen!",
    beschreibung: "Naja, lieber so als anderst oder nicht?"
  },
  {
    bild: "bilder/nature.jpeg",
    datum: "Echt gut",
    beschreibung: "Die kleinen Dinge des Lebens."
  },
  {
    bild: "bilder/papaUrlaub.jpg",
    datum: "Für immer und ewig!",
    beschreibung: "Der Weg des Lebens den wir zusammen gehen, bis zum Horizont und darüber hinaus."
  },
];

/* ==========================================================
   2. PASSWORT-KONFIGURATION (24 BUCHSTABEN IN 7 WÖRTERN)
   ========================================================== */
const PASSWORT_WOERTER = ["mama", "ich", "hab", "dich", "so", "doll", "lieb"];
const PASSWORT_KOMPLETT = PASSWORT_WOERTER.join("").toLowerCase();

const lockScreen = document.getElementById("lock-screen");
const albumScreen = document.getElementById("album-screen");
const passwordContainer = document.getElementById("password-container");
const feedbackMessage = document.getElementById("feedback-message");
const unlockBtn = document.getElementById("unlock-btn");
const resetBtn = document.getElementById("reset-btn");
const photoGrid = document.getElementById("photo-grid");
const snowContainer = document.getElementById("snow-container");
const magicContainer = document.getElementById("magic-container");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxDate = document.getElementById("lightbox-date");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

let allInputs = [];
let aktuellesBildIndex = 0;
let istEntsperrt = false;

/* ==========================================================
   3. SANFTER SCHNEEFALL & WEIHNACHTSZAUBER-FUNKEN
   ========================================================== */
function erstelleSchneeflocken() {
  if (!snowContainer) return;
  snowContainer.innerHTML = "";

  for (let i = 0; i < 36; i++) {
    const flocke = document.createElement("span");
    flocke.className = "snowflake";

    const groesse = 3 + Math.random() * 6;
    const links = Math.random() * 100;
    const dauer = 9 + Math.random() * 11;
    const verzoegerung = Math.random() * -20;
    const drift = (Math.random() - 0.5) * 70;
    const deckkraft = 0.25 + Math.random() * 0.55;

    flocke.style.width = `${groesse}px`;
    flocke.style.height = `${groesse}px`;
    flocke.style.left = `${links}vw`;
    flocke.style.opacity = deckkraft.toFixed(2);
    flocke.style.animationDuration = `${dauer}s`;
    flocke.style.animationDelay = `${verzoegerung}s`;
    flocke.style.setProperty("--drift", `${drift}px`);

    snowContainer.appendChild(flocke);
  }
}

function weihnachtszauberEffekt() {
  if (!magicContainer) return;
  const symbole = ["✦", "★", "❄", "✧"];

  for (let i = 0; i < 28; i++) {
    setTimeout(() => {
      const funke = document.createElement("span");
      funke.className = "magic-sparkle";
      funke.textContent = symbole[i % symbole.length];
      funke.style.left = `${15 + Math.random() * 70}vw`;
      funke.style.top = `${35 + Math.random() * 45}vh`;
      funke.style.fontSize = `${14 + Math.random() * 18}px`;

      magicContainer.appendChild(funke);
      setTimeout(() => funke.remove(), 1700);
    }, i * 35);
  }
}

/* ==========================================================
   4. PASSWORT-KÄSTCHEN ERZEUGEN & STEUERN
   ========================================================== */
function erstellePasswortKaestchen() {
  if (!passwordContainer) return;
  passwordContainer.innerHTML = "";
  allInputs = [];
  let globalIndex = 0;

  PASSWORT_WOERTER.forEach((wort, wortIndex) => {
    const wordGroup = document.createElement("div");
    wordGroup.className = "word-group";
    wordGroup.setAttribute("aria-label", `Wort ${wortIndex + 1} mit ${wort.length} Buchstaben`);

    const wordBoxes = document.createElement("div");
    wordBoxes.className = "word-boxes";

    for (let i = 0; i < wort.length; i++) {
      const input = document.createElement("input");
      input.type = "text";
      input.maxLength = 1;
      input.className = "letter-box";
      input.autocomplete = "off";
      input.autocorrect = "off";
      input.autocapitalize = "off";
      input.spellcheck = false;
      input.setAttribute("aria-label", `Buchstabe ${globalIndex + 1} von ${PASSWORT_KOMPLETT.length}`);

      const currentIndex = globalIndex;

      input.addEventListener("input", (e) => {
        if (istEntsperrt) return;
        const bereinigt = e.target.value.replace(/[^a-zA-ZäöüÄÖÜß]/g, "");
        e.target.value = bereinigt.slice(-1);

        statusZuruecksetzen();
        e.target.classList.toggle("filled", e.target.value.length > 0);

        if (e.target.value.length === 1) {
          if (currentIndex < allInputs.length - 1) {
            allInputs[currentIndex + 1].focus();
          } else if (sindAlleAusgefuellt()) {
            setTimeout(pruefePasswort, 220);
          }
        }
      });

      input.addEventListener("keydown", (e) => {
        if (istEntsperrt) return;
        if (e.key === "Backspace") {
          if (input.value === "" && currentIndex > 0) {
            e.preventDefault();
            const vorheriges = allInputs[currentIndex - 1];
            vorheriges.value = "";
            vorheriges.classList.remove("filled");
            vorheriges.focus();
            statusZuruecksetzen();
          }
        } else if (e.key === "ArrowLeft" && currentIndex > 0) {
          e.preventDefault();
          allInputs[currentIndex - 1].focus();
        } else if (e.key === "ArrowRight" && currentIndex < allInputs.length - 1) {
          e.preventDefault();
          allInputs[currentIndex + 1].focus();
        } else if (e.key === "Enter") {
          e.preventDefault();
          pruefePasswort();
        }
      });

      input.addEventListener("paste", (e) => {
        if (istEntsperrt) return;
        e.preventDefault();
        const eingefuegt = (e.clipboardData || window.clipboardData)
          .getData("text")
          .replace(/[^a-zA-ZäöüÄÖÜß]/g, "");

        if (!eingefuegt) return;
        statusZuruecksetzen();

        for (let k = 0; k < eingefuegt.length && currentIndex + k < allInputs.length; k++) {
          const ziel = allInputs[currentIndex + k];
          ziel.value = eingefuegt[k];
          ziel.classList.add("filled");
        }

        const naechsterFokus = Math.min(currentIndex + eingefuegt.length, allInputs.length - 1);
        allInputs[naechsterFokus].focus();

        if (sindAlleAusgefuellt()) {
          setTimeout(pruefePasswort, 250);
        }
      });

      wordBoxes.appendChild(input);
      allInputs.push(input);
      globalIndex++;
    }

    const underline = document.createElement("div");
    underline.className = "word-underline";

    wordGroup.appendChild(wordBoxes);
    wordGroup.appendChild(underline);
    passwordContainer.appendChild(wordGroup);
  });

  if (allInputs.length > 0) {
    allInputs[0].focus();
  }
}

function sindAlleAusgefuellt() {
  return allInputs.every((input) => input.value.trim().length === 1);
}

function statusZuruecksetzen() {
  if (passwordContainer) passwordContainer.classList.remove("error", "success");
  if (feedbackMessage) {
    feedbackMessage.classList.remove("error", "success");
    feedbackMessage.textContent = "";
  }
}

function eingabeLeeren() {
  if (istEntsperrt) return;
  allInputs.forEach((input) => {
    input.value = "";
    input.classList.remove("filled");
  });
  statusZuruecksetzen();
  if (allInputs.length > 0) {
    allInputs[0].focus();
  }
}

function pruefePasswort() {
  if (istEntsperrt) return;
  const eingabe = allInputs.map((input) => input.value).join("").toLowerCase();

  if (eingabe.length < PASSWORT_KOMPLETT.length) {
    zeigeFehler("Es fehlen noch ein paar Buchstaben für den Weihnachtszauber.");
    const erstesLeeres = allInputs.find((input) => input.value.trim() === "");
    if (erstesLeeres) erstesLeeres.focus();
    return;
  }

  if (eingabe === PASSWORT_KOMPLETT) {
    istEntsperrt = true;

    if (passwordContainer) {
      passwordContainer.classList.remove("error");
      passwordContainer.classList.add("success");
    }
    if (feedbackMessage) {
      feedbackMessage.classList.remove("error");
      feedbackMessage.classList.add("success");
      feedbackMessage.textContent = "✦ Der Weihnachtszauber ist befreit! Frohe Weihnachten! ✦";
    }

    allInputs.forEach((input) => (input.disabled = true));
    if (unlockBtn) unlockBtn.disabled = true;
    if (resetBtn) resetBtn.disabled = true;

    weihnachtszauberEffekt();

    setTimeout(() => {
      if (lockScreen) lockScreen.classList.add("fade-out");

      setTimeout(() => {
        if (lockScreen) {
          lockScreen.classList.add("hidden");
          lockScreen.style.display = "none";
        }
        if (albumScreen) {
          albumScreen.classList.remove("hidden");
          albumScreen.style.display = "block";
          albumScreen.setAttribute("aria-hidden", "false");
          albumScreen.classList.add("fade-in");
        }
        window.scrollTo(0, 0);
      }, 550);
    }, 800);
  } else {
    zeigeFehler("Das stimmt noch nicht ganz – versuch es noch einmal.");
  }
}

function zeigeFehler(text) {
  if (passwordContainer) {
    passwordContainer.classList.remove("error");
    void passwordContainer.offsetWidth;
    passwordContainer.classList.add("error");
  }
  if (feedbackMessage) {
    feedbackMessage.classList.remove("success");
    feedbackMessage.classList.add("error");
    feedbackMessage.textContent = text;
  }
}

/* ==========================================================
   5. FOTOALBUM & WEIHNACHTLICHE PLATZHALTER ERZEUGEN
   ========================================================== */
function erstellePlatzhalterBild(nummer) {
  const farben = [
    ["#f6e5d5", "#e3c1a2"],
    ["#e6efe8", "#c5d8cb"],
    ["#f6e0dd", "#dfb7b2"],
    ["#f5ecd7", "#e0cca0"]
  ];
  const [c1, c2] = farben[nummer % farben.length];

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <circle cx="400" cy="250" r="52" fill="#fffaf3" fill-opacity="0.72"/>
      <text x="400" y="264" text-anchor="middle" font-size="40" fill="#a62c2b">✦</text>
      <text x="400" y="346" text-anchor="middle" font-family="Georgia, serif" font-size="25" fill="#4a3028">Platz für dein Foto ${nummer + 1}</text>
      <text x="400" y="380" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#70574d">In script.js unter FOTOS einfügen</text>
    </svg>
  `;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function getBildQuelle(foto, index) {
  return foto.bild && foto.bild.trim() !== ""
    ? foto.bild
    : erstellePlatzhalterBild(index);
}

function erstelleFotoalbum() {
  if (!photoGrid) return;
  photoGrid.innerHTML = "";

  FOTOS.forEach((foto, index) => {
    const ueberschrift = foto.ueberschrift || foto.datum || "";

    const card = document.createElement("article");
    card.className = "photo-card";
    card.tabIndex = 0;

    const frame = document.createElement("div");
    frame.className = "photo-frame";

    const img = document.createElement("img");
    img.src = getBildQuelle(foto, index);
    img.alt = ueberschrift || `Foto ${index + 1}`;
    img.loading = "lazy";
    img.onerror = () => {
      img.src = erstellePlatzhalterBild(index);
    };

    frame.appendChild(img);

    const info = document.createElement("div");
    info.className = "photo-info";

    if (ueberschrift) {
      const dateEl = document.createElement("span");
      dateEl.className = "photo-date";
      dateEl.textContent = ueberschrift;
      info.appendChild(dateEl);
    }

    const descEl = document.createElement("p");
    descEl.textContent = foto.beschreibung || "";
    info.appendChild(descEl);

    card.appendChild(frame);
    card.appendChild(info);

    card.addEventListener("click", () => oeffneLightbox(index));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        oeffneLightbox(index);
      }
    });

    photoGrid.appendChild(card);
  });
}

/* ==========================================================
   6. LIGHTBOX (GROSSANSICHT & BLÄTTERN)
   ========================================================== */
function oeffneLightbox(index) {
  if (!lightbox) return;
  aktuellesBildIndex = index;
  aktualisiereLightboxInhalt();
  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function schliesseLightbox() {
  if (!lightbox) return;
  lightbox.classList.add("hidden");
  document.body.style.overflow = "";
}

function aktualisiereLightboxInhalt() {
  const foto = FOTOS[aktuellesBildIndex];
  if (!foto) return;
  const ueberschrift = foto.ueberschrift || foto.datum || "";

  lightboxImg.src = getBildQuelle(foto, aktuellesBildIndex);
  lightboxImg.alt = ueberschrift || `Foto ${aktuellesBildIndex + 1}`;
  lightboxImg.onerror = () => {
    lightboxImg.src = erstellePlatzhalterBild(aktuellesBildIndex);
  };
  if (lightboxDate) lightboxDate.textContent = ueberschrift;
  if (lightboxTitle) lightboxTitle.style.display = "none";
  if (lightboxDesc) lightboxDesc.textContent = foto.beschreibung || "";

  // Buttons am Anfang und Ende deaktivieren
  if (lightboxPrev) lightboxPrev.disabled = aktuellesBildIndex === 0;
  if (lightboxNext) lightboxNext.disabled = aktuellesBildIndex === FOTOS.length - 1;
}

function naechstesBild(schritt) {
  const neuerIndex = aktuellesBildIndex + schritt;
  if (neuerIndex < 0 || neuerIndex >= FOTOS.length) return;
  aktuellesBildIndex = neuerIndex;
  aktualisiereLightboxInhalt();
}

// Event-Listener
if (unlockBtn) unlockBtn.addEventListener("click", pruefePasswort);
if (resetBtn) resetBtn.addEventListener("click", eingabeLeeren);
if (lightboxClose) lightboxClose.addEventListener("click", schliesseLightbox);
if (lightboxPrev) lightboxPrev.addEventListener("click", () => naechstesBild(-1));
if (lightboxNext) lightboxNext.addEventListener("click", () => naechstesBild(1));

if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) schliesseLightbox();
  });
}

document.addEventListener("keydown", (e) => {
  if (!lightbox || lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") schliesseLightbox();
  if (e.key === "ArrowLeft") naechstesBild(-1);
  if (e.key === "ArrowRight") naechstesBild(1);
});

// Starten
erstelleSchneeflocken();
erstellePasswortKaestchen();
erstelleFotoalbum();
