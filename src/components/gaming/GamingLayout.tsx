import type { ReactNode } from 'react'
import { GameHUD } from './GameHUD'

interface GamingLayoutProps {
  children: ReactNode
  showHUD?: boolean
  hudProps?: {
    score?: number
    level?: number
    timeRemaining?: number
    gameStatus?: 'waiting' | 'active' | 'paused' | 'finished'
  }
}

export const GamingLayout: React.FC<GamingLayoutProps> = ({
  children,
  showHUD = true,
  hudProps = {}
}) => {
  return (
    <div className="gaming-container min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
      
      {/* Gaming Grid Lines Effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* HUD */}
      {showHUD && <GameHUD {...hudProps} />}
      
      {/* Main Content */}
      <main className={`relative z-10 ${showHUD ? 'pt-20' : 'pt-4'} pb-4 px-4`}>
        {children}
      </main>
    </div>
  )
}
