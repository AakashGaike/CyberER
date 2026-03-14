import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Search } from "lucide-react";

export const Puzzle17 = () => {
  const puzzle = PUZZLES[16]; // ID 17 is index 16

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        <Search className="w-16 h-16 mx-auto mb-4 text-green-500 animate-pulse" />
        <h2 className="text-2xl font-black text-green-400 mb-6 tracking-widest glitch-text" data-text="PORT SCAN RESULTS">
            PORT SCAN RESULTS
        </h2>
        <div className="bg-green-900/10 p-4 border border-green-500/30 rounded font-mono text-left max-w-sm mx-auto">
          <p className="text-green-500 mb-2"># nmap -sV target.specter.net</p>
          <ul className="text-green-300 space-y-2">
            <li><span className="text-yellow-400">22/tcp</span>  open  ssh</li>
            <li><span className="text-yellow-400">25/tcp</span>  open  smtp</li>
            <li><span className="text-yellow-400">80/tcp</span>  open  http</li>
            <li><span className="text-yellow-400">443/tcp</span> open  ssl/http</li>
          </ul>
        </div>
      </div>
    </PuzzleContainer>
  );
};
