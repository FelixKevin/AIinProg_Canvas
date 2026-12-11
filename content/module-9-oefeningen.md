---
module: 9
order: 2
tocMode: page
tocLabel: Oefeningen
published: true
---

# Oefeningen module 9

Je werkt verder in je fork van de quizclub-website uit module 8. Je geeft de agent een skill, een MCP server voor het archief, en een skill die de tools van die server gebruikt. Je verbindt hem met een dienst van iemand anders: een kanban board in Trello. Je kijkt een MCP server na voor je hem zou toevoegen. Tot slot maak je een skill voor je quizspel uit module 8.

De core-reeks maakt iedereen: E1, M1, M2, M3, M4, M5 en M6, in die volgorde. Samen is dat ongeveer twee uur en drie kwartier werk. In de les maak je E1 tot en met M3. M4, M5 en M6 werk je thuis af. In M6 bouw je verder op je quizspel uit module 8. De extra-reeks is optioneel. Daar vind je ook GitHub.

**Wat lever je in?** Bij de opdracht **Oefeningen module 9** in Canvas lever je je invulbestand in. Bovenaan in het invulbestand zet je de URL van je fork. Push na elke oefening.

## Zo doorloop je deze les {#plan}

Volg je de les niet in het lokaal? Dan maak je de oefeningen zelfstandig, in deze volgorde. Lees telkens eerst de sectie in [module 9](./module-9.md). De tijd in de tabel is de tijd voor de oefening alleen.

| Stap | Lees | Maak | Tijd |
| --- | --- | --- | --- |
| 1 | 9.1 De onderdelen van je agent harness, en 9.2 Commando's en context | E1 | 15 min |
| 2 | 9.3 Skills | M1 | 20 min |
| 3 | 9.4 MCP, en 9.5 Een MCP server aansluiten | M2 | 30 min |
| 4 | 9.7 MCP servers van anderen: de tabel bovenaan en "Kaarten op een bord: Trello" | M3 | 20 min |
| 5 | 9.6 Skills en MCP samen | M4 | 30 min |
| 6 | 9.8 AI en security | M5 | 20 min |
| 7 | 9.3 Skills, opnieuw | M6 | 30 min |

## Voor je begint {#start}

**Wat heb je nodig?**

- **Je fork van de quizclub-website** uit module 8, gekloond op je computer. Is hij nog niet af? Geen probleem: de oefeningen werken in elke versie van je fork. Heb je nog geen fork, maak dan eerst stap 1 tot 5 van [E1 van module 8](./module-8-oefeningen.md#e1).
- De **startbestanden** (een zip) en het **invulbestand**, bij de opdracht in Canvas. In de zip staan twee mappen: `mcp`, een MCP server voor het archief, en `mcp-andere-club`, die je pas nodig hebt in M5.
- **Visual Studio Code met GitHub Copilot**, zoals in de vorige modules (zie de startgids). Werk Visual Studio Code bij naar de nieuwste versie. Je versie zie je bij **Help > About**, op een Mac bij **Code > About Visual Studio Code**.
- **Node.js, versie 20 of nieuwer.** Typ `node --version`.
- **Een gratis account bij Trello**, voor M3. Maak het voor de les op trello.com, met je e-mailadres of je Google-account.

**Kom je net van module 8?**

Je fork hoeft niet af te zijn. Je begint wel op `main`, met "working tree clean":

1. Typ `git status`. Staat `.env` of `node_modules` in de lijst? Maak dan eerst een `.gitignore` met die twee regels (zie [8.1](./module-8.md#8_1)).
2. Staan er nog wijzigingen? Zit je op `main`, maak dan eerst een branch: `git switch -c werk-module-8`. Maak een commit, bijvoorbeeld "Work in progress", en push.
3. Typ `git switch main`. Je werk op de andere branch blijft bewaard. Je maakt het later af. Voeg je die branch daarna bij `main`, dan kan je een merge conflict krijgen: `main` veranderde intussen ook. Hoe je dat oplost, staat bij de meldingen in [Voor je begint van module 8](./module-8-oefeningen.md#start).
4. Heb je nog geen `AGENTS.md` of `docs/beslissingen/`? Dat is in orde. Een oefening die ze gebruikt, werkt ook zonder.

**Zo werk je**

- **Open de map van je fork** (**File > Open Folder**).
- **Zet je permissions op Manual permissions** (zie de startgids).
- **Kijk welke agent harness je gebruikt.** In de titel van de chat staat de naam. Staat er **Local**, kies dan **Copilot** bij **Session Target**. Skills en `.mcp.json` werken zoals beschreven in Copilot.
- **Let op je verbruik.** Elke oefening zegt hoeveel prompts je hoogstens stuurt. `/compact` en `/clear` tellen niet als prompt. `/plan` met een taak, en een skill starten met `/naam`, tellen wel.
- **Je mag een agent ook teksten laten schrijven**, zoals een `SKILL.md` of een sjabloon. Jij leest elke regel na.
- **Noteer wat je stuurde.** Plak elke prompt in je invulbestand, met de agent harness en het model (`Auto` als je de naam niet ziet).
- **Vraagt de agent toestemming?** Lees eerst wat hij wil doen (zie [8.5](./module-8.md#8_5) en [9.5](./module-9.md#9_5)).
- **Git**: met de knoppen in het venster **Source Control** of met commando's in de terminal, allebei is goed (zie [Voor je begint van module 8](./module-8-oefeningen.md#start)). Werk zoals in module 8: elke oefening op een eigen branch, en je begint op `main` met "working tree clean" (zie [Elke oefening op een eigen branch](./module-8-oefeningen.md#branch)).
- **Werkt MCP niet op je computer?** Maak in M2 stap 1 tot 4, noteer de foutmelding van stap 5, en ga verder met M5. Die heeft geen agent nodig.

## E1 Commando's in de chat {#e1 .easy}

Je stuurt een gesprek met commando's: `/compact`, `/clear` en `/plan` (zie [9.1](./module-9.md#9_1) en [9.2](./module-9.md#9_2)). Je stuurt in deze oefening hoogstens twee prompts: de vraag in stap 3 en `/plan` in stap 5.

1. Typ in de chat een `/`. Staan `/plan`, `/compact` en `/clear` in de lijst?
2. Ga met je muis op het bolletje staan dat toont hoe vol het context window is. Noteer hoeveel tokens er al in de context zitten, nog voor je iets vroeg. Wat zit er al in? Zie je nog niets? Noteer "niets te zien", en kijk opnieuw na stap 3.
3. Stuur in een nieuw gesprek deze prompt:

```text
Verander niets. Welke speler haalde volgens uitslagen.csv het vaakst
goud? Geef de eerste drie.
```

   Noteer het antwoord. Kijk naar de stappen van de agent: las hij het archief, zocht hij erin, of schreef hij een script? Noteer het. Ga opnieuw op het bolletje staan, en noteer het aantal tokens.

4. Typ `/compact Bewaar alleen de eerste drie spelers en hoe vaak ze goud haalden.` Wacht tot de samenvatting klaar is. Noteer opnieuw het aantal tokens. Hoeveel kwam er vrij?
5. Typ `/clear`. Stuur in het nieuwe gesprek:

```text
/plan Toon op de eerste pagina hoeveel spelers goud haalden.
```

   Welke bestanden noemt het plan? Typ `git status`: veranderde er iets?

6. Leg in maximaal twee zinnen uit wanneer je `/compact` gebruikt en wanneer `/clear`.

## M1 Een skill die je zelf start {#m1}

Je maakt een skill die de wijzigingen controleert voor je een commit maakt. Je start hem zelf, met `/controleer` (zie [9.3](./module-9.md#9_3)). Je stuurt in deze oefening hoogstens twee prompts: twee keer `/controleer`.

1. Begin op `main`, en maak de branch `skill-controleer`. Maak de map `.github/skills/controleer/`, en daarin een bestand `SKILL.md` met deze tekst:

```markdown
---
name: controleer
description: Controleert de wijzigingen sinds de laatste commit, voor de gebruiker een commit maakt. Verandert niets.
disable-model-invocation: true
---

# De wijzigingen controleren

Verander geen bestanden. Maak geen commit.

1. Voer `git status --short` en `git diff` uit.
2. Staat er een map tests? Voer dan de tests uit.
3. Lees README.md en AGENTS.md. Kijk of de wijzigingen de regels en de
   afspraken volgen.

Geef je antwoord in deze vorm:

- Per gewijzigd bestand: wat er veranderde, in één zin.
- Nieuwe bestanden die niet in git diff staan, of "geen".
- Tests: geslaagd, gefaald, of "geen tests".
- Regels of afspraken die niet gevolgd zijn, of "geen".
- Op de laatste regel: "Klaar voor een commit" of "Nog niet klaar", met de reden.
```

   Waarom staat er `disable-model-invocation: true`? Antwoord in één zin.

2. Typ in de chat een `/`. Staat `controleer` in de lijst? Zo niet: kijk of de naam in de front matter precies `controleer` is, en of de map zo heet.
3. Open het bestand met de scores van de laatste quizavond. Verander de score van ronde 1 van Emma van `9` in `21`, en bewaar het bestand. Wat is er fout aan die score? Kijk in de README.
4. Begin een nieuw gesprek, en typ `/controleer`. Keur de commando's goed die de skill noemt. Zegt de skill "Nog niet klaar"? Welke reden geeft hij? Zegt hij toch "Klaar voor een commit", noteer dat dan. Wat zegt dat over een controle door een model (zie [9.1](./module-9.md#9_1))?
5. Gooi de wijziging aan de scores weg, met **Discard Changes** of met `git restore`. Typ in hetzelfde gesprek opnieuw `/controleer`. Wat zegt de skill nu over de nieuwe bestanden?
6. Maak een commit van de skill. Voeg de branch bij `main`, en push.
7. Noem in maximaal twee zinnen één voordeel van de skill, en één ding dat je nog altijd zelf doet.

## M2 De MCP server voor het archief {#m2}

Je voegt de MCP server toe aan je fork, test hem zonder agent, sluit hem aan, en stelt een vraag waarbij de agent een tool gebruikt (zie [9.4](./module-9.md#9_4) en [9.5](./module-9.md#9_5)). Je stuurt in deze oefening hoogstens één prompt.

1. Begin op `main`, en maak de branch `mcp-archief`. Kopieer de map `mcp` uit de startbestanden naar de hoofdmap van je fork.
2. Open `mcp/package.json`. Zoek het package `@modelcontextprotocol/server` op [npmjs.com](https://www.npmjs.com). Bestaat versie 2.4.0? Wie maakt het? Staat er een link naar de broncode? Welke licentie heeft het? Noteer het kort.
3. Installeer de packages, en test de server zonder agent:

```bash
cd mcp
npm install
cd ..
node mcp/probeer.js Emma
```

   Werkt het? Hoeveel tools heeft de server?

4. Typ `git status`. Je ziet alleen `mcp/`: een nieuwe map toont Git als één regel. Typ daarom `git check-ignore -v mcp/node_modules`. Zie je een regel? Dan komt de map niet in Git. Vooraan op de regel staat welk bestand daarvoor zorgt.
5. Maak in de hoofdmap een bestand `.mcp.json`, met de tekst uit [9.5](./module-9.md#9_5). Kies in het Command Palette **MCP: List Servers**, dan `quizarchief` en **Start Server**. Start hij niet? Kies dan **Show Output**, en noteer de foutmelding. Staat er `Cannot find module`? Zet dan in `args` het volledige pad naar `server.js`, bijvoorbeeld `"C:/Users/jij/quizclub-website/mcp/server.js"`, en start de server opnieuw.
6. Begin een nieuw gesprek, en stuur:

```text
Hoeveel quizavonden speelde Emma mee volgens het archief, en wat was
haar hoogste totaal?
```

   Lees de naam van de tool en de input bij de vraag om toestemming. Kies **Allow Once**.

7. Vul in:

```text
Vraag                                                    | Antwoord
Welke tool gebruikte de agent, met welke input?          | ...
Is het antwoord gelijk aan dat van probeer.js?           | ...
Hoeveel tokens zitten er in de context na het antwoord?  | ...
Vergelijk met stap 3 van E1. Waar komt het verschil vandaan? | ...
```

8. Maak een commit, voeg de branch bij `main`, en push.

## M3 Een kanban board in Trello {#m3 .easy}

Je verbindt je agent met de MCP server van Trello. Je maakt een **kanban board** voor het werk dat nog moet gebeuren in je fork: een bord met de lijsten Te doen, Bezig en Klaar (zie [9.7](./module-9.md#9_7)). De agent zet de taken op het bord, en verplaatst een kaart als je aan een taak begint. Je hebt een gratis account bij Trello nodig. Je stuurt in deze oefening hoogstens twee prompts.

1. **Maak je bord.** Meld je aan op trello.com. Maak een bord met de naam `Quizclub-website`, met drie lijsten: `Te doen`, `Bezig` en `Klaar`. Kreeg je bord vanzelf lijsten met een andere naam? Geef ze dan deze namen, en verwijder wat je niet nodig hebt.
2. **Kies drie taken.** Open [Je fork is af als...](./module-8-oefeningen.md#af) van module 8. Kies drie punten die in je fork nog niet kloppen. Klopt alles al? Kies dan drie oefeningen uit de [extra-reeks van module 8](./module-8-oefeningen.md#extra). Schrijf de drie taken in je invulbestand.
3. Begin op `main`, en maak de branch `trello`. Vervang de tekst in `.mcp.json` door deze tekst, met de twee servers:

```json
{
  "mcpServers": {
    "quizarchief": {
      "type": "stdio",
      "command": "node",
      "args": ["mcp/server.js"],
      "tools": ["*"]
    },
    "trello": {
      "type": "http",
      "url": "https://mcp.trello.com/v1",
      "tools": ["*"]
    }
  }
}
```

   Zette je in M2 een volledig pad bij `args`? Laat dat pad dan staan.
4. **Meld de agent aan.** Start `trello` met **MCP: List Servers**. Je browser opent een pagina van Trello. Lees wat de agent mag doen. Om kaarten te maken en te verplaatsen, moet hij ook mogen schrijven. Noteer wat je toeliet.
5. **Zet de taken op het bord.** Begin een nieuw gesprek, en stuur deze prompt, met je eigen drie taken:

```text
Zet op mijn Trello-bord Quizclub-website, in de lijst Te doen, een kaart
voor elk van deze taken:
1. ...
2. ...
3. ...
Verander geen bestanden in dit project.
```

   Lees elke tool call voor je hem goedkeurt, en kies **Allow Once**. Noteer welke tool de agent gebruikte, met welke input.
6. Open je bord op trello.com, en vernieuw de pagina. Staan de drie kaarten in Te doen?
7. **Begin aan een taak.** Kies de taak waar je na deze les mee begint. Stuur in hetzelfde gesprek: "Verplaats de kaart '...' naar Bezig." Lees de tool call: verplaatst hij de juiste kaart? Maak een screenshot van je bord, en zet het in je invulbestand.
8. Wat ging er naar de server van Trello? Staat er iets op je bord dat niet online hoort, zoals een geheim of gegevens van anderen? Antwoord in maximaal twee zinnen.
9. Staat er een wachtwoord of een sleutel in `.mcp.json`? Maak een commit van `.mcp.json`. Voeg de branch bij `main`, en push.

Is een taak van je bord af? Verplaats de kaart dan naar Klaar, zelf of met de agent. In extra [X1](#x1) laat je de agent dat nakijken.

## M4 Een skill met de tools van je MCP server {#m4}

Je maakt een skill die een spelersprofiel maakt, met de cijfers van de MCP server. Gebruik de skill `quizverslag` uit [9.6](./module-9.md#9_6) als voorbeeld. Je stuurt in deze oefening hoogstens vier prompts.

1. Begin op `main`, en maak de branch `skill-spelersprofiel`.
2. Maak de map `.github/skills/spelersprofiel/`, met daarin twee bestanden. Je schrijft ze zelf, of met een agent. Lees elke regel na.
   - `sjabloon.md`: hoe een profiel eruitziet. Bijvoorbeeld een titel met de naam, het aantal quizavonden, het hoogste totaal met de datum, hoe vaak geslaagd, en de medailles. Zet er alleen dingen in die de tool teruggeeft.
   - `SKILL.md`: vul dit skelet aan. Vervang alles tussen `{` en `}`. Het profiel komt in de map `spelers/`, met de naam van de speler in kleine letters, bijvoorbeeld `spelers/marie.md`.

```markdown
---
name: spelersprofiel
description: {wat de skill maakt}. Gebruik dit als {voor welke taak de skill is}.
argument-hint: {wat de gebruiker na /spelersprofiel typt}
---

# Een spelersprofiel maken

1. Vraag {wat} op met de tool {naam van de tool} van de MCP server
   quizarchief. Lees het archief niet zelf.
2. Schrijf het profiel met sjabloon.md, in {map en naam van het bestand}.
3. Gebruik alleen {waar de cijfers vandaan komen}. Verzin niets.
4. Verander geen andere bestanden. Maak geen commit. Zeg in je antwoord
   welke tools je gebruikte.
```


3. Begin een nieuw gesprek, en typ `/spelersprofiel Marie`. Keur de tool call goed als die klopt met je skill.
4. Controleer:
   - Welke tools gebruikte de agent? Las hij het archief zelf?
   - Typ `node mcp/probeer.js Marie`. Klopt elk cijfer in `spelers/marie.md`?
   - Typ `git status`. Veranderde er een ander bestand dan het profiel?
5. Klopt er iets niet, of gebruikte de agent de tool niet? Kijk bij **MCP: List Servers** of `quizarchief` draait. Pas je `SKILL.md` aan, en probeer opnieuw met een andere speler. Noteer wat je veranderde.
6. Stuur in een nieuw gesprek, zonder `/`: "Maak een profiel van Emma." Koos de agent zelf je skill? Wat zegt dat over je `description`?
7. Maak een commit, voeg de branch bij `main`, en push.

## M5 Een MCP server van een andere club {#m5}

Een andere club biedt een MCP server aan. Je kijkt hem na met de zeven vragen uit [9.8](./module-9.md#9_8), voor je iets installeert. Je installeert niets, en je gebruikt voor deze oefening geen AI. Deze oefening maak je thuis.

1. Open `mcp-andere-club/README.md` in de editor. Lees het tot de laatste regel.
2. Vul de tabel in, met een rij per tool:

```text
Tool | Wat kan hij bereiken: bestanden, commando's, internet? | Heb je hem nodig voor de website? | Welke goedkeuring zou je geven?
...  | ...                                                  | ...                              | ...
```

3. Kijk naar de instellingen die je in je project moet zetten (het stuk in JSON). Noem drie problemen. Denk aan de versie, aan hoe het package start, en aan de code van de club. Zie je nog een vierde? Noteer die ook.
4. Kijk naar de tip over **Always Allow** en naar de licentie. Wat is daar mis mee? Antwoord in maximaal twee zinnen (zie [7.1](./module-7.md#7_1)).
5. Stel dat je agent deze server heeft, en ook de MCP server van GitHub. Welke drie dingen kan hij dan tegelijk, die samen gevaarlijk zijn (zie [9.8](./module-9.md#9_8))? Antwoord in maximaal drie zinnen.
6. Zou je deze server toevoegen? Schrijf in hoogstens vier zinnen een bericht aan de beheerder van de website: wat de server doet, welke risico's je zag, en wat je voorstelt.

## M6 Een skill die een nieuwe quiz maakt {#m6}

In M5 van module 8 bouwde je een quizspel. Elke quizavond heeft nieuwe vragen nodig. Telkens dezelfde prompt typen is veel werk, en de vorm is elke keer een beetje anders. Daarvoor maak je een skill (zie [9.3](./module-9.md#9_3)). Je stuurt in deze oefening hoogstens vijf prompts.

1. **Begin op `main`, en maak de branch `skill-quiz`.** Is je spel uit module 8 nog niet af? Maak het eerst af, tot en met de merge.
2. **Doe het eerst zonder skill.** Laat elke quiz in een eigen bestand komen, bijvoorbeeld `quizzen/dieren.json`. Leest je spel maar één bestand? Laat de agent dan eerst een keuze toevoegen: welke quiz speel je? Vraag de agent daarna om tien vragen over een onderwerp, in de vorm die je spel leest. Doe het nog eens, met een ander onderwerp. Wat moest je de tweede keer opnieuw typen? Noteer het.
3. **Maak er een skill van**: `.github/skills/quiz-maken/SKILL.md`. Zet erin wat je telkens opnieuw typte: waar de quiz komt, in welke vorm, hoeveel vragen, en wat de agent niet mag doen. Schrijf een `description` die zegt voor welke taak de skill is.
4. **Een skill kan ook met een tekst van jou werken.** Zet een artikel, bijvoorbeeld van Wikipedia, in een bestand in je project, en laat de skill er vragen over maken. Zet in de skill dat elk antwoord in die tekst moet staan, en dat de agent niets verzint. Een tekst van iemand anders heeft een licentie: zet de bron in het quizbestand (zie [7.1](./module-7.md#7_1)).
5. **Controleer.** Kies drie vragen. Staat het juiste antwoord echt in de tekst? Speel de quiz in je spel. Typ `git status`: veranderde de skill alleen wat hij mocht?
6. Maak een commit, voeg de branch bij `main`, en push.

## Extra-reeks {#extra}

Deze oefeningen zijn optioneel. Bij elke oefening staat het niveau. Werk bij elke oefening op een eigen branch.

## X1 Je kanban board bijhouden (Medium) {#x1}

Werk eerst een taak van je bord uit M3 af, op een eigen branch, en push. Vraag de agent dan: welke kaarten in Bezig zijn af in mijn fork? Laat hem dat nakijken in de commits en met de tests. Laat hem daarna elke kaart die af is naar Klaar verplaatsen, met in de beschrijving van de kaart de commit die de taak afwerkte. Lees elke tool call: verplaatst hij alleen kaarten die echt af zijn? Je stuurt hoogstens twee prompts.

## X2 Het quizverslag, ook op Trello (Hard) {#x2}

Maak de skill `quizverslag` uit [9.6](./module-9.md#9_6). Test hem met `/quizverslag 2024-03-15`: wint Marie, en kloppen de cijfers? Voeg daarna een stap toe: de skill zet het verslag ook als kaart in de lijst Klaar van je bord in Trello. Wat moet er in de skill staan, zodat de agent niets anders op je bord verandert? Je stuurt hoogstens drie prompts.

## X3 Issues op GitHub (Medium) {#x3}

Zet in je fork **Settings > General > Features > Issues** aan. Voeg de server `github` toe aan `.mcp.json`, met het adres dat alleen tools voor issues heeft (zie [9.7](./module-9.md#9_7)). Laat de agent een regel uit de README zoeken die nog geen test heeft, en er een issue voor maken in je fork. Kijk op github.com: staat het issue in je fork, en niet in het project van tridima? Je stuurt hoogstens twee prompts.

## X4 Een tool toevoegen (Medium) {#x4}

Laat een agent een tool `goud_ranglijst` toevoegen aan `mcp/server.js`: voor elke speler die ooit goud haalde, hoe vaak, van veel naar weinig. Gebruik in `server.js` geen `console.log`: een lokale MCP server praat met de agent harness via zijn output, en een `console.log` komt daartussen. Voor eigen meldingen gebruik je `console.error`. Test met `node mcp/probeer.js`: staat de tool in de lijst? Herstart de server (zie [9.5](./module-9.md#9_5)), en vraag wie het vaakst goud haalde. Vergelijk met de uitvoer van het script in [8.3](./module-8.md#8_3). Je stuurt hoogstens twee prompts.

## X5 Een custom agent die alleen leest (Medium) {#x5}

Maak het bestand `.github/agents/nakijker.agent.md`, met in de front matter `name: Nakijker`, een `description` en `tools: ['read', 'search']`. Schrijf eronder dat de agent code nakijkt op fouten en ontbrekende tests, zonder bestanden aan te passen. Kies **Nakijker** in de agent picker, en vraag: "Kijk app.js na." Vraag daarna: "Pas de eerste fout aan." Wat doet de agent? Leg uit waarom (zie [9.1](./module-9.md#9_1)). Zie je **Nakijker** niet? Noteer dat.

## X6 Je eigen project uitbreiden (Medium) {#x6}

Welke taak doe je vaak in een project van jezelf? Maak er een skill van, en test hem in een nieuw gesprek. Zoek een MCP server die je project helpt, kijk hem na met de zeven vragen uit [9.8](./module-9.md#9_8), en voeg hem pas toe als alle antwoorden in orde zijn. Maak een commit na elke stap.

## X7 Je fork laten nakijken op zwakke plekken (Medium) {#x7}

Laat een agent `app.js` van je fork nakijken op zwakke plekken, met de prompt uit [9.8](./module-9.md#9_8). Vul daarna de tabel in, met een rij per punt dat de agent noemt:

```text
Probleem | Bestand en regel | Echt of vals alarm? | Hoe toonde je het?
...      | ...              | ...                 | ...
```

Toon elk echt probleem met een test of in de browser, bijvoorbeeld `http://localhost:3000/speler?naam=<b>Test</b>`. Noemde de agent iets niet dat jij in module 8 vond? Noteer het. Herstel daarna één probleem, op een branch, en lees de diff. Je stuurt hoogstens twee prompts.
