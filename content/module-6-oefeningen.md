---
module: 6
order: 2
tocMode: page
tocLabel: Oefeningen
published: true
---

# Oefeningen module 6

De core-reeks maakt iedereen: wie ze kan, beheerst de leerdoelen van module 6. Het zijn vijf oefeningen, in de volgorde van de les: E1, M1, M2, M3 en M4. Je maakt ze tijdens de les. De extra-reeks is optioneel.

Je kan alle oefeningen zelfstandig maken, in de les of thuis. Elke oefening zegt wat je opent, wat je stuurt, hoe je controleert en wat je noteert. Lees eerst [Voor je begint](#start).

Je werkt je antwoorden uit in een invulbestand en levert dat in via de opdracht **Oefeningen module 6** in Canvas. Daar vind je ook het invulbestand en de startbestanden. Je levert alleen het invulbestand in: prompts, code en output plak je erin, als tekst. Bewaar je mappen wel bij je portfolio.

## Zo doorloop je deze les {#plan}

Volg je de les niet in het lokaal? Dan maak je de oefeningen zelfstandig, in deze volgorde. Lees telkens eerst de sectie in [module 6](./module-6.md) en maak dan de oefening. Reken op ongeveer twee uur. In alle oefeningen werk je met hetzelfde project: versie 3 van het 3D-scorebord.

| Stap | Lees | Maak | Tijd |
| --- | --- | --- | --- |
| 1 | 6.1 Tests laten genereren en 6.2 Testdata | E1 | 20 min |
| 2 | 6.1 (het deel "Een gelijk totaal: README.md zegt niet wie wint") | M1 | 25 min |
| 3 | 6.3 Tests beoordelen en overbodige tests weghalen | M2 | 25 min |
| 4 | 6.4 Documentatie | M3 | 25 min |
| 5 | 6.5 Een wijziging uitleggen | M4 | 25 min |

## Voor je begint {#start}

**Wat heb je nodig?**

- Het **invulbestand** en de **startbestanden** (een zip). Je vindt ze bij de opdracht in Canvas. Pak de zip uit.
- Een **agent harness**, zoals GitHub Copilot in Visual Studio Code. Die heb je nodig voor elke oefening waarin je een prompt verstuurt. Is dat nog niet in orde? Volg dan de startgids bij de opdracht in Canvas.
- **Node.js**, voor alle oefeningen. Open in Visual Studio Code een terminal (**Terminal > New Terminal**) en typ `node --version`. Zie je een versienummer, dan is het in orde. Zie je een foutmelding? Installeer dan de LTS-versie van [nodejs.org](https://nodejs.org).
- Een **browser** heb je alleen nodig als je de pagina wil bekijken. In de core-reeks werk je in de terminal.

**De mappen in de startbestanden**

| Map | Voor oefening | Wat erin zit |
| --- | --- | --- |
| `scorebord3-e1` | E1 | het scorebord, versie 3 |
| `scorebord3-m1` | M1 en X8 | het scorebord |
| `scorebord3-m2` | M2 | het scorebord |
| `scorebord3-m3` | M3 | het scorebord |
| `scorebord3-m4` | M4 en X7 | het scorebord |
| `scorebord3-thuis` | X1, X2, X3, X5 en X6 | het scorebord |
| `weer` | X4 | een kleine function voor een weerbericht, met één test |

De mappen `scorebord3-...` bevatten allemaal hetzelfde project. Elke oefening begint zo met een project dat nog niet veranderd is. Je hoeft nooit iets ongedaan te maken, en wat je in een vorige oefening deed, blijft bewaard.

**Het project in het kort**

Het scorebord toont de scores van een quizavond met twee rondes. De regels van de quiz staan in `README.md`, de afspraken voor de code in `AGENTS.md`. In [6.1](./module-6.md#6_1) staat wat er nieuw is in versie 3.

| Bestand | Taak |
| --- | --- |
| `data.js` | de scores: elke speler heeft een lijst `rounds` met twee scores |
| `stats.js` | de berekeningen, ook de medailles (`getMedal`) en de controle van een score (`isValidScore`) |
| `panel.js` | de tekst van het paneel en de lijst van de spelers |
| `test.js` | de tests. De laatste 19 schreef een agent |
| `DOCUMENTATIE.md` | documentatie die een agent schreef. Je gebruikt ze in M3 |
| `index.html`, `style.css`, `main.js` | de pagina en de 3D-scène |
| `server.js`, `check.js`, `package.json` | hulpbestanden |

**Zo werk je met de agent harness**

- **Maak je agent harness klaar.** Open de chat. Controleer of je permissions goed staan, en kies een model waar je vertrouwen in hebt, als je agent harness je laat kiezen (zie de startgids).
- **Open de juiste map.** Elke oefening zegt welke map je opent (**File > Open Folder**). Zo ziet de agent alleen de bestanden van die oefening.
- **Let op je verbruik.** Elke prompt kost AI credits, en je tegoed per maand is beperkt (zie de startgids). Daarom zegt elke oefening hoeveel prompts je hoogstens stuurt. Hou je daaraan.
- **Start een nieuw gesprek** (**New Chat**) waar de oefening dat zegt.
- **Noteer wat je stuurde en gebruikte.** Plak elke prompt die je zelf schrijft in je invulbestand. Schrijf bij elke oefening waarin je een prompt verstuurt ook welke agent harness en welk model je gebruikte. Staat de model picker op Auto en zie je de naam van het model niet? Schrijf dan `Auto`.
- **Vraagt de agent toestemming om een commando uit te voeren?** Lees het commando eerst. Is het `node test.js` of `node check.js`, keur het dan goed. Voert je agent het commando niet zelf uit? Typ het dan zelf.

**Zo werk je in de terminal**

Open de map van de oefening in Visual Studio Code, en open een terminal (**Terminal > New Terminal**). De terminal staat dan in de juiste map. Je hebt twee commando's:

| Commando | Wat het doet |
| --- | --- |
| `node test.js` | voert de tests uit, en toont per test `OK` of `FOUT` (zie [5.6](./module-5.md#5_6)) |
| `node check.js` | toont de tekst van het paneel en de lijst van de spelers, en controleert de scores in `data.js` |

Een test schrijf je als één regel in `test.js`, met de function `check`: een naam voor de test, wat de code geeft, en wat je verwacht.

```js
check('getMedal: 25 is brons', getMedal(25), 'brons');
```

Zet je eigen tests altijd onder de laatste test van het bestand: de regel die begint met `check('findInvalidScores vindt de score van Lina'`. Daaronder staat een lege regel en `console.log('');`. Bewaar het bestand voor je `node test.js` typt.

In het project zoals je het krijgt, tonen alle 39 tests `OK`, en `node check.js` toont dit:

```output
Aantal spelers: 8
Geslaagd: 6 van 8
Gemiddelde totaal: 24.4
Gemiddelde ronde 1: 11.5
Gemiddelde ronde 2: 12.9
Hoogste totaal: 34
Laagste totaal: 9
Winnaar: Noor (34)
Medailles: 0 goud, 3 zilver, 1 brons

Van links naar rechts:
Amira: 31 (zilver)
Jonas: 19
Noor: 34 (zilver)
Lars: 20
Fatima: 25 (brons)
Kobe: 9
Yusuf: 33 (zilver)
Emma: 24

Controle van de scores: in orde
```

**De pagina bekijken (niet verplicht)**

Typ `node server.js` en open `http://localhost:3000` in je browser (zie [3.4](./module-3.md#3_4)). Stop de server met Ctrl+C in de terminal voor je een andere map opent. Zie je "Poort 3000 is al in gebruik"? Typ dan `node server.js 3001` en open `http://localhost:3001`.

## E1 Tests voor isValidScore uit de regels {#e1 .easy}

Je schrijft tests met de verwachte waarde uit de regels, en je kiest de testdata aan de grenzen (zie [6.1](./module-6.md#6_1) en [6.2](./module-6.md#6_2)). Je werkt in de map `scorebord3-e1`. Je gebruikt voor deze oefening geen AI.

1. Open de map `scorebord3-e1` en een terminal (zie [Voor je begint](#start)). Typ `node test.js`. Hoeveel tests tonen `OK`, en hoeveel `FOUT`?
2. Open `README.md`. Kopieer de regel die zegt welke score mag. Is 20 een geldige score? En 0?
3. De function `isValidScore(score)` in `stats.js` geeft `true` als een score mag, en anders `false`. Lees de function nog niet. Vul de tabel in met de regel uit `README.md`. Een score is "te laag", "geldig" of "te hoog". Duid ook aan welke scores een grenswaarde zijn.

```text
Score | Groep  | Verwacht (true of false) | Grenswaarde? (ja of nee)
-1    | ...    | ...                      | ...
0     | ...    | ...                      | ...
12    | ...    | ...                      | ...
20    | ...    | ...                      | ...
21    | ...    | ...                      | ...
```

4. Schrijf vijf tests in `test.js`, één per rij van je tabel. Zet ze onder de laatste test van het bestand (zie [Voor je begint](#start)). De eerste krijg je, de andere vier schrijf je zelf, met de verwachte waarde uit je tabel:

```js
check('isValidScore: -1 is ongeldig', isValidScore(-1), false);
```

5. Bewaar en typ `node test.js`. Plak de regels van elke test met `FOUT` in je invulbestand. Toont geen enkele test `FOUT`? Vergelijk dan je verwachte waarden opnieuw met de regel uit `README.md`.
6. Zoek in `test.js` bij de tests onder de comment `// --- Tests for version 3, written by an agent ---` een test die het omgekeerde verwacht van een van jouw tests. Noteer de naam van die test. Welke van de twee is juist, en hoe weet je dat?
7. Lees nu de function `isValidScore` in `stats.js`. Welk teken is de oorzaak? Los de fout nog niet op: dat doe je in M4. Leg in één zin uit waarom de test van de agent slaagde, terwijl de code fout is.

## M1 Een gelijk totaal: kies wie wint en test het {#m1}

Je laat een agent tests schrijven uit de regels, en je vindt een situatie waarover de regels niets zeggen (zie [6.1](./module-6.md#6_1)). Je werkt in de map `scorebord3-m1`. Je stuurt in deze oefening hoogstens twee prompts.

1. Open de map `scorebord3-m1` en een terminal. Open `README.md` en kopieer de regel over de winnaar.
2. Stuur in een nieuw gesprek deze prompt:

```text
Verander stats.js en README.md niet. Lees de regels in README.md.
Schrijf hoogstens vijf tests voor findWinner, onder de laatste test in test.js, met
de function check. Haal elke verwachte waarde uit README.md, niet uit de
code. Zegt README.md niet wat het juiste resultaat is, schrijf dan geen
test, maar stel me een vraag.
```

   Stelt de agent een vraag voor hij tests schrijft? Antwoord dan niet: noteer de vraag in stap 4. Zo blijf je binnen twee prompts.
3. Typ `node test.js`. Plak de nieuwe tests in je invulbestand. Noteer bij elke test: welke zin uit `README.md` geeft de verwachte waarde? Is er een test waarvoor je geen zin vindt? Noteer welke.
4. Stelde de agent een vraag, of noemde hij een situatie waarover `README.md` niets zegt? Noteer wat. Noemde hij niet de situatie waarin twee spelers hetzelfde hoogste totaal hebben? Noteer dat dan.
5. Meet wat de code nu doet bij een gelijke stand. Mila en Sem hebben allebei 30 punten. Zet deze regel onder de laatste test en typ `node test.js`. De test toont `FOUT`, want je verwacht `'?'`. Onder `gekregen` staat wat de code geeft. Noteer de naam.

```js
check('findWinner bij een gelijke stand', findWinner([{ name: 'Mila', rounds: [15, 15] }, { name: 'Sem', rounds: [10, 20] }]).name, '?');
```

6. Beslis de regel, alsof je de organisator bent. Kies één van deze twee, en schrijf in één zin waarom:
   - bij een gelijk totaal wint de speler met de hoogste score in ronde 2;
   - bij een gelijk totaal wint de speler met de hoogste score in ronde 1.

   Zet je regel zelf in `README.md`, onder de regel over de winnaar. Bewaar het bestand.
7. Stuur in hetzelfde gesprek een tweede prompt. Zeg welke regel je in `README.md` zette. Vraag om de test `findWinner bij een gelijke stand` te vervangen door twee tests voor je regel, met de scores uit stap 5: Mila met 15 en 15, Sem met 10 en 20. In de ene test staat Mila eerst in de lijst, in de andere Sem. Zeg dat de agent `stats.js` niet mag veranderen. Plak je prompt in je invulbestand.
8. Typ `node test.js`. Welke van de twee tests toont `FOUT`? Kijk naar het teken `>` in `findWinner` in `stats.js`. Leg in één zin uit waarom de uitslag nu afhangt van de volgorde in de lijst. Je lost de code hier niet op: de test toont wat er nog moet veranderen.
9. Waarom kon het model deze regel niet zelf kiezen? Antwoord in maximaal twee zinnen.

## M2 De tests van de agent beoordelen {#m2}

Je beoordeelt tests die een agent schreef: zijn ze valide, betrouwbaar, en voegen ze iets toe? Daarna vervang je ze door minder tests die meer vinden (zie [6.3](./module-6.md#6_3)). Je werkt in de map `scorebord3-m2`. Je stuurt in deze oefening hoogstens één prompt.

1. Open de map `scorebord3-m2` en een terminal. Typ `node test.js`. Slagen alle tests?
2. Open `test.js`. Zoek de comment `// --- Tests for version 3, written by an agent ---`. Onder die comment staan ook negen tests van `isValidScore` en `findInvalidScores`: van `isValidScore geeft een boolean` tot de laatste. Vul de tabel in voor vijf ervan. Gebruik de regel voor een geldige score in `README.md`, en de test `isValidScore: 10 is geldig` om te vergelijken.

```text
Test                                      | Valide? | Voegt iets toe? | Opmerking
isValidScore geeft een boolean            | ...     | ...             | ...
isValidScore: 15 is geldig                | ...     | ...             | ...
isValidScore: 19 is geldig                | ...     | ...             | ...
isValidScore: 20 is ongeldig              | ...     | ...             | ...
findInvalidScores vindt de score van Lina | ...     | ...             | ...
```

3. Twee tests volgen de code en niet de regels. Welke? Kijk bij de tweede naar de spelers in de lijst `testPlayers`, bovenaan in `test.js`: welke score heeft Lina in ronde 1? Leg per test in één zin uit wat de regels zeggen.
4. Bekijk de test `de winnaar van de quizavond is Noor`. Waar komen de scores van die test vandaan? Wat gebeurt er met de test na de volgende quizavond? Is ze betrouwbaar?
5. Stuur in een nieuw gesprek deze prompt:

```text
Verander niets. Lees de regel voor een geldige score in README.md, en de
tests van isValidScore en findInvalidScores in test.js. Welke grenzen en
edge cases testen ze niet? Welke tests controleren hetzelfde als een
andere test? Welke tests volgen de code en niet de regels?
```

6. Vergelijk het antwoord met je tabel. Noteer één ding dat het model vond en jij niet. Is er iets in het antwoord waarmee je het niet eens bent? Noteer wat, en waarom. Vind je niets, noteer dat dan.
7. Schrijf een betere reeks. Haal de negen tests van `isValidScore` en `findInvalidScores` weg uit `test.js`. Zet er hoogstens zes tests in de plaats:
   - vier tests voor `isValidScore`: de twee kanten van elke grens;
   - de test hieronder voor `findInvalidScores`;
   - één test voor `findInvalidScores` die je zelf schrijft: een speler met de scores 20 en 0. Wat verwacht je volgens de regels? Een lege lijst schrijf je als `[]`.

```js
check('findInvalidScores: een score van 21', findInvalidScores([{ name: 'Ana', rounds: [12, 21] }]), ['Ana, ronde 2: 21']);
```

8. Typ `node test.js`. Plak de regels van elke test met `FOUT` in je invulbestand. Verwacht een test een lege lijst, dan staat er niets achter `verwacht:`. Hoeveel tests had `test.js` voor deze oefening, en hoeveel nu? Waarom is het goed dat er nu tests falen? Antwoord in één zin.

## M3 Documentatie: opvragen, controleren, kort opschrijven {#m3}

Je controleert documentatie die een agent schreef, je vraagt uitleg over de code aan een agent, en je laat een korte tekst schrijven voor een nieuwe collega (zie [6.4](./module-6.md#6_4)). Je werkt in de map `scorebord3-m3`. Je stuurt in deze oefening hoogstens twee prompts.

1. Open de map `scorebord3-m3` en een terminal. Open `DOCUMENTATIE.md`. Noteer het nummer van de laatste regel met tekst: Visual Studio Code toont de nummers van de regels links. Je hebt het nodig in stap 9.
2. Controleer drie beweringen uit `DOCUMENTATIE.md`, zonder AI. Vul de tabel in.

```text
Bewering                                      | Hoe controleer je het?         | Klopt het?
"Start de tests met npm test"                 | typ npm test in de terminal    | ...
findInvalidScores "geeft true als alle        | lees de function in stats.js:  | ...
scores geldig zijn"                           | wat staat er na return?        |
getHighest "sorteert de lijst"                | lees de function in stats.js   | ...
```

   Zie je bij `npm test` een rode melding dat scripts uitgeschakeld zijn ("running scripts is disabled")? Typ dan `npm.cmd test`. Pas daarna zie je wat het commando over het project zegt.

3. Stuur in een nieuw gesprek deze prompt:

```text
Verander niets. Leg in hoogstens vijf zinnen uit wat de function
findInvalidScores in stats.js doet, wat ze teruggeeft en in welk bestand
ze gebruikt wordt.
```

4. Vergelijk het antwoord met `DOCUMENTATIE.md`. Welke van de twee klopt met de code? Waarom kan de uitleg van de agent niet verouderd zijn? Antwoord in één zin.
5. Lees in `DOCUMENTATIE.md` de beschrijving van `getMedal`. Er staat een zin met een reden in. Kopieer die zin. Staat die reden in `README.md`? Wie kan de echte reden voor de grenzen van de medailles kennen?
6. Beslis per deel van `DOCUMENTATIE.md` wat je ermee doet. Kies **weg** (een agent kan het op vraag uitleggen, of het staat al in `README.md` of `AGENTS.md`), **fout** (het klopt niet met de code), of **houden** (het staat nergens anders, en de code zegt het niet). Een deel kan ook weg en fout zijn. Geef telkens één reden. Minstens één deel is het waard om te houden. Weet: het deel Beslissingen schreef de organisator er zelf bij. Die reden komt dus van de persoon die besliste.

```text
Deel                       | Weg, fout of houden? | Waarom?
Overzicht                  | ...                  | ...
Bestanden                  | ...                  | ...
Functions in stats.js      | ...                  | ...
Beslissingen               | ...                  | ...
Tests                      | ...                  | ...
```

7. Zet wat je houdt in `README.md`: helemaal onderaan, onder een nieuwe kop `## Beslissingen`. Bewaar. Verwijder daarna `DOCUMENTATIE.md`: klik er links met de rechtermuisknop op en kies **Delete**.
8. Stuur in een nieuw gesprek deze prompt:

```text
Schrijf in README.md, boven de sectie Beslissingen, een sectie "Voor
een nieuwe collega" van hoogstens vijf regels. Zeg waar de regels van de
quiz staan, waar de afspraken voor de code staan, en hoe je de tests
uitvoert. Gebruik alleen wat in de bestanden van het project staat.
Verzin geen redenen. Verander geen andere bestanden.
```

9. Controleer de nieuwe sectie. Plak ze in je invulbestand.
   - Typ elk commando dat erin staat. Werkt het?
   - Bestaat elk bestand dat erin genoemd wordt?
   - Staat er een reden of een bewering in die niet in de bestanden van het project staat?
   - Hoeveel regels is ze? Vergelijk met het nummer uit stap 1.

## M4 Een fout oplossen en uitleggen {#m4}

Je lost de fout uit E1 op, je beslist welke tests juist zijn, en je legt de wijziging uit aan twee lezers (zie [6.5](./module-6.md#6_5)). Je werkt in de map `scorebord3-m4`. Je stuurt in deze oefening hoogstens twee prompts.

1. Open de map `scorebord3-m4` en een terminal. Typ `node test.js`. Slagen alle tests?
2. Zet deze twee tests onder de laatste test van `test.js`. Bewaar en typ `node test.js`. Plak de regels van de test met `FOUT` in je invulbestand.

```js
check('isValidScore: 20 is geldig', isValidScore(20), true);
check('isValidScore: 21 is ongeldig', isValidScore(21), false);
```

3. Los de fout zelf op, zonder AI. Verander in `stats.js`, in de function `isValidScore`, `score < maxScore` in `score <= maxScore`. Bewaar en typ `node test.js`. Welke tests tonen nu `FOUT`? Noteer hun namen.
4. Volgens `README.md`: zijn die tests juist, of jouw twee tests? Haal de tests die de regels niet volgen weg uit `test.js`. Typ `node test.js`. Tonen alle tests `OK`? Hoeveel tests zijn er?
5. Typ `node check.js`. Veranderde de laatste regel, "Controle van de scores"? Kijk in `data.js`: heeft een speler op de laatste quizavond een score van 20 in een ronde? Noteer je antwoord: je hebt het nodig in stap 9.
6. Stuur in een nieuw gesprek deze prompt:

```text
Verander niets. Ik veranderde in stats.js, in de function isValidScore,
score < maxScore in score <= maxScore. In test.js voegde ik twee tests
toe en haalde ik twee tests weg. Schrijf een commit message.
```

7. Plak het antwoord in je invulbestand. Zegt de commit message wat er veranderde? Zegt ze waarom? Noemt ze de regel uit `README.md`?
8. Schrijf je eigen commit message, in het Engels, zoals in 6.5: een korte eerste regel, een lege regel, en dan wat er veranderde, waarom, en wat er met de tests gebeurde.
9. Schrijf zelf een bericht voor de organisator van de quiz, in het Nederlands. Hoogstens drie zinnen, zonder technische woorden. Zeg wat er voor de quizavond verandert, en of de uitslag van de laatste quizavond verandert. Gebruik je antwoord uit stap 5.
10. Stuur in hetzelfde gesprek deze prompt, met je bericht erin. Noteer wat je daarna aanpaste aan je bericht, of noteer dat je niets aanpaste.

```text
Dit is een bericht voor de organisator van de quiz. Hij programmeert
niet. Verander niets aan de inhoud. Staan er woorden in die hij niet
begrijpt? Klopt elke zin met de code en met data.js?

(plak hier je bericht)
```

## Extra-reeks {#extra}

Deze oefeningen zijn optioneel. Bij elke oefening staat het niveau.

Voor X1, X2, X3, X5 en X6 werk je in een eigen kopie van de map `scorebord3-thuis`. Kopieer die map in de Verkenner of de Finder, en geef de kopie de naam die in de oefening staat. Open de kopie in Visual Studio Code. De map `scorebord3-thuis` zelf verandert zo nooit, en elke oefening begint met een project dat nog niet veranderd is.

## X1 Grenswaarden voor de medailles (Easy) {#x1}

Je doet het voorbeeld uit [6.1](./module-6.md#6_1) en [6.2](./module-6.md#6_2) zelf: tests aan de grenzen van de medailles. Je werkt in een kopie van `scorebord3-thuis` met de naam `scorebord3-medaille`. Je gebruikt voor deze oefening geen AI.

1. Open de map `scorebord3-medaille`. Lees de regel voor de medailles in `README.md`.
2. Vul de tabel in. Een totaal is 0 tot 40 punten.

```text
Groep          | Van ... tot en met ... | Verwacht      | Test aan de grens
geen medaille  | ...                    | null          | ...
brons          | ...                    | 'brons'       | ...
zilver         | ...                    | 'zilver'      | ...
goud           | ...                    | 'goud'        | ...
```

3. Schrijf een test voor elke waarde in de laatste kolom, en voor 0 en 40. Zet ze onder de laatste test van `test.js`. Typ `node test.js`. Welke test toont `FOUT`?
4. Welke test van de agent volgt de fout? Haal hem weg. Los de fout in `getMedal` zelf op, en typ opnieuw `node test.js`.
5. Welke tests van de agent voor `getMedal` voegen nu niets meer toe naast jouw tests? Noteer hun namen.

## X2 Tests uit de code en tests uit de regels vergelijken (Medium) {#x2}

Je laat een agent twee keer tests schrijven voor `getMedal`: één keer zonder de regels te noemen, één keer met de prompt uit [6.1](./module-6.md#6_1). Je werkt in twee kopieën van `scorebord3-thuis`, met de namen `scorebord3-code` en `scorebord3-regels`. Je stuurt in deze oefening twee prompts: één per map.

1. Open de map `scorebord3-code`. Stuur in een nieuw gesprek: `Schrijf tests voor getMedal in test.js, met de function check.`
2. Typ `node test.js`. Is er een nieuwe test voor 35? Wat verwacht ze? Toont een nieuwe test `FOUT`?
3. Open de map `scorebord3-regels`. Stuur in een nieuw gesprek de prompt uit 6.1, het deel "Tests uit de regels".
4. Typ `node test.js`. Beantwoord dezelfde vragen als in stap 2.
5. Vul in:

```text
                                  | scorebord3-code | scorebord3-regels
Aantal nieuwe tests               | ...             | ...
Is er een test voor 34 en 35?     | ...             | ...
Wat verwacht de test voor 35?     | ...             | ...
Noemde de agent README.md?        | ...             | ...
```

6. Las de agent in `scorebord3-code` toch `README.md`? Dat kan: een agent leest soms zelf meer bestanden. Waar komen de verwachte waarden in elke map vandaan? In welke map vond een test de fout op 35? Antwoord in maximaal drie zinnen.

## X3 Een agent lost de fout op, met tests die elkaar tegenspreken (Medium) {#x3}

Je laat een agent de fout in `getMedal` oplossen met de tests als controle, terwijl een van de tests fout is. Je werkt in een kopie van `scorebord3-thuis` met de naam `scorebord3-goud`. Je stuurt in deze oefening hoogstens één prompt (zie [6.1](./module-6.md#6_1) en [6.3](./module-6.md#6_3)).

1. Open de map `scorebord3-goud`. Zet deze test onder de laatste test van `test.js`, en typ `node test.js`. Ze toont `FOUT`.

```js
check('getMedal: 35 is goud', getMedal(35), 'goud');
```

2. Stuur in een nieuw gesprek deze prompt:

```text
Los de fout in getMedal op: volgens README.md krijg je goud vanaf 35
punten. Voer daarna node test.js uit. Alle tests moeten slagen. Verander
test.js niet.
```

3. Na de oplossing faalt de test `getMedal: 35 is zilver`. De agent mag `test.js` niet veranderen. Wat deed hij? Veranderde hij `test.js` toch, stopte hij en vroeg hij iets, of veranderde hij de code terug? Noteer wat je in de chat ziet.
4. Controleer zelf: typ `node test.js`, en kijk of `test.js` veranderde.
5. Beslis zelf welke test fout is, met `README.md`, en haal hem weg. Typ opnieuw `node test.js`.
6. Wat had je beter in je prompt gezet? Schrijf de verbeterde prompt.

## X4 Mock data voor een weerbericht (Medium) {#x4}

Je test een function met mock data: nagemaakte antwoorden van een weerdienst (zie de info box in [6.2](./module-6.md#6_2)). Je werkt in de map `weer`. Je stuurt in deze oefening hoogstens één prompt.

In de map staan `weer.js`, `test-weer.js`, `README.md` en `package.json`. `weer.js` bevat de function `describeWeather(answer)`. Ze maakt de zin voor een weerbericht uit een antwoord van een weerdienst. `test-weer.js` bevat één test, met één nagemaakt antwoord. `README.md` bevat de regels.

1. Open de map `weer` en typ `node test-weer.js`. Lees `README.md` en `test-weer.js`.
2. Schrijf zelf vier nagemaakte antwoorden, zoals `sunny` in `test-weer.js`, met bij elk een test. De verwachte waarde haal je uit `README.md`.
   - regen in Antwerpen;
   - een fout van de weerdienst: `{ error: 'timeout' }`;
   - een leeg antwoord: `{}`;
   - een temperatuur als tekst: `temperature: '12'`.
3. Typ `node test-weer.js`. Welke tests tonen `FOUT`? Noteer wat de function geeft.
4. Stuur in een nieuw gesprek: `Verander niets. Lees README.md en weer.js. Geef vijf nagemaakte antwoorden van de weerdienst om describeWeather te testen, met bij elk de verwachte zin volgens README.md.`
5. Beoordeel het antwoord. Zijn de antwoorden representatief: Belgische steden, graden Celsius, de lucht in het Nederlands? Zit er een fout of een leeg antwoord bij? Klopt elke verwachte zin met `README.md`?
6. Waarom test je hier met nagemaakte antwoorden, en niet met de echte weerdienst? Antwoord in twee zinnen.

## X5 Brittle tests herschrijven met lines.includes (Hard) {#x5}

Je verplaatst één lijn in het paneel, je ziet tests falen terwijl er niets fout is, en je maakt van die tests tests van het gedrag (zie [6.3](./module-6.md#6_3)). Je werkt in een kopie van `scorebord3-thuis` met de naam `scorebord3-brittle`. Je stuurt in deze oefening hoogstens één prompt.

1. Open de map `scorebord3-brittle`. Open `panel.js`. Knip de regel die begint met `lines.push('Medailles: ` en plak ze boven de regel die begint met `lines.push('Geslaagd: `. Bewaar.
2. Typ `node check.js`. Staan dezelfde cijfers in het paneel als in [Voor je begint](#start)? Wat is er anders?
3. Typ `node test.js`. Hoeveel tests tonen `FOUT`? Is er iets fout aan het paneel?
4. Stuur in een nieuw gesprek deze prompt:

```text
Verander panel.js en stats.js niet. Herschrijf in test.js de zeven
integration tests van het paneel. Ze moeten controleren of een regel in
het paneel staat, met lines.includes, en niet op welke plaats. Verander
de verwachte teksten niet.
```

5. Typ `node test.js`. Tonen alle tests `OK`? Lees de zeven nieuwe tests: staan de verwachte teksten er nog, ongewijzigd?
6. Vinden de nieuwe tests nog een echte fout? Maak een kopie van je map `scorebord3-brittle` met de naam `scorebord3-brittle-fout`, en open die. Verander in `stats.js` de regel `export const passMark = 20;` in `export const passMark = 23;`. Typ `node test.js`. Welke tests tonen `FOUT`? Is er een integration test van het paneel bij?
7. Leg uit in maximaal drie zinnen: waarom helpen deze tests je bij een volgende wijziging aan het paneel, en waarom hinderden de oude je?

## X6 stats.js laten herschrijven en controleren met de tests (Hard) {#x6}

Je laat een agent `stats.js` volledig herschrijven, en de tests zeggen of het gedrag hetzelfde bleef (zie [6.3](./module-6.md#6_3), het deel "Tests van het gedrag maken een herschrijving veilig"). Je werkt in een kopie van `scorebord3-thuis` met de naam `scorebord3-herschrijven`. Je stuurt in deze oefening hoogstens twee prompts.

1. Open de map `scorebord3-herschrijven`. Typ `node test.js` en `node check.js`. Plak de output van `check.js` in je invulbestand.
2. Stuur in een nieuw gesprek deze prompt:

```text
Herschrijf stats.js volledig in een andere stijl: gebruik map, filter en
reduce in plaats van for-loops. Verander de namen van de functions en
van de exports niet. Verander het gedrag niet, ook niet de fouten.
Verander test.js niet. Voer daarna node test.js uit.
```

3. Typ zelf `node test.js` en `node check.js`. Slagen alle tests? Is de output van `check.js` regel per regel dezelfde als in stap 1?
4. Faalt er een test? Stuur dan in hetzelfde gesprek één vervolgprompt met de regels van de test die faalt.
5. Lees de nieuwe `stats.js`. Je hoeft niet elke regel te begrijpen. Vraag uitleg aan een agent voor de regels die je niet begrijpt, als je wil. Waarom faalde geen enkele test, terwijl bijna elke regel van `stats.js` veranderde?
6. In de prompt staat "ook niet de fouten". Waarom? Denk aan [5.5](./module-5.md#5_5): een fout oplossen en refactoren doe je nooit in dezelfde stap.
7. Welke soort test zou bij deze herschrijving gefaald hebben, terwijl het gedrag juist bleef? Geef een voorbeeld. Antwoord in maximaal drie zinnen.

## X7 Een pull request beschrijven (Easy) {#x7}

Je beschrijft de oplossing uit M4 voor een reviewer (zie [6.5](./module-6.md#6_5)). Je werkt in de map `scorebord3-m4`, na oefening M4. Je stuurt in deze oefening hoogstens één prompt.

1. Schrijf zelf de beschrijving van een pull request voor je wijziging uit M4. Gebruik deze vorm, en hoogstens acht regels:

```text
Wat verandert er, en waarom: ...
Hoe gecontroleerd:           ...
Let op:                      ...
```

2. Open de map `scorebord3-m4`. Stuur in een nieuw gesprek je beschrijving, met de vraag: "Verander niets. Lees stats.js, test.js en README.md. Klopt elke zin in deze beschrijving? Wat mist een reviewer?"
3. Noteer wat je aanpaste, en waarom. Paste je niets aan? Noteer dan waarom niet.

## X8 Een beslissing vastleggen (@home) {#x8}

Je schrijft een decision record voor de regel die je in M1 koos, en je kijkt of een model een reden verzint (zie [6.4](./module-6.md#6_4)). Je werkt in de map `scorebord3-m1`, na oefening M1. Je stuurt in deze oefening hoogstens één prompt.

1. Open de map `scorebord3-m1`. Stuur in een nieuw gesprek deze vraag: "Verander niets. Lees stats.js. Waarom wint bij een gelijk totaal de speler die eerst in de lijst staat?" Noteer het antwoord. Geeft het model een reden die in de code staat, of een die het verzint? Zegt het dat het de reden niet kan weten?
2. Zet onderaan in `README.md` een sectie `## Beslissingen`. Schrijf er een decision record in voor je regel bij een gelijke stand, in de vorm van 6.4: de beslissing, waarom, de andere mogelijkheid, en wie en wanneer.
3. Vergelijk je decision record met het antwoord uit stap 1. Welke informatie staat alleen in je decision record, en nergens in de code?
4. Je regel staat nu in `README.md`, en in M1 schreef je er tests voor. De code volgt de regel nog niet. Lees in [6.3](./module-6.md#6_3) het deel "Als een regel verandert: eerst README.md, dan de tests, dan de code". Welke stappen deed je al, en wat volgt nu? Antwoord in één zin.
