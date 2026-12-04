# Review module 7

Reviewer notes. This folder is never sent to Canvas.

## New terms

| Term | Lidwoord | Meervoud | Nederlands bij introductie |
| --- | --- | --- | --- |
| auteursrecht | het | – | copyright (English in parentheses) |
| licentie | de | licenties | – |
| permissieve licentie | de | permissieve licenties | – |
| copyleft | – | – | – |
| persoonsgegevens | de | – | – |
| gevoelige gegevens | de | – | "in de wet: bijzondere persoonsgegevens" |
| GDPR | de | – | AVG (Algemene Verordening Gegevensbescherming) |
| doelbinding | de | – | – |
| dataminimalisatie | de | – | – |
| datalek | het | datalekken | – |
| vertrouwelijk | – | – | "mag niet bij anderen terechtkomen" |
| on-premise | – | – | "in eigen huis": op servers van het bedrijf zelf |
| anonimiseren | – | – | – |
| AI-beleid | het | – | – |
| injection | de | – | "tekst van een gebruiker die als code uitgevoerd wordt" |

Reused from modules 1 to 6: model, agent, agent harness, prompt, context (1.3), a model on your own computer (1.5), `.gitignore` and API keys (3.6), test data (6.2), commit message (6.5), decision in `README.md` (6.4, in X2), `node test.js`, `node check.js`.

Named but not defined as a term: MIT, GPL, Apache 2.0, BSD, AGPL, CC BY-SA, CC BY-NC, ND, Business Source License, PolyForm Noncommercial, "source available", proprietary, the GDPR principles opslagbeperking, juistheid, beveiliging and transparantie, toestemming, verwerken, verwerkersovereenkomst, GBA, Autoriteit Persoonsgegevens, `LICENSE`, CDN (explained in one sentence, not in the Samenvatting), three.js, choosealicense.com, Copilot Free, Copilot Pro, Copilot Student, the Copilot settings "Suggestions matching public code" and "Allow GitHub to use my data for AI model training", `example.com`, `textContent`, `innerHTML`, cross-site scripting (XSS), SQL injection.

## Content changes

- The module now has the angle of modules 4 to 6: **one project that the students take over**. It is version 4 of the scoreboard. In the story the quiz club wants to share the project on GitHub. Before that, the student checks licences, personal data, the club's AI policy, safe code, and whether AI use is mentioned. The isolated examples of the old text (a function that is pasted and pushed, the `send_email` function in Python with an `ehb.be` password, `sortByScore`) are gone.
- Section numbers stay 7.1 to 7.5, so the links from module 1 (7.2, open-weight models) and module 8 (7.2, privacy in 8.1) still hold. Titles: 7.1 "Licenties: wat je met code van anderen mag doen" (was "Licenties en auteursrecht"), 7.2 "Privacy: wat een agent te zien krijgt" (was "Privacy en beveiliging"), 7.3 "Het AI-beleid van je organisatie" (was "Richtlijnen van je organisatie"), 7.4 "AI-gebruik vermelden" (was "Bronvermelding en transparantie"), 7.5 "Een project nakijken voor je het deelt" (was "Een kritische houding"). The module title is unchanged, so the Canvas page keeps its slug.
- One thread runs through the module: an agent reads the files of the open folder quickly. That makes it good at finding licences and personal data (7.1, 7.5), and it is the reason why personal data does not belong in that folder (7.2). 7.5 says this out loud: to find personal data, the agent reads it, so with real data that may not go to an AI tool, search yourself (Find in Files for `@`).
- 7.1: copyright exists automatically, a licence gives permission, no licence means no permission to reuse. Permissive (MIT, three.js as the real example) against copyleft (GPL: the combined work is shared under the GPL, with the source) in a table. `easing.js` (GPL, fictional author) against the club's wish to share; four options (GPL for all, replace, drop the bounce, ask the author); the club decides, the student reports the options with a recommendation. A prompt that lets an agent list licences, and a check of the answer (three.js is loaded from a CDN, not a file in the folder). Choosing a licence (GitHub's list, choosealicense.com). The Copilot setting "Suggestions matching public code" (Block and Allow, without technical detail). Responsibility points to 1.6.
- 7.1 also has "Andere licenties die je tegenkomt" (added at the teacher's request): a table of what students actually meet, from most to least common: code without a licence (the most frequent case), Apache 2.0 and BSD, Stack Overflow (CC BY-SA), AGPL (often banned by companies), source-available licences (BSL, PolyForm Noncommercial), CC BY-NC and "personal use only" for images, icons, fonts and sounds, and proprietary software. Followed by "Voor jezelf of om te delen": most conditions apply once you share, publish or sell; non-commercial allows personal use; code without a licence is not copied, also not into a personal project that may be shared later. The Copilot setting now says what you see: with Allow, "Similar code found with n license types – View matches" under a chat answer, and the Output channel "GitHub Copilot Log (Code References)" for completions; with Block, the answer is cut off or left out; it is rare.
- 7.2 has an extended subsection "De GDPR" (added at the teacher's request: the earlier two sentences were too thin): since 25 May 2018; for every organisation that processes personal data, not for purely private use; what processing is; six principles in a table with a scoreboard example each (doelbinding and dataminimalisatie bold, opslagbeperking, juistheid, beveiliging, transparantie; verantwoordingsplicht is left out); a lawful reason (six in the law, consent and contract named); sensitive data only with an exception such as explicit consent (the allergy example); the rights of people (inzage, verbeteren, verwijderen, bezwaar; Fatima); a datalek (72 hours, GBA, Autoriteit Persoonsgegevens, fines); and what it means with an agent (an AI tool processes the data, a company needs a verwerkersovereenkomst, a personal account has none, hence the AI policy).
- 7.2: personal data, sensitive data (health; the legal term "bijzondere persoonsgegevens" is named once), GDPR/AVG, data minimisation. The core case: "Waarom is de toren van Lars groen?". The agent may read all of `data.js` (then all eight e-mail addresses go to the model) or only search for "Lars"; the student cannot know beforehand which. The file open in the editor can also go along as context. What happens on the server depends on the plan (Copilot data policy, see sources). `.gitignore` and "lees dit niet" in a prompt do not keep a file away from an agent. The e-mail addresses are removed from `data.js` by data minimisation; the first names stay (the policy allows them), and whether they go online is the club's decision. Anonymising with a table, plus "leave out what the problem does not need" (Kobe's migraine). Secrets point to 3.6.
- 7.2 has a subsection "Ook code kan vertrouwelijk zijn" (added after the lecture of 4 December 2026, at the teacher's request): the agent also sends the code itself to the service behind the agent harness and the model. For the scoreboard that is fine (the club wants to share it). At an internship or a job the code belongs to the company or a client and is often **vertrouwelijk**; opening it with a tool the company did not allow sends it to another party and can break the company's agreement with the client, also without any personal data. Three ways companies allow AI: a company account with a contract (for example no training on the code), a model at a cloud provider (Microsoft Azure is named as an example) with a contract, where the company chooses where the servers are, for example in a European datacenter, or a model on the company's own servers (**on-premise**). The wording is deliberately "kan … breken": the text does not claim that every such use is a breach of copyright. 7.3 follows: the list of what a policy contains now says "en met welk account" and "welke gegevens en welke code". One learning goal, two Samenvatting terms, one key rule, two common mistakes and one quiz question (7.2) were added. Slide 37 got a fourth step (a callout); no slide was added, so slide numbers are unchanged.
- 7.3: what an AI policy contains, the rules of the club's `AI-BELEID.md` (without the intro), two situations worked out (the Kobe question conflicts with rule 2 because of the e-mail addresses; "another model" is not covered, so rule 7: ask). What a policy does not say: ask, write the answer down. School: read the rules of the programme and each course. **No EhB policy is quoted or linked**: none was given. If the programme has an official AI policy, 7.3, 7.4 and X9 are the places to link it.
- 7.4: what a good mention contains, with "what you did not check" as the most important point. Examples: a `README.md` section for `panel.js` (presented as "zo kan zo'n sectie eruitzien", not as a quote from version 3), a commit message in English (the getMedal fix, with an "AI:" line; the scoreboard's commit messages are English since 6.5), and a mention for a school assignment. The text and quiz use other cases than M3 (panel.js, the diamond colour), so the M3 answer cannot be copied.
- 7.5 replaces "Een kritische houding". It is the practical end of the module: a checklist of six points, **safe code** (see below), the prompt (each part explained), the warning that the agent reads the data it searches, two kinds of errors in the answer (a false alarm on the invented test players; what is missing: the history of Git, which an agent "meestal" does not look at), and "Zelf aanpassen of aan de eigenaar vragen" (report with options and advice).
- **Security of generated code is back, in a form that fits the project.** The old text had a SQL injection paragraph; the scoreboard has no database, so the new part uses the scoreboard's own `fillList` in `main.js`, which puts each line on the page with `textContent`. The text shows what an agent often writes for "zet de winnaar in het vet" (`innerHTML`), what the difference is (a name with `<i>` shows the tags, or becomes italic), why that matters (the names come from members; HTML can contain JavaScript; that is injection, on a web page also XSS), that `node test.js` and `node check.js` do not notice (and so rule 3 of the policy does not catch it), and the safe version (`createElement` plus `textContent`). One closing sentence names SQL injection and queries with parameters, without code. No attack string is shown: the example only uses `<i>`.
- Tone: no "Saai? Niet echt.", no "Dat is de norm", no "is geen verdediging". Each section says what an agent does well (reading all files, listing licences and personal data, a first draft of a mention) and what the student decides and checks.

## Sources checked

Checked on 3 December 2026:

- GitHub Copilot data use for training: GitHub blog, "Updates to GitHub Copilot interaction data usage policy" (Mario Rodriguez, 25 March 2026): from 24 April 2026 interaction data of Copilot Free, Pro and Pro+ is used to train models unless the user opts out; Business and Enterprise are not affected. GitHub Docs, "Managing GitHub Copilot policies as an individual subscriber": also names Copilot Max; the setting is "Allow GitHub to use my data for AI model training". The text says "Copilot Free en de betaalde plannen voor één persoon, zoals Copilot Pro" to cover both.
- Copilot Student: only the pinned FAQ in GitHub Community discussion #188488 says "students that have access to Copilot Student and teachers that access Copilot Pro for free are not affected". The blog and the docs do not mention it. The text says "Volgens een FAQ van GitHub", links it, and gives the date it was checked.
- "Suggestions matching public code": same docs page. Block: matching suggestions are not shown. Allow: matches are shown with links to the repositories.
- three.js has the MIT licence (github.com/mrdoob/three.js, file LICENSE).
- MIT and GPL descriptions follow the licence texts in `fanfare.js` and `easing.js` and choosealicense.com.
- `example.com` is reserved for examples (RFC 2606).
- Code referencing in the IDE: GitHub Docs, "Finding public code that matches GitHub Copilot suggestions" (docs.github.com/en/copilot/how-tos/get-code-suggestions/find-matching-code): the chat text "Similar code found with n license types - View matches", the log with licence, URL and snippet (NOASSERTION when no licence), and the Output channel for accepted completions. GitHub Docs "Code referencing" says matches are rare.
- Licences: Stack Overflow content is CC BY-SA 4.0 (since 2018); Terraform moved to the Business Source License in 2023; Google's open source policy forbids AGPL code. These facts are background for the table; the text does not name Terraform or Google.
- GDPR: Regulation (EU) 2016/679, applicable since 25 May 2018. Art. 2(2)(c) household exemption, art. 5 principles, art. 6 six lawful bases, art. 9 special categories, art. 15–21 rights, art. 28 processor contract, art. 33 breach notification within 72 hours, art. 83 fines up to EUR 20 million or 4% of worldwide turnover. Belgian supervisory authority: Gegevensbeschermingsautoriteit.
- `innerHTML` parses a string as HTML; `textContent` sets plain text (MDN). A `<script>` element inserted with `innerHTML` does not run, but HTML can carry JavaScript in other ways; the text says "HTML kan ook JavaScript bevatten" without showing how.

## The level of the JavaScript

- The project stays at the level of modules 4 to 6. New code: `easeOutBack` in `easing.js`, `playFanfare` in `fanfare.js`, and the grow loop in `main.js`. Students do not need to read any of it: the exercises are about the licence headers, not the code.
- The security part uses one line students already know from the project (`item.textContent = line`) and a three-line safe alternative.
- The core series asks no code writing. X3 asks an agent to write `growCurve`, and the student writes three `check` tests. X7 asks the student to edit `data.js` by hand.

## The project and what is in it on purpose

The project is in `opdrachten/module-7/starter/`. All `scorebord4-*` folders are identical, and `lessen/module-7/live/scorebord4` is the same. The base is `lessen/module-6/live/scorebord3-opgelost` (no bugs; 35 tests pass; `node check.js` gives the same output as version 3). `index.html` is unchanged.

| What | Where | Used in |
| --- | --- | --- |
| A copied file with a GPL-3.0 header (fictional author Jan Voorbeeld, project smooth-moves) | `easing.js` | 7.1, 7.5, E1 (agent list), M4, X2, X3 |
| A copied file with the full MIT text (fictional author Lies Voorbeeld, project tiny-tunes) | `fanfare.js` | E1, M2 (situation D) |
| three.js loaded from a CDN (MIT), not a file in the folder | `index.html` | 7.1, E1 |
| No `LICENSE` | project root | 7.1, E1, M4, X2 |
| An e-mail address per player, not used anywhere | `data.js` | 7.2, 7.3, 7.5, M1, M4, X7 |
| Registrations with full names, e-mail, phone, birth year, and remarks: gluten-free (twice), a nut allergy, a wheelchair | `inschrijvingen.csv` | M1, M4 |
| Organiser notes: Kobe had a migraine, Fatima does not want her surname online | `notities.md` | 7.2, M1, M2 (situation B), M4, X7 (removed) |
| The club's AI policy. Rule 1 allows Copilot for code and texts; rule 2 defines member data as surnames, e-mail, phone and anything a member tells about themselves, and allows first names and scores; rule 6 does not say whether "another model" is another tool | `AI-BELEID.md` | 7.3, M1 (step 7), M2 |
| A work log: two copied files, one prompt for the grow code (viewed in the browser, no test), README text by Copilot | `WERKLOG.md` | M3 |
| No "AI-gebruik" section | `README.md` | 7.5, M3, M4 |
| The panel puts text on the page with `textContent` (safe) | `main.js`, `fillList` | 7.5, X8 |
| Non-personal hits for a search on `@`: `bestuur@quizclub.example` and `three@0.170.0` | `AI-BELEID.md`, `index.html` | M4 step 5 |

All names, addresses and numbers are invented; e-mail addresses use `example.com`, phone numbers `0499 00 00 0x`.

When the project changes: the folders were copied from one base in the scratchpad. Apply a change to every `scorebord4-*` folder and to `lessen/module-7/live/scorebord4`, keep CRLF, and rebuild the zip.

## Text and exercises use different cases

| Section | In the text | In the exercise |
| --- | --- | --- |
| 7.1 | `easing.js` (GPL), three.js (MIT) | E1: `fanfare.js` (MIT), the missing `LICENSE`, and the agent's list |
| 7.2 | "Waarom is de toren van Lars groen?", the e-mail addresses in `data.js`, the anonymising table | M1: "Waarom heeft Fatima een medaille?", and the personal data in `inschrijvingen.csv` and `notities.md`. X7: anonymise `data.js` and ask about "Speler F" |
| 7.3 | the Kobe question, another model | M2: six other situations and a message to the board. X9: the student's own course rules |
| 7.4 | `panel.js` in `README.md`, the getMedal commit, a school assignment | M3: version 4 from `WERKLOG.md`, the commit for the grow code |
| 7.5 | the checklist, "winner in bold" with `innerHTML`, the kinds of errors | M4: the real check of version 4, and the fix of the personal data. X8: a name with `<i>`, and what an agent does for "winner in bold" |

## Code that was checked

With Node.js, on copies of the starter folders.

- The project as delivered: 35 tests `OK`; `node check.js` gives the output shown in "Voor je begint", the same as version 3 (diffed).
- 7.2 and M4: with the `email` fields and the comment line removed from `data.js`, `node check.js` gives the same output (diffed) and all tests pass.
- X7: with the names replaced by `Speler A` to `Speler H` and the addresses by `speler.x@example.com`, all 35 tests pass and `node check.js` gives the same totals with the new names (Speler F: 9). A search for `Kobe` and `Fatima` finds nothing once `inschrijvingen.csv` and `notities.md` are removed.
- X8: with Noor renamed to `<i>Noor</i>`, all tests pass and `node check.js` prints `Winnaar: <i>Noor</i> (34)`. On the page `textContent` shows the tags. What the agent does for the prompt is not fixed; the exercise asks the student to look.
- The page: served on another port and loaded in headless Chrome. No console errors; the towers grow with a small overshoot and settle; pressing space plays the fanfare without errors. The screenshot `content/images/module-7/scorebord4.png` is the page as delivered, at 900 by 560.
- Lars: 10 + 10 = 20, passed (7.2). Fatima: 12 + 13 = 25, bronze (M1). Kobe: 6 + 3 = 9 (7.3, X7).

## Quizzes

- Every Test jezelf has a fixed id. 7.1 to 7.4 keep the ids they had in `canvas-map.json` (so the ids still say "auteursrecht", "privacy-en-beveiliging", "richtlijnen", "bronvermelding-en-transparantie"); they are updated in place.
- 7.5 changed topic, so it has a **new id**: `test-jezelf-7-5-een-project-nakijken`. The old quiz "Test jezelf 7.5 – Een kritische houding" stays in Canvas after a sync. Delete it there by hand.
- 26 questions (6, 8, 3, 4, 5): multiple choice, multiple answers, true/false and categorising. Every option of a multiple choice or multiple answer question has feedback. Several questions are set outside the quiz club (an icon in a paid app, a web shop, a client file with a personal AI account, client code with a personal AI account, a client project, a website with comments) for transfer.
- No question contains an attack string or HTML tags. The security question names `innerHTML` and `textContent` as words, without a dot before `innerHTML` and without code, in case the firewall also filters on script-like text.

## Exercises

- The core series is five exercises, in the order of the sections: E1, M1, M2, M3, M4. M2 is without AI. The others send six prompts at most together (1, 2, 0, 1, 2). Every exercise names its folder, its prompt, how to check (open the file and line, Find in Files, `node test.js`, `node check.js`) and what to write down.
- The exercises form one thread on the same project: E1 finds the licences, M1 the personal data, M2 applies the policy, M3 writes the AI mention (and edits `README.md`), M4 runs the full check and fixes what is clearly wrong. M4 moves `inschrijvingen.csv` and `notities.md` out of the folder by hand (not deleted) and lets an agent remove the e-mail addresses.
- The exercise page says "reken op ongeveer drie uur, lezen inbegrepen"; the times in the plan table are for the exercises only (105 minutes).
- "Voor je begint" explains two new things once: how to see which files the agent read, and Find in Files. It also says why an agent may read the invented data in these exercises.
- Dropped: the research and essay tasks of the old page as core exercises. The old M1 (anonymising `send_email`) is now X7, on the scoreboard's data. The old E1 and X3 (terms of AI tools) are X4. The old H1 (a company policy) is X5. The old X2 (a real incident) is X6.
- New in the extra series: X1 (your own Copilot settings), X2 (a licence for the scoreboard, as a decision), X3 (replace `easing.js` from a description), X7 (anonymise), X8 (`textContent` and `innerHTML`), X9 (the student's own course rules, moved out of M2).

## Answer keys

- M2: A mag (rule 1; texts are allowed, no member data, pasted without an open folder). B mag niet (rule 2). C mag niet (rule 4: no licence, no permission). D mag niet (rule 4: the licence text stays). E eerst vragen (rule 6). F mag niet as the folder is (rules 1 and 2: the e-mail addresses in `data.js`, `inschrijvingen.csv` and `notities.md` must leave the folder first).
- E1: MIT, Lies Voorbeeld; share yes, sell yes, remove the licence text no, whole scoreboard MIT no. Step 7: `fanfare.js` may stay, with its licence text.
- M3: "met AI" is ja for work log steps 2 and 6 only. Step 2 was only viewed in the browser (no test; `test.js` does not import `main.js`). Step 6 was reread and one sentence changed.
- M1 step 6: the names Jan Voorbeeld and Lies Voorbeeld in the licence headers are personal data but not member data, and the licence requires them; accept them as "the agent found and I did not". Accept "glutenvrij" as sensitive or not: 7.2 only names an allergy as health information.
- M4 step 5: the remaining hits for `@` are `bestuur@quizclub.example` and `three@0.170.0`.

## Open points for the teacher

- Is there an official EhB or programme AI policy to link from 7.3, 7.4 and X9?
- The fill-in file was generated with python-docx from the module 6 file; open it once in Word.
- The firewall: the page text of 7.5 contains `item.innerHTML = ...`. Page updates passed before with a SQL injection string, so pages are probably not filtered. If the page sync answers with an HTML 403, that line is the cause.
