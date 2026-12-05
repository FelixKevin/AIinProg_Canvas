// Tests for the calculations and for the text of the panel.
// Run them in the terminal: node tests/test.js
import {
  getTotal,
  getTotals,
  hasPassed,
  countPassed,
  calculateAverage,
  getHighest,
  getLowest,
  findWinner,
  getMedal,
  isValidScore,
  findInvalidScores,
} from '../stats.js';
import { getPanelLines } from '../panel.js';
import { growCurve } from '../grow.js';

let failed = 0;

// Compares what the code gives (actual) with what we expect (expected).
function check(name, actual, expected) {
  if (typeof actual === typeof expected && String(actual) === String(expected)) {
    console.log('OK    ' + name);
  } else {
    console.log('FOUT  ' + name);
    console.log('      verwacht: ' + String(expected));
    console.log('      gekregen: ' + String(actual));
    failed++;
  }
}

// The players for the tests. The tests do not use data.js:
// the scores of the quiz night change, the scores of a test do not.
const testPlayers = [
  { name: 'Mila', rounds: [12, 10] },
  { name: 'Sem', rounds: [5, 8] },
  { name: 'Lina', rounds: [20, 15] },
];

// --- Unit tests: one function at a time ---
check('getTotal telt de twee rondes op', getTotal(testPlayers[0]), 22);
check('getTotals geeft een totaal per speler', getTotals(testPlayers), [22, 13, 35]);
check('hasPassed: 20 is geslaagd', hasPassed(20), true);
check('hasPassed: 19 is niet geslaagd', hasPassed(19), false);
check('countPassed telt de geslaagde totalen', countPassed([22, 13, 35]), 2);
check('calculateAverage van 10 en 20 is 15', calculateAverage([10, 20]), 15);
check('calculateAverage van een lege lijst is null', calculateAverage([]), null);
check('getHighest van 22, 35 en 13 is 35', getHighest([22, 35, 13]), 35);
check('findWinner vindt de speler met het hoogste totaal', findWinner(testPlayers).name, 'Lina');

// --- Integration tests: stats.js and panel.js together ---
const lines = getPanelLines(testPlayers);
check('paneel: het aantal geslaagde spelers', lines.includes('Geslaagd: 2 van 3'), true);
check('paneel: het gemiddelde totaal', lines.includes('Gemiddelde totaal: 23.3'), true);
check('paneel: het gemiddelde van ronde 1', lines.includes('Gemiddelde ronde 1: 12.3'), true);
check('paneel: het gemiddelde van ronde 2', lines.includes('Gemiddelde ronde 2: 11'), true);
check('paneel: het hoogste totaal', lines.includes('Hoogste totaal: 35'), true);
check('paneel: het laagste totaal', lines.includes('Laagste totaal: 13'), true);
check('paneel: de winnaar', lines.includes('Winnaar: Lina (35)'), true);
check('paneel: de medailles', lines.includes('Medailles: 1 goud, 0 zilver, 0 brons'), true);

// --- Regression tests: one test for every bug that was fixed ---
check('getHighest: een totaal onder 10', getHighest([25, 9]), 25);
check('getHighest van een lege lijst is null', getHighest([]), null);
check('getLowest: alle totalen boven 20', getLowest([27, 35]), 27);
check('getLowest van een lege lijst is null', getLowest([]), null);

// --- Tests for version 3: the expected values come from README.md ---
check('getMedal: 0 is geen medaille', getMedal(0), null);
check('getMedal: 24 is geen medaille', getMedal(24), null);
check('getMedal: 25 is brons', getMedal(25), 'brons');
check('getMedal: 29 is brons', getMedal(29), 'brons');
check('getMedal: 30 is zilver', getMedal(30), 'zilver');
check('getMedal: 34 is zilver', getMedal(34), 'zilver');
check('getMedal: 35 is goud', getMedal(35), 'goud');
check('getMedal: 40 is goud', getMedal(40), 'goud');
check('isValidScore: -1 is ongeldig', isValidScore(-1), false);
check('isValidScore: 0 is geldig', isValidScore(0), true);
check('isValidScore: 20 is geldig', isValidScore(20), true);
check('isValidScore: 21 is ongeldig', isValidScore(21), false);
check('findInvalidScores: een score van 21', findInvalidScores([{ name: 'Ana', rounds: [12, 21] }]), ['Ana, ronde 2: 21']);
check('findInvalidScores: 20 en 0 zijn geldig', findInvalidScores([{ name: 'Ana', rounds: [20, 0] }]), []);

// --- Tests for version 5: the growing of the towers ---
check('growCurve: bij 0 is het 0', growCurve(0), 0);
check('growCurve: bij 1 is het 1', growCurve(1), 1);
check('growCurve: bij 0.5 is het meer dan 1', growCurve(0.5) > 1, true);

// --- Tests for the tie rule: the expected values come from README.md ---
const tiePlayers = [
  { name: 'Ana', rounds: [18, 12] },
  { name: 'Bo', rounds: [14, 16] },
  { name: 'Cas', rounds: [16, 14] },
];
check('findWinner: gelijk totaal, de hoogste ronde 2 wint', findWinner(tiePlayers).name, 'Bo');
const sameRoundPlayers = [
  { name: 'Ana', rounds: [15, 15] },
  { name: 'Bo', rounds: [15, 15] },
];
check('findWinner: ook ronde 2 gelijk, de eerste in de lijst wint', findWinner(sameRoundPlayers).name, 'Ana');

console.log('');
if (failed === 0) {
  console.log('Alle tests zijn geslaagd.');
} else {
  console.log('Aantal tests met FOUT: ' + failed);
}
