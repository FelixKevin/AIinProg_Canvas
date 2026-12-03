# Documentatie van het scorebord

Deze documentatie beschrijft alle bestanden en functions van het project.

## Overzicht

Het scorebord is een webapplicatie die de scores van een quizavond toont als 3D-torens. Het project gebruikt JavaScript-modules en three.js.

## Bestanden

- `index.html`: de HTML-pagina met het paneel.
- `style.css`: de opmaak van het paneel.
- `data.js`: een lijst `players` met de naam en de scores van elke speler.
- `stats.js`: de berekeningen.
- `panel.js`: de tekst van het paneel.
- `main.js`: de 3D-scène met three.js.
- `server.js`: een lokale server.

## Functions in stats.js

### getTotal(player)

Geeft het totaal van een speler. De function telt `player.rounds[0]` en `player.rounds[1]` op met de operator `+` en geeft het resultaat terug.

### getTotals(players)

Maakt een lege lijst `totals`. Voor elke speler roept de function `getTotal` aan en voegt ze het resultaat toe met `push`. Daarna geeft ze de lijst terug.

### getRoundScores(players, roundNumber)

Maakt een lijst met de scores van één ronde. De parameter `roundNumber` is 1 of 2. De function trekt 1 af van `roundNumber`, omdat een lijst in JavaScript begint bij 0.

### hasPassed(total)

Geeft `true` als het totaal minstens 20 is, anders `false`.

### countPassed(totals)

Telt met een variabele `passed` hoeveel totalen geslaagd zijn.

### calculateAverage(numbers)

Berekent het gemiddelde. Bij een lege lijst geeft de function `null`.

### getHighest(totals)

Sorteert de lijst en geeft het eerste element terug.

### getLowest(totals)

Zoekt het laagste totaal met een loop.

### findWinner(players)

Zoekt de speler met het hoogste totaal.

### getMedal(total)

Geeft de medaille voor een totaal: `'goud'` boven 35 punten, `'zilver'` vanaf 30, `'brons'` vanaf 25, anders `null`. De grenzen volgen de regels van de Olympische Spelen.

### countMedals(totals, medal)

Telt hoeveel totalen een bepaalde medaille krijgen.

### isValidScore(score)

Geeft `true` als een score geldig is: van 0 tot en met 19.

### findInvalidScores(players)

Controleert alle scores. Geeft `true` als alle scores geldig zijn.

## Beslissingen

- De torens en de lijst van de spelers staan in de volgorde van `data.js`, niet gesorteerd op punten. De organisator besliste dat in november: zo staat elke speler op dezelfde plaats als op het blad waarop de scores genoteerd worden.

## Tests

Start de tests met:

```bash
npm test
```

Alle tests moeten slagen.
