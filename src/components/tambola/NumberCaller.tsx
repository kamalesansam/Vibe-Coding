import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { GameButton } from '../ui/GameButton'

interface NumberCallerProps {
  currentNumber: number | null
  calledNumbers: Set<number>
  isActive: boolean
  isMuted: boolean
  onToggleMute: () => void
  speed: 'slow' | 'medium' | 'fast'
}

export const NumberCaller: React.FC<NumberCallerProps> = ({
  currentNumber,
  calledNumbers,
  isActive,
  isMuted,
  onToggleMute,
  speed
}) => {
  const speedColors = {
    slow: 'text-green-400',
    medium: 'text-yellow-400',
    fast: 'text-red-400'
  }

  const numberVariants = {
    initial: { 
      scale: 0, 
      rotate: -180, 
      opacity: 0,
      filter: 'blur(10px)'
    },
    animate: { 
      scale: [0, 1.3, 1], 
      rotate: [180, 0, 0], 
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 1.5,
        ease: "easeOut" as const,
        times: [0, 0.6, 1]
      }
    },
    exit: { 
      scale: 0.8, 
      opacity: 0.3,
      transition: { duration: 0.5 }
    }
  }

  const pulseVariants = {
    idle: {
      boxShadow: "0 0 20px rgba(34, 211, 238, 0.3)",
    },
    active: {
      boxShadow: [
        "0 0 20px rgba(34, 211, 238, 0.3)",
        "0 0 60px rgba(34, 211, 238, 0.8)",
        "0 0 20px rgba(34, 211, 238, 0.3)"
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  }

  return (
    <motion.div
      className="bg-gradient-to-br from-gray-900/95 to-black/95 border-2 border-cyan-400/50 rounded-2xl p-6 gaming-optimized"
      variants={pulseVariants}
      animate={isActive ? "active" : "idle"}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 
          className="text-2xl font-bold text-cyan-400"
          style={{ fontFamily: 'Orbitron' }}
        >
          NUMBER CALLER
        </h2>
        <div className="flex items-center space-x-4">
          <div className="text-sm">
            Speed: <span className={`font-bold ${speedColors[speed]}`}>{speed.toUpperCase()}</span>
          </div>
          <GameButton 
            variant="secondary" 
            size="sm"
            icon={isMuted ? VolumeX : Volume2}
            onClick={onToggleMute}
          >
            {isMuted ? 'Unmute' : 'Mute'}
          </GameButton>
        </div>
      </div>

      {/* Current Number Display */}
      <div className="flex flex-col items-center mb-8">
        <div className="text-sm text-gray-400 mb-2" style={{ fontFamily: 'Rajdhani' }}>
          CURRENT NUMBER
        </div>
        
        <div className="relative w-32 h-32 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {currentNumber && (
              <motion.div
                key={currentNumber}
                className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center border-4 border-white/20"
                variants={numberVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <span 
                  className="text-4xl font-bold text-white"
                  style={{ fontFamily: 'Orbitron' }}
                >
                  {currentNumber}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          
          {!currentNumber && (
            <div className="w-32 h-32 bg-gray-700/50 rounded-full flex items-center justify-center border-2 border-gray-600 border-dashed">
              <span className="text-gray-500 text-sm">Waiting...</span>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-between text-center">
        <div>
          <div className="text-2xl font-bold text-white" style={{ fontFamily: 'Orbitron' }}>
            {calledNumbers.size}
          </div>
          <div className="text-xs text-gray-400">CALLED</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-white" style={{ fontFamily: 'Orbitron' }}>
            {90 - calledNumbers.size}
          </div>
          <div className="text-xs text-gray-400">REMAINING</div>
        </div>
        <div>
          <div className={`text-2xl font-bold ${isActive ? 'text-green-400' : 'text-gray-500'}`} style={{ fontFamily: 'Orbitron' }}>
            {isActive ? 'LIVE' : 'PAUSED'}
          </div>
          <div className="text-xs text-gray-400">STATUS</div>
        </div>
      </div>
    </motion.div>
  )
}
