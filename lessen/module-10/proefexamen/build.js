// Builds proefexamen.html from content/module-10-proefexamen.md.
// The questions come from the Test jezelf block on that page, parsed with lib/quiz.js,
// so the Canvas quiz and this offline file always ask the same questions.
//
// Run from the repo root:  node lessen/module-10/proefexamen/build.js
// Then open lessen/module-10/proefexamen/proefexamen.html in a browser.
'use strict';
const fs = require('fs');
const path = require('path');
const { splitQuestions, parseQuestion } = require('../../../lib/quiz');

const ROOT = path.join(__dirname, '..', '..', '..');
const SRC = path.join(ROOT, 'content', 'module-10-proefexamen.md');
const OUT = path.join(__dirname, 'proefexamen.html');
const TEMPLATE = path.join(__dirname, 'template.html');

// Part of the exam per module number of "Sectie".
const PARTS = [
  { id: 'A', title: 'Model, agent harness, context en quality control', modules: [1] },
  { id: 'B', title: 'Prompts', modules: [2] },
  { id: 'C', title: 'Code genereren en inpassen', modules: [3] },
  { id: 'D', title: 'Code begrijpen en reviewen', modules: [4] },
  { id: 'E', title: 'Debuggen, refactoren en tests tegen regressions', modules: [5] },
  { id: 'F', title: 'Tests, testdata en documentatie', modules: [6] },
  { id: 'G', title: 'Licenties, privacy, AI-beleid en vermelding', modules: [7] },
  { id: 'H', title: 'Git, AGENTS.md, veilig werken met agents, skills en MCP', modules: [8, 9] },
];

const md = fs.readFileSync(SRC, 'utf8').replace(/\r\n/g, '\n');
const start = md.indexOf('### Test jezelf 10');
if (start < 0) throw new Error('Test jezelf heading not found in ' + SRC);
const blocks = [];
const fence = /```text\n([\s\S]*?)```/g;
fence.lastIndex = start;
let m;
while ((m = fence.exec(md))) blocks.push(m[1]);
const texts = blocks.flatMap((b) => splitQuestions(b));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Inline Markdown used in the quiz text: `code` and **bold**.
const inline = (s) => esc(String(s || '').trim())
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

const problems = [];
const questions = texts.map((t, i) => {
  const q = parseQuestion(t);
  if (!q.type) problems.push(`question ${i + 1}: unknown type "${q.rawType}"`);
  const mod = parseInt(q.section, 10);
  const part = PARTS.find((p) => p.modules.includes(mod));
  if (!part) problems.push(`question ${i + 1}: no part for Sectie ${q.section}`);
  const out = {
    n: i + 1,
    part: part ? part.id : '?',
    section: q.section,
    type: q.type,
    question: inline(q.question.replace(/^Deel [A-H]\.\s*/, '')),
    code: q.code ? esc(q.code) : '',
    feedback: inline(q.feedback),
  };
  if (q.type === 'meerkeuze' || q.type === 'meerdere antwoorden') {
    const correct = q.correct.split(',').map((s) => s.trim());
    out.options = q.options.map((o) => ({
      letter: o.letter,
      text: inline(o.text),
      correct: correct.includes(o.letter),
      feedback: inline(q.optionFeedback[o.letter] || ''),
    }));
  } else if (q.type === 'juist/fout') {
    out.answer = /^juist$/i.test(q.correct.trim());
  } else if (q.type === 'koppelen') {
    out.pairs = q.pairs.map(([l, r]) => [inline(l), inline(r)]);
    out.distractors = q.distractors.map(inline);
  } else if (q.type === 'ordenen') {
    out.order = q.order.map(inline);
  } else if (q.type === 'categoriseren') {
    out.items = q.categorized.map(([item, cat]) => [inline(item), inline(cat)]);
    out.distractors = q.distractors.map(inline);
  } else {
    problems.push(`question ${i + 1}: type "${q.type}" is not supported by proefexamen.html`);
  }
  return out;
});

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const data = { parts: PARTS.map(({ id, title }) => ({ id, title })), questions };
const json = JSON.stringify(data).replace(/</g, '\\u003c');
const html = fs.readFileSync(TEMPLATE, 'utf8')
  .replace('/*__DATA__*/null', () => json)
  .replace(/__COUNT__/g, String(questions.length));
fs.writeFileSync(OUT, html);
console.log(`proefexamen.html: ${questions.length} questions in ${PARTS.length} parts`);
