import { useState, useEffect } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { motion } from "framer-motion";

export const Puzzle2 = () => {
  const puzzle = PUZZLES[1];
  const [phase, setPhase] = useState<"scanning" | "calibrated" | "decrypted">("scanning");
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    if (phase === "scanning") {
      const interval = setInterval(() => {
        setScanProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            setPhase("calibrated");
            return 100;
          }
          return p + Math.floor(Math.random() * 15) + 5;
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [phase]);

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/50 p-6 border border-green-900 rounded font-mono text-sm text-green-400 flex flex-col items-center justify-center space-y-6 relative overflow-hidden h-64">
        
        {phase === "scanning" && (
          <div className="text-center w-full">
            <div className="text-green-500 mb-4 animate-pulse">INTERCEPTING RAW PACKETS...</div>
            <div className="text-xs text-green-700 font-mono break-all mb-4 opacity-50 h-16 overflow-hidden">
              01100111 01100001 01110010 01100010 01100001 01100111 01100101
              4B 48 4F 4F 52 20 5A 52 55 4F 47 00 FF A2 B4 C1 D2 01101111 00110101
              QWE ASD ZXC KHOOR ZRUOG 01101100 01101111
            </div>
            <div className="w-full bg-green-900/30 h-2 rounded overflow-hidden">
              <div className="bg-green-500 h-full transition-all duration-300" style={{ width: `${scanProgress}%` }}></div>
            </div>
            <div className="mt-2 text-xs text-green-600">{Math.min(scanProgress, 100)}%</div>
          </div>
        )}

        {phase !== "scanning" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center w-full">
            <div className="w-full border-b border-green-900 pb-2 mb-2 text-green-600 font-bold text-center">INTERCEPTED_SIGNAL_BUFFER</div>
            
            <div className="text-3xl md:text-5xl tracking-widest font-bold text-green-500 animate-pulse glitch-text my-6" data-text="KHOOR ZRUOG">
              KHOOR ZRUOG
            </div>
            
            {phase === "calibrated" && (
              <div className="flex flex-col items-center gap-4 w-full">
                <div className="text-yellow-500 text-xs text-center border border-yellow-500/30 p-2 bg-yellow-900/10 w-full max-w-sm">
                  WARNING: NON-STANDARD ENCODING DETECTED.<br/>
                  ANALYSIS REQUIRED.
                </div>
                <button 
                  onClick={() => setPhase("decrypted")}
                  className="px-6 py-2 bg-green-900/50 hover:bg-green-600 hover:text-black border border-green-500 transition-all font-bold tracking-wider"
                >
                  RUN HEURISTIC ANALYSIS
                </button>
              </div>
            )}

            {phase === "decrypted" && (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full bg-green-900/20 p-4 rounded text-xs text-green-300 font-mono text-center border border-green-500/50">
                <p className="text-green-400 font-bold mb-2">HEURISTIC MATCH FOUND</p>
                <p>ENCRYPTION TYPE: CAESAR CIPHER</p>
                <p>SHIFT VECTOR DETECTED: <span className="text-yellow-400 font-bold text-lg">+3</span></p>
                <p className="mt-4 text-green-600 border-t border-green-900/50 pt-2">HINT: A -&gt; D, B -&gt; E. Decrypt the signal manually to proceed.</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </PuzzleContainer>
  );
};
