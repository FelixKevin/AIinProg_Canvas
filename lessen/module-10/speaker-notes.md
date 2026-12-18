# Module 10: speaker notes

Notes for the lecturer. Slides: [slides.html](slides.html). Slide numbers match the counter at the bottom right of each slide.

**What this lecture is.** The last lecture of the course. No new material and no exercises: two blocks of rehearsal of modules 1 to 9, then a one-hour practice exam on theory ("proefexamen") that counts for nothing. The rehearsal follows the sections of [module 10](../../content/module-10.md) on Canvas:

1. **10.1** Model, agent harness and context: an LLM predicts tokens; model, agent harness and agent; the model only knows what is in its context.
2. **10.2** Limitations, responsibility and quality control: five limitations, `is_valid_email("@.")`, the five QC steps, you are responsible.
3. **10.3** Prompts: what you don't say, the model decides; a prompt is a specification (the medal prompt); generate, adapt, evaluate; edge cases and follow-up prompts.
4. **10.4** Generating code and fitting it into a project: a first version is a starting point; five typical shortcomings; `new Date("03/04/2026")` gives month 3; secrets.
5. **10.5** Understanding and reviewing code: `calculateAverage([])` gives `NaN`; a trace table; readability, structure, maintainability; a suggestion is not a decision.
6. **10.6** Finding errors and refactoring: the stack trace from 10.6, the place is not always the cause; the message gone is not the error gone; the debugging method; code smells and refactoring; three kinds of tests.
7. **10.7** Tests and documentation: expected values from the rules (`getMedal(35)`); choosing test data; three questions per test; write down what is not in the code.
8. **10.8** Licences, privacy, policy and disclosure: the licence table; personal data; AI policy, disclosure, `textContent`.
9. **10.9** Git, `AGENTS.md` and a task in steps: five commands; commit before an agent starts, read the diff after; the seven steps.
10. **10.10** Working safely with agents, skills and MCP: read what you approve; when each part is in the context; no guarantee; a tool call; the dangerous combination.

**The blocks differ from the usual 60/45/45.** You decided on a full hour for the practice exam, so the blocks are **50, 40 and 60 minutes**, with the two usual breaks of 15 minutes. Blocks 1 and 2 are rehearsal, block 3 is the exam.

**Something to do every 10 minutes.** Every section ends with a "Vraag aan de klas" slide (`.qa`): a question on the left, the answer appears on the right with a click. Read the question aloud, give 20 to 30 seconds, ask one or two students, then click. Keep it short: one sentence of explanation per answer, and point at the section number so students know where to reread.

**The rehearsal does not show exam questions.** The questions on the slides come from the Test jezelf of module 10 or are new situations from the module text. None of them is a question of the practice exam, and none shows the exam's answer options. Do not discuss exam questions before block 3. If a student asks "will this be on the exam?", the answer is: the exam is about modules 1 to 9, mostly situations, and this lecture covers the core of each part.

**Code on the slides** is copied exactly from module 10: `is_valid_email` (10.2), the medal prompt (10.3), `new Date("03/04/2026")` (10.4), `calculateAverage` and the off-by-one loop (10.5), the stack trace (10.6), the commit message (10.7). There are no live moments and no demos in this lecture.

## Before class

1. **Decide how students take the practice exam.** Two options; pick one.
   - **In Canvas.** `content/module-10-proefexamen.md` holds the exam as one Test jezelf quiz ("Test jezelf 10 – Proefexamen", 80 questions). Its front matter says `published: false`, as does `content/module-10.md`. Publishing is your decision: set `published: true` in the files you want live, run `node sync.js --dry-run` and check the warnings, then `node sync.js --only module-10.md` and `node sync.js --only module-10-proefexamen.md` (two runs, one file each). The quiz gets the usual Test jezelf settings: unlimited attempts, feedback and correct answers after each attempt, not counted towards the grade. Once the page is published, students can open the exam before class. If you want it hidden until block 3, publish the exam page during the second break (in Canvas by hand, or with the sync then).
   - **As a file.** Upload `lessen/module-10/proefexamen/proefexamen.html` to Canvas Files and link it in a module item or an announcement. It runs offline in a browser and shows the score and the feedback after submitting. Tell students to download it and open it in Chrome or Edge: a preview inside Canvas may not run the page. Open the file yourself once before class, answer a few questions and submit, so you know what students will see.
2. Upload `slides.pdf` to Canvas Files if you want students to have the rehearsal. It contains the answers of the rehearsal questions, but no exam questions.
3. Ask students (Canvas announcement) to bring a charged laptop. They need no Visual Studio Code and no agent harness today.
4. Open `slides.html`, press F. Press T to show the clock and elapsed time.

## Timing

| Block | Slides | Content | Minutes |
|---|---|---|---|
| 1 | 1–4 | title, what today is, agenda, the five course goals | 4 |
| 1 | 5–9 | 10.1 model, agent harness and context | 9 |
| 1 | 10–15 | 10.2 limitations and quality control | 10 |
| 1 | 16–21 | 10.3 prompts | 9 |
| 1 | 22–27 | 10.4 generating code and fitting it in | 9 |
| 1 | 28–33 | 10.5 understanding and reviewing code | 9 |
| | 34 | break | 15 |
| 2 | 35–41 | 10.6 finding errors and refactoring | 8 |
| 2 | 42–47 | 10.7 tests and documentation | 8 |
| 2 | 48–53 | 10.8 licences, privacy, policy, disclosure | 7 |
| 2 | 54–59 | 10.9 Git, `AGENTS.md`, a task in steps | 6 |
| 2 | 60–66 | 10.10 working safely with agents, skills and MCP | 8 |
| 2 | 67 | how the practice exam works | 3 |
| | 68 | break | 15 |
| 3 | 69 | **practice exam**, 60:00 countdown | 60 |
| 3 | 70–71 | after the exam, questions | when the timer ends |

Total 50 + 15 + 40 + 15 + 60 = 180 minutes. Block 3 has no slack: have students open the exam at the end of the second break, so the countdown starts on time.

**Block 2 is full: skip three slides by default.** Block 2 has 33 slides in 40 minutes, and the exam after the break has no slack. Plan block 2 without slide 40 (three kinds of tests), slide 62 (when each part is in the context) and slide 64 (a tool call): the course page covers them in 10.6 and 10.10. Show them only if you are ahead of time.

**Late anyway?** The exam keeps its full 60 minutes; cut in the rehearsal instead. In block 1: slide 4 (the five goals), slide 20 (edge cases and follow-up prompt) and slide 24 (the shortcomings table: say the five aloud). On a question slide, ask only the first question. Never cut the `statement` slides, slide 52 (the only slide on policy, disclosure and safe code) or the dangerous combination (65): they are the core of each section.

**Early?** Ask Test jezelf questions of module 10 that are not on the slides, aloud, and reveal the answer yourself. For example: "Wat hoort in `AGENTS.md`: het testcommando, een uitleg van elke regel code, de API key?" (10.9: the test command, the agreement that the agent does not commit or push, a short map; not every line, never a secret), or "Zet de stappen van een tool call in de juiste volgorde" (10.10). Do not use questions from the practice exam.

## Slides

**1 · Title.**

**2 · Statement: no new material, then a practice exam** (1 step). The step: knowing a term is not enough; the exam asks mostly situations. That is also the first item of "Veelgemaakte fouten" in module 10.

**3 · Agenda.** Two rehearsal blocks, then the exam. After every section there is a question to the room: "answer for yourself first, before the answer appears".

**4 · The five course goals.** The table from the top of module 10: where each goal comes back today. Point at the first row: the basics of module 1 are needed for all five. Cut when late.

**5 · Section 10.1.** Ask the question. Most students now know the answer: a model writes text, nothing else.

**6 · Statement: an LLM predicts the next token** (1 step). Probable text is not the same as correct text. After training the model does not change: what happened after the knowledge cutoff, it does not know, unless it looks it up or you give it. Temperature adds some chance to each choice, so the same question can give a different answer (mention it, there is no slide for it).

**7 · Model, agent harness, agent** (2 steps). Reveal the rows one by one. Then explain the tool loop in one sentence: the model asks for a tool ("lees `stats.js`"), the agent harness runs it and gives the result back, until the model is done.

**8 · Only what is in the context** (1 step). Left: what is in the context. The step shows context management: one task, one chat; `/compact` summarises; `/clear` starts a new chat without the previous messages (the agent harness instructions and `AGENTS.md` are already in it); say where to look instead of letting it read the whole project. The rule for students: if the model does not know something, it is not in its context.

**9 · Question: what happens?** (2 steps). From Test jezelf 10.1. A new chat has none of the previous messages: the model guesses. An LLM predicts the answer; for a big calculation it builds it step by step and can make a mistake, like you on paper (1.2). Let the agent write and run a script for any calculation (8.3).

**10 · Section 10.2.**

**11 · Five limitations.** Read the table. Hallucination and sycophancy are the two terms students mix up most; scope creep is "more than you asked".

**12 · `is_valid_email`** (2 steps). The example from module 1. Ask first: what does the second line print? The code runs and gives `True` for `"@."`. Working code is not correct code.

**13 · Five QC steps** (4 steps). Quality control is never optional for AI output. Rule 4 (third click) is an attitude: AI output is unproven until QC shows otherwise.

**14 · Statement: you are responsible** (1 step). Not the tool. Business logic (how a price is calculated, which medal at which total) is decided by you or the owner, never by a model. If you cannot explain a piece of AI code to a fellow student, it is not ready. If asked "when is AI a good fit?": a clear, small task, output you can check quickly, standard patterns, limited consequences of a mistake (1.6).

**15 · Question: which limitation?** (3 steps). From Test jezelf 10.2: hallucination, sycophancy, scope creep.

**16 · Section 10.3.** The question: with a vague prompt, the model chooses.

**17 · Statement: what you don't say, the model decides** (1 step). Think first: what, why, and what is not part of it. One thing at a time.

**18 · A vague prompt and a specification** (2 steps). The medal prompt from 10.3. Point at the four parts: context, input, output, constraints. In the first prompt the model picks the language, the limits, the names and the return value; in the second, you do.

**19 · Generate, adapt, evaluate** (2 steps). Adapting: also say what must stay the same. Evaluating: say the model may not change anything.

**20 · Edge cases and a follow-up prompt** (1 step). Without examples a model usually covers only the happy path. A short follow-up prompt works while the context is loaded; in a new chat it does not. Cut when late.

**21 · Question: what goes wrong?** (3 steps). From Test jezelf 10.3. An adaptation where you wanted an evaluation; an adaptation without what must stay the same; a follow-up prompt in a new chat.

**22 · Section 10.4.**

**23 · A first version is a starting point** (3 steps). Save it with a commit before you build on. Read the code, ask about one thing, test that explanation (predict, change a value, look). One feedback point per prompt; paste the error from the console. Fit it in: names, place, what exists already, `AGENTS.md`.

**24 · Five typical shortcomings.** Read them. The training data is mostly English and American: dates, decimal separators and VAT are not always right for Belgium. Cut when late.

**25 · `new Date("03/04/2026")`** (2 steps). Ask: what does it print? JavaScript reads month/day/year, so 3. For a Belgian user it is 4 April. The code does not crash, and that is why nobody notices.

**26 · Statement: a secret never goes in your code or a prompt** (1 step). `.env`, and `.env` in `.gitignore` before the first commit. A secret that was ever in a commit is in the history: treat it as leaked and replace it.

**27 · Question: what do you do?** (3 steps). From Test jezelf 10.4 and 10.4's text. `.gitignore` holds secrets, what a computer can rebuild (`node_modules/`) and what is only for your computer; `README.md` and code belong in Git.

**28 · Section 10.5.** The question leads to assumptions.

**29 · `calculateAverage`** (2 steps). Ask what the second line prints. 12.25, then `NaN`: with an empty list it divides 0 by 0. The assumption: the list is not empty. Control flow is the order in which code runs; data flow is how values move and change.

**30 · Question: what does this code print?** (1 step). From Test jezelf 10.5. Give students a minute to make a trace table on paper: `i` is 1 and 2, so 6 + 8 = 14. An off-by-one error.

**31 · Working code is the minimum** (3 steps). Readability, structure, maintainability. "Different is not better": test every "improvement" against these criteria. Two related points from 10.5, without slides: to choose between two implementations, fix your criteria first and compare with facts (run both with the same input); describe an error without a message with expected behaviour, actual behaviour and one concrete case.

**32 · Statement: a suggestion is not a decision** (1 step). Three questions for every review suggestion: is the problem real, does the proposal fit this project, does the code get better?

**33 · Question: what is the problem?** (3 steps). Readability, structure, and the review suggestion that does not fit `AGENTS.md` (Test jezelf 10.5).

**34 · Break.** Click "Start de timer".

**35 · Section 10.6.** The question students should ask at every line of a stack trace.

**36 · The place is not always the cause** (2 steps). The stack trace from 10.6. Type `TypeError`, message "read from `undefined`", place `stats.js` line 27. Read from top to bottom and find the first line from your own files. The cause was a player without `rounds` in `data.js`, a file that is not even in the trace.

**37 · Statement: the message gone is not the error gone** (1 step). The check makes the crash disappear; the player gets 0 points and the wrong data stays.

**38 · Debugging with a method** (4 steps). Reproduce, minimal example, one hypothesis at a time with one measurement, then a test that fails because of the bug (5.6: write it before the fix, so you see it fail), then one change for the cause, and check everything that was wrong. Changing things until it works is trial and error. To give an error to an agent: the full message and what you changed last; an agent does not read your browser console by itself.

**39 · Code smells and refactoring** (2 steps). Duplication, magic number, dead code: a signal, not an order. Refactoring changes the structure, not the behaviour: tests first, then small steps. Never fix a bug in the same step.

**40 · Every kind of test checks something else** (1 step). Unit, integration, regression. Before you fix a bug, a regression test that you see fail first. Skipped by default (see the timing table); show it when ahead of time.

**41 · Question: how do you approach it?** (3 steps). Trial and error; one measurement for a hypothesis (`console.log` or a breakpoint); why a refactoring and a fix never go together (Test jezelf 10.6).

**42 · Section 10.7.**

**43 · Statement: expected values from the rules** (1 step). The `getMedal(35)` story from module 6: a test written from the code took over the bug. Say in your prompt where the rules are. Questions the rules don't answer (a tie) go to whoever decides the rules.

**44 · Test data** (4 steps). Groups, boundary values, edge cases, representative data. The last step: "vanaf" and "tot en met" include the limit, "boven" and "onder" do not. A boundary bug is often `>` where `>=` was needed.

**45 · Three questions per test** (3 steps). Valid, reliable, adds something. For the whole set: complete? When a rule changes: first `README.md`, then the tests, then the code.

**46 · Write down what is not in the code** (2 steps). Commands, rules and agreements, and the why in a decision record. Check generated documentation: run every command, compare every claim with the code. The commit message from 10.7: what changed and why. A pull request is a proposal to merge, after a review; for a reader without a technical background, leave the code out.

**47 · Question: what do you test, what is wrong?** (3 steps). From Test jezelf 10.7: the boundary values of 0 to 20 are -1, 0, 20 and 21; flaky; brittle.

**48 · Section 10.8.**

**49 · Licences.** Read the table top to bottom. For Stack Overflow: a link to the source, and share what you make with it under the same licence (CC BY-SA).

**50 · Statement: code on GitHub is not automatically open source** (1 step). No licence, no permission. Reading and learning from it is fine. Copilot: with "Suggestions matching public code" on Block it hides such suggestions; on Allow it shows "Similar code found … View matches" with the licence (7.1).

**51 · Privacy** (3 steps). The four GDPR principles as chips. Then the three rules: an agent reads every file in the folder you open, and `.gitignore` or "don't read this file" keeps nothing away from it; made-up data for tests, or anonymise real data (replace it with made-up data of the same form); code of a company can be confidential too.

**52 · Policy, disclosure, safe code** (2 steps). Three cards, one per click. AI policy: apply it; if it says nothing about a situation, ask and write the answer down (7.3). Mentioning AI use: which tool, for what, what you checked and what not, in `README.md`, a commit message or a school assignment (7.4). Safe code: text from others goes on a page with `textContent`, never with `innerHTML`, because with `innerHTML` such text can run as code (7.5). Mention the checklist before sharing a project (licences, personal data, secrets, safe code, AI use, does it still work): an agent does the first round, you check every point, the owner decides on choices such as the project's licence. Keep this slide: it is the only one on these three topics, and the exam asks about all three.

**53 · Question: is it allowed, what do you do?** (3 steps). A noncommercial licence, data minimisation, and a missing LICENSE: the owner chooses (Test jezelf 10.8).

**54 · Section 10.9.**

**55 · Git shows, saves and restores your work.** Five commands. Stress `git restore`: changes that are not in a commit are gone for good, and a new file stays: you delete it yourself.

**56 · Statement: commit before, diff after** (1 step). Throw away what is not good. You make the commit and the push yourself, and `AGENTS.md` says the agent does not. A fork is a copy on your GitHub account, a clone a copy on your computer.

**57 · `AGENTS.md`** (1 step). What the agent cannot derive from the code. Keep it short and correct. Two times the same mistake: add a rule. Test it with a new chat, like a new colleague.

**58 · A task in seven steps.** One task, one branch, one chat. If the result is not good, throw the branch away. A merge conflict: you choose the version (Visual Studio Code has buttons for it), remove the markers, run the tests again, and finish the merge with a commit. Not sure? `git merge --abort` undoes the merge. If the conflict is about a quiz rule, the organiser decides (8.4). Learning with an agent: use it to understand code, never commit code you cannot explain.

**59 · Question: what happens, is it allowed?** (3 steps). `git restore` (Test jezelf 10.9), no secret in `AGENTS.md`, and throwing away a branch that is not good.

**60 · Section 10.10.**

**61 · Read what you approve** (2 steps). Permissions: three questions per command; if you do not know a command, ask for an explanation or look it up first, and refusing is always allowed (8.5). Prompt injection: text the agent reads that contains an instruction. Packages: a model can invent a package name or one that looks like a known one, and a package can run code when it is installed.

**62 · When each part is in the context** (2 steps). `AGENTS.md`, a skill (in `.github/skills/naam/SKILL.md`; the name equals the folder), an MCP server. Skipped by default (see the timing table); show it when ahead of time.

**63 · Statement: no guarantee** (1 step). The model can skip a sentence in `AGENTS.md` or a skill. What the agent must never do, you set in the agent harness.

**64 · A tool call** (6 steps). The six steps of 9.4, the same as the ordering question in Test jezelf 10.10: the agent harness starts the server and asks for its tools; names and descriptions go into the context; the model chooses a tool and writes a tool call; you approve; the server runs it and returns text; that text goes into the context and the model answers. A vague description means the tool is not used. Test a server without an agent first, restart it after a change, never a secret in `.mcp.json`. Skipped by default (see the timing table); show it when ahead of time.

**65 · The dangerous combination** (3 steps). Private data, text from others, sending something out. Take one away and an instruction in someone else's text can no longer get your secret out. To check someone else's MCP server: who made it, which tools, how it starts (a fixed version, no `@latest`), secrets, where data goes, what the agent reads through it, which approval. Always Allow only for read-only tools you trust.

**66 · Question: what do you do?** (3 steps). From Test jezelf 10.10 and the text: take one of the three away; Always Allow; "no problems found" is no proof.

**67 · How the practice exam works.** 80 questions in 8 parts (A to H), on modules 1 to 9. About an hour and a half of work: 60 minutes in class, and whoever is not done finishes at home (it counts for nothing, and the file keeps their answers in the browser). Alone, without the course and without an agent: the point is to see what they know themselves. After submitting they see their score and an explanation per question with a section number. Some questions have several correct answers; the question says so. Say where they will find it (the Canvas page "Proefexamen", or the file `proefexamen.html` you shared), but ask them not to open it before block 3.

**68 · Break.** In the last minute, ask everyone to close Visual Studio Code and any chat with an agent, and to open the practice exam (in Canvas, or the downloaded `proefexamen.html` in Chrome or Edge) without starting.

**69 · Practice exam, 60:00.** Click "Start de timer" when everyone has the exam open. Leave this slide up. Walk around only for technical problems; do not answer questions about the content. Most students will not finish the 80 questions in 60 minutes, and that is fine: they submit what they have or continue at home (Canvas has no time limit; `proefexamen.html` keeps answers in the browser). Students who finish early read the feedback of the questions they got wrong, quietly. If someone cannot open the exam: in Canvas, check the page is published; for the file, check it was downloaded and opened in a browser, not in the Canvas preview.

**70 · After the exam** (3 steps). When the timer ends. Read the explanation of every wrong answer, reread the section it points to, then do the exam again later. Module 10 has a summary of every part and a Test jezelf after each section. No class debrief of the exam.

**71 · Questions.**
