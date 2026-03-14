import { useState, useEffect, useCallback } from "react";
import { useGame } from "../context/GameContext";
import { Puzzle1 } from "../components/puzzles/Puzzle1";
import { Puzzle2 } from "../components/puzzles/Puzzle2";
import { Puzzle3 } from "../components/puzzles/Puzzle3";
import { Puzzle4 } from "../components/puzzles/Puzzle4";
import { FinalVault } from "../components/puzzles/FinalVault"; // This is Puzzle 5
import { Puzzle6 } from "../components/puzzles/Puzzle6";
import { Puzzle7 } from "../components/puzzles/Puzzle7";
import { Puzzle8 } from "../components/puzzles/Puzzle8";
import { Puzzle9 } from "../components/puzzles/Puzzle9";
import { Puzzle10 } from "../components/puzzles/Puzzle10";
import { Puzzle11 } from "../components/puzzles/Puzzle11";
import { Puzzle12 } from "../components/puzzles/Puzzle12";
import { Puzzle13 } from "../components/puzzles/Puzzle13";
import { Puzzle14 } from "../components/puzzles/Puzzle14";
import { Puzzle15 } from "../components/puzzles/Puzzle15";
import { Puzzle16 } from "../components/puzzles/Puzzle16";
import { Puzzle17 } from "../components/puzzles/Puzzle17";
import { Puzzle18 } from "../components/puzzles/Puzzle18";
import { Puzzle19 } from "../components/puzzles/Puzzle19";
import { Puzzle20 } from "../components/puzzles/Puzzle20";
import { StoryTransition } from "../components/StoryTransition";
import { Leaderboard } from "./Leaderboard";
import { motion } from "framer-motion";
import { CheckCircle, Clock } from "lucide-react";

export const Game = () => {
  const { currentRoom, player, timer, score, penalty, logout } = useGame();
  const [showStory, setShowStory] = useState(true);
  const [lastRoom, setLastRoom] = useState(0);

  useEffect(() => {
    if (currentRoom > lastRoom) {
      setShowStory(true);
      setLastRoom(currentRoom);
    }
  }, [currentRoom, lastRoom]);

  const handleStoryComplete = useCallback(() => {
    setShowStory(false);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (showStory && currentRoom <= 20) {
    return <StoryTransition room={currentRoom} onComplete={handleStoryComplete} />;
  }

  if (currentRoom === 21) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 text-center space-y-8 min-h-screen p-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <CheckCircle className="w-32 h-32 text-green-500 mx-auto animate-pulse shadow-[0_0_50px_#22c55e]" />
        </motion.div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-green-400 glitch-text" data-text="SYSTEM RESTORED">
          SYSTEM RESTORED
        </h1>
        
        <div className="bg-green-900/20 p-8 rounded-lg border border-green-500/50 max-w-md mx-auto shadow-[0_0_30px_rgba(34,197,94,0.2)]">
          <p className="text-xl text-green-300 mb-4">
            Mission Accomplished, Agent <span className="font-bold text-white">{player?.name}</span>.
          </p>
          <div className="space-y-2 text-lg text-green-400 font-mono mb-6">
            <p>Score: <span className="font-bold text-white">{score}</span></p>
            <p>Completion Time: <span className="font-bold">{Math.floor(timer / 60)}m {timer % 60}s</span></p>
            <p className="text-red-400">Penalty: {penalty}</p>
          </div>
          <p className="text-sm text-green-600 mb-6 italic">
            "Specter has been neutralized. Good work."
          </p>
          
          <button 
              onClick={logout}
              className="bg-green-600 hover:bg-green-500 text-black font-bold py-3 px-6 rounded shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-all"
          >
              NEW MISSION
          </button>
        </div>

        <div className="w-full max-w-4xl mt-8">
          <Leaderboard />
        </div>

        <div className="text-green-800 text-xs animate-pulse pb-8">
          UPLOADING TO GLOBAL DATABASE...
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col justify-center py-4 md:py-8 relative">
      {/* HUD Timer */}
      <div className="absolute top-0 right-0 p-4 z-50">
          <div className="flex items-center gap-2 font-mono text-xl font-bold px-4 py-2 rounded border bg-black/50 border-green-500 text-green-400">
              <Clock className="w-5 h-5" />
              {formatTime(timer)}
          </div>
      </div>

      <motion.div
        key={currentRoom}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        {currentRoom === 1 && <Puzzle1 />}
        {currentRoom === 2 && <Puzzle2 />}
        {currentRoom === 3 && <Puzzle3 />}
        {currentRoom === 4 && <Puzzle4 />}
        {currentRoom === 5 && <FinalVault />}
        {currentRoom === 6 && <Puzzle6 />}
        {currentRoom === 7 && <Puzzle7 />}
        {currentRoom === 8 && <Puzzle8 />}
        {currentRoom === 9 && <Puzzle9 />}
        {currentRoom === 10 && <Puzzle10 />}
        {currentRoom === 11 && <Puzzle11 />}
        {currentRoom === 12 && <Puzzle12 />}
        {currentRoom === 13 && <Puzzle13 />}
        {currentRoom === 14 && <Puzzle14 />}
        {currentRoom === 15 && <Puzzle15 />}
        {currentRoom === 16 && <Puzzle16 />}
        {currentRoom === 17 && <Puzzle17 />}
        {currentRoom === 18 && <Puzzle18 />}
        {currentRoom === 19 && <Puzzle19 />}
        {currentRoom === 20 && <Puzzle20 />}
      </motion.div>
    </div>
  );
};
