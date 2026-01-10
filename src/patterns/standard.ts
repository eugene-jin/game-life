export type Pattern = {
  name: string
  cells: Array<[number, number]>
}

const parseLayout = (layout: string[]): Array<[number, number]> =>
  layout.flatMap((row, rowIndex) =>
    row
      .split('')
      .map((value, columnIndex) =>
        value === 'O' ? [rowIndex, columnIndex] as [number, number] : null,
      )
      .filter((entry): entry is [number, number] => entry !== null),
  )

export const patterns: Pattern[] = [
  {
    name: 'Block',
    cells: parseLayout([
      'OO',
      'OO',
    ]),
  },
  {
    name: 'Blinker',
    cells: parseLayout([
      '.OOO.',
      '.....',
      '.....',
      '.....',
      '.....',
    ]),
  },
  {
    name: 'Glider',
    cells: parseLayout([
      '.O.',
      '..O',
      'OOO',
    ]),
  },
  {
    name: 'Pulsar',
    cells: parseLayout([
      '..OOO...OOO..',
      '.............',
      'O....O.O....O',
      'O....O.O....O',
      'O....O.O....O',
      '..OOO...OOO..',
      '.............',
      '..OOO...OOO..',
      'O....O.O....O',
      'O....O.O....O',
      'O....O.O....O',
      '.............',
      '..OOO...OOO..',
    ]),
  },
  {
    name: 'Gosper Glider Gun',
    cells: [
      [5, 1],
      [5, 2],
      [6, 1],
      [6, 2],
      [5, 11],
      [6, 11],
      [7, 11],
      [4, 12],
      [8, 12],
      [3, 13],
      [9, 13],
      [3, 14],
      [9, 14],
      [6, 15],
      [4, 16],
      [8, 16],
      [5, 17],
      [6, 17],
      [7, 17],
      [6, 18],
      [3, 21],
      [4, 21],
      [5, 21],
      [3, 22],
      [4, 22],
      [5, 22],
      [2, 23],
      [6, 23],
      [1, 25],
      [2, 25],
      [6, 25],
      [7, 25],
      [3, 35],
      [4, 35],
      [3, 36],
      [4, 36],
    ],
  },
]
