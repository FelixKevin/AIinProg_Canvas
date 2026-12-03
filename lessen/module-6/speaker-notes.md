# Module 6: speaker notes

Notes for the lecturer. Slides: [slides.html](slides.html). Slide numbers match the counter at the bottom right of each slide.

**What this lecture covers.** The project is version 3 of the scoreboard, with medals. An agent wrote 19 new tests, and all 39 tests pass. The lecture checks those tests and the documentation, section by section:

1. **Tests from the code or from the rules** (6.1) The room reads the rule and the code, and sees that 35 points gives silver. The tests pass because they were written from the code. Code and test say silver, the rules say gold, and the rules decide. Then the same request again, now with the rules: one test fails, and that shows the bug. Writing tests also shows a case the rules do not cover: a tie.
2. **Test data at the limits** (6.2) The agent tested 31, 32 and 33: none of them finds the bug. A test on 35 does.
3. **Judging tests and removing the ones that add nothing** (6.3) The room reviews the tests of the agent. Then the medals line is moved to the top of the panel: one line moves, seven tests fail, the numbers are right. These are brittle tests. Tests of behaviour are different: Bun and TypeScript used their existing tests to check a rewrite. When a rule changes, you change the tests on purpose.
4. **Documentation: what you write down and what you ask an agent** (6.4) What does someone who takes over the project need? First the names in the code. Then what an agent can explain on demand, and what you must write down because the code cannot say it.
5. **Explaining a change** (6.5) The fix of `getMedal`, explained to three readers.

The definitions live in the course text on Canvas. The slide titles say literally what each slide is about. Ask the question on the slide, and let the room answer before you press →.

**The tone about AI.** An agent is very good at this work, and the lecture says so plainly: it writes many tests and documentation fast, it compares tests with rules, it explains a function at the level you ask, it writes a decent first commit message. The lecture is about what you give it (where the rules are, what to test, how the project tests, who reads the text) and what you check afterwards. The bugs in the agent's tests come from the prompt ("write tests for the new functions"), not from a stupid tool: an agent that only reads the code writes down what the code does. Say that.

Everything runs on one project, version 3 of the scoreboard. It has deliberate weak spots, and each one carries a part of the lecture:

| Weak spot | Where | Used in |
|---|---|---|
| `getMedal` uses `> 35`; the rules say gold from 35 | `stats.js` line 105 | 6.1, 6.2, 6.4 (the JSDoc), 6.5 (the fix) |
| `isValidScore` uses `< 20`; the rules say 0 to and including 20 | `stats.js` line 130 | exercises E1, M2 and M4 |
| 19 generated tests: weak ones, three from one group, three that copy the bugs, one on `data.js` | `test.js` from line 68 | 6.1 and 6.3 (the `getMedal` ones), M2 (the `isValidScore` ones) |
| The integration tests check the panel by position (`lines[6]`) | `test.js` lines 54 to 60 | 6.3, brittle tests |
| The rules say nothing about a tie for the winner | `README.md` | 6.1 (one slide), exercise M1 |
| A stale comment above `getHighest`: "Sorts the list first" | `stats.js` line 61 | 6.4 |
| A generated `DOCUMENTATIE.md`: long, partly wrong, one invented reason, and one part worth keeping (a decision about the order of the players) | the project root | exercise M3 |

**The level of the JavaScript.** The students started programming about three months ago. The project uses what they know: functions, `for` loops, `if`, lists and objects. New today, and explained on the slides: `typeof` (slide 27, as a weak test), `lines.includes(x)` (slide 33, one sentence), a test in `node:test` with `assert.strictEqual` (slide 15, to recognise, not to write) and a JSDoc block (slide 43). `!` in `findInvalidScores` and the nested loop are in code they do not have to read.

The lecture is hands-on: 70 minutes of student work in five "Jouw beurt" moments, plus 3 minutes to hand in. Explanation is short on purpose. If you run out of time, cut explanation, not exercises.

**The examples on the slides are not the exercises.** The text and the slides work out one case; the exercise uses a different case on the same project.

| Section | On the slides and in the text | In the exercise |
|---|---|---|
| 6.1 and 6.2 | `getMedal` and the limit of 35 | E1: `isValidScore` and the limit of 20, by hand. M1: a tie for the winner |
| 6.3 | the generated tests for `getMedal`, and brittle tests | M2: the generated tests for `isValidScore` and `findInvalidScores` |
| 6.4 | `f(t)` against `hasPassed(total)`, the JSDoc of `getMedal`, the comment above `getHighest`, a decision record for a missed round | M3: `DOCUMENTATIE.md` |
| 6.5 | the fix of `getMedal` | M4: the fix of `isValidScore` |

The exercises on the slides are the same as on the Canvas page **Oefeningen module 6**. Students write their answers in the fill-in file during class and hand in only that file. Every exercise is individual work, and there is no debrief or comparing afterwards: when the timer ends, you move on.

Students never undo a change. Every exercise has its own folder (`scorebord3-e1`, `-m1`, `-m2`, `-m3`, `-m4`), each with the full, identical project. The bug in `isValidScore` is in every folder; they find it in E1 and fix it only in M4.

Prompts per exercise: E1 none, M1 two, M2 one, M3 two, M4 two.

**What "LIVE" means in these notes.** A slide marked LIVE is a moment where you do something on your own screen, in your working copy of the project, while the room watches. The exact edits, commands and the output you should get are in `live/README.md`, under the number of the slide. The slide itself shows the result, so you can go on if something fails. There are two kinds: you change a file or type a command (slides 9, 32, 33 and 52), and you send a prompt to your agent harness (slides 12, 42 and 54; slide 37 is optional). Every agent moment has a fallback by hand.

## Before class

1. Students need: Visual Studio Code with GitHub Copilot, **Node.js** for every exercise, the fill-in file, and the starter files. A browser is optional today. Put the assignment in Canvas before class: the text of `opdrachten/module-6/opdracht-module-6.html` as the description, with the fill-in file and `startbestanden-module-6.zip` from the same folder.
2. Open `slides.html` in Chrome. **F** for fullscreen, **T** for the clock.
3. Copy `lessen/module-6/live/` to a working folder outside the repo, and copy `scorebord3` once more as `scorebord3-brittle`. Open your working copy of `scorebord3` in VS Code with your agent harness ready, and open a terminal. Zoom the terminal in so the room can read it. See `live/README.md` for every live step, with the exact edits and the expected output.
4. Rehearse in a third copy, so your two working copies stay as they are. Copy `scorebord3` once more as `scorebord3-probeer`. In it, in this order: send the prompt of slide 12, then the prompt of slide 42, then make the edit of slide 52 (line 105 of `stats.js`: `>` becomes `>=`, and delete the line `getMedal: 35 is zilver` from `test.js`), and only then send the prompt of slide 54. That prompt describes the edit of slide 52, so it must be done first. Look at what your agent does on slide 12: if it runs the tests itself and changes or removes the test `getMedal: 35 is goud`, you know what to expect (see the table at the end). Then delete `scorebord3-probeer`.
5. Have `live/README.md` open on a second screen or printed: it has the eight test lines of slide 12 to paste if the agent writes different ones.

Everything you show live is in `live/`: you do not have to bring a project or an example of your own.

Every exercise slide has a countdown. Click "Start de timer". Walk around while they work.

## Timing

| Clock | Block | Slides | Content | Student work |
|---|---|---|---|---|
| 0:00 – 0:06 | 1 | 1 – 5 | Recap of module 5, the project, setup, today | |
| 0:06 – 0:24 | 1 | 6 – 15 | 6.1 Tests from the code or from the rules (live) | |
| 0:24 – 0:33 | 1 | 16 – 21 | 6.2 Test data at the limits | |
| 0:33 – 0:45 | 1 | 22 | Exercise on 6.1 and 6.2 | E1 · 12 min |
| 0:45 – 1:00 | 1 | 23 | Exercise on 6.1 | M1 · 15 min |
| 1:00 – 1:15 | | 24 | **Break** | |
| 1:15 – 1:36 | 2 | 25 – 37 | 6.3 Judging tests (live) | |
| 1:36 – 1:50 | 2 | 38 | Exercise on 6.3 | M2 · 14 min |
| 1:50 – 2:00 | 2 | 39 – 47 | 6.4 Documentation (live) | |
| 2:00 – 2:15 | | 48 | **Break** | |
| 2:15 – 2:16 | 3 | 49 | The three checks, as the run-up to M3 | |
| 2:16 – 2:30 | 3 | 50 | Exercise on 6.4 | M3 · 14 min |
| 2:30 – 2:39 | 3 | 51 – 56 | 6.5 Explaining a change (live) | |
| 2:39 – 2:54 | 3 | 57 | Exercise on 6.5 | M4 · 15 min |
| 2:54 – 2:57 | 3 | 58 | Hand in | 3 min |
| 2:57 – 3:00 | 3 | 59 – 61 | Recap, what to do next, questions | |

Block 1 is 6 + 18 + 9 + 12 + 15 = 60 minutes, block 2 is 21 + 14 + 10 = 45 minutes, block 3 is 1 + 14 + 9 + 15 + 3 + 3 = 45 minutes.

Block 2 is the tightest: 6.4 has nine slides in 10 minutes. Keep slides 44 to 47 to about a minute each. Slide 49, the three checks, is on purpose after the break: it is the run-up to M3.

The pull-request half of slide 55 is cut **by default**: read the three questions in one breath and go to the organiser. That is how 6.5 fits in 9 minutes and M4 gets 15.

**If you run late**, cut in this order: slide 37 (optional), slide 21 (mock data: say "nagemaakte antwoorden van een server, X4 gaat erover" while slide 20 is up), slide 15 (say its warning in one sentence on slide 12), slide 29 (say the definition of flaky on slide 28), slide 47 (say its point on slide 45), the prompt on slide 20, slide 41 (say "about the code: ask; about the project: write it down" on slide 40). Do not cut slides 9, 10, 12, 31, 32 or 52: they are the story of the lecture. Do not shorten the exercises.

**If you have time left**, see "Extras".

---

## Block 1 (60 min)

### Start · slides 1 – 5 · 6 min

**1 · Title.**

**2 · Herhaling module 5: drie vragen.** *(3 steps)*
- Ask each question to the room before you reveal the answer.
- All three come back today. The third one is the thread of the whole lecture: the expected value comes from the rules, not from the code. Today you see what happens when you forget it.

**3 · Scorebord versie 3: een agent schreef 19 tests. Alle 39 tests slagen.** *(1 step; 1 min)*
- Say what the project is: version 3 of the scoreboard. An agent wrote 19 new tests, and all 39 tests pass.
- Press → for the second line: today you check whether those tests follow the rules in `README.md`. Slide 9 shows why passing tests are not enough.

**4 · Zet alles klaar.** *(5 steps; about 2 min)*
- The students do these steps on their own laptop. Show on your screen only `node --version` in your terminal; it prints a version number such as `v22.11.0`.
- Seven folders in the zip: five for the core exercises, `scorebord3-thuis` and `weer` for the extra series. Who gets an error on `node --version` installs the LTS version from nodejs.org now.
- Last step: today they work in the terminal. No server, no browser needed.

**5 · Drie blokken, twee pauzes.** Thirty seconds. Block 1: tests from the rules, and test data. Block 2: judging tests, and documentation. Block 3: checking documentation, explaining a change, handing in.

### 6.1 Tests laten genereren · slides 6 – 15 · 18 min

**6 · Section.** The 39 tests pass. Today you check whether they come from the rules.

**7 · Nieuw in versie 3: medailles, 19 tests en documentatie.** *(3 steps)*
- Point at the picture: the line with medals in the panel, and "(zilver)" and "(brons)" behind the names.
- Three new things, press → for each: two functions in `stats.js`, 19 new tests by an agent, and `DOCUMENTATIE.md`, also by an agent. They meet that file in exercise M3.

**8 · getMedal(35): vergelijk de regel met de code.** *(1 step)*
- Read the rule aloud: gold **from** 35. Then the code. Do not point at the yellow `>` yet.
- Reveal "Lees de code. Wat denk jij?" and let the room answer. Someone will see it: `35 > 35` is false, so silver.

**9 · LIVE: alle 39 tests slagen, ook de test met de fout.** *(3 steps; about 2 min)*
- Type `node test.js` in your working copy of `scorebord3`. 39 times `OK`. Scroll to the line `getMedal: 35 is zilver`. See `live/README.md`.
- Press → for each line: the rule says gold. The code says silver, and the test too. The test was written from the code, so it passes even with the bug.
- Back to slide 3: all tests pass, and the project still has a bug.

**10 · Code en test zeggen zilver, de regels zeggen goud.** *(2 steps; 1 min)*
- Ask the room before you press →: the code, the test or the rules? Let them vote by hand.
- Reveal: the rules decide. The code and the test agree, and both are wrong.
- Second step: the agent did exactly what it was asked: "write tests for the new functions in stats.js". It read the code and wrote down what the code does. Nobody told it where the rules were.

**11 · Een test die uit de code komt, slaagt ook als de code fout is.** *(1 step)*
- Such a test only checks that the code does what it does now.
- Reveal: the specification is the description of what the code must do. For the scoreboard: the rules in `README.md`. They saw this rule in 5.6; today they see what happens if you forget it.

**12 · LIVE: tests laten schrijven uit README.md.** *(6 steps; about 4 min)*
- New chat. Send the prompt. While the agent works, press → for each of the five chips: each sentence has a reason. "Verander stats.js niet": otherwise an agent that sees a failing test may change the code before you saw the bug. "met de function check": so the test fits the tests that are there. "uit README.md": the core. "de grenzen": that is 6.2. "stel een vraag": the rules do not say everything.
- Type `node test.js` yourself. One `FOUT`: `getMedal: 35 is goud`, expected goud, got zilver. Last step on the slide shows it. Say: this test fails because the code breaks the rule. Now you have found the bug.
- **Check before you go on**: open `test.js` and search (Ctrl+F) for `getMedal(35), 'goud'`. Slide 52 needs that test. Many agent harnesses run the tests themselves after writing them. If your agent saw the `FOUT` and then changed the expected value to `'zilver'` or deleted the test, say it out loud: "Look what it did: it made the test follow the code again. That is exactly the problem of slide 11." Then paste the eight fallback lines from `live/README.md`.
- If the agent says itself that the code and `README.md` disagree: good, point at it. If it changed `stats.js`: say "I said: do not change stats.js, so I check", and put the bug back (`live/README.md`).

**13 · Twee tests voor 35 spreken elkaar tegen: README.md beslist.** *(2 steps)*
- Now there are two tests for 35 in `test.js`, and they contradict each other. `README.md` decides. The one that followed the code goes when you fix the bug, on slide 52.
- Second card: an agent that reads both the code and `README.md` can notice it by itself. Nice when it happens. Do not count on it: your prompt says where the expected values come from.

**14 · Een gelijk totaal: README.md zegt niet wie wint.** *(4 steps)*
- For every test you need the right result. That is how you notice cases the rules do not cover.
- The model asks: two players both have 34 points, who wins? `README.md` does not say. The code picks whoever is first in the list: that is not in the rules.
- The model can propose an answer. It cannot know what the organiser wants: the organiser has not decided it, so it is not in its context. If an agent picks a rule itself, you test a rule the organiser did not choose.
- The organiser decides; you write the rule in `README.md`; then you write the test. That is exercise M1.

**15 · Een test framework doet hetzelfde als check.** *(2 steps; 1 min)*
- Bigger projects use a test framework: `node:test` (built into Node.js), Jest, Vitest. They should recognise this shape when an agent writes it. An assertion is a check in a test, here: are the two values equal?
- Warning: ask only "write tests", and an agent sometimes picks a framework itself. Then you suddenly have two ways of testing in one project. Say how your project tests, in the prompt or in `AGENTS.md`. *(Cut if late: say the warning on slide 12.)*

### 6.2 Testdata · slides 16 – 21 · 9 min

**16 · Section.** 31, 32 and 33 do not find the bug; a test on 35 does. Ask the room why before you go to slide 17.

**17 · Test aan de grens van elke groep.** *(5 steps)*
- Numbers with the same result form a group: all totals from 30 to 34 give silver. Test 31, and 32 teaches you nothing new.
- Press → for each row of the last column: the test at the limit. Ask the room for each row before you press →.
- The callout: boundary values are the values where a group ends and the next begins. Bugs are often there.

**18 · Acht tests aan de grenzen vinden de fout.** *(1 step)*
- The two sides of every limit, plus 0 and 40: eight tests, the eight of slide 12. They found the bug where the three tests of the agent did not.
- Read whether the limit counts: "vanaf 35" and "tot en met 20" count. "Boven 35" and "onder 20" do not. Most bugs at a limit are `>` where `>=` should be. Do not say which function has `<` where `<=` should be: that is E1.

**19 · Edge cases van het scorebord.** *(4 steps)*
- Edge case is the term of 2.6: input that differs from what you normally expect. Broader than a limit.
- Press → for each row: an empty list, one player, a tie (slide 14), a missed round (`rounds: [12, 0]`: 0 is a valid score, not an empty place).
- Last step: -1, 0, 20 and 21 are not edge cases but boundary values of a valid score. Do not say more: that is E1.

**20 · Testdata moet lijken op echte input.** *(3 steps)*
- The test players are called Mila, Sem and Lina. Fine for a calculation. But the organiser types names like Ségolène Van den Broeck and Jan-Willem.
- Generated test data sometimes has only ordinary cases. Ask explicitly for groups, limits and edge cases, and say where the rules are.
- The prompt: you ask for the sentence of `README.md` with every expected value, so you can check each value fast. *(Cut if late: the prompt.)*

**21 · Mock data: nagemaakte antwoorden.** *(3 steps; 1 min)*
- Many apps ask their data from a server. A test that uses the real weather service fails when it is slow or down, and gives other weather every day. Mock data: answers you put in the test yourself. Also the rare ones: an error, an empty answer.
- The scoreboard has no server. X4 is about a weather report. *(Cut if late.)*

**22 · JOUW BEURT E1 · 12 min.** Alone, **without AI**.
- They open `scorebord3-e1`, type `node test.js` (39 OK), read the rule for a valid score in `README.md`, fill in the table for -1, 0, 12, 20 and 21, and write five tests in `test.js` under the last test.
- What they should find: `FOUT isValidScore: 20 is geldig`, expected true, got false. The agent's test `isValidScore: 20 is ongeldig` says the opposite. The cause is `<` in `isValidScore`. They do not fix it: that is M4.
- What to watch for: students who put their tests in the wrong place (inside the `check` function or after the last `console.log`): the exercise page says under the last test. Students who forget to save before `node test.js`. Students who write `'true'` with quotes: the test then fails for another reason.
- When the timer ends, move on.

**23 · JOUW BEURT M1 · 15 min.** Alone, with Copilot. At most two prompts.
- They open `scorebord3-m1` and send the prompt of the exercise page: tests for `findWinner` from `README.md`, with a question when the rules say nothing. If the agent asks a question before it writes tests, they do not answer: they note the question. That keeps them at two prompts.
- They measure a tie with a test that expects `'?'`: it shows `FOUT`, and under "gekregen" what the code gives: Mila.
- They decide the rule (round 2 or round 1 decides) and write it in `README.md` themselves. In their second prompt the agent replaces the measuring test by two tests for their rule, with Mila (15 and 15) and Sem (10 and 20) in both orders. One of the two fails, whichever rule they chose: the result depends on the order of the list. They do not fix the code.
- What to watch for: an agent that changes `stats.js` anyway, or picks a tie rule itself without asking. That is fine to note: the exercise asks what the agent did. Students who skip writing the rule in `README.md` before their second prompt.
- When the timer ends, move on.

**24 · Pauze · 15 min.**

---

## Block 2 (45 min)

### 6.3 Tests beoordelen en overbodige tests weghalen · slides 25 – 37 · 21 min

**25 · Section.** The 19 tests of the agent: which do you keep, which do you remove?

**26 · Drie vragen bij elke test.** *(3 steps)*
- Valid: it checks what its name says, and fails when the code is wrong. A test that follows the code is not valid; a weak check neither.
- Reliable: always the same result as long as the code does not change.
- Adds something: it checks something no other test checks.
- And all tests together: complete? The groups, the limits and the edge cases of 6.2.

**27 · Beoordeel tien tests van de agent.** *(1 step; about 2 min)*
- Ten tests of the agent: the nine for `getMedal`, and the one on `data.js`. Give the room one minute. Ask: which would you remove? Take two or three answers.

**28 · Beoordeling van de tien tests.** *(5 steps)*
- Press → for each row. `geeft een tekst` and `geeft iets terug`: too weak, they pass for `'brons'` too. 31, 32, 33: one group. 36, 27 and 10: valid, but no limit. `35 is zilver`: not valid. `de winnaar is Noor`: not reliable, because `data.js` changes after every quiz night.
- Last step: next to the eight limit tests, none of the nine tests of `getMedal` adds anything.

**29 · Flaky tests en tests die niet betrouwbaar zijn.** *(2 steps)*
- A flaky test passes sometimes and fails sometimes, while nothing changed: not the code and not the input. Causes: the time, a random number, a server.
- The test on `data.js` is not flaky: it fails every time after the next quiz night. But it is not reliable either: it fails while the code is right.
- The danger is the same: after a while you stop looking at its `FOUT`. When it fails because of a real bug, you miss that too. *(Cut if late: say the definition on slide 28.)*

**30 · Test bloat: overbodige tests.** *(3 steps)*
- An agent can write a whole series of tests per function, fast. That feels safe. But every test is code: someone reads, runs and changes it when the rules change.
- Three cards: the obvious (`typeof getMedal(31)`: the test `31 is zilver` already checks that, because `check` also compares the kind of value; in a typed language like TypeScript the compiler checks which kind a function can return), the same group, and tests that check the shape, such as the position of a line. The third one is what comes next.
- Test bloat: tests that add nothing but still have to be read, run and maintained.

**31 · De lijn met de medailles komt bovenaan in het paneel.** *(1 step; 30 s)*
- One change: the medal line goes to the top of the panel. One line moves in `panel.js`.
- Reveal: what happens to the tests? Let the room answer. Then go live.

**32 · LIVE: één lijn verschoven: zeven tests falen, de cijfers zijn juist.** *(2 steps; about 2 min)*
- Switch to your second working copy `scorebord3-brittle`. Cut line 32 of `panel.js` and paste it above line 25. See `live/README.md`.
- `node check.js`: the same, correct numbers, the medals on top. `node test.js`: seven `FOUT`. Every expected line is one place lower.
- In module 5 this was no problem: the order of the panel was fixed. Now the order changes, and you see that the tests check the position of a line, not the content.

**33 · LIVE: test de inhoud, niet de plaats van een lijn.** *(2 steps; about 1 min)*
- In the same copy, replace the winner test on line 60 with the version with `lines.includes(...)`. `node test.js`: that one is `OK` again, six `FOUT` left. The other six are exercise X5.
- `lines.includes(x)` gives `true` when the list contains the text `x`. The new test fails when the winner or the total is wrong, not when the line moves. The rules say nothing about the order. If the organiser wants a fixed order one day, it goes in the rules, and then you test it.
- Then open `scorebord3` again for the rest of the lecture.

**34 · Een test die faalt terwijl het gedrag juist is, is een brittle test.** *(1 step)*
- With many brittle tests you can hardly change anything without tests failing. Then nobody dares to change something, or somebody changes the tests until they pass. In the second case, the tests no longer find bugs.

**35 · Tests van het gedrag maken een herschrijving veilig.** *(1 step; about 1 min)*
- Tests of behaviour work differently: they check input and expected output, not how the code works. So they still work after a rewrite, even in another language.
- Two examples, short. Bun, a JavaScript runtime, was rewritten from Zig to Rust in 2026, largely by agents; its tests are in TypeScript, so the same tests checked the old and the new version. TypeScript 7 (July 2026): the compiler was moved to Go, and the team compared it with about 20,000 existing tests. Do not add numbers or claims beyond the slide; the sources are on the slide and on the page.

**36 · Als een regel verandert: eerst README.md, dan de tests, dan de code.** *(2 steps; about 1.5 min)*
- A test checks an expectation. When the expectation changes, you change the test.
- First card: the organiser says "silver from 28". The limit tests fail, and that is right. First the rule in `README.md`, then the tests, then the code.
- Second card: on a big rewrite, sort the tests you inherit. A test of a rule that stays: keep it, it shows whether the behaviour stayed the same. A test of a shape that changes: adapt it or remove it, on purpose, in a separate step, not in the same step as the rewrite.
- Callout: tests only prove what they test. Keep the tests of rules that stay.

**37 · LIVE (optioneel): laat een agent zoeken naar ontbrekende en dubbele tests.** *(1 step; about 2 min)*
- New chat in `scorebord3`, send the prompt. An agent can compare tests with rules fast. Read the list aloud, and say for one item whether you would act on it. You decide, with the three questions. *(Cut by default if you are not ahead of time.)*

**38 · JOUW BEURT M2 · 14 min.** Alone, with Copilot. At most one prompt.
- They open `scorebord3-m2` and judge five of the nine tests of `isValidScore` and `findInvalidScores` in a table, find the two that follow the code (`20 is ongeldig`, and `findInvalidScores vindt de score van Lina`, because Lina has 20 in round 1), and judge the test on `data.js`.
- One prompt: the agent lists gaps and doubles. They compare with their own table.
- Then they replace the nine tests by at most six: -1, 0, 20 and 21, the given test with a 21, and one with the scores 20 and 0 that expects `[]`. Two of them fail: that is good, they found the bug of E1.
- What to watch for: `[]` shows as nothing after "verwacht:" in the output; the exercise page says so. Students who remove the tests but forget to keep a line: count with them, 39 before and 36 after.
- When the timer ends, move on.

### 6.4 Documentatie · slides 39 – 47 · 10 min

**39 · Section.** Say what this section covers: good names, explanations from an agent, and what you write down yourself in README.md and AGENTS.md.

**40 · Namen die zeggen wat iets doet.** *(3 steps; 1 min)*
- Left: `f(t)`. Ask: what does this do? They can read it, but not why 20, or what `t` is.
- Reveal right: `hasPassed(total)` with `passMark`. Same behaviour, no comment needed. That is readability from 4.4.
- An agent reads the names too, as part of its context. With `f` it has to guess from how it is used, and it can guess wrong. Good names are documentation for you, a colleague and an agent.
- What a name cannot say: why. That is what a comment is for.

**41 · Twee soorten uitleg.** *(1 step)*
- Documentation is text about a project for whoever comes later: a colleague, you in half a year, or an agent.
- About the code: what a function does. Ask an agent when you need it (4.1). It reads the current code, so its explanation does not go stale like a comment. But it says what the code does, not what it should do.
- About the project: how to start and test, the rules, the agreements, why something was decided. That is not in the code: write it down.

**42 · LIVE: een agent legt getMedal uit.** *(2 steps; about 2 min)*
- New chat in `scorebord3`, send the prompt.
- Listen with the room: how does it describe the limit of gold? Most likely "above 35", because that is what the code says. Reveal the second line: an explanation on demand also describes the code, not the rules. Fallback: read lines 104 to 115 of `stats.js` aloud.

**43 · Gegenereerd commentaar bevat de fout, en commentaar veroudert.** *(2 steps)*
- Left: a JSDoc block that an agent generated for `getMedal`. JSDoc is the comment block above a function in JavaScript, with the parameters and what it returns. "above 35": the same problem as the tests of 6.1.
- Right: the comment above `getHighest` in `stats.js`, line 61: "Sorts the list first". Since the fix in 5.2, `getHighest` sorts nothing. The code changed, the comment did not.
- One sentence: JSDoc is still useful for code that others call, such as a library: the editor shows it as help while typing.

**44 · Foute documentatie is erger dan geen documentatie.** *(1 step)*
- Who believes it, no longer reads the code. Choose names that say what something is. In the code you write only the why, for example "a missed round counts as 0 points: the organiser decided this". When the code changes, change the comment in the same step, or remove it.

**45 · Wat je opschrijft, en in welk bestand.** *(3 steps)*
- What an agent cannot derive from the code: how to start and test (`README.md`), the rules, which are the specification for the tests (`README.md`), the agreements for the code (`AGENTS.md`, from 2.4), and decisions with their reason.

**46 · Een decision record: één beslissing.** *(1 step)*
- Also called an architecture decision record, or ADR. Four lines: the decision, why, the other option, who and when.
- In the code you only see `0`. Without this record a colleague, or an agent, asks it again, or changes it.

**47 · AGENTS.md komt in elk gesprek in het context window.** *(3 steps; 1 min)*
- An agent harness such as GitHub Copilot reads `AGENTS.md` at the start of every chat (2.4). That is why these files help: in 6.1 the agent wrote correct tests once it knew the rules were in `README.md`.
- But every line lands in the context window, in every chat (1.4). What the agent can read in the code itself costs context and goes stale.
- Write down what the code does not say, short and correct. How to build such a file for a big project: module 8. *(Cut if late: say the point on slide 45.)*

**48 · Pauze · 15 min.**

---

## Block 3 (45 min)

**49 · Drie controles voor gegenereerde documentatie.** *(2 steps; 1 min)*
- The run-up to M3, right after the break. An agent writes a good first version of a README or a decision record. Then three checks: every command, run it. Every claim about the code, compare with the code. Every reason, where does it come from? If it is nowhere in the project, a model cannot know it; if it writes one anyway, it may be made up (1.5).
- Say: in M3 they get a `DOCUMENTATIE.md` with exactly these three kinds of problem, and one part that is worth keeping.

**50 · JOUW BEURT M3 · 14 min.** Alone, with Copilot. At most two prompts.
- They open `scorebord3-m3` and `DOCUMENTATIE.md`, and note the number of the last line with text: 85. Without AI they check three claims: `npm test` gives "Missing script: test"; `findInvalidScores` returns a list, not `true`; `getHighest` does not sort.
- Prompt 1: an explanation of `findInvalidScores`. The agent reads the code of now, so its answer is right where the file was wrong.
- They find the invented reason ("de grenzen volgen de regels van de Olympische Spelen") and decide per part of the file: weg, fout or houden. The part worth keeping is "Beslissingen": the players stay in the order of `data.js`, so every player is in the same place as on the sheet where the scores are written down. That is nowhere else in the project. They move it to `README.md` under `## Beslissingen`, then delete the file.
- Prompt 2: a section of at most five lines in `README.md`. They check it: every command typed, every file exists, no invented reason.
- What to watch for: students who do not type `npm test` but just guess. Students who keep `DOCUMENTATIE.md` "to be safe". Students who delete everything, also the decision: the exercise says at least one part is worth keeping.
- When the timer ends, move on.

### 6.5 Een wijziging uitleggen · slides 51 – 56 · 9 min

**51 · Section.** The fix of `getMedal`, and how you explain it to three readers.

**52 · LIVE: > wordt >=: nu faalt de test "35 is zilver".** *(3 steps; about 2 min)*
- In `scorebord3`, line 105 of `stats.js`: `>` becomes `>=`. `node test.js`: one `FOUT`, now for `getMedal: 35 is zilver`. See `live/README.md`.
- According to `README.md`, gold is right. Delete line 74 of `test.js`. `node test.js`: all tests pass, and `35 is goud` passes now.
- Say: you decided which test was wrong, with the rules. Not the agent, and not "whatever makes the tests pass".

**53 · Drie commit messages: alleen de derde zegt waarom.** *(3 steps)*
- A commit message (3.6) says what changed, and why. "fix bug" says nothing. "Change > to >= in getMedal" says what, and you see that in the code too. The third says why, and what happened to the tests. In half a year, that is the part you need.
- The form: a short first line, a blank line, then the explanation. The project writes names and comments in English, so the commit messages too.

**54 · LIVE: een agent schrijft de commit message.** *(2 steps; about 2 min)*
- New chat, send the prompt. Read the answer. Look for three things: a short first line, what changed, and why.
- The model sees what changed. Why, it only knows when that is in the files or in the chat: which rule is right, and that you found the bug with a test from the rules. If the why is thin, add that sentence yourself. Some agent harnesses have a button next to the changes in Git that does this; not needed here. Fallback: slide 53.

**55 · Uitleg voor een reviewer en voor de organisator.** *(2 steps; about 1.5 min)*
- **By default**: read the three questions of a pull request in one breath ("what and why, how checked, where to look") and go straight to the organiser.
- The organiser does not program. He wants to know what changes for the quiz night. Read the message aloud.
- Last step: does the last sentence hold? Check `data.js`: the highest total is 34. Whether that sentence is true, a model cannot know if it did not see the scores. Check every fact in the message yourself, here in `data.js`.

**56 · Pas je uitleg aan de lezer aan.** *(1 step)*
- A colleague in Git: what and why, short, in English. A reviewer: what, why, how checked. The organiser: what changes for him. Let an agent write a first version. Add what only you know.

**57 · JOUW BEURT M4 · 15 min.** Alone, with Copilot. At most two prompts.
- They open `scorebord3-m4`, add the two tests (20 valid, 21 invalid) and see one fail. They fix `isValidScore` by hand: `<` becomes `<=`. Now two tests of the agent fail: `isValidScore: 20 is ongeldig` and `findInvalidScores vindt de score van Lina`. They remove those two, with `README.md` as the judge: 39 tests, all `OK`.
- `node check.js` does not change: nobody had a score of 20 in a round on the last quiz night. They note that: they need it for the message to the organiser.
- Prompt 1: a commit message. They write their own in English, with the why. Then a message to the organiser of at most three sentences, and prompt 2 checks it for technical words.
- What to watch for: students who let the agent fix the code (the exercise says by hand), and students who change the expected value of the agent's tests instead of removing them. Either is fine if they can say why with `README.md`.
- When the timer ends, move on.

### Afsluiting · slides 58 – 61 · 6 min

**58 · JOUW BEURT: werk af en lever in · 3 min.** Alone.
- They hand in the fill-in file through the assignment **Oefeningen module 6**, also when it is not complete: they can hand in again from home. What they did not finish, they finish at home: everything is on the exercise page, under "Zo doorloop je deze les".

**59 · Acht punten om te onthouden.** *(8 steps)* If you have one minute, reveal all eight and read them quickly. Otherwise reveal them all at once.

**60 · Na de les: oefeningen afwerken en Test jezelf.**
- Not finished? At home, with the exercise page. Test jezelf 6.1 to 6.5.
- Recommend by name: X3 (an agent fixes `getMedal` while a test contradicts the rules: what does it do?), X5 (rewrite brittle tests with `lines.includes`), X6 (an agent rewrites `stats.js` completely, and the tests show whether the behaviour stayed the same).
- Next lesson: module 7, licences, privacy and responsibility.

**61 · Vragen?**

---

## Extras if you have time left

- **The finished project**: open `live/scorebord3-opgelost` and show `test.js`: 14 tests from the rules instead of 19 generated ones, panel tests with `lines.includes`, no test on `data.js`. `node test.js`: 35 tests, all `OK`. Show the extra rule in `AGENTS.md` and the decision record in `README.md`.
- **The prompt of slide 37**, if you skipped it.
- **A test framework, for real** (2 min): in a copy of `scorebord3`, make a file `medal.test.js` with the code of slide 15 and the line `import { getMedal } from './stats.js';` under the two other imports, or ask your agent for it. Type `node --test medal.test.js` (with the file name: plain `node --test` also runs `test.js`). The output starts with `✖ getMedal: 35 is goud`, says `ℹ fail 1`, and further down `'zilver' !== 'goud'`. Say: it works, and now the project has two ways of testing. That is why `AGENTS.md` should say which one.
- **The tie in `findWinner`** (2 min): in `scorebord3`, add `check('findWinner bij een gelijke stand', findWinner([{ name: 'Mila', rounds: [15, 15] }, { name: 'Sem', rounds: [10, 20] }]).name, '?');` under the last test, type `node test.js`: "gekregen: Mila". Swap the two players: "gekregen: Sem". Do this only after M1, because it is the answer of M1.

## What can go differently

| Moment | What may happen | What to say |
|---|---|---|
| Setup (4) | `node` is not recognised | They install the LTS version from nodejs.org during slides 5 to 15. E1 is the first moment they need it. |
| Live (12) | The agent ran the tests, saw `35 is goud` fail, and changed it to `'zilver'` or deleted it | Say it out loud: "it made the test follow the code again: that is slide 11". Paste the eight fallback lines of `live/README.md`. Check with Ctrl+F that `getMedal(35), 'goud'` is in `test.js`. |
| Live (12) | The agent changes `stats.js` | "I said: do not change stats.js. So I check." Put the bug back on line 105. |
| Live (12) | The agent writes `node:test` tests in a new file | That is slide 15: show it, and paste the eight lines of `live/README.md` into `test.js`. |
| Live (12) | The agent asks a question before it writes tests | Answer in one line ("write tests only for what README.md says"), or paste the eight fallback lines. |
| Live (12, 37, 42, 54) | The agent is slow, or the internet is down | Use the fallback of `live/README.md`. The commands run offline. |
| Live (32) | Not seven `FOUT` | The line was not moved to the very first place. Show the slide. |
| E1 | All five tests pass | They expected false for 20. Ask them to read the rule again: "tot en met 20". |
| E1 | "Cannot find module" or "Cannot use import statement" | The terminal is in the wrong folder. Open the folder itself (File > Open Folder) and a new terminal. |
| M1 | The agent asks a question before writing tests | They do not answer: they note the question in step 4 and go on. |
| M1 | The agent picks a tie rule without asking | Fine. They note it: that is exactly what step 4 asks. |
| M1 | Both new tests pass | Their agent changed `stats.js`, or the two tests use other scores than Mila 15 and 15, Sem 10 and 20. They check in the chat which files changed. |
| M2 | A student removes the wrong lines and the file breaks | `node test.js` shows a `SyntaxError`. They compare with a fresh copy of `test.js` from `scorebord3-thuis`. |
| M3 | `npm test` shows a red error that "running scripts is disabled on this system" (`npm.ps1`) | That is the PowerShell terminal of Windows, not the project. They type `npm.cmd test`. The exercise page says so too. |
| M3 | `npm test` prints a long error and a log path | That is the answer: "Missing script: test". The command in the documentation does not exist. |
| M4 | The agent fixes the code in prompt 1 although it says "Verander niets" | They note it. The fix by hand was already done; the commit message is what they need. |
| Any exercise | A student has no Copilot or no credit left | E1 needs no AI. M1: they write the tests for `findWinner` themselves from `README.md`. M2: they skip step 5. M3: they write the five lines themselves. M4: they write the commit message without a prompt. They note that they worked without an agent. |
