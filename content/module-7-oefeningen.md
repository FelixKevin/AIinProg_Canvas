---
module: 7
order: 2
tocMode: page
tocLabel: Oefeningen
published: true
---

# Oefeningen module 7

De core-reeks maakt iedereen: wie ze kan, beheerst de leerdoelen van module 7. Het zijn vijf oefeningen, in de volgorde van de les: E1, M1, M2, M3 en M4. Je maakt ze tijdens de les. De extra-reeks is optioneel.

Je kan alle oefeningen zelfstandig maken, in de les of thuis. Elke oefening zegt wat je opent, wat je stuurt, hoe je controleert en wat je noteert. Lees eerst [Voor je begint](#start).

Je werkt je antwoorden uit in een invulbestand en levert dat in via de opdracht **Oefeningen module 7** in Canvas. Daar vind je ook het invulbestand en de startbestanden. Je levert alleen het invulbestand in: prompts, antwoorden van de agent en output plak je erin, als tekst. Bewaar je mappen wel bij je portfolio.

## Zo doorloop je deze les {#plan}

Volg je de les niet in het lokaal? Dan maak je de oefeningen zelfstandig, in deze volgorde. Lees telkens eerst de sectie in [module 7](./module-7.md) en maak dan de oefening. Reken op ongeveer drie uur, lezen inbegrepen. De tijd in de tabel is de tijd voor de oefening alleen. In alle oefeningen werk je met hetzelfde project: versie 4 van het 3D-scorebord.

| Stap | Lees | Maak | Tijd |
| --- | --- | --- | --- |
| 1 | 7.1 Licenties | E1 | 20 min |
| 2 | 7.2 Privacy | M1 | 25 min |
| 3 | 7.3 Het AI-beleid van je organisatie | M2 | 15 min |
| 4 | 7.4 AI-gebruik vermelden | M3 | 20 min |
| 5 | 7.5 Een project nakijken voor je het deelt | M4 | 25 min |

## Voor je begint {#start}

**Wat heb je nodig?**

- Het **invulbestand** en de **startbestanden** (een zip). Je vindt ze bij de opdracht in Canvas. Pak de zip uit.
- Een **agent harness**, zoals GitHub Copilot in Visual Studio Code. Die heb je nodig voor elke oefening waarin je een prompt verstuurt. Is dat nog niet in orde? Volg dan de startgids bij de opdracht in Canvas.
- **Node.js**, voor M1 en M4, en voor X3, X7 en X8. Open in Visual Studio Code een terminal (**Terminal > New Terminal**) en typ `node --version`. Zie je een versienummer, dan is het in orde. Zie je een foutmelding? Installeer dan de LTS-versie van [nodejs.org](https://nodejs.org).
- Een **browser** heb je nodig voor X3 en X8, en als je de pagina wil bekijken.

**De mappen in de startbestanden**

| Map | Voor oefening | Wat erin zit |
| --- | --- | --- |
| `scorebord4-e1` | E1 | het scorebord, versie 4 |
| `scorebord4-m1` | M1 | het scorebord |
| `scorebord4-m2` | M2 | het scorebord |
| `scorebord4-m3` | M3 | het scorebord |
| `scorebord4-m4` | M4 | het scorebord |
| `scorebord4-thuis` | X2, X3, X7 en X8 | het scorebord |

De mappen `scorebord4-...` bevatten allemaal hetzelfde project. Elke oefening begint zo met een project dat nog niet veranderd is. Je hoeft nooit iets ongedaan te maken, en wat je in een vorige oefening deed, blijft bewaard.

**Het project in het kort**

Het scorebord toont de scores van een quizavond met twee rondes. De quizclub wil het delen op GitHub. In [7.1](./module-7.md#7_1) staat wat er nieuw is in versie 4.

Alle namen, e-mailadressen en gsm-nummers in het project zijn verzonnen. Je werkt ermee alsof ze echt zijn. Omdat ze verzonnen zijn, mag een agent ze in deze oefeningen lezen. Met echte gegevens zou dat niet mogen (zie [7.2](./module-7.md#7_2)).

| Bestand | Taak |
| --- | --- |
| `README.md` | de regels van de quiz, hoe je start en test, en de beslissingen |
| `AGENTS.md` | de afspraken voor de code |
| `AI-BELEID.md` | de afspraken van de quizclub over AI |
| `WERKLOG.md` | wat je collega deed voor versie 4 |
| `data.js` | de scores en de e-mailadressen van de spelers |
| `inschrijvingen.csv` | de inschrijvingen voor de quizavond |
| `notities.md` | de notities van de organisator |
| `easing.js` | het groeien van de torens. Gekopieerd uit een ander project |
| `fanfare.js` | de fanfare bij de spatiebalk. Gekopieerd uit een ander project |
| `stats.js`, `panel.js` | de berekeningen en de tekst van het paneel |
| `test.js` | de tests |
| `index.html`, `style.css`, `main.js` | de pagina en de 3D-scène |
| `server.js`, `check.js`, `package.json` | hulpbestanden |

**Zo werk je met de agent harness**

- **Maak je agent harness klaar.** Open de chat. Controleer of je permissions goed staan, en kies een model waar je vertrouwen in hebt, als je agent harness je laat kiezen (zie de startgids).
- **Open de juiste map.** Elke oefening zegt welke map je opent (**File > Open Folder**). Zo ziet de agent alleen de bestanden van die oefening.
- **Let op je verbruik.** Elke prompt kost AI credits, en je tegoed per maand is beperkt (zie de startgids). Daarom zegt elke oefening hoeveel prompts je hoogstens stuurt. Hou je daaraan.
- **Start een nieuw gesprek** (**New Chat**) waar de oefening dat zegt.
- **Noteer wat je stuurde en gebruikte.** Plak elke prompt die je zelf schrijft in je invulbestand. Schrijf bij elke oefening waarin je een prompt verstuurt ook welke agent harness en welk model je gebruikte. Staat de model picker op Auto en zie je de naam van het model niet? Schrijf dan `Auto`.
- **Welke bestanden las de agent?** Boven het antwoord van de agent staan de stappen die hij zette, bijvoorbeeld "Read data.js". Zie je ze niet? Klik dan op die regel boven het antwoord om ze open te klappen.
- **Vraagt de agent toestemming om een commando uit te voeren?** Lees het commando eerst. Is het `node test.js` of `node check.js`, keur het dan goed. Voert je agent het commando niet zelf uit? Typ het dan zelf.

**Zo werk je in de terminal**

Open de map van de oefening in Visual Studio Code, en open een terminal (**Terminal > New Terminal**). De terminal staat dan in de juiste map. Je hebt twee commando's:

| Commando | Wat het doet |
| --- | --- |
| `node test.js` | voert de tests uit, en toont per test `OK` of `FOUT` (zie [5.6](./module-5.md#5_6)) |
| `node check.js` | toont de tekst van het paneel en de lijst van de spelers, en controleert de scores in `data.js` |

In het project zoals je het krijgt, tonen alle 35 tests `OK`, en `node check.js` toont dit:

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

**Zoeken in alle bestanden**

In Visual Studio Code zoek je in alle bestanden van de map met **Edit > Find in Files** (of Ctrl+Shift+F, op een Mac Cmd+Shift+F). Typ wat je zoekt. Je ziet per bestand elke regel waarin het staat. Deze zoekfunctie stuurt niets naar een model.

**De pagina bekijken (niet verplicht)**

Typ `node server.js` en open `http://localhost:3000` in je browser (zie [3.4](./module-3.md#3_4)). Druk op de spatiebalk: de torens groeien opnieuw en je hoort de fanfare. Stop de server met Ctrl+C in de terminal voor je een andere map opent. Zie je "Poort 3000 is al in gebruik"? Typ dan `node server.js 3001` en open `http://localhost:3001`.

## E1 De licenties in het scorebord {#e1 .easy}

Je zoekt zelf de licenties in het project op, en je vergelijkt met wat een agent vindt (zie [7.1](./module-7.md#7_1)). Je werkt in de map `scorebord4-e1`. Je stuurt in deze oefening hoogstens één prompt.

1. Open de map `scorebord4-e1` (zie [Voor je begint](#start)). Open `fanfare.js`. Welke licentie heeft het bestand? Wie is de maker? Kopieer de zin uit de licentietekst die zegt wat je bij elke kopie moet laten staan. Ze begint met "The above copyright notice".
2. Vul de tabel in voor `fanfare.js`. Gebruik de licentietekst en de tabel in [7.1](./module-7.md#7_1).

```text
Vraag                                                      | Antwoord (ja of nee) | Waarom
Mag de quizclub fanfare.js delen op GitHub?                | ...                  | ...
Mag iemand fanfare.js verkopen, als deel van een eigen project? | ...             | ...
Mag je de licentietekst uit fanfare.js weghalen?           | ...                  | ...
Moet het hele scorebord dan ook de MIT-licentie krijgen?   | ...                  | ...
```

3. Heeft het scorebord zelf een licentie? Kijk in de hoofdmap of er een bestand `LICENSE` is. Een andere club wil het scorebord gebruiken voor haar eigen quizavond. Wat betekent jouw antwoord voor die club? Antwoord in één zin.
4. Stuur in een nieuw gesprek deze prompt:

```text
Welke licenties gelden er in dit project? Geef per bestand of library
de licentie, en de regel waar je dat ziet. Zeg ook welke bestanden
geen licentie hebben. Verander niets.
```

5. Plak het antwoord in je invulbestand. Controleer elk bestand en elke library die de agent noemt: open het bestand en kijk naar de regel die hij geeft. Vul de tabel in, met een rij per licentie die de agent noemt. De bestanden zonder licentie zet je samen in één rij. three.js staat niet als bestand in de map: de licentie van three.js vind je in [7.1](./module-7.md#7_1).

```text
Bestand of library | Licentie volgens de agent | Klopt het? (ja of nee)
...                | ...                       | ...
```

6. Noemde de agent three.js? Kijk in `index.html`: waar komt three.js vandaan? Noemde hij het feit dat het project geen `LICENSE` heeft? Noteer wat de agent niet noemde. Noemde hij alles? Noteer dat dan.
7. De quizclub wil het scorebord delen onder de MIT-licentie. Mag `fanfare.js` dan blijven? Wat moet je met het bestand doen? Antwoord in maximaal twee zinnen.

## M1 Wat een agent te zien krijgt {#m1}

Je ziet welke bestanden een agent leest voor een gewone vraag, en je zoekt de persoonsgegevens in het project, eerst zelf en dan met een agent (zie [7.2](./module-7.md#7_2)). Je werkt in de map `scorebord4-m1`. Je stuurt in deze oefening hoogstens twee prompts.

1. Open de map `scorebord4-m1`. Stuur in een nieuw gesprek deze prompt:

```text
Waarom heeft Fatima een medaille?
```

2. Klopt het antwoord? Kijk in `README.md` naar de regel voor de medailles. Typ `node check.js` en kijk naar het totaal van Fatima. Noteer welke bestanden de agent las (zie [Voor je begint](#start)).
3. Zoek nu zelf de persoonsgegevens in het project, zonder AI. Zoek met **Find in Files** naar `@`. Open daarna elk bestand uit de tabel "Het project in het kort" dat geen code is: de bestanden die eindigen op `.md` en `.csv`. Vul de tabel in, met een rij per bestand waarin je persoonsgegevens vindt. Bij "gevoelig" schrijf je welke gegevens gevoelig zijn, of "geen". Heeft het scorebord een deel van de gegevens nodig en een deel niet? Schrijf dat dan, bijvoorbeeld "voornamen ja, e-mail nee" (dataminimalisatie, zie [7.2](./module-7.md#7_2)).

```text
Bestand | Welke persoonsgegevens | Gevoelig | Heeft het scorebord ze nodig? (ja of nee)
...     | ...                    | ...      | ...
```

4. Kijk naar wat de agent deed voor de prompt van stap 1 (je noteerde het in stap 2). Las hij het hele bestand `data.js`? Welke persoonsgegevens gingen dan naar het model, terwijl je alleen naar Fatima vroeg? Zocht hij alleen naar het woord `Fatima`, of las hij maar een deel van het bestand? Noteer dat dan, en welke gegevens toch mee gingen, bijvoorbeeld de regels rond die van Fatima.
5. Stuur in een nieuw gesprek deze prompt:

```text
Verander niets. Zoek in dit project alle persoonsgegevens. Geef per
gegeven het bestand en de regel. Zeg ook welke gegevens gevoelig zijn.
```

6. Plak het antwoord in je invulbestand. Vergelijk met je tabel uit stap 3. Noteer:
   - één gegeven dat de agent vond en jij niet. Vond hij niets wat jij niet had? Noteer dat dan;
   - één gegeven dat jij vond en de agent niet. Vond jij niets wat hij niet had? Noteer dat dan;
   - een vals alarm: iets dat de agent persoonsgegevens noemt, maar dat het niet is. Is er geen? Noteer dat dan.
7. Lees punt 2 van `AI-BELEID.md`. Stel dat de gegevens in deze map echt zijn. Mocht je dan de prompt van stap 5 sturen? En die van stap 1? Antwoord in maximaal drie zinnen.

## M2 Het AI-beleid van de quizclub toepassen {#m2}

Je past het AI-beleid van de quizclub toe op zes situaties, en je schrijft een vraag aan het bestuur (zie [7.3](./module-7.md#7_3)). Je werkt in de map `scorebord4-m2`. Je gebruikt voor deze oefening geen AI.

1. Open de map `scorebord4-m2`. Lees `AI-BELEID.md`.
2. Beoordeel elke situatie. Schrijf "mag", "mag niet" of "eerst vragen", het nummer van de regel waarop je je baseert, en waarom, in één zin. Soms gaan twee regels over een situatie: noteer ze dan allebei.

```text
Situatie                                                                   | Oordeel | Regel | Waarom
A. Je plakt alleen de alinea over versie 4 uit README.md in Copilot Chat op github.com (zonder open map), en laat ze korter maken. | ... | ... | ...
B. Je plakt notities.md in een chat, om er een mail aan de leden van te maken. | ... | ...   | ...
C. Je kopieert een function uit een blog. Bij de function staat geen licentie. | ... | ...   | ...
D. Je laat een agent fanfare.js korter maken. Hij haalt daarbij ook de licentietekst weg. | ... | ... | ...
E. Je wil de teksten van het scorebord laten nakijken door een andere AI-tool dan Copilot: een browserextensie. | ... | ... | ...
F. Je opent deze map in Copilot en vraagt om een fout in panel.js op te lossen. | ... | ...  | ...
```

3. Bij situatie F: welke bestanden in de map maken het verschil? Wat moet er eerst gebeuren voor het wel mag? Antwoord in maximaal twee zinnen.
4. Kies een situatie waarbij je "eerst vragen" schreef. Schreef je nergens "eerst vragen"? Kies dan situatie E. Schrijf het bericht aan het bestuur: wat je wil doen, waarom, en welke vraag je hebt. Hoogstens vier zinnen.

## M3 AI-gebruik vermelden {#m3}

Je schrijft een vermelding van AI-gebruik uit een werklog, eerst zelf, en dan laat je een agent een versie schrijven die je nakijkt (zie [7.4](./module-7.md#7_4)). Je werkt in de map `scorebord4-m3`. Je stuurt in deze oefening hoogstens één prompt.

1. Open de map `scorebord4-m3`. Lees `WERKLOG.md`. Vul de tabel in, met een rij per stap van het werklog.

```text
Stap | Met AI? (ja of nee) | Wat is gecontroleerd, en hoe? | Wat is niet gecontroleerd?
1    | ...                 | ...                           | ...
...  | ...                 | ...                           | ...
```

   Tip: `node test.js` controleert alleen de functions die `test.js` bovenaan importeert, met de regels met `import`. Het groeien van de torens in `main.js` controleert het niet.
2. Schrijf zelf een sectie `## AI-gebruik` voor `README.md`, met hoogstens vijf regels. Zet erin welke delen met AI gemaakt zijn, met welke tool en welk model, wat gecontroleerd is en wat niet. Plak ze in je invulbestand.
3. Stuur in een nieuw gesprek deze prompt:

```text
Verander niets. Lees WERKLOG.md. Schrijf een sectie "AI-gebruik" voor
README.md: welke delen met AI gemaakt zijn, met welke tool en welk
model, en hoe ze gecontroleerd zijn.
```

4. Plak het antwoord in je invulbestand. Kijk elke zin na met `WERKLOG.md`. Vul de tabel in, met een rij per zin.

```text
Zin van de agent | Staat het zo in WERKLOG.md? (ja of nee) | Wat klopt er niet?
...              | ...                                      | ...
```

   Let vooral op woorden zoals "getest" en "gecontroleerd": voor welk deel geldt dat echt? En noemt de agent `easing.js` of `fanfare.js` als werk van AI?
5. Verbeter je eigen sectie met wat de agent beter zei. Zet ze onderaan in `README.md`, en plak ze in je invulbestand.
6. Schrijf de commit message voor stap 2 van het werklog: het groeien van de torens. Schrijf ze in het Engels, zoals de andere commit messages van het scorebord. Zet erin wat er veranderde, waarom, en een regel "AI:" met wat de agent deed en wat gecontroleerd is (zie het voorbeeld in [7.4](./module-7.md#7_4)).

## M4 Het scorebord nakijken voor je het deelt {#m4}

Je laat een agent het project nakijken met de checklist, je beoordeelt zijn antwoord, en je past aan wat duidelijk fout is. Wat de quizclub moet beslissen, schrijf je op (zie [7.5](./module-7.md#7_5)). Je werkt in de map `scorebord4-m4`. Je stuurt in deze oefening hoogstens twee prompts.

1. Open de map `scorebord4-m4` en een terminal. Typ `node test.js` en `node check.js`. Hoeveel tests tonen `OK`? Laat de terminal open: je vergelijkt in stap 5.
2. Stuur in een nieuw gesprek deze prompt:

```text
Ik wil dit project delen op GitHub. Kijk het na op deze punten:
licenties, persoonsgegevens, geheimen, en een vermelding van
AI-gebruik in README.md. Geef per probleem het bestand en de regel.
Verander nog niets.
```

3. Plak het antwoord in je invulbestand. Kijk elk probleem na dat de agent noemt: open het bestand en de regel. Vul de tabel in, met een rij per probleem. Noemt de agent meer dan zes problemen? Kies er dan zes. Bij "wie beslist" schrijf je "ik pas aan" of "de quizclub" (zie [7.5](./module-7.md#7_5)). Bij een vals alarm schrijf je daar een streepje (-).

```text
Probleem (bestand en regel) | Terecht of vals alarm? | Wie beslist?
...                         | ...                    | ...
```

4. Pas aan wat duidelijk fout is.
   - Maak buiten de map `scorebord4-m4` een nieuwe map `quizclub-organisator`, bijvoorbeeld op je bureaublad. Verplaats `inschrijvingen.csv` en `notities.md` naar die map, in de Verkenner of de Finder. Ze horen bij de organisator, niet bij het scorebord.
   - Stuur in hetzelfde gesprek deze prompt:

```text
Haal de e-mailadressen uit data.js, en ook de zin over e-mailadressen
in de comment bovenaan. Verander niets anders. Voer daarna
node test.js en node check.js uit.
```

5. Controleer zelf. Typ `node test.js`: tonen alle 35 tests `OK`? Typ `node check.js`: is de uitvoer dezelfde als in stap 1? Zoek met **Find in Files** naar `@`. Welke resultaten vind je nog? Zijn dat persoonsgegevens van een lid? Leg in één zin uit waarom wel of niet.
6. Schrijf twee vragen voor de quizclub over wat zij moeten beslissen. Geef bij elke vraag de mogelijkheden, en wat jij zou aanraden, met een reden. Een voorbeeld van de vorm:

```text
Vraag: ...
Mogelijkheden: 1. ...  2. ...  3. ...
Mijn advies: ..., omdat ...
```

7. Vergelijk met de checklist in [7.5](./module-7.md#7_5). Welke punten zijn nog niet in orde, ook na stap 4? Welke punten kwamen niet aan bod in het antwoord van de agent? Wat moet er nog gebeuren voor de quizclub het scorebord kan delen? Antwoord in maximaal vier zinnen.

## Extra-reeks {#extra}

Deze oefeningen zijn optioneel. Bij elke oefening staat het niveau.

Voor X2, X3, X7 en X8 werk je in een eigen kopie van de map `scorebord4-thuis`. Kopieer die map in de Verkenner of de Finder, en geef de kopie de naam die in de oefening staat. Open de kopie in Visual Studio Code. De map `scorebord4-thuis` zelf verandert zo nooit.

## X1 Je eigen instellingen in GitHub Copilot (Easy) {#x1}

Je kijkt welke instellingen voor licenties en privacy er voor jouw account gelden (zie [7.1](./module-7.md#7_1) en [7.2](./module-7.md#7_2)). Je gebruikt voor deze oefening geen AI en geen map.

1. Ga naar [github.com/settings/copilot](https://github.com/settings/copilot). Welk plan heb je?
2. Zoek de instelling **Suggestions matching public code**. Staat ze op Allow of op Block? Leg in één zin uit wat die keuze betekent voor de suggesties die je krijgt. Staat ze op Allow, waar zie je dan dat een antwoord lijkt op publieke code? Kijk in [7.1](./module-7.md#7_1).
3. Zoek de instelling **Allow GitHub to use my data for AI model training**. Zie je ze, en hoe staat ze? Zie je ze niet? Noteer dat dan. Lees in [7.2](./module-7.md#7_2) voor welke plannen GitHub je gegevens mag gebruiken om te trainen. Geldt dat voor jouw plan?
4. Wil je een van de twee instellingen veranderen? Noteer welke en waarom, of waarom niet.

## X2 Een licentie voor het scorebord (Medium) {#x2}

Je zet de mogelijkheden voor de quizclub op een rij, en je legt een keuze vast (zie [7.1](./module-7.md#7_1)). Je werkt in een kopie van `scorebord4-thuis` met de naam `scorebord4-licentie`. Je gebruikt voor deze oefening geen AI.

1. Lees op [choosealicense.com](https://choosealicense.com) de uitleg bij de MIT-licentie en bij de GPL versie 3. Noteer per licentie twee voorwaarden, in je eigen woorden.
2. Schrijf een advies aan de quizclub van hoogstens acht zinnen. Zet erin welke licenties er nu in het project zitten (`easing.js`, `fanfare.js`, three.js), welke twee licenties de club kan kiezen, en wat elke keuze betekent voor `easing.js`.
3. Stel dat de club kiest voor de GPL versie 3. Maak in de hoofdmap van `scorebord4-licentie` een bestand `LICENSE` met de tekst van de GPL versie 3. Je vindt de volledige tekst op choosealicense.com.
4. Zet de beslissing in `README.md`, onder "Beslissingen", in dezelfde vorm als de beslissing die er al staat: wat er beslist is, waarom, welke andere mogelijkheid er was, en wie het besliste (zie [6.4](./module-6.md#6_4)). Plak ze in je invulbestand.

## X3 easing.js vervangen door eigen code (Hard) {#x3}

Stel dat de quizclub kiest voor de MIT-licentie. Dan moet `easing.js` weg. Je laat een agent een eigen function schrijven, vanuit een beschrijving, zonder het oude bestand (zie [7.1](./module-7.md#7_1)). Je werkt in een kopie van `scorebord4-thuis` met de naam `scorebord4-sprong`. Je stuurt in deze oefening hoogstens twee prompts.

1. Open de map `scorebord4-sprong`. Typ `node server.js` en bekijk hoe de torens groeien. Beschrijf de beweging in twee zinnen. Stop de server.
2. Verwijder `easing.js` uit de map, zodat de agent het niet als voorbeeld kan lezen.
3. Schrijf zelf een prompt. Vraag om een nieuw bestand `grow.js` met een function `growCurve(progress)`. Beschrijf wat ze doet: `progress` gaat van 0 tot 1, de function geeft 0 bij 0 en 1 bij 1, en gaat tussendoor een beetje boven 1, tot ongeveer 1.1. Vraag om ze te gebruiken in `main.js` in plaats van `easeOutBack`. Zeg wat de agent niet mag veranderen. Stuur je prompt in een nieuw gesprek en plak ze in je invulbestand.
4. Controleer: typ `node test.js` en `node server.js`. Groeien de torens zoals in stap 1?
5. Schrijf drie tests voor `growCurve` in `test.js`: bij 0, bij 1, en een waarde tussen 0 en 1 waar de function boven 1 komt. Voeg bovenaan `import { growCurve } from './grow.js';` toe. Typ `node test.js`. Toont een test `FOUT` door een klein verschil, zoals `0.9999999` in plaats van `1`, of `2.2e-16` in plaats van `0`? Noteer wat je ziet, en wat je met de test doet.
6. Schrijf de regel voor `## AI-gebruik` in `README.md` over `grow.js`.

## X4 De voorwaarden van twee agent harnesses (Medium) {#x4}

Je vergelijkt wat twee agent harnesses zeggen over je gegevens en over de code die ze maken (zie [7.1](./module-7.md#7_1) en [7.2](./module-7.md#7_2)). Je gebruikt voor deze oefening geen map.

Kies GitHub Copilot en een tweede agent harness, bijvoorbeeld Cursor of Claude Code. Zoek in hun voorwaarden en documentatie het antwoord op deze vragen. Geef bij elk antwoord een link naar de bron, en de datum waarop je keek.

- Worden je prompts en je code gebruikt om modellen te trainen? Kan je dat uitzetten?
- Wie is eigenaar van de code die de tool maakt?
- Wat doet de tool als een suggestie lijkt op publieke code?
- Welke van de twee zou je kiezen voor een stage bij een bedrijf met vertrouwelijke code? Waarom? Antwoord in maximaal vijf zinnen.

## X5 Een AI-beleid voor een bedrijf (Hard) {#x5}

Je schrijft een AI-beleid, zoals dat van de quizclub, maar voor een bedrijf (zie [7.3](./module-7.md#7_3)). Je gebruikt voor deze oefening geen map.

1. Schrijf een AI-beleid voor een fictief softwarebedrijf met tien developers dat apps maakt voor huisartsen. Gebruik `AI-BELEID.md` als voorbeeld van de vorm. Het beleid zegt welke tools mogen, welke gegevens nooit naar een AI-tool gaan, hoe code van een agent gecontroleerd wordt, hoe AI-gebruik vermeld wordt, en aan wie je het vraagt bij twijfel.
2. Test je beleid. Bedenk drie situaties en beoordeel ze met je beleid, zoals in M2. Vind je een situatie waarover je beleid niets zegt? Pas je beleid aan, en noteer wat je veranderde.

## X6 Een echt incident (@home) {#x6}

Zoek een gedocumenteerd geval waarin een bedrijf of een developer in de problemen kwam door AI-gebruik, bijvoorbeeld door vertrouwelijke code in een AI-tool, of door een licentie. Beschrijf in maximaal tien zinnen wat er gebeurde, welke regel uit module 7 het had kunnen voorkomen, en wat jij in die situatie anders zou doen. Vermeld je bron, met een link en de datum van het artikel.

## X7 Gegevens anonimiseren (Medium) {#x7}

Je maakt een kopie van het scorebord zonder gegevens van leden, zodat een agent er zonder bezwaar in mag werken (zie [7.2](./module-7.md#7_2)). Je werkt in een kopie van `scorebord4-thuis` met de naam `scorebord4-anoniem`. Je stuurt in deze oefening hoogstens één prompt.

1. Open de map `scorebord4-anoniem`. Verwijder `inschrijvingen.csv` en `notities.md` uit de map. Ze hebben niets met de scores te maken.
2. Anonimiseer `data.js`, zonder AI. Vervang de voornaam van elke speler door `Speler A`, `Speler B`, enzovoort, in dezelfde volgorde. Vervang elk e-mailadres door een verzonnen adres in dezelfde vorm, zoals `speler.a@example.com`. Verander de scores niet. Plak je nieuwe `data.js` in je invulbestand.
3. Controleer dat er geen gegevens van leden meer in de map staan. Zoek met **Find in Files** naar `@`, naar `example.com` en naar twee voornamen uit de oude `data.js`, bijvoorbeeld `Kobe` en `Fatima`. Noteer wat je nog vindt, en of dat gegevens van een lid zijn.
4. Typ `node test.js` en `node check.js`. Tonen alle tests `OK`? Zijn de totalen dezelfde als in de uitvoer bij [Voor je begint](#start), maar met de nieuwe namen?
5. Kobe stond op de zesde plaats. Stuur in een nieuw gesprek deze prompt:

```text
Waarom is de toren van Speler F rood?
```

6. Klopt het antwoord? Vergelijk met `node check.js`. Leg in maximaal twee zinnen uit waarom het model genoeg had aan de verzonnen gegevens, en welke gegevens je bewust wegliet.

## X8 Tekst van anderen op de pagina (Medium) {#x8}

Je ziet het verschil tussen `textContent` en `innerHTML`, en je kijkt na hoe een agent opmaak toevoegt (zie [7.5](./module-7.md#7_5)). Je werkt in een kopie van `scorebord4-thuis` met de naam `scorebord4-veilig`. Je stuurt in deze oefening hoogstens één prompt.

1. Open de map `scorebord4-veilig`. Verander in `data.js` de naam van Noor, de winnaar, in `<i>Noor</i>`. Dat doet een lid dat HTML in zijn naam typt.
2. Typ `node server.js` en open de pagina (zie [Voor je begint](#start)). Hoe staat de naam van Noor in het paneel: zie je de tekens `<i>`, of schuine letters? Noteer wat je ziet. Stop de server.
3. Zoek in `main.js` de function `fillList`. Welke regel zet de tekst op de pagina? Plak die regel in je invulbestand.
4. Stuur in een nieuw gesprek deze prompt:

```text
Zet in de lijst van de spelers de regel van de winnaar in het vet.
Verander alleen main.js.
```

5. Typ opnieuw `node server.js` en open de pagina. Hoe staat de naam van Noor nu in de lijst van de spelers? Noteer wat je ziet. Stop de server.
6. Kijk in `main.js` wat de agent veranderde. Gebruikt hij `innerHTML` met de tekst van een speler, of `textContent`? Plak de regels in je invulbestand.
7. Typ `node test.js` en `node check.js`. Tonen alle tests `OK`? Leg in maximaal drie zinnen uit wat je daaruit leert over tests en veilige code. Gebruikte de agent `innerHTML`, schrijf dan ook hoe het veilig kan (zie [7.5](./module-7.md#7_5)).

## X9 De AI-regels van je opleiding (Easy) {#x9}

Je zoekt de regels voor AI-gebruik die voor jou gelden op school (zie [7.3](./module-7.md#7_3) en [7.4](./module-7.md#7_4)). Je gebruikt voor deze oefening geen AI en geen map.

1. Zoek de regels voor AI-gebruik van dit vak of van je opleiding, bijvoorbeeld op Canvas. Noteer waar je ze vond, en één regel eruit. Vind je ze niet? Noteer waar je zocht, en aan wie je het zou vragen.
2. Schrijf voor een opdracht van een ander vak een vermelding van AI-gebruik, zoals het voorbeeld in [7.4](./module-7.md#7_4). Gebruikte je geen AI voor die opdracht? Schrijf dan hoe je vermelding er zou uitzien als je Copilot een function liet uitleggen.
