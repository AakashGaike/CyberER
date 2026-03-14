import { GameProvider, useGame } from "./context/GameContext";
import { Landing } from "./pages/Landing";
import { Game } from "./pages/Game";
import { Admin } from "./pages/Admin";
import { Terminal } from "lucide-react";

const AppContent = () => {
  const { player, isAdmin, loading } = useGame();

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-green-500 font-mono flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* CRT Scanline Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none z-10"></div>
        <div className="max-w-md w-full space-y-8 relative z-20">
          <div className="text-center space-y-4 text-xs font-mono text-green-700 animate-pulse">
             VERIFYING SYSTEM INTEGRITY...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono flex flex-col relative overflow-hidden">
      {/* Global CRT Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none z-0"></div>
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f2e16_1px,transparent_1px),linear-gradient(to_bottom,#0f2e16_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0"></div>

      <header className="border-b border-green-900/50 p-4 bg-black/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-green-500" />
            <span className="font-bold text-xl tracking-wider hidden md:inline">CYBER GUARD PROTOCOL</span>
            <span className="font-bold text-xl tracking-wider md:hidden">CGP</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${player ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
              <span className="hidden md:inline">SYSTEM STATUS: {player ? "RUNNING" : "ONLINE"}</span>
            </div>
            {player && (
              <div className="border-l border-green-900 pl-4">
                <span className="text-green-700">AGENT:</span> {player.name}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col relative z-10">
        {isAdmin ? (
          <Admin />
        ) : player ? (
          <Game />
        ) : (
          <Landing />
        )}
      </main>

      <footer className="border-t border-green-900/50 p-4 bg-black/90 text-center text-xs text-green-800 z-10">
        <p>SECURE CONNECTION | ENCRYPTION LEVEL: MILITARY GRADE | V.2.0.4</p>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}
