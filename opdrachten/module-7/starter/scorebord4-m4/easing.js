// Easing: the towers grow a little too high and then settle.
// Copied from the project smooth-moves, file easing.js.
//
// smooth-moves
// Copyright (C) 2023 Jan Voorbeeld
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.

// progress goes from 0 (start) to 1 (end).
// Gives how far the movement is: a little above 1 near the end, then 1.
export function easeOutBack(progress) {
  const overshoot = 1.70158;
  const step = progress - 1;
  return 1 + (overshoot + 1) * Math.pow(step, 3) + overshoot * Math.pow(step, 2);
}
