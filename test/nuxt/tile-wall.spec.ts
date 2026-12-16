describe('buildTileWall', () => {
  it('builds the same wall from the same seed', () => {
    expect(buildTileWall(11)).toEqual(buildTileWall(11))
    expect(buildTileWall(11)).not.toEqual(buildTileWall(23))
  })

  it('fills every row and column', () => {
    const wall = buildTileWall(11)

    expect(wall).toHaveLength(WALL_ROWS)
    expect(wall.every((row) => row.length === WALL_COLUMNS && row.every(Boolean))).toBe(true)
  })

  it('never puts the same tile next to itself', () => {
    const wall = buildTileWall(23)

    for (const [row, line] of wall.entries())
      for (const [column, id] of line.entries()) {
        expect(line[column + 1], `${row}:${column}`).not.toBe(id)
        expect(wall[row + 1]?.[column], `${row}:${column}`).not.toBe(id)
      }
  })

  it('keeps hearts out of each other’s rows and columns', () => {
    const wall = buildTileWall(11)
    const hearts = wall.flatMap((line, row) => line.flatMap((id, column) => (id === 't14' ? [{ row, column }] : [])))

    expect(hearts.length).toBeGreaterThan(0)
    expect(new Set(hearts.map(({ row }) => row)).size).toBe(hearts.length)
    expect(new Set(hearts.map(({ column }) => column)).size).toBe(hearts.length)
  })
})
