export interface TambolaTicket {
  id: string
  numbers: (number | null)[][]
}

export const generateTambolaTicket = (id: string): TambolaTicket => {
  // Create a 3x9 grid
  const ticket: (number | null)[][] = Array(3).fill(null).map(() => Array(9).fill(null))
  
  // Column ranges: 0-8: 1-9, 9-18: 10-19, ..., 72-80: 80-90
  const columnRanges = [
    [1, 9], [10, 19], [20, 29], [30, 39], [40, 49],
    [50, 59], [60, 69], [70, 79], [80, 90]
  ]
  
  // Generate numbers for each column
  for (let col = 0; col < 9; col++) {
    const [min, max] = columnRanges[col]
    const availableNumbers = Array.from({ length: max - min + 1 }, (_, i) => min + i)
    
    // Shuffle the numbers
    for (let i = availableNumbers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[availableNumbers[i], availableNumbers[j]] = [availableNumbers[j], availableNumbers[i]]
    }
    
    // Place numbers in random rows (1-3 numbers per column)
    const numbersToPlace = Math.floor(Math.random() * 3) + 1
    const availableRows = [0, 1, 2]
    
    for (let i = 0; i < numbersToPlace && i < availableNumbers.length; i++) {
      const rowIndex = availableRows.splice(Math.floor(Math.random() * availableRows.length), 1)[0]
      ticket[rowIndex][col] = availableNumbers[i]
    }
  }
  
  // Ensure each row has exactly 5 numbers
  for (let row = 0; row < 3; row++) {
    const filledCells = ticket[row].filter(cell => cell !== null).length
    
    if (filledCells < 5) {
      // Add more numbers
      const emptyCols = ticket[row].map((cell, index) => cell === null ? index : -1).filter(index => index !== -1)
      const needed = 5 - filledCells
      
      for (let i = 0; i < needed && i < emptyCols.length; i++) {
        const col = emptyCols[i]
        const [min, max] = columnRanges[col]
        const usedInColumn = [ticket[0][col], ticket[1][col], ticket[2][col]].filter(n => n !== null)
        const availableNumbers = Array.from({ length: max - min + 1 }, (_, j) => min + j)
          .filter(num => !usedInColumn.includes(num))
        
        if (availableNumbers.length > 0) {
          ticket[row][col] = availableNumbers[Math.floor(Math.random() * availableNumbers.length)]
        }
      }
    } else if (filledCells > 5) {
      // Remove excess numbers
      const filledCols = ticket[row].map((cell, index) => cell !== null ? index : -1).filter(index => index !== -1)
      const toRemove = filledCells - 5
      
      for (let i = 0; i < toRemove; i++) {
        const colToEmpty = filledCols.splice(Math.floor(Math.random() * filledCols.length), 1)[0]
        ticket[row][colToEmpty] = null
      }
    }
  }
  
  return { id, numbers: ticket }
}

export const generateMultipleTickets = (count: number): TambolaTicket[] => {
  return Array.from({ length: count }, (_, i) => 
    generateTambolaTicket(`T${(i + 1).toString().padStart(3, '0')}`)
  )
}
