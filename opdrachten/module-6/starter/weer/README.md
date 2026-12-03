# Weerbericht

De function `describeWeather` in `weer.js` maakt de zin voor een weerbericht. Ze krijgt het antwoord van een weerdienst.

## De regels

- Een antwoord heeft een stad (`city`), een temperatuur in graden Celsius (`temperature`, een getal) en de lucht (`sky`), zoals `zonnig` of `regen`.
- De zin is de stad, een dubbelpunt, de temperatuur met °C, een komma en de lucht. Bijvoorbeeld: `Gent: 18 °C, zonnig`.
- Bij een fout van de weerdienst is de zin: `Geen weerbericht beschikbaar.`
- Ontbreekt de stad, de temperatuur of de lucht, dan is de zin ook: `Geen weerbericht beschikbaar.`
- Is de temperatuur geen getal, dan is de zin ook: `Geen weerbericht beschikbaar.`

## Testen

```bash
node test-weer.js
```
