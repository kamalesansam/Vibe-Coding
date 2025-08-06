import { motion } from 'framer-motion'

interface GameHUDProps {
  score?: number
  level?: number
  timeRemaining?: number
  gameStatus?: 'waiting' | 'active' | 'paused' | 'finished'
}

export const GameHUD: React.FC<GameHUDProps> = ({
  score = 0,
  level = 1,
  timeRemaining = 0,
  gameStatus = 'waiting'
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const statusColors = {
    waiting: 'text-yellow-400',
    active: 'text-green-400',
    paused: 'text-orange-400',
    finished: 'text-red-400'
  }

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/90 to-transparent p-4"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="flex justify-between items-center text-cyan-400" style={{ fontFamily: 'Orbitron' }}>
        <div className="flex items-center space-x-6">
          <div className="text-lg font-bold">
            SCORE: <span className="text-white">{score.toLocaleString()}</span>
          </div>
          <div className="text-lg font-bold">
            LEVEL: <span className="text-white">{level}</span>
          </div>
        </div>
        
        <div className="text-center">
          <div className={`text-sm ${statusColors[gameStatus]} font-bold`}>
            {gameStatus.toUpperCase()}
          </div>
        </div>
        
        <div className="text-lg font-bold">
          TIME: <span className="text-white">{formatTime(timeRemaining)}</span>
        </div>
      </div>
    </motion.div>
  )
}
