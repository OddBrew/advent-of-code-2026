import fs from 'node:fs/promises';


type List = {[key: number]: number}

(async () => {
  const input = await fs.readFile(__dirname + '/input.csv', 'utf8');
  const list: List = {};
  input.split(/\s+/)
    .map((item) => Number(item))
    .forEach((item) => list[item] = (list[item] || 0) + 1);

  const sortedList = Object.entries(list)
    .sort((a, b) => b[1] - a[1]);

  const compute = (items:[string, number][]) =>
    items
      .reduce((acc, item) => {
        return acc * Number(item[0]);
      }, 1);

  const part1 = compute(sortedList.slice(0, 3))

  const part2 = compute(sortedList.slice(-3))

  console.log({part1});
  console.log({part2});
})();