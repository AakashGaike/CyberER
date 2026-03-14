import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { ServerCrash } from "lucide-react";

export const Puzzle14 = () => {
  const puzzle = PUZZLES[13]; // Room 14 is index 13

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        <ServerCrash className="w-16 h-16 mx-auto mb-4 text-green-500 animate-pulse" />
        <h2 className="text-2xl font-black text-green-400 mb-6 tracking-widest glitch-text" data-text="SERVER DIAGNOSTIC">
            SERVER DIAGNOSTIC
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 max-w-2xl mx-auto">
          <div className="bg-green-900/10 p-4 border border-green-500/30 rounded flex flex-col justify-between">
            <h3 className="text-green-500 font-bold border-b border-green-800 pb-2 mb-2">SERVER A</h3>
            <div className="text-gray-300 font-mono text-sm text-left space-y-1">
              <p><span className="text-green-600">OS:</span> Linux</p>
              <p><span className="text-green-600">SSH:</span> <span className="text-red-500">CLOSED</span></p>
              <p><span className="text-green-600">HTTP:</span> OPEN</p>
            </div>
          </div>
          <div className="bg-green-900/10 p-4 border border-green-500/30 rounded flex flex-col justify-between">
            <h3 className="text-green-500 font-bold border-b border-green-800 pb-2 mb-2">SERVER B</h3>
            <div className="text-gray-300 font-mono text-sm text-left space-y-1">
              <p><span className="text-green-600">OS:</span> Windows</p>
              <p><span className="text-green-600">SSH:</span> <span className="text-yellow-500">OPEN</span></p>
              <p><span className="text-green-600">RDP:</span> OPEN</p>
            </div>
          </div>
          <div className="bg-green-900/10 p-4 border border-green-500/30 rounded flex flex-col justify-between shadow-[0_0_15px_rgba(239,68,68,0.1)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-8 h-8 bg-red-500/20 rotate-45 transform translate-x-4 -translate-y-4"></div>
            <h3 className="text-green-500 font-bold border-b border-green-800 pb-2 mb-2">SERVER C</h3>
            <div className="text-gray-300 font-mono text-sm text-left space-y-1">
              <p><span className="text-green-600">OS:</span> Linux</p>
              <p><span className="text-green-600">SSH:</span> <span className="text-yellow-500 animate-pulse">OPEN</span></p>
              <p><span className="text-green-600">FTP:</span> CLOSED</p>
            </div>
          </div>
        </div>
      </div>
    </PuzzleContainer>
  );
};
