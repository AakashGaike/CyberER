import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";

export const Puzzle7 = () => {
  const puzzle = PUZZLES[6];

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/50 p-4 border border-green-900 rounded font-mono text-sm text-green-400 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
        <div className="mb-2 text-green-600 font-bold border-b border-green-900 pb-1">PACKET_CAPTURE.PCAP</div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 text-center mt-4">
          <div className="p-2 border border-green-500/30 rounded bg-green-900/20 animate-pulse">66</div>
          <div className="p-2 border border-green-500/30 rounded bg-green-900/20 animate-pulse delay-75">82</div>
          <div className="p-2 border border-green-500/30 rounded bg-green-900/20 animate-pulse delay-150">69</div>
          <div className="p-2 border border-green-500/30 rounded bg-green-900/20 animate-pulse delay-200">65</div>
          <div className="p-2 border border-green-500/30 rounded bg-green-900/20 animate-pulse delay-300">67</div>
          <div className="p-2 border border-green-500/30 rounded bg-green-900/20 animate-pulse delay-500">72</div>
        </div>
      </div>
    </PuzzleContainer>
  );
};
