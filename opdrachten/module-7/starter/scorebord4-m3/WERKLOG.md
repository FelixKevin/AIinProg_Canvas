# Werklog versie 4

Wat ik deed voor versie 4, in volgorde.

1. `easing.js` gekopieerd uit het project smooth-moves. Zonder AI.
2. `main.js`: de torens groeien nu met `easeOutBack` uit `easing.js`. Prompt aan GitHub Copilot (model: Auto): "Laat de torens groeien met easeOutBack uit easing.js." De code van de agent overgenomen. In de browser bekeken: de torens groeien te hoog en zakken terug, zoals bedoeld. Geen test voor geschreven.
3. `fanfare.js` gekopieerd uit het project tiny-tunes. Zonder AI.
4. `main.js`: bij de spatiebalk speelt de fanfare. Zelf geschreven: twee regels.
5. `data.js`: de e-mailadressen toegevoegd. Met de hand, uit `inschrijvingen.csv`.
6. `README.md`: de tekst over versie 4 liet ik schrijven door Copilot. Zelf nagelezen en één zin aangepast.
7. Op het einde: `node test.js` (alle tests OK) en `node check.js` (dezelfde uitvoer als in versie 3).
