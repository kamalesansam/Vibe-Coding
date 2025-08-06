import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface GameCardProps {
  children: ReactNode
  variant?: 'default' | 'elevated' | 'neon' | 'holographic'
  className?: string
  onClick?: () => void
  hoverable?: boolean
}

export const GameCard: React.FC<GameCardProps> = ({
  children,
  variant = 'default',
  className = '',
  onClick,
  hoverable = true
}) => {
  const baseClasses = "rounded-xl backdrop-blur-sm gaming-optimized transition-all duration-300"
  
  const variantClasses = {
    default: "bg-gray-800/80 border border-gray-700",
    elevated: "bg-gray-900/90 border border-blue-500/30 shadow-lg shadow-blue-500/20",
    neon: "bg-black/80 border-2 border-cyan-400/50 shadow-xl shadow-cyan-400/20",
    holographic: "bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-400/30 shadow-xl shadow-purple-500/20"
  }

  const hoverVariants = {
    idle: { scale: 1, rotateY: 0 },
    hover: { 
      scale: hoverable ? 1.02 : 1, 
      rotateY: hoverable ? 2 : 0,
      transition: { type: "spring" as const, stiffness: 300, damping: 25 }
    }
  }

  return (
    <motion.div
      className={`${baseClasses} ${variantClasses[variant]} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      variants={hoverVariants}
      initial="idle"
      whileHover="hover"
      style={{ perspective: '1000px' }}
    >
      {children}
    </motion.div>
  )
}
