import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Activity } from "lucide-react";

export const FinalVault = () => {
  const puzzle = PUZZLES[4]; // Room 5 is index 4

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        <Activity className="w-16 h-16 mx-auto mb-4 text-green-500 animate-pulse" />
        <h2 className="text-2xl font-black text-green-400 mb-6 tracking-widest glitch-text" data-text="NETWORK MONITOR">
            NETWORK MONITOR
        </h2>
        <div className="bg-green-900/10 p-4 border border-green-500/30 rounded font-mono text-left max-w-sm mx-auto shadow-inner">
          <p className="text-green-500 mb-2 border-b border-green-900 pb-1">LIVE TRAFFIC STREAM</p>
          <ul className="text-sm md:text-md space-y-2">
            <li className="text-gray-400"><span className="text-blue-400 w-12 inline-block">GET</span> /login <span className="float-right text-xs">200 OK</span></li>
            <li className="text-gray-400"><span className="text-yellow-400 w-12 inline-block">POST</span> /api/data <span className="float-right text-xs">201 CREATED</span></li>
            <li className="text-red-400 font-bold bg-red-900/20 px-1 border-l-2 border-red-500 animate-pulse"><span className="text-blue-400 w-12 inline-block">GET</span> /admin <span className="float-right text-xs">403 FORBIDDEN</span></li>
            <li className="text-gray-400"><span className="text-blue-400 w-12 inline-block">GET</span> /dashboard <span className="float-right text-xs">200 OK</span></li>
            <li className="text-gray-400"><span className="text-yellow-400 w-12 inline-block">POST</span> /upload <span className="float-right text-xs">200 OK</span></li>
          </ul>
        </div>
      </div>
    </PuzzleContainer>
  );
};
