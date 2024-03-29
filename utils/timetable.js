export function parseTimeTable(timeTable) {
  const currentTable = []
  if (timeTable == null) return currentTable;
  Object.keys(timeTable).map((table => {
    const splitted = table.split(' - ').map(time => time.split('.'))
    const start = new Date()
    const end = new Date()
    start.setHours(splitted[0][0]); start.setMinutes(splitted[0][1]); start.setSeconds(0)
    end.setHours(splitted[1][0]); end.setMinutes(splitted[1][1]); end.setSeconds(0)
    currentTable.push({
      data: timeTable[table],
      start: start, end: end
    })
  }))
  return currentTable;
}
