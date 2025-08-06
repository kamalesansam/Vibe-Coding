import { useState, useEffect, useCallback } from 'react'

interface GameState {
  isActive: boolean
  isPaused: boolean
  calledNumbers: Set<number>
  currentNumber: number | null
  gameSpeed: 'slow' | 'medium' | 'fast'
  isMuted: boolean
}

export const useGameController = () => {
  const [gameState, setGameState] = useState<GameState>({
    isActive: false,
    isPaused: false,
    calledNumbers: new Set(),
    currentNumber: null,
    gameSpeed: 'medium',
    isMuted: false
  })

  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null)

  const speedTimings = {
    slow: 8000,    // 8 seconds
    medium: 5000,  // 5 seconds
    fast: 3000     // 3 seconds
  }

  const getRandomNumber = useCallback(() => {
    const availableNumbers = Array.from(
      { length: 90 }, 
      (_, i) => i + 1
    ).filter(num => !gameState.calledNumbers.has(num))
    
    if (availableNumbers.length === 0) {
      return null // Game over
    }
    
    return availableNumbers[Math.floor(Math.random() * availableNumbers.length)]
  }, [gameState.calledNumbers])

  

  const callNextNumber = useCallback(() => {
    const nextNumber = getRandomNumber()
    
    if (nextNumber === null) {
      // Game finished
      setGameState(prev => ({
        ...prev,
        isActive: false,
        currentNumber: null
      }))
      return
    }

    setGameState(prev => ({
      ...prev,
      currentNumber: nextNumber,
      calledNumbers: new Set([...prev.calledNumbers, nextNumber])
    }))
    

    // Play sound effect (if not muted)
    if (!gameState.isMuted) {
      try {
        const audio = new Audio('/notification.mp3') // We'll add this later
        audio.volume = 0.3
        audio.play().catch(() => {
          // Ignore audio errors
        })
      } catch (error) {
        // Ignore audio errors
      }
    }
  }, [getRandomNumber, gameState.isMuted])

  const startGame = useCallback(() => {
    if (gameState.calledNumbers.size >= 90) {
      // Reset if game is finished
      setGameState(prev => ({
        ...prev,
        calledNumbers: new Set(),
        currentNumber: null
      }))
    }

    setGameState(prev => ({
      ...prev,
      isActive: true,
      isPaused: false
    }))

    // Call first number immediately
    setTimeout(callNextNumber, 1000)
  }, [gameState.calledNumbers.size, callNextNumber])

  const pauseGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isActive: false,
      isPaused: true
    }))
  }, [])

  const resetGame = useCallback(() => {
    if (intervalId) {
      clearInterval(intervalId)
      setIntervalId(null)
    }
    
    setGameState(prev => ({
      ...prev,
      isActive: false,
      isPaused: false,
      calledNumbers: new Set(),
      currentNumber: null
    }))
  }, [intervalId])

  const setGameSpeed = useCallback((speed: 'slow' | 'medium' | 'fast') => {
    setGameState(prev => ({
      ...prev,
      gameSpeed: speed
    }))
  }, [])

  const toggleMute = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isMuted: !prev.isMuted
    }))
  }, [])

  // Effect to handle automatic number calling
  useEffect(() => {
    if (gameState.isActive && !gameState.isPaused) {
      const id = setInterval(() => {
        callNextNumber()
      }, speedTimings[gameState.gameSpeed])
      
      setIntervalId(id)
      
      return () => {
        clearInterval(id)
      }
    } else {
      if (intervalId) {
        clearInterval(intervalId)
        setIntervalId(null)
      }
    }
  }, [gameState.isActive, gameState.isPaused, gameState.gameSpeed, callNextNumber, intervalId])

  return {
    ...gameState,
    startGame,
    pauseGame,
    resetGame,
    setGameSpeed,
    toggleMute,
    isGameFinished: gameState.calledNumbers.size >= 90
  }
}
