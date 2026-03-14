import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Grid } from "lucide-react";

export const Puzzle16 = () => {
  const puzzle = PUZZLES[15]; // ID 16 is index 15

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        <Grid className="w-16 h-16 mx-auto mb-4 text-green-500 animate-pulse" />
        <h2 className="text-2xl font-black text-green-400 mb-6 tracking-widest glitch-text" data-text="MAGIC SQUARE ALGORITHM">
            MAGIC SQUARE ALGORITHM
        </h2>
        <div className="grid grid-cols-3 gap-2 w-48 mx-auto mb-6">
          <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold">8</div>
          <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold">1</div>
          <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold">6</div>
          <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold">3</div>
          <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold">5</div>
          <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold">7</div>
          <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold">4</div>
          <div className="bg-green-900/40 p-4 border border-green-500/50 rounded font-mono text-green-300 text-2xl font-bold">9</div>
          <div className="bg-red-900/40 p-4 border border-red-500/50 rounded font-mono text-red-500 text-2xl font-bold animate-pulse">?</div>
        </div>
      </div>
    </PuzzleContainer>
  );
};
