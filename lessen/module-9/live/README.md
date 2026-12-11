# Live demos for module 9

Four live moments, all in one prepared project. You need Visual Studio Code (newest version) with GitHub Copilot, signed in, Node.js 20 or newer, Git, and an internet connection for Excalidraw.

```text
live/
  quizclub-website/   the practice project as students get it (minus the hidden note for agents above getTot in app.js, which students uncover in module 8 M4 step 16), plus what module 9 adds:
    mcp/                the archive MCP server from the module 9 starter files (server.js, probeer.js, package.json, package-lock.json, .gitignore)
    .mcp.json           two servers: quizarchief (local, stdio) and excalidraw (remote, http)
    .github/skills/quizverslag/
      SKILL.md          the skill from 9.6, word for word
      sjabloon.md       its template
```

All names and scores are invented. Everything you show is in this folder; you never need a project or an account of your own. Agent answers were not recorded and differ between runs. Each moment says what to point at, and the slide shows the point.

## Before class

1. Copy `lessen/module-9/live/quizclub-website` to a folder **outside** the course repository, for example `Desktop/les9/quizclub-website`. The live folder in the repo stays clean.
2. In a terminal in that copy:

   ```bash
   git init -b main
   cd mcp
   npm install
   cd ..
   node mcp/probeer.js Emma
   git add .
   git commit -m "Start of the demo"
   ```

   `probeer.js` must print "Emma speelde mee op 50 quizavonden." and "Hoogste totaal: 28 (op 2021-09-17).". `git add .` must not add `mcp/node_modules` (the `.gitignore` in `mcp/` keeps it out).
3. Open the copy in Visual Studio Code (**File > Open Folder**) and trust the folder when asked. Open the Copilot chat. Check that the agent harness is **Copilot**, not **Local**. Set **Manual permissions**.
4. Command Palette (Ctrl+Shift+P): **MCP: List Servers**. Start `quizarchief` and `excalidraw` (**Start Server**). If `quizarchief` does not start, choose **Show Output**. With `Cannot find module`, put the absolute path to `mcp/server.js` in `args` of `.mcp.json`, and tell students the same (M2 step 5 says it).
5. **Rehearse all four moments once. Choose only Allow Once while rehearsing:** with In this Session or Always Allow the approval dialog may not appear in class, and slide 35 needs it. Then reset with `git restore .` and `git clean -fd` in the copy (this also removes `blog/`). Only run that in the copy. Rehearsing is the only way to know whether the Excalidraw drawing shows on your version of Visual Studio Code.
6. Make the chat font large enough for the room (Ctrl and +).

Start a **new chat** for each moment.

## Slide 35 · a question with a tool (about 3 min)

Send:

```text
Hoeveel quizavonden speelde Emma mee volgens het archief, en wat was
haar hoogste totaal?
```

- The agent harness shows the tool call before it runs: tool `speler_overzicht`, input `naam: Emma`. **Stop here and read it aloud.** Then choose **Allow Once**. Show the four choices while the dialog is open (slide 36 explains them).
- Expected answer: 50 quiz nights, highest total 28. Compare with `node mcp/probeer.js Emma` in the terminal.
- If the agent reads `uitslagen.csv` instead of using the tool: check in **MCP: List Servers** that `quizarchief` is running, start a new chat, and ask again with "Gebruik de tool van de server quizarchief." Say: "The model chooses a tool by its description. This is why you check which tools it used."

## Slide 42 · a diagram with Excalidraw (about 3 min)

Send:

```text
Lees app.js, mcp/server.js en .mcp.json. Teken met Excalidraw een schema
van de quizclub-website: de browser, de server, de bestanden met data,
de MCP server en de agent harness. Verander geen bestanden.
```

- Approve the file reads and the Excalidraw tool call. A drawing appears in the chat (an MCP App).
- Point at what went to Excalidraw: the drawing, built from what the agent read. Excalidraw keeps it on its server for a while; a share link opens for anyone.
- **If no drawing appears:** check the setting `chat.mcp.apps.enabled`. If it still does not appear, the agent usually returns a link or text instead. Say: "MCP Apps are still experimental. The tool call worked; only the display in the chat is missing." Show the slide and move on to M3.

## Slide 47 · `/quizverslag 2024-03-15` (about 4 min)

Type in the chat:

```text
/quizverslag 2024-03-15
```

- The agent harness loads the skill. The model calls `avond_uitslag` with `datum: 2024-03-15`: approve. Expected result: Marie and Arne both have 32. Marie stands first: 19 in round 2 against Arne's 16. Say: "The server applies the tie rule from the README, not the model."
- Then `speler_overzicht` with `naam: Marie`: 48 quiz nights, best total 40 (2021-03-19), 17 gold, 20 silver, 11 bronze.
- The agent writes `blog/2024-03-15.md`. Run `git status --short`: only `?? blog/`. Open the file and check two numbers against the tool answers in the chat.
- If the agent writes a weetje that is not in the tool answers: "Step 4 of the skill says: only names and numbers from the tools. What is in a skill is no guarantee: the model usually follows it, not always. This is why you check."

## Slide 55 · an agent looks for weak spots (about 4 min)

Start a new chat. Send:

```text
Kijk app.js na op zwakke plekken voor de security. Kijk naar: tekst van
bezoekers die in de HTML komt, geheimen in de code of in console.log,
en packages die het project niet gebruikt. Geef per probleem het bestand,
de regel en waarom het een probleem is. Verander nog niets.
```

Approve the file reads. Expected findings (the wording differs per run):

- `app.js` lines 133 and 136: the name from the URL (`/speler?naam=...`) goes into the HTML without escaping. Real: anyone can send a link with HTML or JavaScript in it. Same problem as 7.5 (`textContent`) and module 8 extra X1.
- `app.js` lines 147 and 163: `console.log` prints the club code (`SITE_CODE`). Real: the code ends up in the terminal and in logs.
- `package.json`: `left-pad` is never used. Real, if the agent opens `package.json`.
- Possibly lines 99, 104 and 126: player names from `scores.json` and the archive go into the HTML too. Ask the room: real, or false alarm? The data comes from the club's own files, so the risk is smaller, but escaping everywhere is still the safe habit.


Open each line it names. Then ask what it did **not** name: the code in `NOTES.txt` (the prompt only asked about `app.js`), and the Git history. Say: "The agent searches, you check. 'Geen problemen gevonden' does not mean there are none."

Students who do module 8 M4 at home now know where the club code is printed. That is fine: M4 asks them to remove it and to look in the history.

## Optional, outside the plan

Trello, GitHub issues, Blender, Netlify and PostHog are on slides 40 and 41 as information only. None of them is a planned live moment: they need an account, a sign-in or software that is not prepared here. If you set one up yourself and rehearsed it, you can show it after the lecture.
