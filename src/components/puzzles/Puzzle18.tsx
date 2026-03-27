import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Hash, Unlock } from "lucide-react";

export const Puzzle18 = () => {
  const puzzle = PUZZLES[17]; // ID 18 is index 17
  
  const targetHex = ["43", "4F", "44", "45"];
  const [currentHex, setCurrentHex] = useState(["??", "??", "??", "??"]);
  const [isDecoding, setIsDecoding] = useState(false);
  const [isDecoded, setIsDecoded] = useState(false);

  const startDecode = () => {
    if (isDecoding || isDecoded) return;
    setIsDecoding(true);
    
    let iterations = 0;
    const interval = setInterval(() => {
        iterations++;
        
        setCurrentHex(prev => prev.map((_, idx) => {
            if (iterations > (idx + 1) * 10) return targetHex[idx];
            return Math.floor(Math.random() * 256).toString(16).toUpperCase().padStart(2, '0');
        }));

        if (iterations > 50) {
            clearInterval(interval);
            setIsDecoding(false);
            setIsDecoded(true);
        }
    }, 50);
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[20rem]">
        <Hash className="w-16 h-16 mx-auto mb-4 text-green-500" />
        <h2 className="text-2xl font-black text-green-400 mb-6 tracking-widest border-b border-green-900 pb-2 w-full max-w-sm">
            HEX STREAM PROCESSOR
        </h2>
        
        <div className="bg-green-900/10 p-6 rounded border border-green-500/30 mb-8 font-mono text-3xl md:text-5xl tracking-[0.2em] md:tracking-[0.5em] text-green-300 flex justify-center gap-2 md:gap-4 shadow-inner relative overflow-hidden w-full max-w-sm">
            {currentHex.map((hex, i) => (
                <span key={i} className={`w-16 rounded bg-black/50 py-2 border ${isDecoded ? 'border-green-500 text-green-400 font-bold' : 'border-gray-800 text-gray-500'}`}>
                    {hex}
                </span>
            ))}
            
            {isDecoding && (
                <div className="absolute top-0 left-0 w-full h-full bg-green-500/10 animate-pulse mix-blend-screen pointer-events-none"></div>
            )}
        </div>
        
        {!isDecoded && (
             <button
               onClick={startDecode}
               disabled={isDecoding}
               className="bg-green-900/40 border border-green-500 hover:bg-green-500 hover:text-black transition-colors px-6 py-3 font-bold text-sm tracking-widest flex items-center justify-center gap-2 w-full max-w-sm disabled:opacity-50 disabled:cursor-not-allowed"
             >
               {isDecoding ? 'DECODING...' : 'INITIATE HEX DUMP'} 
               {!isDecoding && <Unlock className="w-4 h-4"/>}
             </button>
        )}
        
        {isDecoded && (
            <div className="text-yellow-500 text-xs font-mono bg-yellow-900/20 px-4 py-2 border border-yellow-500/30 w-full max-w-sm animate-in fade-in slide-in-from-bottom-2">
                HEXIDECIMAL STREAM EXTRACTED. CONVERT TO ASCII.
            </div>
        )}
      </div>
    </PuzzleContainer>
  );
};
