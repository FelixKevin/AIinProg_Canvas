// Confetti voor de winnaar. Gekopieerd uit het project feestregen.
//
// feestregen
// Copyright (C) 2022 Lies Voorbeeld
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published
// by the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.

function feestregen() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.left = '0';
  canvas.style.top = '0';
  canvas.style.pointerEvents = 'none';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const kleuren = ['#f4c430', '#e8590c', '#2b8a3e', '#1971c2', '#c2255c'];
  const stukjes = [];
  for (let i = 0; i < 150; i++) {
    stukjes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      snelheid: 2 + Math.random() * 4,
      kleur: kleuren[i % kleuren.length],
    });
  }
  const start = Date.now();
  function teken() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stukjes) {
      s.y += s.snelheid;
      ctx.fillStyle = s.kleur;
      ctx.fillRect(s.x, s.y, 8, 12);
    }
    if (Date.now() - start < 3000) {
      requestAnimationFrame(teken);
    } else {
      canvas.remove();
    }
  }
  teken();
}
