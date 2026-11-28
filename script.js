/* ==========================================================
   1. EIGENE BILDER & BESCHREIBUNGEN HIER EINTRAGEN
   ----------------------------------------------------------
   Lege einfach einen Ordner "bilder" neben index.html an
   und trage unten den Dateinamen ein (z. B. "bilder/urlaub.jpg").
   Solange kein Bild eingetragen ist, erscheint ein warmer Platzhalter.
   ========================================================== */
const FOTOS = [
  {
    bild: "", // z. B. "bilder/sommerurlaub.jpg"
    datum: "Sommer 2024",
    titel: "Unser liebster Urlaubstag",
    beschreibung: "Hier kannst du eine kleine Geschichte oder Erinnerung zu diesem Bild aufschreiben."
  },
  {
    bild: "", // z. B. "bilder/kaffee.jpg"
    datum: "Herbst 2024",
    titel: "Gemütlicher Nachmittag",
    beschreibung: "Kaffee, Kuchen und ganz viel Lachen – genau solche Momente sind die schönsten."
  },
  {
    bild: "", // z. B. "bilder/weihnachten.jpg"
    datum: "Winter 2024",
    titel: "Gemeinsam im Warmen",
    beschreibung: "Draußen war es kalt, aber zusammen war es einfach wunderschön gemütlich."
  },
  {
    bild: "", // z. B. "bilder/spaziergang.jpg"
    datum: "Frühling 2025",
    titel: "Sonne im Gesicht",
    beschreibung: "Ein kleiner Ausflug ins Grüne, an den ich immer wieder gerne zurückdenke."
  }
  // Du kannst hier beliebig viele weitere Blöcke { bild: "...", datum: "...", titel: "...", beschreibung: "..." } anfügen!
];

/* ==========================================================
   2. PASSWORT-KONFIGURATION (24 BUCHSTABEN IN 7 WÖRTERN)
   ========================================================== */
const PASSWORT_WOERTER = ["mama", "ich", "hab", "dich", "so", "doll", "lieb"];
const PASSWORT_KOMPLETT = PASSWORT_WOERTER.join("").toLowerCase();

// DOM-Elemente
const lockScreen = document.getElementById("lock-screen");
const albumScreen = document.getElementById("album-screen");
const passwordContainer = document.getElementById("password-container");
const feedbackMessage = document.getElementById("feedback-message");
const unlockBtn = document.getElementById("unlock-btn");
const resetBtn = document.getElementById("reset-btn");
const lockAgainBtn = document.getElementById("lock-again-btn");
const photoGrid = document.getElementById("photo-grid");

// Lightbox-Elemente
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

/* ==========================================================
   3. PASSWORT-KÄSTCHEN ERZEUGEN & STEUERN
   ========================================================== */
function erstellePasswortKaestchen() {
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

      // Eingabe verarbeiten
      input.addEventListener("input", (e) => {
        // Nur Buchstaben übernehmen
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

      // Tastatursteuerung (Backspace, Pfeiltasten, Enter)
      input.addEventListener("keydown", (e) => {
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

      // Einfügen (Copy & Paste) über mehrere Kästchen erlauben
      input.addEventListener("paste", (e) => {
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

  // Fokus beim Start direkt ins erste Kästchen setzen
  if (allInputs.length > 0) {
    allInputs[0].focus();
  }
}

function sindAlleAusgefuellt() {
  return allInputs.every((input) => input.value.trim().length === 1);
}

function statusZuruecksetzen() {
  passwordContainer.classList.remove("error", "success");
  feedbackMessage.classList.remove("error", "success");
  feedbackMessage.textContent = "";
}

function eingabeLeeren() {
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
  const eingabe = allInputs.map((input) => input.value).join("").toLowerCase();

  if (eingabe.length < PASSWORT_KOMPLETT.length) {
    zeigeFehler("Es fehlen noch ein paar Buchstaben.");
    const erstesLeeres = allInputs.find((input) => input.value.trim() === "");
    if (erstesLeeres) erstesLeeres.focus();
    return;
  }

  if (eingabe === PASSWORT_KOMPLETT) {
    passwordContainer.classList.remove("error");
    passwordContainer.classList.add("success");
    feedbackMessage.classList.remove("error");
    feedbackMessage.classList.add("success");
    feedbackMessage.textContent = "Richtig! Das Fotoalbum öffnet sich … ♥";

    allInputs.forEach((input) => (input.disabled = true));

    setTimeout(() => {
      lockScreen.classList.add("fade-out");
      setTimeout(() => {
        lockScreen.classList.add("hidden");
        lockScreen.classList.remove("fade-out");

        albumScreen.classList.remove("hidden");
        albumScreen.setAttribute("aria-hidden", "false");
        albumScreen.classList.add("fade-in");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 500);
    }, 650);
  } else {
    zeigeFehler("Das stimmt noch nicht ganz – versuch es noch einmal.");
  }
}

function zeigeFehler(text) {
  passwordContainer.classList.remove("error");
  // Animation neu auslösen
  void passwordContainer.offsetWidth;
  passwordContainer.classList.add("error");
  feedbackMessage.classList.remove("success");
  feedbackMessage.classList.add("error");
  feedbackMessage.textContent = text;
}

function albumSchliessen() {
  albumScreen.classList.add("hidden");
  albumScreen.classList.remove("fade-in");
  albumScreen.setAttribute("aria-hidden", "true");

  lockScreen.classList.remove("hidden");
  allInputs.forEach((input) => (input.disabled = false));
  eingabeLeeren();
}

/* ==========================================================
   4. FOTOALBUM & PLATZHALTER ERZEUGEN
   ========================================================== */
function erstellePlatzhalterBild(nummer) {
  const farben = [
    ["#f6e3da", "#e8c4b4"],
    ["#f2e6d5", "#e2cca8"],
    ["#e8efe5", "#ccd9c7"],
    ["#f4e0de", "#e5c2be"]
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
      <circle cx="400" cy="255" r="52" fill="#fffdf9" fill-opacity="0.65"/>
      <path d="M376 244 h10 l6 -8 h16 l6 8 h10 a8 8 0 0 1 8 8 v24 a8 8 0 0 1 -8 8 h-48 a8 8 0 0 1 -8 -8 v-24 a8 8 0 0 1 8 -8 z" fill="none" stroke="#8c6d5c" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="400" cy="264" r="11" fill="none" stroke="#8c6d5c" stroke-width="3.5"/>
      <text x="400" y="352" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#6d5649">Platz für dein Foto ${nummer + 1}</text>
      <text x="400" y="384" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#8b7365">In script.js unter FOTOS einfügen</text>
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
  photoGrid.innerHTML = "";

  FOTOS.forEach((foto, index) => {
    const card = document.createElement("article");
    card.className = "photo-card";
    card.tabIndex = 0;

    const frame = document.createElement("div");
    frame.className = "photo-frame";

    const img = document.createElement("img");
    img.src = getBildQuelle(foto, index);
    img.alt = foto.titel || `Foto ${index + 1}`;
    img.loading = "lazy";
    // Falls ein Dateipfad falsch ist, sanften Platzhalter zeigen
    img.onerror = () => {
      img.src = erstellePlatzhalterBild(index);
    };

    frame.appendChild(img);

    const info = document.createElement("div");
    info.className = "photo-info";

    if (foto.datum) {
      const dateEl = document.createElement("span");
      dateEl.className = "photo-date";
      dateEl.textContent = foto.datum;
      info.appendChild(dateEl);
    }

    const titleEl = document.createElement("h2");
    titleEl.textContent = foto.titel;
    info.appendChild(titleEl);

    const descEl = document.createElement("p");
    descEl.textContent = foto.beschreibung;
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
   5. LIGHTBOX (GROSSANSICHT & BLÄTTERN)
   ========================================================== */
function oeffneLightbox(index) {
  aktuellesBildIndex = index;
  aktualisiereLightboxInhalt();
  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function schliesseLightbox() {
  lightbox.classList.add("hidden");
  document.body.style.overflow = "";
}

function aktualisiereLightboxInhalt() {
  const foto = FOTOS[aktuellesBildIndex];
  lightboxImg.src = getBildQuelle(foto, aktuellesBildIndex);
  lightboxImg.alt = foto.titel;
  lightboxImg.onerror = () => {
    lightboxImg.src = erstellePlatzhalterBild(aktuellesBildIndex);
  };
  lightboxDate.textContent = foto.datum || "";
  lightboxTitle.textContent = foto.titel || "";
  lightboxDesc.textContent = foto.beschreibung || "";
}

function naechstesBild(schritt) {
  aktuellesBildIndex = (aktuellesBildIndex + schritt + FOTOS.length) % FOTOS.length;
  aktualisiereLightboxInhalt();
}

// Event-Listener
unlockBtn.addEventListener("click", pruefePasswort);
resetBtn.addEventListener("click", eingabeLeeren);
lockAgainBtn.addEventListener("click", albumSchliessen);

lightboxClose.addEventListener("click", schliesseLightbox);
lightboxPrev.addEventListener("click", () => naechstesBild(-1));
lightboxNext.addEventListener("click", () => naechstesBild(1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) schliesseLightbox();
});

document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") schliesseLightbox();
  if (e.key === "ArrowLeft") naechstesBild(-1);
  if (e.key === "ArrowRight") naechstesBild(1);
});

// Starten
erstellePasswortKaestchen();
erstelleFotoalbum();