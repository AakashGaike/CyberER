import { useState, useEffect } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Hash, Disc, AlertOctagon } from "lucide-react";

export const Puzzle11 = () => {
  const puzzle = PUZZLES[10];
  const targetHash = "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8";
  
  const [attackState, setAttackState] = useState<"idle" | "running" | "crashed">("idle");
  const [currentHashIndex, setCurrentHashIndex] = useState(0);

  const fakeHashes = Array.from({ length: 50 }, () => {
    let result = "";
    const chars = "abcdef0123456789";
    for (let i = 0; i < 64; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  });

  useEffect(() => {
    if (attackState === "running") {
        const interval = setInterval(() => {
            setCurrentHashIndex(prev => {
                if (prev >= fakeHashes.length - 1) {
                    clearInterval(interval);
                    setAttackState("crashed");
                    return prev;
                }
                return prev + 1;
            });
        }, 50);
        return () => clearInterval(interval);
    }
  }, [attackState]);

  const startAttack = () => {
    setAttackState("running");
    setCurrentHashIndex(0);
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border border-green-900 rounded font-mono text-sm text-green-400 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] min-h-[22rem] flex flex-col">
        <div className="mb-4 flex items-center justify-between border-b border-green-900 pb-2">
            <div className="flex items-center gap-2 text-green-500">
                <Hash className="w-5 h-5" />
                <span className="font-bold">HASH_CRACKER_V2.0</span>
            </div>
            {attackState === "idle" && (
                <button 
                  onClick={startAttack}
                  className="bg-green-900/40 border border-green-500 hover:bg-green-500 hover:text-black transition-colors px-3 py-1 font-bold text-xs flex items-center gap-2"
                >
                  <Disc className="w-4 h-4"/> LOAD RAINBOW TABLE
                </button>
            )}
        </div>

        <div className="space-y-4 flex-1 flex flex-col">
            <div className="bg-black p-3 rounded border border-green-900/50">
                <div className="text-xs text-gray-500 mb-1">TARGET HASH (SHA-256)</div>
                <div className="text-green-500 break-all font-bold tracking-widest text-center py-2 relative">
                    {targetHash}
                </div>
            </div>

            <div className="flex-1 border border-green-900/30 bg-black/50 p-4 relative overflow-hidden flex flex-col justify-end">
                {attackState === "idle" && (
                     <div className="absolute inset-0 flex items-center justify-center text-green-900 animate-pulse">
                        AWAITING DICTIONARY ATTACK PROTOCOL
                     </div>
                )}
                
                {attackState === "running" && (
                    <div className="space-y-1">
                        <div className="text-green-500 mb-2 font-bold animate-pulse">BRUTE FORCING IN PROGRESS...</div>
                        <div className="text-xs text-gray-400 break-all opacity-30">{fakeHashes[Math.max(0, currentHashIndex - 2)]}</div>
                        <div className="text-xs text-green-600 break-all opacity-60">{fakeHashes[Math.max(0, currentHashIndex - 1)]}</div>
                        <div className="text-sm text-green-400 break-all font-bold bg-green-900/20">{fakeHashes[currentHashIndex]}</div>
                    </div>
                )}

                {attackState === "crashed" && (
                    <div className="absolute inset-0 bg-red-900/20 flex flex-col items-center justify-center border border-red-500/50 p-4 text-center">
                        <AlertOctagon className="w-12 h-12 text-red-500 mb-2 animate-bounce" />
                        <h3 className="text-red-400 font-bold text-lg mb-2">RAINBOW TABLE EXHAUSTED</h3>
                        <p className="text-red-300 text-xs mb-4">No exact match found in top 1M common passwords. Target hash uses a basic literal dictionary word not in the standard list.</p>
                        <div className="bg-black p-2 border-l-2 border-yellow-500 text-yellow-500 text-xs text-left w-full">
                            HINT: Think of the most literal, obvious 8-letter dictionary word used as a security token.
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </PuzzleContainer>
  );
};
