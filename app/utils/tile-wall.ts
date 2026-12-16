type TTileColor = 'red' | 'black' | 'white'

const TILES: Record<string, [TTileColor, string]> = {
  t00: ['red', 'quatrefoil'],
  t02: ['red', 'spider'],
  t05: ['red', 'rosette'],
  t07: ['red', 'swirl'],
  t12: ['red', 'swirl'],
  t15: ['red', 'flame'],
  t16: ['red', 'key'],
  t01: ['black', 'arch'],
  t04: ['black', 'lily'],
  t06: ['black', 'scales'],
  t09: ['black', 'rose'],
  t11: ['black', 'cross'],
  t13: ['black', 'moon'],
  t14: ['white', 'heart'],
  t03: ['white', 'fleur'],
  b0: ['white', 'spider'],
  b1: ['white', 'moon'],
  b4: ['white', 'quatrefoil'],
  b5: ['white', 'flame'],
  b6: ['white', 'swirl'],
  b7: ['white', 'key'],
  b8: ['white', 'rosette'],
}
const TILE_IDS = Object.keys(TILES)
const HEART = 't14'

export const WALL_COLUMNS = 36
export const WALL_ROWS = 70

const colorOf = (id: string) => TILES[id]![0]
const motifOf = (id: string) => TILES[id]![1]

// The same seed always gives the same wall: a wider screen shows more of it instead of reshuffling the tiles
export const buildTileWall = (seed: number): string[][] => {
  let state = seed
  const random = () => (state = (state * 9301 + 49297) % 233280) / 233280
  const pickWeighted = <T>(items: T[], weightOf: (item: T) => number) => {
    const weights = items.map(weightOf)
    let rest = random() * weights.reduce((sum, weight) => sum + weight, 0)
    for (const [index, item] of items.entries()) {
      rest -= weights[index]!
      if (rest <= 0) return item
    }
    return items.at(-1)!
  }

  const wall: string[][] = []
  const at = (row: number, column: number) =>
    row < 0 || column < 0 || column >= WALL_COLUMNS ? undefined : wall[row]?.[column]
  const present = (ids: (string | undefined)[]) => ids.filter((id): id is string => Boolean(id))

  for (let row = 0; row < WALL_ROWS; row++) {
    const line: string[] = []
    wall.push(line)
    for (let column = 0; column < WALL_COLUMNS; column++) {
      const near = present([at(row, column - 1), at(row - 1, column - 1), at(row - 1, column), at(row - 1, column + 1)])
      const far = present([
        at(row, column - 2),
        at(row - 2, column),
        at(row - 2, column - 1),
        at(row - 2, column + 1),
        at(row - 1, column - 2),
        at(row - 1, column + 2),
      ])
      const usedMotifs = new Set([...near, ...far].map(motifOf))

      const sameLine = new Set<string>()
      for (let step = 1; step <= 4; step++)
        present([at(row, column - step), at(row - step, column)]).forEach((id) => sameLine.add(id))
      for (let step = 1; step <= 2; step++)
        present([at(row - step, column - step), at(row - step, column + step)]).forEach((id) => sameLine.add(id))

      let canPlaceHeart = !line.includes(HEART)
      for (let step = 1; step <= row && canPlaceHeart; step++)
        if (at(row - step, column) === HEART) canPlaceHeart = false

      const hasWhiteNear = present([...near, at(row, column - 2), at(row - 2, column)]).some(
        (id) => colorOf(id) === 'white',
      )
      const colorWeights: Record<TTileColor, number> = { red: 0.44, black: 0.44, white: hasWhiteNear ? 0 : 0.15 }
      for (const neighbour of present([at(row, column - 1), at(row - 1, column)]))
        colorWeights[colorOf(neighbour)] *= 0.35

      const fitting = (color: TTileColor) =>
        TILE_IDS.filter(
          (id) =>
            colorOf(id) === color &&
            !usedMotifs.has(motifOf(id)) &&
            !sameLine.has(id) &&
            (id !== HEART || canPlaceHeart),
        )
      let color = pickWeighted<TTileColor>(['red', 'black', 'white'], (item) => colorWeights[item])
      let options = fitting(color)
      if (!options.length) {
        color = color === 'red' ? 'black' : 'red'
        options = fitting(color)
      }
      if (!options.length && !hasWhiteNear) options = fitting('white')
      if (!options.length)
        options = TILE_IDS.filter((id) => colorOf(id) !== 'white' && !usedMotifs.has(motifOf(id)) && id !== HEART)
      if (!options.length) options = TILE_IDS.filter((id) => !near.includes(id) && colorOf(id) !== 'white')

      line.push(pickWeighted(options, (id) => (id === HEART ? 3 : 1)))
    }
  }
  return wall
}
