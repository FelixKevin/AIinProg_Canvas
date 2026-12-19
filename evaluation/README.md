# Evaluation

A log of incidents: things that went wrong with the course material while it was in use (in class, at home, or right after publishing). It feeds the evaluation stage of the course, and later an evaluation pipeline that reads these files. Never published by `sync.js`.

## What counts as an incident

Something that stopped or confused students, or forced a change to material that was already published. For example: an external service that stopped working, an exercise that could not be done alone or remotely, a quiz that broke, wording that students or the teacher could not follow, or a step that only worked on one machine.

Small fixes found before publishing are not incidents: they go in `review/module-N.md`.

## One file per incident

`incidents/YYYY-MM-DD-short-name.md`, in English. The front matter holds the fields a pipeline reads; the body tells the story.

```markdown
---
id: 2026-12-11-module-9-excalidraw-paid
date: 2026-12-11            # when it was found
module: 9
items: [M3, slide 42]       # exercises, sections, slides or quizzes involved
category: external-dependency   # see the list below
severity: high              # high: an exercise could not be done; medium: students were confused or slowed down; low: cosmetic
found_by: teacher           # teacher, student, reviewer, agent
found_during: lesson        # lesson, homework, rehearsal, review, publishing
students_affected: unknown  # a number, "all", "none" or "unknown"
status: fixed               # open, fixed, accepted
fixed_on: 2026-12-11
commits: [9ccc35c]
---
```

**Categories:** `external-dependency` (a service, package or tool outside the repo), `exercise-design` (an exercise that cannot be done as written), `wording` (text that confuses), `technical` (code, setup or environment), `assessment` (quizzes, fill-in files, grading), `process` (publishing, timing, communication).

**Body sections:** What happened · Impact · Root cause · Fix · What we tell students · Lessons for the evaluation.
