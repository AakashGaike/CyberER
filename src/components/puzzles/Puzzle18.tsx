import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Hash } from "lucide-react";

export const Puzzle18 = () => {
  const puzzle = PUZZLES[17]; // ID 18 is index 17

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        <Hash className="w-16 h-16 mx-auto mb-4 text-green-500 animate-pulse" />
        <h2 className="text-2xl font-black text-green-400 mb-6 tracking-widest glitch-text" data-text="HEX DECODER">
            HEX DECODER
        </h2>
        <div className="bg-green-900/20 p-6 rounded border border-green-500/50 mb-6 font-mono text-3xl tracking-[0.5em] text-green-300 flex justify-center gap-4">
          <span>43</span>
          <span>4F</span>
          <span>44</span>
          <span>45</span>
        </div>
      </div>
    </PuzzleContainer>
  );
};
