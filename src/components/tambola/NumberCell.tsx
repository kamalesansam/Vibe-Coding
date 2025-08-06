import { motion } from 'framer-motion'

interface NumberCellProps {
  number: number | null
  isMarked?: boolean
  isWinning?: boolean
  onClick?: () => void
  animationDelay?: number
}

export const NumberCell: React.FC<NumberCellProps> = ({
  number,
  isMarked = false,
  isWinning = false,
  onClick,
  animationDelay = 0
}) => {
  const cellVariants = {
    idle: {
      backgroundColor: number ? "rgba(42, 42, 47, 0.8)" : "rgba(0, 0, 0, 0.3)",
      color: "#ffffff",
      scale: 1,
      rotateX: 0,
      boxShadow: "inset 0 0 0 1px rgba(59, 130, 246, 0.2)"
    },
    marked: {
      backgroundColor: "#39ff14",
      color: "#000000",
      scale: [1, 1.2, 1.1],
      rotateX: [0, 360, 0],
      boxShadow: [
        "inset 0 0 0 1px #39ff14",
        "0 0 20px #39ff14, inset 0 0 20px #39ff14",
        "0 0 15px #39ff14, inset 0 0 15px #39ff14"
      ],
      transition: {
        duration: 1.5,
        ease: "easeOut" as const,
        times: [0, 0.5, 1]
      }
    },
    winning: {
      backgroundColor: "#ffd700",
      color: "#000000",
      scale: [1.1, 1.3, 1.2],
      rotate: [0, 360, 0],
      boxShadow: [
        "0 0 30px #ffd700",
        "0 0 50px #ffd700, inset 0 0 30px #ffd700",
        "0 0 40px #ffd700, inset 0 0 25px #ffd700"
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "reverse" as const
      }
    }
  }

  const getCurrentVariant = () => {
    if (isWinning) return "winning"
    if (isMarked) return "marked"
    return "idle"
  }

  return (
    <motion.div
      className="w-12 h-12 flex items-center justify-center rounded-lg cursor-pointer font-bold text-sm gaming-optimized"
      style={{ fontFamily: 'Orbitron' }}
      variants={cellVariants}
      initial="idle"
      animate={getCurrentVariant()}
      onClick={number ? onClick : undefined}
      whileHover={number && !isMarked ? { scale: 1.05 } : {}}
      whileTap={number && !isMarked ? { scale: 0.95 } : {}}
      transition={{ delay: animationDelay }}
    >
      {number || ""}
    </motion.div>
  )
}
