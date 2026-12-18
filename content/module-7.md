---
module: 7
order: 1
moduleTitle: "7: Licenties, privacy en verantwoordelijkheid"
published: true
---

# Module 7: Licenties, privacy en verantwoordelijkheid

Het scorebord heeft een versie 4. De torens groeien nu met een kleine sprong, en met de spatiebalk speelt er een fanfare. De quizclub wil het project delen op GitHub, zodat andere clubs het ook kunnen gebruiken. Voor je iets deelt, ga je na of dat mag: mag je de code van anderen delen, staan er gegevens van mensen in, wat zegt de club over AI, en staat erbij wat met AI gemaakt is?

Een agent helpt je daar goed bij. Hij leest in een paar seconden alle bestanden van een project, en vindt licenties en e-mailadressen sneller dan jij. In deze module leer je wat je daarvoor aan een agent vraagt, en wat je zelf beslist en controleert. Je leert ook welke bestanden een agent te zien krijgt, en wat dat betekent voor de gegevens van anderen.

### Leerdoelen

Na deze module kan je:

- uitleggen wat een licentie is, en het verschil tussen een permissieve licentie, zoals MIT, en copyleft, zoals de GPL;
- de licenties herkennen die je vaak tegenkomt, ook licenties die bijna niets toelaten, en code zonder licentie;
- de licenties in een project opzoeken, en zeggen wat ze vragen als je het project deelt;
- uitleggen wat de GDPR vraagt, en wat dat betekent als je met gegevens van anderen en met een agent werkt;
- uitleggen welke bestanden een agent te zien krijgt, en waarom gegevens van anderen niet in de map horen die je opent;
- uitleggen waarom ook code vertrouwelijk kan zijn, en waarom een bedrijf AI vaak alleen toelaat met zijn eigen account of op servers die het zelf kiest;
- persoonsgegevens herkennen, ook gevoelige gegevens zoals informatie over iemands gezondheid, en ze anonimiseren;
- een AI-beleid toepassen op een situatie, en navragen wat het beleid niet zegt;
- AI-gebruik vermelden in `README.md`, in een commit message en in een schoolopdracht;
- uitleggen waarom code die werkt niet altijd veilig is, en tekst van anderen veilig op een pagina zetten;
- een project nakijken voor je het deelt, met een checklist en een agent.

## 7.1 Licenties: wat je met code van anderen mag doen

Dit is nieuw in versie 4:

| Bestand | Wat erin zit |
| --- | --- |
| `easing.js` | een function waarmee de torens een beetje te hoog groeien en dan terugzakken. Gekopieerd uit een ander project |
| `fanfare.js` | een korte fanfare van drie noten. Gekopieerd uit een ander project |
| `data.js` | de scores, en nu ook het e-mailadres van elke speler |
| `inschrijvingen.csv` | de inschrijvingen voor de quizavond |
| `notities.md` | de notities van de organisator |
| `AI-BELEID.md` | de afspraken van de quizclub over AI |
| `WERKLOG.md` | wat je collega deed voor versie 4 |

![Acht torens op een rij met links een paneel met de scores en de lijst van de spelers. Boven de hoogste toren draait een gouden diamant](images/module-7/scorebord4.png "Het scorebord, versie 4. Op het scherm ziet het eruit zoals versie 3: wat nieuw is, zit vooral in de bestanden"){width=560}

De namen, adressen en nummers in het project zijn verzonnen. Je werkt ermee alsof ze echt zijn. Omdat ze verzonnen zijn, mag een agent ze in de oefeningen lezen. Met echte gegevens zou dat niet mogen.

### Wie code schrijft, heeft er auteursrecht op

Code die iemand schrijft, is beschermd door **auteursrecht** (copyright). Auteursrecht is een vorm van **intellectueel eigendom** (IP): de rechten die iemand heeft op wat hij of zij maakte. Dat gebeurt vanzelf: de maker hoeft er niets voor te doen. Zonder toestemming van de maker mag je de code niet kopiëren, aanpassen of verder verspreiden.

Die toestemming geeft de maker met een **licentie**: een tekst die zegt wat je met de code mag doen, en onder welke voorwaarden. Meestal staat de licentie in een bestand `LICENSE` in de hoofdmap van een project, of bovenaan in een bestand.

Heeft een project geen licentie, dan mag een ander de code bekijken, maar niet zomaar overnemen. Het scorebord heeft nog geen `LICENSE`. Wil de quizclub dat andere clubs het project gebruiken, dan moet er een licentie bij.

### Twee soorten licenties

Er bestaan veel licenties. De meeste horen bij een van twee groepen.

Een **permissieve licentie** laat bijna alles toe. Je mag de code gebruiken, aanpassen, delen en zelfs verkopen, ook in een programma waarvan je de broncode niet deelt. De belangrijkste voorwaarde: je laat de naam van de maker en de tekst van de licentie bij de code staan. De bekendste is de MIT-licentie. three.js, de library voor de 3D-scène van het scorebord, heeft een MIT-licentie.

**Copyleft** is een licentie met een extra voorwaarde. Je mag de code gebruiken, aanpassen en delen. Maar deel je een programma waarin die code zit, dan deel je het geheel onder dezelfde licentie, met de broncode erbij. Het geheel is jouw code samen met de code van de ander. De bekendste copyleft-licentie is de GPL (GNU General Public License).

| | MIT (permissief) | GPL (copyleft) |
| --- | --- | --- |
| Gebruiken, aanpassen, delen | ja | ja |
| Verkopen | ja | ja, met de broncode erbij |
| De licentietekst laten staan | ja | ja |
| Het geheel onder dezelfde licentie delen | nee | ja |

### Andere licenties die je tegenkomt

MIT en GPL zijn niet de enige. Code, afbeeldingen en geluiden die je online vindt, hebben vaak een van deze licenties, of geen:

| Wat je vindt | Wat mag | Waar je op let |
| --- | --- | --- |
| Code **zonder licentie**: veel repositories, blogs, tutorials en voorbeelden | de code lezen en ervan leren | Je mag ze niet overnemen in je project. Dit kom je het vaakst tegen. |
| **Apache 2.0** of **BSD**: veel gebruikt, permissief zoals MIT | bijna alles | De licentietekst blijft staan. |
| Een antwoord op **Stack Overflow**: licentie CC BY-SA | de code gebruiken en aanpassen | Vermeld de bron, met een link. Deel je wat je ermee maakt, dan onder dezelfde licentie. |
| **AGPL**: copyleft, zoals de GPL | zoals bij de GPL | Ook als je de code alleen als website of online dienst aanbiedt, deel je de broncode. Veel bedrijven verbieden AGPL-code. |
| **Source available**: de code staat online, maar de licentie beperkt het gebruik. Voorbeelden: de Business Source License en PolyForm Noncommercial | de code lezen, en vaak gebruiken voor jezelf | Niet in een product dat geld opbrengt, of niet voor een dienst die concurreert met de maker. Lees wat de licentie precies zegt. |
| Afbeeldingen, iconen, lettertypes en geluiden met **CC BY-NC**, of met "alleen voor persoonlijk gebruik" | gebruiken voor jezelf, met de naam van de maker | NC betekent niet-commercieel: niet om er geld mee te verdienen, bijvoorbeeld in een product of in reclame van een bedrijf. Staat er ook ND, dan mag je het niet aanpassen. |
| **Betaalde software** en libraries (proprietary) | het product gebruiken, zoals de voorwaarden zeggen | De code krijg je niet, en je mag ze niet kopiëren. |

CC staat voor Creative Commons: licenties voor teksten, afbeeldingen en geluiden. BY betekent dat je de maker vermeldt, SA dat je onder dezelfde licentie deelt.

Staat code op GitHub, dan is ze dus niet vanzelf open source. Kijk altijd welke licentie er staat.

**Voor jezelf of om te delen.** De voorwaarden van de meeste licenties gelden zodra je iets deelt, publiceert of verkoopt. Een licentie die alleen niet-commercieel gebruik toelaat, laat gebruik voor jezelf toe. Code zonder licentie is anders: die neem je niet over in een project, ook niet in een project dat nu alleen voor jezelf is. Een project voor jezelf deel je later vaak toch, bijvoorbeeld in je portfolio. Op stage of op het werk kan het bedrijf strengere regels hebben, bijvoorbeeld geen GPL- of AGPL-code.

### easing.js in het scorebord

Je collega kopieerde `easing.js` uit een project dat smooth-moves heet. Bovenaan staat:

```js
// smooth-moves
// Copyright (C) 2023 Jan Voorbeeld
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
```

Fragment: de eerste regels van de licentietekst in `easing.js`.

Dat is de GPL. Zolang het scorebord alleen op de computer van je collega staat, is er niets aan de hand. Maar de quizclub wil het project delen. Met `easing.js` erin moet de club het scorebord dan als geheel onder de GPL delen. Wil de club het geheel onder een andere licentie delen, bijvoorbeeld MIT, dan kan dat niet met `easing.js` erin.

De club heeft vier mogelijkheden:

1. het hele scorebord delen onder de GPL;
2. `easing.js` vervangen door eigen code;
3. de sprong van de torens weglaten;
4. de maker, Jan Voorbeeld, om toestemming vragen om de code onder een andere licentie te gebruiken.

Wie kiest? De quizclub: het is hun project. Jouw taak is het probleem melden: welk bestand, welke licentie, welke mogelijkheden er zijn, en welke jij zou aanraden, met een reden. De club beslist.

### Een agent laten zoeken naar licenties

Een agent leest alle bestanden van een project in korte tijd. Licenties opzoeken is daarom een goede taak voor een agent:

```text
Welke licenties gelden er in dit project? Geef per bestand of library
de licentie, en de regel waar je dat ziet. Zeg ook welke bestanden
geen licentie hebben. Verander niets.
```

Een agent kan alleen lezen wat hij ziet. three.js staat bijvoorbeeld niet als bestand in de map: `index.html` laadt het via een link naar een server die libraries aanbiedt. Zo'n server heet een CDN. Controleer daarom het antwoord: open elk bestand dat de agent noemt en lees de licentie zelf. Kijk ook welke bestanden en libraries hij niet noemt.

### Een licentie kiezen voor je eigen project

Wil je dat anderen je code mogen gebruiken, zet dan een bestand `LICENSE` in de hoofdmap van je project. Je hoeft de tekst niet zelf te schrijven. Als je een nieuwe repository maakt op GitHub, kan je een licentie kiezen uit een lijst. De site [choosealicense.com](https://choosealicense.com) legt de bekendste licenties uit in gewone taal.

Een licentie kies je niet alleen voor je eigen code. Ze moet ook passen bij de code van anderen in je project, zoals `easing.js`.

### Code van een model en licenties

Een model leerde van veel publieke code, ook code met een GPL-licentie (zie [1.2](./module-1.md#1_2)). Meestal schrijft het nieuwe code. Maar soms lijkt een suggestie sterk op code die al bestaat in een publiek project.

GitHub Copilot heeft daarvoor een instelling: **Suggestions matching public code**. Je vindt ze op [github.com/settings/copilot](https://github.com/settings/copilot).

- **Block**: lijkt een suggestie sterk op publieke code op GitHub, dan krijg je ze niet te zien. In de chat wordt het antwoord dan afgebroken of weggelaten.
- **Allow**: je krijgt de suggestie wel. In de chat staat dan onder het antwoord: "Similar code found with *n* license types – View matches". Klik je op **View matches**, dan zie je per gevonden project de licentie, een link naar het bestand op GitHub en het stuk code. Bij een suggestie in de editor komt dezelfde informatie in het venster **Output**, bij **GitHub Copilot Log (Code References)**.

Je ziet dit zelden. Copilot meldt het alleen als een langer stuk code bijna letterlijk overeenkomt met code in een publiek project. Dat gebeurt vooral bij bekende code die op veel plaatsen staat. Kleine stukjes, zoals een `for`-lus, tellen niet mee.

Zie je zo'n melding, open dan de link en lees de licentie, zoals bij code die je zelf kopieert. Zie je geen melding, dan betekent dat niet dat de code van niemand is: Copilot vergelijkt alleen met publieke code op GitHub.

Welke instelling je ook kiest: wie code in een project zet, is er verantwoordelijk voor. Dat geldt voor code die je kopieerde, en voor code die een model schreef (zie [1.6](./module-1.md#1_6)).

### Test jezelf 7.1 – Licenties {#test-jezelf-7-1-licenties-en-auteursrecht}

```text
Sectie: 7.1
Type: meerkeuze
Vraag: Je vindt op GitHub een project met een handige function, maar het project heeft geen licentie. Wat mag je met die code doen? Kies één antwoord.
Opties:
  A. Alles: zonder licentie is de code vrij te gebruiken.
  B. Ze bekijken, maar niet zomaar overnemen in je eigen project.
  C. Ze overnemen, zolang je de naam van de maker vermeldt.
  D. Ze overnemen, zolang je project gratis is.
Juist: B
Feedback A: Het is omgekeerd. Zonder licentie geeft de maker geen toestemming om de code over te nemen (zie 7.1).
Feedback B: Juist. Code is vanzelf beschermd door auteursrecht. Een licentie geeft de toestemming, en die is er hier niet (zie 7.1).
Feedback C: De naam vermelden is een voorwaarde van sommige licenties. Zonder licentie is er geen toestemming (zie 7.1).
Feedback D: Of je project gratis is, verandert niets aan het auteursrecht van de maker (zie 7.1).

Sectie: 7.1
Type: categoriseren
Vraag: Bij welke licentie hoort dit?
Indeling:
  Deel je een programma met deze code, dan deel je het geheel onder dezelfde licentie. → alleen copyleft (GPL)
  Een bedrijf mag deze code gebruiken in een app die het verkoopt, zonder de broncode te delen. → alleen permissief (MIT)
  Je laat de licentietekst bij de code staan. → allebei
  Je mag de code aanpassen. → allebei
Feedback: Beide licenties laten gebruiken en aanpassen toe, op voorwaarde dat de licentietekst blijft staan. Alleen copyleft vraagt dat je het geheel onder dezelfde licentie deelt, met de broncode erbij (zie 7.1).

Sectie: 7.1
Type: meerkeuze
Vraag: Het scorebord bevat easing.js, met een GPL-licentie. De quizclub wil het scorebord delen onder de MIT-licentie. Wat doe jij? Kies één antwoord.
Opties:
  A. De licentietekst uit easing.js weghalen, dan is het probleem opgelost.
  B. Het melden aan de quizclub: welk bestand, welke licentie, welke mogelijkheden er zijn, en wat jij aanraadt.
  C. easing.js vervangen door eigen code, zonder het aan de club te vragen.
  D. Niets: één klein bestand telt niet mee.
Juist: B
Feedback A: De licentie blijft gelden, ook als je de tekst weghaalt. Dan schend je ze bovendien (zie 7.1).
Feedback B: Juist. De club kiest: het hele project onder de GPL, easing.js vervangen, de sprong weglaten, of de maker om toestemming vragen (zie 7.1).
Feedback C: Dat is een van de mogelijkheden, maar niet de enige. Het is het project van de quizclub: zij kiezen (zie 7.1).
Feedback D: De licentie geldt voor elk bestand, ook voor een klein bestand (zie 7.1).

Sectie: 7.1
Type: meerkeuze
Vraag: Je loopt stage bij een bedrijf dat een betaalde app maakt. Je vindt online een mooi icoon met de licentie CC BY-NC. Mag het in de app? Kies één antwoord.
Opties:
  A. Ja, als je de naam van de maker vermeldt.
  B. Nee. NC betekent niet-commercieel, en een betaalde app is commercieel. Zoek een ander icoon, of vraag de maker om toestemming.
  C. Ja, een icoon is geen code, dus de licentie telt niet.
  D. Ja, als je het icoon een beetje aanpast.
Juist: B
Feedback A: De naam vermelden (BY) is een voorwaarde, maar NC verbiedt commercieel gebruik. Dat blijft gelden (zie 7.1).
Feedback B: Juist. Voor jezelf mocht het, in een product dat geld opbrengt niet (zie 7.1).
Feedback C: Ook afbeeldingen, lettertypes en geluiden hebben een maker en een licentie (zie 7.1).
Feedback D: Een aangepast icoon blijft gebaseerd op het werk van de maker. De licentie blijft gelden (zie 7.1).

Sectie: 7.1
Type: categoriseren
Vraag: Wat mag je met deze code of dit bestand in een project dat je deelt op GitHub?
Indeling:
  Een function uit een tutorial zonder licentie → niet overnemen
  Een function met de Apache 2.0-licentie → overnemen, licentietekst laten staan
  Een function uit een antwoord op Stack Overflow → overnemen, met bron en onder dezelfde licentie
  Een geluid met "alleen voor persoonlijk gebruik", voor het project van een bedrijf → niet overnemen
Feedback: Zonder licentie of met "alleen persoonlijk gebruik" is er geen toestemming voor een gedeeld of commercieel project. Apache 2.0 is permissief. Stack Overflow gebruikt CC BY-SA: bron vermelden en onder dezelfde licentie delen (zie 7.1).

Sectie: 7.1
Type: juist/fout
Vraag: Met de instelling Suggestions matching public code op Block toont GitHub Copilot geen suggesties die sterk lijken op publieke code op GitHub.
Juist: juist
Feedback: Copilot vergelijkt de suggestie met publieke code. Lijkt ze erop, dan krijg je ze niet te zien. Je blijft wel zelf verantwoordelijk voor wat je in je project zet (zie 7.1).
```

## 7.2 Privacy: wat een agent te zien krijgt

### Persoonsgegevens

**Persoonsgegevens** zijn alle gegevens over een persoon die je kan herkennen. Een naam, een e-mailadres en een gsm-nummer zijn persoonsgegevens. Een geboortejaar alleen zegt weinig, maar samen met een naam wel.

Sommige persoonsgegevens zijn extra gevoelig: informatie over iemands gezondheid, een handicap, een geloof of een etnische afkomst. Die noemen we **gevoelige gegevens**. In de wet heten ze bijzondere persoonsgegevens. Een allergie is informatie over iemands gezondheid.

### De GDPR

In de Europese Unie beschermt de **GDPR** (General Data Protection Regulation) persoonsgegevens. In het Nederlands heet die wet de AVG: de Algemene Verordening Gegevensbescherming. Ze geldt sinds 25 mei 2018, in alle landen van de Europese Unie.

**Voor wie geldt ze?** Voor elke organisatie die persoonsgegevens **verwerkt**: een bedrijf, een school, een ziekenhuis, maar ook een vereniging zoals de quizclub. Verwerken is alles wat je met gegevens doet: verzamelen, bewaren, gebruiken, doorsturen en verwijderen. Wat je puur privé doet, zoals de contacten in je gsm, valt er niet onder.

**De principes.** De GDPR zegt hoe je met persoonsgegevens omgaat. Voor een developer zijn deze het belangrijkst:

| Principe | Wat het betekent | In het scorebord |
| --- | --- | --- |
| **Doelbinding** | Je gebruikt gegevens alleen voor het doel waarvoor je ze verzamelde. | De e-mailadressen zijn er om de resultaten te sturen. Niet voor reclame van een sponsor. |
| **Dataminimalisatie** | Je verzamelt en gebruikt alleen de gegevens die je echt nodig hebt. | Het scorebord heeft voornamen en scores nodig, geen e-mailadressen. |
| Opslagbeperking | Je bewaart gegevens niet langer dan nodig. | De inschrijvingen van een oude quizavond hoeven niet jaren bewaard te blijven. |
| Juistheid | De gegevens kloppen, en je verbetert ze als ze fout zijn. | Een fout in de scores pas je aan. |
| Beveiliging | Je beschermt de gegevens, zodat niemand ze ziet die ze niet mag zien. | De inschrijvingen komen niet in een public repository, en niet in een AI-tool zonder afspraken. |
| Transparantie | Mensen weten wat je met hun gegevens doet. | De leden weten waarvoor de club hun e-mailadres vraagt. |

**Een reden om gegevens te verwerken.** Een organisatie mag persoonsgegevens alleen verwerken als ze daar een reden voor heeft die de wet erkent. De GDPR noemt er zes. De bekendste: de persoon gaf **toestemming**, of de gegevens zijn nodig voor een overeenkomst, zoals een inschrijving. Toestemming moet vrij gegeven zijn, voor een duidelijk doel, en je kan ze altijd weer intrekken.

**Gevoelige gegevens.** Die mag een organisatie in principe niet verwerken. Er zijn uitzonderingen, bijvoorbeeld als de persoon er uitdrukkelijk toestemming voor gaf. De quizclub vraagt naar allergieën om de juiste snacks te bestellen. Daarvoor heeft ze de uitdrukkelijke toestemming van de leden nodig. En die gegevens blijven bij de organisator, niet in het scorebord.

**De rechten van mensen.** Iedereen heeft rechten over de eigen gegevens. Je mag een organisatie vragen welke gegevens ze over jou heeft (inzage). Je mag fouten laten verbeteren, en in veel gevallen je gegevens laten verwijderen. Je mag ook bezwaar maken tegen wat een organisatie met je gegevens doet. Fatima wil bijvoorbeeld niet dat haar achternaam online komt. Met die wens houdt de club rekening.

**Een datalek.** Komen persoonsgegevens bij iemand die ze niet mag zien, dan heet dat een **datalek**. Een e-mailadres in een public repository is al een datalek. Is er een risico voor de mensen, dan meldt de organisatie het bij de toezichthouder, binnen 72 uur nadat ze het datalek ontdekte. In België is dat de Gegevensbeschermingsautoriteit (GBA), in Nederland de Autoriteit Persoonsgegevens. Een organisatie die de regels niet volgt, kan een boete krijgen, voor grote bedrijven tot miljoenen euro.

**Wat betekent dit als je met een agent werkt?** Stuur je persoonsgegevens naar een AI-tool, dan verwerkt die dienst ze. Een organisatie moet dan zeker zijn dat dat mag: voor welk doel, met welke afspraken met die dienst, en waar de gegevens terechtkomen. Een bedrijf legt die afspraken vast in een contract met de dienst, een **verwerkersovereenkomst**. Met jouw eigen account van een AI-tool heeft je stagebedrijf zo'n contract niet. Daarom zegt een AI-beleid welke tools je mag gebruiken, en welke gegevens nooit naar een AI-tool gaan (zie [7.3](#7_3)).

Je bent als developer niet de organisatie. Maar jij bent wel degene die de gegevens in een bestand, een prompt of een repository zet.

### Wat een agent leest

Je opent de map van het scorebord en vraagt:

```text
Waarom is de toren van Lars groen?
```

Je noemt geen enkel bestand. De agent zoekt zelf wat hij nodig heeft. Hij heeft de scores van Lars nodig, uit `data.js`, en de regel voor geslaagd, uit `stats.js`. In de chat zie je wat hij deed. Zijn antwoord klopt: Lars heeft 10 + 10 = 20 punten, en een speler is geslaagd vanaf 20.

Hoe hij `data.js` leest, verschilt. Soms leest hij het hele bestand. Soms zoekt hij naar het woord `Lars`, en leest hij alleen die regel en de regels eromheen. Leest hij het hele bestand, dan gaan alle acht e-mailadressen naar het model, ook al vroeg je alleen naar Lars. Welke van de twee hij doet, weet je vooraf niet.

Dat is het verschil met een chatvenster waarin je zelf iets plakt. Een agent leest de bestanden in de map die je opende (zie [1.3](./module-1.md#1_3)). Ook het bestand dat open staat in je editor kan mee in de context gaan. Wat in de context komt, gaat met je prompt naar de servers van de agent harness en het model.

Wat er daar mee gebeurt, hangt af van je plan. Een voorbeeld: GitHub mag sinds 24 april 2026 de gegevens van Copilot Free en van de betaalde plannen voor één persoon, zoals Copilot Pro, gebruiken om modellen te trainen: je prompts, de code die het model te zien krijgt en de antwoorden. Je kan dat uitzetten op [github.com/settings/copilot](https://github.com/settings/copilot), met de instelling **Allow GitHub to use my data for AI model training**. Volgens een [FAQ van GitHub](https://github.com/orgs/community/discussions/188488) geldt dit niet voor Copilot Student (nagekeken op 3 december 2026). Zulke regels veranderen. Kijk daarom zelf wat er bij jouw plan staat.

Ook als je plan je gegevens niet gebruikt om te trainen, verlaten ze je computer. Daarom geldt deze regel: wat een agent niet mag zien, hoort niet in de map die je opent.

Twee dingen helpen daar niet bij:

- **`.gitignore`**. Dat bestand zegt welke bestanden Git overslaat (zie [3.6](./module-3.md#3_6)). Het is er voor Git, niet voor de agent harness. Sommige agent harnesses slaan zulke bestanden over bij het zoeken, maar dat is geen garantie dat de agent ze niet leest.
- **"Lees data.js niet" in je prompt.** Een agent volgt dat meestal, maar het blijft een verzoek. Wat in de map staat, kan hij lezen.

Draaien het model en de agent harness allebei op je eigen computer, dan gaat er niets naar een server (zie [1.5](./module-1.md#1_5)). Maar de meeste agent harnesses werken met een model op een server, ook die van deze cursus.

### Ook code kan vertrouwelijk zijn

Niet alleen persoonsgegevens gaan naar een server. Ook de code zelf gaat mee, en elk ander bestand dat de agent leest. Voor het scorebord is dat geen probleem: de quizclub wil de code toch delen.

Op een stage of in een job is dat anders. De code is dan van het bedrijf, of van een klant van het bedrijf. Vaak is ze **vertrouwelijk**: ze mag niet bij anderen terechtkomen. Dat geldt ook voor andere bestanden, zoals een ontwerp of een document van de klant. Dat staat vaak in het contract met de klant, en in je eigen contract of stageovereenkomst.

Open je zo'n project met een AI-tool die het bedrijf niet toelaat, dan stuur je code van het bedrijf of van de klant naar een andere partij: de dienst achter de agent harness en het model. Daarmee kan het bedrijf zijn afspraken met de klant breken. Dat geldt ook als er geen persoonsgegevens in het project staan. Eén bestand uit de map halen helpt hier niet: het hele project mag dan niet naar die tool.

Daarom laten veel bedrijven AI toe, maar alleen op de manier die ze zelf kozen. Drie voorbeelden:

- Een account van het bedrijf, met een contract waarin staat wat de dienst met de code mag doen. Er staat bijvoorbeeld in dat de dienst er geen modellen mee traint.
- Een model bij een cloudprovider (een bedrijf dat servers verhuurt), zoals Microsoft Azure. Het bedrijf heeft een contract met die provider, en kiest zelf waar de servers staan, bijvoorbeeld in een datacenter (een gebouw vol servers) in Europa.
- Een model op servers van het bedrijf zelf. Dat heet **on-premise** (in eigen huis). Dan hoeft de code het bedrijf niet te verlaten.

Met je eigen account gelden die afspraken niet, ook niet als het dezelfde tool is. Welke tool en welk account je mag gebruiken, staat in het AI-beleid (zie [7.3](#7_3)).

### data.js: welke gegevens heeft het scorebord nodig?

Het scorebord toont voornamen en scores. De e-mailadressen gebruikt het nergens: ze staan erin om na de quizavond de resultaten te sturen. Dat is een andere taak. Volgens het principe van dataminimalisatie horen ze dus niet in het scorebord.

```js
// Voor: met e-mailadres
{ name: 'Lars', email: 'lars.desmet@example.com', rounds: [10, 10] },

// Na: alleen wat het scorebord nodig heeft
{ name: 'Lars', rounds: [10, 10] },
```

Fragment: één speler uit `data.js`.

De lijst met e-mailadressen bewaart de organisator zelf, buiten het project. Na de wijziging controleer je dat niets anders veranderde: `node test.js` toont geen `FOUT`, en `node check.js` geeft dezelfde uitvoer als ervoor.

De voornamen blijven. Het scorebord heeft ze nodig, en het AI-beleid van de club laat ze toe (zie [7.3](#7_3)). Of de voornamen online mogen als het project gedeeld wordt, beslist de quizclub, met de spelers.

### Anonimiseren

Soms heb je echte gegevens nodig om een probleem te tonen. Een fout verschijnt bijvoorbeeld alleen bij één speler. Dan kan je **anonimiseren**: je vervangt de echte gegevens door verzonnen gegevens met dezelfde vorm.

| Echt | Verzonnen |
| --- | --- |
| `Lars` | `Speler A` |
| `lars.desmet@example.com` | `speler.a@example.com` |
| `0499 00 00 04` | `0400 00 00 00` |

De vorm blijft: een naam, een e-mailadres, een nummer. Daar heeft het model genoeg aan om het probleem te zien. Het domein `example.com` is gereserveerd voor voorbeelden: er hoort geen echte persoon bij. Daarom gebruikt ook het scorebord het, voor zijn verzonnen adressen.

Laat ook weg wat niet nodig is voor het probleem. Een opmerking zoals "Kobe had migraine" helpt een model niet om een fout in de scores te vinden. Het is wel een gevoelig gegeven.

Voor tests gebruik je altijd verzonnen gegevens. Het scorebord doet dat al: de tests in `test.js` gebruiken de verzonnen spelers Mila, Sem, Lina en Ana, niet de spelers uit `data.js` (zie [6.2](./module-6.md#6_2) en [6.3](./module-6.md#6_3)).

Wachtwoorden en API keys horen ook niet in je code of in een prompt. Dat zag je in [3.6](./module-3.md#3_6).

::: warning
**Let op:** een agent leest wat in de map staat, ook als je er niet naar vraagt. Zet gegevens van anderen niet in de map die je opent. Heb je echte gegevens nodig, anonimiseer ze dan.
:::

### Test jezelf 7.2 – Privacy {#test-jezelf-7-2-privacy-en-beveiliging}

```text
Sectie: 7.2
Type: meerkeuze
Vraag: Je opent de map van het scorebord en vraagt aan een agent: "Waarom is de toren van Lars groen?" data.js bevat de e-mailadressen van alle spelers. Welke gegevens kan het model te zien krijgen? Kies één antwoord.
Opties:
  A. Alleen je vraag, want je noemde geen bestand.
  B. Alleen de gegevens van Lars, want je vroeg naar Lars.
  C. Alles wat de agent leest, dus misschien alle e-mailadressen.
  D. Niets, want de agent werkt op je eigen computer.
Juist: C
Feedback A: Een agent zoekt zelf de bestanden die hij nodig heeft, ook als je ze niet noemt (zie 7.2).
Feedback B: De agent kan het hele bestand data.js lezen, niet alleen de regel van Lars. Vooraf weet je niet wat hij doet (zie 7.2).
Feedback C: Juist. Wat de agent leest, komt in zijn context en gaat naar het model (zie 7.2).
Feedback D: De agent harness draait op je computer, maar het model meestal op een server. Wat de agent leest, gaat daarheen (zie 7.2).

Sectie: 7.2
Type: categoriseren
Vraag: Wat voor gegevens zijn dit?
Indeling:
  Het e-mailadres van een speler → gewone persoonsgegevens
  Het gsm-nummer van een speler → gewone persoonsgegevens
  De notenallergie van een speler → gevoelige gegevens
  De regel dat je geslaagd bent vanaf 20 punten → geen persoonsgegevens
  De verzonnen testspeler Mila in test.js → geen persoonsgegevens
Feedback: Persoonsgegevens gaan over een persoon die je kan herkennen. Informatie over iemands gezondheid is extra gevoelig. Regels en verzonnen testdata gaan over niemand (zie 7.2).

Sectie: 7.2
Type: categoriseren
Vraag: Welk principe van de GDPR schendt de quizclub hier?
Indeling:
  De club stuurt reclame van een sponsor naar de e-mailadressen van de inschrijvingen. → doelbinding
  Het scorebord bevat de gsm-nummers van de spelers, maar toont ze nergens. → dataminimalisatie
  De inschrijvingen van 2019 staan nog altijd op de laptop van de organisator. → opslagbeperking
  inschrijvingen.csv staat in een public repository op GitHub. → beveiliging
Feedback: Gegevens gebruik je alleen voor het doel waarvoor je ze kreeg, je houdt alleen bij wat nodig is, niet langer dan nodig, en je beschermt ze (zie 7.2).

Sectie: 7.2
Type: meerkeuze
Vraag: Je loopt stage. Je wil een fout laten oplossen in een bestand met namen en adressen van klanten. Je gebruikt een AI-tool met je eigen account. Waarom is dat een probleem volgens de GDPR? Kies één antwoord.
Opties:
  A. Het is geen probleem: de agent helpt het bedrijf.
  B. De AI-tool verwerkt dan gegevens van klanten, zonder afspraken tussen het bedrijf en die dienst.
  C. Het is alleen een probleem als de AI-tool een fout maakt.
  D. Het is alleen een probleem als de klanten het merken.
Juist: B
Feedback A: Ook als het helpt, gaan de gegevens naar een externe dienst. Daar zijn afspraken voor nodig (zie 7.2).
Feedback B: Juist. Een bedrijf legt zulke afspraken vast in een verwerkersovereenkomst. Met jouw eigen account is die er niet (zie 7.2).
Feedback C: Het probleem is dat de gegevens naar de dienst gaan, wat de tool er ook mee doet (zie 7.2).
Feedback D: De regels gelden altijd, of iemand het merkt of niet (zie 7.2).

Sectie: 7.2
Type: meerkeuze
Vraag: Je loopt stage. Je werkt aan de code van een klant. Er staan geen persoonsgegevens in het project. Het bedrijf laat alleen zijn eigen account van een AI-tool toe. Je opent het project toch met je eigen account van een andere AI-tool. Wat is het probleem? Kies één antwoord.
Opties:
  A. Er is geen probleem: er staan geen persoonsgegevens in het project.
  B. De code van de klant gaat naar een dienst waarmee het bedrijf geen afspraken heeft.
  C. Het is alleen een probleem als die tool slechtere code schrijft.
  D. Het is alleen een probleem als je de code daarna op GitHub zet.
Juist: B
Feedback A: Ook code kan vertrouwelijk zijn. Ze is van de klant, en ze gaat naar een andere partij (zie 7.2).
Feedback B: Juist. Bij het account van het bedrijf horen afspraken over wat de dienst met de code doet. Bij jouw account niet (zie 7.2).
Feedback C: Het gaat niet om de kwaliteit van het antwoord, maar om waar de code terechtkomt (zie 7.2).
Feedback D: De code verlaat het bedrijf al op het moment dat de agent ze leest (zie 7.2).

Sectie: 7.2
Type: meerkeuze
Vraag: data.js bevat het e-mailadres van elke speler. Het scorebord gebruikt die adressen nergens. Wat doe je volgens het principe van dataminimalisatie? Kies één antwoord.
Opties:
  A. De adressen laten staan, maar de agent vragen om data.js niet te lezen.
  B. De adressen uit data.js halen. De organisator bewaart ze zelf, buiten het project.
  C. data.js in de .gitignore zetten.
  D. De adressen versleutelen in data.js.
Juist: B
Feedback A: Een verzoek in je prompt is geen garantie. Wat in de map staat, kan de agent lezen (zie 7.2).
Feedback B: Juist. Gegevens die het scorebord niet nodig heeft, horen er niet in (zie 7.2).
Feedback C: Dan mist het project zijn scores in Git, en de agent kan het bestand nog altijd lezen (zie 7.2).
Feedback D: Het scorebord heeft de adressen niet nodig. Dan haal je ze weg, in plaats van ze te bewaren (zie 7.2).

Sectie: 7.2
Type: meerkeuze
Vraag: Je loopt stage in een webwinkel. Een fout verschijnt alleen bij de bestelling van één klant. Je wil een agent helpen de fout te vinden. Wat geef je hem? Kies één antwoord.
Opties:
  A. De echte bestelling, met naam, adres en e-mailadres van de klant.
  B. De bestelling met een verzonnen naam, maar het echte adres en e-mailadres.
  C. De bestelling met verzonnen gegevens in dezelfde vorm, en dezelfde producten en bedragen.
  D. Alleen de zin "er is een fout bij één klant".
Juist: C
Feedback A: Dat zijn persoonsgegevens van een klant. Die stuur je niet naar een agent harness (zie 7.2).
Feedback B: Een adres en een e-mailadres zijn ook persoonsgegevens. Vervang alle gegevens over de klant (zie 7.2).
Feedback C: Juist. De vorm en de bedragen blijven, dus het model kan het probleem nog zien. De klant is niet te herkennen (zie 7.2).
Feedback D: Daarmee kan het model de fout niet vinden. Anonimiseren is beter (zie 7.2).

Sectie: 7.2
Type: juist/fout
Vraag: Een bestand dat in de .gitignore staat, wordt nooit gelezen door een agent.
Juist: fout
Feedback: .gitignore is er voor Git. Reken er niet op dat een agent harness een bestand daardoor overslaat (zie 7.2).
```

## 7.3 Het AI-beleid van je organisatie

Een school, een stagebedrijf, een werkgever of een club heeft vaak regels voor het gebruik van AI. Zo'n set regels heet een **AI-beleid**. Meestal staat erin:

- welke tools je mag gebruiken, en met welk account;
- welke gegevens en welke code nooit naar een AI-tool mogen;
- hoe je controleert wat een agent maakt;
- hoe je vermeldt wat met AI gemaakt is.

Een bedrijf in de zorg of een bank heeft vaak strenge regels, omdat het met gevoelige gegevens werkt. Een ander bedrijf laat veel toe, maar alleen met de tools die het zelf betaalt en instelde. Zo blijven de gegevens en de vertrouwelijke code bij een dienst waarmee het bedrijf afspraken heeft (zie [7.2](#7_2)).

### Het AI-beleid van de quizclub

De quizclub schreef zijn regels in `AI-BELEID.md`:

```markdown
1. Je mag GitHub Copilot gebruiken voor het scorebord: de code en de
   teksten.
2. Gegevens van leden gaan nooit naar een AI-tool. Gegevens van leden
   zijn achternamen, e-mailadressen, gsm-nummers en alles wat een lid
   over zichzelf vertelt. De voornamen en de scores op het scorebord
   mogen wel. Test met verzonnen gegevens.
3. Code van een agent zet je pas in het project als node test.js en
   node check.js nog werken.
4. Code van anderen neem je alleen over als de licentie het toelaat.
   Je laat de licentietekst in het bestand staan.
5. Vermeld in README.md, onder "AI-gebruik", welke delen met AI gemaakt
   zijn en hoe je ze controleerde.
6. Wil je een andere tool gebruiken, vraag het dan eerst aan het bestuur.
7. Twijfel je, vraag het dan aan het bestuur: bestuur@quizclub.example.
```

Fragment: de regels uit `AI-BELEID.md`, zonder de inleiding.

### Een beleid toepassen

Een beleid toepassen is meer dan de regels lezen. Je kijkt naar wat je wil doen, en zoekt welke regels erover gaan. Twee voorbeelden:

**Je wil Copilot vragen waarom de toren van Kobe rood is, in de map van het scorebord.** Regel 1 laat Copilot toe, en de voornaam en de scores van Kobe mogen naar Copilot (regel 2). Maar de agent kan heel `data.js` lezen, en daarin staan nu ook de e-mailadressen van leden. Dat botst met regel 2. Je kan het dus niet zomaar doen. Eerst haal je de e-mailadressen en de andere gegevens van leden uit de map, of je werkt in een kopie met verzonnen gegevens.

**Je wil in Copilot een ander model kiezen.** Is een ander model "een andere tool" uit regel 6? Het beleid zegt het niet. Dan geldt regel 7: je vraagt het aan het bestuur.

Een beleid zegt nooit alles. Waar het niets zegt, raad je niet, en je kiest ook niet het antwoord dat jou het beste uitkomt. Je vraagt het aan wie het beleid maakte: het bestuur, je stagebegeleider, je teamlead of je docent. Hun antwoord schrijf je op, zodat je het later nog weet en kan tonen.

### Op school

Ook je opleiding en elk vak hebben regels voor AI. Lees ze bij het begin van elk vak, en vraag het aan je docent als iets niet duidelijk is. Een voorbeeld uit deze cursus: bij elke oefening schrijf je welke agent harness en welk model je gebruikte.

### Test jezelf 7.3 – Het AI-beleid van je organisatie {#test-jezelf-7-3-richtlijnen-van-je-organisatie}

```text
Sectie: 7.3
Type: categoriseren
Vraag: Wat zegt het AI-beleid van de quizclub over deze situatie?
Indeling:
  Je laat Copilot een test schrijven met de verzonnen speler Mila, in een map zonder gegevens van leden. → mag
  Je plakt inschrijvingen.csv in een chat om de kolommen te laten uitleggen. → mag niet
  Je zet een function van een agent in het project zonder node test.js uit te voeren. → mag niet
  Je wil een andere agent harness dan Copilot gebruiken. → eerst vragen
Feedback: Copilot met verzonnen gegevens mag (regel 1 en 2). Gegevens van leden gaan nooit naar een AI-tool (regel 2). Code van een agent controleer je eerst (regel 3). Een andere tool vraag je eerst aan het bestuur (regel 6) (zie 7.3).

Sectie: 7.3
Type: meerkeuze
Vraag: Je loopt stage. Het AI-beleid van het bedrijf zegt niets over het gebruik van een agent op de code van een klant. Wat doe je? Kies één antwoord.
Opties:
  A. De agent gebruiken: wat niet verboden is, mag.
  B. Het eerst vragen aan je stagebegeleider, en het antwoord opschrijven.
  C. De agent gebruiken, maar de output niet bewaren.
  D. Een agent laten uitzoeken of het mag.
Juist: B
Feedback A: Waar een beleid niets zegt, raad je niet. Je vraagt het aan wie het beleid maakte (zie 7.3).
Feedback B: Juist. Zo weet je het zeker, en je kan het later nog nakijken (zie 7.3).
Feedback C: Het probleem is wat de agent leest en doorstuurt, niet wat je bewaart (zie 7.3).
Feedback D: Een agent kent het beleid van je stagebedrijf niet beter dan jij. Je vraagt het aan je stagebegeleider (zie 7.3).

Sectie: 7.3
Type: juist/fout
Vraag: Het AI-beleid van de quizclub laat GitHub Copilot toe. Dus mag je Copilot gebruiken in elke map van het project, wat er ook in staat.
Juist: fout
Feedback: Regel 1 laat Copilot toe, maar regel 2 zegt dat gegevens van leden nooit naar een AI-tool gaan. Staan die in de map, dan kan de agent ze lezen (zie 7.3).
```

## 7.4 AI-gebruik vermelden

Gebruikte je AI voor een deel van je werk, dan zeg je dat, op school en op het werk. Een goede vermelding zegt:

- welke agent harness en welk model je gebruikte, als je dat weet;
- waarvoor: code schrijven, tests, een tekst, uitleg;
- wat je controleerde, en hoe;
- wat je niet controleerde.

Het laatste punt is het belangrijkste. "Gemaakt met AI en getest" zegt weinig. "In de browser bekeken, geen test geschreven" zegt een reviewer precies waar hij moet kijken.

### Waarom je het vermeldt

Een collega die je code reviewt, weet dan welke delen extra aandacht nodig hebben. Een docent weet wat jij zelf deed. En jij kan later uitleggen wat je deed en waarom. Een vermelding is informatie voor de volgende lezer.

### In README.md

Een project kan een vaste plaats hebben voor AI-gebruik, bijvoorbeeld een sectie in `README.md`. Zo kan zo'n sectie eruitzien:

```markdown
## AI-gebruik

- `panel.js`: de functions `getPanelLines` en `getPlayerLines` zijn
  geschreven door een agent (GitHub Copilot, model Auto). Nagekeken met
  node check.js: de tekst van het paneel is dezelfde als ervoor.
  Alleen getPanelLines heeft een test in test.js. Voor getPlayerLines
  is er geen test.
```

### In een commit message

In een commit message leg je uit wat er veranderde en waarom (zie [6.5](./module-6.md#6_5)). Maakte een agent een deel van de wijziging, zet dat er dan bij, met wat je controleerde. De commit messages van het scorebord zijn in het Engels:

```text
Fix getMedal: gold from 35 points

The rules in README.md say gold from 35 points. The code gave gold
above 35. The comparison is now >=.

AI: fix suggested by GitHub Copilot. Checked with node test.js and
with the rules in README.md.
```

### Een vermelding laten schrijven

Een agent schrijft zo'n vermelding snel, bijvoorbeeld uit een werklog of uit de wijzigingen in de code. Controleer dan elke zin. Een model schrijft makkelijk wat in zo'n tekst vaak staat (zie [1.5](./module-1.md#1_5)), zoals "alles getest", ook als dat niet in je werklog staat. Wat je niet deed, mag er niet in staan.

### Op school

Op school vermeld je AI-gebruik zoals je opleiding en het vak het vragen. Vraagt een opdracht niets specifieks, dan gebruik je dezelfde punten als hierboven. Een voorbeeld bij een opdracht:

```text
AI-gebruik: ik gebruikte GitHub Copilot (model Auto) om de function
countPassed uit te leggen, en om een eerste versie van de test te
schrijven. De test heb ik zelf aangepast en uitgevoerd. De antwoorden
op vraag 2 en 3 schreef ik zelf, zonder AI.
```

Lever geen werk van een model in als je eigen werk, en verberg niet dat je AI gebruikte.

### Test jezelf 7.4 – AI-gebruik vermelden {#test-jezelf-7-4-bronvermelding-en-transparantie}

```text
Sectie: 7.4
Type: meerdere antwoorden
Vraag: Wat hoort in een goede vermelding van AI-gebruik? Kies drie antwoorden.
Opties:
  A. Welke agent harness en welk model je gebruikte.
  B. Wat je controleerde, en wat niet.
  C. Waarvoor je AI gebruikte.
  D. De volledige tekst van al je prompts.
Juist: A, B, C
Feedback A: Juist. De lezer weet dan met welk hulpmiddel het gemaakt is (zie 7.4).
Feedback B: Juist. Dat is het belangrijkste punt: een reviewer weet dan waar hij moet kijken (zie 7.4).
Feedback C: Juist. Code, tests en een tekst zijn heel verschillende bijdragen (zie 7.4).
Feedback D: Dat is niet nodig. De lezer wil weten welk deel met AI gemaakt is, en wat je controleerde (zie 7.4).

Sectie: 7.4
Type: meerkeuze
Vraag: Welke zin in een sectie AI-gebruik helpt een reviewer het meest? Kies één antwoord.
Opties:
  A. Gemaakt met AI en getest.
  B. panel.js: getPlayerLines is geschreven door GitHub Copilot. Nagekeken met node check.js, er is geen test voor.
  C. Voor dit project is moderne AI-technologie gebruikt.
  D. AI werd verantwoord ingezet.
Juist: B
Feedback A: Welk deel, welke tool, en hoe getest? Dat zegt deze zin niet (zie 7.4).
Feedback B: Juist. De reviewer weet welk deel, met welke tool, en wat er niet gecontroleerd is (zie 7.4).
Feedback C: Deze zin zegt niet welk deel met AI gemaakt is, en ook niet wat gecontroleerd is (zie 7.4).
Feedback D: Dat is een oordeel, geen informatie. De reviewer weet nog altijd niet waar hij moet kijken (zie 7.4).

Sectie: 7.4
Type: meerkeuze
Vraag: Een agent schrijft een sectie AI-gebruik uit je werklog. Er staat "alle code is getest". In je werklog staat dat je de nieuwe kleur van de diamant alleen in de browser bekeek. Wat doe je? Kies één antwoord.
Opties:
  A. Laten staan: de tests slaagden toch.
  B. De zin aanpassen: de kleur van de diamant is in de browser bekeken, er is geen test voor.
  C. De hele sectie weglaten.
  D. Een nieuwe sectie laten schrijven tot de zin weg is.
Juist: B
Feedback A: De tests controleren de berekeningen, niet de kleur van de diamant. De zin klopt dus niet (zie 7.4).
Feedback B: Juist. Wat je niet deed, mag er niet in staan (zie 7.4).
Feedback C: Dan weet de reviewer niets. Je past de zin aan die niet klopt (zie 7.4).
Feedback D: Je weet zelf wat er klopt. Pas de zin aan, dat is sneller en zeker (zie 7.4).

Sectie: 7.4
Type: meerkeuze
Vraag: Je levert een schoolopdracht in. Copilot legde een function uit en schreef een eerste versie van een test. De rest deed je zelf. De opdracht zegt niets over AI. Wat doe je? Kies één antwoord.
Opties:
  A. Niets vermelden: de opdracht vraagt het niet.
  B. Kort vermelden welke tool je gebruikte, waarvoor, en wat je zelf deed en controleerde.
  C. Schrijven "met hulp van AI", zonder meer.
  D. De test herschrijven, zodat je niets hoeft te vermelden.
Juist: B
Feedback A: Je docent wil weten wat jij zelf deed. Zegt de opdracht niets, gebruik dan de punten van een goede vermelding (zie 7.4).
Feedback B: Juist. Zo weet je docent welk deel van jou is, en je kan het later uitleggen (zie 7.4).
Feedback C: Dat zegt niet welk deel met AI gemaakt is, en ook niet wat je controleerde (zie 7.4).
Feedback D: Dan verberg je dat je AI gebruikte. Vermeld het (zie 7.4).
```

## 7.5 Een project nakijken voor je het deelt

Een project op GitHub zetten is publiceren. Staat een repository op public, dan kan iedereen de code lezen en kopiëren. En wat in een commit zat, blijft in de geschiedenis van Git staan, ook als je het later weghaalt (zie [3.6](./module-3.md#3_6)). Daarom kijk je een project na voor je het deelt, niet erna.

### Een checklist

| Punt | Wat je nagaat |
| --- | --- |
| Licenties | Heeft het project een `LICENSE`? Mag je de code van anderen delen, en staat hun licentietekst erbij? |
| Persoonsgegevens | Staan er gegevens van echte mensen in de bestanden? Heeft het project ze nodig? |
| Geheimen | Staan er wachtwoorden of API keys in de bestanden (zie [3.6](./module-3.md#3_6))? |
| Veilige code | Komt tekst van anderen op de pagina, zoals namen? Gebeurt dat met `textContent`? |
| AI-gebruik | Staat in `README.md` wat met AI gemaakt is, en hoe het gecontroleerd is? |
| Werkt het nog | Tonen `node test.js` en `node check.js` hetzelfde als ervoor? |

### Veilige code: tekst van anderen op de pagina

Code die werkt, is niet altijd veilig. Een voorbeeld uit het scorebord. Het paneel toont de namen van de spelers. `main.js` zet elke regel zo op de pagina:

```js
item.textContent = line;
```

Fragment: uit de function `fillList` in `main.js`.

Stel dat je een agent vraagt om de naam van de winnaar in het vet te zetten. Een agent maakt daar vaak dit van:

```js
item.innerHTML = '<b>' + line + '</b>';
```

Fragment: een mogelijke wijziging van een agent.

Het werkt: de naam staat in het vet. Maar er is een verschil:

- **`textContent`** zet de tekst op de pagina zoals hij is. Staat er `<i>` in een naam, dan zie je de tekens `<i>` op het scherm.
- **`innerHTML`** leest de tekst als HTML. Staat er `<i>` in een naam, dan maakt de browser er schuine letters van.

De namen komen van de leden: wat zij op het inschrijfformulier typten. Typt iemand HTML in zijn naam, dan verandert hij met `innerHTML` de pagina. HTML kan ook JavaScript bevatten, bijvoorbeeld in een attribuut van een afbeelding. Dan voert de browser die code uit, bij iedereen die het scorebord opent. Tekst van een gebruiker die als code uitgevoerd wordt, heet **injection**. Bij een webpagina heet het ook cross-site scripting, kort XSS.

`node test.js` en `node check.js` merken dit niet. Ze controleren de tekst van het paneel, niet hoe die op de pagina komt. Regel 3 van het AI-beleid vraagt alleen dat `node test.js` en `node check.js` nog werken. Dat vangt dit dus niet op. Daarom kijk je zelf na wat een agent veranderde.

Zo doe je het veilig:

- Tekst van anderen zet je op de pagina met `textContent`.
- Wil je opmaak, zoals vet, maak dan een element en zet de tekst erin met `textContent`:

```js
const bold = document.createElement('b');
bold.textContent = line;
item.appendChild(bold);
```

Fragment: de naam in het vet, zonder `innerHTML`.

- Zie je in de wijziging van een agent `innerHTML` met tekst van anderen? Vraag dan om `textContent`.

Hetzelfde probleem bestaat bij een database. Plak je tekst van een gebruiker in een SQL-query, dan kan die gebruiker de query veranderen. Dat heet SQL injection. Werk je later met een database, dan gebruik je daarom een query met parameters.

### Een agent het project laten nakijken

Een agent kan alle bestanden van het project in één keer nalopen. Geef hem de checklist, en vraag om een antwoord dat je kan controleren:

```text
Ik wil dit project delen op GitHub. Kijk het na op deze punten:
licenties, persoonsgegevens, geheimen, en een vermelding van
AI-gebruik in README.md. Geef per probleem het bestand en de regel.
Verander nog niets.
```

Elk zinsdeel heeft een reden:

- "op deze punten": de agent weet waar hij naar zoekt.
- "per probleem het bestand en de regel": zo kan je elk punt nakijken.
- "Verander nog niets": eerst wil je weten wat er is. Wat ermee gebeurt, beslis je daarna.

Denk aan 7.2: om persoonsgegevens te vinden, leest de agent ze. Laat een agent dus alleen zoeken als die gegevens naar je agent harness mogen, bijvoorbeeld omdat ze verzonnen zijn. In het scorebord is dat zo. Zijn de gegevens echt, en zegt je AI-beleid dat ze niet naar een AI-tool mogen, dan zoek je zelf. Met de zoekfunctie van je editor vind je bijvoorbeeld alle e-mailadressen: zoek naar `@`. Die zoekfunctie stuurt niets naar een model.

### Het antwoord nakijken

Een agent vindt veel, en snel. Maar zijn antwoord kan twee soorten fouten bevatten.

**Een vals alarm.** De agent meldt iets dat geen probleem is. Hij noemt bijvoorbeeld de namen Mila, Sem en Lina in `test.js` persoonsgegevens. Maar dat zijn verzonnen testspelers. Ze gaan over niemand.

**Iets dat ontbreekt.** De agent kijkt meestal alleen naar de bestanden zoals ze nu zijn, niet naar wat vroeger in een commit zat. Stonden de e-mailadressen ooit in een commit, dan staan ze in de geschiedenis van Git, ook als ze nu uit `data.js` weg zijn.

Kijk daarom elk punt na: open het bestand en de regel die de agent noemt. Kijk ook zelf in de bestanden die hij niet noemt. Voer `node test.js` en `node check.js` uit, of laat de agent ze uitvoeren en lees de uitvoer zelf.

### Zelf aanpassen of aan de eigenaar vragen

Niet alles wat je vindt, los je zelf op.

- **Wat duidelijk fout is, pas je aan.** Gegevens van leden die het scorebord niet nodig heeft, haal je uit het project.
- **Waar een keuze nodig is, beslist de eigenaar.** Welke licentie het project krijgt, en of de voornamen van de spelers online mogen, beslist de quizclub. Jij schrijft die vragen op, met de mogelijkheden en met wat jij zou aanraden.

Pas als alle punten in orde zijn en de eigenaar zijn keuzes maakte, deel je het project.

### Test jezelf 7.5 – Een project nakijken {#test-jezelf-7-5-een-project-nakijken}

```text
Sectie: 7.5
Type: meerkeuze
Vraag: Waarom kijk je een project na voor je het op een public repository zet, en niet erna? Kies één antwoord.
Opties:
  A. Omdat GitHub een project met fouten weigert.
  B. Omdat wat in een commit zat in de geschiedenis van Git blijft staan, ook als je het later weghaalt.
  C. Omdat een agent een project niet meer kan nakijken nadat het gedeeld is.
  D. Omdat je een public repository niet meer kan aanpassen.
Juist: B
Feedback A: GitHub controleert je project niet op licenties of persoonsgegevens (zie 7.5).
Feedback B: Juist. Op een public repository kan iedereen die geschiedenis lezen (zie 7.5).
Feedback C: Een agent kan elk project nakijken. Het probleem is dat de gegevens dan al gedeeld zijn (zie 7.5).
Feedback D: Je kan een repository altijd aanpassen. Maar wat in de geschiedenis staat, blijft daar (zie 7.5).

Sectie: 7.5
Type: categoriseren
Vraag: Een agent kijkt het scorebord na. Hoe beoordeel je elk punt uit zijn antwoord?
Indeling:
  De verzonnen testspelers Mila, Sem en Lina in test.js zijn persoonsgegevens. → vals alarm
  data.js bevat het e-mailadres van elke speler. → terecht
  easing.js heeft een GPL-licentie, en het project heeft geen LICENSE. → terecht
  Niets over de geschiedenis van Git: daar kunnen nog oude e-mailadressen staan. → ontbreekt in het antwoord
Feedback: Open elk bestand en elke regel die de agent noemt. En denk aan wat hij meestal niet bekijkt, zoals de geschiedenis van Git (zie 7.5).

Sectie: 7.5
Type: meerkeuze
Vraag: Bij het nakijken van het scorebord vind je vier dingen. Welk ervan pas je zelf aan, zonder het eerst aan de quizclub te vragen? Kies één antwoord.
Opties:
  A. Welke licentie het project krijgt.
  B. Of de voornamen van de spelers online mogen.
  C. De e-mailadressen in data.js, die het scorebord nergens gebruikt.
  D. Of easing.js in het project blijft.
Juist: C
Feedback A: Een licentie is een keuze van de eigenaar. Jij schrijft de mogelijkheden op, met je advies (zie 7.5).
Feedback B: Dat beslist de quizclub, met de spelers (zie 7.5).
Feedback C: Juist. Gegevens die het scorebord niet nodig heeft, horen er niet in. Dat is duidelijk fout (zie 7.2 en 7.5).
Feedback D: Dat hangt af van de licentie die de club kiest. Dat beslist de club (zie 7.1 en 7.5).

Sectie: 7.5
Type: meerkeuze
Vraag: Je loopt stage. Je wil weten of er e-mailadressen van klanten in een project staan. Het AI-beleid van het bedrijf zegt dat klantgegevens nooit naar een AI-tool gaan. Hoe zoek je? Kies één antwoord.
Opties:
  A. Je vraagt een agent om alle e-mailadressen te zoeken.
  B. Je zoekt zelf met de zoekfunctie van je editor, bijvoorbeeld naar @.
  C. Je vraagt een agent om te zoeken, maar de adressen niet te tonen.
  D. Je zet de bestanden met klantgegevens eerst in de .gitignore, en vraagt het dan aan een agent.
Juist: B
Feedback A: Om de adressen te vinden, moet de agent ze lezen. Dan gaan ze naar het model (zie 7.5).
Feedback B: Juist. De zoekfunctie van je editor stuurt niets naar een model (zie 7.5).
Feedback C: De agent leest de adressen ook als hij ze niet toont. Ze komen in zijn context (zie 7.2 en 7.5).
Feedback D: De .gitignore is er voor Git. Het is geen garantie dat een agent de bestanden niet leest (zie 7.2).

Sectie: 7.5
Type: meerkeuze
Vraag: Je loopt stage. Op een website van het bedrijf kunnen bezoekers een reactie schrijven. Een agent past de code aan, zodat de naam van de schrijver in het vet staat. De naam komt nu op de pagina met innerHTML in plaats van met textContent. De pagina werkt, en alle tests slagen. Wat is het probleem? Kies één antwoord.
Opties:
  A. Er is geen probleem: de pagina werkt en de tests slagen.
  B. Typt een bezoeker HTML in zijn naam, dan leest de browser die als HTML. Zo kan een bezoeker de pagina veranderen of code laten uitvoeren.
  C. innerHTML is trager dan textContent.
  D. Met innerHTML kan je geen tekst in het vet zetten.
Juist: B
Feedback A: Code die werkt, is niet altijd veilig. De tests controleren de tekst, niet hoe die op de pagina komt (zie 7.5).
Feedback B: Juist. Dat heet injection. Tekst van anderen zet je op de pagina met textContent (zie 7.5).
Feedback C: Het probleem is niet de snelheid, maar dat tekst van een bezoeker als HTML gelezen wordt (zie 7.5).
Feedback D: Dat kan wel, en daarom koos de agent het. Maar zo wordt ook de naam van de bezoeker als HTML gelezen (zie 7.5).
```

## Samenvatting

Nieuwe termen:

- auteursrecht (copyright): de bescherming die een maker vanzelf heeft op zijn of haar code. Het is een vorm van intellectueel eigendom (IP).
- licentie: een tekst die zegt wat je met code mag doen, en onder welke voorwaarden.
- permissieve licentie: een licentie die bijna alles toelaat, zolang de licentietekst blijft staan. Een voorbeeld is MIT.
- copyleft: een licentie die vraagt dat je een programma met die code als geheel onder dezelfde licentie deelt. Een voorbeeld is de GPL.
- persoonsgegevens: gegevens over een persoon die je kan herkennen.
- gevoelige gegevens: persoonsgegevens die extra bescherming nodig hebben, zoals informatie over gezondheid.
- GDPR (AVG): de wet in de Europese Unie die persoonsgegevens beschermt. Ze geldt voor elke organisatie die persoonsgegevens verwerkt.
- verwerken: alles wat je met gegevens doet: verzamelen, bewaren, gebruiken, doorsturen en verwijderen.
- doelbinding: gegevens alleen gebruiken voor het doel waarvoor je ze verzamelde.
- dataminimalisatie: alleen de gegevens gebruiken die je echt nodig hebt voor een taak.
- datalek: persoonsgegevens komen bij iemand die ze niet mag zien.
- verwerkersovereenkomst: een contract tussen een organisatie en een dienst die persoonsgegevens voor haar verwerkt, zoals een AI-tool.
- vertrouwelijk: mag niet bij anderen terechtkomen. Code van een bedrijf of van een klant is vaak vertrouwelijk.
- on-premise: op servers van het bedrijf zelf, in plaats van bij een andere dienst.
- anonimiseren: echte gegevens vervangen door verzonnen gegevens met dezelfde vorm.
- AI-beleid: de regels van een organisatie voor het gebruik van AI.
- injection: tekst van een gebruiker die als code uitgevoerd wordt, bijvoorbeeld via `innerHTML`.

Belangrijkste regels:

- Code van anderen neem je alleen over als de licentie het toelaat. De licentietekst blijft staan.
- Code zonder licentie neem je niet over. Bij "niet-commercieel" of "alleen voor persoonlijk gebruik" mag het voor jezelf, niet in een product dat geld opbrengt.
- Volg de principes van de GDPR: gegevens alleen voor hun doel, alleen wat nodig is, niet langer dan nodig, en goed beschermd.
- Zet een `LICENSE` in een project dat anderen mogen gebruiken. Ze moet passen bij de code van anderen in je project.
- Een agent leest de bestanden in de map die je opent. Gegevens van anderen horen daar niet in.
- Ook code kan vertrouwelijk zijn. Bij code van een bedrijf of van een klant gebruik je alleen de AI-tool en het account die het bedrijf toelaat.
- Gebruik voor tests en voorbeelden verzonnen gegevens. Heb je echte gegevens nodig, anonimiseer ze dan.
- Pas het AI-beleid van je organisatie toe. Zegt het niets, vraag het dan, en schrijf het antwoord op.
- Vermeld AI-gebruik: welke tool, waarvoor, wat je controleerde en wat niet.
- Code die werkt, is niet altijd veilig. Tekst van anderen zet je op een pagina met `textContent`.
- Kijk een project na voor je het deelt. Laat een agent de eerste ronde doen, en kijk elk punt zelf na.
- Wat duidelijk fout is, pas je aan. Waar een keuze nodig is, beslist de eigenaar. Jij meldt de mogelijkheden, met je advies.

## Veelgemaakte fouten

- Denken dat code zonder licentie vrij te gebruiken is. Zonder licentie is er geen toestemming.
- Denken dat alles op GitHub of Stack Overflow vrij te gebruiken is. Kijk welke licentie er staat.
- Een icoon, lettertype of geluid gebruiken zonder naar de licentie te kijken.
- Gegevens gebruiken voor een ander doel dan waarvoor ze verzameld zijn.
- De licentietekst weghalen uit een gekopieerd bestand. De licentie blijft gelden, en je schendt ze.
- Een agent laten werken in een map met gegevens van anderen, omdat je er niet naar vraagt. Hij leest wat hij nodig denkt te hebben.
- Rekenen op `.gitignore` of op "lees dit bestand niet" om gegevens weg te houden van een agent.
- Denken dat een project zonder persoonsgegevens altijd naar een AI-tool mag. Ook de code kan vertrouwelijk zijn.
- Je eigen account van een AI-tool gebruiken voor de code van je stagebedrijf, zonder te vragen of dat mag.
- Gegevens bewaren die het project niet nodig heeft, zoals e-mailadressen in een scorebord.
- "Getest" in een vermelding laten staan voor iets dat je alleen in de browser bekeek.
- Denken dat code veilig is omdat ze werkt en de tests slagen.
- Zelf een keuze maken die bij de eigenaar hoort, zoals de licentie van zijn project.

::: oefening
[Oefeningen module 7](./module-7-oefeningen.md)
:::
