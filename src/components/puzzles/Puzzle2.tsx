import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";

export const Puzzle2 = () => {
  const puzzle = PUZZLES[1];

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/50 p-6 border border-green-900 rounded font-mono text-sm text-green-400 flex flex-col items-center justify-center space-y-6">
        <div className="w-full border-b border-green-900 pb-2 mb-2 text-green-600 font-bold">INTERCEPTED_SIGNAL_BUFFER</div>
        
        <div className="text-3xl md:text-5xl tracking-widest font-bold text-green-500 animate-pulse glitch-text" data-text="KHOOR ZRUOG">
          KHOOR ZRUOG
        </div>
        
        <div className="w-full bg-green-900/20 p-3 rounded text-xs text-green-300 font-mono text-center">
          <p>ENCRYPTION DETECTED: CAESAR CIPHER</p>
          <p>SHIFT VECTOR: +3</p>
          <p className="mt-2 text-green-600">HINT: A -&gt; D, B -&gt; E</p>
        </div>
      </div>
    </PuzzleContainer>
  );
};
