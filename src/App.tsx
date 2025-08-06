import { useState } from 'react'
import { motion } from 'framer-motion'
import { Grid3X3, RotateCcw } from 'lucide-react'
import { GamingLayout } from './components/gaming/GamingLayout'
import { GameButton } from './components/ui/GameButton'
import { TambolaTicket } from './components/tambola/TambolaTicket'
import { NumberCaller } from './components/tambola/NumberCaller'
import { generateTambolaTicket } from './utils/tambolaGenerator'
import { useGameController } from './hooks/useGameController'

function App() {
  // Game controller state
  const {
    isActive,
    isPaused,
    calledNumbers,
    currentNumber,
    gameSpeed,
    isMuted,
    startGame,
    pauseGame,
    resetGame,
    toggleMute
  } = useGameController()

  // Ticket state
  const [ticket, setTicket] = useState(() => generateTambolaTicket('T001'))
  const [markedNumbers, setMarkedNumbers] = useState<Set<number>>(new Set())

  const handleNumberClick = (num: number) => {
    setMarkedNumbers(prev => {
      const next = new Set(prev)
      next.has(num) ? next.delete(num) : next.add(num)
      return next
    })
  }

  const handleNewTicket = () => {
    setTicket(generateTambolaTicket(`T${String(Math.floor(Math.random() * 999)).padStart(3, '0')}`))
    setMarkedNumbers(new Set())
    resetGame()
  }

  return (
    <GamingLayout
      showHUD
      hudProps={{
        score: markedNumbers.size * 100,
        level: Math.min(10, Math.ceil(calledNumbers.size / 9)),
        timeRemaining: 0,
        gameStatus: isActive ? 'active' : isPaused ? 'paused' : 'waiting'
      }}
    >
      {/* Container for scrollable content */}
      <div className="flex flex-col items-center space-y-8 h-[calc(100vh-5rem)] overflow-y-auto py-6 px-4 max-w-5xl mx-auto">
        <motion.h1
          className="text-4xl font-bold text-cyan-400"
          style={{ fontFamily: 'Orbitron' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          TAMBOLA
        </motion.h1>

        <div className="flex flex-wrap justify-center gap-4">
          <GameButton variant="primary" onClick={startGame}>
            Start
          </GameButton>
          <GameButton variant="secondary" onClick={pauseGame} disabled={!isActive}>
            Pause
          </GameButton>
          <GameButton variant="danger" onClick={resetGame}>
            Reset Game
          </GameButton>
          <GameButton variant="neon" icon={Grid3X3} onClick={handleNewTicket}>
            New Ticket
          </GameButton>
          <GameButton variant="secondary" icon={RotateCcw} onClick={() => setMarkedNumbers(new Set())}>
            Clear Marks
          </GameButton>
        </div>

        <NumberCaller
          currentNumber={currentNumber}
          calledNumbers={calledNumbers}
          isActive={isActive}
          isMuted={isMuted}
          onToggleMute={toggleMute}
          speed={gameSpeed}
        />

        <TambolaTicket
          ticket={ticket.numbers}
          markedNumbers={markedNumbers}
          winningNumbers={calledNumbers}
          onNumberClick={handleNumberClick}
          title="PLAYER TICKET"
          ticketId={ticket.id}
        />
      </div>
    </GamingLayout>
  )
}

export default App
