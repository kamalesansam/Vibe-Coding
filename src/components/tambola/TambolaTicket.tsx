import { motion } from 'framer-motion'
import { NumberCell } from './NumberCell'

interface TambolaTicketProps {
  ticket: (number | null)[][]
  markedNumbers: Set<number>
  winningNumbers?: Set<number>
  onNumberClick: (number: number) => void
  title?: string
  ticketId?: string
}

export const TambolaTicket: React.FC<TambolaTicketProps> = ({
  ticket,
  markedNumbers,
  winningNumbers = new Set(),
  onNumberClick,
  title = "TICKET",
  ticketId = "001"
}) => {
  return (
    <motion.div
      className="bg-gray-900/90 border-2 border-cyan-400/50 rounded-xl p-6 shadow-2xl shadow-cyan-400/20 gaming-optimized"
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, type: "spring", stiffness: 100 }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 0 30px rgba(34, 211, 238, 0.3)",
        transition: { duration: 0.3 }
      }}
    >
      {/* Ticket Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 
          className="text-xl font-bold text-cyan-400"
          style={{ fontFamily: 'Orbitron' }}
        >
          {title}
        </h3>
        <div 
          className="text-sm text-gray-400 font-mono"
          style={{ fontFamily: 'Rajdhani' }}
        >
          #{ticketId}
        </div>
      </div>

      {/* Ticket Grid */}
      <div className="grid grid-cols-9 gap-2 p-4 bg-black/50 rounded-lg border border-gray-700">
        {ticket.map((row, rowIndex) =>
          row.map((number, colIndex) => (
            <NumberCell
              key={`${rowIndex}-${colIndex}`}
              number={number}
              isMarked={number ? markedNumbers.has(number) : false}
              isWinning={number ? winningNumbers.has(number) : false}
              onClick={() => number && onNumberClick(number)}
              animationDelay={rowIndex * 0.1 + colIndex * 0.02}
            />
          ))
        )}
      </div>

      {/* Ticket Stats */}
      <div className="flex justify-between items-center mt-4 text-sm text-gray-400">
        <div>
          Marked: <span className="text-green-400 font-bold">{markedNumbers.size}</span>
        </div>
        <div>
          Winning: <span className="text-yellow-400 font-bold">{winningNumbers.size}</span>
        </div>
      </div>
    </motion.div>
  )
}
