# Scorebord, versie 4

Een 3D-scorebord voor een quizavond. Elke speler is een toren. Hoe meer punten, hoe hoger de toren.

Nieuw in versie 4: de torens groeien een beetje te hoog en zakken dan terug op hun plaats. Met de spatiebalk groeien ze opnieuw en speelt er een korte fanfare.

De quizclub wil het scorebord delen op GitHub, zodat andere clubs het ook kunnen gebruiken.

## De regels van de quiz

- De quiz heeft twee rondes. Een score is 0 tot en met 20 punten.
- Het totaal van een speler is de som van de twee rondes: 0 tot 40 punten.
- Elke speler heeft twee scores. Een gemiste ronde telt als 0 punten.
- Een speler is geslaagd met een totaal van minstens 20 punten.
- De toren van een geslaagde speler is groen. De andere torens zijn rood.
- De witte lat hangt op de hoogte van 20 punten.
- De winnaar is de speler met het hoogste totaal. Boven de toren van de winnaar draait een gouden diamant.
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
node test.js
```

## Beslissingen

- Een gemiste ronde telt als 0 punten. Waarom: de organisator wil dat elke speler in de rangschikking staat. Andere mogelijkheid: de speler telt niet mee voor het gemiddelde van die ronde. Beslist door de organisator, na de quizavond van november.
