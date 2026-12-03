// Makes the text of the panel. No three.js and no HTML in this file.
import {
  getTotal,
  getTotals,
  getRoundScores,
  countPassed,
  calculateAverage,
  getHighest,
  getLowest,
  findWinner,
  getMedal,
  countMedals,
} from './stats.js';

// Rounds a number to one decimal.
function roundToOneDecimal(value) {
  return Math.round(value * 10) / 10;
}

// Makes the lines with the numbers of the quiz night.
export function getPanelLines(players) {
  const totals = getTotals(players);
  const winner = findWinner(players);
  const lines = [];
  lines.push('Geslaagd: ' + countPassed(totals) + ' van ' + totals.length);
  lines.push('Gemiddelde totaal: ' + roundToOneDecimal(calculateAverage(totals)));
  lines.push('Gemiddelde ronde 1: ' + roundToOneDecimal(calculateAverage(getRoundScores(players, 1))));
  lines.push('Gemiddelde ronde 2: ' + roundToOneDecimal(calculateAverage(getRoundScores(players, 2))));
  lines.push('Hoogste totaal: ' + getHighest(totals));
  lines.push('Laagste totaal: ' + getLowest(totals));
  lines.push('Winnaar: ' + winner.name + ' (' + getTotal(winner) + ')');
  lines.push('Medailles: ' + countMedals(totals, 'goud') + ' goud, ' + countMedals(totals, 'zilver') + ' zilver, ' + countMedals(totals, 'brons') + ' brons');
  return lines;
}

// Makes one line per player: the name, the total and the medal, if any.
export function getPlayerLines(players) {
  const lines = [];
  for (const player of players) {
    const total = getTotal(player);
    let line = player.name + ': ' + total;
    const medal = getMedal(total);
    if (medal !== null) {
      line += ' (' + medal + ')';
    }
    lines.push(line);
  }
  return lines;
}
