# Review module 10

Reviewer notes. This folder is never sent to Canvas.

**Status: draft for review (2026-12-12).** Both pages have `published: false`. Nothing is in Canvas yet: no page and no quiz. The dry run is clean (21 pages, 67 quizzes, 370 questions).

## Why this module looks like this

Module 10 is the last lecture: a rehearsal of modules 1–9, then a one-hour practice exam on the theory. The teacher decided on 2026-12-12: **no exercises** for this module (no exercise page, no fill-in file, no Canvas assignment), and the exam is **practice only, without points**: it shows students what they know of the theory, based on what they did in modules 1–9.

- `content/module-10.md` repeats the essentials, organised by the five goals of the course (the ECTS sheet, 2026-27) plus the fundamentals of module 1 that all goals need. A table at the top maps each goal to the modules where it was taught and the sections where it is repeated. Every section links back to the source sections, reuses the course's own examples (`is_valid_email("@.")`, `new Date("03/04/2026")`, `calculateAverage([])`, the stack trace of 5.1, `getMedal(35)`) and ends with a Test jezelf of three questions (10.8 has four). No new terms: the Samenvatting lists, per module, the terms students must be able to explain.
- `content/module-10-proefexamen.md` holds the practice exam: one Test jezelf block, `test-jezelf-10-proefexamen`, with 54 questions in eight parts (A–H). It becomes one Canvas New Quiz with the usual Test jezelf settings (unlimited attempts, feedback and correct answers after each attempt, not in the final grade).
- Section numbering 10.1–10.10 does not collide with other modules, so "(zie 10.3)" in feedback links correctly.

## Coverage of the practice exam

| Part | Topic | Questions | Goal of the course |
| --- | --- | --- | --- |
| A | model, LLM, tokens, training, agent harness, context, limitations, responsibility, QC | 1–9 | fundamentals; goal 2 (QC) |
| B | prompts: four parts, edge cases, iteration, generate/adapt/evaluate | 10–13 | goal 1 |
| C | explanations, fitting into a project, shortcomings, secrets in configuration | 14–17 | goals 1 and 2 |
| D | taking over a project, assumptions, quality criteria, comparing implementations, describing a bug | 18–22 | goal 2 |
| E | error messages and stack traces, the agent and the browser console, minimal example, code smells, refactoring, test types | 23–29 | goals 3 and 4 |
| F | tests from the rules, boundary values, representative data, reliable and complete tests, changing a rule, documentation, explaining a change | 30–38 | goals 4 and 1 |
| G | GPL, Stack Overflow, personal and sensitive data, anonymising, AI policy, mentioning AI use, safe code (`textContent`) | 39–45 | goal 5 |
| H | git restore, AGENTS.md, the task routine, merge conflict, packages, prompt injection, skills, tool descriptions, checking an MCP server | 46–54 | goal 5; workflow |

Types: 41 multiple choice, 6 multiple answer, 2 true/false (one true, one false), 2 matching, 2 categorising, 1 ordering. Correct letters are spread evenly (A 10, B 11, C 10, D 10), and options have about the same length, so the longest option is no longer a giveaway. Most questions are situations ("what do you do, and why"), not definitions. No question repeats a section Test jezelf of module 10 or a question on the slides. Every option of a multiple-choice or multiple-answer question has its own feedback with a section reference.

**Firewall check:** no SQL-like strings. Question 49 shows the merge-conflict markers `<<<<<<<`, `=======` and `>>>>>>>`, and some code questions contain `<` and `>`. Module 8 already published quizzes with the same markers without a 403; if a 403 still appears on publish, rephrase question 49 as "the markers that Git puts in the file".

## The offline version: `lessen/module-10/proefexamen/`

- `proefexamen.html`: the same 54 questions as one self-contained page, without Canvas. It works offline from the file system or from Canvas Files: no CDN, no external fonts. It has a 60-minute timer (started by the student), progress, options shuffled per student (like Canvas, `shuffleChoices`), partial credit like Canvas (multiple answer: right minus wrong; matching, categorising and ordering: per item), feedback per option after submitting, marked "Jouw keuze (juist)" or "(fout)", a score per part, and the list of sections to reread. Answers survive a reload (localStorage, wrapped in try/catch). Light and dark mode; works at phone width.
- `build.js` and `template.html` generate it from `content/module-10-proefexamen.md` with `lib/quiz.js`, so the Canvas quiz and the file never drift apart. After changing a question, run `node lessen/module-10/proefexamen/build.js`. This is the only helper script in the repo for a module; it is there because the HTML is a deliverable derived from the content.
- Tested in headless Chrome (2026-12-12): 54 questions render in 8 parts; an empty submit scores 0/54; answering everything correctly scores 54/54; answers survive a reload; reset clears them; no horizontal scroll at 390 px; no console errors.
- The page contains the answers in its source. That is fine for practice; it is not a secure exam.

## Lecture

Slides and speaker notes are in `lessen/module-10/`. The lecture deviates from 60/45/45: rehearsal 50 min, break, rehearsal 40 min, break, practice exam 60 min, because the teacher wants a full hour for the exam. No live moments and no exercise slides; questions to the room keep students active during the rehearsal. Block 2 is full (32 slides in 40 minutes), so the speaker notes skip slides 40, 62 and 64 by default.

## Before publishing

1. Review both pages in `out/module-10.html` and `out/module-10-proefexamen.html` after a dry run.
2. Decide where students take the exam: in Canvas (publish the page and its quiz) or with `proefexamen.html` from Course Files, or both.
3. To publish: set `published: true` on the page(s), then `node sync.js --only module-10.md` and `node sync.js --only module-10-proefexamen.md`. The course overview in the sidebar of every other page is baked in at sync time, so module 10 only appears there after a full `node sync.js` (it updates every page's sidebar, no content changes).

## Didactic review of 2026-12-12 and what changed

An independent review agent read the module, the exam, the slides and the notes against modules 1–9 and the five goals. Every finding was checked before it was applied. Changes:

- **Answer patterns.** The correct option was the longest in 36 of 37 exam questions, and the correct letter was always A or B. Explanations moved from the options into the feedback, absurd distractors became real student mistakes, letters are spread evenly, and the offline file now shuffles options too. The same was done for the 16 multiple-choice questions in the section quizzes.
- **Coverage.** Goal 4 had no question on valid, reliable or complete tests: two were added (a test that depends on today's date; when a series is complete). Added too: responsibility (1.6), safe code with `textContent` (7.5) and the task routine (8.4). The exam went from 49 to 54 questions.
- **Accuracy.** `git restore .` leaves new files in place (8.1): fixed in the exam, the 10.9 text and table, and slide 55. The Stack Overflow option now says "what you share", as in 7.1. The MCP question now asks what you *do*, so the wrong options are actions the course warns against.
- **True/false.** All five answers were "fout"; two are now "juist".
- **Smaller fixes.** "In Visual Studio Code" added to the tool-loop question (Copilot also has a cloud agent); "in een aparte stap" dropped from the ordering feedback; two dense paragraphs (secrets in 10.4, MCP in 10.10) split into lists; two label titles on the slides became statements; the speaker note for slide 52 now follows its three cards, and its kicker reads "Verantwoord werken"; a room question on slide 53 that matched the new `textContent` exam question was replaced.
- **Not changed.** Q15 (typical shortcomings) stays: the review suggested replacing it, but it is core to goal 2; the new questions were added instead. The offline file still scores ordering by exact position.

## Aligned with the lesson-day changes to modules 8 and 9 (2026-12-18)

GitHub had nothing newer than commit `9ccc35c` (2026-12-11), and the live module 9 pages and all 56 quizzes in Canvas matched the repo. Module 10 was checked against the changes in `b4fd769`, `1d51c06`, `2f4c001` and `9ccc35c`:

- skills load "als je vraag over die taak gaat" (10.10 table, slide 62, exam feedback);
- "geen garantie": what the agent must not do is set in the agent harness, "je permissions, en welke tools aan staan" (10.10);
- counting: a script, or a tool you checked once (10.1, after the new "wie telt?" table in 9.4);
- the merge conflict routine of 8.4: buttons in Visual Studio Code, tests, finish with a commit, `git merge --abort`, the organiser decides on quiz rules (10.9 and note 58);
- Samenvatting: front matter, workflow and kanban board added for module 9;
- Excalidraw, MCP Apps and the "recipe and hands" image no longer appear anywhere in module 10.

