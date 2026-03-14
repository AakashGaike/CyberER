import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { CopySlash } from "lucide-react";

export const Puzzle19 = () => {
  const puzzle = PUZZLES[18]; // Room 19 is index 18
  
  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        <CopySlash className="w-16 h-16 mx-auto mb-4 text-green-500 animate-pulse" />
        <h2 className="text-2xl font-black text-green-400 mb-6 tracking-widest glitch-text" data-text="HIDDEN SEQUENCE">
            HIDDEN SEQUENCE
        </h2>
        
        <div className="flex flex-col items-center justify-center gap-4 mb-6">
          <div className="bg-green-900/10 p-4 border border-green-500/30 rounded-full w-20 h-20 flex items-center justify-center font-mono text-xl text-green-300 shadow-[inset_0_0_15px_rgba(34,197,94,0.2)]">3</div>
          <div className="w-1 h-6 bg-green-500/50"></div>
          <div className="bg-green-900/10 p-4 border border-green-500/30 rounded-full w-20 h-20 flex items-center justify-center font-mono text-xl text-green-300 shadow-[inset_0_0_15px_rgba(34,197,94,0.2)]">6</div>
          <div className="w-1 h-6 bg-green-500/50"></div>
          <div className="bg-green-900/10 p-4 border border-green-500/30 rounded-full w-20 h-20 flex items-center justify-center font-mono text-xl text-green-300 shadow-[inset_0_0_15px_rgba(34,197,94,0.2)]">12</div>
          <div className="w-1 h-6 bg-green-500/50"></div>
          <div className="bg-green-900/10 p-4 border border-green-500/30 rounded-full w-20 h-20 flex items-center justify-center font-mono text-xl text-green-300 shadow-[inset_0_0_15px_rgba(34,197,94,0.2)]">24</div>
          <div className="w-1 h-6 bg-green-500/50 animate-pulse"></div>
          <div className="bg-red-900/10 p-4 border border-red-500/50 rounded-full w-20 h-20 flex items-center justify-center font-mono text-2xl font-bold text-red-500 shadow-[inset_0_0_15px_rgba(239,68,68,0.2)] animate-pulse">?</div>
        </div>
      </div>
    </PuzzleContainer>
  );
};
