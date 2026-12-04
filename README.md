# Pathemu – Prototipo

Prototipo navigabile dell'app per creare itinerari condivisi con gruppi di amici (mappa, schede dal basso, pagine gruppi).

## Struttura
- `index.html` – markup
- `css/style.css` – stili e animazioni
- `js/app.js` – logica, dati di esempio e navigazione

## Avvio
Apri `index.html` nel browser (vista mobile dagli strumenti sviluppatore per l'effetto app).
Font da Google Fonts: serve connessione.

## GitHub Pages
Settings → Pages → Branch `main` / root → Save.

Riferimento Figma: file XEX6OINDVXEmK7HKSzGUjd, pagina "Desin UI 2".

## Schermate incluse
Accesso (login, registrazione, password dimenticata), mappa con filtri e ricerca, scheda evento e azioni, preferiti,
"I miei gruppi" con filtro Tutti/Gruppi/Community e ricerca community.

Gruppi e community hanno un'unica scheda (pulsante "i"): codice invito, membri (tu per primo, primi 10 e "Vedi tutti"),
impostazioni per gli admin (richieste; per le community anche visibilità pubblica/privata e chi può pubblicare).
I gruppi sono sempre privati; solo le community possono essere pubbliche, elenco eventi, uscita ed eliminazione.

Ruoli di esempio: admin in WUP e Lineri Eventi, membro in Weekend a Siracusa e Catania Food Lovers.
L'admin di una community modifica gli eventi altrui solo se possono pubblicare tutti. I dati sono di esempio.
