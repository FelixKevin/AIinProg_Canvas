# Scorebord, versie 5

Een 3D-scorebord voor een quizavond. Elke speler is een toren. Hoe meer punten, hoe hoger de toren.

De quizclub deelt het scorebord met andere clubs, onder de MIT-licentie (zie `LICENSE`). Vanaf versie 5 onderhoud jij het project.

## De regels van de quiz

- De quiz heeft twee rondes. Een score is 0 tot en met 20 punten.
- Het totaal van een speler is de som van de twee rondes: 0 tot 40 punten.
- Elke speler heeft twee scores. Een gemiste ronde telt als 0 punten.
- Een speler is geslaagd met een totaal van minstens 20 punten.
- De toren van een geslaagde speler is groen. De andere torens zijn rood.
- De witte lat hangt op de hoogte van 20 punten.
- De winnaar is de speler met het hoogste totaal. Bij een gelijk totaal wint de speler met de hoogste score in ronde 2. Is ook ronde 2 gelijk, dan wint de speler die eerst in de lijst staat. Boven de toren van de winnaar draait een gouden diamant.
- Medailles: goud vanaf 35 punten, zilver vanaf 30 punten, brons vanaf 25 punten. Met minder dan 25 punten krijg je geen medaille.

## Starten

Typ in de terminal van deze map:

```bash
node server.js
```

Open daarna `http://localhost:3000` in je browser. Met de spatiebalk groeien de torens opnieuw, en hoor je de fanfare.

## Controleren zonder browser

De tekst van het paneel tonen in de terminal, en de scores controleren:

```bash
node check.js
```

De tests uitvoeren:

```bash
node tests/test.js
```

## Het archief

In `archief/uitslagen.csv` staan de uitslagen van alle quizavonden van januari 2017 tot november 2026. Elke regel heeft een datum, een speler en de scores van de twee rondes. Het scorebord gebruikt dat bestand niet.

## De website van de club

De organisator zet de uitslag na elke quizavond met de hand op de website van de club. De code daarvoor staat in `.env`. Deel dat bestand met niemand.

## Beslissingen

De beslissingen over het scorebord staan in `docs/beslissingen/`, met één bestand per beslissing.

## AI-gebruik

- `grow.js`: geschreven door GitHub Copilot (model: Auto), vanuit een beschrijving en zonder `easing.js` als voorbeeld. Gecontroleerd met drie tests in `tests/test.js`, en bekeken in de browser.
- `main.js`, het groeien van de torens: geschreven door GitHub Copilot (model: Auto). Bekeken in de browser. Er is geen test voor.
- `README.md`: een deel van de tekst is geschreven door GitHub Copilot, en daarna nagelezen en aangepast.
