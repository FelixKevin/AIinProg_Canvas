// oude versie, werkt niet meer
var http = require('http');
var scores = [[14, 17], [7, 12], [18, 16]];

http.createServer(function (req, res) {
  var html = '<h1>Scores</h1>';
  for (var i = 0; i < scores.length; i++) {
    html += '<p>' + (scores[i][0] + scores[i][1]) + '</p>';
  }
  res.end(html);
}).listen(8080);
