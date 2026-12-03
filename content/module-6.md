---
module: 6
order: 1
moduleTitle: "6: Tests en documentatie met AI"
published: true
---

# Module 6: Tests en documentatie met AI

In module 5 schreef je je eerste tests voor het scorebord. In deze module krijgt het project een versie 3. Je collega bouwde er medailles bij en een controle van de scores, en liet een agent tests schrijven. Alle tests slagen. Toch zitten er twee fouten in de nieuwe code.

Een agent schrijft in korte tijd veel tests en pagina's documentatie. Zo heb je snel tests en documentatie die vroeger vaak niet geschreven werden. In deze module leer je wat je de agent daarvoor geeft: de regels van het project, de juiste testdata en een duidelijke lezer. Je leert ook hoe je beoordeelt wat je krijgt: welke tests een fout vinden, welke tests je mag weghalen, en welke documentatie je zelf schrijft.

### Leerdoelen

Na deze module kan je:

- uitleggen waarom een test die uit de code komt een fout van de code overneemt;
- tests laten genereren uit de regels van een project, en vragen laten stellen over wat de regels niet zeggen;
- testdata kiezen: grenswaarden, edge cases en representatieve data;
- een test beoordelen: is ze valide, is ze betrouwbaar, en voegt ze iets toe?
- test bloat herkennen, en uitleggen waarom tests van het gedrag een grote herschrijving veilig maken;
- code schrijven die zichzelf uitlegt, met namen die zeggen wat iets is of doet;
- beslissen welke documentatie je schrijft en welke uitleg je op vraag aan een agent vraagt;
- gegenereerde documentatie controleren met de code en met de commando's;
- een wijziging uitleggen in een commit message, en in een bericht voor iemand zonder technische achtergrond.

## 6.1 Tests laten genereren: uit de code of uit de regels

Het scorebord heeft een versie 3. Spelers met een hoog totaal krijgen nu een medaille, en `check.js` controleert of elke score in `data.js` mag.

![Acht torens op een rij met links een paneel. In het paneel staat een regel met medailles, en in de lijst van de spelers staat achter drie namen zilver en achter één naam brons](images/module-6/scorebord3.png "Het scorebord, versie 3: medailles in het paneel en in de lijst van de spelers"){width=560}

| Bestand | Nieuw in versie 3 |
| --- | --- |
| `README.md` | twee nieuwe regels: een score is 0 tot en met 20 punten, en de regel voor de medailles |
| `stats.js` | de functions `getMedal`, `countMedals`, `isValidScore` en `findInvalidScores` |
| `panel.js` | een lijn met de medailles in het paneel, en de medaille achter de naam van een speler |
| `check.js` | toont ook de lijst van de spelers, en controleert de scores |
| `test.js` | 19 nieuwe tests, geschreven door een agent |
| `DOCUMENTATIE.md` | een nieuw bestand, gegenereerd door een agent. Je gebruikt het in de oefeningen |

De regel voor de medailles staat in `README.md`:

```text
Medailles: goud vanaf 35 punten, zilver vanaf 30 punten, brons vanaf 25
punten. Met minder dan 25 punten krijg je geen medaille.
```

En dit is de nieuwe function in `stats.js`:

```js
export function getMedal(total) {
  if (total > 35) {
    return 'goud';
  }
  if (total >= 30) {
    return 'zilver';
  }
  if (total >= 25) {
    return 'brons';
  }
  return null;
}
```

### Tests uit de code: alle tests slagen, ook met de fout

Je collega vroeg een agent: "Schrijf tests voor de nieuwe functions in stats.js." De agent las `stats.js` en zette 19 tests in `test.js`. Je voert ze uit met `node test.js`. Alle 39 tests tonen `OK`:

```output
OK    getTotal telt de twee rondes op
...
OK    getMedal: 36 is goud
OK    getMedal: 35 is zilver
OK    getMedal: 27 is brons
...

Alle tests zijn geslaagd.
```

Kijk naar de test `getMedal: 35 is zilver`. Lees de regel in `README.md` opnieuw. Met 35 punten krijg je goud. De test slaagt, en toch zijn de test en de code allebei fout.

De code gebruikt `total > 35`: groter dan 35. Voor 35 zelf geeft ze dus zilver. De agent las de code en schreef op wat de code doet. Zo'n test controleert alleen dat de code doet wat ze nu doet. Zit er een fout in de code, dan zit dezelfde fout in de test.

Daarom haal je de verwachte waarde van een test uit de **specificatie**: de beschrijving van wat de code moet doen. Bij het scorebord zijn dat de regels in `README.md`. In [5.6](./module-5.md#5_6) zag je die regel al. Hier zie je wat er gebeurt als je hem vergeet.

### Tests uit de regels

Een agent kan net zo snel tests schrijven uit de regels. Zeg dan waar de regels staan, en dat de verwachte waarden daaruit komen:

```text
Verander stats.js niet. Lees de regels in README.md. Schrijf tests voor
getMedal in test.js, met de function check. Haal elke verwachte waarde
uit README.md, niet uit de code. Test de grenzen van elke medaille.
Zegt README.md niet wat het juiste resultaat is, schrijf dan geen test,
maar stel me een vraag.
```

Elke zin heeft een reden:

- "Verander stats.js niet": een agent die een test ziet falen, past anders misschien de code aan voor jij de fout gezien hebt.
- "met de function check": zo past de test bij de tests die er al zijn (zie de info box hieronder).
- "uit README.md, niet uit de code": zo komt elke verwachte waarde uit de regels.
- "Test de grenzen": daar zitten vaak fouten. Hoe je die kiest, zie je in [6.2](#6_2).
- "stel me een vraag": zegt `README.md` niets over een geval, dan kiest de agent niet zelf. Hij vraagt het aan jou.

De agent schrijft dan bijvoorbeeld deze tests:

```js
check('getMedal: 24 is geen medaille', getMedal(24), null);
check('getMedal: 25 is brons', getMedal(25), 'brons');
check('getMedal: 29 is brons', getMedal(29), 'brons');
check('getMedal: 30 is zilver', getMedal(30), 'zilver');
check('getMedal: 34 is zilver', getMedal(34), 'zilver');
check('getMedal: 35 is goud', getMedal(35), 'goud');
check('getMedal: 0 is geen medaille', getMedal(0), null);
check('getMedal: 40 is goud', getMedal(40), 'goud');
```

En `node test.js` toont onder meer:

```output
FOUT  getMedal: 35 is goud
      verwacht: goud
      gekregen: zilver

Aantal tests met FOUT: 1
```

Nu zie je de fout. In `test.js` staan nu twee tests die elkaar tegenspreken: `35 is zilver` en `35 is goud`. Welke juist is, zegt `README.md`. De test die de code volgde, haal je weg wanneer je de fout oplost (zie [6.5](#6_5)).

Een agent leest soms zowel de code als `README.md`. Dan kan hij zelf zien dat ze elkaar tegenspreken, en dat zeggen. Dat is nuttig, maar reken er niet op: je prompt zegt waar de verwachte waarden vandaan komen.

### Een gelijk totaal: README.md zegt niet wie wint

Voor elke test moet je het juiste resultaat kennen. Zo merk je welke gevallen niet in de regels staan. Een voorbeeld: twee spelers hebben allebei 34 punten. Wie is de winnaar? `README.md` zegt het niet. De code kiest de speler die eerst in de lijst staat, maar dat staat niet in de regels.

Een model kan zo'n ontbrekende regel opmerken en de vraag stellen. Het kan een antwoord voorstellen, maar het kan niet weten wat de organisator wil: het staat niet in `README.md`, en de organisator heeft het nog niet beslist, dus het staat niet in zijn context (zie [1.4](./module-1.md#1_4)). Kiest een agent zelf, dan test je een regel die de organisator niet gekozen heeft. Bij het scorebord beslist de organisator. Daarna zet je de regel in `README.md`, en pas dan schrijf je de test.

::: info
**Test frameworks.** Het scorebord heeft zijn eigen function `check`. Grotere projecten gebruiken een **test framework**: software die tests uitvoert en het resultaat toont. Node.js heeft er zelf een, `node:test`. Bekende andere zijn Jest en Vitest. Een test in `node:test` ziet er zo uit:

```js
import test from 'node:test';
import assert from 'node:assert';

test('getMedal: 35 is goud', function () {
  assert.strictEqual(getMedal(35), 'goud');
});
```

`assert.strictEqual(a, b)` is een **assertion** (bewering): een controle in een test, hier of `a` en `b` gelijk zijn. Is dat niet zo, dan faalt de test. Het idee is hetzelfde als bij `check`. Vraag je alleen "schrijf tests", dan kiest een agent soms zelf een framework, en heb je plots een tweede manier van testen in je project. Zeg dus welke manier je project gebruikt, in je prompt of in `AGENTS.md`.
:::

Dit betekent voor jou: de verwachte waarde komt uit de regels, niet uit de code. Zeg dat in je prompt, en laat de agent vragen stellen over wat de regels niet zeggen.

### Test jezelf 6.1 – Tests laten genereren {#test-jezelf-6-1-tests-laten-genereren}

```text
Sectie: 6.1
Type: meerkeuze
Vraag: Een agent schrijft 19 tests voor nieuwe code, en alle tests slagen. De agent las alleen de code. Wat weet je? Kies één antwoord.
Opties:
  A. De nieuwe code is correct.
  B. De tests beschrijven wat de code nu doet. Of dat ook is wat de code moet doen, weet je nog niet.
  C. De tests zijn overbodig, want ze slagen toch.
  D. De code is correct voor 19 inputs.
Juist: B
Feedback A: Een test die uit de code komt, neemt een fout van de code over. In 6.1 slaagde `getMedal: 35 is zilver`, terwijl de regels goud zeggen (zie 6.1).
Feedback B: Juist. Pas als de verwachte waarden uit de regels komen, zegt een test of de code klopt (zie 6.1).
Feedback C: De tests kunnen nuttig zijn, maar je controleert eerst waar de verwachte waarden vandaan komen (zie 6.1).
Feedback D: De code geeft voor 19 inputs wat de tests verwachten. Of die verwachting juist is, hangt af van waar ze vandaan komt (zie 6.1).

Sectie: 6.1
Type: meerkeuze
Vraag: In test.js staat `check('getMedal: 35 is zilver', getMedal(35), 'zilver');` en de test slaagt. README.md zegt: goud vanaf 35 punten. Wat is er aan de hand? Kies één antwoord.
Opties:
  A. De test is juist, want ze slaagt.
  B. README.md is fout, want de code en de test zijn het eens.
  C. De code gebruikt `> 35` in plaats van `>= 35`, en de test nam die fout over.
  D. 35 is een edge case, dus de test mag weg.
Juist: C
Feedback A: Slagen bewijst niets als de test de fout van de code volgt (zie 6.1).
Feedback B: De regels bepalen wat juist is, niet de code. Twijfel je aan een regel, dan vraag je het aan wie de regels beslist (zie 6.1).
Feedback C: Juist. De agent schreef op wat de code doet, ook de fout (zie 6.1).
Feedback D: Net aan een grens zitten de fouten. Die test je zeker (zie 6.2).

Sectie: 6.1
Type: meerdere antwoorden
Vraag: Je laat een agent tests schrijven voor getMedal. Welke zinnen in je prompt zorgen ervoor dat de tests een fout in de code kunnen vinden? Kies twee antwoorden.
Opties:
  A. Haal elke verwachte waarde uit README.md, niet uit de code.
  B. Schrijf zoveel mogelijk tests.
  C. Test de grenzen van elke medaille.
  D. Zorg dat alle tests slagen.
Juist: A, C
Feedback A: Juist. Zo volgen de tests de regels, en niet de code (zie 6.1).
Feedback B: Meer tests vinden niet vanzelf meer fouten. Het gaat om de juiste input en de juiste verwachte waarde (zie 6.3).
Feedback C: Juist. De fout van getMedal zit precies op de grens van 35 (zie 6.2).
Feedback D: Dan kan de agent de tests aanpassen aan de code, of de code aan de tests, zonder dat jij de fout ziet (zie 6.1).

Sectie: 6.1
Type: meerkeuze
Vraag: Twee spelers hebben allebei het hoogste totaal. README.md zegt niet wie dan wint. Een agent schrijft tests voor findWinner. Wat wil je dat hij doet? Kies één antwoord.
Opties:
  A. Een test schrijven met de speler die de code nu kiest.
  B. Zelf een redelijke regel kiezen en daar een test voor schrijven.
  C. De vraag stellen. De organisator beslist, en jij zet de regel in README.md voor je er een test voor schrijft.
  D. Niets: gelijke stand komt nooit voor.
Juist: C
Feedback A: Dan test je wat de code nu doet, niet een regel uit README.md (zie 6.1).
Feedback B: De organisator heeft het nog niet beslist, dus het staat nergens in de context van het model. De organisator kiest, niet de agent (zie 6.1).
Feedback C: Juist. Bij het schrijven van tests merk je wat niet in de regels staat. De organisator beslist dat (zie 6.1).
Feedback D: Met acht spelers en totalen van 0 tot 40 kan een gelijke stand voorkomen. Dan moet de regel er al zijn (zie 6.1).

Sectie: 6.1
Type: juist/fout
Vraag: Een agent die zowel de code als README.md leest, merkt altijd zelf op dat ze elkaar tegenspreken.
Juist: fout
Feedback: Dat kan gebeuren, en dan is het nuttig. Maar reken er niet op: je prompt zegt waar de verwachte waarden vandaan komen (zie 6.1).

Sectie: 6.1
Type: meerkeuze
Vraag: Je vraagt "Schrijf tests voor stats.js". De agent maakt een nieuw bestand met `import test from 'node:test'`, terwijl je project de function `check` in test.js gebruikt. Wat had je beter gedaan? Kies één antwoord.
Opties:
  A. Niets: elk test framework is even goed.
  B. In je prompt of in AGENTS.md zeggen hoe je project test: met de function check, in test.js.
  C. Het nieuwe bestand houden, en test.js verwijderen.
  D. Geen agent gebruiken voor tests.
Juist: B
Feedback A: Het framework is het probleem niet. Twee manieren van testen in één project wel: je moet nu twee dingen uitvoeren en lezen (zie 6.1).
Feedback B: Juist. Wat je niet zegt, kiest de agent zelf (zie 2.4).
Feedback C: Dan gooi je werkende tests weg voor een framework dat de agent zelf koos (zie 6.1).
Feedback D: Een agent kan snel goede tests schrijven, als je zegt waar de regels staan en hoe je project test (zie 6.1).
```

## 6.2 Testdata: grenswaarden en edge cases

Kijk nog eens naar de tests van je collega voor `getMedal`: 31, 32 en 33, allemaal zilver. Drie tests, en geen enkele vindt de fout. De fout zit op 35, en daar stond alleen een test die de code volgde.

Of een test een fout vindt, hangt af van de input die je kiest. Die input, met de verwachte waarde, heet **testdata**.

### Groepen en grenzen

Volgens de regels hebben alle totalen van 30 tot en met 34 hetzelfde resultaat: zilver. Ze vormen een groep. Test je 31, dan leert 32 je niets nieuws. Fouten zitten vaak op de plaats waar een groep eindigt en de volgende begint. De waarden aan zo'n grens heten **grenswaarden** (boundary values).

Voor `getMedal` zijn er vier groepen, en drie grenzen:

| Groep | Totalen | Verwacht | Test aan de grens |
| --- | --- | --- | --- |
| geen medaille | 0 tot en met 24 | `null` | 24 |
| brons | 25 tot en met 29 | `'brons'` | 25 en 29 |
| zilver | 30 tot en met 34 | `'zilver'` | 30 en 34 |
| goud | 35 tot en met 40 | `'goud'` | 35 |

Neem aan elke grens de waarde aan de twee kanten, en de kleinste en grootste waarde die kan: 0 en 40. Dat zijn acht tests, en het zijn precies de acht tests uit [6.1](#6_1). Ze vonden de fout, waar de drie tests met 31, 32 en 33 ze niet vonden.

Een fout aan een grens is vaak `>` waar `>=` moest staan, of `<` waar `<=` moest staan. Lees in een regel daarom altijd of de grens zelf meetelt. "Vanaf 35" en "tot en met 20" tellen mee. "Boven 35" en "onder 20" tellen niet mee.

### Edge cases

Grenswaarden gaan over getallen. Een **edge case** is breder: input die afwijkt van wat je normaal verwacht (zie [2.6](./module-2.md#2_6)). Voor het scorebord zijn dit de edge cases die je test:

| Edge case | Voorbeeld | Waarom |
| --- | --- | --- |
| een lege lijst | `getHighest([])` | er is niets om te berekenen. Volgens `AGENTS.md` geeft de function dan `null` |
| één speler | `findWinner` met een lijst van één speler | het eerste element is ook het laatste |
| een gelijke stand | twee spelers met 34 punten | de regels zeggen niet wie wint (zie [6.1](#6_1)) |
| een gemiste ronde | `rounds: [12, 0]` | 0 is een geldige score, en geen lege plaats |

De scores -1, 0, 20 en 21 zijn geen edge cases maar grenswaarden: de twee grenzen van een geldige score. Die vind je met de groepen en grenzen van hierboven.

### Representatieve data

De spelers in `test.js` heten Mila, Sem en Lina. Dat zijn korte namen en gewone getallen. Dat is prima voor een test van een berekening. Maar de organisator typt ook namen zoals Ségolène Van den Broeck en Jan-Willem. Testdata is **representatief** als ze lijkt op wat er in het echt binnenkomt: namen met accenten, spaties en koppeltekens, lange namen, een score van 0.

Testdata die je laat genereren, bevat soms alleen gewone gevallen, zoals "Player 1" en "Player 2". Vraag dus expliciet naar de groepen, de grenzen en de edge cases, en zeg waar de regels staan:

```text
Verander niets. Geef testdata voor isValidScore. Lees de regel voor een
geldige score in README.md. Geef per groep één waarde, en aan elke grens
de waarden aan de twee kanten. Geef bij elke input de verwachte waarde
en de zin uit README.md waar ze vandaan komt.
```

Je vraagt bij elke verwachte waarde de zin uit de regels. Zo kan je elke waarde zelf controleren, in een paar seconden.

::: info
**Mock data.** Het scorebord haalt zijn scores uit een bestand. Veel apps vragen hun data aan een server, bijvoorbeeld een weerdienst. Een test die die echte server gebruikt, faalt als de server traag is of uitvalt, en geeft elke dag ander weer. Daarom gebruik je in zo'n test **mock data**: nagemaakte antwoorden van de server, die je zelf in de test zet. Zo test je ook antwoorden die de echte server zelden geeft, zoals een fout of een leeg antwoord. Ook voor mock data geldt: is ze representatief? Oefening X4 gaat erover.
:::

Dit betekent voor jou: test niet veel inputs, maar de juiste. Zoek de groepen, test aan elke grens de twee kanten, en voeg de edge cases toe.

### Test jezelf 6.2 – Testdata: grenswaarden en edge cases {#test-jezelf-6-2-testdata-en-mock-data}

```text
Sectie: 6.2
Type: meerkeuze
Vraag: De regel is: brons vanaf 25 punten, zilver vanaf 30 punten. Met welke testdata vind je een fout in de grens tussen brons en zilver het zekerst? Kies één antwoord.
Opties:
  A. 26, 27 en 28.
  B. 29 en 30.
  C. 10, 20 en 40.
  D. 31, 32 en 33.
Juist: B
Feedback A: Die drie zitten in dezelfde groep: brons. Ze vinden geen fout aan de grens (zie 6.2).
Feedback B: Juist. Je test de waarde aan de twee kanten van de grens (zie 6.2).
Feedback C: Geen van die drie ligt bij de grens tussen brons en zilver (zie 6.2).
Feedback D: Dat zijn de tests van de agent: allemaal zilver, en geen grens (zie 6.2).

Sectie: 6.2
Type: numeriek
Vraag: Een score is geldig van 0 tot en met 20 punten. Wat is de grootste geldige score? Typ een getal.
Juist: 20
Feedback: "Tot en met 20" betekent dat 20 zelf meetelt. Test dus 20 (geldig) en 21 (ongeldig) (zie 6.2).

Sectie: 6.2
Type: categoriseren
Vraag: Is elke input een grenswaarde of een edge case voor het scorebord?
Indeling:
  getMedal(24) en getMedal(25) → grenswaarde
  isValidScore(20) en isValidScore(21) → grenswaarde
  getHighest([]) → edge case
  twee spelers met hetzelfde hoogste totaal → edge case
Feedback: Een grenswaarde ligt waar een groep van getallen eindigt en de volgende begint. Een edge case is breder: input die afwijkt van wat je normaal verwacht, zoals een lege lijst (zie 6.2).

Sectie: 6.2
Type: meerkeuze
Vraag: Waarom vraag je een agent bij elke verwachte waarde de zin uit README.md waar ze vandaan komt? Kies één antwoord.
Opties:
  A. Dan wordt de test sneller.
  B. Dan kan je elke verwachte waarde snel zelf controleren met de regels.
  C. Dan hoef je de testdata niet meer te lezen.
  D. Dan schrijft de agent meer tests.
Juist: B
Feedback A: De snelheid van een test verandert niet (zie 6.2).
Feedback B: Juist. De verwachte waarde moet uit de regels komen. Met de zin erbij zie je meteen of dat zo is (zie 6.2).
Feedback C: Je leest ze nog altijd, maar je controleert ze sneller (zie 6.2).
Feedback D: Het gaat niet om meer tests, maar om juiste tests (zie 6.2).

Sectie: 6.2
Type: meerdere antwoorden
Vraag: De organisator typt de namen van de spelers zelf in. Welke testdata maken een test van getPlayerLines representatiever? Kies twee antwoorden.
Opties:
  A. Een naam met een accent en een spatie, zoals Ségolène Van den Broeck.
  B. Tien extra spelers met de naam Player.
  C. Een speler met een gemiste ronde: rounds: [12, 0].
  D. Dezelfde speler honderd keer.
Juist: A, C
Feedback A: Juist. Accenten, spaties en lange namen komen in het echt voor (zie 6.2).
Feedback B: Meer van hetzelfde soort data voegt geen variatie toe (zie 6.2).
Feedback C: Juist. Een gemiste ronde komt in het echt voor, en 0 is een geldige score (zie 6.2).
Feedback D: Herhaling voegt geen variatie toe (zie 6.2).

Sectie: 6.2
Type: meerkeuze
Vraag: Waarom gebruik je mock data in een test van code die het weer vraagt aan een weerdienst? Kies één antwoord.
Opties:
  A. Een echte weerdienst kan traag zijn, uitvallen of elke dag iets anders geven. Dan zegt een falende test niets over je code.
  B. Mock data is altijd juister dan echte data.
  C. Een weerdienst mag je niet gebruiken in een app.
  D. Mock data maakt de app sneller voor de gebruiker.
Juist: A
Feedback A: Juist. Met mock data hangt het resultaat van je test alleen af van je eigen code. Je kan ook een fout of een leeg antwoord testen (zie 6.2).
Feedback B: Mock data is nagemaakt. Ze is zo goed als jij ze maakt (zie 6.2).
Feedback C: De app gebruikt de echte dienst. Alleen de test gebruikt mock data (zie 6.2).
Feedback D: Mock data gebruik je alleen in tests, niet in de app (zie 6.2).
```

## 6.3 Tests beoordelen en overbodige tests weghalen

Je collega kreeg 19 tests. Na 6.1 en 6.2 weet je dat er minstens één fout is, en dat er drie hetzelfde testen. Hoe beoordeel je de rest?

### Drie vragen bij elke test

1. **Is de test valide?** Ze controleert wat haar naam zegt, en ze faalt als de code fout is. Een test die de code volgt in plaats van de regels, is niet valide. Een te zwakke controle ook.
2. **Is de test betrouwbaar?** Ze geeft altijd hetzelfde resultaat, zolang de code niet verandert.
3. **Voegt de test iets toe?** Ze controleert iets wat geen andere test controleert.

En voor alle tests samen: is de reeks **volledig**? Dekt ze de groepen, de grenzen en de edge cases uit [6.2](#6_2)?

### Voorbeeld: de tests voor getMedal beoordelen

Dit zijn de tests van de agent voor `getMedal`, met één test erbij die `data.js` gebruikt:

```js
check('getMedal geeft een tekst', typeof getMedal(31), 'string');
check('getMedal: 31 is zilver', getMedal(31), 'zilver');
check('getMedal: 32 is zilver', getMedal(32), 'zilver');
check('getMedal: 33 is zilver', getMedal(33), 'zilver');
check('getMedal: 36 is goud', getMedal(36), 'goud');
check('getMedal: 35 is zilver', getMedal(35), 'zilver');
check('getMedal: 27 is brons', getMedal(27), 'brons');
check('getMedal: 10 is geen medaille', getMedal(10), null);
check('getMedal geeft iets terug', getMedal(40) !== undefined, true);
check('de winnaar van de quizavond is Noor', findWinner(players).name, 'Noor');
```

| Test | Oordeel |
| --- | --- |
| `geeft een tekst` | Te zwak. Ze slaagt ook als `getMedal(31)` `'brons'` geeft. Ze controleert de soort van het resultaat, niet de waarde. |
| `31`, `32` en `33` | Valide, maar drie keer dezelfde groep. Eén is genoeg. |
| `36` en `27` | Valide, maar geen grens. 35 en 25 zeggen meer. |
| `35 is zilver` | Niet valide: ze volgt de code, en de regels zeggen goud. |
| `10` | Valide. Ze test de groep zonder medaille, maar 24 zegt meer. |
| `geeft iets terug` | Bijna zinloos. Ze slaagt voor elk resultaat behalve `undefined`, ook voor `'brons'` en `null`. |
| `de winnaar is Noor` | Niet betrouwbaar. Ze gebruikt `data.js`, en de scores in dat bestand veranderen na elke quizavond. Volgende week faalt ze, terwijl de code nog altijd juist is. |
| ontbreekt | De grenzen 24 en 25, 29 en 30, 34 en 35, en de kleinste en grootste waarde: 0 en 40. |

Naast de acht tests van de grenzen uit [6.1](#6_1) voegt geen van de negen tests van `getMedal` nog iets toe. Elke groep heeft daar al een test, aan de twee kanten van de grens. Acht tests die elk een grens controleren, zijn beter dan negen tests die vooral hetzelfde controleren.

Een test die soms slaagt en soms faalt, terwijl er niets veranderde: niet de code en niet de input, heet een **flaky test**. Dat gebeurt vaak bij tests die afhangen van de tijd, van een willekeurig getal of van een server. De test met `data.js` is geen flaky test, maar ze is ook niet betrouwbaar: ze faalt zodra de data verandert, terwijl de code juist is. Zulke tests zijn gevaarlijk: na een tijd let je niet meer op hun `FOUT`. Faalt zo'n test door een echte fout, dan mis je die ook.

### Test bloat: overbodige tests

Een agent kan in korte tijd tests schrijven voor elke function, en voor elke function een hele reeks. Dat lijkt veilig. Maar elke test is code: iemand moet ze lezen, uitvoeren en aanpassen als de regels veranderen. Een project met veel tests die niets toevoegen, heeft last van **test bloat** (overbodige tests).

Je herkent test bloat aan drie dingen:

- **Tests van het vanzelfsprekende.** `typeof getMedal(31) === 'string'` en "geeft iets terug". De test `getMedal: 31 is zilver` controleert al dat het resultaat een tekst is: `check` vergelijkt ook de soort. In een taal met types, zoals TypeScript of Java, controleert de compiler bovendien welke soort een function kan teruggeven, nog voor er één test loopt.
- **Veel tests uit dezelfde groep.** 31, 32 en 33 vinden samen niet meer dan 31 alleen.
- **Tests die vastleggen hoe de code werkt, in plaats van wat ze doet.** Daarover gaat het volgende stuk.

### Brittle tests: de plaats testen in plaats van de inhoud

De integration tests uit [5.6](./module-5.md#5_6) controleren het paneel per plaats:

```js
check('paneel: de winnaar', lines[6], 'Winnaar: Lina (35)');
```

Stel dat de organisator de lijn met de medailles bovenaan wil. Je verplaatst daarvoor één `lines.push` in `panel.js`. Het paneel toont daarna nog altijd dezelfde, juiste cijfers. Toch toont `node test.js`:

```output
FOUT  paneel: het aantal geslaagde spelers
      verwacht: Geslaagd: 2 van 3
      gekregen: Medailles: 0 goud, 1 zilver, 0 brons
...
FOUT  paneel: de winnaar
      verwacht: Winnaar: Lina (35)
      gekregen: Laagste totaal: 13

Aantal tests met FOUT: 7
```

Zeven tests falen, en er is niets fout. In [5.6](./module-5.md#5_6) was dat geen probleem: het paneel had één vaste volgorde. Nu verandert de volgorde, en dan zie je dat de tests de plaats van een lijn in het paneel controleren, niet de inhoud. De regels in `README.md` zeggen niets over de volgorde van het paneel.

Een test die faalt terwijl het gedrag juist is, heet een **brittle test** (broze test). Met veel brittle tests kan je bijna niets veranderen zonder dat tests falen. Wie een wijziging wil doen, moet eerst tientallen tests aanpassen. Dan gebeurt een van twee dingen: niemand durft nog iets te veranderen, of iemand past de tests telkens aan tot ze slagen. In het tweede geval vinden de tests geen fouten meer.

Een betere test controleert wat de regels vragen: staat de lijn met de winnaar in het paneel, op welke plaats ook?

```js
check('paneel: de winnaar', lines.includes('Winnaar: Lina (35)'), true);
```

`lines.includes(x)` geeft `true` als de lijst `lines` de tekst `x` bevat. Deze test faalt als de winnaar of zijn totaal fout is. Ze faalt niet als de lijn verschuift. Wil de organisator later wel een vaste volgorde, dan zet hij die in de regels, en dan test je ze ook.

### Tests van het gedrag maken een herschrijving veilig

Tests van het gedrag helpen je bij een grote verandering: ze tonen of het resultaat hetzelfde bleef. Dat werkt alleen als ze het **gedrag** testen: deze input geeft deze output. Hoe de code dat doet, maakt voor zo'n test niet uit. Je kan de code herschrijven, met andere functions of in een andere taal, en dezelfde tests vertellen of het resultaat nog klopt. Dat deed je op kleine schaal al bij de refactoring in [5.5](./module-5.md#5_5).

Op grote schaal gebeurt dat ook:

- Bun, een JavaScript runtime zoals Node.js, werd in 2026 herschreven van de programmeertaal Zig naar Rust, voor een groot deel door agents. Een belangrijke reden waarom dat lukte: de tests van Bun zijn in TypeScript geschreven, niet in Zig. Ze testen wat Bun doet, niet hoe. Dezelfde tests konden dus controleren of de nieuwe versie hetzelfde deed als de oude.
- Microsoft zette de compiler van TypeScript over naar de programmeertaal Go. TypeScript 7 verscheen in juli 2026 ([Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)). Tijdens het werk vergeleek het team de nieuwe compiler met de oude op ongeveer 20 000 bestaande tests.

Bronnen: [Bun in Rust](https://bun.com/blog/bun-in-rust) (Bun, juli 2026) en [Progress on TypeScript 7](https://devblogs.microsoft.com/typescript/progress-on-typescript-7-december-2025/) (Microsoft, december 2025).

Tests die slagen, bewijzen nog altijd alleen wat ze testen (zie [5.6](./module-5.md#5_6)). Ook na zo'n herschrijving kan er een fout zitten waar geen test kijkt. Maar zonder tests van het gedrag weet je na een herschrijving bijna niets.

### Als een regel verandert: eerst README.md, dan de tests, dan de code

Een test van het gedrag legt een verwachting vast. Dat is haar taak. Maar soms wil je die verwachting net veranderen. Zegt de organisator volgend jaar "zilver vanaf 28 punten", dan falen de tests van de grenzen, en dat is juist. Je past dan eerst de regel in `README.md` aan, daarna de tests, en pas dan de code.

Bij een grote herschrijving speelt hetzelfde. Wil je het paneel helemaal anders maken, dan falen de tests die de oude vorm controleren. Bekijk ze dan eerst, één voor één: beschrijft deze test een regel die blijft, of een vorm die je net wil veranderen? Een test van een regel die blijft, houd je: die toont of het gedrag hetzelfde bleef. Een test van de oude vorm pas je aan of haal je weg. Doe dat bewust, in een aparte stap, en niet in dezelfde stap als de herschrijving zelf.

Het doel is dus niet minder tests, en ook niet meer tests. Een goede test controleert gedrag uit de regels, aan een grens of een edge case, en faalt alleen als er echt iets fout is.

### Een agent laten zoeken naar ontbrekende en dubbele tests

Een agent kan tests snel vergelijken met regels. Vraag het hem, en laat hem niets veranderen:

```text
Verander niets. Lees de regels in README.md en de tests van getMedal in
test.js. Welke regels of grenzen testen deze tests niet? Welke tests
controleren hetzelfde als een andere test? Welke test volgt de code en
niet de regels?
```

Je krijgt een lijst. Welke tests je toevoegt en welke je weghaalt, beslis jij, met de drie vragen van hierboven.

Dit betekent voor jou: beoordeel elke test op wat ze vindt, niet op hoeveel tests er zijn. Test het gedrag, niet de plaats of de vorm.

### Test jezelf 6.3 – Tests beoordelen {#test-jezelf-6-3-goede-tests}

```text
Sectie: 6.3
Type: categoriseren
Vraag: Wat is het probleem met elke test?
Indeling:
  check('getMedal geeft iets terug', getMedal(40) !== undefined, true); → te zwak
  check('getMedal: 35 is zilver', getMedal(35), 'zilver'); → volgt de code, niet de regels
  check('de winnaar van de quizavond is Noor', findWinner(players).name, 'Noor'); → niet betrouwbaar
  check('getMedal: 32 is zilver', getMedal(32), 'zilver'); naast een test voor 31 → voegt niets toe
Feedback: Een goede test is valide, betrouwbaar en voegt iets toe. Een zwakke controle, die slaagt voor bijna elk resultaat, of een test die de code volgt, is niet valide. Een test op data die verandert, is niet betrouwbaar (zie 6.3).

Sectie: 6.3
Type: meerkeuze
Vraag: Wat is een flaky test? Kies één antwoord.
Opties:
  A. Een test die alleen de happy path test.
  B. Een test die soms slaagt en soms faalt, terwijl er niets veranderde: niet de code en niet de input.
  C. Een test die lang duurt.
  D. Een test die een agent schreef.
Juist: B
Feedback A: Dat is een onvolledige reeks tests, geen flaky test (zie 6.3).
Feedback B: Juist. Dat gebeurt vaak bij tests die afhangen van de tijd, van een willekeurig getal of van een server (zie 6.3).
Feedback C: Een trage test kan perfect betrouwbaar zijn (zie 6.3).
Feedback D: Ook een test van een agent kan betrouwbaar zijn. Flaky gaat over wisselende resultaten (zie 6.3).

Sectie: 6.3
Type: meerkeuze
Vraag: Waarom is een flaky test gevaarlijk? Kies één antwoord.
Opties:
  A. Ze maakt de code trager.
  B. Je leert ze negeren, en dan negeer je ze ook als ze faalt door een echte fout.
  C. Ze verandert de code.
  D. Ze is niet gevaarlijk: je voert ze gewoon opnieuw uit.
Juist: B
Feedback A: Een test verandert niets aan de snelheid van de app (zie 6.3).
Feedback B: Juist. Een test die je niet vertrouwt, waarschuwt je niet meer (zie 6.3).
Feedback C: Een test roept code aan, maar verandert ze niet (zie 6.3).
Feedback D: Opnieuw uitvoeren tot ze slaagt, is precies hoe je een echte fout mist (zie 6.3).

Sectie: 6.3
Type: meerkeuze
Vraag: De organisator wil de lijn met de medailles bovenaan in het paneel. Na die wijziging falen zeven tests, terwijl het paneel juist is. Wat zegt dat over die tests? Kies één antwoord.
Opties:
  A. Ze zijn goed: ze merkten de wijziging op.
  B. Ze testen de plaats van een lijn in het paneel in plaats van de inhoud. Ze falen terwijl er niets fout is.
  C. De wijziging moet ongedaan gemaakt worden.
  D. De tests zijn flaky.
Juist: B
Feedback A: Een test hoort te falen als het gedrag fout is. Hier is het gedrag juist (zie 6.3).
Feedback B: Juist. Dat zijn brittle tests. Een test met `lines.includes(...)` controleert de inhoud, op welke plaats ook (zie 6.3).
Feedback C: De organisator mag het paneel anders willen. De regels zeggen niets over de volgorde: de tests zijn het probleem (zie 6.3).
Feedback D: Ze falen elke keer, niet af en toe. Ze zijn niet flaky, wel brittle: te strikt over de plaats (zie 6.3).

Sectie: 6.3
Type: meerkeuze
Vraag: Bun werd herschreven van Zig naar Rust. Welke eigenschap van de tests maakte dat een belangrijke hulp? Kies één antwoord.
Opties:
  A. Er waren heel weinig tests.
  B. De tests waren in Zig geschreven.
  C. De tests testten het gedrag van Bun, en waren in een andere taal geschreven dan Bun zelf. Ze konden dus de oude en de nieuwe versie controleren.
  D. De tests controleerden hoe de code intern werkte.
Juist: C
Feedback A: Het waren er veel. Het ging om wat ze testten (zie 6.3).
Feedback B: De tests waren in TypeScript geschreven. Daardoor hingen ze niet af van de taal van Bun (zie 6.3).
Feedback C: Juist. Een test van het gedrag weet niet hoe of in welke taal de code geschreven is (zie 6.3).
Feedback D: Tests die vastleggen hoe de code werkt, falen bij elke herschrijving. Die helpen net niet (zie 6.3).

Sectie: 6.3
Type: meerdere antwoorden
Vraag: Welke tests zijn test bloat in het scorebord? Kies twee antwoorden.
Opties:
  A. Een test die controleert dat isValidScore een boolean geeft.
  B. Een test voor getMedal(34) en een test voor getMedal(35).
  C. Een test voor isValidScore(10), naast tests voor 15 en 19.
  D. Een regression test voor een fout die al eens opgelost is.
Juist: A, C
Feedback A: Juist. Dat test het vanzelfsprekende: een test zoals `isValidScore(10)` is `true` controleert al dat het resultaat een boolean is, want `check` vergelijkt ook de soort (zie 6.3).
Feedback B: Dat zijn de twee kanten van een grens. Precies daar zat de fout (zie 6.2).
Feedback C: Juist. 10, 15 en 19 zitten in dezelfde groep. Samen vinden ze niet meer dan één van de drie (zie 6.3).
Feedback D: Een regression test bewaakt een fout die echt gebeurde. Die test houd je (zie 5.6).
```

## 6.4 Documentatie: wat je opschrijft en wat je aan een agent vraagt

**Documentatie** is tekst over een project voor wie later komt: een collega, jij zelf over een halfjaar, of een agent. Vroeger schreef je documentatie vooral zodat iemand anders de code kon begrijpen zonder ze te lezen. Nu kan je dat ook aan een agent vragen. Een agent leest een function en legt ze je uit op het niveau dat je vraagt (zie [4.1](./module-4.md#4_1)). Die uitleg veroudert niet: de agent leest de code van nu. Maar ze beschrijft wat de code doet, niet wat ze moet doen. Daarvoor heb je de regels nodig. En ook een uitleg kan fout zijn: controleer wat belangrijk is (zie [1.7](./module-1.md#1_7)).

Daarom schrijf je andere documentatie dan vroeger.

### Namen die zeggen wat iets doet

Goede namen in de code zijn ook documentatie. Vergelijk:

```js
function f(t) {
  return t >= 20;
}
```

```js
function hasPassed(total) {
  return total >= passMark;
}
```

De twee doen hetzelfde. In de tweede zeggen de namen wat de function doet, wat ze krijgt en waar de grens vandaan komt. Je hebt geen commentaar nodig. Dat zag je al bij leesbaarheid in [4.4](./module-4.md#4_4).

Een agent heeft daar net zoveel aan als jij. Een model leest de namen in de code als deel van zijn context. Heet een function `hasPassed`, dan staat in de naam waarvoor ze dient. Heet ze `f`, dan moet het model dat afleiden uit hoe ze gebruikt wordt, en kan het verkeerd raden. Goede namen zijn dus documentatie voor iedereen die de code leest: jij, een collega en een agent.

Wat een naam niet kan zeggen, is waarom iets zo is. Daarvoor schrijf je een comment, of iets in `README.md`. Daarover gaat de rest van deze sectie.

### Wat de code doet: vraag het aan een agent

Wat een function doet, met welke parameters en wat ze teruggeeft, kan je afleiden uit de code. Vroeger schreef je dat op, bijvoorbeeld in een commentaarblok boven elke function. Dat heet **JSDoc** in JavaScript. In Python heet zoiets een **docstring**. Een agent schrijft zo'n blok in korte tijd. Laat je er een maken voor `getMedal`, dan krijg je bijvoorbeeld dit. Het staat niet in het project:

```js
/**
 * Gives the medal for a total.
 * @param {number} total - The total of a player, 0 to 40.
 * @returns {string|null} 'goud' for a total above 35, 'zilver' from 30,
 * 'brons' from 25, otherwise null.
 */
```

Lees "above 35". Het model beschreef wat de code doet, met de fout erin. Dat is hetzelfde probleem als bij de tests van [6.1](#6_1): documentatie die uit de code komt, neemt de fouten van de code over. Wie dit commentaar leest, denkt nu dat het zo bedoeld is. Vraag je een agent wat `getMedal` doet, dan krijg je hetzelfde antwoord: boven 35. Ook een uitleg op vraag beschrijft de code, niet de regels.

Er is een tweede probleem. Zulke documentatie veroudert bij elke wijziging. Boven `getHighest` in `stats.js` staat nog:

```js
// Finds the highest total. Sorts the list first.
```

Sinds de oplossing in [5.2](./module-5.md#5_2) sorteert `getHighest` niets meer. De code veranderde, het commentaar niet. Foute documentatie is erger dan geen documentatie: wie ze gelooft, leest de code niet meer.

Voor uitleg over de code geldt daarom:

- Kies namen die zeggen wat iets is of doet. Dan is veel commentaar overbodig.
- Wil je weten wat een function doet, vraag het dan aan een agent. Hij leest de code van nu. Wat de code moet doen, vergelijk je met de regels.
- Schrijf in de code alleen commentaar dat de code zelf niet zegt: **waarom** iets zo is. Bijvoorbeeld: `// A missed round counts as 0 points: the organiser decided this, see README.md.`
- Verandert de code, verander dan het commentaar in dezelfde stap. Of haal het weg.
- Schrijf je code die anderen aanroepen, zoals een library, dan is JSDoc wel nuttig: de editor toont die tekst als hulp bij het typen.

### Wat niet in de code staat: schrijf het op

Sommige dingen staan niet in de code. Een agent kan ze dus ook niet afleiden. Die schrijf je op:

| Wat | Waar | Voorbeeld uit het scorebord |
| --- | --- | --- |
| wat het project doet, en hoe je het start en test | `README.md` | `node server.js`, `node check.js`, `node test.js` |
| de regels: wat de code moet doen | `README.md` | goud vanaf 35 punten |
| de afspraken voor wie aan de code werkt: structuur, namen, wat niet mag | `AGENTS.md` (zie [2.4](./module-2.md#2_4)) | `stats.js` bevat geen three.js en geen HTML |
| beslissingen, en waarom ze genomen zijn | een **decision record** | een gemiste ronde telt als 0 punten |

De regels in `README.md` heb je al gebruikt: het zijn de specificatie voor je tests. Ze zijn het belangrijkste stuk documentatie van het project.

Een **decision record** (ook: architecture decision record of **ADR**) is een korte notitie over één beslissing: wat besliste je, waarom, en welke andere mogelijkheid was er? Bijvoorbeeld:

```text
Beslissing: een gemiste ronde telt als 0 punten.
Waarom: de organisator wil dat elke speler in de rangschikking staat.
Andere mogelijkheid: de speler telt niet mee voor het gemiddelde van
die ronde.
Wie en wanneer: de organisator, na de quizavond van november.
```

In de code zie je alleen `0`. Waarom het 0 is, zie je nergens. Zonder dit record vraagt een collega, of een agent, het opnieuw, of verandert hij het.

### AGENTS.md en README.md kort houden

Een agent harness zoals GitHub Copilot leest `AGENTS.md` aan het begin van elk gesprek (zie [2.4](./module-2.md#2_4)). Daarom zijn deze bestanden nuttig. In [6.1](#6_1) schreef de agent pas juiste tests toen hij wist dat de regels in `README.md` staan, en `AGENTS.md` stuurt elk gesprek met de afspraken van het project. Maar elke zin in dat bestand komt dus ook in het context window, in elk gesprek (zie [1.4](./module-1.md#1_4)). Een lang bestand met dingen die de agent ook in de code kan lezen, kost context en veroudert. Zet erin wat de code niet zegt, in korte zinnen. Hoe je zo'n bestand opbouwt voor een groot project, leer je in [module 8](./module-8.md).

Hetzelfde geldt voor een README. Een nieuwe collega wil in een minuut weten wat het project is, hoe hij het start en waar de regels staan. Hou een README daarom kort.

### Gegenereerde documentatie controleren

Een agent schrijft ook een goede eerste versie van een README of een decision record. Controleer dan drie dingen:

- **Elk commando: voer het uit.** Staat er `npm test`, typ het dan. Werkt het niet, dan klopt de documentatie niet.
- **Elke bewering over de code: vergelijk met de code.** Geeft de function echt een lijst? Staat de grens echt op 35?
- **Elke reden: waar komt ze vandaan?** Staat de reden voor een beslissing nergens in het project, dan kan een model ze niet kennen. Schrijft het er toch een op, dan kan die verzonnen zijn (zie [1.5](./module-1.md#1_5)). Een reden komt van wie de beslissing nam.

Dit betekent voor jou: vraag uitleg over de code aan een agent wanneer je ze nodig hebt. Schrijf op wat de code niet zegt: hoe je het project start en test, de regels, de afspraken en het waarom van een beslissing. Kort, en juist.

### Test jezelf 6.4 – Documentatie {#test-jezelf-6-4-documentatie-laten-genereren}

```text
Sectie: 6.4
Type: categoriseren
Vraag: Schrijf je dit op, of vraag je het aan een agent als je het nodig hebt?
Indeling:
  welke parameters calculateAverage krijgt → vraag het aan een agent
  wat getTotals stap voor stap doet → vraag het aan een agent
  waarom een gemiste ronde als 0 punten telt → schrijf het op
  hoe je de tests van het project uitvoert → schrijf het op
  vanaf hoeveel punten een speler goud krijgt → schrijf het op
Feedback: Wat in de code staat, kan een agent je op elk moment uitleggen. Wat niet in de code staat, zoals een regel, een commando of de reden voor een beslissing, schrijf je op (zie 6.4).

Sectie: 6.4
Type: meerkeuze
Vraag: Een agent schrijft voor getMedal: "'goud' for a total above 35". De regels zeggen: goud vanaf 35. Hoe komt dat? Kies één antwoord.
Opties:
  A. Het model las de regels verkeerd.
  B. Het model beschreef wat de code doet, en de code heeft een fout.
  C. Above en vanaf betekenen hetzelfde.
  D. JSDoc kan geen grenzen beschrijven.
Juist: B
Feedback A: Het model las de code. Documentatie die uit de code komt, neemt de fouten van de code over (zie 6.4).
Feedback B: Juist. Hetzelfde probleem als bij de tests van 6.1 (zie 6.4).
Feedback C: Above 35 telt 35 niet mee. Vanaf 35 wel (zie 6.2).
Feedback D: JSDoc is gewone tekst. Het kan alles beschrijven, ook een fout (zie 6.4).

Sectie: 6.4
Type: meerkeuze
Vraag: Waarom is foute documentatie erger dan geen documentatie? Kies één antwoord.
Opties:
  A. Ze neemt veel opslagruimte in.
  B. Ze maakt de code trager.
  C. Wie ze gelooft, leest de code niet meer, en gaat in de fout.
  D. Dat is ze niet: elke documentatie helpt.
Juist: C
Feedback A: Opslagruimte is geen probleem bij documentatie (zie 6.4).
Feedback B: Documentatie verandert niets aan de snelheid van code (zie 6.4).
Feedback C: Juist. Zonder documentatie lees je de code, of vraag je een agent die de code van nu leest (zie 6.4).
Feedback D: Het commentaar "Sorts the list first" boven getHighest helpt niemand: het is fout sinds 5.2 (zie 6.4).

Sectie: 6.4
Type: meerkeuze
Vraag: Wat staat er in een decision record? Kies één antwoord.
Opties:
  A. Een beschrijving van elke function in het project.
  B. Eén beslissing: wat er beslist is, waarom, welke andere mogelijkheid er was, en wie besliste.
  C. De output van alle tests.
  D. Een lijst van alle wijzigingen in het project.
Juist: B
Feedback A: Dat is uitleg over de code. Die kan een agent op vraag geven (zie 6.4).
Feedback B: Juist. Het waarom van een beslissing staat niet in de code. Staat het nergens in het project, dan kan een agent het niet afleiden (zie 6.4).
Feedback C: De output van tests bewaar je niet in documentatie (zie 6.4).
Feedback D: Dat doet de geschiedenis van Git, met commit messages (zie 6.5).

Sectie: 6.4
Type: meerkeuze
Vraag: Waarom houd je AGENTS.md kort? Kies één antwoord.
Opties:
  A. Een agent harness zoals GitHub Copilot leest het bestand bij elk gesprek, dus elke zin neemt plaats in het context window.
  B. Een agent kan geen lange bestanden lezen.
  C. Git bewaart geen lange bestanden.
  D. Een kort bestand is altijd juist.
Juist: A
Feedback A: Juist. Zet erin wat de code niet zegt, in korte zinnen (zie 6.4).
Feedback B: Een agent kan lange bestanden lezen. Maar wat hij leest, kost context, in elk gesprek (zie 1.4).
Feedback C: Git bewaart bestanden van elke lengte. Het gaat om wat de agent leest (zie 6.4).
Feedback D: Ook een kort bestand kan verouderen. Je controleert het als de code verandert (zie 6.4).

Sectie: 6.4
Type: meerdere antwoorden
Vraag: Een agent schrijft een README voor het scorebord. Wat controleer je? Kies drie antwoorden.
Opties:
  A. Je voert elk commando uit dat erin staat.
  B. Je vergelijkt elke bewering over een function met de code.
  C. Je telt of de README minstens drie pagina's lang is.
  D. Bij elke reden voor een beslissing vraag je je af waar die vandaan komt.
Juist: A, B, D
Feedback A: Juist. Een commando dat niet werkt, is het eerste wat een nieuwe collega merkt (zie 6.4).
Feedback B: Juist. Documentatie uit de code kan een fout van de code overnemen (zie 6.4).
Feedback C: Een lange README leest niemand. Kort en juist is beter (zie 6.4).
Feedback D: Juist. Staat het waarom nergens in het project, dan kan een model het niet weten. Een reden die het toch geeft, kan verzonnen zijn (zie 1.5).
```

## 6.5 Een wijziging uitleggen

Je lost de fout in `getMedal` op: `total > 35` wordt `total >= 35`. Daarna faalt de test van je collega die de fout volgde:

```output
FOUT  getMedal: 35 is zilver
      verwacht: zilver
      gekregen: goud

Aantal tests met FOUT: 1
```

Volgens `README.md` is goud juist. Je haalt die test weg. De test `getMedal: 35 is goud` uit [6.1](#6_1) blijft staan en slaagt nu. Dan leg je de wijziging uit, aan drie lezers.

### Een commit message

Een **commit message** is de korte tekst bij een commit (zie [3.6](./module-3.md#3_6)). Ze zegt wat er veranderde, en waarom. Vergelijk:

```text
fix bug
```

```text
Change > to >= in getMedal
```

```text
Fix gold medal for a total of exactly 35

getMedal used > 35, so a player with 35 points got silver.
README.md says gold from 35 points. Added tests for the limits of every
medal, and removed the test that expected silver for 35.
```

De eerste zegt niets. De tweede zegt wat er veranderde: dat zie je ook in de code. De derde zegt ook waarom, en wat er met de tests gebeurde. Over een halfjaar is dat het deel dat je nodig hebt.

De eerste regel is kort en zegt wat de wijziging doet. Na een lege regel volgt de uitleg. Het scorebord schrijft namen en comments in het Engels, dus de commit messages ook.

Een agent kan een goede eerste versie van een commit message schrijven als hij de wijziging ziet. Sommige agent harnesses hebben daar een knop voor, naast de wijzigingen in Git. Het model ziet wat er veranderde. Waarom, weet het alleen als dat in de bestanden of in het gesprek staat: dat jij de fout vond met een test uit de regels, en welke regel de juiste is. Lees de tekst dus, en voeg de reden toe als ze ontbreekt.

### Een pull request

In een team voeg je een wijziging niet zelf samen met de rest van de code. Je doet een **pull request** (voorstel tot samenvoegen): een collega bekijkt je wijziging, en keurt ze goed. De beschrijving van een pull request is voor die reviewer. Ze zegt kort:

- wat er verandert, en waarom;
- hoe je het controleerde: welke tests, welke commando's;
- waar de reviewer op moet letten.

Ook hier is kort beter. Voor een kleine wijziging volstaan een paar regels.

### Een bericht voor de organisator

De organisator van de quiz programmeert niet. Een bericht met `>=` of "test" zegt hem niets. Hij wil weten wat er voor de quizavond verandert:

```text
Een speler met precies 35 punten krijgt nu goud, zoals in de regels.
Eerst kreeg hij zilver. Op de laatste quizavond had niemand 35 punten,
dus die uitslag verandert niet.
```

Klopt de laatste zin? Dat controleer je in `data.js`: het hoogste totaal is 34. Of die zin klopt, kan een model niet weten als het de scores niet zag. Een model helpt je een technische tekst eenvoudiger te maken. Jij controleert of elke zin klopt.

| Lezer | Wil weten | Woorden |
| --- | --- | --- |
| een collega, later, in de geschiedenis van Git | wat er veranderde en waarom | technisch, kort, in het Engels |
| een reviewer van een pull request | wat, waarom, hoe gecontroleerd, waar letten | technisch |
| de organisator | wat er voor hem verandert | geen technische woorden |

Dit betekent voor jou: schrijf voor één lezer. Laat een agent een eerste versie maken, en voeg toe wat alleen jij weet: waarom, en wat het betekent voor de lezer.

### Test jezelf 6.5 – Een wijziging uitleggen {#test-jezelf-6-5-technische-communicatie}

```text
Sectie: 6.5
Type: meerkeuze
Vraag: Welke commit message is het best voor de oplossing van getMedal? Kies één antwoord.
Opties:
  A. fix bug
  B. Change > to >= in getMedal
  C. Fix gold medal for a total of exactly 35. getMedal used > 35, so 35 points gave silver. README.md says gold from 35.
  D. Update stats.js and test.js
Juist: C
Feedback A: Over een halfjaar weet niemand welke fout, of waarom (zie 6.5).
Feedback B: Dat zegt wat er veranderde, en dat zie je ook in de code. Het waarom ontbreekt (zie 6.5).
Feedback C: Juist. Ze zegt wat, waarom, en welke regel de juiste is (zie 6.5).
Feedback D: Welke bestanden veranderden, toont Git zelf (zie 6.5).

Sectie: 6.5
Type: meerkeuze
Vraag: Een agent maakt een commit message voor je wijziging. Wat controleer je zelf, en voeg je vaak toe? Kies één antwoord.
Opties:
  A. Welke bestanden veranderden.
  B. De reden van de wijziging: die staat niet in de code die het model ziet.
  C. De naam van de function.
  D. Een eerste regel.
Juist: B
Feedback A: De wijziging zelf ziet het model wel (zie 6.5).
Feedback B: Juist. Het model ziet wat er veranderde. Waarom, weet het alleen als dat in de bestanden of in het gesprek staat. Die reden voeg jij toe (zie 6.5).
Feedback C: De naam van de function staat in de wijziging, die ziet het model (zie 6.5).
Feedback D: Een eerste regel kan het model maken uit de wijziging zelf (zie 6.5).

Sectie: 6.5
Type: koppelen
Vraag: Koppel elke lezer aan wat die wil weten.
Paren:
  een collega die later de geschiedenis van Git leest → wat er veranderde en waarom
  een reviewer van een pull request → wat er verandert, hoe het gecontroleerd is en waar te letten
  de organisator van de quiz → wat er voor de quizavond verandert
Feedback: Je schrijft voor één lezer. Wat die wil weten, bepaalt wat je schrijft en welke woorden je gebruikt (zie 6.5).

Sectie: 6.5
Type: meerkeuze
Vraag: Je laat een model een bericht voor de organisator schrijven. Het schrijft: "Op de laatste quizavond verandert er niets aan de uitslag." Wat doe je? Kies één antwoord.
Opties:
  A. Doorsturen: het model weet dat.
  B. Controleren in data.js of iemand precies 35 punten had. Pas dan stuur je het door.
  C. De zin weghalen: de organisator hoeft dat niet te weten.
  D. Het model vragen of de zin klopt.
Juist: B
Feedback A: Het model weet dat alleen als het de scores zag. Dat controleer je (zie 6.5).
Feedback B: Juist. Het hoogste totaal is 34, dus de zin klopt. Jij controleert of elke zin klopt (zie 6.5).
Feedback C: Net die zin wil de organisator weten (zie 6.5).
Feedback D: Dan krijg je een tweede bewering. Kijk zelf in data.js (zie 1.7).

Sectie: 6.5
Type: juist/fout
Vraag: De beschrijving van een pull request is beter naarmate ze langer is.
Juist: fout
Feedback: Een reviewer wil kort weten wat er verandert, waarom, hoe het gecontroleerd is en waar te letten. Een pagina voor een wijziging van één teken leest niemand (zie 6.5).
```

## Samenvatting

Nieuwe termen:

- specificatie: de beschrijving van wat de code moet doen. Voor het scorebord zijn dat de regels in `README.md`.
- test framework: software die tests uitvoert en het resultaat toont, zoals `node:test`, Jest of Vitest.
- assertion: een controle in een test, bijvoorbeeld of twee waarden gelijk zijn, zoals `assert.strictEqual`.
- testdata: de input waarmee je test, met de verwachte waarde.
- grenswaarde (boundary value): een waarde op de plaats waar een groep eindigt en de volgende begint.
- representatieve testdata: testdata die lijkt op wat er in het echt binnenkomt.
- mock data: nagemaakte antwoorden van een server, die je in een test gebruikt in plaats van de echte server.
- valide, betrouwbaar en volledig: een test controleert wat ze zegt en faalt als de code fout is, ze geeft altijd hetzelfde resultaat, en de reeks dekt de groepen, grenzen en edge cases.
- flaky test: een test die soms slaagt en soms faalt, terwijl er niets veranderde: niet de code en niet de input.
- test bloat: tests die niets toevoegen, maar wel gelezen en onderhouden moeten worden.
- brittle test: een test die faalt terwijl het gedrag juist is, bijvoorbeeld omdat ze de plaats van een lijn in het paneel test in plaats van de inhoud.
- documentatie: tekst over een project voor wie later komt, een mens of een agent.
- JSDoc: een commentaarblok boven een function in JavaScript, met de parameters en wat ze teruggeeft.
- decision record (ADR): een korte notitie over één beslissing, met het waarom.
- commit message: de korte tekst bij een commit: wat veranderde er, en waarom.
- pull request: een voorstel om je wijziging samen te voegen met de rest van de code, na een review.

Belangrijkste regels:

- Haal de verwachte waarde van een test uit de regels van het project, niet uit de code. Zeg dat in je prompt.
- Laat een agent vragen stellen over wat niet in de regels staat. De persoon die de regels beslist, geeft het antwoord.
- Test niet veel inputs, maar de juiste: één per groep, de twee kanten van elke grens, en de edge cases.
- Beoordeel elke test: is ze valide, is ze betrouwbaar, en voegt ze iets toe?
- Test het gedrag, niet de plaats of de vorm. Met zulke tests kan je de code herschrijven en controleren of het resultaat hetzelfde blijft.
- Verandert een regel, of herschrijf je bewust, pas dan eerst de tests aan die bij de oude regel of vorm horen, in een aparte stap.
- Kies namen die zeggen wat iets is of doet. Ze helpen jou, een collega en een agent.
- Vraag uitleg over de code aan een agent wanneer je ze nodig hebt. Schrijf op wat de code niet zegt: commando's, regels, afspraken en het waarom van beslissingen.
- Controleer gegenereerde documentatie: voer elk commando uit, vergelijk elke bewering met de code, en vraag bij elke reden waar ze vandaan komt.
- Schrijf een wijziging uit voor één lezer, en voeg toe wat alleen jij weet: waarom.

## Veelgemaakte fouten

- "Schrijf tests" vragen zonder te zeggen waar de regels staan. De agent leest de code, en de tests nemen de fouten over. `getMedal: 35 is zilver` slaagt, en is fout.
- Denken dat de code juist is omdat alle tests slagen. Kijk waar de verwachte waarden vandaan komen.
- Testen met waarden midden in een groep, zoals 31, 32 en 33. De fout zat op 35.
- Een test schrijven op `data.js`. Na de volgende quizavond faalt ze, terwijl de code juist is.
- Elke gegenereerde test houden omdat ze slaagt. Een test die niets toevoegt, kost tijd bij elke wijziging.
- Tests schrijven die de plaats van een lijn in het paneel controleren, zoals `lines[6]`. Dan falen ze bij elke verschuiving.
- Een agent documentatie laten schrijven voor elke function, en ze niet meer aanpassen. `Sorts the list first` boven `getHighest` is fout sinds module 5.
- Een reden voor een beslissing overnemen die een model schreef. Het model kan het waarom niet in de code lezen.
- Een commit message als "fix bug". Over een halfjaar weet niemand meer wat er veranderde, of waarom.

::: oefening
[Oefeningen module 6](./module-6-oefeningen.md)
:::
