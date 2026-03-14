import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Hash, Play } from "lucide-react";

export const Puzzle11 = () => {
  const puzzle = PUZZLES[10];
  const targetHash = "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8";
  
  const candidates = [
    "123456",
    "password",
    "qwerty",
    "admin",
    "letmein",
    "iloveyou"
  ];

  const [hashedValues, setHashedValues] = useState<Record<string, string>>({});

  // Simple mock SHA-256 for visual effect (only 'password' matches the target)
  const mockHash = (str: string) => {
    if (str === "password") return targetHash;
    // Generate a random-looking hash for others
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = (hash << 5) - hash + str.charCodeAt(i);
        hash = hash & hash;
    }
    const hex = Math.abs(hash).toString(16).padStart(8, '0');
    return hex + hex + hex + hex + hex + hex + hex + hex; // 64 chars
  };

  const handleHash = (candidate: string) => {
    setHashedValues(prev => ({
        ...prev,
        [candidate]: "CALCULATING..."
    }));
    
    setTimeout(() => {
        setHashedValues(prev => ({
            ...prev,
            [candidate]: mockHash(candidate)
        }));
    }, 800);
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border border-green-900 rounded font-mono text-sm text-green-400 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
        <div className="mb-4 flex items-center gap-2 text-green-500 border-b border-green-900 pb-2">
            <Hash className="w-5 h-5" />
            <span className="font-bold">HASH_CRACKER_V2.0</span>
        </div>

        <div className="space-y-4">
            <div className="bg-black p-3 rounded border border-green-900/50">
                <div className="text-xs text-gray-500 mb-1">TARGET HASH (SHA-256)</div>
                <div className="text-green-500 break-all font-bold">
                    {targetHash}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {candidates.map(candidate => (
                    <div key={candidate} className="p-2 border border-gray-800 rounded text-gray-400 flex flex-col gap-2">
                        <div className="flex justify-between items-center">
                            <span>Candidate: <span className="text-white">{candidate}</span></span>
                            <button 
                                onClick={() => handleHash(candidate)}
                                className="bg-green-900/40 hover:bg-green-900/80 text-green-400 p-1 rounded flex items-center gap-1 transition-colors"
                            >
                                <Play className="w-3 h-3" /> HASH
                            </button>
                        </div>
                        {hashedValues[candidate] && (
                            <div className={`break-all text-[10px] ${hashedValues[candidate] === targetHash ? 'text-green-400 font-bold' : 'text-red-400'}`}>
                                {hashedValues[candidate]}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
      </div>
    </PuzzleContainer>
  );
};
