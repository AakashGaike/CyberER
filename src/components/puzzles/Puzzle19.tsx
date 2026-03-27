import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { RadioReceiver, Activity } from "lucide-react";

export const Puzzle19 = () => {
  const puzzle = PUZZLES[18]; // Room 19 is index 18
  
  const sequence = [3, 6, 12, 24, null];
  const [activeNodes, setActiveNodes] = useState<number[]>([]);
  const [isActivating, setIsActivating] = useState(false);

  const activateNode = (index: number) => {
    if (isActivating || activeNodes.includes(index) || index > activeNodes.length) return;
    
    setIsActivating(true);
    setTimeout(() => {
        setActiveNodes(prev => [...prev, index]);
        setIsActivating(false);
    }, 800);
  };

  const isComplete = activeNodes.length === sequence.length - 1;

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden flex flex-col justify-center min-h-[25rem]">
        <RadioReceiver className="w-12 h-12 mx-auto mb-4 text-green-500 animate-pulse" />
        <h2 className="text-xl font-black text-green-400 mb-6 tracking-widest border-b border-green-900 pb-2 max-w-sm mx-auto w-full">
            FREQUENCY MULTIPLIER
        </h2>
        
        <div className="text-gray-400 text-xs font-mono mb-8 max-w-sm mx-auto">
            SYNCHRONIZE FREQUENCY NODES IN SEQUENCE TO EXTRAPOLATE THE FINAL BANDWIDTH.
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 mb-6">
          {sequence.map((val, i) => {
              const prevActive = i === 0 || activeNodes.includes(i - 1);
              const isActive = activeNodes.includes(i);
              const isTargetNode = val === null;
              
              const canClick = prevActive && !isActive && !isTargetNode;
              
              return (
                  <div key={i} className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
                      
                      {/* Connector Line */}
                      {i > 0 && (
                          <div className={`w-1 h-6 md:w-8 md:h-1 transition-colors duration-500 ${activeNodes.includes(i-1) ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]' : 'bg-gray-800'}`}></div>
                      )}

                      {/* Node Element */}
                      <div 
                          onClick={() => canClick ? activateNode(i) : null}
                          className={`
                              w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center font-mono text-xl 
                              transition-all duration-300 border-2
                              ${isTargetNode 
                                  ? (isComplete ? 'border-red-500 text-red-500 bg-red-900/20 shadow-[0_0_20px_rgba(239,68,68,0.5)] animate-pulse' : 'border-gray-800 text-gray-800 bg-black') 
                                  : (isActive 
                                      ? 'border-green-400 text-green-300 bg-green-900/40 shadow-[0_0_25px_rgba(34,197,94,0.4)]' 
                                      : (canClick ? 'border-yellow-500 text-yellow-500 cursor-pointer hover:bg-yellow-900/20 animate-bounce' : 'border-gray-800 text-gray-700 bg-black'))
                              }
                          `}
                      >
                          {isTargetNode 
                              ? (isComplete ? "?" : <Activity className="w-5 h-5 opacity-20"/>) 
                              : (isActive ? val : (canClick && isActivating ? <Activity className="w-5 h-5 animate-spin"/> : <span className="opacity-0">0</span>))
                          }
                      </div>
                  </div>
              );
          })}
        </div>
      </div>
    </PuzzleContainer>
  );
};
