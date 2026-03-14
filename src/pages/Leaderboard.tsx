import { useGame } from "../context/GameContext";
import { motion } from "framer-motion";
import { Trophy, Clock, AlertTriangle, Star } from "lucide-react";

export const Leaderboard = () => {
  const { leaderboard } = useGame();

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="max-w-4xl mx-auto w-full py-8 px-4">
      <div className="flex flex-col items-center justify-center gap-4 mb-8">
        <Trophy className="w-16 h-16 text-yellow-500 animate-pulse drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
        <h1 className="text-4xl md:text-5xl font-bold text-green-400 glitch-text text-center" data-text="TOP AGENTS">
          TOP AGENTS
        </h1>
        <p className="text-green-600 font-mono text-sm">ELITE CYBERSECURITY OPERATIVES</p>
      </div>

      <div className="bg-black/80 border border-green-900 rounded-lg overflow-hidden shadow-[0_0_30px_rgba(0,255,0,0.15)] backdrop-blur-md">
        <div className="grid grid-cols-12 gap-2 p-4 bg-green-900/30 border-b border-green-800 font-bold text-green-300 text-xs md:text-sm uppercase tracking-wider">
          <div className="col-span-2 text-center">Rank</div>
          <div className="col-span-4 md:col-span-5">Agent Name</div>
          <div className="col-span-3 md:col-span-2 text-center flex items-center justify-center gap-2">
            <Star className="w-4 h-4" /> Score
          </div>
          <div className="col-span-3 md:col-span-3 text-right flex items-center justify-end gap-2">
            <Clock className="w-4 h-4" /> Time
          </div>
        </div>

        <div className="divide-y divide-green-900/50 max-h-[60vh] overflow-y-auto custom-scrollbar">
          {leaderboard.length === 0 ? (
            <div className="p-12 text-center flex flex-col items-center gap-4 text-green-600">
              <AlertTriangle className="w-12 h-12 opacity-50" />
              <div className="italic">NO DATA AVAILABLE. SYSTEM WAITING FOR INPUT...</div>
            </div>
          ) : (
            leaderboard.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`grid grid-cols-12 gap-2 p-4 items-center hover:bg-green-900/20 transition-colors border-l-4 ${
                  index === 0 ? "border-yellow-500 bg-yellow-900/10" : 
                  index === 1 ? "border-gray-400 bg-gray-900/10" : 
                  index === 2 ? "border-orange-600 bg-orange-900/10" : 
                  "border-transparent"
                } ${
                  index < 3 ? "text-white" : "text-green-400"
                }`}
              >
                <div className="col-span-2 text-center font-mono text-xl font-bold">
                  {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`}
                </div>
                <div className="col-span-4 md:col-span-5 font-mono truncate font-medium text-base md:text-lg tracking-wide">
                  {player.name}
                </div>
                <div className="col-span-3 md:col-span-2 text-center font-mono font-bold text-lg">
                  {player.score || 0}
                </div>
                <div className="col-span-3 md:col-span-3 text-right font-mono font-bold text-sm md:text-lg flex flex-col items-end justify-center">
                  {player.status === "finished" ? (
                    formatTime(player.completionTime || 0)
                  ) : (
                    <span className="text-green-600 animate-pulse text-[10px] md:text-sm tracking-tighter md:tracking-normal">
                      ACTIVE (RM {player.currentRoom})
                    </span>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
