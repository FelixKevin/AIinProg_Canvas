// quizclub website
// alles staat hier, dan moet je niet zoeken
import http from 'http';
import fs from 'fs';

const SITE_CODE = process.env.SITE_CODE;
if (!SITE_CODE) {
  console.log('SITE_CODE ontbreekt!! zie README');
  process.exit(1);
}

let data = JSON.parse(fs.readFileSync('scores.json', 'utf8'));
console.log('data geladen', data.length);

function getTot(p) {
  return p.r1 + p.r2;
}

function medaille(t) {
  if (t > 35) {
    return 'goud';
  } else if (t >= 30) {
    return 'zilver';
  } else if (t >= 25) {
    return 'brons';
  }
  return '';
}

// function medaille(t) {
//   if (t >= 36) return 'goud'
//   if (t >= 31) return 'zilver'
//   return ''
// }

function winnaar(lijst) {
  let w = lijst[0];
  for (let i = 0; i < lijst.length; i++) {
    let x = lijst[i].r1 + lijst[i].r2;
    if (x > w.r1 + w.r2) {
      w = lijst[i];
    }
  }
  return w;
}

function gemiddelde(lijst) {
  let s = 0;
  for (let i = 0; i < lijst.length; i++) {
    s = s + lijst[i].r1 + lijst[i].r2;
  }
  return s / 8;
}

function doStuff(a) {
  let tmp = [];
  for (let i = 0; i < a.length; i++) {
    tmp.push(a[i]);
  }
  return tmp;
}

function leesArchief() {
  let tekst = fs.readFileSync('uitslagen.csv', 'utf8');
  let regels = tekst.split('\n');
  let res = [];
  for (let i = 1; i < regels.length; i++) {
    let d = regels[i].split(',');
    if (d.length < 4) continue;
    res.push({ datum: d[0], naam: d[1], r1: Number(d[2]), r2: Number(d[3]) });
  }
  return res;
}

function kop(titel) {
  return '<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><title>' + titel +
    '</title><link rel="stylesheet" href="/style.css"></head><body>' +
    '<nav><a href="/">Laatste quizavond</a> <a href="/archief">Archief</a></nav>';
}

function voet() {
  return '<footer>Quizclub - alle rechten voorbehouden</footer></body></html>';
}

const server = http.createServer(function (req, res) {
  console.log(req.url);
  let url = new URL(req.url, 'http://localhost');

  if (url.pathname == '/') {
    let html = kop('Quizavond december');
    html += '<h1>Quizavond december</h1>';
    html += '<table><tr><th>Naam</th><th>Ronde 1</th><th>Ronde 2</th><th>Totaal</th><th>Medaille</th></tr>';
    let geslaagd = 0;
    for (let i = 0; i < data.length; i++) {
      let p = data[i];
      let t = p.r1 + p.r2;
      if (t >= 20) geslaagd++;
      let kleur = t >= 20 ? 'groen' : 'rood';
      html += '<tr class="' + kleur + '"><td>' + p.naam + '</td><td>' + p.r1 + '</td><td>' + p.r2 +
        '</td><td>' + t + '</td><td>' + medaille(t) + '</td></tr>';
    }
    html += '</table>';
    let w = winnaar(data);
    html += '<p class="winnaar">Winnaar: ' + w.naam + ' (' + getTot(w) + ')</p>';
    html += '<p>Geslaagd: ' + geslaagd + ' van 8</p>';
    html += '<p>Gemiddelde: ' + gemiddelde(data) + '</p>';
    // confetti voor de winnaar!!
    html += '<script src="/lib/confetti.js"></script><script>feestregen();</script>';
    html += voet();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else if (url.pathname == '/archief') {
    let arch = leesArchief();
    let spelers = {};
    for (let i = 0; i < arch.length; i++) {
      let r = arch[i];
      if (!spelers[r.naam]) spelers[r.naam] = { avonden: 0, goud: 0 };
      spelers[r.naam].avonden++;
      if (medaille(r.r1 + r.r2) == 'goud') spelers[r.naam].goud++;
    }
    let namen = Object.keys(spelers).sort();
    let html = kop('Archief');
    html += '<h1>Archief sinds 2017</h1><table><tr><th>Speler</th><th>Quizavonden</th><th>Goud</th></tr>';
    for (let i = 0; i < namen.length; i++) {
      let n = namen[i];
      html += '<tr><td><a href="/speler?naam=' + n + '">' + n + '</a></td><td>' + spelers[n].avonden +
        '</td><td>' + spelers[n].goud + '</td></tr>';
    }
    html += '</table>' + voet();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else if (url.pathname == '/speler') {
    let naam = url.searchParams.get('naam');
    let arch = leesArchief();
    let html = kop('Speler');
    html += '<h1>Resultaten van ' + naam + '</h1><table><tr><th>Datum</th><th>Ronde 1</th><th>Ronde 2</th><th>Totaal</th></tr>';
    for (let i = 0; i < arch.length; i++) {
      if (arch[i].naam == naam) {
        let t = arch[i].r1 + arch[i].r2;
        html += '<tr><td>' + arch[i].datum + '</td><td>' + arch[i].r1 + '</td><td>' + arch[i].r2 + '</td><td>' + t + '</td></tr>';
      }
    }
    html += '</table>' + voet();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else if (url.pathname == '/admin/publiceer') {
    console.log('publiceren met code ' + SITE_CODE);
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(kop('Publiceren') + '<p>Uitslag verstuurd naar de website van de club.</p>' + voet());
  } else if (url.pathname == '/lib/confetti.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.end(fs.readFileSync('lib/confetti.js'));
  } else if (url.pathname == '/style.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(fs.readFileSync('public/style.css'));
  } else {
    res.writeHead(404);
    res.end('niet gevonden');
  }
});

server.listen(3000);
console.log('server draait, code ' + SITE_CODE);
