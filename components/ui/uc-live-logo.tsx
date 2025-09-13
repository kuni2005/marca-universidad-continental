'use client'

export const UCLiveLogo = () => {
  return (
    <div className="flex items-center space-x-2">
      <div className="relative group">
        {/* Efecto de glow mejorado */}
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 rounded-full blur-xl opacity-75 group-hover:opacity-100 animate-pulse"></div>
        
        {/* Logotipo */}
        <div className="relative bg-black/30 backdrop-blur-sm p-2 rounded-lg border border-slate-700/50 shadow-lg shadow-purple-500/20">
          <span className="text-2xl font-black tracking-tight relative">
            <span className="text-white relative">
              UC
              {/* Inner glow effect */}
              <span className="absolute inset-0 text-blue-300 blur-[1px] opacity-70">UC</span>
            </span>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent relative"> LIVE
              {/* Glow effect for LIVE text */}
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent blur-[2px] opacity-70"> LIVE</span>
            </span>
          </span>
        </div>
      </div>
      
      <div className="hidden sm:block text-sm font-medium border-l border-gray-700/50 pl-3 relative">
        <span className="bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent font-bold">Punto de<br />Partida</span>
        {/* Text glow */}
        <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent blur-[1px] opacity-70 pl-3">Punto de<br />Partida</span>
      </div>
    </div>
  )
}
