# Module 9: speaker notes

Notes for the lecturer. Slides: [slides.html](slides.html). Slide numbers match the counter at the bottom right of each slide.

**What this lecture covers.** The afternoon after module 8, in the same fork of the quiz club website. Students extend their agent harness, and end with security:

1. **The parts** (9.1): a tool is an action the agent harness runs for the model; `AGENTS.md`, skills and MCP servers, and when each comes into the context; what is in `AGENTS.md` is no guarantee.
2. **Commands and context** (9.2): `/plan`, `/compact` with focus text, `/clear`; a new chat is not empty; choosing tools.
3. **Skills** (9.3): a folder with `SKILL.md`; `name` and `description`; progressive loading; a workflow you start yourself with `disable-model-invocation: true`.
4. **MCP** (9.4): MCP gives the agent tools for other programs; server, client, tool call; local and remote; why a tool and not a script.
5. **Connecting the archive server** (9.5): `probeer.js` first, then `.mcp.json`, then a question with a tool (live), approval choices.
6. **Other people's servers** (9.7): Trello as a kanban board (M3), GitHub, and what else exists.
7. **Skills and MCP together** (9.6): `/quizverslag` (live). Students build their own in M4 at home.
8. **AI and security** (9.8): injection in code and in an agent; five ways MCP goes wrong; the dangerous combination of three; how to work safely; the seven questions; an agent that looks for weak spots (live).

The order in class differs from the text in one place: 9.7 (Trello) comes before 9.6, so the most visible moment is not at the end of the day. The exercise page follows the class order.

**Why our own MCP server?** `opdrachten/module-9/starter/mcp/server.js` is a small server (about 160 lines) written for this course. Students do not write it: they copy the folder, run `probeer.js`, and add ten lines of `.mcp.json`. It is the only MCP server they can see completely: they can open the code, test it without an agent, and it answers the archive question from 8.3 exactly. It needs no account, no network and no money. Excalidraw then shows the same idea with a server on the internet.

**The idea that ties it together.** Slide 4: a skill describes the steps, MCP gives the agent new tools. The slides use no metaphors (no "recipe" or "hands"): many students are not native speakers, and a Dutch metaphor costs them more than it helps.

**Hands-on.** About 80 minutes of student work in class: E1 15, M1 20, M2 30, M3 15. M4 (own skill with tools, about 30 minutes), M5 (review a server of another club, no AI) and M6 (a skill that makes a new quiz for their own quiz game from module 8 M5, also from a pasted article) are homework. No debrief: when the timer ends, move on.

Prompts per exercise: E1 two, M1 two, M2 one, M3 two, M4 four, M5 none, M6 four. Students may let an agent write a `SKILL.md` or template, as long as they read every line. The fill-in file only asks for what is not visible in the fork.

**Students arrive with an unfinished fork.** That is expected. Slide 3 gets everyone onto a clean `main`. The MCP server finds the archive in `data/` or in the root, so it works in every state of a fork.

**What "LIVE" means.** Three live moments: slides 35, 47 and 55. You work in a prepared copy of `lessen/module-9/live/quizclub-website` that already has the MCP server, `.mcp.json` and the `quizverslag` skill. Setup, prompts, expected answers and what to say when something differs are in [live/README.md](live/README.md). **Rehearse all three tonight**, and choose only **Allow Once** while rehearsing.

## Before class

1. Update Visual Studio Code to the newest version. Check that the chat uses the **Copilot** agent harness, not **Local**.
   Ask students in advance (Canvas announcement) to make a free account on trello.com before class: M3 needs it, and signing up in class costs time.
2. Prepare and rehearse the live copy as in [live/README.md](live/README.md). While rehearsing, also check the three places marked `[CONTROLEREN]` before publishing (List Servers, Session Target, custom agent X5), and whether the relative path `mcp/server.js` in `.mcp.json` works. If it works, the absolute-path fallback in M2 step 5 is only a rescue.
3. Put the assignment in Canvas: **Oefeningen module 9**, submission type File upload (`docx,pdf`), with the fill-in file and the starter zip (`mcp/` and `mcp-andere-club/`). The fork URL goes at the top of the fill-in file; no separate text field. Replace the `[LINK …]` placeholders in `opdrachten/module-9/opdracht-module-9.html`. Remove the four `[CONTROLEREN]` markers after your rehearsal: a page with a marker is not published. Then publish both module 9 pages.
4. Open `slides.html`, press F.

## Timing

| Block | Slides | Content | Minutes |
|---|---|---|---|
| 1 | 1–5 | recap, clean `main`, the idea, agenda | 6 |
| 1 | 6–10 | 9.1 the parts | 6 |
| 1 | 11–15 | 9.2 commands and context | 5 |
| 1 | 16 | **E1** | 15 |
| 1 | 17–21 | 9.3 skills | 8 |
| 1 | 22 | **M1** | 20 |
| | 23 | break | 15 |
| 2 | 24–30 | 9.4 MCP | 8 |
| 2 | 31–36 | 9.5 the archive server, with the live tool call | 7 |
| 2 | 37 | **M2** | 30 |
| | 38 | break | 15 |
| 3 | 39–42 | 9.7 other servers, the kanban board | 5 |
| 3 | 43 | **M3** | 20 |
| 3 | 44–47 | 9.6 skills and MCP together, live `/quizverslag` | 5 |
| 3 | 48–56 | 9.8 AI and security, live security review | 12 |
| 3 | 57–59 | summary, homework | 3 |

**Late?** Cut slide 10 (the Local info box: it is in the text), slide 29 (local or remote), slide 41 (other servers) and slide 53 (it overlaps slide 54, and M5 uses the seven questions). In 9.8, never cut slides 50 and 52: they are the core. **Early?** Let students start M4 in class.

**If MCP does not work in the room** (old Visual Studio Code, the Local harness, a network problem): students still do E1 and M1. In M2 they do steps 1–4 (`probeer.js` works without any agent harness), and then M5 in class: it needs no agent. Show the live slides without the live part. They finish M2–M4 at home after updating.

## Slides

**1 · Title.**

**2 · Recap of this morning** (3 steps). `.gitignore` before the first commit; a commit before an agent starts; prompt injection.

**3 · Clean `main`** (3 steps). Give them two minutes to do it now. `.env` in the list? First a `.gitignore` (by now the evidence from module 8 E1 is already in their fill-in file). Work in progress goes in a commit on a branch, not on `main`. Then `git switch main`.

**4 · Statement: a skill describes the steps, MCP gives new tools** (1 step). The idea of the afternoon.

**5 · Agenda.** The `mcp` folder from the starter files is only needed in M2. M4, M5 and M6 are homework.

**6 · Section 9.1.** Ask the question. Most will say "the model".

**7 · A tool** (steps). The model writes a request; the agent harness runs it; the result goes into the context. The model itself runs nothing.

**8 · Three parts** (2 steps). `AGENTS.md`, skill, MCP server, and when each is in the context. Custom agents exist too: extra X5.

**9 · Statement: what is in `AGENTS.md` is no guarantee** (1 step). The model usually follows what is in `AGENTS.md` or a skill, but not always. What the agent must never do, you set in the agent harness: permissions and which tools are on. The harness enforces those, whatever the model does. Example: "Verander server.js niet" in `AGENTS.md` is text in the context; a custom agent without an edit tool cannot change the file at all. Link back to this morning: the winter theme's hidden instruction was also just text in the context.

**10 · Check the date of what you read** (1 step). Most material online is about the old harness, Local. Cut when late.

**11 · Section 9.2.** Let them type `/` now.

**12 · Four commands** (3 steps).

**13 · A new chat is not empty** (4 steps). Instructions of the agent harness, `AGENTS.md`, skill names and descriptions, tool descriptions. The control in the input field shows the tokens (it may show nothing until the first request).

**14 · `/compact` with focus text** (2 steps). A summary always loses something. New task: `/clear`.

**15 · Choosing tools** (1 step). **Chat: Open Customizations**, Tools. The choice applies to all chats: do not switch the archive tools off later.

**16 · E1, 15 min, two prompts.** `/compact` and `/clear` do not count; `/plan` does. Watch for students who cannot find the token control (hover over the small circle in the input field). The correct top three is Marie 17, Milan 16, Fatima 13. A fork that still has the unfixed `medaille()` (`t > 35`) gives Marie 15, Milan 9, Fatima 8 if the agent reuses that function: a good moment to point at, not a student error.

**17 · Section 9.3.**

**18 · A skill example.** The `beslissing-vastleggen` skill from the text. Point at the last line: change no code, no commit.

**19 · `name` and `description`** (1 step). The front matter is the block at the top of `SKILL.md`, between two `---` lines: the settings of the skill. Every course page in this repo has one too. The name equals the folder, lowercase. The description is what the agent chooses on.

**20 · Three steps into the context** (steps).

**21 · Who starts the skill** (2 steps). Two ways to start a skill: the agent starts it when the question is about that task, or you type `/naam`. Without an extra setting both work. `disable-model-invocation: true` means the model may not start it by itself: only you, with `/naam`. Why: some steps belong at a moment you choose, such as a check right before a commit. A skill only you start is a workflow. M1 asks students why `controleer` has this line.

**22 · M1, 20 min, two prompts.** Watch for: the skill not in the `/` list (folder name, `name` in the front matter); "Klaar voor een commit" despite Emma's 21: that is the learning point of step 4, a check by a model is not a test. Students throw the change to `scores.json` away with Discard Changes or `git restore`: that is intended.

**23 · Break.**

**24 · Section 9.4.** Ask the question: in E1 the agent read or searched 2 135 lines. Can that be faster, and surely right?

**25 · Tools for other programs** (2 steps). Built-in tools; a skill (the steps of a task, in a file); MCP (new tools for another program or service).

**26 · MCP, server, client** (2 steps). An open standard; the same server works in other agent harnesses.

**27 · A tool call** (4 steps). Step 4, the approval, is where the student reads.

**28 · Statement: a tool description is a prompt** (1 step). Remember this for 9.8: a description can also hide an instruction.

**29 · Local or remote** (1 step). Cut when late.

**30 · A fourth way** (1 step). The 8.3 question ("Wie haalde het vaakst goud?") answered four ways. Read the middle column, "Wie telt?": the model itself, the model on what it found, a script the agent writes now, or the code of the MCP server. Only the last one is code you checked once (in M2 with `probeer.js`) that stays the same for every question. A new script must be checked every time.

**31 · Section 9.5.** Explain once why this server exists: we wrote it for the course, it is small, they can read it and test it without an agent.

**32 · Three tools** (2 steps). The server has its own copy of the rules, so it works in any state of the fork.

**33 · `probeer.js`** (2 steps). Install, then test without an agent. The `.gitignore` in `mcp/` keeps `node_modules` out of Git; `git status` shows a new folder as one line, so check with `git check-ignore`.

**34 · `.mcp.json`** (3 steps). List Servers, Start Server, Show Output. Never a secret in `.mcp.json`.

**35 · LIVE: a question with a tool** (2 steps). See [live/README.md](live/README.md). Stop at the approval dialog and read the tool call aloud. Choose Allow Once.

**36 · Approval choices** (1 step). Unknown server or a tool call that does not fit your question: Skip.

**37 · M2, 30 min, one prompt.** Watch for:
- `npm install` in the wrong folder (it must be inside `mcp`);
- `Connection closed` in `probeer.js`: run `node mcp/server.js` to see the error;
- the server not starting from `.mcp.json`: Show Output; with `Cannot find module`, the absolute path in `args` (M2 step 5);
- Allow Once chosen without reading the tool call.

**38 · Break.**

**39 · Section 9.7.** "An agent that puts the tasks of your project on a board?"

**40 · Two remote servers** (2 steps). Trello with a free account (M3), GitHub with your own account (extra X3).

**41 · Other servers** (1 step). Playwright, Netlify, PostHog, Blender. Blender runs Python on your computer. "More useful means: check more carefully" leads to 9.8. Cut when late.

**42 · A kanban board** (4 steps). Not a live moment: a demo would need your own Trello account, and students do it themselves right after. Explain the three lists: every task is a card; when you start it, it moves to Bezig; when it is done, to Klaar. Many teams plan their work this way. The board and the lists are made by hand on trello.com: the Trello MCP server can make and move cards, but its tool list has no tool to create lists. Then the two points: every card is a tool call to read, and what is on the board is online at Trello.

**43 · M3, 20 min, two prompts.** Students make the board and lists by hand first, pick three open points from the module 8 checklist, then connect Trello. The exercise page gives the full `.mcp.json` with both servers. Watch for:
- students without a Trello account: they sign up now (e-mail or Google), which costs a few minutes;
- the sign-in page: the agent needs write access to make and move cards;
- students who still have an absolute path from M2: they keep it;
- cards that do not show up: refresh the board on trello.com, and check the agent used the board name `Quizclub-website`.

**44 · Section 9.6.** Back to slide 4: the skill gives the steps, the tools give the numbers.

**45 · Three approaches** (2 steps). Only a skill with tools gives the same form and exact numbers.

**46 · The skill names the tools.** Point at the two tool names and at step 4: only numbers from the tools.

**47 · LIVE: `/quizverslag 2024-03-15`** (2 steps). See [live/README.md](live/README.md). Marie wins the tie on round 2: the server applies that rule. Then: "M4 at home: you make one like this yourself, with a skeleton on the exercise page."

**48 · Section 9.8.** Read the question: module 7, module 8, and now MCP.

**49 · Two times the same mistake** (2 steps). Injection in code (7.5) and in an agent (8.5). The highlighted row is the difference: for code there is a fix that always works.

**50 · Statement: no fix that always works** (1 step). The core of 9.8. For a model everything is text in one context. So you limit what the agent can do when it goes wrong.

**51 · Five ways it goes wrong** (4 steps). Tool poisoning links back to slide 28: the description of a tool is in the context at every question, so a hidden instruction there is read too.

**52 · The dangerous combination** (3 steps). Private data, text from others, sending something out. Then the example of the issue. "Take one of the three away, and it no longer works." Ask: which one would you take away here? (The comment tool, or the secret out of the folder.)

**53 · Limit what the agent can do** (3 steps).

**54 · Seven questions** (6 steps). Read them; M5 at home uses them.

**55 · LIVE: an agent looks for weak spots** (2 steps). See [live/README.md](live/README.md). Open every line it names. Ask the room: real, or false alarm? Then: what did it not name?

**56 · Statement: the agent searches, you check** (1 step). "No problems found" does not mean there are none. GitHub also helps: Dependabot for packages with a known vulnerability, secret scanning for secrets in a repository.

**57 · Summary** (5 steps).

**58 · Homework** (2 steps). M4 (skeleton on the exercise page), M5, and M6: a skill for new quizzes in their own game. "Typing the same prompt for every quiz night is the problem a skill solves." Test jezelf 9.1–9.8, extras including X7 (have your own fork checked for weak spots). Hand in the fill-in file and the fork URL.

**59 · Questions.**
