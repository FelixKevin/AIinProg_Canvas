---
id: 2026-12-11-module-9-excalidraw-paid
date: 2026-12-11
module: 9
items: [M3, X1, slide 40, slide 42, slide 43, section 9.7, quiz 9.7, fill-in file M3]
category: external-dependency
severity: high
found_by: teacher
found_during: lesson
students_affected: unknown
status: fixed
fixed_on: 2026-12-11
commits: [9ccc35c]
---

# Module 9: the Excalidraw MCP server asks for a paid workspace

## What happened

During the module 9 lesson on 2026-12-11, the teacher found that the Excalidraw MCP server (`https://mcp.excalidraw.com/mcp`) only works with a workspace, which is a paid service. Core exercise M3 ("Een schema tekenen met Excalidraw") and the live moment on slide 42 depended on it. The course text said no account was needed. Module 9 had been published to Canvas that same morning, and some students had already started on the exercises.

The paid-workspace requirement was observed by the teacher in class. It was not checked against Excalidraw's own documentation.

## Impact

- Core exercise M3 could not be done for free, in class or at home.
- The planned live demo (slide 42) could not run.
- Section 9.7, quiz 9.7 (two questions) and the fill-in file described a service that no longer worked as written.
- Students who had already started on M3 had an `excalidraw` entry in `.mcp.json` and an M3 section in their fill-in file that no longer matched.

## Root cause

- The Excalidraw server was checked against documentation on 2026-12-05 and 2026-12-10 ("no account, an MCP App"), but never run end-to-end in Visual Studio Code with GitHub Copilot. `review/module-9.md` listed that as an open point: "Not run: anything in VS Code with Copilot".
- A core, in-class exercise depended on a free tier of an outside service, with no fallback in the material.

## Fix

Trello (`https://mcp.trello.com/v1`, free account) replaced Excalidraw, the same day, during the lesson:

- M3 became "Een kanban board in Trello". Students make a board with the lists Te doen, Bezig and Klaar by hand, the agent adds three cards and moves one to Bezig. The time went from 15 to 20 minutes.
- X1 became "Je kanban board bijhouden". The old X1 put the contents of `NOTES.txt` on a Trello board. In an unfinished fork that file still holds the club code, so a secret would have ended up online.
- Section 9.7, the learning goal, the glossary ("kanban board" replaces "MCP App"), quiz 9.7 (id unchanged), slides 39–43, the speaker notes, the live README, the live copy's `.mcp.json`, the fill-in file and the assignment description were all updated.
- Slide 42 became a normal slide. A Trello demo would need the lecturer's own account, which the live rule in AGENTS.md does not allow.
- Published to Canvas and pushed in commit `9ccc35c`. The new fill-in file, the assignment description and `slides.pdf` were swapped in Canvas by hand.

## What we tell students

A Canvas announcement during the lesson, with a short apology: what happened, that M3 is now Trello, that a free Trello account is needed, and that students who already started only need to follow the new M3 steps (step 3 replaces `.mcp.json`) and copy their answers into the new fill-in file.

## Lessons for the evaluation

- Run every external service end-to-end in the real agent harness before publishing, not only against its documentation. Record the date of that run.
- A core exercise that depends on an outside service needs a written fallback, or the service should be an extra.
- Check free tiers close to the lesson date: they can change between preparing and teaching.
- Questions for the evaluation: how many students had started M3 before the change? Did the Trello sign-up cost class time? Did the kanban board version work for everyone?
