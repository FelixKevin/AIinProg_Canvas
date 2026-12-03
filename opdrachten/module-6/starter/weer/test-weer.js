// Tests for describeWeather. Run them in the terminal: node test-weer.js
import { describeWeather } from './weer.js';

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

// Mock data: made-up answers of the weather service.
const sunny = { city: 'Gent', temperature: 18, sky: 'zonnig' };

check('zonnig weer in Gent', describeWeather(sunny), 'Gent: 18 °C, zonnig');

console.log('');
if (failed === 0) {
  console.log('Alle tests zijn geslaagd.');
} else {
  console.log('Aantal tests met FOUT: ' + failed);
}
