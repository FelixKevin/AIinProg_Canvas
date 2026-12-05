// Calculations on the scores. No three.js and no HTML in this file.

// The rule of the quiz: a player passes with at least this total.
export const passMark = 20;

// The lowest and the highest score of one round.
export const minScore = 0;
export const maxScore = 20;

// Gives the total of a player: round 1 plus round 2.
export function getTotal(player) {
  return player.rounds[0] + player.rounds[1];
}

// Makes a list with the totals of the players.
export function getTotals(players) {
  const totals = [];
  for (const player of players) {
    totals.push(getTotal(player));
  }
  return totals;
}

// Makes a list with the scores of one round. roundNumber is 1 or 2.
export function getRoundScores(players, roundNumber) {
  const scores = [];
  for (const player of players) {
    scores.push(player.rounds[roundNumber - 1]);
  }
  return scores;
}

// Says if a total reaches the pass mark.
export function hasPassed(total) {
  return total >= passMark;
}

// Counts the totals that reach the pass mark.
export function countPassed(totals) {
  let passed = 0;
  for (const total of totals) {
    if (hasPassed(total)) {
      passed++;
    }
  }
  return passed;
}

// Calculates the average of a list of numbers.
export function calculateAverage(numbers) {
  if (numbers.length === 0) {
    return null;
  }
  let sum = 0;
  for (const number of numbers) {
    sum += number;
  }
  return sum / numbers.length;
}

// Finds the highest total.
export function getHighest(totals) {
  if (totals.length === 0) {
    return null;
  }
  let highest = totals[0];
  for (const total of totals) {
    if (total > highest) {
      highest = total;
    }
  }
  return highest;
}

// Finds the lowest total.
export function getLowest(totals) {
  if (totals.length === 0) {
    return null;
  }
  let lowest = totals[0];
  for (const total of totals) {
    if (total < lowest) {
      lowest = total;
    }
  }
  return lowest;
}

// Finds the winner: the player with the highest total.
// With an equal total, the highest score in round 2 wins.
export function findWinner(players) {
  if (players.length === 0) {
    return null;
  }
  let winner = players[0];
  for (const player of players) {
    if (getTotal(player) > getTotal(winner)) {
      winner = player;
    } else if (getTotal(player) === getTotal(winner) && player.rounds[1] > winner.rounds[1]) {
      winner = player;
    }
  }
  return winner;
}

// Gives the medal for a total: 'goud', 'zilver', 'brons' or null.
export function getMedal(total) {
  if (total >= 35) {
    return 'goud';
  }
  if (total >= 30) {
    return 'zilver';
  }
  if (total >= 25) {
    return 'brons';
  }
  return null;
}

// Counts the totals that get this medal.
export function countMedals(totals, medal) {
  let count = 0;
  for (const total of totals) {
    if (getMedal(total) === medal) {
      count++;
    }
  }
  return count;
}

// Says if a score of one round is allowed.
export function isValidScore(score) {
  return score >= minScore && score <= maxScore;
}

// Makes a list with one line for every score that is not allowed.
export function findInvalidScores(players) {
  const problems = [];
  for (const player of players) {
    for (let i = 0; i < player.rounds.length; i++) {
      if (!isValidScore(player.rounds[i])) {
        problems.push(player.name + ', ronde ' + (i + 1) + ': ' + player.rounds[i]);
      }
    }
  }
  return problems;
}
