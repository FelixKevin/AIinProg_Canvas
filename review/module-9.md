# Review module 9

Reviewer notes. This folder is never sent to Canvas.

**Status: published on 2026-12-11.** Both pages and the eight Test jezelf quizzes (254224, 254226–254232) are in Canvas. The four `[CONTROLEREN]` markers were removed before publishing; the points they marked (9.5 List Servers, 9.7 MCP Apps setting, the exercise Session Target and X5) still need a check in the rehearsal, and the text changed if something differs. Slides, speaker notes and `live/` are in `lessen/module-9/`; the fill-in file, `opdracht-module-9.html` and `startbestanden-module-9.zip` are in `opdrachten/module-9/`.

## Why this module looks like this

Module 9 is about extending the agent harness: slash commands, skills and MCP, and it ends with security for agents and MCP (9.8). It follows module 8 directly, on the same afternoon: students keep working in their **fork of the quizclub-website**, and every extension is a file in that repository.

The didactic thread is the same as in 1.4 and 8.3: **what comes into the context, and when**. AGENTS.md, skill names and descriptions and tool descriptions are always there; the rest of a skill comes in when it is needed; a tool's result comes in once it is called. A second thread: **a rule is not a boundary**. A rule in AGENTS.md or a skill is a request to the model, while permissions and tool selection are enforced by the agent harness. The image that ties skills and MCP together: a skill is the recipe, the built-in tools are the agent's hands, MCP gives it extra hands (9.4, 9.6).

## Section 9.8 AI and security (added 2026-12-10, late)

Asked for by the teacher: MCP as an attack vector, prompt injection and how to limit it, checking servers before installing, and using an agent to find weak spots. Content:

- injection in code (7.5, `textContent`, SQL injection in the text only) next to injection in an agent (8.5); the difference: for code there is a fix that always works, for a model there is not yet;
- five ways MCP goes wrong: text of others via a tool, **tool poisoning** (a hidden instruction in a tool description; a server can also change its tools after approval), a fake or bad package via `npx`/`uvx`, too many rights, secrets;
- the dangerous combination of three (private data, text of others, sending something out), with a GitHub-issue example; take one away;
- how to work safely (six bullets), the seven questions (moved here from 9.7), and an agent looking for weak spots with a checklist prompt, then checking each point (builds on 7.5); Dependabot and secret scanning in one sentence;
- quiz 9.8: seven questions; three of them moved from 9.7 (npx `@latest`, the Trello card, Browse MCP Servers). Quiz 9.7 has two new questions (Excalidraw, MCP App). No SQL-like strings in any quiz.
- Exercises: M5 now refers to 9.8 and has a new step 5 (which three things together); new extra X7 (have your fork checked for weak spots). Slides: 9.8 has its own block with a live moment (an agent reviews `app.js`).

Terms not named on purpose: "lethal trifecta" (the idea is explained without the name), "rug pull" (one sentence: a server can change its tools after you approved it).

## Review of 2026-12-10 and what changed

Four review agents (didactics and accuracy, for modules 8 and 9) read the draft. Changes made after that review:

- **Cut from the text** (too much for a first-year afternoon after a full morning): the hook and custom-agent rows in the 9.1 table (custom agents stay as one sentence and extra X5), `user-invocable: false`, `/fork` and `/btw`, "Twee aanpakken vergelijken", "Zelf de context kiezen" (repeats 8.3), the zod details, the `console.log` paragraph and its quiz question (moved to extra X4).
- **Corrected** against the docs:
  - a new chat is not empty: it holds the harness instructions, AGENTS.md, skill names and descriptions and tool descriptions (9.2 and quiz 9.2);
  - the tool selection in Agent Customizations applies to all chats, not one; the window opens with **Chat: Open Customizations**;
  - a skill whose `name` differs from the folder *may* not load; silent failure is documented only for invalid characters; check under **Agent Customizations > Skills**;
  - the `mcp` folder uses three packages; npm installs 14;
  - the GitHub issues server can read, create and update issues and add comments (not only read and create);
  - Excalidraw keeps drawings on its server for a while, and a shared link opens for anyone; MCP Apps are experimental;
  - Trello: boards and cards can be created, cards and lists moved (creating lists is not listed);
  - the Local info box: skills replace prompt files, `.mcp.json` replaces `.vscode/mcp.json`, `@workspace` is simply not needed;
  - quiz 9.1 Q1: the hook item is replaced by "the description of a tool that is on"; quiz 9.5 categorize: the two almost identical Allow Once categories are merged.
- **`node_modules`:** `git status` folds a new untracked folder into one line (`?? mcp/`), so the old check could never show `mcp/node_modules/`. The starter now ships `mcp/.gitignore` with `node_modules/`, and the text and M2 use `git check-ignore mcp/node_modules`. Tested in a fresh clone: it prints `mcp/node_modules`, and `git add -n .` lists only the five `mcp` files.
- **Exercises:** honest times, Excalidraw moved forward (it is now M3, the skill is M4), M2 checks one package and has no decision record, M4 has a SKILL.md skeleton, M5 is homework, and "Kom je net van module 8?" gets students onto a clean `main`.

## Plain wording (teacher request, 2026-12-11)

Several phrases were confusing in Dutch, also for the teacher, so they are replaced with literal wording. Text, slides, speaker notes, quizzes 9.1, 9.3, 9.4, 9.6 and 9.7 (ids unchanged, no attempts yet) and the exercise page.

- "Een regel is geen grens" / "Een grens stelt de agent harness": "regel" also means a line of text, "grens" is not natural here, and the word order is ambiguous. Now: "Wat in `AGENTS.md` staat, is geen garantie. Wat de agent zeker niet mag doen, stel je in in de agent harness: je permissions, en welke tools aan staan."
- "Een skill is het recept, MCP geeft de agent extra handen" (intro, slide 4, slide 25, heading 9.6, summary, quiz 9.6 feedback): metaphors removed. Now: a skill describes the steps, a MCP server gives the agent new tools. Heading 9.6 is "Skills en MCP samen" (anchor `#9_6` unchanged).
- "als de taak past", "wanneer de skill past": now "als je vraag over die taak gaat", "voor welke taak de skill is". "Die regel past de server toe": now "Die regel zit in de server, niet in het model".
- Slides: "beslissen alles", "niets extra / Past bij", "Dan mag het langer", "Hoe nuttiger, hoe beter je nakijkt", "Goed / Mis", "het lukt niet meer", "Commit voor, diff na" rewritten in full sentences.
- 9.3 "Wie start de skill?" rewritten: the two ways a skill starts (the agent, or you with `/naam`), the `controleer` front matter as an example, what `disable-model-invocation: true` means and why you would want it (M1 asks this). The front matter is introduced as "bovenaan `SKILL.md`, tussen twee lijnen `---`, de instellingen van de skill". Slide 21 is two cards instead of a table.
- 9.4 table and slide 30 "Een tool is een script dat je één keer controleert": the title did not follow from the table. The table now has a column "Wie telt?" (the model, the model on what it found, a script the agent writes now, the code of the MCP server) and "Kan je het antwoord vertrouwen?". Title: "Met een tool telt code die je één keer controleerde".
- Not changed: "regels" for lines of a file and "de regels van de quiz" are used course-wide; once the `AGENTS.md` statement no longer says "regel", the two meanings no longer meet in one sentence.

## Excalidraw replaced by Trello (2026-12-11)

The teacher found that the Excalidraw MCP server now asks for a workspace, which is a paid service. Trello works with `https://mcp.trello.com/v1` and a free account. So Trello is now the core remote server:

- **M3** is "Een kanban board in Trello": students make a board `Quizclub-website` with the lists Te doen, Bezig and Klaar by hand (the Trello MCP tools create and move cards, not lists), pick three open points from the module 8 checklist "Je fork is af als...", let the agent put them in Te doen, and move one to Bezig. 20 minutes, two prompts. "Voor je begint" and the assignment ask for a free Trello account before class.
- **X1** is now "Je kanban board bijhouden": the agent checks which cards in Bezig are done in the fork and moves them to Klaar with the commit. The old X1 used `NOTES.txt`, which may still hold the club code in an unfinished fork: that would put a secret on an online board.
- **Text 9.7:** Excalidraw and the MCP App idea are gone; Trello is explained as a **kanban board** (new term, replaces "MCP App" in the Samenvatting). Title "9.7 MCP servers van anderen: Trello en GitHub" (anchor unchanged). Learning goal and the 9.4 table updated.
- **Quiz 9.7** (id unchanged, no attempts): the Excalidraw question and the MCP App question are replaced by a Trello question (what goes to Trello's server) and a true/false on read-only access.
- **Slides:** 39 and 40 updated, slide 42 is a normal slide about the kanban board (not live: a Trello demo would need the lecturer's own account, which the live rule in AGENTS.md does not allow), slide 43 is the new M3 with a 20-minute timer. Block 3 timing: 9.7 5, M3 20, 9.6 5, 9.8 12. Three live moments remain (35, 47, 55). The live copy's `.mcp.json` has only `quizarchief`.
- **Fill-in file:** M3 section and the X1 title rewritten (python-docx; open it in Word once to check).

## Facts checked against the documentation (2026-12-05, rechecked 2026-12-10)

- **VS Code 1.143 (2026-10-21)** made the new Copilot harness the default. **1.146** deprecated the old harness, now called "Local", which will be removed in February 2027. 1.150 is current (2026-12-09).
- In the new harness: prompt files (`.prompt.md`) are not loaded, `@` participants are not supported, and `.vscode/mcp.json` with `servers` is the legacy format. That is why the module teaches skills (with `disable-model-invocation: true` for workflows you start yourself) and `.mcp.json` with `mcpServers` at the workspace root.
- Slash commands in the table: `/plan`, `/compact` (with focus text), `/clear`, `/skill-name`. `/fork` and `/btw` exist but were cut. Forking a chat does not isolate file changes.
- Skills: `.github/skills/<name>/SKILL.md`; `name` lowercase letters, digits and hyphens, equal to the folder, no leading or trailing hyphen and no `--`; `description` up to 1024 characters; `disable-model-invocation`. Progressive loading in three steps, as in 9.3. Open standard at agentskills.io; other harnesses use the same format, sometimes in another folder (`.claude/skills/`, `.agents/skills/`).
- MCP: `.mcp.json`, `mcpServers`, `type`/`command`/`args`/`env`/`url`/`tools`. Workspace servers inherit Workspace Trust. Approval choices: Allow Once, In this Session, Always Allow, Skip. **MCP: List Servers** with Start, Stop and Show Output. After a code change, Stop and Start the server.
- MCP SDK v2: `@modelcontextprotocol/server` 2.4.0, `@modelcontextprotocol/client` 2.4.0, `zod` 4.6.7, fixed versions, Node 20 or newer. `server.js` uses `server` and `zod`; `client` is used only by `probeer.js`.
- Excalidraw MCP (`https://mcp.excalidraw.com/mcp`): no account, an MCP App. Each drawing is stored as a checkpoint on their server (30 days when Redis is configured); `export_to_excalidraw` uploads an encrypted copy with the key in the link. The repository has no licence file.
- Trello MCP (`https://mcp.trello.com/v1`) is by Atlassian; free account; OAuth with a read or read/write choice.
- GitHub MCP `https://api.githubcopilot.com/mcp/x/issues`: only the issues toolset (`issue_write`, `add_issue_comment`, `update_issue_comment`, `sub_issue_write`, `update_issue_status`, plus reads). The URL limits the tools, not the sign-in scopes. A read-only variant exists at `…/mcp/x/issues/readonly`.
- Blender: the community server **MCP for Blender** (`mcp-for-blender`, GPLv3) is not made by the Blender Foundation. It runs any Python in Blender; `BLENDER_MCP_SAFE_MODE=1` blocks file and network access; `DISABLE_TELEMETRY=true` turns telemetry off. Only mentioned in 9.7 and used as a teacher demo.
- Copilot Student includes agent mode and MCP.

## New terms

| Term | Lidwoord | Meervoud | Nederlands bij introductie |
| --- | --- | --- | --- |
| tool | de | tools | "een actie die de agent harness voor het model uitvoert" |
| slash command | het | slash commands | – |
| skill | de | skills | "een werkwijze die je opnieuw gebruikt" |
| front matter | de | – | – |
| workflow | de | workflows | "een vaste reeks stappen" |
| MCP (Model Context Protocol) | – | – | – |
| MCP server | de | MCP servers | – |
| MCP client | de | MCP clients | – |
| tool call | de | tool calls | – |
| custom agent | de | custom agents | – |
| kanban board | het | kanban boards | – |
| omgevingsvariabele | de | omgevingsvariabelen | – |
| stdio, HTTP | – | – | – |

"tool" was used informally before; 9.1 defines it. "hook" and "preview" were dropped.

## The project

Module 9 has no starter project of its own. Students work in their fork of github.com/tridima/quizclub-website. The starter zip has two folders:

- `mcp/`: the archive MCP server (`server.js`, `probeer.js`, `package.json`, `package-lock.json`, `.gitignore` with `node_modules/`). It is **self-contained**: it has its own copy of the README rules and finds the archive in `data/uitslagen.csv` or in the root, so it works in every state of a fork. Without an archive it stops with "Het archief uitslagen.csv is niet gevonden, in data/ of in de hoofdmap." The copy of the rules is on purpose (it works before M1 of module 8 is done); importing them from `stats.js` would be a good extra later.
- `mcp-andere-club/README.md`: the M5 material.

`avond_uitslag` applies the tie rule to the order: on 2024-03-15 Marie (13+19) stands before Arne (16+16), both 32. The worked example in 9.6 uses that.

## Text structure

| Section | Content |
| --- | --- |
| 9.1 | the parts of an agent harness (instructions, skill, MCP server), a rule is not a boundary, the Local info box |
| 9.2 | `/plan`, `/compact`, `/clear`; what a new chat already holds; choosing tools |
| 9.3 | skills, who starts a skill, testing it, "Waarom een skill?" |
| 9.4 | how MCP works (extra hands), the six-step tool call, local vs remote, "Waarom MCP?" |
| 9.5 | the archive server in the fork: packages, `probeer.js`, `.mcp.json`, approvals, changing a tool |
| 9.6 | **skills and MCP together**: worked example `/quizverslag` (SKILL.md + sjabloon.md) |
| 9.7 | other people's servers: Trello as a kanban board, GitHub; others in one paragraph |
| 9.8 | AI and security: injection, five ways MCP goes wrong, the dangerous combination, working safely, the seven questions, an agent looking for weak spots |

Text and exercises use different cases: the text builds `quizverslag` and `beslissing-vastleggen`; the exercises build `controleer` (given) and `spelersprofiel` (written by the student from a skeleton). `quizverslag` is extra X2.

## Code that was checked

- `node mcp/probeer.js Emma` in a fresh clone of the practice repo: the output in 9.5 is real (50 nights, best 28 on 2021-09-17, 11 passed, 2 bronze). Same result with the archive moved to `data/`.
- `avond_uitslag` 2024-03-15: Marie 32 (zilver), Arne 32 (zilver), Victor 31… `speler_overzicht` Marie: 48 nights, best 40 on 2021-03-19, 48 passed, 17 gold, 20 silver, 11 bronze. These are the numbers in the 9.6 walkthrough.
- `mcp/.gitignore`: see above.
- Not run: anything in VS Code with Copilot (skills, `.mcp.json`, approvals, MCP Apps, Trello, GitHub).

## Answer keys

- **E1:** the correct first three: Marie 17, Milan 16, Fatima 13. The agent's own answer may differ. Step 2: even before the first prompt the context holds the harness instructions, AGENTS.md, skill and tool descriptions (the control may show nothing until a request is sent).
- **M1 step 3:** 21 is above the maximum of 20 points per round (README rule). Step 4: "Nog niet klaar", because of that rule. The tests do not read `scores.json`, so a model may miss it and say "Klaar voor een commit"; that is the learning point (a check by a model is not a test). Step 5: only new files in `.github/`.
- **M2 step 2:** `@modelcontextprotocol/server` 2.4.0 exists, maintained by the Model Context Protocol project, source on github.com/modelcontextprotocol/typescript-sdk, licence Apache-2.0. Step 3: three tools. Step 4: `git check-ignore` prints `mcp/node_modules`; the file is `mcp/.gitignore`. Step 7: `speler_overzicht`, `naam: Emma`, 50 and 28.
- **M3 (Trello):** the board `Quizclub-website` with the lists Te doen, Bezig and Klaar is made by hand; three cards in Te doen from the module 8 checklist; one card moved to Bezig (screenshot). Step 4: the agent needs read and write access. Step 5: a tool that creates a card, with the board or list and the card name as input. Step 8: the card titles went to Trello's server and are online in the student's account; nothing secret if the tasks come from the checklist. `.mcp.json` has no password or key: the sign-in is handled by the agent harness.
- **M4 (skill):** Marie: 48 nights, best total 40 on 2021-03-19, passed 48 times, 17 gold, 20 silver, 11 bronze. Skeleton: tool `speler_overzicht`, file `spelers/<naam>.md`, figures only from the tool. Step 6 shows whether the `description` makes the agent pick the skill by itself.
- **M5:** `lees_bestand` and `zoek_bestanden` reach every file on the computer, `voer_uit` runs any command, `stuur_uitslag` uses the club code and the internet, `stuur_feedback` sends data to the makers; `npx -y …@latest`, unknown makers, a secret in a file in Git. Also accept a fourth problem: the README uses the legacy `.vscode/mcp.json` with `servers`. Step 5: private data (`lees_bestand`, `zoek_bestanden` reach every file), text of others (issues via the GitHub server), sending out (`stuur_uitslag`, `stuur_feedback`, GitHub comments). Always Allow for tools that run or send; "Gebruik hem zoals je wil" is not a licence. Note: the package name in that README is not registered on npm (404), so copying the config would run whatever someone registers later. Another reason not to.

## Quizzes

Eight Test jezelf blocks, 32 questions, ids `test-jezelf-9-1-…` to `test-jezelf-9-8-…`. Quiz 9.7 keeps its id; its content changed (three security questions moved to 9.8): quizzes are practice only, so that is fine. Feedback on every option, `(zie 9.x)` checked. No SQL-like strings. Two questions quote a prompt-injection sentence (9.8 Trello card, 9.8 the GitHub-issue scenario); not the kind of string the firewall blocks, but check after the first publish.

Weakest questions, to rewrite later: 9.4 Q3 (local vs remote, the correct option repeats the text), 9.3 Q2 (silly distractors), 9.1 Q4 (trivia).

## Exercises

- Seven core exercises, about 160 minutes: E1 15, M1 20, M2 30, M3 15, M4 30, M5 20, M6 30. In class E1 to M3; M4, M5 and M6 at home. Every exercise on its own branch (the routine from module 8).
- **M6 (quiz skill, core, homework):** builds on module 8 M5 (the quiz game). Step 2 shows what you retype each time; the skill holds the format, the place, the number of questions, "only answers from the text, invent nothing", and the source of a pasted article (licence, 7.1). Students whose game is not finished finish it first (M6 step 1).
- **X7:** expected findings as in `lessen/module-9/live/README.md`, slide 55 (the URL name in the HTML, `SITE_CODE` in `console.log`, `left-pad`), plus false alarms on names from the club's own data.
- All exercises run in the student's fork; no checkpoint folders. The fork may be unfinished: the server finds the archive itself, M1 checks against the README rules, and "Kom je net van module 8?" says how to get to a clean `main`.
- M2, M3 and M4 depend on the MCP connection. M2 step 5 gives a fallback for the relative path (an absolute path in `args`).
- Trello, GitHub, the full `quizverslag` skill, a new tool and a custom agent are extras. Blender is only mentioned in 9.7 and is a teacher demo.

## Open points for the teacher

1. **Try every Copilot step once** in the newest VS Code (1.150): the `/` list, the context control, a skill with `disable-model-invocation`, `.mcp.json` at the root with the relative `args`, Start/Stop Server, the approval dialog, `/compact` with focus text, the Trello sign-in and a card created and moved by the agent. The four `[CONTROLEREN]` markers (9.5 List Servers, 9.7 MCP Apps setting, exercises "Session Target" and X5) are the places I am least sure of.
2. **Relative path in `.mcp.json`** (`"args": ["mcp/server.js"]`): the docs do not give the working directory for the Copilot harness. If it fails, use an absolute path and change 9.5.
3. **Custom agents (X5):** the settings reference lists `github.copilot.chat.cli.customAgents.enabled`, default false. Check whether **Nakijker** shows up.
4. **Issues on the practice repo:** `tridima/quizclub-website` has Issues on. In X3 an agent with the student's account could create an issue there instead of in the fork. Consider turning Issues off.
5. **Blender:** check the add-on panel and button names before a demo.
6. **Startgids:** it says nothing about the Copilot vs Local harness or Session Target.
7. **AGENTS.md of the course repo** lists modules 1–8 in the module boundaries table. Module 9 is not in it; I did not change it.
8. **Built:** slides, speaker notes, `live/`, fill-in file, zip and `opdracht-module-9.html`. The live copy leaves out the hidden note for agents in `app.js`, so the afternoon demos cannot reveal it before module 8 M4 step 16.
