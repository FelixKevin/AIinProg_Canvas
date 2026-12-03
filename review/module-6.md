# Review module 6

Reviewer notes. This folder is never sent to Canvas.

## New terms

| Term | Lidwoord | Meervoud | Nederlands bij introductie |
| --- | --- | --- | --- |
| specificatie | de | specificaties | – |
| test framework | het | test frameworks | – |
| assertion | de | assertions | bewering |
| testdata | de | – | – |
| grenswaarde | de | grenswaarden | boundary value (English in parentheses) |
| representatief (testdata) | – | – | – |
| mock data | de | – | – |
| valide, betrouwbaar, volledig | – | – | – |
| flaky test | de | flaky tests | – |
| test bloat | de | – | overbodige tests |
| brittle test | de | brittle tests | broze test |
| documentatie | de | – | – |
| JSDoc | – | – | – |
| docstring | de | docstrings | – |
| decision record, ADR | het | decision records | – |
| commit message | de | commit messages | – |
| pull request | de | pull requests | voorstel tot samenvoegen |

Reused from modules 1 to 5: model, agent, agent harness, prompt, context, context window, instructiebestand and `AGENTS.md`, edge case, hallucinatie (as "verzonnen", 1.5), test, unit test, integration test, regression test, refactoring, commit, `check`, `node test.js`, `node check.js`.

Named but not defined as a term: `node:test`, Jest and Vitest (the info box of 6.1), TypeScript and Java (as languages with types, 6.3), Bun, Zig, Rust and Go (the examples in 6.3), `lines.includes` (explained in one sentence in 6.3).

## Content changes

- The module now has the angle of modules 4 and 5: **one project that the students take over**. It is version 3 of the scoreboard. In the story the colleague added medals and a check of the scores, and let an agent write 19 tests. All 39 tests pass, and two bugs are in the new code. The isolated examples of the old text (`isAdult`, `calculateAverage` with `reduce`, `calculatePriceInclVat`, the weather API, the Belgian addresses) are gone, except the weather API, which moved to extra exercise X4.
- Section numbers stay 6.1 to 6.5, so the links from module 1 (6.3), module 7 (6.1) and module 8 (6.1, 6.5) still hold. Titles: 6.1 "Tests laten genereren: uit de code of uit de regels", 6.2 "Testdata: grenswaarden en edge cases" (was "Testdata en mock data"), 6.3 "Tests beoordelen en overbodige tests weghalen" (was "Goede tests: valide, volledig en betrouwbaar"), 6.4 "Documentatie: wat je opschrijft en wat je aan een agent vraagt" (was "Documentatie laten genereren"), 6.5 "Een wijziging uitleggen" (was "Technische communicatie met AI"). The module title is unchanged.
- One thread runs through 6.1 and 6.4: a model that only reads the code describes what the code does, not what it should do. That holds for tests (`getMedal: 35 is zilver`) and for documentation (a JSDoc with "above 35"). The specification is the rules in `README.md`.
- 6.1: the generated test that copies the bug, the prompt that points to the rules (each sentence explained), the eight boundary tests and the one `FOUT`, two tests that contradict each other, an agent may notice the conflict itself but do not count on it, the tie as a gap in the rules that only the organiser fills, and an info box on test frameworks with `node:test` and `assert.strictEqual`. Module 5 said that module 6 introduces `assert`; it does, in that info box only. The project keeps its own `check`.
- 6.2: groups and boundary values with a table for `getMedal`, "vanaf" and "tot en met" against "boven" and "onder", a table of six edge cases for the scoreboard, representative data (names with accents), a prompt that asks for the sentence of the rules behind each expected value, and mock data as an info box.
- 6.3 is the section that grew most, on the teacher's request. It keeps valid, complete, reliable, adds "does the test add something?", judges the ten generated tests in a table, keeps flaky test, and adds test bloat (tests of the obvious, many tests from one group, tests of how instead of what), brittle tests (the integration tests that check `lines[6]`: moving the medal line gives seven `FOUT`s with a correct panel) with a test of the content (`lines.includes`), and tests as a safety net for a big rewrite, with Bun and TypeScript 7 as examples. It ends with "not black and white": a good test is worth its weight in gold, a test that adds nothing costs time at every change.
- 6.4 is rewritten on the teacher's view of documentation in the age of agents. Low-level explanation of the code (what a function does, its parameters) is something an agent gives on demand, from the code of now, so it is not worth writing down and it goes stale. What is not in the code is worth writing down: how to start and test, the rules, the agreements (`AGENTS.md`), and decisions with their reason (decision record, ADR). Keep it short: `AGENTS.md` goes into the context window of every chat. Check generated documentation by running every command, comparing every claim with the code, and asking where every reason comes from. The section does not dismiss documentation: the rules in `README.md` are called the most important document of the project.
- 6.5: the fix of `getMedal`, the test that then fails and is removed, three commit messages (bad, only what, what and why), the model sees what changed but not why, a pull request in three points, a message to the organiser with a claim that the student checks in `data.js`, and a table of three readers. Module 8.4 points to 6.5 for commit messages; 6.5 does not use branches or Git commands, which stay in module 8.
- Tone: no "nobody likes writing tests", no "AI helps, but you…". Each section says what an agent does well (writing many tests fast, comparing tests with rules, explaining code on demand, a first version of a commit message) and what the student gives it and checks.

## Sources checked

Checked on 2 December 2026, for the examples in 6.3:

- Bun: Simon Willison, "Rewriting Bun in Rust", 8 July 2026 (simonwillison.net/2026/Jul/8/rewriting-bun-in-rust), summarising Jarred Sumner's post: the port went from Zig to Rust, "the Bun test suite was written in TypeScript, which meant it could act as a conformance suite", and an agent harness automated much of the initial port. The Register, 14 May 2026 ("Anthropic's Bun Rust rewrite merged at speed of AI"): merged that day, done with AI tools, Sumner said 99.8 % of the existing test suite passed on Linux before the merge and later that it passes on all platforms. The text gives no percentage and does not say that the port is free of bugs.
- Bun, primary source: "Bun in Rust" (bun.com/blog/bun-in-rust, 8 July 2026): "Bun's own test suite is written in TypeScript which means it doesn't depend on the runtime's programming language", and the port was done with Claude Code workflows. The text links this post. On the teacher's request Bun stays one short example: no percentages, no counts of tests or regressions.
- TypeScript 7: "Progress on TypeScript 7 – December 2025" (devblogs.microsoft.com/typescript, 2 December 2025): about 20 000 compiler test cases; of the about 6 000 that give an error in TypeScript 6.0, TypeScript 7 also gives an error in all but 74. TypeScript 7 was released on 8 July 2026 ("Announcing TypeScript 7.0"). That the port is to Go comes from the announcement of March 2025 ("A 10x Faster TypeScript"). The text says that the team compared the new compiler with the old one on about 20 000 existing tests during the work, in the past tense, and links the progress post.

## The level of the JavaScript

- The project keeps to the level of modules 4 and 5: plain functions, `for...of`, `for` with an index (in `findInvalidScores`), `if`, lists and objects. No arrow functions, no `map`, `filter` or `reduce`, no `? :`.
- New for the students, and explained where it appears: `!` before a call (in `findInvalidScores`, read but not written), `lines.includes(x)` (6.3, one sentence), `function () { ... }` as an argument in the `node:test` example (info box only), an empty list `[]` as an expected value (M2).
- X6 asks an agent to rewrite `stats.js` with `map`, `filter` and `reduce`. That is on purpose, in the extra series: the student does not need to read the new code to see that the tests still pass.

## The project and what is wrong with it on purpose

The project is in `opdrachten/module-6/starter/`. All `scorebord3-*` folders are identical. The base is `lessen/module-5/live/scorebord2-opgelost` (the v2 bugs are fixed), without `repro.js` and `browser-check.js`.

| Weak spot | Where | Used in |
| --- | --- | --- |
| `getMedal` uses `total > 35`; the rules say gold from 35. Dormant: nobody has 35 in `data.js` | `stats.js` | 6.1, 6.2, 6.5, X1, X2, X3 |
| `isValidScore` uses `score < maxScore`; the rules say 0 to 20 inclusive. Dormant: nobody has a 20 in `data.js` | `stats.js` | E1, M2, M4 |
| `findWinner` keeps the first player on a tie; the rules say nothing about a tie | `stats.js` (not a bug of the code: a gap in the rules) | 6.1, M1, X8 |
| 19 generated tests: three copy the bugs (`35 is zilver`, `20 is ongeldig`, and `findInvalidScores vindt de score van Lina` expects Lina's 20 to be invalid), several are bloat (`typeof`, `!== undefined`, `Array.isArray`, three tests in one group twice), one uses `data.js` | `test.js` | 6.1, 6.3, M2, M4 |
| The integration tests check the panel by position (`lines[6]`) | `test.js` (from version 2) | 6.3, X5 |
| A stale comment: `// Finds the highest total. Sorts the list first.` | `stats.js` | 6.4 |
| `DOCUMENTATIE.md`: function by function, with three wrong claims (`npm test`, `findInvalidScores` "geeft true", `getHighest` "sorteert"), two claims that copy a bug (`isValidScore` "0 tot en met 19", `getMedal` "boven 35"), one invented reason (the Olympic Games), and one part worth keeping: a decision with its reason (the towers in the order of `data.js`), which is nowhere else | `DOCUMENTATIE.md` | M3 |
| `AGENTS.md` does not say how the project tests | `AGENTS.md` | 6.1 (info box), mentioned only |

New in version 3 besides the weak spots: `minScore`, `maxScore`, `countMedals`, the medal line at the end of the panel (so the v2 integration tests still pass), the medal after a name in the player list, and `check.js` prints the player list and the result of `findInvalidScores`.

Small folder for the extra series: `weer` (X4): `describeWeather` handles an error but not an empty answer or a temperature as text, which the rules in its `README.md` cover.

When the project changes: the folders were copied from one base in the scratchpad. Apply a change to every `scorebord3-*` folder and to `lessen/module-6/live/scorebord3`, and rebuild the zip.

## Text and exercises use different cases

| Section | In the text | In the exercise |
| --- | --- | --- |
| 6.1 | `getMedal`: the generated test `35 is zilver`, eight boundary tests from the rules | E1: boundary tests for `isValidScore` by hand. M1: tests for `findWinner` from the rules, and the tie |
| 6.2 | groups and boundaries of the medals | E1: the groups of a valid score |
| 6.3 | the generated tests of `getMedal`, brittle tests | M2: the generated tests of `isValidScore` and `findInvalidScores`. X5: brittle tests by hand |
| 6.4 | `f(t)` against `hasPassed`, the JSDoc of `getMedal`, the stale comment above `getHighest`, a decision record for a missed round | M3: `DOCUMENTATIE.md` (keep the decision on the order of the towers), and a short section in `README.md`. X8: a decision record for the tie |
| 6.5 | the fix of `getMedal`, its commit message and the message to the organiser | M4: the fix of `isValidScore`, its commit message and the message to the organiser |

The text cases can be redone at home: X1 (6.1, 6.2), X2 (6.1), X3 (6.5 with an agent).

## Code that was checked

All with Node.js 25, on copies of the starter folders.

- The project as delivered: 39 tests `OK`; the output of `node check.js` in "Voor je begint"; `npm test` gives `Missing script: "test"`.
- 6.1: with the eight boundary tests, one `FOUT`: `getMedal: 35 is goud`, verwacht goud, gekregen zilver.
- 6.3: with the medal line moved to the top of `getPanelLines`, seven `FOUT`s, the first and the last as in the text. With the tests rewritten to `lines.includes`, all pass.
- 6.5: after `total >= 35`, one `FOUT`: `getMedal: 35 is zilver`. The highest total in `data.js` is 34.
- E1: the five tests give one `FOUT`: `isValidScore: 20 is geldig`.
- M1: the tie line gives `Mila`, and with Sem first `Sem`. With either rule of step 7, one of the two tests of step 8 fails.
- M2: with the six tests in place of the nine, 36 tests, two `FOUT`s (`isValidScore: 20 is geldig`, and the list with 20 and 0, where `verwacht:` is empty).
- M4: the two tests give one `FOUT`; after `<=`, two other `FOUT`s (`isValidScore: 20 is ongeldig`, `findInvalidScores vindt de score van Lina`); after removing those, 39 tests pass, and `check.js` still says "in orde".
- X4: the four mock answers give two `FOUT`s (the empty answer gives `undefined: undefined °C, undefined`, the temperature as text passes through).
- X5: after the rewrite with `lines.includes`, `passMark = 23` makes three tests fail, one of them the integration test of the panel. With `passMark = 21` no integration test failed, so the exercise uses 23.
- The screenshot `content/images/module-6/scorebord3.png` is the project as delivered, in headless Chrome at 900 by 560, like the screenshot of module 5.

## Quizzes

- Every Test jezelf has a fixed id: the ids the five quizzes already had in `canvas-map.json`. They are updated in place; no quiz is left behind in Canvas. The ids of 6.2, 6.3 and 6.5 therefore still say "testdata-en-mock-data", "goede-tests" and "technische-communicatie".
- 29 questions: multiple choice, multiple answers, true/false, numeric, matching and categorising. Every option of a multiple choice or multiple answer question has feedback.
- No question contains an attack string.

## Exercises

- The core series is five exercises, in the order of the sections: E1, M1, M2, M3, M4. E1 is without AI. The others send six prompts at most together (2, 1, 2, 2). Every exercise names its folder, its prompt or what the prompt must contain, the exact command for the check, and what to write down.
- The exercises form one thread: E1 finds the bug of `isValidScore` by hand, M2 judges the generated tests of the same function, M4 fixes it and explains the fix. M1 and M3 stand alone.
- M4 does not use Git: the prompt describes the change in words, so the exercise works without a repository. Branches and Git commands stay in module 8.
- Dropped: every exercise on "een eigen project" (old M1, M3, M4, H1, @1, X1), the README test by a fellow student (old M3), the research tasks (old X3, X4, X5, X6), the protocol (old X7) and the communication lab (old X8). The old E2 (tests from a specification) lives on in M1, the old E3 (valid against reliable) in M2, the old M2 (mock data for a weather API) in X4, the old H2 (a test that passes and is wrong) in the text and X2, the old X2 (one change, two readers) in M4.
- New in the extra series: X1 (the boundaries of the medals), X2 (tests from the code or from the rules, in two folders), X3 (an agent fixes `getMedal` while a test contradicts the rules), X4 (mock data), X5 (out of brittle tests), X6 (a full rewrite of `stats.js` with the tests as a safety net), X7 (a pull request), X8 (a decision record, and a model asked for a reason it cannot know).

## Review of 2 December

Four independent reviews were run after the first version: intent and teaching, functionality (every output, exercise step and live step rerun in copies), facts and quizzes (claims checked on the web), and the lecture material. None found a blocker. What was changed:

- Text, on the teacher's intent: 6.3 no longer says that good tests are the opposite of a cage. The `lines[6]` tests are called fine in 5.6 and **brittle** once the shape changes (an established term; the image "gouden kooi" was removed in the plain-language pass). A new part "Ook goede tests leggen iets vast": a changed rule makes the boundary tests fail, and that is right; on a big rewrite you sort inherited tests into tests of rules that stay and tests of the old shape, and change the second kind in a separate step. A test is "better" because it checks what the rules ask, not "what a user sees".
- Text, on the teacher's request: 6.4 has a new part "Code die zichzelf uitlegt" (`f(t)` against `hasPassed(total)`): names are the first documentation, for a person and for an agent, which reads them as part of its context. It builds on 4.4. One learning goal, one rule and one bullet were added.
- Text, accuracy: an explanation on demand does not go stale, but it describes the code and not the rules (the agent says "boven 35" too) and can be wrong; "a model cannot read the reason" became "if the reason is nowhere in the project, a model cannot know it"; "the model does not see why" became "it only knows why if that is in the files or the chat"; `AGENTS.md` is read by "an agent harness such as GitHub Copilot", and the text now says that is why these files are worth writing; the argument against `typeof` tests now starts from `check`, which already compares the type, and mentions the compiler second; speed and frequency claims were softened; TypeScript 7 is in the past tense with sources on the page; the grenswaarde definition, the assertion definition, the docstring position and the pronoun for "test" (ze) were corrected; the test that copied the bug is removed "when you fix the fault (see 6.5)", so the story no longer removes it twice.
- Quizzes: the edge-case table no longer lists 0, 20, 21 and -1 (they are boundary values, as the categorising question says); the feedback "a tie certainly happens" was wrong and is fixed; the categorising item for "te zwak" is now `getMedal(40) !== undefined`; the 6.5 question no longer claims what is missing "most often"; brittle tests in the feedback of brittle tests question.
- Exercises: M1 has nine steps (the manual swap of the order is gone; the agent replaces the probe test with two tests for both orders, with the scores given), and says not to answer a question of the agent, to stay within two prompts. The M2 table has five rows. M3 offers "houden" and `DOCUMENTATIE.md` has one part worth keeping, which the student moves to `README.md` before deleting the file; the line number of step 1 is noted; the search step was removed; `npm.cmd test` is mentioned for Windows PowerShell. M4 step 5 says to note the answer. X4 names the four files.
- Lecture: the deck was reworked into a story on the teacher's request (61 slides): the colleague hands over "39 tests, alles groen", the reveal at 35, "wie heeft gelijk?", the organiser who wants the medals on top, someone new who opens the project, and one fix explained to three readers. The definitions stay in the text. Fixes of the lecture review: the case where the agent on slide 12 changes or deletes the test for 35, `npm.cmd test`, M4 15 minutes, "Drie controles" right before M3 after the break, the rehearsal order, footers, code size. Timing 60/45/45, 70 minutes of student work.

## Plain-language pass of 3 December

On the teacher's feedback ("no weird poetry titles", "no philosophical phrasing", "clear-cut so they can do it themselves"), two reviewers listed every heading, slide title and sentence that was a teaser, a rhetorical question, a metaphor or an aphorism. All headings now say literally what the part is about, for example "Een gelijk totaal: README.md zegt niet wie wint" (was "Wat de regels niet zeggen"), "Test bloat: overbodige tests" (was "Meer tests is niet altijd beter"), "Brittle tests: de plaats testen in plaats van de inhoud" (was "Tests die je vastzetten"), "Namen die zeggen wat iets doet" (was "Code die zichzelf uitlegt"). The metaphors "gouden kooi", "vangnet", "niet zwart-wit" and "haar gewicht in goud waard" are gone; "toeval" and "niemand besliste" became "staat niet in de regels" and "de organisator heeft het nog niet beslist". The exercise titles E1, M1, X2, X5 and X6 are literal, and the copy folders of X5 are now `scorebord3-brittle` and `scorebord3-brittle-fout`. The quiz headings of 6.3 and 6.4 have shorter titles; their ids are unchanged. The slides and speaker notes got the same pass.

## Final consistency check of 3 December

Two independent reviewers checked text, exercises, fill-in file, starter files and assignment page against each other, and slides, speaker notes and live walkthrough against the text. No blockers. Fixed: the definition of flaky test now says "terwijl er niets veranderde: niet de code en niet de input", so the test on `data.js` is clearly not flaky; "regel" now only means a rule of the quiz or a line of code, and a line of the panel is "lijn"; M3 says that the organiser wrote the part Beslissingen in `DOCUMENTATIE.md`, so keeping its reason does not contradict "a reason from a model can be invented"; X3 names its sections and sends one prompt; X8 step 4 points to 6.3; the M1 prompt says "onder de laatste test"; the medal table says "tot en met"; the JSDoc example in 6.4 is marked as not in the project; TypeScript 7's release links its announcement; M3's README section is "Voor een nieuwe collega". On the slides: M4 says one test fails, M3 has the page title, slides 34 and 44 use the words of the text, slide 10 quotes the full prompt; the notes say "press →" instead of "click"; `live/README.md` no longer gives `git clean`, which would delete the uncommitted live folder. The fill-in file and `slides.pdf` were rebuilt.

## Open questions

- The prompts of the text and of the exercises were not tested against a real model. What an agent does in M1 step 3 (does it ask about the tie?), X2 (does the agent in the "code" folder read `README.md` anyway?) and X3 (what does an agent do when it may not change a test that is wrong?) depends on the model; the exercises say that every outcome is fine and ask the student to describe it.
- "Sommige agent harnesses hebben daar een knop voor" (6.5) refers to the button for a generated commit message in Visual Studio Code with GitHub Copilot. It names no product on purpose.
- 6.3 is the longest section. If it is too much in class, the part on Bun and TypeScript can be told in one slide.
- `AGENTS.md` of the project still has no line on how to test. The text suggests it; no exercise adds it. Module 8 is where instruction files are built up.
- The module title still says "met AI", like modules 5 and 8.
- Module 5's review notes still say that module 6 has not been revised. That file was not changed.
