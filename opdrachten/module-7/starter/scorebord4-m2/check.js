// Shows the text of the panel in the terminal, without a browser,
// and checks the scores in data.js.
// Run it in the terminal: node check.js
import { players } from './data.js';
import { getPanelLines, getPlayerLines } from './panel.js';
import { findInvalidScores } from './stats.js';

console.log('Aantal spelers: ' + players.length);
for (const line of getPanelLines(players)) {
  console.log(line);
}

console.log('');
console.log('Van links naar rechts:');
for (const line of getPlayerLines(players)) {
  console.log(line);
}

console.log('');
const problems = findInvalidScores(players);
if (problems.length === 0) {
  console.log('Controle van de scores: in orde');
} else {
  console.log('Controle van de scores: ' + problems.length + ' ongeldige score(s)');
  for (const problem of problems) {
    console.log('  ' + problem);
  }
}
