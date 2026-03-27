import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { RadioTower, Binary, Hash } from "lucide-react";

export const Puzzle7 = () => {
  const puzzle = PUZZLES[6];
  const [captured, setCaptured] = useState(false);
  const [format, setFormat] = useState<"dec" | "bin">("bin");
  const [capturing, setCapturing] = useState(false);

  const rawDecimals = [66, 82, 69, 65, 67, 72];
  const toBinary = (d: number) => d.toString(2).padStart(8, '0');

  const startCapture = () => {
    setCapturing(true);
    setTimeout(() => {
      setCapturing(false);
      setCaptured(true);
    }, 3000);
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/80 p-6 border border-green-900 rounded font-mono text-sm text-green-400 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] min-h-[16rem] flex flex-col items-center justify-center relative">
        <div className="absolute top-4 left-4 text-green-600 font-bold border-b border-green-900 pb-1 flex items-center gap-2">
          <RadioTower className="w-4 h-4" /> PACKET_CAPTURE.PCAP
        </div>

        {!captured && !capturing && (
          <div className="text-center">
            <button onClick={startCapture} className="px-6 py-3 border border-green-500 bg-green-900/20 hover:bg-green-900/60 transition-all font-bold tracking-widest flex items-center gap-2">
              <RadioTower className="w-5 h-5"/> INITIATE PROMISCUOUS MODE
            </button>
          </div>
        )}

        {capturing && (
          <div className="text-center space-y-4">
            <div className="text-green-500 animate-pulse tracking-widest">SNIFFING NETWORK TRAFFIC...</div>
            <div className="flex gap-2 justify-center">
              {[...Array(6)].map((_, i) => (
                <div key={i} className={`w-8 h-8 rounded-full border border-green-500/50 bg-green-900/50 animate-ping`} style={{ animationDelay: `${i * 0.2}s` }}></div>
              ))}
            </div>
          </div>
        )}

        {captured && (
          <div className="w-full animate-in fade-in zoom-in duration-500 mt-8">
            <div className="flex justify-center mb-6 gap-2">
              <button 
                onClick={() => setFormat("bin")}
                className={`px-3 py-1 border text-xs flex items-center gap-2 transition-colors ${format === 'bin' ? 'bg-green-500 text-black border-green-500 font-bold' : 'bg-transparent border-green-800 text-green-600 hover:border-green-500'}`}
              >
                <Binary className="w-4 h-4"/> BINARY
              </button>
              <button 
                onClick={() => setFormat("dec")}
                className={`px-3 py-1 border text-xs flex items-center gap-2 transition-colors ${format === 'dec' ? 'bg-green-500 text-black border-green-500 font-bold' : 'bg-transparent border-green-800 text-green-600 hover:border-green-500'}`}
              >
                <Hash className="w-4 h-4"/> DECIMAL (ASCII)
              </button>
            </div>
            
            <div className={`grid ${format === 'bin' ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-3 md:grid-cols-6'} gap-2 text-center`}>
              {rawDecimals.map((val, i) => (
                <div key={i} className="p-3 border border-green-500/30 rounded bg-green-900/20 tracking-wider font-bold">
                  {format === "bin" ? toBinary(val) : val}
                </div>
              ))}
            </div>
            <div className="mt-8 text-xs text-green-700 text-center">
              CONVERT THE VALUES TO TEXT TO REVEAL THE PAYLOAD
            </div>
          </div>
        )}
      </div>
    </PuzzleContainer>
  );
};
