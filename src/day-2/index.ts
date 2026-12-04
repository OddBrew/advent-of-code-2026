import fs from 'node:fs/promises';

(async () => {
  const pattern = {
    'r': 1, 'o': 2, 'y': 3, 'g': 4, 'b': 5, 'v': 6
  }
  type Letter = keyof typeof pattern;

  const input = (await fs.readFile(__dirname + '/input.txt', 'utf-8')).trim().split('') as Letter[];

  let distanceTraveled = 0;
  let currentPatternPosition = 1;
  input.forEach((char) => {
    distanceTraveled += pattern[char] <= currentPatternPosition ?
      6 - currentPatternPosition + pattern[char]:
      pattern[char] - currentPatternPosition;
    currentPatternPosition = pattern[char];
  });

  console.log(distanceTraveled)
})()