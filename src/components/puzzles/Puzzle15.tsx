import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Key } from "lucide-react";

export const Puzzle15 = () => {
  const puzzle = PUZZLES[14]; // ID 15 is index 14

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        <Key className="w-16 h-16 mx-auto mb-4 text-green-500 animate-pulse" />
        <h2 className="text-2xl font-black text-green-400 mb-6 tracking-widest glitch-text" data-text="PASSWORD PATTERN DETECTED">
            PASSWORD PATTERN DETECTED
        </h2>
        <div className="bg-green-900/20 p-6 rounded border border-green-500/50 mb-6 font-mono text-2xl tracking-widest text-green-300 flex flex-col gap-2">
          <span>alpha1</span>
          <span>alpha3</span>
          <span>alpha5</span>
          <span>alpha7</span>
          <span className="text-red-500 animate-pulse">alpha?</span>
        </div>
      </div>
    </PuzzleContainer>
  );
};
