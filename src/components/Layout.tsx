import { ReactNode } from "react";
import { useGame } from "../context/GameContext";
import { motion } from "framer-motion";

export const Layout = ({ children }: { children: ReactNode }) => {
  const { player, timer, currentRoom } = useGame();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const progress = Math.min(((currentRoom - 1) / 5) * 100, 100);

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono relative overflow-hidden selection:bg-green-500 selection:text-black">
      {/* Cyberpunk Grid Background */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: `linear-gradient(rgba(0, 255, 0, 0.1) 1px, transparent 1px),
             linear-gradient(90deg, rgba(0, 255, 0, 0.1) 1px, transparent 1px)`,
             backgroundSize: '40px 40px'
           }}>
      </div>
      
      {/* Scanline Effect */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none"></div>

      <div className="relative z-20 flex flex-col min-h-screen">
        <header className="p-4 border-b border-green-900 bg-black/80 backdrop-blur-sm sticky top-0 z-30">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <h1 className="text-xl font-bold tracking-wider text-green-400 hidden md:block">CYBERGUARD_OS v2.0</h1>
              <h1 className="text-xl font-bold tracking-wider text-green-400 md:hidden">CG_OS</h1>
            </div>
            
            {player && currentRoom <= 5 && (
              <div className="flex items-center gap-4 md:gap-6">
                <div className="text-sm hidden md:block">
                  AGENT: <span className="text-white">{player.name}</span>
                </div>
                <div className="text-xl md:text-2xl font-bold bg-green-900/20 px-3 py-1 rounded border border-green-500/30 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                  {formatTime(timer)}
                </div>
              </div>
            )}
          </div>

          {/* Progress Bar */}
          {player && currentRoom <= 5 && (
            <div className="w-full h-1 bg-green-900/30 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-green-500 shadow-[0_0_10px_#22c55e]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          )}
        </header>

        <main className="flex-1 container mx-auto p-4 md:p-8 flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 flex flex-col"
          >
            {children}
          </motion.div>
        </main>

        <footer className="p-4 text-center text-xs text-green-800 border-t border-green-900 bg-black/80">
          SYSTEM STATUS: ONLINE | ENCRYPTION: AES-256 | CONNECTION: SECURE
        </footer>
      </div>
    </div>
  );
};
