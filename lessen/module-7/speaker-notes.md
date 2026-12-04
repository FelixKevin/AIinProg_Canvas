# Module 7: speaker notes

Notes for the lecturer. Slides: [slides.html](slides.html). Slide numbers match the counter at the bottom right of each slide.

**What this lecture covers.** The project is version 4 of the scoreboard. The quiz club wants to share it on GitHub, so other clubs can use it. Before you share a project, you check five things, one per section:

1. **Licences** (7.1) Two files were copied from other projects: `easing.js` (GPL) and `fanfare.js` (MIT). The project has no `LICENSE`. The difference between permissive and copyleft, the other licences students will meet (no licence is the most common case; "non-commercial" is fine for yourself, not for a company or a paid product), why `easing.js` blocks sharing under MIT, the four options, and who decides: the owner, after you report the problem with your advice. An agent finds licences fast; you open every file it names.
2. **Privacy** (7.2) What personal data and sensitive data are, what the GDPR asks (for whom, its principles, rights, data breaches, and what it means with an AI tool), and how an agent works: a question about one player can make it read all of `data.js`, with the e-mail addresses of all eight players. Then data minimisation and anonymising, and the rule: what an agent may not see does not belong in the folder you open.
3. **The AI policy of your organisation** (7.3) The quiz club's `AI-BELEID.md`: applying rules to a situation, and asking when the policy says nothing.
4. **Saying you used AI** (7.4) Tool, purpose, what you checked, and what you did not check. In `README.md`, in a commit message, and in a school assignment.
5. **Checking a project before you share it** (7.5) A checklist of six points, including safe code (text of others on the page with `textContent`, not `innerHTML`). An agent does the first round; you check every point and decide what you fix and what the owner decides.

The definitions live in the course text on Canvas. The slide titles say literally what each slide is about. Ask the question on the slide, and let the room answer before you press →.

**The tone about AI.** The lecture is not "AI is dangerous". An agent is very good at this work, and the lecture says so: it reads every file of a project in seconds and finds licence headers, e-mail addresses and missing sections faster than a person. The lecture is about what you give it (which points to check, "give the file and the line", "change nothing yet") and what you do with the answer (open every file, look for what it does not check, leave choices to the owner). The privacy part is about how an agent harness works (it reads the folder you open, and the model runs on a server) and what the law asks, not about distrust. The security part is about one concrete line of code, not about agents being careless.

Everything runs on one project, version 4 of the scoreboard. It has deliberate weak spots, and each one carries a part of the lecture:

| Weak spot | Where | Used in |
|---|---|---|
| `easing.js` has a GPL licence; the club wants to share | `easing.js` lines 4 to 18 | 7.1, 7.5, M4, X2, X3 |
| `fanfare.js` has an MIT licence | `fanfare.js` lines 4 to 24 | E1 |
| No `LICENSE` file; three.js comes from a CDN | project root, `index.html` line 8 | 7.1 (live), E1 |
| An e-mail address for every player, used nowhere | `data.js` lines 5 to 12 | 7.2 (GDPR, live), 7.3, 7.5, M4, X7 |
| Registrations with gsm numbers and health remarks | `inschrijvingen.csv` | 7.2 (GDPR), M1, M4 |
| The organiser's notes: a migraine, and Fatima's wish about her surname | `notities.md` lines 5 and 6 | 7.2 (GDPR rights), M1, M4, X7 |
| The club's AI policy: rule 2 allows first names and scores, not the rest; rule 6 ("andere tool") is unclear | `AI-BELEID.md` | 7.3, M1 (point 2), M2 |
| The colleague's work log: Copilot used twice, one part only looked at in the browser | `WERKLOG.md` | M3 |
| No section "AI-gebruik" in `README.md` | `README.md` | 7.5, M3 |
| Names go on the page with `textContent` (safe as it is) | `main.js` line 28 | 7.5, X8 |

All names, e-mail addresses and numbers are invented. That is why an agent may read them in class. Say so on slide 4, and again on slide 54.

**The level of the JavaScript.** Students do not need to read much code today. On the slides: a licence header, one player object from `data.js`, and on slides 52 and 53 one line of `main.js` with two variants. `easing.js` and `fanfare.js` contain a few lines of maths and the Web Audio API: nobody has to understand them.

The lecture is hands-on: 77 minutes of student work in five "Jouw beurt" moments, plus 2 minutes to hand in. Explanation is short on purpose. If you run out of time, cut explanation, not exercises.

**The examples on the slides are not the exercises.** The text and the slides work out one case; the exercise uses a different case on the same project.

| Section | On the slides and in the text | In the exercise |
|---|---|---|
| 7.1 | `easing.js` (GPL) and three.js (MIT); the table of other licences | E1: `fanfare.js` (MIT), the missing `LICENSE`, and the agent's list checked |
| 7.2 | the GDPR applied to the club; a question about Lars; e-mails out of `data.js` | M1: a question about Fatima; personal data in `inschrijvingen.csv` and `notities.md` |
| 7.3 | Copilot on Kobe's tower; choosing another model | M2: six other situations |
| 7.4 | a `README.md` section about `panel.js`, the fix of `getMedal`, a school example | M3: version 4, from `WERKLOG.md` |
| 7.5 | the checklist, `textContent` and `innerHTML`, a false alarm (Mila, Sem, Lina) and something missing (Git history) | M4: the full check, and the fix of the personal data. X8 (extra): a name with HTML in it |

The exercises on the slides are the same as on the Canvas page **Oefeningen module 7**. Students write their answers in the fill-in file during class and hand in only that file. Every exercise is individual work, and there is no debrief or comparing afterwards: when the timer ends, you move on.

Students never undo a change. Every exercise has its own folder (`scorebord4-e1`, `-m1`, `-m2`, `-m3`, `-m4`), each with the full, identical project. Two exercises change files: M3 adds a section to `README.md`, and M4 moves two files out and removes the e-mail addresses from `data.js`.

Prompts per exercise: E1 one, M1 two, M2 none, M3 one, M4 two.

**What "LIVE" means in these notes.** A slide marked LIVE is a moment where you send a prompt to GitHub Copilot on your own screen, in `lessen/module-7/live/scorebord4`, while the room watches. The exact prompt, what should appear and what to point at are in `live/README.md`, under the number of the slide. There are three: slides 15, 25 and 54. The slide itself shows the point, so you can go on whatever the agent answers. None of them changes a file. `live/README.md` also has an optional demo for slide 52 (a name with HTML in it, in the browser).

The Copilot message about matching public code (slides 17 and 18) is **not** a live moment. It appears rarely, and there is no reliable way to make Copilot produce it on demand. Show the slide; do not try it live.

## Before class

1. Students need: Visual Studio Code with GitHub Copilot, the fill-in file and the starter files. Node.js is needed for M1 and M4 (E1 does not need it). A browser is optional. Put the assignment in Canvas before class: the text of `opdrachten/module-7/opdracht-module-7.html` as the description, with the fill-in file and `startbestanden-module-7.zip` from the same folder.
2. Open `slides.html` in Chrome. **F** for fullscreen, **T** for the clock.
3. Open `lessen/module-7/live/scorebord4` in VS Code with GitHub Copilot signed in. Zoom in so the room can read the chat. Do not change the folder: see `live/README.md` for what to do if it was changed.
4. Have `live/README.md` open on a second screen or printed.
5. Optional: open [github.com/settings/copilot](https://github.com/settings/copilot) in a browser tab, for slides 17 and 27. Showing your own settings is not needed; the slides name both settings.
6. Optional, for slide 52: prepare the copy described in `live/README.md` under "Slide 52".

Everything you show live is in `live/`: you do not have to bring a project or an example of your own.

Every exercise slide has a countdown. Click "Start de timer". Walk around while they work.

## Timing

| Clock | Block | Slides | Content | Student work |
|---|---|---|---|---|
| 0:00 – 0:05 | 1 | 1 – 5 | Recap of module 6, the story, setup, today | |
| 0:05 – 0:23 | 1 | 6 – 18 | 7.1 Licences (live) | |
| 0:23 – 0:38 | 1 | 19 | Exercise on 7.1 | E1 · 15 min |
| 0:38 – 1:00 | 1 | 20 – 32 | 7.2 Privacy and the GDPR (live) | |
| 1:00 – 1:15 | | 33 | **Break** | |
| 1:15 – 1:16 | 2 | 34 | One recap question | |
| 1:16 – 1:36 | 2 | 35 | Exercise on 7.2 | M1 · 20 min |
| 1:36 – 1:43 | 2 | 36 – 40 | 7.3 The AI policy | |
| 1:43 – 1:55 | 2 | 41 | Exercise on 7.3 | M2 · 12 min |
| 1:55 – 2:00 | 2 | 42 – 46 | 7.4 Saying you used AI | |
| 2:00 – 2:15 | | 47 | **Break** | |
| 2:15 – 2:16 | 3 | 48 | One recap question | |
| 2:16 – 2:31 | 3 | 49 | Exercise on 7.4 | M3 · 15 min |
| 2:31 – 2:41 | 3 | 50 – 57 | 7.5 Checking before you share, safe code (live) | |
| 2:41 – 2:56 | 3 | 58 | Exercise on 7.5 | M4 · 15 min |
| 2:56 – 2:58 | 3 | 59 | Hand in | 2 min |
| 2:58 – 3:00 | 3 | 60 – 62 | Recap, what to do next, questions | |

Block 1 is 5 + 18 + 15 + 22 = 60 minutes, block 2 is 1 + 20 + 7 + 12 + 5 = 45 minutes, block 3 is 1 + 15 + 10 + 15 + 2 + 2 = 45 minutes. The five exercise timers add up to 15 + 20 + 12 + 15 + 15 = 77 minutes.

**Where the time for the GDPR and the other licences comes from.** 7.1 and 7.2 got four and five extra slides. To keep 60/45/45: the start is one minute shorter, 7.3 moved after M1 and has 7 minutes instead of 9, 7.4 has 5 minutes instead of 9, and M2 has 12 minutes instead of 15. M2 is four steps without AI; 12 minutes is enough for most students, and the rest finish it at home. If you are early in block 2, give M2 the full 15 minutes on the exercise page.

**M3 and M4 are shorter in class than on the exercise page.** M3 and M4 have 15 minutes each, against 20 and 25 on the exercise page. Most students will not finish M3 step 5 and M4 steps 6–7 in class: tell them to finish at home (slide 59).

**If you run late**, cut in this order: slide 16 (say "put a LICENSE in the root; choosealicense.com explains them" on slide 14), slide 18 (say "you rarely see that message; no message does not mean the code belongs to nobody" on slide 17), slide 26 (say "what the agent reads goes to the model on a server" on slide 25), slide 37 (go straight to the policy on slide 38), slide 45 (say "at school too: the same four points" on slide 43), slide 55 (say the false alarm in one sentence on slide 54). Do not cut slides 10, 12, 14, 22, 23, 25, 28, 29, 39, 52 or 54: they are the story of the lecture. Do not shorten the exercises.

**Block 1, still late:** slide 11 (say on 10: "no licence: not even for yourself; at an internship a company can forbid GPL or AGPL"), slide 30 (say on 29: ".gitignore and 'lees dit niet' are no guarantee"), slide 32 (say on 31: "need real data to show a problem? Replace them with invented data of the same shape; see X7").

**If you have time left**, see "Extras".

---

## Block 1 (60 min)

### Start · slides 1 – 5 · 5 min

**1 · Title.**

**2 · Herhaling module 6: drie vragen.** *(3 steps)*
- Ask each question to the room before you reveal the answer.
- The third one comes back today in 7.4: a commit message says what and why, and today also what a model did.

**3 · De quizclub wil het scorebord delen op GitHub.** *(1 step; 1 min)*
- Say what the project is: version 4 of the scoreboard. The towers now grow a little too high and settle, and the space bar plays a fanfare. The quiz club wants to share it so other clubs can use it.
- Press → for the second line: today you check whether that is allowed. May you share the code of others, are there data of people in it, what does the club say about AI, and does it say what was made with AI?

**4 · Zet alles klaar.** *(5 steps; about 1.5 min on the clock)*
- Realistically the setup takes longer than 1.5 minutes: start it while students walk in, with this slide on the screen.
- The students do these steps on their own laptop. Step 4: they open the fill-in file, and in Canvas the page **Oefeningen module 7**: the prompts are there, not on the slides. Six folders in the zip: five for the core exercises, `scorebord4-thuis` for the extra series.
- Node.js is needed from M1 on; E1 works without it.
- Last step: all names, e-mail addresses and gsm numbers are invented. That is why an agent may read them today. Say: "with real data, some of today's prompts would not be allowed. That is exactly what M1 asks."

**5 · Drie blokken, twee pauzes.** Thirty seconds. Block 1: licences and privacy, with the GDPR. Block 2: finding personal data, the club's AI policy, saying you used AI. Block 3: writing a mention, safe code, checking the project.

### 7.1 Licenties · slides 6 – 18 · 18 min

**6 · Section.** Two files in version 4 come from another project. Can the club share them?

**7 · Wat is nieuw in versie 4?** *(3 steps)*
- The first two rows: copied from other projects. That is 7.1.
- Press → for the others: `data.js` now has an e-mail address per player, the registrations and the notes of the organiser are in the folder (7.2), the club's AI policy and the colleague's work log (7.3 and 7.4).

**8 · Zonder licentie mag je code bekijken, niet overnemen.** *(2 steps)*
- Copyright: the maker has it automatically. Without permission you may not copy, change or share the code.
- A licence gives that permission, with conditions. Usually in a file `LICENSE`, or at the top of a file.
- Last step: the scoreboard has no `LICENSE`. If the club wants other clubs to use it, it needs one. Ask: "you find a handy function on GitHub, without a licence. May you copy it?" No: you may look, not take.

**9 · Twee soorten licenties: permissief en copyleft.** *(2 steps)*
- Read the table row by row. Both let you use, change, share and even sell; both ask you to keep the licence text. With MIT you may even use the code in a program whose source code you keep to yourself.
- The highlighted row is the difference: with copyleft, if you share a program that contains the code, you share the whole (your code together with theirs) under the same licence, with the source code. MIT does not ask that.
- Last step: three.js has an MIT licence. That is why any project can use it.

**10 · Andere licenties die je tegenkomt.** *(no steps; about 2.5 min)*
- MIT and GPL are not the only ones. Go through the table quickly; the two highlighted rows are the ones to remember.
- First row: **no licence**. This is what students meet most: many repositories, blogs, tutorials and examples have none. You may read the code and learn from it. You may not copy it into your project.
- Apache 2.0 and BSD: permissive, like MIT. Stack Overflow answers: CC BY-SA, so you mention the source with a link, and what you share with it goes under the same licence. AGPL: like the GPL, but also when you only offer the code as a website or online service. Many companies forbid AGPL code. Source available (for example the Business Source License or PolyForm Noncommercial): the code is online, but you may not use it in a product that makes money, or in competition with the maker. Read what the licence says.
- Second highlighted row: images, icons, fonts and sounds with **CC BY-NC**, or "only for personal use". NC means non-commercial: not to earn money with it, for example in a product or in advertising of a company. For yourself: fine. Say it plainly: "a free icon pack that says 'personal use only' does not go in an internship project or an app that is sold."
- Paid software: you use it as the terms say; you do not get the code.
- CC is Creative Commons: licences for texts, images and sounds. BY: name the maker. SA: share under the same licence. ND (not on the slide): no changes.

**11 · Op GitHub is niet vanzelf open source.** *(2 steps; about 1.5 min)*
- Code on GitHub is not open source just because it is public. Always look for the licence.
- Most conditions apply as soon as you share, publish or sell. So: a non-commercial licence lets you use it for yourself.
- Code without a licence is different: you do not copy it into a project, not even one that is only for yourself now. A project for yourself often gets shared later, for example in your portfolio.
- At an internship or at work, the company can have stricter rules, for example no GPL or AGPL code. That is 7.3.

**12 · easing.js heeft een GPL-licentie.** *(2 steps)*
- Point at the yellow words: GNU General Public License. Version 3 or later.
- On the colleague's computer: no problem. The licence is about sharing.
- If the club shares the scoreboard with `easing.js` in it, it shares the whole under the GPL, with the source code.

**13 · De quizclub heeft vier mogelijkheden.** *(3 steps)*
- If the club wants to share the whole under another licence, for example MIT, `easing.js` cannot stay as it is. Four options: everything GPL, replace `easing.js` with own code, drop the bounce, or ask the maker, Jan Voorbeeld, for permission to use it under another licence.
- Ask: "which would you advise?" Take one or two answers.

**14 · Jij meldt het probleem, met je advies. De eigenaar kiest.** *(1 step)*
- Your job: report the problem clearly: which file, which licence, which options, and what you would advise, with a reason. Then the club decides: it is their project.
- Removing the licence text is not an option: the licence still applies, and you break it. (Quiz question 7.1.)

**15 · LIVE: een agent zoekt de licenties.** *(3 steps; about 3 min)*
- New chat in `live/scorebord4`. Send the prompt. See `live/README.md`.
- While it works: reading every file of a project in a few seconds is a good task for an agent.
- Then open `easing.js` yourself at the line it gives. Did it mention three.js? Open `index.html` line 8: three.js is loaded from a server that offers libraries. Such a server is called a CDN. It is not a file in the folder, so an agent that only reads files may miss it.
- Do not do the exercise for them: E1 checks `fanfare.js` and asks the same questions.

**16 · Zet een bestand LICENSE in de hoofdmap.** *(2 steps; 1 min)*
- You do not write a licence yourself. GitHub lets you pick one when you create a repository. choosealicense.com explains the common ones in plain language.
- The licence must fit your own code and the code of others in your project, such as `easing.js`. *(Cut if late.)*

**17 · Copilot: Suggestions matching public code.** *(1 step; about 1.5 min)*
- A model learned from a lot of public code, also GPL code. Mostly it writes new code, but sometimes a suggestion looks a lot like existing public code. Copilot has a setting for that on github.com/settings/copilot.
- Block: if a suggestion looks a lot like public code on GitHub, you do not get it. In the chat, the answer is cut off or left out.
- Allow: you get it, and under the chat answer there is a line like the one on the slide: "Similar code found with *n* license types – View matches". Click **View matches**: per project it found, you see the licence, a link to the file on GitHub and the piece of code. For a suggestion in the editor (not the chat), the same information goes to the **Output** panel: choose **GitHub Copilot Log (Code References)** in the list at the top right of that panel.
- This is a normal slide, not a live moment: see the next slide for why.

**18 · Zo'n melding zie je zelden.** *(1 step; 1 min)*
- Copilot only reports it when a longer piece of code is almost literally the same as code in a public project. That happens mostly with well-known code that is in many places. Small pieces, like a `for` loop, do not count. There is no reliable way to trigger it for a demo, so do not try it in class.
- If you see the message: open the link and read the licence, like with code you copy yourself.
- No message does not mean the code belongs to nobody: Copilot only compares with public code on GitHub.
- Whatever the setting: whoever puts code in a project is responsible for it, copied or written by a model (1.6). Exercise X1 asks them to look at their own setting. *(Cut if late: say the second line on slide 17.)*

**19 · JOUW BEURT E1 · 15 min.** Alone, with Copilot. At most one prompt. No Node.js needed.
- They open `scorebord4-e1` and `fanfare.js`: MIT, by "Lies Voorbeeld". They copy the sentence that starts with "The above copyright notice". They fill in the table: may the club share `fanfare.js` on GitHub (yes, with the licence text), may someone sell it as part of their own project (yes, MIT allows selling), may you remove the licence text (no), must the whole scoreboard get the MIT licence (no: that would be copyleft).
- No `LICENSE` in the project: another club may look at the code, but not just use it.
- They send the licence prompt of slide 15 in a new chat and check every file the agent names. The table gets one row per licence the agent names; the files without a licence go together in one row. Did it mention three.js (`index.html` line 8)? The missing `LICENSE`?
- Last question: under MIT, `fanfare.js` may stay; the licence text stays in the file.
- What to watch for: students who answer from the slides instead of the licence text: ask them to show the sentence "The above copyright notice ...". Students who do not open the files the agent names. Students who think "MIT" means the scoreboard must become MIT: that is copyleft, not permissive.
- When the timer ends, move on.

### 7.2 Privacy · slides 20 – 32 · 22 min

**20 · Section.** You ask something about Lars. Which files does the agent read? Let the room guess before you go on: the answer comes on slide 25, after the law.

**21 · Persoonsgegevens en gevoelige gegevens.** *(2 steps; 1.5 min)*
- Personal data: data about a person you can recognise. A name, an e-mail address, a gsm number. A birth year alone says little, together with a name it does.
- Sensitive data: health, a disability, religion, ethnic origin. Extra protection. In the law they are called "bijzondere persoonsgegevens".
- Last step: a nut allergy is information about someone's health. Ask: "is there anything like that in the project?" Do not answer: M1 does.

**22 · De GDPR: voor wie en waarvoor.** *(3 steps; about 2.5 min)*
In plain words, step by step:
- The GDPR is the EU law that protects personal data. In Dutch: the AVG. It applies since 25 May 2018, in every EU country.
- Press →. It applies to every organisation that **processes** personal data: a company, a school, a hospital, and also a club like the quiz club. What you do purely in private, like the contacts in your phone, does not count.
- Press → for the chips. "Processing" ("verwerken") is everything you do with data: collecting, storing, using, sending on, deleting. Ask: "is putting the e-mail addresses in `data.js` processing?" Yes: storing.
- Press → for the callout. An organisation needs a reason the law accepts. The law names six; the best known are **consent** (the person said yes, freely, for a clear purpose, and can take it back) and **a contract**, like a registration. Sensitive data: in principle not allowed, with exceptions, for example explicit consent. The club asks about allergies to order the right snacks: for that it needs the members' explicit consent, and those data stay with the organiser, not in the scoreboard.

**23 · Zes principes van de GDPR.** *(4 steps; about 3 min)*
- The GDPR says how you handle personal data. For a developer these six matter most. Read the first two rows, which are new terms:
  - **Doelbinding** (purpose limitation): you use data only for the purpose you collected them for. The club collected the e-mail addresses to send the results. Not for advertising from a sponsor.
  - **Dataminimalisatie** (data minimisation): only what you really need. The scoreboard needs first names and scores, not e-mail addresses. This decides what happens to `data.js` on slide 31.
- Press → for the other four, one sentence each: don't keep data longer than needed (old registrations); data must be correct (a wrong score gets fixed); protect them (registrations never in a public repository, never in an AI tool without agreements); people know what you do with their data (members know why the club asks for their e-mail).
- Say: "every row has an example from our project. That is how a developer meets the GDPR: in the files."

**24 · Rechten en datalekken.** *(1 step; about 2 min)*
- Left: everyone has rights over their own data. You may ask an organisation what data it has about you (inzage), have errors fixed, have your data deleted, and object to what it does with them. Example: `notities.md` line 6, Fatima does not want her surname online. The club takes that into account.
- Press →. A **datalek** (data breach): personal data reach someone who may not see them. An e-mail address in a public repository is already one. If there is a risk for the people, the organisation reports it to the supervisor, within 72 hours after it discovered the breach: in Belgium the Gegevensbeschermingsautoriteit (GBA), in the Netherlands the Autoriteit Persoonsgegevens. An organisation that does not follow the rules can get a fine, for big companies up to millions of euros.
- Link it to 7.5: "this is why you check a project before you share it".

**25 · LIVE: een vraag over Lars: wat leest de agent?** *(3 steps; about 3.5 min)*
- New chat in `live/scorebord4`. Send "Waarom is de toren van Lars groen?". See `live/README.md`.
- You name no file. The agent searches itself. Open the steps above the answer. The slide shows what it often looks like ("zo ziet het er vaak uit"); your screen may differ.
- Look at what it did with `data.js`. Did it read the whole file? Then open `data.js` and show the eight e-mail addresses: "I asked about Lars. It read the whole file. All eight went to the model." Did it only search for "Lars"? Then say: "this time it read only the line with Lars, and its e-mail address. Next time it may read the whole file. You do not know beforehand."
- Say the difference with a chat window where you paste something: an agent reads the files in the folder you opened (1.3).

**26 · Wat de agent leest, gaat naar een server.** *(1 step; 1 min)*
- The flow: the folder you opened, the agent harness on your computer, the servers of the agent harness and the model. What the agent reads is in its context and goes with your prompt to the server.
- Last step: the file that is open in your editor can also go along as context. *(Cut if late: say the flow in one sentence on slide 25.)*

**27 · Mag GitHub je gegevens gebruiken om te trainen?** *(1 step; 1.5 min)*
- What happens on the server depends on your plan. Since 24 April 2026, GitHub may use the data of Copilot Free and of the paid plans for one person, such as Pro, to train models: prompts, the code the model sees and the answers. You can turn it off: the setting "Allow GitHub to use my data for AI model training" on github.com/settings/copilot.
- According to a GitHub FAQ (checked on 3 December 2026) this does not apply to Copilot Student. Students whose Student application is not approved yet have Copilot Free: they should look at the setting. Rules like this change: tell them to check their own plan.
- Stay with what the slide says. Do not add claims about other tools.

**28 · Een AI-tool verwerkt de gegevens die je stuurt.** *(2 steps; about 1.5 min)*
- Back to the GDPR, now with an agent. If you send personal data to an AI tool, that service processes them. The organisation must be sure that is allowed: for which purpose, with which agreements, and where the data end up.
- Left: a company puts those agreements in a contract with the service: a **verwerkersovereenkomst** (data processing agreement).
- Press →. Right: with your own account of an AI tool, your internship company has no such contract. That is why an AI policy says which tools you may use and which data never go to an AI tool (7.3).
- Press → for the callout: you are not the organisation. But you are the one who puts the data in a file, a prompt or a repository.

**29 · Wat een agent niet mag zien, hoort niet in de map die je opent.** *(1 step)*
- The rule of the module. Even if your plan does not train on your data, the data leave your computer.
- The point is not trust in GitHub, it is where data go.

**30 · .gitignore en "lees dit niet": geen garantie.** *(2 steps; 1 min)*
- `.gitignore` (3.6) tells Git which files to skip. It is for Git, not for the agent harness. Some agent harnesses skip such files when they search, but that is no guarantee that the agent does not read them.
- "Lees data.js niet" in your prompt: an agent usually follows it, but it stays a request.
- Last step: if the model and the agent harness both run on your own computer, nothing goes to a server (1.5). Copilot uses a model on a server.

**31 · Het scorebord gebruikt de e-mailadressen nergens.** *(3 steps; about 1.5 min)*
- Data minimisation and purpose limitation, applied: the scoreboard shows first names and scores. The e-mail addresses are there to send results after the quiz night: another purpose. So they do not belong in the scoreboard.
- Before and after: one player. The organiser keeps the addresses outside the project. After the change: `node test.js` and `node check.js` show the same as before (that is part of M4).
- Last step: the first names stay; the scoreboard needs them. Whether they may go online, the club decides with the players.

**32 · Anonimiseren: verzonnen gegevens met dezelfde vorm.** *(3 steps; 1.5 min)*
- When you need real data to show a problem, replace them with invented data of the same shape. The model has enough with the shape. `example.com` is a domain meant for examples: it belongs to nobody.
- Leave out what is not needed for the problem: "Kobe had a migraine" does not help a model find an error in the scores, and it is sensitive.
- Tests always use invented data: Mila, Sem, Lina and Ana in `test.js` (6.2). Extra exercise X7 lets them anonymise `data.js` themselves.

**33 · Pauze · 15 min.**

---

## Block 2 (45 min)

**34 · Na de pauze: één vraag.** *(1 step; 1 min)*
- Ask: "you ask an agent why Lars's tower is green. What can it read?" Let one person answer, then press →: what it thinks it needs. Maybe all of `data.js`, with all e-mail addresses.
- Then: "now you do it with Fatima."

**35 · JOUW BEURT M1 · 20 min.** Alone, with Copilot. At most two prompts.
- They open `scorebord4-m1` and ask "Waarom heeft Fatima een medaille?". They check the answer with `README.md` and `node check.js` (Fatima has 25: brons) and note which files the agent read. Each prompt goes in a new chat.
- Then without AI: Find in Files for `@`, and they open the `.md` and `.csv` files. They should find: `data.js` (e-mails), `inschrijvingen.csv` (names, e-mails, gsm, birth year; the remarks glutenvrij twice, notenallergie and the wheelchair are sensitive), `notities.md` (Kobe's migraine is sensitive; Fatima's wish about her surname is personal).
- Step 4: did the agent read all of `data.js`, or did it search for "Fatima"? If it searched, they note which lines still went along. Fatima's line has her e-mail address too.
- Prompt 2: the agent lists all personal data. They compare: one thing it found that they did not, one they found that it did not, a false alarm.
- Last step: point 2 of `AI-BELEID.md`. They read it themselves; 7.3 comes right after M1. With real data, neither prompt was allowed in this folder: the second one reads all member data, and the first one can read `data.js` with the e-mail addresses (even Fatima's own line has her address). First names and scores alone would have been fine.
- What to watch for: students who skip step 3 and only use the agent: the exercise asks them to search first. Students who do not see which files the agent read: show them the collapsed line above the answer. Students who count `bestuur@quizclub.example` (a board address) or `three@0.170.0` (the CDN link) as personal data: ask them whose data it is. If the agent lists Jan Voorbeeld (`easing.js` line 5) or Lies Voorbeeld (`fanfare.js` line 6): those are names, so personal data, but they are the makers in a licence header, not data of members. They stay: the licence asks for it. Accept it as "the agent found and I did not". Accept "glutenvrij" as sensitive or as not sensitive.
- When the timer ends, move on.

### 7.3 Het AI-beleid · slides 36 – 40 · 7 min

**36 · Section.** What does the quiz club say about AI?

**37 · Een AI-beleid: de regels voor AI in een organisatie.** *(4 steps; 1.5 min)*
- A school, an internship, an employer or a club often has rules for AI: an AI policy. Usually four things: which tools and with which account, which data and which code never, how you check, how you mention it.
- Press → for the callout (the fourth step): not only personal data are sensitive. At an internship or a job the code belongs to the company or to a client of the company, and it is often confidential: the contract with the client often says it may not end up with others. An agent sends the files it reads to the service behind the agent harness and the model (slide 26). So if you open a client project with a tool the company did not allow, you send the client's code to another party. That can break the company's agreement with the client, even when there is no personal data in the project.
- That is why many companies allow AI, but only their own way: a company account with a contract (for example: the service does not train on the code), a model at a cloud provider the company has a contract with, where the company chooses where the servers are, for example in a European datacenter, or a model on the company's own servers (**on-premise**), so the code does not have to leave the company. Your own account of the same tool does not have those agreements. The text has this in 7.2, under "Ook code kan vertrouwelijk zijn".
- Only if you are early: a company in health care or at a bank often has strict rules, because it works with sensitive data. Link to slide 28: a company only allows tools it has a contract with. Otherwise skip it.

**38 · Het AI-beleid van de quizclub.** *(no steps; 1 min)*
- Point at the two yellow parts of rule 2: member data never go to an AI tool, but first names and scores on the scoreboard may. So the scoreboard itself is not forbidden: the e-mail addresses, gsm numbers, surnames and what members told about themselves are. They saw this rule in M1.
- Rule 1 covers the scoreboard's code and texts. Rule 7 gives an address to ask: `bestuur@quizclub.example`. That is the board's address, not a member's data (M4 comes back to it).
- Rule 6 is the one that is not clear. Do not say why yet: that is the next slide.
- Keep this slide to one minute: the students already read rule 2 in M1. The half minute goes to the callout on slide 37, so 7.3 stays at 7 minutes.

**39 · Een beleid toepassen: twee voorbeelden.** *(3 steps; about 2.5 min)*
- Applying a policy is more than reading it: look at what you want to do, and find which rules are about it.
- Left: asking Copilot why Kobe's tower is red. Rules 1 and 2: Copilot may, and Kobe's first name and scores may go to it. Press →: but the agent can read everything in the folder: the e-mail addresses in `data.js`, `inschrijvingen.csv` and `notities.md`. That conflicts with rule 2. First get those out of the folder, or work in a copy with invented data.
- Right: choosing another model in Copilot. Ask the room: "is that another tool?" Let two people answer; they will disagree. Press →: the policy does not say. Rule 7: ask the board.

**40 · Zegt het beleid niets? Vraag het, en schrijf het antwoord op.** *(1 step)*
- Do not guess, and do not choose the answer that suits you. Ask whoever made the policy: the board, your internship supervisor, your team lead, your teacher. Write the answer down, so you still know it later and can show it.
- At school: the programme and every course have AI rules too. In this course, for example, you write which agent harness and which model you used in every exercise. Do not name a specific EhB policy unless you have it at hand. Extra exercise X9 asks students to look up the rules themselves.

**41 · JOUW BEURT M2 · 12 min.** Alone, **without AI**. Four steps.
- They open `scorebord4-m2`, read `AI-BELEID.md`, and judge six situations: "mag", "mag niet" or "eerst vragen", with the number of the rule.
- Expected: A mag (rule 1: the scoreboard's texts are allowed; only the paragraph from `README.md` is pasted into Copilot Chat on github.com, without an open folder, and it has no member data). The contrast with F is the point: pasting one paragraph sends only that paragraph; an agent in the folder reads what it needs. B mag niet (rule 2: the migraine is something a member told). C mag niet (rule 4: no licence means no permission, 7.1). D mag niet (rule 4: the agent also removes the licence text of `fanfare.js`, and it must stay). E eerst vragen (rule 6: a browser extension is another AI tool than Copilot, also when it only checks the scoreboard's texts). F mag niet as the folder is (rules 1 and 2): the e-mail addresses in `data.js`, `inschrijvingen.csv` and `notities.md` must leave the folder first. The first names and scores may stay.
- Step 4: they choose a situation with "eerst vragen" (normally E) and write a message to the board. Who wrote "eerst vragen" nowhere takes situation E.
- What to watch for: students who give one rule where two apply (F). Students who answer F with "mag" because they only asked about `panel.js`: ask "which files does the agent read?". Students who answer F with "mag niet" because of the first names: point them at the second yellow part of rule 2.
- 12 minutes is tight for slow readers. Who is not done finishes step 4 at home.
- When the timer ends, move on.

### 7.4 AI-gebruik vermelden · slides 42 – 46 · 5 min

7.4 is short on purpose: the exercise M3 after the break does the work. Keep each slide to about one minute.

**42 · Section.** What do you write down so that a reviewer knows where to look?

**43 · Een goede vermelding zegt vier dingen.** *(2 steps; 1.5 min)*
- Three points: which agent harness and model, what for, what you checked and how. Press → for the fourth: what you did not check. That is the most important one.
- Press → for the comparison: "Gemaakt met AI en getest" says little. "In de browser bekeken, geen test geschreven" tells a reviewer exactly where to look.

**44 · In README.md en in een commit message.** *(1 step; 1.5 min)*
- Say: "this is what it can look like". These are examples, not texts from the project.
- Left: a section "AI-gebruik" in `README.md` about `panel.js`: which part, which tool and model, how it was checked (`node check.js` gives the same text), and what was not (only `getPanelLines` has a test).
- Right: a commit message with a line "AI:". It is in English, like the other commit messages of the scoreboard (6.5). M3 asks for one in English too.

**45 · Ook bij een opdracht vermeld je AI-gebruik.** *(1 step; 1 min)*
- At school you mention AI use the way the programme and the course ask. If an assignment says nothing, use the same four points. Point at the example: what the tool did, what the student did and checked, which answers are their own.
- Do not hide that you used AI. *(Cut if late: say "at school too: the same four points" on slide 43.)*

**46 · Wat je niet deed, mag er niet in staan.** *(1 step)*
- An agent writes such a mention fast, from a work log or from the changes. But a model easily writes what such texts usually say (1.5), like "alles getest", even when that is not in your work log. Check every sentence.
- Say: M3, right after the break, is about this.

**47 · Pauze · 15 min.**

---

## Block 3 (45 min)

**48 · Na de pauze: één vraag.** *(1 step; 1 min)*
- Ask: "what is the most important point in a mention of AI use?" Press →: what you did not check. Then start M3.

**49 · JOUW BEURT M3 · 15 min.** Alone, with Copilot. At most one prompt. Six steps.
- They open `scorebord4-m3` and fill in a table from `WERKLOG.md`. With AI: step 2 (the growing in `main.js`, only looked at in the browser, no test) and step 6 (the text in `README.md`, read and one sentence changed). Steps 1 and 3 are copies without AI: that is a licence question, not AI use. The tip under step 1: `test.js` imports from `stats.js` and `panel.js` only, so `node test.js` does not test the growing in `main.js`.
- They write their own section of at most five lines, then the agent writes one from the work log, in a new chat. They check every sentence. Typical: "getest" for the growing, or `easing.js` and `fanfare.js` listed as AI work.
- Then they improve their own section, put it at the bottom of `README.md` in their M3 folder, and write a commit message in English for step 2 of the work log, with a line "AI:".
- What to watch for: students who copy the agent's section without checking. Students who write "getest met node test.js" for `main.js`. Students who write the commit message in Dutch: the exercise asks for English, like the example on slide 44.
- When the timer ends, move on.

### 7.5 Een project nakijken · slides 50 – 57 · 10 min

**50 · Section.** A public repository can be read by anyone. And what was in a commit stays in the history of Git (3.6). So you check before you share, not after. Link to slide 24: a public repository with e-mail addresses is a data breach.

**51 · De checklist: zes punten.** *(5 steps; 1 min)*
- Read each row. Licences, personal data, secrets (3.6), safe code, AI use and how it was checked, and does it still work.
- They have seen most of them today. Secrets come from module 3. Safe code is new: the next two slides.

**52 · Code die werkt, is niet altijd veilig.** *(2 steps; about 2 min)*
- Left, what is in `main.js` now: each line of the panel goes on the page with `textContent`. That puts the text on the page as it is. If a member typed `<i>Noor</i>` as their name, you see exactly those characters.
- Press →. Right: you ask an agent to put the winner in bold, and it often writes `innerHTML`. It works: the name is bold. But `innerHTML` reads the text as HTML. The same name now shows Noor in italics: the browser made HTML of it.
- Press → for the callout. The names come from the members: what they typed on the registration form. HTML can also contain JavaScript, for example in an attribute of an image. Then the browser runs that code, for everyone who opens the scoreboard. Text of a user that is run as code is called injection. On a web page it is also called cross-site scripting (XSS). Keep it at that: no attack examples.
- Optional: show it in the browser, see `live/README.md`, "Slide 52". It takes about 2 minutes; only do it if you are on time.

**53 · De tests slagen, en toch is het niet veilig.** *(3 steps; 1.5 min)*
- `node test.js` and `node check.js` check the text of the panel, not how it gets onto the page. Rule 3 of the policy only asks that `node test.js` and `node check.js` still work. That does not catch this. That is why you look at what an agent changed.
- The safe way to get bold: make an element and put the text in it with `textContent`. Three lines; they do not have to write it themselves.
- Last step: the same problem exists with a database: text of a user glued into an SQL query. That is SQL injection; they will meet it when they work with databases. One sentence, no example.
- Extra exercise X8 lets them try it themselves, with the name `<i>Noor</i>`.

**54 · LIVE: een agent het project laten nakijken.** *(4 steps; about 3 min)*
- New chat in `live/scorebord4`. Send the prompt. See `live/README.md`.
- While it works, press → for the three chips: each part has a reason. "op deze punten": it knows what to look for. "per probleem het bestand en de regel": so you can check each point. "verander nog niets": first you want to know what is there; what happens with it you decide afterwards.
- Last step, the warning: to find personal data, the agent reads them. Here that is fine: they are invented. With real data that may not go to an AI tool, you search yourself: Find in Files, search for `@`. That search sends nothing to a model.
- Then open two points of the answer at the file and line it gives. Note that the prompt does not ask about safe code: that point of the checklist is yours. M4 asks which points the agent did not cover.

**55 · Twee soorten fouten in het antwoord.** *(2 steps; 1 min)*
- A false alarm: Mila, Sem and Lina in `test.js` called personal data. They are invented test players. If your agent did this live, point at it.
- Something missing: the agent usually only looks at the files as they are now, not at older commits. The live folder has no Git history of its own, but in a real project old commits can still hold the e-mail addresses.
- Open every file and line it names; look in the files it does not name. *(Cut if late: say the false alarm on slide 54.)*

**56 · Zelf aanpassen of aan de eigenaar vragen.** *(1 step; 0.5 min)*
- Clearly wrong: you fix it. Member data the scoreboard does not need go out of the project.
- A choice: the owner decides. Which licence? May the first names go online? You report it, with the options and your advice. That is step 6 of M4.

**57 · Een agent zoekt snel. Jij kijkt elk punt na.** *(1 step)*
- Only when all points are fine and the owner made their choices do you share the project.

**58 · JOUW BEURT M4 · 15 min.** Alone, with Copilot. At most two prompts. Seven steps.
- They open `scorebord4-m4`, run `node test.js` (35 OK) and `node check.js`, and send the checklist prompt in a new chat. They judge at most six problems: right or false alarm, and who decides. For a false alarm they write a dash under "wie beslist".
- They move `inschrijvingen.csv` and `notities.md` to a new folder `quizclub-organisator` outside `scorebord4-m4`, and send prompt 2 in the same chat: the e-mails out of `data.js`. Then they check: 35 OK, the same output of `node check.js`, and Find in Files for `@`. What remains: `bestuur@quizclub.example` in `AI-BELEID.md` (the board's address, not a member's data) and `three@0.170.0` in `index.html` (a version number in a link).
- Two questions for the club, each with the options and their advice: the licence (GPL for everything, replace `easing.js`, drop the bounce, ask the maker) and the first names online.
- Last step, the checklist: still open are a `LICENSE` (after the club's choice) and the section "AI-gebruik" (they wrote one in M3, in another folder). Not covered by the agent's prompt: safe code. `main.js` uses `textContent`, so that point is fine, but they have to check it themselves.
- What to watch for: students who delete the two files instead of moving them: the exercise says move. Students who let the agent choose a licence or add a `LICENSE`: that is the club's choice. Students whose agent also changed other files: they compare `node check.js` with step 1. If the agent lists Jan Voorbeeld (`easing.js` line 5) or Lies Voorbeeld (`fanfare.js` line 6): those are names, so personal data, but they are the makers in a licence header, not data of members. They stay: the licence asks for it. Accept it as "the agent found and I did not". Accept "glutenvrij" as sensitive or as not sensitive.
- When the timer ends, move on.

### Afsluiting · slides 59 – 62 · 4 min

**59 · JOUW BEURT: werk af en lever in · 2 min.** Alone.
- They hand in the fill-in file through the assignment **Oefeningen module 7**, also when it is not complete: they can hand in again from home. What they did not finish, they finish at home: everything is on the exercise page, under "Zo doorloop je deze les".

**60 · Negen punten om te onthouden.** *(9 steps)* If you have one minute, reveal all nine and read them quickly. Otherwise reveal them all at once. Points 1 to 3 are the new material of 7.1 and 7.2: no licence means no copying; non-commercial is not for a paid product; the GDPR principles.

**61 · Na de les: oefeningen afwerken en Test jezelf.**
- Not finished? At home, with the exercise page. Test jezelf 7.1 to 7.5: they now also ask about the other licences and the GDPR principles.
- Recommend by name: X1 (look at your own Copilot settings: two minutes, useful for everyone), X7 (anonymise `data.js` and let an agent work on the copy), X8 (a name with HTML in it, and how an agent adds bold).
- Next lesson: module 8, AI in your daily workflow.

**62 · Vragen?**

---

## Extras if you have time left

- **The safe-code demo** (2 min, slide 52): see `live/README.md`, "Slide 52".
- **Your own Copilot settings** (2 min): open github.com/settings/copilot in the browser and show where "Suggestions matching public code" and "Allow GitHub to use my data for AI model training" are. Do not show other parts of your account page.
- **choosealicense.com** (2 min): open the site, click MIT and GPLv3, and show the "Permissions, Conditions, Limitations" boxes. It is the source for X2.
- **The page** (1 min): in `live/scorebord4`, type `node server.js 3005`, open `http://localhost:3005` and press the space bar: the towers grow too high and settle, and you hear the fanfare. Stop the server with Ctrl+C. This is what `easing.js` and `fanfare.js` do. If the server says the port is in use, pick another number, for example `node server.js 3006` and `http://localhost:3006`.
- **M2 at full length**: if block 2 runs early, give M2 the full 15 minutes.

## What can go differently

| Moment | What may happen | What to say |
|---|---|---|
| Setup (4) | No Copilot, or no credit left | E1, M1, M3 and M4 have steps without AI; M2 needs none. They note that they worked without an agent, and do the steps by hand. |
| 7.1 (10) | "Is everything on GitHub free to use?" | No: first row of the table. Public is not the same as open source; look for the licence (slide 11). |
| 7.1 (17) | A student asks to see the "Similar code found" message | It appears rarely and cannot be triggered on demand. The slide shows what it looks like; the Output panel "GitHub Copilot Log (Code References)" is where editor matches go. |
| 7.2 (22–24) | "Does the GDPR apply to me as a student?" | It applies to organisations that process personal data. Purely private use does not count. But at an internship you work for an organisation, and you are the one who puts data in a file or a prompt (slide 28). |
| Live (15) | The agent does not mention three.js | That is the point of the third step: open `index.html` line 8. |
| Live (15) | The agent says the GPL forbids selling, or other wrong claims | Correct it with the table of slide 9: "you open the file and read it yourself, for exactly this reason". |
| Live (25) | The agent only searches for "Lars" and reads one line | Say it: "this time it read only that line. Next time it may read the whole file; you do not know beforehand." The slide says the same. |
| Live (25) | The agent does not open `data.js` at all | Say it honestly. Ask in the same chat "Waarom is de toren van Yusuf groen?", or go on: the slide shows the point. |
| Live (25) | The steps of the agent are not visible | Click the collapsed line above the answer. If your harness shows none, open `data.js` and say what an agent needs to answer the question. |
| Live (54) | The agent finds everything, no false alarm | "Good, this time it found everything. You still check every point." Read slide 55 as what can happen. |
| Live (54) | The agent changes files although the prompt says "Verander nog niets" | Say it out loud: you check what it did. After class, recopy the live folder (see `live/README.md`). |
| Live (any) | The agent is slow, or the internet is down | Open the files yourself and use the slide. `live/README.md` has the fallback for each moment. |
| M1 | The agent reads more files than `data.js` and `stats.js` | Fine: they note all of them. The point is whether a file with personal data was among them. |
| M1 | A student finds no sensitive data | Ask them to open `inschrijvingen.csv` and read the last column, and line 5 of `notities.md`. |
| M2 | Students are not done after 12 minutes | They finish step 4 at home. Move on. |
| M3 | The agent's section is perfect | They write that in the table: every sentence is in the work log. The commit message is still their own work. |
| M4 | `node check.js` differs after prompt 2 | The agent changed more than the e-mails. They look in the chat which files changed, and note it. |
| M4 | The agent also deletes `inschrijvingen.csv` or `notities.md` | They note it. The exercise asked to move them by hand; the result for the scoreboard is the same. |
| Any exercise | "Cannot find module" in the terminal | The terminal is in the wrong folder. Open the folder itself (File > Open Folder) and a new terminal. |
