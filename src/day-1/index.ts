import fs from 'node:fs/promises';


type List = {[key: number]: number}

(async () => {
  const input = await fs.readFile(__dirname + '/input.csv', 'utf8');
  const list: List = {};
  input.split(/\s+/)
    .map((item) => Number(item))
    .forEach((item) => list[item] = (list[item] || 0) + 1);

  const result = Object.entries(list)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((acc, item) => {
      return acc * Number(item[0]);
    }, 1);

  console.log(result);
})();