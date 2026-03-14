import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { ShieldAlert, AlertTriangle, EyeOff, Lock, CheckCircle } from "lucide-react";
import { useGame } from "../../context/GameContext";
import { motion, AnimatePresence } from "framer-motion";

export const Puzzle20 = () => {
  const puzzle = PUZZLES[19]; // Room 20 is index 19
  const { submitAnswer, playSound } = useGame();
  
  const [unlockPhrase, setUnlockPhrase] = useState("");
  
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [unlockSuccess, setUnlockSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleUnlock = async () => {
    if (!unlockPhrase.trim()) {
      setError("SYSTEM RESTORE PHRASE REQUIRED");
      return;
    }

    setIsUnlocking(true);
    setError("");
    playSound("click");

    const finalCode = unlockPhrase.trim();
    
    // Extra long wait for dramatic final vault effect
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const success = await submitAnswer(finalCode);
    
    if (success) {
      setUnlockSuccess(true);
      playSound("success");
    } else {
      setError("CRITICAL FAILURE. OVERRIDE REJECTED.");
      setIsUnlocking(false);
    }
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        
        <AnimatePresence>
          {unlockSuccess && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-50 bg-green-500 flex flex-col items-center justify-center text-black"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
              >
                <CheckCircle className="w-32 h-32 mb-4" />
              </motion.div>
              <h1 className="text-4xl md:text-6xl font-black tracking-widest mb-2 animate-pulse">SYSTEM SECURED</h1>
              <p className="font-mono font-bold text-xl">THREAT ELIMINATED</p>
            </motion.div>
          )}
        </AnimatePresence>

        <ShieldAlert className={`w-16 h-16 mx-auto mb-4 ${isUnlocking ? 'text-red-500 animate-spin' : 'text-green-500 animate-pulse'}`} />
        
        <h2 className="text-3xl font-black text-green-400 mb-8 tracking-widest glitch-text" data-text="MASTER LOCK">
            MASTER LOCK
        </h2>

        <div className="flex flex-col gap-4 mb-8 max-w-lg mx-auto bg-green-900/10 p-6 rounded border border-green-500/30">
            <h3 className="text-red-500 font-black tracking-widest border-b border-red-900/50 pb-2 mb-4 flex items-center justify-center gap-2">
                <AlertTriangle className="w-5 h-5" /> RECONSTRUCT PHRASE
            </h3>
            
            <div className="flex items-start gap-3 bg-black/50 p-3 rounded">
                <EyeOff className="w-5 h-5 text-green-600 mt-1 shrink-0" />
                <div className="text-left font-mono">
                    <div className="text-[10px] text-green-800 font-bold mb-1">CLUE 1</div>
                    <div className="text-sm text-green-400">"Specter fears one thing."</div>
                </div>
            </div>
            
            <div className="flex items-start gap-3 bg-black/50 p-3 rounded">
                <Lock className="w-5 h-5 text-green-600 mt-1 shrink-0" />
                <div className="text-left font-mono">
                    <div className="text-[10px] text-green-800 font-bold mb-1">CLUE 2</div>
                    <div className="text-sm text-green-400">"The firewall message earlier said: GUARD MODE ACTIVE."</div>
                </div>
            </div>

            <div className="flex items-start gap-3 bg-black/50 p-3 rounded">
                <ShieldAlert className="w-5 h-5 text-green-600 mt-1 shrink-0" />
                <div className="text-left font-mono">
                    <div className="text-[10px] text-green-800 font-bold mb-1">CLUE 3</div>
                    <div className="text-sm text-green-400">"The protocol protecting the system shares the same name."</div>
                </div>
            </div>
        </div>

        <div className="mb-6 max-w-lg mx-auto">
            <input 
              type="text" 
              value={unlockPhrase} 
              onChange={(e) => setUnlockPhrase(e.target.value.toUpperCase())}
              className="w-full bg-black border-2 border-green-700 text-green-400 text-center font-mono py-4 text-xl tracking-widest focus:outline-none focus:border-green-400 placeholder:text-green-900"
              placeholder="ENTER SYSTEM RESTORE PHRASE"
              disabled={isUnlocking || unlockSuccess}
            />
        </div>

        {error && (
          <div className="text-red-500 font-bold mb-4 animate-pulse">
            {error}
          </div>
        )}

        <button
          onClick={handleUnlock}
          disabled={isUnlocking || unlockSuccess}
          className={`w-full py-4 font-black text-xl tracking-widest transition-all duration-300 ${
            isUnlocking 
              ? 'bg-red-800 text-white cursor-wait animate-pulse' 
              : 'bg-green-600 hover:bg-green-500 text-black hover:shadow-[0_0_30px_rgba(34,197,94,0.6)]'
          }`}
        >
          {isUnlocking ? 'EXECUTING RESTORE...' : 'VERIFY PHRASE'}
        </button>
      </div>
      
      {/* Hide the default form */}
      <style>{`
        form { display: none !important; }
      `}</style>
    </PuzzleContainer>
  );
};
