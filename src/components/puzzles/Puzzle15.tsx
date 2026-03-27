import { useState, useEffect } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Key, RefreshCw, Zap } from "lucide-react";


export const Puzzle15 = () => {
  const puzzle = PUZZLES[14]; // ID 15 is index 14
  
  const [stabilization, setStabilization] = useState<number>(0);
  const [isStabilizing, setIsStabilizing] = useState(false);
  const isStable = stabilization >= 100;

  useEffect(() => {
    if (isStable) {
        const timeout = setTimeout(() => {
            setStabilization(0);
        }, 3000);
        return () => clearTimeout(timeout);
    }
  }, [isStable]);

  const handleStabilize = () => {
    if (isStabilizing || isStable) return;
    setIsStabilizing(true);
    let current = stabilization;
    const interval = setInterval(() => {
        current += 20;
        setStabilization(Math.min(current, 100));
        if (current >= 100) {
            clearInterval(interval);
            setIsStabilizing(false);
        }
    }, 200);
  };

  const pattern = [
      { text: "alpha1", noise: "zXq9P!" },
      { text: "alpha3", noise: "kL5#mN" },
      { text: "alpha5", noise: "vB@w8x" },
      { text: "alpha7", noise: "tY&2cA" },
      { text: "alpha?", noise: "rD$1fG", isTarget: true }
  ];

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden flex flex-col justify-center min-h-[22rem]">
        {!isStable && (
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-screen pointer-events-none"></div>
        )}
        
        <div className="flex justify-between items-center mb-6 z-10">
            <div className="flex items-center gap-2 text-green-500 font-bold border-b border-green-900 pb-1">
                <Key className="w-5 h-5"/> ASYNC_PATTERN_BUFFER
            </div>
            
            <button 
                onClick={handleStabilize}
                disabled={isStabilizing || isStable}
                className="flex items-center gap-2 bg-green-900/40 border border-green-500 hover:bg-green-600 hover:text-black transition-colors px-3 py-1 font-bold text-xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isStabilizing ? <RefreshCw className="w-4 h-4 animate-spin"/> : <Zap className="w-4 h-4"/>}
                {isStabilizing ? 'STABILIZING...' : 'STABILIZE OUTPUT'}
            </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-4 z-10 w-full max-w-sm mx-auto">
            {isStable && (
                 <div className="text-yellow-500 text-xs font-mono animate-pulse bg-yellow-900/20 px-4 py-1 border border-yellow-500/50 mb-2 w-full">
                     SYSTEM STABLE FOR 3 SECONDS
                 </div>
            )}
            
            {!isStable && !isStabilizing && (
                <div className="text-red-500 text-xs font-mono animate-pulse mb-2">
                     CRITICAL FRAGMENTATION. PATTERN OBSCURED.
                 </div>
            )}

            <div className="bg-green-900/10 p-4 rounded border border-green-500/30 font-mono text-xl tracking-widest flex flex-col gap-3 w-full shadow-inner relative overflow-hidden">
              {pattern.map((item, index) => (
                  <div key={index} className="flex justify-center items-center h-8">
                      {isStable ? (
                          <span className={item.isTarget ? "text-red-400 font-bold animate-pulse drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]" : "text-green-300 font-bold"}>
                              {item.text}
                          </span>
                      ) : (
                          <span className="text-gray-600 blur-[1px] select-none font-black italic tracking-tighter">
                              {item.noise.split('').map((char, i) => (
                                  <span key={i} className="" style={{opacity: Math.random() * 0.5 + 0.1}}>{char}</span>
                              ))}
                          </span>
                      )}
                  </div>
              ))}
              
              {!isStable && (
                 <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-900/20 to-transparent h-[200%] animate-scan mix-blend-overlay"></div>
              )}
            </div>
            
            <div className="w-full bg-green-900/30 h-1 mt-2">
                <div className="bg-green-500 h-full transition-all duration-200" style={{ width: `${stabilization}%` }}></div>
            </div>
        </div>
      </div>
    </PuzzleContainer>
  );
};
