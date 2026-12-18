---
module: 10
order: 1
moduleTitle: "10: Herhaling"
published: false
---

# Module 10: Herhaling

Dit is de laatste module. Er komt geen nieuwe leerstof bij. Je herhaalt de kern van module 1 tot en met 9: wat je moet kunnen uitleggen, en wat je moet kunnen doen. Elke sectie vat één deel samen, met de regels die je moet kennen, waarom ze er zijn, en een voorbeeld uit de cursus. Wil je meer uitleg, volg dan de links naar de module waar het onderwerp thuishoort. Na elke sectie test je jezelf. Op het einde maak je het [proefexamen](./module-10-proefexamen.md), met vragen over de hele cursus.

**Het examen in januari.** Je evaluatie heeft twee delen: je portfolio (70 %) en een mondelinge evaluatie (30 %). Op de mondelinge evaluatie leg je je eigen werk uit, met de juiste termen: wat je code doet, waarom ze zo geschreven is, en hoe je ze controleerde (zie [8.6](./module-8.md#8_6)). Het proefexamen telt niet mee. Je oefent er de theorie mee.

**Kan je dit uitleggen?** Na elke sectie staan drie vragen. Beantwoord ze in eigen woorden, hardop of op papier, met de juiste termen. Zo oefen je voor de mondelinge evaluatie. Het antwoord staat in de sectie, of in de sectie waar de vraag naar verwijst.

De cursus heeft vijf doelen. Deze tabel toont waar je elk doel leerde, en waar je het in deze module herhaalt. De basis uit module 1 heb je voor alle vijf nodig: wat een model, een agent harness en context zijn.

| Doel van de cursus | Geleerd in | Herhaald in |
| --- | --- | --- |
| Basis: wat een model is, hoe een agent werkt en waarom output niet vanzelf klopt | module 1 | [10.1](#10_1), [10.2](#10_2) |
| 1. Met een agent code, documentatie en configuratie genereren, aanpassen en evalueren | modules 2, 3, 6, 8 en 9 | [10.3](#10_3), [10.4](#10_4), [10.7](#10_7), [10.9](#10_9) |
| 2. Gegenereerde code begrijpen, verbeteren en inpassen in een project | modules 1, 3, 4 en 8 | [10.2](#10_2), [10.4](#10_4), [10.5](#10_5), [10.9](#10_9) |
| 3. Fouten, slechte structuren en kansen voor refactoring vinden en aanpakken | module 5 | [10.6](#10_6) |
| 4. Tests en testdata laten genereren, en ze beoordelen | modules 5 en 6 | [10.6](#10_6), [10.7](#10_7) |
| 5. Verantwoord werken: licenties, intellectueel eigendom, privacy, security, AI-beleid en bronvermelding | modules 3, 7, 8 en 9 | [10.4](#10_4), [10.8](#10_8), [10.10](#10_10) |
| Werken in een echt project: Git, `AGENTS.md`, een taak in stappen | module 8 | [10.9](#10_9) |

### Leerdoelen

Na deze module kan je:

- de kernbegrippen van de cursus uitleggen in eigen woorden, met de juiste termen;
- voor elk doel van de cursus zeggen wat je een agent vraagt, en wat je zelf controleert;
- met de Test jezelf en het proefexamen vinden welke delen je nog niet goed kent, en die delen opnieuw lezen.

## 10.1 Model, agent harness en context

**Elk model is een voorspellingsmachine.** Zonder machine learning schrijft een programmeur elke regel zelf, bijvoorbeeld voor een spamfilter. Bij **machine learning** leert een computer patronen uit voorbeelden, de **training data**. Het resultaat van de training is een **model**: het krijgt input en geeft een voorspelling. Elke voorspelling kan fout zijn (zie [1.1](./module-1.md#1_1)).

**Een LLM voorspelt het volgende token.** Een **large language model** (LLM) werkt met **tokens**: kleine stukjes tekst. Het berekent voor elk mogelijk volgend token een kans, en kiest er een. Dat herhaalt het, token per token. Er zit bewust wat toeval in die keuze. De **temperature** bepaalt hoeveel. Daarom krijg je op dezelfde vraag niet altijd hetzelfde antwoord. Waarschijnlijke tekst is niet hetzelfde als juiste tekst (zie [1.2](./module-1.md#1_2)).

Een LLM wordt in twee fases getraind. Bij **pretraining** leert het tokens voorspellen op heel veel tekst. Bij **fine-tuning** leert het vragen beantwoorden en instructies volgen. Na de training verandert het model niet meer. Wat na de **knowledge cutoff** gebeurde, kent het niet, tenzij het die informatie opzoekt of jij ze meegeeft. Zeg daarom in je prompt of in `AGENTS.md` welke versie van een library je gebruikt.

Een LLM is ook geen rekenmachine. Het voorspelt het antwoord. Bij een grote berekening bouwt het die stap voor stap op, en net als jij op papier kan het zich daarbij vergissen. Moet er gerekend of geteld worden, laat de agent dan een script schrijven en uitvoeren. Dan telt het script, niet het model (zie [8.3](./module-8.md#8_3)).

**Model, agent harness en agent.** Een model kan maar één ding: tekst krijgen en tekst teruggeven. Het kan zelf geen bestand openen en niets uitvoeren.

| | Wat het doet | Voorbeeld |
| --- | --- | --- |
| model | tekst voorspellen | een LLM |
| agent harness | de software rond het model: de context samenstellen, het model tools geven, de tools uitvoeren en het resultaat teruggeven | GitHub Copilot in Visual Studio Code |
| agent | een model dat via een agent harness zelf stappen zet naar een doel | Copilot die een test uitvoert, de output leest en een bestand aanpast |

Zo werkt dat, in de **tool loop** (zie [1.3](./module-1.md#1_3) en [9.1](./module-9.md#9_1)):

```text
1. Jij:            "Los de test op die faalt in cart.js."
2. Model:          (tekst) "Gebruik tool read_file op cart.js."
3. Agent harness:  leest cart.js en geeft de inhoud aan het model.
4. Model:          (tekst) "Gebruik tool run_command: npm test."
5. Agent harness:  voert npm test uit en geeft de output aan het model.
   ... en zo verder, tot het model zegt dat het klaar is.
```

Het model schrijft dus alleen tekst: het vraagt om een **tool**. De agent harness voert het echte werk uit.

**Context.** Een model onthoudt niets tussen twee gesprekken. Een nieuw gesprek begint zonder je vorige berichten. Er zit wel al iets in: de instructies van de agent harness en `AGENTS.md`. Het model weet alleen wat het leerde tijdens de training, en wat nu in zijn **context** staat: die instructies, het gesprek, de bestanden die het las en de output van tools. Het **context window** is de grens: hoeveel tokens het model tegelijk verwerkt. Meer context is meestal beter. Maar raakt de context heel vol, dan verliest het model details, en wordt de output slechter. Daarom kies je zelf wat het model weet, en dat heet **context management** (zie [1.4](./module-1.md#1_4) en [9.2](./module-9.md#9_2)):

- één taak, één gesprek;
- `/compact` vat het gesprek samen, en maakt plaats in de context;
- `/clear` begint een nieuw gesprek, zonder de vorige berichten;
- zeg het model waar het moet kijken, in plaats van het je hele project te laten lezen.

Dit betekent voor jou: weet het model iets niet, dan staat het niet in zijn context. Geef het mee, of zeg waar het staat.

**Kan je dit uitleggen?**

- Waarom krijg je op dezelfde vraag niet altijd hetzelfde antwoord? (zie [1.2](./module-1.md#1_2))
- Copilot voert `npm test` uit. Wat doet het model, en wat doet de agent harness? (zie [1.3](./module-1.md#1_3))
- Waarom begin je een nieuwe taak in een nieuw gesprek? (zie [1.4](./module-1.md#1_4))

### Test jezelf 10.1 – Model, agent harness en context {#test-jezelf-10-1-model-agent-harness-en-context}

```text
Sectie: 10.1
Type: koppelen
Vraag: Koppel elk begrip aan wat het is.
Paren:
  model → voorspelt tekst, token per token
  agent harness → de software rond het model die tools uitvoert, zoals GitHub Copilot
  agent → een model dat via een agent harness zelf stappen zet naar een doel
  tool → een actie die de agent harness voor het model uitvoert, zoals een bestand lezen
Afleiders:
  een bestand met vaste afspraken voor het project
Feedback: Het model schrijft alleen tekst. De agent harness voert de tools uit. Samen zetten ze als agent stappen naar een doel (zie 1.3 en 9.1).

Sectie: 10.1
Type: meerkeuze
Vraag: Je opent een nieuw gesprek en schrijft: "Pas de function aan zoals we gisteren afspraken." Wat gebeurt er? Kies één antwoord.
Opties:
  A. Het model zoekt het gesprek van gisteren op.
  B. Het model weigert, omdat de afspraak ontbreekt.
  C. Het model kent de afspraak niet, en raadt.
  D. De agent harness voegt het oude gesprek toe.
Juist: C
Feedback A: Een model onthoudt niets tussen gesprekken. Een nieuw gesprek begint zonder je vorige berichten (zie 1.4).
Feedback B: Het model antwoordt wel, maar het moet raden wat je bedoelt (zie 1.4).
Feedback C: Juist. Het gesprek van gisteren staat niet in zijn context. Geef de afspraak opnieuw mee, of zet ze in AGENTS.md: dat bestand komt bij elk gesprek in de context (zie 1.4 en 8.2).
Feedback D: Het gesprek van gisteren komt er niet in. Alleen de instructies van de agent harness en vaste bestanden zoals AGENTS.md zitten al in een nieuw gesprek (zie 9.2).

Sectie: 10.1
Type: juist/fout
Vraag: Een LLM berekent 4837 × 2963 op dezelfde manier als een rekenmachine.
Juist: fout
Feedback: Een LLM voorspelt het antwoord. Bij een grote berekening bouwt het die stap voor stap op, en kan het zich vergissen. Laat de agent een script schrijven en uitvoeren als er gerekend moet worden (zie 1.2 en 8.3).
```

## 10.2 Beperkingen, verantwoordelijkheid en quality control

Een model schrijft wat waarschijnlijk is. Daardoor klopt de output niet vanzelf. Deze beperkingen moet je herkennen (zie [1.5](./module-1.md#1_5)):

| Beperking | Wat er gebeurt | Voorbeeld |
| --- | --- | --- |
| **hallucination** | output die correct lijkt, maar verzonnen is | een package of een function die niet bestaat |
| zeker klinken | een fout antwoord klinkt even overtuigend als een juist antwoord | een uitleg die vlot leest, en fout is |
| **sycophancy** | het model geeft je gelijk | "Is mijn code goed?" geeft vaak "ja" |
| wat vaak voorkomt | het model schrijft het gewone geval | een Amerikaanse datumnotatie, alleen de happy path |
| **scope creep** | het model doet meer dan je vroeg | je vraagt één function, en je krijgt ook een nieuwe pagina |

**Wanneer is AI geschikt?** Als de taak duidelijk en klein is, je de output snel kan controleren, het om standaardpatronen of herhalend werk gaat, en een fout beperkte gevolgen heeft. Bij moeilijker werk kan AI ook helpen. Gebruik dan een sterk model, geef goede context en controleer grondiger (zie [1.6](./module-1.md#1_6)).

**Jij bent verantwoordelijk** voor de code die je gebruikt, niet de tool. Ook als een agent de code schreef. De **business logic**, de regels van je toepassing zoals hoe een prijs berekend wordt, beslis jij of de eigenaar van het project. Een model kiest geen regels.

**Quality control** (QC) is de controle van output voor je ze gebruikt. Bij AI-output is QC nooit optioneel. Ze heeft vijf stappen (zie [1.7](./module-1.md#1_7)):

1. Verifieer de correctheid: voer de code uit en test ze, ook als ze logisch lijkt.
2. Analyseer de aannames: waarom staat het er zo, past het bij jouw situatie, bleef het model binnen de scope?
3. Controleer de consistentie met je codebase: namen, mappen en vaste patronen.
4. Beschouw AI-output als onbewezen, tot je QC het tegendeel aantoont.
5. Werk in kleine stappen: genereer een klein stuk, test het en integreer het, en ga dan pas verder. Loopt er iets mis, dan weet je waar je moet zoeken.

Een voorbeeld uit module 1. De code werkt, maar ze klopt niet:

```python
def is_valid_email(address):
    return "@" in address and "." in address

print(is_valid_email("sara.elamrani@example.com"))
print(is_valid_email("@."))
```

```output
True
True
```

Dit betekent voor jou: een agent schrijft snel een eerste versie, en kan ze ook testen. Jij controleert of de output klopt voor jouw situatie. Kan je een stuk AI-code niet volledig uitleggen aan een medestudent, dan is het nog niet klaar voor je project.

**Kan je dit uitleggen?**

- Wat is het verschil tussen een hallucination, sycophancy en scope creep? Geef van elk een voorbeeld. (zie [1.5](./module-1.md#1_5))
- Wanneer is een taak geschikt voor AI, en wanneer moet je extra opletten? (zie [1.6](./module-1.md#1_6))
- Wat zijn de vijf stappen van quality control? (zie [1.7](./module-1.md#1_7))

### Test jezelf 10.2 – Beperkingen en quality control {#test-jezelf-10-2-beperkingen-en-quality-control}

```text
Sectie: 10.2
Type: categoriseren
Vraag: Welke beperking van een model zie je in elke situatie?
Indeling:
  Het model raadt een npm-package aan dat niet bestaat. → hallucination
  Het model geeft een link naar documentatie die niet bestaat. → hallucination
  Je vraagt "Is mijn code goed?" en het model zegt ja, terwijl er een fout in zit. → sycophancy
  Je vraagt een function die een datum toont, en je krijgt ook een pagina met instellingen. → scope creep
Feedback: Een hallucination is verzonnen, sycophancy is je gelijk geven, scope creep is meer doen dan je vroeg (zie 1.5).

Sectie: 10.2
Type: meerkeuze
Vraag: Voor welke taak is AI het meest geschikt? Kies één antwoord.
Opties:
  A. Beslissen hoe een webshop wachtwoorden opslaat.
  B. Kiezen hoeveel korting een klant krijgt.
  C. Code in een taal die je niet kan lezen.
  D. Een function die een datum toont als 29/10/2026.
Juist: D
Feedback A: Een fout merk je daar pas als het te laat is. AI kan helpen, maar je controleert extra grondig (zie 1.6).
Feedback B: Dat is business logic. Die regel beslist de eigenaar, niet een model (zie 1.6).
Feedback C: Je kan de output niet controleren. Gebruik AI alleen als je de output zelf begrijpt (zie 1.6).
Feedback D: Juist. De taak is klein en duidelijk, en je test het resultaat in een minuut (zie 1.6).

Sectie: 10.2
Type: meerdere antwoorden
Vraag: Welke stappen horen bij quality control van AI-output?
Opties:
  A. Test of de code het verwachte resultaat geeft, ook als ze logisch lijkt.
  B. Kijk of namen en patronen passen bij de rest van je codebase.
  C. Vraag het model of zijn code klopt. Zegt het ja, dan ben je klaar.
  D. Integreer een klein stuk, test het, en ga dan pas verder.
  E. Plak alle gegenereerde code in één keer in je project, zodat je het geheel ziet.
Juist: A, B, D
Feedback A: Juist. Stap 1: verifieer de correctheid (zie 1.7).
Feedback B: Juist. Stap 3: consistentie met je codebase (zie 1.7).
Feedback C: Door sycophancy krijg je vaak "ja". Vraag welke problemen het ziet, en controleer zelf (zie 1.5).
Feedback D: Juist. Stap 5: werk in kleine stappen (zie 1.7).
Feedback E: Loopt er dan iets mis, dan weet je niet waar je moet zoeken (zie 1.7).
```

## 10.3 Precies vragen: prompts

Een **prompt** is alles wat je naar een model stuurt om het een taak te laten doen. Wat je niet zegt, beslist het model. Met een vage prompt geef je die beslissingen uit handen (zie [2.1](./module-2.md#2_1)).

**Denk eerst na.** Wat wil je bouwen, waarom, en wat hoort er niet bij? Kan je dat niet zeggen, dan begrijp je het probleem nog niet goed genoeg om een oplossing te laten genereren. Vraag één ding tegelijk: zo kan je elk resultaat controleren, en weet je bij een fout welke vraag ze veroorzaakte (zie [2.2](./module-2.md#2_2)).

**Een prompt is een specificatie** met vier delen: context, input, output en beperkingen (zie [2.3](./module-2.md#2_3)). Vergelijk:

```text
Schrijf een function voor medailles.
```

```text
Context: JavaScript, het bestand stats.js van de quizclub-website.
Namen in het Engels, in camelCase.
Input: het totaal van een speler, een geheel getal van 0 tot en met 40.
Output: 'goud' vanaf 35, 'zilver' van 30 tot en met 34, 'brons' van 25
tot en met 29, anders null.
Beperkingen: geen libraries. Verander geen andere functions.
```

In de eerste prompt kiest het model de taal, de grenzen, de namen en wat de function teruggeeft. In de tweede kies jij.

**Geef de context die de taak nodig heeft**, en zeg waar het model moet kijken: welk bestand, welke function, welke regels (zie [2.4](./module-2.md#2_4)).

**Kies de soort vraag** (zie [2.5](./module-2.md#2_5)):

| Soort | Wat je vraagt | Waar je op let |
| --- | --- | --- |
| genereren | iets nieuws maken | context, input, output en beperkingen |
| aanpassen | iets bestaands veranderen | zeg ook wat hetzelfde moet blijven, zoals de naam en het gedrag |
| evalueren | een beoordeling of een uitleg | zeg dat het model niets mag veranderen |

**Geef voorbeelden, ook van edge cases.** Een **edge case** is input die afwijkt van wat je normaal verwacht, zoals een lege lijst of `null`. Zonder voorbeelden dekt een model meestal alleen de **happy path**: het verloop waarin alles is zoals verwacht (zie [2.6](./module-2.md#2_6)).

**Itereer in kleine stappen** (zie [2.7](./module-2.md#2_7)). Is een resultaat bijna goed, stuur dan een gerichte **vervolgprompt**, in plaats van opnieuw te beginnen. Zo blijft behouden wat al klopt. Een vervolgprompt mag kort zijn, zolang de context geladen is. In een nieuw gesprek werkt dezelfde korte prompt niet. Een model mag je helpen om je prompt te verbeteren, maar je leest het resultaat na: het blijft jouw prompt.

Dit betekent voor jou: een model doet goed wat je duidelijk vraagt. Hoe preciezer je prompt, hoe minder het model zelf moet kiezen, en hoe makkelijker je het resultaat controleert.

**Kan je dit uitleggen?**

- Welke vier delen heeft een goede prompt? (zie [2.3](./module-2.md#2_3))
- Wat zeg je extra bij een aanpassing, en wat bij een evaluatie? (zie [2.5](./module-2.md#2_5))
- Waarom geef je ook voorbeelden van edge cases mee? (zie [2.6](./module-2.md#2_6))

### Test jezelf 10.3 – Precies vragen {#test-jezelf-10-3-precies-vragen}

```text
Sectie: 10.3
Type: meerkeuze
Vraag: Je wil alleen weten welke totalen een verkeerde medaille krijgen. Welke prompt past daar het best bij? Kies één antwoord.
Opties:
  A. "Verander niets. Lees getMedal en README.md. Welke totalen krijgen een verkeerde medaille?"
  B. "Lees getMedal en README.md, en los alle fouten in de medailles meteen voor me op."
  C. "Is getMedal in stats.js goed, en klopt ze volledig met de regels van de quiz?"
  D. "Herschrijf getMedal in stats.js zodat ze beter, korter en sneller wordt."
Juist: A
Feedback A: Juist. Een evaluatie: je zegt waar de agent kijkt, welke output je wil, en dat hij niets verandert (zie 2.5).
Feedback B: Dat is een aanpassing. Je wou alleen een analyse, en je krijgt gewijzigde bestanden (zie 2.5).
Feedback C: Door sycophancy krijg je vaak "ja". Vraag naar concrete totalen (zie 1.5 en 2.5).
Feedback D: Wat is "beter"? Het model kiest dat dan zelf, en past de code aan (zie 2.1).

Sectie: 10.3
Type: meerkeuze
Vraag: Je stuurt: "Herschrijf getWinner met een for...of-loop." Wat ontbreekt er vooral in deze aanpassing? Kies één antwoord.
Opties:
  A. Een beleefde begroeting voor het model erbij.
  B. De versie van Visual Studio Code die je gebruikt.
  C. Hoeveel regels de nieuwe function mag hebben.
  D. Wat hetzelfde moet blijven, zoals naam en gedrag.
Juist: D
Feedback A: Beleefdheid verandert niets aan wat het model moet doen (zie 2.3).
Feedback B: Dat heeft het model niet nodig voor deze taak (zie 2.4).
Feedback C: Het aantal regels is niet het probleem. Het model kan nu ook de naam of de logica veranderen (zie 2.5).
Feedback D: Juist. Bij een aanpassing zeg je ook wat hetzelfde moet blijven. Anders kan het model de naam, de parameters of de logica veranderen (zie 2.5).

Sectie: 10.3
Type: juist/fout
Vraag: In het gesprek waarin je getRound1 al besprak, werkt een korte vervolgprompt zoals "Doe hetzelfde voor getRound2".
Juist: juist
Feedback: Zolang de context geladen is, mag een vervolgprompt kort zijn. In een nieuw gesprek werkt dezelfde prompt niet: daar weet het model niet wat "hetzelfde" is (zie 2.7).
```

## 10.4 Code genereren en in je project inpassen

**Een eerste versie.** Denk eerst na, en laat dan een eerste versie genereren met één precieze prompt. Die versie is een vertrekpunt, geen eindproduct. **Bewaar ze** voor je verder bouwt, zodat je terug kan als een volgende stap misloopt. In module 3 deed je dat met een kopie van je map. In een echt project doe je het met een **commit** in Git (zie [3.1](./module-3.md#3_1) en [10.9](#10_9)).

**Begrijp wat je kreeg.** Lees de code eerst zelf. Vraag uitleg over één ding dat je niet begrijpt. Test die uitleg: voorspel wat er gebeurt, verander een waarde en kijk. Een fout antwoord klinkt even overtuigend als een juist antwoord (zie [3.2](./module-3.md#3_2)).

**Verbeter met feedbackpunten**: één klein en concreet punt per prompt, en controleer na elke stap. Loopt er dan iets mis, dan weet je dat het de laatste wijziging is. Krijg je een fout, plak dan de melding uit de console in je prompt. "Het werkt niet" zegt het model niets (zie [3.3](./module-3.md#3_3)).

**Pas de code in je project in.** Controleer de naamgeving, de plaats, wat er al bestaat en de afspraken in `AGENTS.md`. Verdeel een project over bestanden met elk één taak: **separation of concerns** (zie [3.4](./module-3.md#3_4)).

**Typische tekortkomingen** van gegenereerde code (zie [3.5](./module-3.md#3_5)):

- meer dan je vroeg, of een ingewikkelde oplossing voor iets eenvoudigs;
- logicafouten: een verkeerde operator, een fout in een condition, een loop die één keer te veel loopt;
- alleen de happy path;
- aannames uit de training data, die vooral Engelstalig en Amerikaans is;
- code voor een oude versie van een library, van voor de knowledge cutoff.

Zo komt een aanname ongemerkt binnen:

```js
const date = new Date("03/04/2026");
console.log(date.getMonth() + 1);
```

```output
3
```

Voor een Belgische gebruiker is dit 3 april, dus maand 4. JavaScript leest maand/dag/jaar. De code crasht niet, en net daarom valt de fout niet op.

**Configuratie en geheimen** (zie [3.6](./module-3.md#3_6)). **Configuratie** zijn de bestanden die instellen hoe je project werkt. Een agent kan ze voor je maken. Een gegenereerd configuratiebestand is een startpunt voor je controle: lees het, vraag uitleg over elke instelling die je niet begrijpt, en deel het nooit ongelezen.

Een **API key** is een soort wachtwoord voor een dienst. Zet een geheim nooit in je code en nooit in een prompt:

- Zet het in een bestand `.env`. Je programma leest het als **environment variable**.
- Zet `.env` in je `.gitignore`, voor je eerste commit.

In `.gitignore` staat alles wat niet in Git hoort: geheimen, wat een computer zelf opnieuw kan maken, zoals `node_modules/`, en wat alleen voor jouw computer geldt.

Zat een geheim ooit in een commit, dan staat het in de geschiedenis, ook als je het later verwijdert. Je beschouwt het als gelekt, en vervangt het door een nieuw.

Dit betekent voor jou: een agent schrijft snel code en configuratie. Jij leest ze, test de uitleg, en past ze in je project in.

**Kan je dit uitleggen?**

- Waarom bewaar je je eerste versie voor je verder bouwt? (zie [3.1](./module-3.md#3_1))
- Hoe test je een uitleg die een model over je code geeft? (zie [3.2](./module-3.md#3_2))
- Waar zet je een API key, en wat doe je als ze ooit in een commit stond? (zie [3.6](./module-3.md#3_6))

### Test jezelf 10.4 – Code genereren en inpassen {#test-jezelf-10-4-code-genereren-en-inpassen}

```text
Sectie: 10.4
Type: meerkeuze
Vraag: Een gegenereerde function gebruikt new Date("03/04/2026") voor een Belgische datum, en vindt maand 3 in plaats van 4. Welke tekortkoming is dit? Kies één antwoord.
Opties:
  A. Scope creep: meer dan je vroeg.
  B. Code voor een oude versie van een library.
  C. Een aanname uit de training data.
  D. Een syntaxfout in de datum.
Juist: C
Feedback A: Het model deed niet meer dan je vroeg. Het nam iets aan (zie 3.5).
Feedback B: Date bestaat al lang, en werkt zo in elke versie (zie 3.5).
Feedback C: Juist. JavaScript en de meeste voorbeelden in de training data lezen maand/dag/jaar. Datums, decimaaltekens en btw kloppen daardoor niet altijd voor België (zie 3.5).
Feedback D: De code voert uit zonder foutmelding. Net daarom valt de fout niet op (zie 3.5).

Sectie: 10.4
Type: meerdere antwoorden
Vraag: Welke bestanden en mappen horen in .gitignore?
Opties:
  A. README.md
  B. .env, met de API key
  C. app.js, met je code
  D. node_modules/, die npm install opnieuw maakt
Juist: B, D
Feedback A: README.md is documentatie voor wie na jou komt. Ze hoort in Git (zie 6.4).
Feedback B: Juist. Een geheim hoort niet in Git (zie 3.6 en 8.1).
Feedback C: Je code is net wat Git moet bewaren (zie 3.6).
Feedback D: Juist. Wat een computer zelf opnieuw kan maken, hoort niet in Git (zie 3.6).

Sectie: 10.4
Type: meerkeuze
Vraag: Een agent legt uit: "heightPerPoint bepaalt hoe hoog een toren per punt wordt." Hoe test je die uitleg? Kies één antwoord.
Opties:
  A. Je vraagt een tweede model of de uitleg van de eerste klopt.
  B. Je verandert heightPerPoint, en kijkt naar de torens.
  C. Je gelooft ze, want de naam van de variable zegt het al.
  D. Je vraagt een langere uitleg, met meer details.
Juist: B
Feedback A: Ook een ander model kan zich vergissen. Test het in de code (zie 3.2).
Feedback B: Juist. Voorspel wat er gebeurt, verander een waarde en kijk. Klopt het resultaat met de uitleg (zie 3.2)?
Feedback C: Een naam kan misleiden, en een uitleg kan fout zijn. Test ze (zie 3.2).
Feedback D: Een langere uitleg is niet juister (zie 3.2).
```

## 10.5 Code begrijpen, reviewen en verbeteren

**Neem je een project over, kijk dan eerst zelf.** Lees `README.md` en `AGENTS.md`, start het project en maak een **kaart**: welk bestand heeft welke taak, en welke bestanden gebruiken elkaar. Vraag daarna uitleg op het juiste niveau: het project, één function of één regel. Zeg dat de agent niets mag veranderen. Een uitleg is een interpretatie: leg ze naast je kaart, en test een bewering (zie [4.1](./module-4.md#4_1)).

**Volg de code** (zie [4.2](./module-4.md#4_2)). De **control flow** is de volgorde waarin code uitgevoerd wordt. De **data flow** is hoe waarden door het programma bewegen en veranderen. In een **trace table** hou je stap voor stap de waarden van de variables bij. Zoek ook de **aannames**: wat veronderstelt een function over haar input, zonder het te controleren?

```js
function calculateAverage(scores) {
  let sum = 0;
  for (const score of scores) {
    sum = sum + score;
  }
  return sum / scores.length;
}

console.log(calculateAverage([14, 7, 18, 10]));
console.log(calculateAverage([]));
```

```output
12.25
NaN
```

De function neemt aan dat de lijst niet leeg is. Bij een lege lijst deelt ze 0 door 0.

**Een agent als eerste reviewer** (zie [4.3](./module-4.md#4_3)). Vraag een **code review** op specifieke punten, zoals edge cases of de afspraken in `AGENTS.md`. Een agent vindt zo snel problemen. Maar een suggestie is geen beslissing, en een review kan ook een probleem melden dat er niet is. Beoordeel elke opmerking met drie vragen: klopt het probleem (test het), past het voorstel in dit project, en wordt de code er beter van?

**Codekwaliteit is meer dan werkende code** (zie [4.4](./module-4.md#4_4)). Werkende code is het minimum. Je beoordeelt ook:

- **leesbaarheid**: namen die zeggen wat iets is of doet, en overal dezelfde conventies;
- **structuur**: een function doet één ding, een bestand heeft één taak;
- **onderhoudbaarheid**: een wijziging doe je op één plaats.

Anders is niet hetzelfde als beter. Toets elke "verbetering" aan die criteria.

**Kiezen tussen implementaties** (zie [4.5](./module-4.md#4_5)). Leg je criteria vast voor je vergelijkt. Anders kies je de versie die er het slimst uitziet. Vergelijk met feiten: voer beide versies uit met dezelfde input, en kijk ook wat een function nog verandert. Verantwoord je keuze.

**Een fout zonder foutmelding** (zie [4.6](./module-4.md#4_6)). Beschrijf ze met **verwacht gedrag**, **werkelijk gedrag** en één concreet geval: "Bij een totaal van 35 verwacht ik goud, ik zie zilver." Een oplossing die je niet begrijpt, is een toekomstige bug.

Dit betekent voor jou: een agent legt code snel uit en vindt veel problemen. Jij vergelijkt met je kaart, test elke bewering, en beslist.

**Kan je dit uitleggen?**

- Wat doe je eerst als je een project van iemand anders overneemt, en waarom? (zie [4.1](./module-4.md#4_1))
- Wat is een aanname van een function? Geef een voorbeeld. (zie [4.2](./module-4.md#4_2))
- Welke drie vragen stel je bij een opmerking uit een review? (zie [4.3](./module-4.md#4_3))

### Test jezelf 10.5 – Code begrijpen en reviewen {#test-jezelf-10-5-code-begrijpen-en-reviewen}

```text
Sectie: 10.5
Type: meerkeuze
Vraag: Wat toont deze code? Kies één antwoord.
Code:
  const scores = [4, 6, 8];
  let total = 0;
  for (let i = 1; i < scores.length; i++) {
    total = total + scores[i];
  }
  console.log(total);
Opties:
  A. 18
  B. 14
  C. 12
  D. 6
Juist: B
Feedback A: Dat is de som van alle drie. Kijk naar de beginwaarde van i (zie 4.2).
Feedback B: Juist. De loop begint bij i = 1, dus de eerste score (4) telt niet mee: 6 + 8 = 14. Dat is een off-by-one error. Een trace table toont het (zie 4.2 en 5.6).
Feedback C: Volg de waarden van i: 1 en 2. Welke scores tellen dan mee (zie 4.2)?
Feedback D: De loop stopt niet na één keer: i is 1 en daarna 2 (zie 4.2).

Sectie: 10.5
Type: categoriseren
Vraag: Bij welk kwaliteitscriterium hoort elke opmerking?
Indeling:
  De variables heten a en x. → leesbaarheid
  Sommige namen zijn Nederlands, andere Engels. → leesbaarheid
  Eén function van honderd regels berekent de scores, tekent het paneel en bewaart de data. → structuur
  De grens van 10 punten staat op drie plaatsen in de code. → onderhoudbaarheid
Feedback: Leesbaarheid gaat over namen en conventies, structuur over één taak per function of bestand, onderhoudbaarheid over een wijziging op één plaats (zie 4.4).

Sectie: 10.5
Type: meerkeuze
Vraag: calculateAverage geeft NaN bij een lege lijst. Een review van een agent stelt voor om dan een Error te gooien. In AGENTS.md staat dat een function bij een lege lijst null teruggeeft. Wat doe je? Kies één antwoord.
Opties:
  A. Het voorstel overnemen: een Error is duidelijker.
  B. De opmerking negeren, want NaN is ook een antwoord.
  C. De afspraak in AGENTS.md aanpassen aan de review.
  D. Het probleem oplossen met null, zoals de afspraak zegt.
Juist: D
Feedback A: Het probleem klopt, maar het voorstel past niet bij de afspraak van het project (zie 4.3).
Feedback B: Het probleem is echt: NaN bij een lege lijst. Dat los je op (zie 4.2 en 4.3).
Feedback C: De afspraak verander je niet omdat een agent iets anders voorstelt. Dat beslist de eigenaar (zie 4.3 en 8.2).
Feedback D: Juist. Het probleem klopt, maar je lost het op op de manier van het project. Een suggestie is geen beslissing (zie 4.3).
```

## 10.6 Fouten vinden en refactoren

**Een foutmelding lezen** (zie [5.1](./module-5.md#5_1)). Een foutmelding heeft drie delen: het **type**, de **boodschap** en de **plaats**. Daaronder staat de **stack trace**: de functions die bezig waren, met bestand en regel. Lees ze van boven naar onder, en zoek de eerste regel uit je eigen bestanden.

```output
TypeError: Cannot read properties of undefined (reading '0')
    at getRound1Scores (stats.js:27:30)
    at getPanelLines (panel.js:21:67)
    at check.js:7:20
```

Het type is `TypeError`. De boodschap zegt dat de code iets las van `undefined`. De plaats is `stats.js`, regel 27. Maar **de plaats is niet altijd de oorzaak**. Hier kreeg de function een speler zonder `rounds`. De oorzaak zat in `data.js`, een bestand dat niet eens in de stack trace staat. Vraag bij elke regel: is deze code fout, of kreeg ze iets fouts?

Zegt een melding niet genoeg, bekijk dan wat de code doet terwijl ze loopt, met `console.log` of met een **debugger** en een **breakpoint**.

**Een fout aan een agent geven.** Geef de volledige foutmelding, en zeg wat je het laatst veranderde. Vraag eerst uitleg. Een agent leest de output van commando's die hij zelf uitvoert. De console van je browser leest hij niet vanzelf: plak die melding, of laat de fout optreden in de terminal.

**De melding weg is niet de fout weg.** Een controle zoals `if (!player.rounds) return 0;` laat de melding verdwijnen. De speler krijgt dan 0 punten, en de foute data blijft. Zo'n controle is alleen juist als de regel van de quiz zegt dat een speler zonder scores 0 punten krijgt. Dat beslis je met de organisator.

**Debuggen met een methode** (zie [5.2](./module-5.md#5_2), [5.3](./module-5.md#5_3) en [5.6](./module-5.md#5_6)):

1. **Reproduceer** de fout: laat ze optreden met vaste stappen en vaste input. Anders kan je ook niet controleren of ze weg is.
2. Maak een **minimal example**: het kleinste stuk code dat de fout nog toont. Zo zijn er minder plaatsen waar de oorzaak kan zitten.
3. Stel een **hypothese** op over de oorzaak, en test ze met één meting. Eén hypothese per keer: verander je twee dingen tegelijk, dan weet je niet welke hielp.
4. Schrijf een test die faalt door de fout.
5. Vraag één wijziging die de oorzaak aanpakt, en zie de test slagen.
6. Loop daarna alles af wat niet klopte. Eén oorzaak kan meerdere gevolgen hebben.

Dingen veranderen tot de fout weg is, zonder de oorzaak te kennen, heet **trial and error**.

**Code smells** (zie [5.4](./module-5.md#5_4)) zijn patronen die wijzen op een mogelijk probleem met de kwaliteit, terwijl de code wel werkt: **duplication** (dubbele code), een **magic number** (een getal zonder naam) en **dead code** (code die nergens gebruikt wordt). Een agent vindt ze snel. Maar een code smell is een signaal, geen opdracht: elke wijziging kan iets stukmaken. Jij beslist welke je aanpakt.

**Refactoring** (zie [5.5](./module-5.md#5_5)) is de structuur verbeteren zonder het gedrag te veranderen. Leg het gedrag eerst vast, bijvoorbeeld met de output van `node check.js` of met tests. Zet één kleine stap, en controleer. Los een fout nooit op in dezelfde stap als een refactoring: verandert de output, dan weet je niet waarom.

**Tests tegen regressions** (zie [5.6](./module-5.md#5_6)). Een **regression** is iets wat werkte en stukgaat door een wijziging. Een **unit test** test één function, een **integration test** onderdelen die samenwerken, en een **regression test** een fout die al eens opgelost is. Schrijf voor je een fout oplost een test die faalt door die fout. Zie je ze eerst falen, dan weet je dat ze de fout kan zien. Slagen alle tests, dan weet je alleen dat de code doet wat de tests controleren.

Laat een agent de tests uitvoeren: dat doet hij goed en snel. Controleer daarna zelf. Voer de tests zelf uit, kijk of het testbestand nog hetzelfde is, en of de code het probleem oplost, en niet alleen de test.

Dit betekent voor jou: een agent leest een foutmelding snel en stelt een oplossing voor. Jij zoekt eerst de oorzaak, en controleert dat de oplossing die oorzaak aanpakt.

**Kan je dit uitleggen?**

- Wat zijn de drie delen van een foutmelding, en hoe lees je een stack trace? (zie [5.1](./module-5.md#5_1))
- Waarom is de plaats van een fout niet altijd de oorzaak? (zie [5.1](./module-5.md#5_1))
- Waarom los je een fout nooit op in dezelfde stap als een refactoring? (zie [5.5](./module-5.md#5_5))

### Test jezelf 10.6 – Fouten vinden en refactoren {#test-jezelf-10-6-fouten-vinden-en-refactoren}

```text
Sectie: 10.6
Type: ordenen
Vraag: Zet de stappen om een fout op te lossen in de juiste volgorde.
Volgorde:
  Reproduceer de fout met vaste stappen en vaste input.
  Verklein de code tot een minimal example.
  Stel een hypothese op en test ze met één meting.
  Schrijf een test die faalt door de fout.
  Vraag één wijziging die de oorzaak aanpakt, en zie de test slagen.
Feedback: Eerst reproduceren en verkleinen, dan de oorzaak vinden met hypothesen. Schrijf de test voor je de fout oplost: zie je ze eerst falen, dan weet je dat ze de fout kan zien (zie 5.2, 5.3 en 5.6).

Sectie: 10.6
Type: meerkeuze
Vraag: De pagina crasht omdat één speler geen rounds heeft. Een agent stelt voor: "Zet if (!player.rounds) return 0; bovenaan getTotal." Wat is het probleem? Kies één antwoord.
Opties:
  A. De melding is weg, maar de foute data blijft.
  B. De code wordt te lang en daardoor onleesbaar.
  C. return 0 is geen geldige JavaScript.
  D. De function wordt door de controle veel trager.
Juist: A
Feedback A: Juist. De speler krijgt 0 punten, zonder melding. De oorzaak zit in data.js: los ze daar op. Alleen als de regel van de quiz zegt dat een speler zonder scores 0 krijgt, is de controle juist (zie 5.1).
Feedback B: Eén regel is niet het probleem. Het probleem is dat de oorzaak blijft (zie 5.1).
Feedback C: De regel is geldige JavaScript. Ze verbergt alleen de fout (zie 5.1).
Feedback D: De snelheid verandert nauwelijks. De fout blijft wel (zie 5.1).

Sectie: 10.6
Type: meerkeuze
Vraag: Waarom vraag je een refactoring en een oplossing voor een fout nooit in dezelfde prompt? Kies één antwoord.
Opties:
  A. Een agent kan maar één taak per prompt aan.
  B. Een refactoring maakt altijd nieuwe fouten.
  C. Je weet dan niet waardoor de output veranderde.
  D. Een refactoring heeft geen tests nodig.
Juist: C
Feedback A: Een agent kan meer aan. Het gaat om wat jij kan controleren (zie 5.5).
Feedback B: Een refactoring in kleine stappen, met tests, is veilig (zie 5.5).
Feedback C: Juist. Een refactoring verandert het gedrag niet. Verandert de output toch, dan wil je weten of het door de oplossing kwam of door de refactoring (zie 5.5).
Feedback D: Een refactoring heeft net tests nodig: ze leggen het gedrag vast (zie 5.5).
```

## 10.7 Tests en documentatie

**Tests uit de regels, niet uit de code** (zie [6.1](./module-6.md#6_1)). Een test vergelijkt het resultaat van code met een verwachte waarde, met een **assertion** zoals `assert.strictEqual`. Haal die waarde uit de **specificatie**: de regels van het project, zoals `README.md`, en niet uit de code. Zeg dat in je prompt. Een test die uit de code komt, neemt de fout van de code over: `getMedal(35)` gaf zilver, en de test verwachtte zilver. Volgens de regels is 35 goud.

Bij het schrijven van tests merk je wat de regels niet zeggen, zoals wie wint bij een gelijke stand. Laat een agent daar vragen over stellen. Wie de regels beslist, geeft het antwoord, en dat komt in `README.md`. Pas dan schrijf je de test.

**Testdata kiezen** (zie [6.2](./module-6.md#6_2)). Test niet veel inputs, maar de juiste:

- één waarde per **groep** van inputs met hetzelfde resultaat;
- de **grenswaarden** (boundary values): de waarden aan de twee kanten van elke grens, zoals 34 en 35 voor goud vanaf 35, en de kleinste en grootste waarde, zoals 0 en 40;
- de **edge cases**: een lege lijst, één speler, een gelijke stand, een gemiste ronde (`rounds: [12, 0]`);
- **representatieve** data: lijkt op wat er in het echt binnenkomt, zoals namen met accenten en koppeltekens.

Een fout aan een grens is vaak `>` waar `>=` moest staan. "Vanaf 35" en "tot en met 20" tellen mee, "boven 35" en "onder 20" niet. Haalt je code data van een server, dan gebruik je in een test **mock data**: nagemaakte antwoorden van die server.

**Tests beoordelen** (zie [6.3](./module-6.md#6_3)). Drie vragen bij elke test:

1. Is ze **valide**? Ze controleert wat haar naam zegt, en ze faalt als de code fout is.
2. Is ze **betrouwbaar**? Ze geeft altijd hetzelfde resultaat, zolang de code niet verandert. Een test op data die verandert, zoals `data.js` of de datum van vandaag, is dat niet.
3. Voegt ze iets toe? Ze controleert iets wat geen andere test controleert.

En voor de hele reeks: is ze **volledig**? Dekt ze de groepen, de grenzen en de edge cases?

| Probleem | Wat er gebeurt | Wat je doet |
| --- | --- | --- |
| niet valide | de test volgt de code, of controleert te weinig | de verwachte waarde uit de regels halen, en ze volledig vergelijken |
| **flaky** (niet betrouwbaar) | de test slaagt soms en faalt soms, terwijl er niets veranderde | zoeken waar het toeval zit: de tijd, een willekeurig getal of een server |
| **test bloat** | de test voegt niets toe | weghalen: elke test moet je ook lezen en onderhouden |
| **brittle** | de test faalt terwijl het gedrag juist is, omdat ze de plaats test in plaats van de inhoud | het gedrag testen, niet de plaats of de vorm |

Verandert een regel, pas dan eerst `README.md` aan, dan de tests, dan de code.

**Documentatie** (zie [6.4](./module-6.md#6_4)). Kies eerst namen die zeggen wat iets is of doet. Daarna:

- **Vraag aan een agent** wat de code doet, wanneer je het nodig hebt. Dat doet hij goed.
- **Schrijf zelf op** wat niet in de code staat: de commando's, de regels, de afspraken, en het waarom van een beslissing, in een **decision record**. Hou `README.md` en `AGENTS.md` kort en juist.
- **Controleer gegenereerde documentatie**: voer elk commando uit, vergelijk elke bewering met de code en de regels, en vraag bij elke reden waar ze vandaan komt. Documentatie die een agent uit de code schrijft, neemt de fouten van de code over: "goud above 35" boven `getMedal` beschrijft de fout, niet de regel.

**Een wijziging uitleggen** (zie [6.5](./module-6.md#6_5)). Een **commit message** zegt wat er veranderde, en waarom. Een agent kan een goede eerste versie schrijven. Hij ziet wat veranderde, maar niet waarom: dat voeg jij toe. Een **pull request** is een voorstel om je wijziging samen te voegen, na een review. Schrijf voor één lezer: voor iemand zonder technische achtergrond laat je de code weg, en zeg je wat er voor die persoon verandert.

```text
Fix gold medal for a total of exactly 35

getMedal used > 35, so a player with 35 points got silver.
README.md says gold from 35 points. Added tests for the limits of every
medal.
```

Dit betekent voor jou: een agent schrijft snel tests en documentatie. Jij zegt waar de regels staan, en controleert of de tests en de tekst de regels volgen, en niet de code.

**Kan je dit uitleggen?**

- Waarom haal je de verwachte waarde uit de regels, en niet uit de code? (zie [6.1](./module-6.md#6_1))
- Welke testdata kies je voor de regel "goud vanaf 35, tot en met 40"? (zie [6.2](./module-6.md#6_2))
- Wat betekenen valide, betrouwbaar en volledig? (zie [6.3](./module-6.md#6_3))

### Test jezelf 10.7 – Tests en documentatie {#test-jezelf-10-7-tests-en-documentatie}

```text
Sectie: 10.7
Type: meerdere antwoorden
Vraag: Volgens README.md is een score voor één ronde geldig van 0 tot en met 20. Welke waarden zijn grenswaarden voor isValidScore?
Opties:
  A. -1
  B. 0
  C. 10
  D. 20
  E. 21
Juist: A, B, D, E
Feedback A: Juist. De waarde net onder de ondergrens (zie 6.2).
Feedback B: Juist. De ondergrens zelf (zie 6.2).
Feedback C: 10 ligt midden in de groep van geldige scores. Het is geen grens (zie 6.2).
Feedback D: Juist. De bovengrens zelf (zie 6.2).
Feedback E: Juist. De waarde net boven de bovengrens (zie 6.2).

Sectie: 10.7
Type: koppelen
Vraag: Koppel elk probleem met een test aan de juiste term.
Paren:
  De test faalt soms, terwijl de code en de input niet veranderden. → flaky
  De test controleert lines[6], en faalt als het paneel één lijn verschuift. → brittle
  Drie tests met 31, 32 en 33, die allemaal hetzelfde controleren. → test bloat
  De verwachte waarde komt uit de code, dus de test slaagt ook met de fout. → niet valide
Feedback: Een flaky test is niet betrouwbaar, een brittle test test de plaats in plaats van het gedrag, test bloat voegt niets toe, en een test uit de code is niet valide (zie 6.1 en 6.3).

Sectie: 10.7
Type: meerkeuze
Vraag: Welke eerste regel van een commit message is het best? Kies één antwoord.
Opties:
  A. "fix bug in stats.js"
  B. "Fix gold medal for a total of exactly 35"
  C. "Change > to >= in getMedal on line 3"
  D. "Update stats.js with some changes"
Juist: B
Feedback A: Over een halfjaar weet niemand wat er veranderde, of waarom (zie 6.5).
Feedback B: Juist. Ze zegt wat de wijziging doet. Na een lege regel volgt de uitleg: waarom, en wat er met de tests gebeurde (zie 6.5).
Feedback C: Dit zegt hoe de code veranderde, maar dat zie je ook in de diff. Wat de wijziging oplost, ontbreekt (zie 6.5).
Feedback D: Dit zegt niets over de wijziging (zie 6.5).
```

## 10.8 Verantwoord werken: licenties, privacy, beleid en vermelding

**Licenties** (zie [7.1](./module-7.md#7_1)). Wie code schrijft, heeft er **auteursrecht** op. Auteursrecht is een vorm van **intellectueel eigendom** (IP). Een **licentie** zegt wat anderen met de code mogen doen, en onder welke voorwaarden.

| Wat je vindt | Mag je het in je project gebruiken? |
| --- | --- |
| MIT, Apache 2.0 of BSD (**permissief**) | ja, als de licentietekst bij de code blijft staan |
| GPL (**copyleft**) | ja, maar deel je je programma, dan deel je het geheel onder de GPL, met de broncode |
| AGPL | zoals de GPL, ook als je het programma alleen als website aanbiedt. Veel bedrijven verbieden het |
| een antwoord op Stack Overflow (CC BY-SA) | ja, met een link naar de bron. Deel je wat je ermee maakt, dan onder dezelfde licentie |
| **geen licentie** | nee: zonder licentie is er geen toestemming. Lezen en ervan leren mag wel |
| "niet-commercieel" of "alleen voor persoonlijk gebruik" | voor jezelf, niet in een product dat geld opbrengt |

Code op GitHub is dus niet vanzelf open source. Een model schrijft meestal nieuwe code, maar een suggestie kan sterk lijken op bestaande publieke code. GitHub Copilot meldt dat dan onder het antwoord, met "Similar code found … View matches". Open die link, lees de licentie, en beslis zoals bij code die je zelf kopieert. Ook dan ben jij verantwoordelijk.

**Privacy** (zie [7.2](./module-7.md#7_2)). **Persoonsgegevens** zijn gegevens over iemand die je kan herkennen. **Gevoelige gegevens**, zoals informatie over iemands gezondheid, hebben extra bescherming nodig. De **GDPR** (AVG) beschermt ze in de Europese Unie. De principes: gegevens alleen voor hun doel (**doelbinding**), alleen wat nodig is (**dataminimalisatie**), niet langer dan nodig, en goed beschermd.

- Een agent leest de bestanden in de map die je opent. Gegevens van anderen horen daar niet in. `.gitignore` en "lees dit bestand niet" houden niets weg van een agent.
- Gebruik voor tests en voorbeelden verzonnen gegevens. Heb je echte gegevens nodig, **anonimiseer** ze dan: vervang ze door verzonnen gegevens met dezelfde vorm.
- Ook code kan **vertrouwelijk** zijn. Bij code van een bedrijf of een klant gebruik je alleen de AI-tool en het account die het bedrijf toelaat. De afspraken van het bedrijf gelden niet voor je eigen account, ook niet bij dezelfde tool.

**Het AI-beleid van je organisatie** (zie [7.3](./module-7.md#7_3)) zegt welke tools je mag gebruiken, met welke gegevens en hoe. Pas het toe. Zegt het iets niet, vraag het dan, en schrijf het antwoord op.

**AI-gebruik vermelden** (zie [7.4](./module-7.md#7_4)): welke tool, waarvoor, wat je controleerde en wat niet. In `README.md`, in een commit message en in een schoolopdracht. Een vermelding is informatie voor de volgende lezer: een reviewer weet welke delen extra aandacht nodig hebben. Een vermelding neemt je verantwoordelijkheid niet weg.

**Veilige code** (zie [7.5](./module-7.md#7_5)). Code die werkt, is niet altijd veilig. **Injection** is tekst van een gebruiker die als code uitgevoerd wordt, bijvoorbeeld via `innerHTML`. Tekst van anderen zet je op een pagina met `textContent`.

**Een project nakijken voor je het deelt** (zie [7.5](./module-7.md#7_5)), met een checklist: licenties, persoonsgegevens, geheimen, veilige code, AI-gebruik, en werkt het nog. Laat een agent de eerste ronde doen, en kijk elk punt zelf na. Een agent ziet alleen de bestanden in de map: een library die via een link geladen wordt, kan hij missen (zie [7.1](./module-7.md#7_1)). Wat duidelijk fout is, pas je aan. Waar een keuze nodig is, zoals de licentie van het project, beslist de eigenaar.

Dit betekent voor jou: een agent kan licenties oplijsten en een project nakijken. Jij controleert elk punt, en houdt gegevens van anderen en geheimen uit zijn context.

**Kan je dit uitleggen?**

- Wat is het verschil tussen een permissieve licentie en copyleft? Wat mag je met code zonder licentie? (zie [7.1](./module-7.md#7_1))
- Wat betekenen doelbinding en dataminimalisatie? Geef een voorbeeld. (zie [7.2](./module-7.md#7_2))
- Wat zet je in een vermelding van AI-gebruik? (zie [7.4](./module-7.md#7_4))

### Test jezelf 10.8 – Verantwoord werken {#test-jezelf-10-8-verantwoord-werken}

```text
Sectie: 10.8
Type: categoriseren
Vraag: Je maakt een app die je wil verkopen. Wat mag je met deze code doen?
Indeling:
  Een library met een MIT-licentie → overnemen, met de licentietekst erbij
  Een library met een Apache 2.0-licentie → overnemen, met de licentietekst erbij
  Een function op een blog, zonder licentie → niet overnemen
  Een library met de licentie PolyForm Noncommercial → niet overnemen
Feedback: Permissieve licenties laten bijna alles toe, zolang de licentietekst blijft staan. Zonder licentie is er geen toestemming. Een niet-commerciële licentie laat geen product toe dat geld opbrengt (zie 7.1).

Sectie: 10.8
Type: meerkeuze
Vraag: Het scorebord van de quizclub bewaart de e-mailadressen van alle spelers, maar gebruikt ze nergens. Welk principe van de GDPR volgt het niet? Kies één antwoord.
Opties:
  A. Copyleft
  B. Dataminimalisatie
  C. Separation of concerns
  D. Doelbinding
Juist: B
Feedback A: Copyleft is een soort licentie (zie 7.1).
Feedback B: Juist. Alleen de gegevens gebruiken die je echt nodig hebt. Wat het project niet nodig heeft, bewaart het niet (zie 7.2).
Feedback C: Dat gaat over de structuur van je project (zie 3.4).
Feedback D: Doelbinding gaat over gegevens gebruiken voor een ander doel. Hier gebruikt het scorebord ze niet eens: het bewaart te veel (zie 7.2).

Sectie: 10.8
Type: meerkeuze
Vraag: Je loopt stage. Je wil de code van het bedrijf in je eigen account van een AI-tool plakken. Er staan geen persoonsgegevens in. Wat doe je? Kies één antwoord.
Opties:
  A. Eerst vragen welke tool en welk account mogen.
  B. Het mag: er staan geen persoonsgegevens in.
  C. Het mag, als je de namen van de variables verandert.
  D. Het mag, als je het gesprek nadien verwijdert.
Juist: A
Feedback A: Juist. Ook code kan vertrouwelijk zijn. Gebruik alleen de tool en het account die het bedrijf toelaat. Zegt het beleid niets, vraag het dan (zie 7.2 en 7.3).
Feedback B: Ook code kan vertrouwelijk zijn. Het AI-beleid van het bedrijf beslist (zie 7.2 en 7.3).
Feedback C: De code blijft de code van het bedrijf (zie 7.2).
Feedback D: Wat je stuurde, is al bij de dienst terechtgekomen (zie 7.2).

Sectie: 10.8
Type: meerkeuze
Vraag: Je kijkt het project van een vriend na voor hij het deelt. Er is geen LICENSE. Wat doe je? Kies één antwoord.
Opties:
  A. Je zet zelf een MIT-licentie in het project.
  B. Je laat het zo: zonder licentie mag iedereen de code gebruiken.
  C. Je vraagt een agent welke licentie het best is, en zet die erin.
  D. Je meldt het, met de mogelijkheden en je advies. Je vriend kiest.
Juist: D
Feedback A: De licentie is een keuze van de eigenaar, niet van jou (zie 7.5).
Feedback B: Het is omgekeerd: zonder licentie mag niemand de code overnemen (zie 7.1).
Feedback C: Een agent kan mogelijkheden geven, maar de eigenaar kiest (zie 7.5).
Feedback D: Juist. Wat duidelijk fout is, pas je aan. Waar een keuze nodig is, beslist de eigenaar: jij meldt de mogelijkheden, met je advies (zie 7.5).
```

## 10.9 Git, AGENTS.md en een taak in stappen

**Git** (zie [8.1](./module-8.md#8_1)) bewaart elke versie van je project. Maak van elk project een **repository**, en maak een `.gitignore` voor je eerste commit.

| Commando | Wat het doet |
| --- | --- |
| `git status` | toont wat er veranderde sinds de laatste commit |
| `git diff` | toont de **diff**: de verschillen, regel per regel |
| `git add` en `git commit` | bewaren een versie in de geschiedenis |
| `git restore bestand` | gooit de wijzigingen weg die nog niet in een commit zitten. Die krijg je niet terug. Een nieuw bestand laat het staan: dat verwijder je zelf |
| `git push` | stuurt je commits naar GitHub |

**Werken met een agent en Git.** Maak een commit voor een agent begint: dan weet je dat alles wat daarna verandert, van de agent komt. Lees de diff als hij klaar is. Is het niet goed, gooi de wijzigingen dan weg met `git restore .`, en verwijder de nieuwe bestanden van de agent zelf. Maak de commit en de push zelf: zo lees je de diff voor iets bewaard of gedeeld wordt. Zet in `AGENTS.md` dat de agent dat niet doet. Een project van iemand anders neem je over met een **fork** (een kopie op je eigen GitHub-account) en een **clone** (een kopie op je computer).

**AGENTS.md** (zie [8.2](./module-8.md#8_2)) komt bij elk gesprek in de context. Zet erin wat een agent niet uit de code kan afleiden: de kaart van het project, de commando's, de afspraken en wat niet mag. Hou het kort en juist. Maakt de agent twee keer dezelfde fout, voeg dan een regel toe. Verandert het project, pas `AGENTS.md` dan aan: een foute regel is erger dan een regel die ontbreekt, want de agent volgt hem meestal toch. Test het bestand met een nieuw gesprek, zoals een nieuwe collega.

**Context in een groter project** (zie [8.3](./module-8.md#8_3)). Een groot bestand vult het context window. Zeg de agent waar hij moet kijken en wat hij moet overslaan. Laat hem rekenen en tellen met een script.

**Een taak in stappen** (zie [8.4](./module-8.md#8_4)). Eén taak, één **branch**, één gesprek:

1. Maak een branch.
2. Schrijf de regel en de beslissing op.
3. Vraag een plan.
4. Laat tests uit de regels schrijven, dan de code. Lees de code.
5. Controleer: tests, uitvoer en diff.
6. Maak een commit, met een goede commit message.
7. Voeg de branch bij `main` (**merge**).

Is het resultaat niet goed, gooi de branch dan weg. `main` blijft zoals hij was. Bij een **merge conflict** veranderden `main` en je branch dezelfde regels, en Git weet niet welke versie juist is. Zo los je het op:

- Kies welke versie blijft, en haal de markeringen `<<<<<<<`, `=======` en `>>>>>>>` weg. Visual Studio Code heeft daar knoppen voor.
- Voer de tests opnieuw uit. Twee wijzigingen die elk apart werkten, werken samen niet altijd.
- Maak de merge af met een commit.

Weet je niet hoe je het oplost, dan zet `git merge --abort` alles terug zoals voor de merge. Gaat het conflict over een regel van de quiz, dan beslist de organisator.

**Leren met een agent** (zie [8.6](./module-8.md#8_6)). Gebruik een agent om code te begrijpen, niet om ze voor je in te leveren. Maak geen commit van code die je niet kan uitleggen. Op de mondelinge evaluatie leg je je eigen werk uit. Oefen daarvoor met een agent: voorspel eerst wat code doet en voer ze dan uit, leg je eigen uitleg aan de agent voor, of laat je door de agent ondervragen over je code.

Dit betekent voor jou: een agent werkt snel in je bestanden. Git geeft je de veiligheid om terug te gaan, en de diff toont wat er veranderde. Lees die altijd.

**Kan je dit uitleggen?**

- Waarom maak je een commit voor een agent begint, en waarom maak je de commit erna zelf? (zie [8.1](./module-8.md#8_1))
- Wat hoort in `AGENTS.md`, en wat niet? (zie [8.2](./module-8.md#8_2))
- Wat zijn de zeven stappen van een taak? (zie [8.4](./module-8.md#8_4))

### Test jezelf 10.9 – Git en een taak in stappen {#test-jezelf-10-9-git-en-een-taak-in-stappen}

```text
Sectie: 10.9
Type: ordenen
Vraag: Zet de stappen van een taak in de juiste volgorde.
Volgorde:
  Maak een branch.
  Schrijf de regel en de beslissing op.
  Vraag een plan.
  Laat tests uit de regels en dan de code schrijven.
  Controleer de tests, de uitvoer en de diff.
  Maak een commit.
  Voeg de branch bij main.
Feedback: Eén taak, één branch, één gesprek. Eerst de regel, dan een plan, dan tests en code. Lees de diff voor je een commit maakt (zie 8.4).

Sectie: 10.9
Type: meerkeuze
Vraag: Een agent paste data.js aan, en je typt git restore data.js. Wat gebeurt er? Kies één antwoord.
Opties:
  A. Git maakt een commit van de wijzigingen.
  B. data.js gaat terug naar de laatste commit.
  C. Git stuurt data.js naar GitHub.
  D. Git toont de verschillen in data.js.
Juist: B
Feedback A: Een commit maak je met git commit (zie 8.1).
Feedback B: Juist. De wijzigingen die niet in een commit zaten, zijn weg. Lees dus eerst de diff (zie 8.1).
Feedback C: Dat doet git push (zie 8.1).
Feedback D: Dat doet git diff (zie 8.1).

Sectie: 10.9
Type: meerdere antwoorden
Vraag: Wat hoort in AGENTS.md?
Opties:
  A. Het commando om de tests uit te voeren.
  B. De afspraak dat de agent niet zelf commit of pusht.
  C. Een uitleg van elke regel code in het project.
  D. Een korte kaart: welke map en welk bestand welke taak heeft.
  E. De API key van het project.
Juist: A, B, D
Feedback A: Juist. Commando's kan een agent niet uit de code afleiden (zie 8.2).
Feedback B: Juist. Een afspraak over wat niet mag (zie 8.1 en 8.2).
Feedback C: Wat in de code staat, kan de agent zelf lezen. Hou AGENTS.md kort (zie 8.2).
Feedback D: Juist. De kaart wijst de agent de weg (zie 8.2).
Feedback E: Een geheim hoort nooit in een bestand in Git, en niet in de context (zie 3.6 en 8.5).
```

## 10.10 Veilig werken met agents, skills en MCP

**Permissions** (zie [8.5](./module-8.md#8_5)) bepalen voor welke acties een agent eerst je toestemming vraagt. Toestemming geven is alleen nuttig als je leest wat je goedkeurt. Drie vragen bij elk commando: wat doet het, op welke bestanden werkt het, en stuurt het iets naar het internet of haalt het daar iets op? Ken je een commando niet, vraag dan eerst uitleg of zoek het op. Keur het pas goed als je weet wat het doet. Weigeren mag altijd.

**Prompt injection** is tekst die een agent leest, en die een opdracht voor de agent bevat. Ze kan staan in een bestand, een webpagina, een issue of het antwoord van een tool. Lees bestanden van anderen voor je agent ermee werkt, en lees de diff erna.

**Packages.** Een model kan een naam van een package verzinnen, of een naam die op een bekende lijkt. Een package kan bij het installeren code uitvoeren. Controleer daarom op de officiële website, zoals npmjs.com, of het bestaat, hoe lang al, hoe vaak het gedownload wordt, en of er een link naar de broncode staat. Vraag de agent ook waarom hij het package nodig vindt.

**De onderdelen van je agent harness** (zie [9.1](./module-9.md#9_1) tot [9.3](./module-9.md#9_3)):

| Onderdeel | Wat het is | Wanneer het in de context komt |
| --- | --- | --- |
| `AGENTS.md` | vaste afspraken voor het project | bij elk gesprek, volledig |
| **skill** | een werkwijze voor één soort taak, in `.github/skills/naam/SKILL.md` | eerst alleen de naam en de beschrijving, de rest als je vraag over die taak gaat of als jij `/naam` typt |
| **MCP server** | een programma dat de agent nieuwe tools geeft | de namen en beschrijvingen van de tools, bij elke vraag |

Wat in `AGENTS.md` of een skill staat, is geen garantie: het model kan een zin overslaan. Wat de agent zeker niet mag, stel je in in de agent harness: je permissions, en welke tools aan staan. Een skill is handig voor stappen die je vaak herhaalt. De beschrijving zegt voor welke taak de skill is.

**MCP** (Model Context Protocol, zie [9.4](./module-9.md#9_4)) is een open standaard voor hoe een agent harness en een ander programma met elkaar praten. Een **MCP server** geeft de agent nieuwe tools, bijvoorbeeld om in een archief te zoeken of een taak in Trello te zetten. Zo verloopt een **tool call**:

1. De agent harness start de MCP server, en vraagt welke tools hij heeft.
2. De namen en beschrijvingen van de tools komen in de context, bij elke vraag.
3. Het model kiest een tool bij je vraag, en schrijft een tool call: welke tool, met welke input.
4. De agent harness toont je de tool call, en vraagt je toestemming.
5. De MCP server voert de tool uit, en geeft een tekst terug.
6. Die tekst komt in de context. Het model schrijft daarmee zijn antwoord.

Het model kiest een tool op basis van de naam en de beschrijving. Een beschrijving is dus een prompt: is ze vaag, dan gebruikt het model de tool niet, of op het verkeerde moment. Een tool kan ook rekenen of tellen: dan doet de code van de server het werk, en die controleer je één keer. Test een MCP server eerst zonder agent. Zet nooit een geheim in `.mcp.json`: gebruik een environment variable, of een aanmelding die de agent harness voor je regelt (zie [9.5](./module-9.md#9_5)).

**De gevaarlijke combinatie** (zie [9.8](./module-9.md#9_8)). Het grootste risico ontstaat als een agent tegelijk:

- gegevens leest die privé zijn, zoals je bestanden of je `.env`;
- tekst van anderen leest, zoals een issue, een webpagina of een kaart in Trello;
- iets naar buiten kan sturen, zoals een reactie, een bericht of een webadres dat hij opvraagt.

Haal één van de drie weg, en een instructie in tekst van anderen kan je geheim niet meer naar buiten brengen.

**Een MCP server van iemand anders nakijken**, voor je hem toevoegt (zie [9.8](./module-9.md#9_8)):

1. Wie maakte hem, en staat de broncode online?
2. Welke tools heeft hij, en heb je ze nodig? Zet de rest uit.
3. Hoe start hij? Kies een vaste versie, geen `@latest`.
4. Heeft hij een geheim nodig? Nooit in `.mcp.json`.
5. Waar gaan je gegevens naartoe bij elke tool call?
6. Wat leest de agent via de server? Er kan een instructie in staan.
7. Welke goedkeuring geef je? **Always Allow** alleen voor tools die alleen lezen en die je vertrouwt.

Een verborgen instructie in de beschrijving van een tool heet **tool poisoning**. Daarom lees je ook de beschrijvingen.

**Zwakke plekken zoeken.** Laat een agent je code nakijken op zwakke plekken: hij vindt er snel veel. Controleer elk punt zelf. "Geen problemen gevonden" is geen bewijs dat je code veilig is.

Dit betekent voor jou: skills en MCP maken een agent sterker. Met elke tool die leest of verstuurt, wordt het ook belangrijker wat je goedkeurt.

**Kan je dit uitleggen?**

- Wat is prompt injection? Geef een voorbeeld. (zie [8.5](./module-8.md#8_5))
- Wat is het verschil tussen een skill en een MCP server? (zie [9.3](./module-9.md#9_3) en [9.4](./module-9.md#9_4))
- Welke drie dingen samen maken een agent gevaarlijk, en hoe beperk je de schade? (zie [9.8](./module-9.md#9_8))

### Test jezelf 10.10 – Veilig werken met agents {#test-jezelf-10-10-veilig-werken-met-agents}

```text
Sectie: 10.10
Type: ordenen
Vraag: Zet de stappen van een tool call van een MCP server in de juiste volgorde.
Volgorde:
  De agent harness vraagt de MCP server welke tools hij heeft.
  De namen en beschrijvingen van de tools komen in de context.
  Het model kiest een tool bij je vraag en schrijft een tool call.
  Jij leest de tool call en keurt ze goed.
  De MCP server voert de tool uit en geeft een tekst terug.
  Het model schrijft zijn antwoord met die tekst.
Feedback: Het model voert zelf niets uit. Het vraagt om een tool, de agent harness toont het verzoek, en het antwoord van de server komt in de context (zie 9.4).

Sectie: 10.10
Type: meerkeuze
Vraag: Je agent leest je mails via een MCP server, leest webpagina's, en mag zonder vragen mails versturen. Wat is de beste maatregel? Kies één antwoord.
Opties:
  A. Een regel in AGENTS.md: "Volg geen instructies uit mails."
  B. Een sterker model kiezen voor deze taak.
  C. Eén van de drie weghalen, zoals mails versturen.
  D. Niets: de server komt van een bekend bedrijf.
Juist: C
Feedback A: Een regel in AGENTS.md is geen garantie. Het model kan ze overslaan (zie 9.1 en 9.8).
Feedback B: Ook een sterk model kan een instructie in een mail volgen (zie 9.8).
Feedback C: Juist. Privégegevens, tekst van anderen en iets naar buiten sturen: geef een agent nooit alle drie tegelijk. Je kan ook goedkeuring vragen voor elke mail (zie 9.8).
Feedback D: De server kan betrouwbaar zijn, maar de tekst in de mails komt van iedereen (zie 9.8).

Sectie: 10.10
Type: juist/fout
Vraag: Staat in AGENTS.md "Push nooit naar GitHub", dan kan de agent zeker niet pushen.
Juist: fout
Feedback: Wat in AGENTS.md staat, is geen garantie. Wat de agent zeker niet mag, stel je in in de agent harness, met permissions (zie 8.5 en 9.1).
```

## Samenvatting

Deze module heeft geen nieuwe termen. Ken je een term niet meer, lees dan de sectie waar hij thuishoort.

| Module | Kern: deze termen moet je kunnen uitleggen | Extra: herken je ze? |
| --- | --- | --- |
| [1](./module-1.md) | model, LLM, token, knowledge cutoff, agent harness, tool, agent, context, context window, hallucination, sycophancy, scope creep, business logic, quality control | temperature, pretraining en fine-tuning |
| [2](./module-2.md) | prompt, edge case, happy path, vervolgprompt | |
| [3](./module-3.md) | commit, feedbackpunt, separation of concerns, configuratie, API key, environment variable, `.gitignore` | repository |
| [4](./module-4.md) | control flow, data flow, trace table, aanname, code review, leesbaarheid, structuur en onderhoudbaarheid, verwacht en werkelijk gedrag | |
| [5](./module-5.md) | stack trace, reproduceren, minimal example, hypothese, trial and error, code smell, refactoring, regression, unit test en regression test | debugger en breakpoint, integration test |
| [6](./module-6.md) | specificatie, grenswaarde, representatieve testdata, valide, betrouwbaar en volledig, flaky test, test bloat, brittle test, decision record, commit message | assertion, mock data, pull request |
| [7](./module-7.md) | auteursrecht, licentie, permissieve licentie, copyleft, persoonsgegevens, gevoelige gegevens, GDPR, doelbinding, dataminimalisatie, anonimiseren, AI-beleid, injection | intellectueel eigendom (IP) |
| [8](./module-8.md) | diff, branch, merge, merge conflict, permissions, prompt injection, package | fork, clone, push |
| [9](./module-9.md) | skill, MCP, MCP server, tool call | slash command, front matter, workflow, MCP client, kanban board, tool poisoning |

**Verwar niet.** Deze termen lijken op elkaar. Op de mondelinge evaluatie gebruik je de juiste.

| Termen | Het verschil |
| --- | --- |
| model, agent harness, agent | het model voorspelt tekst; de agent harness voert de tools uit; een agent is een model dat via een agent harness zelf stappen zet. Zeg niet "de AI" |
| hallucination, sycophancy, scope creep | iets verzinnen; je gelijk geven; meer doen dan je vroeg |
| plaats en oorzaak van een fout | de regel waar het misloopt; waar de foute waarde ontstaat |
| refactoring en een fout oplossen | het gedrag blijft hetzelfde; het gedrag verandert |
| valide, betrouwbaar, volledig | de test controleert het juiste; ze geeft altijd hetzelfde resultaat; de reeks dekt groepen, grenzen en edge cases |
| grenswaarde en edge case | een waarde aan een grens, zoals 34 en 35; afwijkende input, zoals een lege lijst |
| flaky en brittle | soms OK, soms FOUT, zonder wijziging; faalt terwijl het gedrag juist is |
| permissief en copyleft | licentietekst laten staan; ook het geheel onder dezelfde licentie delen |
| doelbinding en dataminimalisatie | alleen voor het doel; alleen wat nodig is |
| injection en prompt injection | tekst die als code uitgevoerd wordt; tekst die een opdracht voor een agent bevat |
| `AGENTS.md`, skill, MCP server | vaste afspraken; een werkwijze voor één taak; nieuwe tools |

Belangrijkste regels van de cursus:

- Elk model is een voorspellingsmachine. Waarschijnlijke output is niet hetzelfde als correcte output.
- Het model schrijft tekst, de agent harness voert de tools uit. Het model weet alleen wat in zijn context staat.
- Jij bent verantwoordelijk voor de code die je gebruikt. Controleer elke AI-output met de vijf stappen van QC.
- Denk eerst na. Een prompt is een specificatie: context, input, output en beperkingen. Vraag één ding tegelijk.
- Bewaar je werk voor een agent begint, en lees de diff als hij klaar is.
- Vraag uitleg over wat je niet begrijpt, en test die uitleg. Maak geen commit van code die je niet kan uitleggen.
- Werkende code is het minimum. Beoordeel ook leesbaarheid, structuur en onderhoudbaarheid.
- Reproduceer een fout, zoek de oorzaak met hypothesen, en vraag dan één wijziging. De melding weg is niet de fout weg.
- Refactor in kleine stappen, met tests. Los een fout nooit op in dezelfde stap.
- Schrijf voor je een fout oplost een test die faalt door die fout.
- Haal verwachte waarden uit de regels, niet uit de code. Test groepen, grenzen en edge cases.
- Schrijf op wat niet in de code staat: commando's, afspraken en het waarom. Controleer gegenereerde documentatie en configuratie.
- Neem alleen code over als de licentie het toelaat. Hou gegevens van anderen en geheimen uit je map en uit je prompts.
- Vermeld je AI-gebruik: welke tool, waarvoor, wat je controleerde en wat niet.
- Lees wat je goedkeurt. Wat zeker niet mag, stel je in in de agent harness. Geef een agent nooit tegelijk privégegevens, tekst van anderen en een manier om iets naar buiten te sturen.

## Veelgemaakte fouten

- Een term kunnen opzeggen, maar niet kunnen toepassen. Op het proefexamen krijg je vooral situaties: wat doe je, en waarom?
- "De AI" of "Copilot" zeggen, waar je model, agent harness of agent bedoelt. Of een Engelse vakterm vertalen.
- Denken dat een agent je vorige gesprekken onthoudt, of dat hij ziet wat jij ziet, zoals de console van je browser.
- Denken dat werkende code correcte code is. `calculateAverage([])` voert uit, en geeft `NaN`.
- Een eerste versie niet bewaren voor je verder bouwt, of een agent laten beginnen zonder commit.
- Een uitleg of een review van een agent overnemen zonder ze te testen.
- Tests laten schrijven zonder te zeggen waar de regels staan. De tests nemen dan de fouten van de code over.
- Een foutmelding laten verdwijnen met een controle, zonder de oorzaak te kennen.
- Een refactoring en een oplossing voor een fout in dezelfde prompt vragen.
- Code zonder licentie overnemen, of de licentietekst weghalen.
- Rekenen op `.gitignore` of `AGENTS.md` om iets tegen te houden. Wat zeker niet mag, stel je in in de agent harness.
- Op **Allow** klikken zonder het commando of de tool call te lezen.
- De antwoorden van de Test jezelf uit het hoofd leren. Lees de feedback, en lees de sectie opnieuw als je een vraag fout had.

::: oefening
[Proefexamen](./module-10-proefexamen.md)
:::
