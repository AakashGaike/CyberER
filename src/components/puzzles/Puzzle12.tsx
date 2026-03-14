import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { AudioWaveform } from "lucide-react";

export const Puzzle12 = () => {
  const puzzle = PUZZLES[11]; // Room 12 is index 11
  
  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        <AudioWaveform className="w-16 h-16 mx-auto mb-4 text-green-500 animate-pulse" />
        <h2 className="text-2xl font-black text-green-400 mb-6 tracking-widest glitch-text" data-text="INTERCEPTED SIGNAL">
            INTERCEPTED SIGNAL
        </h2>
        <div className="bg-green-900/20 p-6 rounded border border-green-500/50 mb-6 font-mono text-xl md:text-3xl tracking-widest text-green-300 break-words">
          ZHOFRPH WR WKH V\VWHP
        </div>
        <div className="text-[10px] text-green-600 mt-2 font-mono uppercase text-right">
          CIPHER TYPE: CAESAR (+3)
        </div>
      </div>
    </PuzzleContainer>
  );
};
