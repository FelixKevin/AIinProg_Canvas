# Afspraken voor dit project

- Dit is een 3D-scorebord voor een quizavond met twee rondes. De regels van de quiz staan in `README.md`.
- Elk bestand heeft één taak: `index.html` voor de structuur van de pagina, `style.css` voor de opmaak, `data.js` voor de scores, `stats.js` voor de berekeningen, `panel.js` voor de tekst van het paneel, `main.js` voor de 3D-scène en `grow.js` voor het groeien van de torens. `fanfare.js` komt uit een ander project.
- `stats.js` en `panel.js` bevatten geen three.js en geen HTML. Een function in `stats.js` verandert haar input niet.
- Kan een function in `stats.js` niets berekenen, bijvoorbeeld bij een lege lijst, dan geeft ze `null` terug. Ze gooit geen fout.
- three.js versie 0.170.0 is al geladen in `index.html`. Voeg geen andere libraries en geen addons toe. Het project heeft geen build step en gebruikt geen TypeScript.
- Namen en comments zijn in het Engels. Namen staan in camelCase. Tekst op het scherm is in het Nederlands.
- De pagina wordt bekeken via de lokale server: `node server.js`. Verander `server.js` niet.
- De tests staan in `tests/test.js` en gebruiken de function `check`. Gebruik geen test framework. Voer na elke wijziging `node tests/test.js` uit. Een verwachte waarde komt uit de regels in `README.md`, niet uit de code.
- De beslissingen staan in `docs/beslissingen/`, met één bestand per beslissing. Verandert een regel van de quiz, dan komt er een nieuw bestand bij, en pas je `README.md` aan.
- `archief/uitslagen.csv` is groot: meer dan 2 000 regels. Lees het niet volledig. Zoek erin, of schrijf een klein script dat het antwoord berekent. Het scorebord zelf gebruikt dat bestand niet.
