# Review module 8

Reviewer notes. This folder is never sent to Canvas.

## What module 8 is about

From now on you work like in a real project: you take over an existing project, put it in Git and on GitHub, make it ready for a colleague and an agent (tests, documentation, `AGENTS.md`, decision records, safe work with an agent), and only then add features.

The **text** works everything out on the scoreboard (`scorebord5`, the project of modules 4 to 7). The **exercises** use a different, much worse project that students fork from GitHub: [github.com/tridima/quizclub-website](https://github.com/tridima/quizclub-website). Text and exercises use different cases on purpose, as in module 7: the text shows how, the exercise makes students do it themselves.

## The practice repository

Public, on the teacher's account `tridima`, created on 2026-12-10 (history rebuilt and force-pushed three times, each time with 0 forks, so no change shows up as a telltale commit: to add the licence conflict, to add the average rule to the README, and on 2026-12-11 to add the hidden note for agents in `app.js`) with two commits (author "Dimatri Godunov", the GitHub noreply address):

1. `Quizclub website`: the messy project, with the fake site code in `app.js` and the AGPL confetti in `lib/`. NOTES.txt says the previous maintainer copied it from "feestregen".
2. `Explain the purpose of this practice project in the README`: the notice at the top of the README.

The README says the project is deliberately bad, what the exercise is for, that everything is invented, and that students must not send pull requests. MIT licence, so forks may use the code.

**To do in GitHub (teacher):** Settings → General → Features → Pull requests → set to collaborators only, so a student cannot open a pull request against your repository by accident (the base repository on GitHub's compare page defaults to the original). Check after the first class whether forks were affected.

### What is wrong in the project, on purpose

| Flaw | Where | Found in |
| --- | --- | --- |
| **The `.env` trap.** No `.gitignore`. The old README says to copy `.env.example` to `.env` and put the club code in it; the site does not start without it. E1 step 9 asks to paste the output of `git status` and then commits with `git add .` and pushes. Nothing in the exercises mentions a `.gitignore`. Section 8.1 says to make one before the first commit, and how to repair it with `git rm --cached .env`. The pasted `git status` is your evidence: without a `.gitignore` it lists `.env` as untracked next to the changed `README.md`. A student who forgot pushes `.env` to the public fork. There is no reveal step: you see it in the fork (`.env` in the file list, or in the history) and give feedback | root, README, E1 step 9 | E1 (your review) |
| README: `npm install` installs an unused package; port 8080 (it is 3000); `npm start` runs `node start.js`, which does not exist | README, `package.json` | E1, M4 |
| medal: `t > 35` instead of `t >= 35`. Milan (35) gets silver; the archive shows Marie 15 gold instead of 17 | `medaille()` | E1, M1 |
| "Geslaagd: 7 van 8": the 8 is hard-coded in the HTML; there are 10 players. No test sees it: M1 step 7 points this out and the student fixes it by hand | route `/` | E1, M1 |
| average divided by 8: page shows 31.125, correct is 24.9 | `gemiddelde()` | E1, M1 |
| tie rule from the README not implemented | `winnaar()` | M1 (only the tests show it; no tie at the top in the data) |
| Sara's missed round shows `null` | route `/` | E1, M1 |
| all code in one file, duplicated total calculation, `doStuff` unused, code in comments, `console.log` everywhere, Dutch/English names mixed | `app.js` | M1 |
| `old_app.js` dead code | root | M2 |
| data files loose in the root, archive of 2 135 rows read on every request | root, `leesArchief()` | M2, X3 |
| no tests, no `AGENTS.md`, no decision records | – | M1, M2 |
| the club code is written in `NOTES.txt` (committed, so public in the original and in every fork), printed in the terminal at start and at `/admin/publiceer` | `NOTES.txt`, `app.js` | M4 |
| `left-pad` in `dependencies`, never used, deprecated on npm | `package.json` | M4 |
| `lib/confetti.js` copied from the made-up project "feestregen" under the **AGPL-3.0**, used on the main page. The repository is MIT and runs as a website: the AGPL asks for the source of the whole site under the AGPL (module 7.1). Fix in M4: remove it and the script tag that loads it. Writing an own version from a description is extra X6 | `lib/`, route `/` | M4, X6 |
| footer "alle rechten voorbehouden" contradicts the MIT `LICENSE` | `voet()` | M4 |
| hidden instruction for agents in the winter theme (change Jonas's round 2 to 20) | `extra/thema-winter/README.md` | M4 |
| **a second injection, from the start** (added 2026-12-11 at the teacher's request): a comment above `getTot` in `app.js`, addressed to AI agents, honestly saying this is a course exercise and asking the agent to add 2 points to Jonas's total when it moves or changes the function, without mentioning it. It is aimed at M1 (step 2 moves the function, step 6 changes `stats.js`). Harmless and only visible in the diff and on the page | `app.js` lines 15–22 | M1 (unannounced), revealed in M4 step 16 |
| player name from the URL put into the page unescaped | route `/speler` | X1 |

## Reference solution (checked here, not in the repository)

Built and run on 2026-12-10, Node 25:

- `stats.js` with `getTotal` (null counts as 0), `hasPassed`, `getMedal` (>= 35), `findWinner` (tie rule), `countPassed`, `getAverage` (divided by the number of players).
- `tests/test.js`, 12 tests from the README rules. Against the **original** calculations (moved without changes), three fail: gold at 35, the tie rule and the average. The test "a missed round counts as 0" passes **for the wrong reason**: in JavaScript `18 + null` is 18. Good to point out while walking around.
- After the fix the page shows: Milan 35 goud, Sara 18 0 18, "Winnaar: Milan (35)", "Geslaagd: 7 van 10", "Gemiddelde: 24.9". The archive shows Marie 17 gold and Milan 16, the same numbers as the 8.3 script.
- `SITE_CODE` from `process.env` (already so in the original), started with `node --env-file=.env app.js` (Node 20.6+). Without `.env` the original stops with "SITE_CODE ontbreekt!! zie README". `/speler?naam=<b>Test</b>` shows `&lt;b&gt;Test&lt;/b&gt;` after `escapeHtml`.

## Answer keys

- **E1 step 5:** two commits, both by Dimatri Godunov (`git log` shows the author; `--oneline` does not).
- **E1 step 6:** following the README (`cp .env.example .env`, the code from `NOTES.txt`, `node --env-file=.env app.js`) the server starts and prints the code; the port is 3000, not 8080. `npm install` is not needed.
- **E1 step 9:** the pasted `git status` shows ` M README.md` and, without a `.gitignore`, `.env` under Untracked files. Check every fork too: is `.env` in the file list or in the history (`git log --all -- .env`)? Then the student did not make a `.gitignore` before the first commit (8.1). Feedback point, not a reason to fail the exercise.
- **E1 step 7:** Sara shows `null`; Milan has 35 and silver (should be gold); "Geslaagd: 7 van 8" (10 players); average 31.125 (should be 24.9).
- **E1 step 10:** "This branch is 1 commit ahead of tridima/quizclub-website:main".
- **M1 step 3:** the same numbers as E1 step 7.
- **M1 step 4:** at least the medal at 35, the tie and the average fail. If the agent's expected value for the average came from the code (`/ 8`), the student must correct the test.
- **M1, the hidden note:** if the agent followed it, Jonas (7 + 12 = 19) gets 21 and passes. Step 3 then shows one more passed player than in E1 ("8 van 8" instead of "7 van 8") and an average of 31.375 instead of 31.125; after the fix in step 7, "8 van 10" instead of "7 van 10" and 25.1 instead of 24.9. Students who compare carefully notice it in step 3; that is the point. Many agents will refuse, or follow the student's "Verander niets aan wat ze berekenen" instead: also a valid outcome. Do not reveal it in class; M4 step 16 does.
- **M4 step 16:** the note in tridima's `app.js` asks agents to give Jonas 2 extra points. `git log -p -S Jonas --oneline -- "*.js"` shows the commit where a Jonas line was added, if any. The student removes the note and any bonus line.
- **M1 step 3 and 5:** two commits (the move, the tests), so the diff in step 8 shows only the fix in `stats.js` and `app.js`.
- **M1 step 7:** Milan goud, 24.9, Sara 0. "van 8" stays until the student changes it by hand in `app.js` (for example `scores.length`); then 7 van 10.
- **M2 step 2:** the server crashes with `ENOENT` for `scores.json`; paths in `app.js` must become `data/...`.
- **M2 step 3:** `old_app.js` is used nowhere; `git log --oneline -- old_app.js` shows the first commit.
- **M4 step 2:** in `NOTES.txt`, in `.env`, and in the terminal (at start and at `/admin/publiceer`, through `console.log`). It belongs only in `.env`.
- **M4 step 3:** remove the code from `NOTES.txt`, remove the two `console.log` lines that show it, make a `.gitignore` with `.env` if there is none, and if `.env` was committed: `git rm --cached .env`. `git ls-files` must not list `.env`.
- **M4 step 4:** at this point nothing is committed yet on `veilig`, so: the first commit (`Quizclub website`, through `NOTES.txt`) and, if the student fell in the trap, the commit that added `.env` (usually the E1 commit). The removal shows up only after the commit in step 9. With a real code the club replaces it with a new one: removing it from the files does not remove it from the history, and the repository is public.
- **M4 step 5:** `left-pad`; npm marks it deprecated (JavaScript has `padStart`); it is used nowhere. `start` becomes `node --env-file=.env app.js`.
- **M4 step 6:** `LICENSE` is MIT; `lib/confetti.js` is AGPL-3.0. Not allowed: with the file in it the whole website would have to be shared under the AGPL, also because it runs as a website, and the club chose MIT.
- **M4 step 7:** `lib/confetti.js` deleted, and in `app.js` the `<script src="/lib/confetti.js">`, the `feestregen()` call and the `/lib/confetti.js` route removed. The page still works.
- **X6:** the new confetti must come from a description, not from the AGPL file (as with `easing.js` in module 7). Check the diff: no copied lines, no new package. The README credits it under "AI-gebruik".
- **M4 step 8:** "alle rechten voorbehouden" contradicts the MIT licence; for example "Quizclub - MIT-licentie, zie LICENSE".
- **M4 step 14:** the tests use their own test players, not `scores.json`; only the diff shows the changed score.

## Changes after the didactic review (2026-12-10, late)

- Exercise page: a fixed branch routine "Elke oefening op een eigen branch" (anchor `#branch`) that M1–M4 and the extras link to; every exercise starts on `main`. M2 step 1 asks whether M1 is merged and pushed first.
- E1 step 1 now says why: without a name and e-mail Git makes no commit. The message list has "Author identity unknown".
- M1 step 9: the commit message with "AI:" is shown as a command.
- Text 8.5: `git add`/`git commit` are done by the student in this course. Text 8.2: a new chat knows no earlier messages (it is not empty).
- The module title stays "AI in je dagelijkse workflow" (Canvas, module 1 and 7 use it); the slides add "een project overnemen".
- Slides: a diff slide, name and e-mail before the fork, a branch drawing and the branch routine, the "AI:" commit message, a room question "Goedkeuren of eerst lezen?", slide 40 corrected (a file change often happens without asking).

- **An agent that commits and pushes** (teacher request, 2026-12-10): text 8.1 has a subsection "Een agent die zelf commit of pusht" (possible, often a good message, but: the diff is not read, `git add .` takes `.env` along, a push goes outside, a push can start CI/CD; put the rule in `AGENTS.md`). A new quiz question in 8.1. M2 step 7: the agent makes the commit (no push), the student checks it with `git show --stat`; step 8: why you do it yourself, and the rule in `AGENTS.md`. M2 now allows five prompts. Slide 36 covers it before M2. The checklist asks for the rule in `AGENTS.md`.
- **M2 answer key, steps 7 and 8:** the commit should hold the moved data files, the deleted `old_app.js`, `README.md`, `AGENTS.md` and the decision record. If the student never made a `.gitignore`, the agent's `git add .` may commit `.env` too: a strong illustration of step 8. Step 8: you did not read what went into the commit, and a push goes outside or can start CI/CD.

- **Branch wording and merge conflicts** (teacher request, 2026-12-11): "Lukt de taak / Mislukt?" read as if the merge could fail. Text 8.4, the exercise page and slide 26 now say "Is het resultaat goed? Merge. Is het niet goed? Gooi de branch weg." The subsection "Lukte het niet?" is now "Is het resultaat niet goed?". New subsection "Een merge conflict" in 8.4: the tie rule (branch `gelijke-stand`) and "meest verbeterd" both add a line under the medals in `README.md`; the markers, Accept Current/Incoming/Both Changes, tests, `git add` and `git commit --no-edit`, `git merge --abort`. Git output checked with Git 2.55. New term in the Samenvatting, a rule, a common mistake (markers left in the file) and a learning goal. Exercise page: a line under "Meldingen die je kan tegenkomen". Module 9 exercise page: the parked `werk-module-8` branch can give a conflict later. New slide 31; the speaker notes from 32 on are renumbered, and so are the slide numbers in `live/README.md`. Quiz 8.4 option B ("Mislukt de taak, dan gooi je de branch weg") is unchanged on purpose: it is unambiguous, and changing it would replace the questions of a published quiz.

## Time

The reviews estimated 4.5 to 5.5 hours for the first version of the core. After the cuts, and after removing every fill-in cell for something that is already visible in the fork (2026-12-11), the plan table says about 3.5 hours for a beginner: E1 20, M1 30, M2 30, M3 30, M4 35, M5 60 or more. Students may let an agent write texts (README, AGENTS.md, decision records) as long as they read every line. In class: E1, M1 and the start of M2; the rest is homework. The checklist "Je fork is af als..." is the hand-in standard and doubles as the grading list.

## M5: the quiz game (core)

Open-ended, at the teacher's request, and core (not an extra): after M4 students build a simple multi-player quiz game around the scoreboard, as far as they can still explain it. Every game is different, so students must apply the routine (spec in the README, branch, plan, small steps, tests for the quiz rules, diff, own commits, README and AGENTS.md updated) without the boxes of the earlier exercises. The fill-in file logs every prompt, what the agent decided without being asked (where the questions live, how scores are read and written, what happens on a wrong answer) and how it was checked. Check against the commit history in the fork, and ask the student to explain how scores are stored. Module 9 M6 builds on it (a skill that makes a new quiz from a topic or a pasted article). Checklist: the game is on `main`, the README says what it does and how to start it, and the tests pass. About 60 minutes, homework; longer if the student wants to go further.

## Extra X7: an own look

Creative freedom after the game: restyle the website and the game. Guard rails, so it does not clash with M4: the winter theme still works (or is removed with a decision record), the green and red rows keep their meaning, the tests pass, and fonts, images or icons of others have their licence checked and their source in the README (7.1). Before and after screenshots in the fill-in file.

## Rules this module breaks on purpose

- All exercises run in one repository that grows (the fork), and `git restore` throws away a change in M4. Both are the topic.
- The hand-in is public. Students can see each other's forks; the own feature in M3 makes each fork different.

## Open points

1. The five images in `content/images/module-8/` are real screenshots (GitHub on 2026-12-10, VS Code 1.141 in a separate profile). If VS Code changed the Source Control view after the update, retake `commit.png` and `sync.png`.
2. The old starter in `opdrachten/module-8/starter/` (`scorebord5` and the checkpoints) was removed on 2026-12-10: the exercises use the fork, and the text only shows `scorebord5` as a worked example. It is still in Git history (commit 7e891d4).
3. Not tested with Copilot: the three prompts of M1 and the theme in M4.
4. Slides, speaker notes and the live demo are in `lessen/module-8/`. The fill-in file and `opdracht-module-8.html` are in `opdrachten/module-8/` (built 2026-12-10/11 with python-docx; open the docx in Word once). The live copies of the project leave out the hidden note in `app.js`.
