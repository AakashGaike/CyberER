import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { ServerCrash, Radar, TerminalSquare } from "lucide-react";

export const Puzzle14 = () => {
  const puzzle = PUZZLES[13]; // Room 14 is index 13
  
  const [serverCStatus, setServerCStatus] = useState<"hidden" | "pinging" | "revealed">("hidden");

  const pingServerC = () => {
    setServerCStatus("pinging");
    setTimeout(() => {
      setServerCStatus("revealed");
    }, 2500);
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        <ServerCrash className="w-12 h-12 mx-auto mb-4 text-green-500" />
        <h2 className="text-xl font-black text-green-400 mb-6 tracking-widest border-b border-green-900 pb-2">
            SERVER DIAGNOSTIC MAP
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 max-w-4xl mx-auto">
          {/* SERVER A */}
          <div className="bg-green-900/10 p-4 border border-green-500/30 rounded flex flex-col justify-between">
            <h3 className="text-green-500 font-bold border-b border-green-800 pb-2 mb-4 flex items-center justify-center gap-2">
              <TerminalSquare className="w-4 h-4"/> SERVER A
            </h3>
            <div className="text-gray-300 font-mono text-sm text-left space-y-2 bg-black/50 p-2 rounded">
              <p className="flex justify-between border-b border-gray-800 pb-1"><span className="text-green-600">OS:</span> Linux</p>
              <p className="flex justify-between border-b border-gray-800 pb-1"><span className="text-green-600">SSH:</span> <span className="text-red-500">CLOSED</span></p>
              <p className="flex justify-between"><span className="text-green-600">HTTP:</span> <span className="text-green-400">OPEN</span></p>
            </div>
          </div>
          
          {/* SERVER B */}
          <div className="bg-green-900/10 p-4 border border-green-500/30 rounded flex flex-col justify-between">
            <h3 className="text-green-500 font-bold border-b border-green-800 pb-2 mb-4 flex items-center justify-center gap-2">
              <TerminalSquare className="w-4 h-4"/> SERVER B
            </h3>
            <div className="text-gray-300 font-mono text-sm text-left space-y-2 bg-black/50 p-2 rounded">
              <p className="flex justify-between border-b border-gray-800 pb-1"><span className="text-green-600">OS:</span> Windows</p>
              <p className="flex justify-between border-b border-gray-800 pb-1"><span className="text-green-600">SSH:</span> <span className="text-yellow-500">OPEN</span></p>
              <p className="flex justify-between"><span className="text-green-600">RDP:</span> <span className="text-green-400">OPEN</span></p>
            </div>
          </div>

          {/* SERVER C */}
          <div className={`p-4 border border-green-500/30 rounded flex flex-col justify-between relative overflow-hidden transition-all duration-500 ${serverCStatus === 'revealed' ? 'bg-green-900/20 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'bg-gray-900/50'}`}>
            <div className="absolute top-0 right-0 w-8 h-8 bg-red-500/20 rotate-45 transform translate-x-4 -translate-y-4"></div>
            <h3 className="text-green-500 font-bold border-b border-green-800 pb-2 mb-4 flex items-center justify-center gap-2">
              <TerminalSquare className="w-4 h-4"/> SERVER C
            </h3>
            
            {serverCStatus === "hidden" && (
              <div className="flex-1 flex flex-col items-center justify-center py-4">
                <button 
                  onClick={pingServerC}
                  className="bg-green-900/50 hover:bg-green-600 border border-green-500 text-green-400 hover:text-black py-2 px-4 text-xs font-bold transition-all w-full flex items-center justify-center gap-2"
                >
                  <Radar className="w-4 h-4"/> STEALTH PING
                </button>
                <div className="text-[10px] text-gray-500 mt-2">DATA ENCRYPTED</div>
              </div>
            )}

            {serverCStatus === "pinging" && (
              <div className="flex-1 flex items-center justify-center h-full">
                <Radar className="w-8 h-8 text-green-500 animate-spin" />
              </div>
            )}

            {serverCStatus === "revealed" && (
              <div className="text-gray-300 font-mono text-sm text-left space-y-2 bg-black/50 p-2 rounded animate-in fade-in slide-in-from-top-2">
                <p className="flex justify-between border-b border-gray-800 pb-1"><span className="text-green-600">OS:</span> Linux</p>
                <p className="flex justify-between border-b border-gray-800 pb-1"><span className="text-green-600">SSH:</span> <span className="text-yellow-500 font-bold animate-pulse">OPEN</span></p>
                <p className="flex justify-between"><span className="text-green-600">FTP:</span> <span className="text-red-500">CLOSED</span></p>
              </div>
            )}
          </div>
        </div>
      </div>
    </PuzzleContainer>
  );
};
