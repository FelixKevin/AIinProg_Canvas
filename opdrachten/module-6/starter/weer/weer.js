// Makes the sentence for a weather report from an answer of a weather service.
// In a real app, the answer comes from a weather service on the internet.
export function describeWeather(answer) {
  if (answer.error) {
    return 'Geen weerbericht beschikbaar.';
  }
  return answer.city + ': ' + answer.temperature + ' °C, ' + answer.sky;
}
