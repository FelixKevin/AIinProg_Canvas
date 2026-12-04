// A short fanfare of three notes, made with the Web Audio API of the browser.
// Copied from the project tiny-tunes, file fanfare.js.
//
// MIT License
//
// Copyright (c) 2024 Lies Voorbeeld
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

// Plays three short notes, one after the other.
export function playFanfare() {
  const audio = new AudioContext();
  const notes = [523, 659, 784];
  for (let i = 0; i < notes.length; i++) {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = notes[i];
    volume.gain.value = 0.1;
    tone.connect(volume);
    volume.connect(audio.destination);
    const start = audio.currentTime + i * 0.15;
    tone.start(start);
    tone.stop(start + 0.14);
  }
}
