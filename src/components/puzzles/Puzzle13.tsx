import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Binary, ScrollText, Cpu } from "lucide-react";

export const Puzzle13 = () => {
  const puzzle = PUZZLES[12]; // ID 13 is index 12
  const [extracted, setExtracted] = useState(false);
  const [extracting, setExtracting] = useState(false);

  const startExtraction = () => {
    setExtracting(true);
    setTimeout(() => {
      setExtracting(false);
      setExtracted(true);
    }, 2000);
  };

  const generateHexDump = () => {
    return Array.from({ length: 12 }, (_, i) => {
      const hex = Array.from({ length: 8 }, () => 
        Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase()
      ).join(' ');
      return `0x${(i * 16).toString(16).padStart(4, '0')}  ${hex}`;
    });
  };

  const fakeDump = generateHexDump();

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] relative overflow-hidden flex flex-col min-h-[22rem]">
        
        <div className="p-4 border-b border-green-900 bg-black flex justify-between items-center z-10">
          <div className="flex items-center gap-2 text-green-500 font-bold tracking-widest">
            <ScrollText className="w-5 h-5"/> RAW_BUFFER_DUMP
          </div>
          {!extracted && (
             <button 
                disabled={extracting}
                onClick={startExtraction}
                className="bg-green-900/40 border border-green-500 text-green-400 px-3 py-1 font-bold text-xs hover:bg-green-600 hover:text-black transition-colors flex items-center gap-2"
             >
                <Cpu className={`w-4 h-4 ${extracting ? 'animate-spin' : ''}`} /> 
                {extracting ? 'EXTRACTING...' : 'EXTRACT PAYLOAD'}
             </button>
          )}
        </div>

        <div className="flex-1 p-6 relative">
          {!extracted ? (
            <div className={`font-mono text-xs md:text-sm text-gray-600 leading-relaxed ${extracting ? 'animate-pulse' : ''}`}>
               {fakeDump.map((line, i) => (
                 <div key={i} className="flex gap-4">
                   <span>{line}</span>
                   <span className="text-gray-800 hidden sm:inline">........</span>
                 </div>
               ))}
               
               {extracting && (
                  <div className="absolute inset-0 bg-green-900/20 mix-blend-screen flex items-center justify-center">
                    <div className="h-[2px] w-full bg-green-500 shadow-[0_0_20px_rgba(34,197,94,1)] animate-scan"></div>
                  </div>
               )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full animate-in fade-in slide-in-from-bottom-4">
              <Binary className="w-12 h-12 mx-auto mb-4 text-green-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)]" />
              <h2 className="text-xl font-black text-green-400 mb-6 tracking-widest text-center">
                  BINARY PAYLOAD ISOLATED
              </h2>
              <div className="bg-green-900/20 p-6 rounded border border-green-500/50 font-mono text-xl tracking-widest text-green-300 flex flex-col gap-2 items-center w-full max-w-xs shadow-inner">
                <span className="bg-black/50 px-4 py-1 border-l-4 border-green-500 w-full text-center">01001000</span>
                <span className="bg-black/50 px-4 py-1 border-l-4 border-green-500 w-full text-center">01000001</span>
                <span className="bg-black/50 px-4 py-1 border-l-4 border-green-500 w-full text-center">01000011</span>
                <span className="bg-black/50 px-4 py-1 border-l-4 border-green-500 w-full text-center">01001011</span>
              </div>
              <div className="text-[10px] text-green-600 mt-4 font-mono text-center">
                CONVERT 8-BIT BLOCKS TO ASCII CHARACTERS
              </div>
            </div>
          )}
        </div>
      </div>
    </PuzzleContainer>
  );
};
