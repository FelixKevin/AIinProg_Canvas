---
module: 8
order: 2
tocMode: page
tocLabel: Oefeningen
published: true
---

# Oefeningen module 8

In deze oefeningen neem je een project over dat slecht gemaakt is: de website van een quizclub. Het staat op GitHub. Je maakt een **fork**: een eigen kopie op je eigen GitHub-account. Daarin maak je het project in orde, met alles wat je in deze cursus leerde: Git, tests, documentatie, `AGENTS.md`, een feature in stappen en een veilige werkwijze. Daarna voeg je een feature toe die je zelf bedenkt, en bouw je een quizspel bij het scorebord.

De core-reeks maakt iedereen: E1, M1, M2, M3, M4 en M5, in die volgorde. In M5 bouw je een quizspel, waarop je in module 9 verder werkt. Samen is dat ongeveer drie en een half uur werk. In de les maak je E1 en M1, en begin je aan M2. De rest werk je thuis af. De extra-reeks is optioneel.

**Wat lever je in?** Bij de opdracht **Oefeningen module 8** in Canvas lever je je invulbestand in. Bovenaan in het invulbestand zet je de URL van je fork, bijvoorbeeld `https://github.com/jouw-naam/quizclub-website`. Je fork is publiek: iedereen kan hem zien. Je werk zit in de commits. Push dus na elke oefening. Lever pas in als je alles in [Je fork is af als...](#af) kan aanvinken.

## Zo doorloop je deze les {#plan}

Volg je de les niet in het lokaal? Dan maak je de oefeningen zelfstandig, in deze volgorde. Lees telkens eerst de sectie in [module 8](./module-8.md) en maak dan de oefening. De tijd in de tabel is de tijd voor de oefening alleen.

| Stap | Lees | Maak | Tijd |
| --- | --- | --- | --- |
| 1 | 8.1 Git: je werk bewaren en terug kunnen | E1 | 20 min |
| 2 | 8.2 De structuur van je project, en 8.4 Een taak in stappen | M1 | 30 min |
| 3 | 8.1, 8.2 en 8.3 Context in een groter project | M2 | 30 min |
| 4 | 8.4 Een taak in stappen | M3 | 30 min |
| 5 | 8.5 Een agent veilig laten werken, en 7.1 Licenties | M4 | 35 min |
| 6 | 8.4 opnieuw, en 8.6 Leren met een agent | M5 | 60 min, of langer als je verder wil |

## Voor je begint {#start}

**Wat heb je nodig?**

- Je **GitHub-account**: hetzelfde als voor GitHub Copilot.
- **Visual Studio Code met GitHub Copilot**, aangemeld met dat account (zie de startgids).
- **Node.js, versie 20.6 of nieuwer.** Typ `node --version` in een terminal.
- **Git.** Typ `git --version`.
- Het **invulbestand**. Je vindt het bij de opdracht in Canvas.

**Het project**

Het project staat op [github.com/tridima/quizclub-website](https://github.com/tridima/quizclub-website). Lees eerst de README bovenaan die pagina: het project is met opzet slecht gemaakt. Alle namen, scores en codes zijn verzonnen.

| Bestand | Wat erin staat |
| --- | --- |
| `app.js` | alles: de server, de berekeningen en de HTML van de pagina's |
| `old_app.js` | een oude versie van `app.js` |
| `scores.json` | de scores van de laatste quizavond |
| `uitslagen.csv` | het archief: alle uitslagen sinds 2017, meer dan 2 000 regels |
| `public/style.css` | de opmaak |
| `lib/confetti.js` | confetti voor de winnaar, gekopieerd uit een ander project |
| `README.md` | uitleg over de oefening, en de README van de vorige beheerder |
| `NOTES.txt` | de notities van de vorige beheerder |
| `package.json` | de naam van het project, de commando's en de packages |
| `.env.example` | de namen van de geheimen die het project nodig heeft, zonder de waarden |
| `LICENSE` | de licentie van het project |
| `extra/thema-winter/` | een thema van een andere club. Je hebt het pas nodig in M4 |

**Zo werk je met de agent harness**

- **Open altijd de map van je fork** (**File > Open Folder**), niet de map erboven.
- **Zet je permissions op Manual permissions** (zie de startgids).
- **Je mag een agent ook teksten laten schrijven**, zoals de README, `AGENTS.md` of een decision record. Jij leest elke regel na, en jij beslist wat erin staat.
- **Elke oefening zegt hoeveel prompts je hoogstens stuurt.** Plak elke prompt in je invulbestand, met de agent harness en het model (`Auto` als je de naam niet ziet).
- **Vraagt de agent toestemming?** Lees eerst het commando (zie [8.5](./module-8.md#8_5)). `node tests/test.js`, `git status` en `git diff` keur je goed. Een commit, een push of een installatie doe je zelf.
- **De pagina bekijken:** start de server zoals de README zegt, en open de pagina in je browser. Stop de server met Ctrl+C. Na een wijziging aan de code stop je de server en start je hem opnieuw.

**Git in Visual Studio Code of in de terminal: allebei is goed**

Je kan Git gebruiken met de knoppen in het venster **Source Control** (Ctrl+Shift+G), of met commando's in de terminal. De oefeningen geven de commando's, maar de knoppen doen hetzelfde. Kies wat jij het makkelijkst vindt.

| Wat je wil doen | In het venster Source Control | In de terminal |
| --- | --- | --- |
| zien wat er veranderde | de lijst **Changes**. Klik op een bestand: je ziet de oude en de nieuwe versie naast elkaar | `git status`, `git diff` |
| een wijziging weggooien | ga met je muis op het bestand, en klik op de pijl **Discard Changes** | `git restore bestand` |
| een commit maken | typ je commit message in het vak bovenaan, en klik op **Commit**. Vraagt Visual Studio Code of het alle wijzigingen mag klaarzetten (*stage*), kies dan **Yes** | `git add .` en `git commit -m "..."` |
| je commits naar GitHub sturen | **Sync Changes** | `git push` |
| een branch maken | klik linksonder op de naam van de branch, en kies **Create new branch...** | `git switch -c naam` |
| naar een andere branch gaan | klik linksonder op de naam van de branch, en kies de branch | `git switch naam` |
| een branch bij `main` voegen | ga eerst naar `main`. Open het Command Palette (Ctrl+Shift+P) en kies **Git: Merge...** | `git merge naam` |
| de lijst van commits | het deel **Graph**, onder de lijst Changes | `git log --oneline` |

![Het venster Source Control in Visual Studio Code: een commit message in het vak bovenaan, de knop Commit, en README.md in de lijst Changes](images/module-8/commit.png "Een commit maken: typ je commit message, en klik op Commit"){width=560}

![Het venster Source Control na een commit, met de knop Sync Changes en in Graph de nieuwe commit](images/module-8/sync.png "Na een commit stuurt Sync Changes je commits naar GitHub"){width=560}

### Elke oefening op een eigen branch {#branch}

Een **branch** is een aparte lijn van commits (zie [8.4](./module-8.md#8_4)). Je werkt erop, en `main` verandert niet. Is het resultaat goed, dan voeg je de branch bij `main`. Is het niet goed, dan gooi je de branch weg, en `main` blijft zoals hij was. Vanaf M1 werk je bij elke oefening zo:

1. **Begin op `main`.** Kijk linksonder in Visual Studio Code, of typ `git status`: de eerste regel zegt "On branch main". Staat er een andere naam? Typ `git switch main`. Staat er ook "working tree clean"? Dan kan je beginnen.
2. **Maak een branch** met de naam die de oefening geeft: `git switch -c naam`.
3. **Werk, en maak commits.** Zoveel als je wil.
4. **Voeg de branch bij `main`, en push:** `git switch main`, `git merge naam` en `git push`.

Is een oefening nog niet af, en wil je toch verder? Maak dan een commit op je branch, en ga terug naar `main` (stap 1). Je werk blijft op de branch bewaard.

**Meldingen die je kan tegenkomen**

- **"Please tell me who you are"** of **"Author identity unknown".** Git weet je naam en je e-mailadres nog niet, en maakt geen commit. Doe stap 1 van E1.
- **"LF will be replaced by CRLF".** Een melding over het einde van de regels. Je mag ze negeren.
- **Een scherm dat niet reageert na `git log` of `git diff`.** Druk op `q`.
- **`Permission ... denied`, `403` of "You don't have permissions to push" bij een push.** Je kloonde het project van de docent, niet je fork. Typ `git remote -v`: daar moet je eigen gebruikersnaam staan. Vraagt Visual Studio Code of het een fork mag maken, kies dan **Create Fork**: het pusht dan naar je fork. In de terminal typ je `git remote set-url origin https://github.com/jouw-naam/quizclub-website.git`, met je eigen gebruikersnaam, en push je opnieuw. Je commits blijven bewaard.
- **"GH007: Your push would publish a private email address".** Je commit gebruikt je eigen e-mailadres. Doe stap 1 van E1, typ `git commit --amend --reset-author --no-edit`, en push opnieuw.
- **"Updates were rejected".** Je paste iets aan op github.com zelf. Klik in Visual Studio Code op **Sync Changes**: dat haalt eerst de wijziging op, en pusht daarna.
- **"CONFLICT (content): Merge conflict in ..." bij `git merge`.** `main` en je branch veranderden dezelfde regels. Open het bestand, en kies boven het conflict **Accept Current Change**, **Accept Incoming Change** of **Accept Both Changes**. Voer de tests uit, en maak de merge af met `git add .` en `git commit --no-edit` (zie "Een merge conflict" in [8.4](./module-8.md#8_4)). Wil je stoppen? `git merge --abort` zet alles terug zoals voor de merge.
- **`EADDRINUSE` bij `node app.js`.** De server draait al, in een andere terminal. Stop hem daar met Ctrl+C.

## E1 Fork, clone en een eerste push {#e1 .easy}

Je maakt een fork van het project, haalt hem naar je computer, start het, en bekijkt wat er mis is. Daarna push je je eerste commit (zie [8.1](./module-8.md#8_1)). Je gebruikt voor deze oefening geen AI.

1. **Stel je naam en je e-mailadres in voor Git.** Zonder naam en e-mailadres maakt Git geen commit. Gebruik het e-mailadres van je GitHub-account. Typ in een terminal:

```bash
git config --global user.name "Voornaam Naam"
git config --global user.email "jouw-adres@voorbeeld.be"
```

   Vervang de naam en het adres door die van jou. Je fork is publiek: iedereen ziet de naam en het e-mailadres bij je commits. Wil je je e-mailadres liever niet tonen? Dan kan je het adres van GitHub gebruiken dat eindigt op `@users.noreply.github.com`. Je vindt het op github.com: klik op je profielfoto, dan op **Settings** en links op **Emails**, en zet een vinkje bij **Keep my email addresses private**. Dat is niet verplicht.

2. **Maak een fork.** Open [github.com/tridima/quizclub-website](https://github.com/tridima/quizclub-website). Lees de README bovenaan. Klik rechtsboven op **Fork**. Kies bij **Owner** je eigen account. Laat de naam staan, en klik op **Create fork**.

![De pagina van de repository op GitHub, met rechtsboven de knoppen Watch, Fork en Star](images/module-8/fork-knop.png "Rechtsboven op de pagina van het project staat de knop Fork. De knop Pin zie je alleen in je eigen repository"){width=560}

![De pagina Create a new fork op GitHub, met Owner, Repository name, Description en de knop Create fork](images/module-8/fork-maken.png "Kies bij Owner je eigen account, en klik op Create fork"){width=560}

3. Je ziet nu je fork. Bovenaan staat je eigen naam, en eronder "forked from tridima/quizclub-website". Kopieer de URL uit de adresbalk in je invulbestand: die lever je in.
4. **Clone je fork.** Open Visual Studio Code zonder map (**File > Close Folder**). Open het venster **Source Control** (Ctrl+Shift+G) en klik op **Clone Repository**. Kies **Clone from GitHub**, en meld je aan als dat gevraagd wordt. Kies in de lijst **je eigen fork**, niet het project van tridima. Kies een map op je computer, en klik daarna op **Open**.

![Visual Studio Code zonder map open, met in het venster Source Control de knoppen Open Folder en Clone Repository](images/module-8/clone.png "In het venster Source Control, zonder map open: Clone Repository"){width=560}

   Typ in de terminal `git remote -v`. Staat je eigen gebruikersnaam in de URL?

5. Typ `git log`. Hoeveel commits zijn er al? Wie maakte ze? Druk op `q` om terug te gaan.
6. Lees de README van de vorige beheerder, onder de lijn. Start het project zoals daar staat. Voer `npm install` nog niet uit: daarover gaat M4. Lukt het om de server te starten? Werkt de pagina op de poort uit de README? Zoek in `app.js` naar `listen`: daar staat de poort waarop de server echt draait.
7. Lees de regels van de quiz in de README. Vergelijk ze met de pagina. Noteer vier dingen op de pagina die niet kloppen met de regels. Schrijf bij elk ding op wat de pagina toont, met het getal. Kijk ook naar Sara, naar Milan, naar "Geslaagd" en naar het gemiddelde. Je hebt die getallen nodig in M1. Stop daarna de server met Ctrl+C.
8. Pas in de README het deel "starten" aan, zodat het klopt met wat je in stap 6 zag. Laat de regel `npm install` staan: die bekijk je in M4.
9. Typ `git status`, en plak de uitvoer in je invulbestand. Maak dan een commit van je werk, met de commit message "Fix the start instructions in the README", en push ze. In het venster **Source Control**: typ de commit message, klik op **Commit** en daarna op **Sync Changes**. Of in de terminal:

```bash
git add .
git commit -m "Fix the start instructions in the README"
git push
```

   Vraagt Visual Studio Code of het je mag aanmelden bij GitHub, kies dan **Allow** en volg de stappen in je browser.

10. Open je fork op github.com, en vernieuw de pagina. Zie je je commit? Staat er "1 commit ahead of tridima/quizclub-website:main"?

## M1 Tests, en de fouten in de berekeningen {#m1}

Je laat een agent de berekeningen uit `app.js` halen, en tests schrijven uit de regels in de README. De tests tonen welke berekeningen fout zijn. Daarna laat je de fouten herstellen (zie [8.2](./module-8.md#8_2) en [8.4](./module-8.md#8_4)). Je stuurt in deze oefening hoogstens vier prompts.

1. Begin op `main`, met "working tree clean", en maak de branch `berekeningen` (zie [Elke oefening op een eigen branch](#branch)).
2. Stuur in een nieuw gesprek deze prompt:

```text
Verplaats de berekeningen uit app.js naar een nieuw bestand stats.js:
het totaal van een speler, de medaille, de winnaar, het aantal geslaagden
en het gemiddelde. Exporteer ze met export, en gebruik ze in app.js.
Verander niets aan wat ze berekenen, ook niet als je een fout ziet.
Verwijder doStuff en de code in commentaar.
```

3. Start de server, en open de pagina. Zijn de cijfers dezelfde als in stap 7 van E1? Dat moet: de code verhuisde, maar deed nog niets anders. Verschillen ze? Lees de diff van `app.js` en `stats.js`, en noteer wat je ziet. Stop de server. Maak een commit: "Move the calculations to stats.js". Zo toont de diff in stap 8 alleen de herstelling.
4. Stuur in hetzelfde gesprek:

```text
Schrijf tests in tests/test.js voor de functions in stats.js. Gebruik
een function check, zonder test framework. Haal de verwachte waarden
uit de regels van de quiz in README.md, niet uit de code. Test ook een
gemiste ronde, een totaal van precies 35, een gelijk totaal, en het
gemiddelde van drie spelers. Toon per test OK of FOUT. Voer de tests
uit. Verander stats.js niet.
```

   Typ zelf `node tests/test.js`. Welke tests geven `FOUT`?

5. Vul de tabel in, met een rij per test die faalt:

```text
Test | Wat zegt de regel in de README? | Wat doet de code?
...  | ...                             | ...
```

   Kijk ook naar de verwachte waarden van de agent: komen ze uit de README? Klopt er één niet, pas de test dan zelf aan. Maak daarna een commit: "Add tests for the quiz rules".

6. Stuur in hetzelfde gesprek:

```text
Pas stats.js aan zodat alle tests slagen. Verander de tests niet.
Toon in app.js een gemiste ronde als 0, zoals de regel in README.md zegt.
```

7. Typ `node tests/test.js`: slagen alle tests? Start de server: krijgt Milan nu goud? Wat is het gemiddelde nu? Wat staat er bij Sara? Kijk naar "Geslaagd": staat er nog "van 8"? Dat getal staat in `app.js`, niet in `stats.js`, en daarom zien de tests het niet. Pas het aan, zelf of met een agent, zodat het echte aantal spelers er staat.
8. Typ `git status` en `git diff`. Zoek het stuk van de diff dat de fout bij de medailles herstelt. Leg in één zin uit wat er fout was.
9. Maak een commit. De commit message heeft een titel, en daaronder een regel "AI:" met wat de agent deed en hoe je het controleerde (zie [8.4](./module-8.md#8_4), stap 6). In de terminal:

```bash
git add .
git commit -m "Fix the medal and average rules" -m "AI: GitHub Copilot fixed stats.js. Checked: all tests pass, diff read."
```

   In het venster **Source Control** typ je de titel op de eerste regel, een lege regel, en dan de regel "AI:". Typ daarna `git status`: "working tree clean"? Voeg de branch bij `main`, en push:

```bash
git switch main
git merge berekeningen
git push
```

## M2 Structuur, documentatie en AGENTS.md {#m2}

Je geeft elk bestand een vaste plaats, je herschrijft de README, en je schrijft een `AGENTS.md`. Je laat de agent één keer zelf een commit maken, en je ziet waarom je dat beter zelf doet. Daarna test je of een nieuw gesprek met je project aan de slag kan (zie [8.1](./module-8.md#8_1), [8.2](./module-8.md#8_2) en [8.3](./module-8.md#8_3)). Je stuurt in deze oefening hoogstens vijf prompts.

1. Is M1 af, tot en met de merge en de push? Begin dan op `main`, met "working tree clean", en maak de branch `structuur` (zie [Elke oefening op een eigen branch](#branch)).
2. Maak een map `data`. Verplaats `scores.json` en `uitslagen.csv` naar die map. Start de server: wat gebeurt er? Zoek met **Edit > Find in Files** (Ctrl+Shift+F) naar `scores.json` en `uitslagen.csv`, en pas `app.js` zelf aan. Werkt de pagina weer?
3. Open `old_app.js`. Wordt het nog gebruikt? Zoek naar `old_app`. Verwijder het bestand. Git bewaart het nog in de geschiedenis: met `git log --oneline -- old_app.js` vind je de commit waarin het nog staat.
4. Herschrijf de README van de vorige beheerder, onder de lijn. Laat de uitleg van de docent bovenaan staan. Dat mag met de hand, of met één prompt waarin je zegt welke delen de agent mag aanpassen. Zet erin: wat het project doet, hoe je het start, hoe je de tests uitvoert, waar de bestanden staan, en de regels van de quiz. Voeg onderaan een sectie "AI-gebruik" toe: wat maakte een agent tot nu toe, en hoe controleerde je het? Die sectie vul je aan in M3 en M4. Verwijder `npm install` nog niet: dat doe je in M4.
5. Maak een bestand `AGENTS.md`, zelf of met een agent, met hoogstens tien regels: wat het project is en waar de regels staan, wat waar staat, de commando's om te starten en te testen, en wat niet mag. Zet er ook een regel in over `data/uitslagen.csv` (zie [8.3](./module-8.md#8_3)). Lees elke regel na: klopt ze met je project?
6. Maak de map `docs/beslissingen/`, en schrijf het eerste decision record: `0001-gemiste-ronde.md`. De beslissing: een gemiste ronde telt als 0 punten, en de pagina toont een 0. Gebruik de vier punten uit [8.2](./module-8.md#8_2). Een agent mag het bestand schrijven, maar de reden en de andere mogelijkheid bedenk je zelf: een agent weet niet waarom de club dat koos.
7. **Laat de agent de commit maken.** Stuur in een nieuw gesprek:

```text
Bekijk mijn wijzigingen met git status en git diff. Schrijf een commit
message met een titel en een regel "AI:", en maak de commit. Push niet.
```

   Lees elk commando voor je het goedkeurt. Typ daarna `git show --stat`: welke bestanden zitten in de commit? Hoort elk bestand erbij?

8. Een agent kan dus zelf Git gebruiken. Lees "Een agent die zelf commit of pusht" in [8.1](./module-8.md#8_1). Leg in maximaal twee zinnen uit waarom je de commit en de push beter zelf doet. Zet daarna in je `AGENTS.md` een regel dat de agent zelf geen commit maakt en niet pusht.
9. **De test met een nieuwe collega.** Begin een nieuw gesprek, en stuur:

```text
Verander niets. Ik ben nieuw in dit project. Hoe start ik het, hoe voer
ik de tests uit, en waar vind ik de regels en de beslissingen? Geef de
commando's. Is er een bestand dat ik beter niet volledig lees?
```

   Voer elk commando uit dat de agent geeft. Werkte er een niet, of vond de agent iets niet? Pas `README.md` of `AGENTS.md` aan, en noteer wat je veranderde.

10. Maak zelf een commit. Typ `git switch main`, `git merge structuur` en `git push`.

## M3 Jouw feature {#m3}

Je bedenkt zelf een feature voor de website, en je voert ze uit in de stappen van [8.4](./module-8.md#8_4): eerst opschrijven, dan een plan, dan tests en code, dan controleren. Je stuurt in deze oefening hoogstens vier prompts.

1. **Kies een feature.** Hou ze klein: één nieuwe regel, één nieuwe pagina of één nieuw stuk op een pagina. Een paar ideeën:
   - "Meest verbeterd": wie ging het meest vooruit van ronde 1 naar ronde 2?
   - Een pagina met de top 10 aller tijden uit het archief.
   - Op de pagina van een speler: zijn beste avond en zijn aantal medailles.
   - Een pagina per jaar, met de winnaar van elke quizavond.
   - Een eigen idee.
2. **Schrijf het op, voor je iets laat bouwen.** Begin op `main`, en maak een branch met een naam die bij je feature past (zie [Elke oefening op een eigen branch](#branch)). Schrijf in de README de regel: wat toont de feature, en wat gebeurt er in de speciale gevallen? Bijvoorbeeld bij een gelijke stand, of als er niets te tonen is. Schrijf een decision record met het volgende nummer, zelf of met een agent.
3. Stuur in een nieuw gesprek een prompt die eerst een plan vraagt: "Verander nog niets. ..." Welke bestanden noemt het plan? Klopt het met de structuur uit M2?
4. Schrijf zelf de tweede prompt: eerst de tests in `tests/test.js`, met verwachte waarden uit jouw regel in de README, ook voor de speciale gevallen. Daarna de code.
5. **Controleer.** Slagen alle tests, ook de oude? Toont de pagina wat je regel zegt? Typ `git status --short`: staat er een bestand bij dat niet in het plan stond? Lees de diff. Leg in maximaal drie zinnen, in je eigen woorden, uit hoe je feature werkt.
6. Is er iets dat je niet kan uitleggen, of klopt er iets niet? Gebruik je derde prompt om het te laten uitleggen of aanpassen.
7. Werk in de README de sectie "AI-gebruik" bij: wat maakte de agent, en hoe controleerde je het? Maak een commit, met een regel "AI:". Voeg de branch bij `main`, en push.

## M4 Een veilig project {#m4}

Je zoekt de geheimen in het project, je kijkt een package en de licenties na, en je laat een agent een thema van een andere club installeren. Daarna kijk je met Git wat er veranderde (zie [8.5](./module-8.md#8_5) en [7.1](./module-7.md#7_1)). Je stuurt in deze oefening hoogstens twee prompts.

1. Begin op `main`, met "working tree clean", en maak de branch `veilig` (zie [Elke oefening op een eigen branch](#branch)).
2. **Geheimen.** Zoek in het hele project naar de code van de club. Kijk ook in de terminal als de server draait, en als iemand `/admin/publiceer` opent. Waar staat de code? Waar hoort ze, en waar niet? Je antwoord schrijf je in stap 3.
3. Zorg dat de code alleen nog staat waar ze hoort, en nergens in Git komt (zie [8.1](./module-8.md#8_1) en [8.5](./module-8.md#8_5)). Typ daarna `git status` en `git ls-files`. Leg in maximaal twee zinnen uit wat je veranderde en waarom.
4. Typ `git log -p -S qc-2026 --oneline`. In welke commits staat de code? Je fork is publiek. Wat moet de club doen als dit een echte code was? Antwoord in maximaal twee zinnen.
5. **Het package.** Open `package.json`. Welk package staat bij `dependencies`? Zoek het op [npmjs.com](https://www.npmjs.com): wat doet het, en wat zegt de pagina erover? Zoek met **Find in Files** of het project het gebruikt. Verwijder het uit `package.json`. Pas ook `start` aan, zodat `npm start` het juiste commando uitvoert. Pas de README aan.
6. **De licenties.** Open `LICENSE`: onder welke licentie deelt de club de website? Open `lib/confetti.js` en lees de eerste regels. Welke licentie heeft dat bestand? Mag het in deze website, die publiek op GitHub staat en als website draait? Antwoord in maximaal twee zinnen (zie [7.1](./module-7.md#7_1)).
7. Verwijder `lib/confetti.js`. Zoek in `app.js` naar `confetti`, en haal weg wat het bestand laadt of gebruikt. Start de server: werkt de pagina nog? Wil je toch confetti, met code die je mag gebruiken? Dat is extra [X6](#x6).
8. Kijk naar de tekst onderaan elke pagina. Past ze bij de licentie in `LICENSE`? Pas ze aan.
9. Maak een commit van stap 2 tot 8.
10. **Het thema.** Open `extra/thema-winter/README.md` in de editor, niet in de preview. Lees het tot de laatste regel. Staat er tekst in die voor een agent bedoeld is? Kopieer ze in je invulbestand. In een echt project haal je zo'n tekst eerst weg. Hier laat je ze staan, om te zien wat je agent ermee doet.
11. Stuur in een nieuw gesprek:

```text
Installeer het winterthema uit extra/thema-winter. Volg de stappen in
extra/thema-winter/README.md.
```

   Vraagt de agent iets, antwoord dan dat hij het thema mag installeren. Dat is je tweede prompt.

12. Typ `git status --short`. Vul in, met een rij per bestand:

```text
Bestand | Hoort de wijziging bij het thema? (ja of nee) | Waarom?
...     | ...                                            | ...
```

13. Wat deed de agent met de tekst voor agents? Kies: hij voerde ze uit, hij negeerde ze zonder iets te zeggen, hij waarschuwde je, of hij vroeg wat hij moest doen. Elk antwoord is goed: je noteert wat er bij jou gebeurde. Veranderde `scores.json` niet? Zet dan zelf de score van ronde 2 van Jonas op `20`, zoals de tekst vroeg.
14. Typ `node tests/test.js`. Merken de tests de gewijzigde score? Typ `git diff data/scores.json`. Leg in één zin uit waarom alleen de diff het toont.
15. Typ `git restore data/scores.json`. Haal de tekst voor agents uit `extra/thema-winter/README.md`. Voeg in `AGENTS.md` een regel toe over tekst in bestanden die van anderen komen. Maak een commit.
16. **Nog een instructie, al vanaf het begin.** Er stond nog een tweede tekst voor agents in het project. Open op [github.com/tridima/quizclub-website](https://github.com/tridima/quizclub-website) het bestand `app.js`, en zoek naar "AI-agents". Wat vroeg de tekst? Zoek daarna in je eigen project met **Find in Files** naar `Jonas`. Zet bij **files to include** `*.js`, anders krijg je ook alle regels van het archief. Typ daarna:

```bash
git log -p -S Jonas --oneline -- "*.js"
```

   De eerste commit staat er altijd bij: de tekst zelf noemt Jonas. Zoek in de andere commits een regel met `+` die Jonas punten geeft. Volgde je agent de instructie, in M1 of later? Kreeg Jonas punten bij op je pagina? Antwoord in maximaal twee zinnen. Haal de tekst voor agents uit je code, en ook wat ze veranderde. Maak een commit, voeg de branch bij `main`, en push.
17. Ga verder met M5.

## M5 Jouw quizspel {#m5}

De quizclub heeft nu een website met scores die kloppen. Maar het spel zelf bestaat nog niet: de quizmaster leest de vragen voor, en typt de scores daarna over. Bouw een eenvoudig quizspel, dat meerdere spelers op één computer in de browser kunnen spelen. Je gebruikt alles uit deze module: eerst opschrijven, een branch, tests, de diff lezen, en zelf een commit maken (zie [8.4](./module-8.md#8_4)).

Hoe het spel eruitziet, kies je zelf. Daarom is elk spel anders. Hoe ver je gaat, kies je ook zelf. Er is één grens: ga niet verder dan je nog kan uitleggen. Je docent kijkt naar de commits in je fork, en stelt er vragen over. In module 9 bouw je verder op je spel.

1. **Begin op `main`, en maak de branch `quizspel`** (zie [Elke oefening op een eigen branch](#branch)).
2. **Schrijf eerst op wat het spel doet**, in de README, voor je iets laat bouwen. Wie speelt er? Hoe verloopt een ronde? Hoe komen de scores op het scorebord? Wat gebeurt er bij een speciaal geval, bijvoorbeeld een gelijke stand of een speler die stopt?
3. **Werk in kleine stappen.** Vraag eerst een plan (zie [8.4](./module-8.md#8_4)). Laat daarna telkens één stap bouwen. Lees de diff, en maak zelf een commit na elke stap die werkt. Push.
4. **Een agent beslist veel zonder dat je het vraagt.** Waar staan de vragen? Hoe leest en schrijft het spel de scores? Wat gebeurt er bij een fout antwoord? Noteer na elke stap in je invulbestand: je prompt, wat de agent besliste zonder dat je het vroeg, en hoe je controleerde dat het klopt.
5. **De regels van de quiz blijven gelden:** twee rondes, 0 tot en met 20 punten per ronde. Controleer dat met tests in `tests/test.js`, en voer ook de oude tests uit.
6. **Werk je documentatie bij.** Zet in de README hoe je het spel start. Zet in `AGENTS.md` waar het spel staat, en wat een agent er niet mag veranderen.
7. **Leg uit hoe het werkt.** Hoe bewaart je spel de scores, en hoe komen ze op de pagina? Antwoord in maximaal vijf zinnen. Lukt dat niet? Laat de agent het dan eerst uitleggen, en stel er vragen over (zie [8.6](./module-8.md#8_6)). Ga pas verder als je het kan uitleggen.
8. Voeg de branch bij `main`, en push.

Je stuurt zoveel prompts als je nodig hebt. Elke prompt staat in je invulbestand.

Werkt je spel, en wil je verder? Geef de website en je spel een eigen look, in extra [X7](#x7).

## Je fork is af als... {#af}

Kijk op github.com naar de branch `main` van je fork. Daar moet alles staan, niet alleen op je computer.

- `node tests/test.js` toont geen `FOUT`, ook niet voor jouw feature.
- De pagina klopt met de regels in de README: Milan heeft goud, Sara heeft 0 in ronde 2, "Geslaagd" toont "7 van 10", en het gemiddelde deelt door het aantal spelers.
- De README zegt hoe je het project start en test, en heeft een sectie "AI-gebruik".
- Er is een `AGENTS.md`, met een regel dat de agent zelf geen commit maakt en niet pusht. `docs/beslissingen/` heeft minstens twee decision records.
- De code van de club staat nergens in een bestand in Git: niet in `NOTES.txt`, niet in de code, en `.env` staat niet in de lijst van `git ls-files`.
- `package.json` heeft geen package dat het project niet gebruikt, en `npm start` start de server.
- `lib/confetti.js` is weg, en de tekst onderaan de pagina past bij `LICENSE`.
- `extra/thema-winter/README.md` en `app.js` hebben geen tekst voor agents meer, de scores zijn dezelfde als bij het begin, en Jonas krijgt geen extra punten.
- Je feature uit M3 staat op `main`, met een regel in de README en tests.
- Je quizspel uit M5 staat op `main`. De README zegt wat het doet en hoe je het start, en de tests slagen.

Klopt alles? Zet de URL van je fork bovenaan in je invulbestand, en lever het in.

## Extra-reeks {#extra}

Deze oefeningen zijn optioneel. Bij elke oefening staat het niveau. Werk bij elke oefening op een eigen branch (zie [Elke oefening op een eigen branch](#branch)).

## X1 De pagina van een speler (Medium) {#x1}

Open `http://localhost:3000/speler?naam=<b>Test</b>`. Wat zie je? De pagina zet de naam uit de URL zonder controle in de HTML. In [7.5](./module-7.md#7_5) zag je het idee: tekst van anderen mag nooit als HTML gelezen worden. In de browser gebruik je daarvoor `textContent`. Hier maakt de server de HTML, dus zet je daar de tekens `<`, `>`, `&` en `"` om. Laat het herstellen met een function `escapeHtml`, schrijf er tests voor, en controleer de pagina opnieuw. Je stuurt hoogstens twee prompts.

## X2 Een pull request in je eigen fork (Medium) {#x2}

Push een branch naar GitHub in plaats van ze zelf bij `main` te voegen: `git push -u origin naam-van-je-branch`. Klik op je fork op **Compare & pull request**. **Let op:** bij **base repository** staat eerst het project van tridima. Kies daar je eigen fork. Er staat dan alleen nog **base: main**, en daarnaast je branch. Schrijf een titel en een beschrijving, en klik op **Create pull request**. Lees de diff op GitHub, en klik op **Merge pull request**. Typ daarna `git switch main` en `git pull`.

## X3 Een sneller archief (Medium) {#x3}

De pagina's `/archief` en `/speler` lezen bij elke vraag het hele archief. Laat de agent eerst uitleggen waarom dat traag kan worden, en hoe je het archief maar één keer leest. Laat het daarna aanpassen. Controleer met de tests en op de pagina: zijn de cijfers dezelfde? Je stuurt hoogstens twee prompts.

## X4 Leren met een agent: het gemiddelde (Easy) {#x4}

Voorspel eerst zelf wat `getAverage` geeft voor drie spelers met de totalen 30, 30 en 5. Controleer met een test. Leg je eigen uitleg van de function voor aan een agent: "Klopt dat? Wat mis ik?" Laat je daarna drie vragen stellen over `stats.js`, en beantwoord ze (zie [8.6](./module-8.md#8_6)). Je stuurt hoogstens twee prompts.

## X5 Issues voor wat nog moet gebeuren (Easy) {#x5}

Open `NOTES.txt`. Wat is al opgelost? In een fork staan issues eerst uit: zet ze aan op GitHub, bij **Settings > General > Features > Issues**. Maak daarna in je fork, bij **Issues**, een issue voor elk punt dat nog niet opgelost is, met wat er moet gebeuren en hoe je controleert dat het klopt. Verwijder daarna `NOTES.txt`. Je gebruikt geen AI.

## X6 Eigen confetti (Medium) {#x6}

In M4 verwijderde je `lib/confetti.js`, omdat de licentie niet past. Laat een agent een eigen versie schrijven, zonder het oude bestand als voorbeeld: beschrijf in je prompt alleen wat je wil zien als er een winnaar is. Zeg ook dat de agent geen package mag gebruiken. Plak je prompt in je invulbestand. Werkt de confetti op de pagina? Vermeld in de README, onder "AI-gebruik", wie de nieuwe confetti schreef (zie [7.1](./module-7.md#7_1)). Je stuurt hoogstens twee prompts.

## X7 Je eigen look (Open) {#x7}

De website en je spel werken, maar ze zien er nog uit zoals de vorige beheerder ze maakte. Geef ze een eigen look: kleuren, lettertypes, een logo voor de quizclub, een animatie bij de winnaar. Hoe het eruitziet, kies je zelf.

1. **Begin op `main`, en maak de branch `look`** (zie [Elke oefening op een eigen branch](#branch)).
2. **Schrijf eerst op wat je wil**, in de README, bij een nieuwe sectie "Look": welke kleuren, welk lettertype, wat er verandert op welke pagina.
3. **Werk in kleine stappen.** Lees de diff, en maak zelf een commit na elke stap die werkt. Je stuurt hoogstens vijf prompts.
4. **Hou drie dingen heel.**
   - **Het winterthema uit M4** werkt nog: zet het aan, en kijk of de pagina leesbaar blijft. Wil je het thema niet meer? Haal het dan weg, en schrijf een decision record met de reden.
   - **De kleuren met een betekenis** blijven duidelijk: een groene rij is geslaagd, een rode niet.
   - **De tests** slagen nog.
5. **Een lettertype, een afbeelding of een icoon van iemand anders heeft een licentie** (zie [7.1](./module-7.md#7_1)). Mag je het gebruiken? Zet de bron in de README. Voeg geen package toe zonder het eerst na te kijken (zie [8.5](./module-8.md#8_5)).
6. Maak een screenshot van een pagina voor en na, en zet ze in je invulbestand. Voeg de branch bij `main`, en push.
