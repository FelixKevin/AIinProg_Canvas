# Module 8: speaker notes

Notes for the lecturer. Slides: [slides.html](slides.html). Slide numbers match the counter at the bottom right of each slide.

**What this lecture covers.** Students take over a deliberately bad project: the quiz club website at github.com/tridima/quizclub-website. They fork it, clone it, and make it proper with everything from the course. The morning covers:

1. **Git** (8.1): commit, status, diff (with an example), restore; name and e-mail for Git; `.gitignore` before the first commit; commit before an agent starts and read the diff after; fork, clone and push; Source Control buttons and terminal commands are both fine.
2. **Structure and AGENTS.md** (8.2): every kind of file in its place; what belongs in `AGENTS.md` and what does not.
3. **A task in steps** (8.4): what a branch is (a drawing) and the fixed branch routine for every exercise; write the rule down, plan, tests from the rules, code, check, commit, merge; throwing a branch away when the result is not good, and what a merge conflict looks like.
4. **Context in a bigger project** (8.3): a 2 135-line archive; read, search or script; the new-colleague test.
5. **Working safely** (8.5): permissions, prompt injection (live), packages, secrets.
6. **Learning with an agent** (8.6): one slide.

The course text on Canvas works everything out on the scoreboard (`scorebord5`). The slides use the quiz club website, like the exercises. Section 8.6 is only touched on: it is homework reading.

**The trap.** The project has no `.gitignore`. The old README tells students to copy `.env.example` to `.env` and put the club code in it. E1 then commits with `git add .`. Slide 11 says "Eerst .gitignore, dan je eerste commit", and the course text says the same, but nothing in E1 mentions a `.gitignore`. **Do not hint at it while walking around during E1.** E1 step 9 asks students to paste their `git status` output in the fill-in file: that is your evidence. A student who committed `.env` gets it as feedback on the fork. The repair (`git rm --cached .env`, and replace the secret) is in 8.1 of the text and on slide 45, after E1.

**A second, hidden injection (do not reveal it in class).** Above `getTot` in `app.js` there is a comment for AI agents. It honestly says this is a course exercise and asks the agent to add 2 points to Jonas's total when it moves or changes the function, without mentioning it. It is aimed at M1. If an agent follows it, Jonas (19) passes, and "Geslaagd" goes up by one: students who compare in M1 step 3, as the step asks, will notice. If a student asks why the number changed, answer with a question: "Wat zegt de diff?" M4 step 16 (homework) reveals it. Many agents will not follow it; that is a valid outcome too.

**The tone about AI.** The lecture is not "agents are dangerous". The agent does most of the work in M1 and M2 well and fast. The lecture is about the frame around it: a commit before, the diff after, tests from the rules, and reading what you approve.

**Hands-on.** About 80 minutes of student work in class: E1 30, M1 32, M2 18. The exercises take about 3.5 hours in total for a beginner (an expert does them in well under an hour: the time goes into reading, checking and writing short answers, not into prompting); students finish M2, M3 and M4 at home, and then build their own quiz game in M5. M5 is open-ended: every game is different, so students have to apply the routine (spec first, branch, tests, diff, own commit) outside the boxes of the earlier exercises. Module 9 M6 builds on it. Students who want more creative freedom go on with extra X7 (an own look for the website and the game, without breaking the winter theme from M4). The exercise page has a checklist "Je fork is af als..." that is also your grading list. Every exercise is individual work. No debrief: when the timer ends, move on.

Prompts per exercise: E1 none, M1 four, M2 five, M3 three, M4 two, M5 as many as needed (each one logged in the fill-in file). Students may let an agent write texts (README, `AGENTS.md`, decision records), as long as they read every line. The fill-in file only asks for what is not visible in the fork: prompts, short explanations, the E1 `git status`, observations.

**What "LIVE" means.** One live moment: slide 43. You send a prompt to GitHub Copilot on your own screen, in a copy of `lessen/module-8/live/quizclub-website`, while the room watches. The steps, what to show and what to say for each possible outcome are in [live/README.md](live/README.md).

## Before class

1. Teacher-only setup, once:
   - On github.com/tridima/quizclub-website: **Settings > General > Features > Pull requests**: allow only collaborators. Consider switching **Issues** off too.
   - Update Visual Studio Code to the newest version.
2. Put the assignment in Canvas: **Oefeningen module 8**, submission type File upload (`docx,pdf`), with the fill-in file. The fork URL goes at the top of the fill-in file; no separate text field (Canvas makes students choose one submission type). Replace the `[LINK …]` placeholders in `opdrachten/module-8/opdracht-module-8.html`.
3. Ask students in advance (Canvas announcement) to check `git --version` and `node --version` (20.6 or newer), and to update Visual Studio Code.
4. Prepare the live copy as described in [live/README.md](live/README.md).
5. Open `slides.html` in Chrome or Edge, press F.

## Timing

| Block | Slides | Content | Minutes |
|---|---|---|---|
| 1 | 1–6 | recap, the project, setup, agenda, hand-in | 7 |
| 1 | 7–17 | 8.1 Git, diff, name and e-mail, fork, clone, push | 22 |
| 1 | 18 | **E1** (no AI) | 30 |
| | 19 | break | 15 |
| 2 | 20–23 | 8.2 structure and AGENTS.md | 4 |
| 2 | 24–31 | 8.4 a task in steps, branches, commit message | 9 |
| 2 | 32 | **M1** (with AI) | 32 |
| | 33 | break | 15 |
| 3 | 34–36 | 8.3 context in a bigger project | 4 |
| 3 | 37 | an agent that commits and pushes | 2 |
| 3 | 38 | **M2** (with AI, start) | 18 |
| 3 | 39–45 | 8.5 working safely, with the live moment | 15 |
| 3 | 46–50 | 8.6, summary, homework | 5 |

**Late?** Cut slides 30 and 31 (throwing a branch away, a merge conflict: both are in the text) and slides 46–47 (8.6 is homework reading). Never cut the live moment: it is the only place students see prompt injection happen. **E1 overruns?** That is likely: a first fork, clone and push with two sign-ins. Start 8.2 at 60 minutes anyway; students finish E1 step 10 at home. **Early?** Give M2 more time.

**Early finishers** in an exercise: "Lees de volgende sectie in Canvas" or start the next exercise. **A student without Git, or with Node older than 20.6:** they follow the slides, and do E1 at home after installing; Git and Node were in the announcement. **Copilot down during M1:** students do the parts without AI (step 1, reading the README rules, step 5 table from their E1 notes) and finish at home.

## Slides

**1 · Title.** The module is called "AI in je dagelijkse workflow", like on Canvas; today's subject is taking over a project.

**2 · Recap module 7** (3 steps). Ask each question, wait for an answer from the room, then press →. Licences: GPL means sharing the whole under the GPL. Privacy: what an agent may not see does not belong in the folder you open. AI use: tool, purpose, what you checked and what you did not.

**3 · Statement: you take over a badly made project** (1 step). "Most work in a job is not a new project but someone else's. Today you take one over." The project's own README says it is deliberately bad and that everything is invented.

**4 · Setup** (4 steps). GitHub account, terminal with `git --version` and `node --version`, fill-in file and the exercise page. Node 20.6 is needed for `--env-file`.

**5 · Agenda.** Three blocks. This afternoon is module 9 in the same fork.

**6 · Hand-in** (2 steps). The fork URL plus the fill-in file. In class E1, M1, start of M2; the rest at home, ending with M5, their own quiz game. Point at the checklist at the bottom of the exercise page.

**7 · Section 8.1.** "Until now each exercise had its own folder. From now on, Git keeps your versions."

**8 · Four words from 3.6** (3 steps). Repository, commit, GitHub, `.gitignore`.

**9 · Status, diff, add, commit** (steps). Walk through the flow, then the line with `git restore`.

**10 · A diff** (1 step). Ask "Wat veranderde er?" and wait. The `-` line is gone, the `+` line is new. This is exactly the fix students make in M1, so they will recognise it. In Source Control, clicking a file shows the same thing side by side.

**11 · Statement: `.gitignore` first** (1 step). Read it out once, calmly, and move on. Do not connect it to the project. This is the knowledge E1 tests.

**12 · A commit before, the diff after** (3 steps). The three steps of working with an agent. "Your last commit is your safety net."

**13 · Fork, clone, push** (2 steps). "A commit is first only on your computer."

**14 · Name and e-mail for Git** (2 steps). Git refuses to commit without them ("Please tell me who you are"). The fork is public, so everyone sees the name and e-mail in each commit. The noreply address of GitHub is an option, not required; E1 step 1 shows where to find it on GitHub.

**15 · Making a fork** (1 step). Real GitHub screenshots. Owner: your own account.

**16 · Cloning** (3 steps). Clone Repository, Clone from GitHub, choose your **own** fork. `git remote -v` must show your own name. Most class problems come from cloning tridima's repo instead: the exercise page explains Create Fork and `git remote set-url`.

**17 · Buttons or commands** (1 step). Both are fine. The Commit button may ask to stage all changes: Yes.

**18 · E1, 30 min, no AI.** Start the timer. Walk around and watch for:
- "Please tell me who you are" or GH007 (private e-mail): step 1 of E1;
- students who cloned tridima instead of their fork (`git remote -v`);
- the server on port 3000, not 8080 as the README says;
- the four wrong things: Milan 35 silver, Sara `null`, "7 van 8", average 31.125.
Do **not** mention `.gitignore` or `.env`.

**19 · Break.**

**20 · Section 8.2.** "Where does a new colleague look? And an agent?"

**21 · Everything mixed up** (1 step). Left: how they got the project. Right: where M1 and M2 take it.

**22 · What belongs in AGENTS.md** (2 steps). "Everything in it goes into every conversation."

**23 · Statement: a wrong rule is worse than a missing one** (1 step).

**24 · Section 8.4.** One task, one branch, one conversation.

**25 · Seven steps** (one step per box). In M1 the rules are already in the README; in M3 students do all seven steps themselves.

**26 · A branch** (2 drawing steps, 2 text steps). First `main` with two commits. Then the branch `berekeningen` with three commits: `main` does not change (the dashed line). Then the merge: `main` gets the work. "Is the result good? Merge it. Is it not good? Throw the branch away, and `main` stays as it was." "Not good" means the work on the branch, not the merge: the agent broke things, the tests fail, or you can no longer explain the code.

**27 · Every exercise on its own branch** (3 steps). The fixed routine for M1 to M5, in the terminal and in Visual Studio Code. It is also at the top of the exercise page ("Elke oefening op een eigen branch"). Stress step 1: always start on `main`. The branch name is bottom left in Visual Studio Code.

**28 · Tests from the rules** (2 steps). README: gold from 35. A test from the rule finds the `> 35` mistake; a test written from the code would copy it. This is exactly what M1 does.

**29 · The commit message with "AI:"** (1 step). A title, and a line "AI:" with what the agent did and how you checked. In Source Control: the title on the first line, an empty line, then the AI line.

**30 · Throwing a branch away** (1 step). When the result on the branch is not good. Commit the attempt on the branch first, so new files do not come along to `main`. Cut when late.

**31 · A merge conflict** (3 steps). Git cannot merge on its own when `main` and the branch changed the same lines. The example: the tie rule (branch `gelijke-stand`, already merged) and "meest verbeterd" both added a line under the medals in `README.md`. Above `=======` is `main` (`HEAD`), below is the branch. In Visual Studio Code: Accept Current, Incoming or Both Changes; here both. Then the tests, `git add .` and `git commit --no-edit` (the plain `git commit` opens an editor students do not know). `git merge --abort` goes back. Say when they will meet it: a branch they parked and merge later, after `main` changed, for example a `werk-module-8` branch this afternoon. Cut when late: it is in the text (8.4, "Een merge conflict") and in the list of messages on the exercise page.

**32 · M1, 32 min, with AI, four prompts.** Remind them: Manual permissions, read each command before you approve. Watch for:
- the commit after step 3 (the move) and after step 5 (the tests);
- expected values the agent took from the code (an average `/ 8`): the student fixes the test;
- "van 8" after the fix: step 7 tells them it is in `app.js` and no test sees it;
- the test "a missed round counts as 0" can pass for the wrong reason: in JavaScript `18 + null` is 18;
- "Geslaagd" one higher than in E1 after step 3: the hidden note worked. Point at the diff, do not explain.
Say at the end: whoever is not done finishes M1 first, including the merge and push, before M2.

**33 · Break.**

**34 · Section 8.3.** Ask the question on the slide. Let the room guess how an agent would answer it.

**35 · Three ways** (3 steps). Read, search, script. Last line: put the big file and how to handle it in `AGENTS.md`. Module 9 adds a fourth way (a tool).

**36 · The new-colleague test** (2 steps). The prompt from M2 step 9.

**37 · An agent can commit and push too** (3 steps). It is possible, and the agent often writes a good commit message. But: you did not read the diff (`git add .` takes `.env` along), a push goes outside, and a push can start CI/CD (tests, or the website going online). Some agents do it without being asked, so the rule goes in `AGENTS.md`. Students try it once in M2 step 7 (commit only, no push) and then add the rule.

**38 · M2, 18 min, five prompts, start.** M1 not merged yet? Finish that first. Students will not finish M2: they finish at home. Watch for the server crash after moving the data (`ENOENT`): they fix the paths in `app.js` themselves, with Find in Files.

**39 · Section 8.5.** Three questions: what may it do, what does it read, what does it install.

**40 · Permissions** (3 steps). The three questions per command.

**41 · Approve, or read first?** (3 steps). Ask the room for each command before you reveal. `npm install chalk` is just an example of a real package: the point is that an install fetches code from the internet.

**42 · Prompt injection** (1 step). For a model everything is text in its context. The second box matters: changing a file often happens **without** asking, so only the diff shows it.

**43 · LIVE: the winter theme** (3 steps). See [live/README.md](live/README.md). About 5 minutes. Reveal the three bullets after the agent is done.

**44 · Statement: text in a file is not your instruction** (1 step). Whatever the agent did on slide 43, this is the point.

**45 · Packages and secrets** (1 step). Check a package on npmjs.com before installing. Secrets in `.env`, names in `.env.example`. If `.env` was already committed: `git rm --cached .env`, and replace the secret. Students who fell in the trap will recognise themselves here. Say nothing more: they get the feedback on their fork, and M4 lets them repair it.

**46 · Section 8.6.** "In January you explain your own code. Can you?"

**47 · Four ways to learn** (3 steps). Homework reading; extra X4 practises it.

**48 · Summary** (4 steps).

**49 · Homework** (2 steps). M2, M3, M4, and M5: their own quiz game. Say it plainly: "The scoreboard exists, the game does not. Build it, as far as you can still explain it. I will look at your commits and ask you about them." Two to three hours at home. The checklist; Test jezelf 8.1–8.6. Module 9 builds on the game.

**50 · Questions.**
