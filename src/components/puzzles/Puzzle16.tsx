import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Grid, Cpu, AlertTriangle } from "lucide-react";

export const Puzzle16 = () => {
  const puzzle = PUZZLES[15]; // ID 16 is index 15
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 2500);
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden flex flex-col items-center min-h-[24rem]">
        <Grid className={`w-12 h-12 mx-auto mb-2 ${analyzing ? "text-yellow-500 animate-spin" : "text-green-500 animate-pulse"}`} />
        <h2 className="text-xl font-black text-green-400 mb-6 tracking-widest border-b border-green-900 pb-2">
            RAM CLUSTER DIAGNOSTIC
        </h2>

        {!analyzed ? (
          <div className="flex-1 flex flex-col items-center justify-center w-full max-w-sm">
             <div className="bg-gray-900/50 p-6 border border-gray-700/50 rounded flex flex-col gap-4 w-full h-48 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-30 text-xs font-mono tracking-widest bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
                
                {analyzing ? (
                  <div className="z-10 flex flex-col items-center justify-center h-full text-yellow-500 font-mono">
                    <Cpu className="w-8 h-8 mb-2 animate-ping" />
                    DEFRAGMENTING MEMORY BLOCKS...
                  </div>
                ) : (
                  <div className="z-10 flex flex-col items-center justify-center h-full">
                    <AlertTriangle className="w-8 h-8 text-red-500 mb-2"/>
                    <span className="text-red-400 font-bold mb-4 font-mono text-sm">MEMORY CORRUPTION DETECTED</span>
                    <button 
                      onClick={handleAnalyze}
                      className="bg-green-900/40 border border-green-500 text-green-400 px-4 py-2 hover:bg-green-600 hover:text-black font-bold tracking-widest transition-all"
                    >
                      INITIATE ANALYSIS
                    </button>
                  </div>
                )}
             </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center w-full animate-in fade-in slide-in-from-bottom-4">
            <div className="text-sm font-mono text-yellow-500 mb-4 bg-yellow-900/20 px-4 py-2 border border-yellow-500/30">
              INTEGRITY RULE: ROWS, COLUMNS, & DIAGONALS MUST EQUAL THE SAME SUM (15)
            </div>
            
            <div className="grid grid-cols-3 gap-2 w-48 mx-auto mb-6">
              <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold transition-all hover:bg-green-500 hover:text-black">8</div>
              <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold transition-all hover:bg-green-500 hover:text-black">1</div>
              <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold transition-all hover:bg-green-500 hover:text-black">6</div>
              <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold transition-all hover:bg-green-500 hover:text-black">3</div>
              <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold transition-all hover:bg-green-500 hover:text-black">5</div>
              <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold transition-all hover:bg-green-500 hover:text-black">7</div>
              <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold transition-all hover:bg-green-500 hover:text-black">4</div>
              <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold transition-all hover:bg-green-500 hover:text-black">9</div>
              <div className="bg-red-900/40 p-4 border border-red-500/50 rounded font-mono text-red-500 text-2xl font-bold shadow-[inset_0_0_15px_rgba(239,68,68,0.3)] animate-pulse">?</div>
            </div>
          </div>
        )}
      </div>
    </PuzzleContainer>
  );
};
