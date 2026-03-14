import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Binary } from "lucide-react";

export const Puzzle13 = () => {
  const puzzle = PUZZLES[12]; // ID 13 is index 12

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        <Binary className="w-16 h-16 mx-auto mb-4 text-green-500 animate-pulse" />
        <h2 className="text-3xl font-black text-green-400 mb-8 tracking-widest glitch-text" data-text="INTERCEPTED TRANSMISSION">
            INTERCEPTED TRANSMISSION
        </h2>
        <div className="bg-green-900/20 p-6 rounded border border-green-500/50 mb-6 font-mono text-2xl tracking-widest text-green-300 break-words flex flex-col gap-4">
          <span>01001000</span>
          <span>01000001</span>
          <span>01000011</span>
          <span>01001011</span>
        </div>
      </div>
    </PuzzleContainer>
  );
};
