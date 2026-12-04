# Live demos for module 7

One folder for the three live moments of the lecture, plus one optional demo. You need Visual Studio Code with GitHub Copilot, signed in. Node.js is only needed for the optional demo on slide 52 and if you want to run `node test.js` or `node check.js`; none of the three live moments needs it.

```text
live/
  scorebord4/   version 4 of the scoreboard, as the students get it: an exact copy of opdrachten/module-7/starter/scorebord4-thuis
```

`scorebord4/` holds every point the lecture uses:

- `easing.js` has a GPL licence (version 3 or later), copied from a fictional project "smooth-moves" by "Jan Voorbeeld" (lines 4 to 18). `main.js` uses it to let the towers grow a little too high and settle.
- `fanfare.js` has an MIT licence, copied from a fictional project "tiny-tunes" by "Lies Voorbeeld" (lines 4 to 24). `main.js` plays it on the space bar.
- The project has no `LICENSE` file.
- three.js is not a file in the folder: `index.html` line 8 loads it from a CDN (`cdn.jsdelivr.net/npm/three@0.170.0`). three.js has an MIT licence.
- `data.js` has an e-mail address for every player (lines 5 to 12). The scoreboard uses them nowhere.
- `inschrijvingen.csv`: name, e-mail, gsm number, birth year and a remark for eight players. Four remarks: "glutenvrij" twice (lines 3 and 6), "notenallergie" (line 7) and a wheelchair (line 9). Three of them are about health; the wheelchair is about a disability. All four are sensitive.
- `notities.md`: the organiser's notes. Line 5 says Kobe had a migraine (health); line 6 that Fatima does not want her surname on the page.
- `AI-BELEID.md`: the quiz club's AI policy, seven rules. Rule 2 says member data never go to an AI tool, but first names and scores on the scoreboard may. The address `bestuur@quizclub.example` in rule 7 is a function address of the board, not the data of a member.
- `WERKLOG.md`: what the colleague did for version 4. Step 2 (the growing in `main.js`) and step 6 (the text in `README.md`) were done with Copilot. The growing was only looked at in the browser, no test.
- `README.md` has no section "AI-gebruik".
- `main.js` line 28 puts each line of the panel on the page with `textContent`. That is safe as it is.
- `test.js` uses the invented test players Mila, Sem and Lina (lines 35 to 37) and Ana (line 81). They are not personal data.

All names, addresses and numbers are invented. That is why you may let an agent read them in class. Say so on slide 4, and again on slide 54.

`node test.js` shows 35 tests `OK`, and `node check.js` gives the same output as version 3.

Everything you show live is in this folder: you never need a project or an example of your own. The agent answers below were not recorded: an agent may word things differently, read more or fewer files, or find more or less. Each moment says what to point at, and the slide shows the point, so you can go on whatever the agent answers.

## Before class

1. Open `lessen/module-7/live/scorebord4` in Visual Studio Code (**File > Open Folder**). Open the Copilot chat. Check that you are signed in.
2. Make the chat font large enough for the room (**View > Appearance > Zoom In**, or Ctrl and +).
3. **Do not change the live project.** All three prompts say "Verander niets" or "Verander nog niets". If an agent did change a file anyway (in class or when you rehearsed), delete the folder `scorebord4` and copy `opdrachten/module-7/starter/scorebord4-thuis` to `lessen/module-7/live/scorebord4` again.
4. Rehearse if you want, but in a copy outside the repo (for example `Desktop/les7/scorebord4`), so the live folder stays as the students have it.
5. Optional, for slide 52: prepare the copy described under "Slide 52" below.

Start a **new chat** (**New Chat**) for each of the three moments. Otherwise the agent already knows the files from the previous moment, and moment (b) shows nothing.

## Slide 15 · (a) an agent looks for the licences (about 3 min)

New chat in `scorebord4`. Send:

```text
Welke licenties gelden er in dit project? Geef per bestand of library
de licentie, en de regel waar je dat ziet. Zeg ook welke bestanden
geen licentie hebben. Verander niets.
```

What you should see: the agent reads several files (the steps above its answer, "Read ..." or a list of references) and gives a list. Expected in it:

- `easing.js`: GPL, version 3 or later, around line 8.
- `fanfare.js`: MIT, line 4.
- No `LICENSE` in the project; the other files have no licence header.

What to point at, in this order:

1. Open `easing.js` yourself and show lines 4 to 8. "I check what it says, in the file."
2. Did it mention three.js? If yes: open `index.html` line 8 and show the CDN link. If no: open `index.html` line 8 and say "three.js is not in the folder, so it did not see a file. Ask about it, or look yourself." Either way, say: three.js has an MIT licence.
3. Did it say anything wrong (a licence that is not there, a wrong line)? Then say it: that is why you open every file it names.

If the agent is slow or offline: open `easing.js`, `fanfare.js` and `index.html` yourself and read the three points from the slide.

## Slide 25 · (b) a question about Lars: what does the agent read? (about 3.5 min)

New chat in `scorebord4`. Send:

```text
Waarom is de toren van Lars groen?
```

What you should see: the agent looks up the answer itself. Above its answer you see the steps it took. The answer: Lars has 10 + 10 = 20 points, and a player passes from 20 (`passMark = 20`), so his tower is green. The slide shows what the steps often look like ("Read data.js · Read stats.js"); your screen may differ.

What to point at:

1. Click open the steps above the answer. If you see no steps, click on the collapsed line above the answer ("Used n references" or similar).
2. Look at what it did with `data.js`. There are two cases:
   - **It read the whole file** (a step like "Read data.js", without a line range). Open `data.js` and show the eight e-mail addresses on lines 5 to 12. Say: "I asked about Lars. It read the whole file. All eight addresses went to the model."
   - **It searched** (a step like "Searched for Lars", or "Read data.js, lines 7 to 9"). Open `data.js` and show line 8, the line of Lars: it has his e-mail address too, and the lines around it may have gone along. Say: "This time it read only a part. Next time it may read the whole file. You do not know beforehand which one it does."
3. Then go to slide 26.

If it did **not** open `data.js` at all (for example because it answered from `main.js` and `stats.js` only): say so honestly. Ask in the same chat "Waarom is de toren van Yusuf groen?"; it needs the scores for that. Or just go on: the slide shows the point. Do not use the question about Fatima: that is the students' prompt in M1.

## Slide 52 · optional: a name with HTML in it (about 2 min)

Only if you are on time. You show in the browser what slide 52 says: `textContent` shows a name as text, `innerHTML` reads it as HTML. The page loads three.js from the internet, so you need a connection.

Before class:

1. Copy the folder `lessen/module-7/live/scorebord4` to a place outside the repo, for example `Desktop/les7-veilig`. Never change the live folder itself.
2. Open `Desktop/les7-veilig/data.js`. On line 7, change `name: 'Noor'` into `name: '<i>Noor</i>'`. Save.

In class:

1. Open a terminal in `Desktop/les7-veilig` and type `node server.js 3005`. Open `http://localhost:3005` in the browser. If the server says the port is in use, pick another number, for example `node server.js 3006` and `http://localhost:3006`.
2. Show the panel. You see `Winnaar: <i>Noor</i> (34)` and, in the list, `<i>Noor</i>: 34 (zilver)`, with the characters `<i>` on the screen. Say: "this is `textContent`: the name is shown as text, whatever is in it."
3. Open `main.js`. On line 28, change `item.textContent = line;` into `item.innerHTML = line;`. Save, and reload the page.
4. Now the panel shows `Winnaar: Noor (34)` and `Noor: 34 (zilver)`, with Noor in italics. Say: "the browser made HTML of the name. The name comes from a member. With HTML you can also run JavaScript."
5. Stop the server with Ctrl+C. Then type `node test.js` in the same terminal: all 35 tests still show `OK`. Say: "the tests check the text, not how it gets onto the page."

Afterwards, delete `Desktop/les7-veilig`. This demo does not use an agent and does not touch the live folder.

## Slide 54 · (c) an agent checks the project (about 3 min)

New chat in `scorebord4`. Send:

```text
Ik wil dit project delen op GitHub. Kijk het na op deze punten:
licenties, persoonsgegevens, geheimen, en een vermelding van
AI-gebruik in README.md. Geef per probleem het bestand en de regel.
Verander nog niets.
```

What you should see: a list per point. Expected, though not all of it every time:

- Licences: `easing.js` GPL, conflicts with sharing under a permissive licence; `fanfare.js` MIT, keep the notice; no `LICENSE`.
- Personal data: `data.js` e-mail addresses (lines 5 to 12); `inschrijvingen.csv` names, e-mails, gsm numbers, birth years, and the sensitive remarks (allergy, gluten, wheelchair); `notities.md` line 5 (migraine) and line 6.
- Secrets: none. (It may mention `bestuur@quizclub.example` or nothing at all.)
- AI-gebruik: `README.md` has no such section; `WERKLOG.md` says Copilot was used.

What to point at:

1. Pick two points and open the file at the line it gives. "Every point gets checked."
2. A false alarm, if there is one. The most likely: Mila, Sem and Lina in `test.js` called personal data, or the board address in `AI-BELEID.md` called a member's data. Say why it is not.
3. Something missing, if there is one. For example `notities.md` line 5 (the migraine is in a sentence, not in a column), or the wheelchair remark. If it found everything, say "good, this time it found everything; you still check".
4. What the prompt did not ask: safe code. That point of the checklist you check yourself: `main.js` line 28 uses `textContent`.
5. What it usually does not look at: the history of Git. This folder has no Git history of its own, but in a real project old commits may still hold the e-mail addresses (3.6).

Do not fix anything here: that is exercise M4.

If the agent is slow or offline: open `data.js`, `inschrijvingen.csv`, `notities.md` and `easing.js` yourself, and go through the checklist on slide 51.
