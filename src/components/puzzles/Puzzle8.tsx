import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Eye, TerminalSquare, Loader2 } from "lucide-react";

export const Puzzle8 = () => {
  const puzzle = PUZZLES[7];
  const [scanStatus, setScanStatus] = useState<"idle" | "scanning" | "done">("idle");
  const [b64Input, setB64Input] = useState("");
  const [decodedOutput, setDecodedOutput] = useState("");

  const startScan = () => {
    setScanStatus("scanning");
    setTimeout(() => {
      setScanStatus("done");
    }, 2500);
  };

  const decodeB64 = () => {
    try {
      if (!b64Input.trim()) return;
      setDecodedOutput(atob(b64Input));
    } catch (e) {
      setDecodedOutput("[ERROR: INVALID BASE64 STRING]");
    }
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="space-y-4 font-mono">
        <div className="bg-black/50 p-2 border border-green-900 rounded flex justify-center relative overflow-hidden group">
            <img 
                src={puzzle.imageUrl} 
                alt="Steganography Puzzle" 
                className={`max-w-full h-48 object-cover rounded transition-all duration-1000 ${scanStatus === 'done' ? 'opacity-40 filter contrast-150 brightness-150' : 'opacity-80'}`}
                referrerPolicy="no-referrer"
            />
            {scanStatus === "scanning" && (
              <div className="absolute inset-0 bg-green-900/30 flex flex-col items-center justify-center">
                <Loader2 className="w-12 h-12 text-green-500 animate-spin mb-2" />
                <div className="text-green-500 font-bold tracking-widest text-sm bg-black/80 px-4 py-1">EXTRACTING EXIF DATA...</div>
              </div>
            )}
        </div>
        
        {scanStatus === "idle" && (
          <button 
              onClick={startScan}
              className="w-full py-3 bg-green-900/20 border border-green-500 text-green-400 font-bold hover:bg-green-900/40 flex items-center justify-center gap-2 transition-colors"
          >
              <Eye className="w-5 h-5" /> DEEP SCAN METADATA
          </button>
        )}

        {scanStatus === "done" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-4">
              <div className="bg-black/80 p-4 border border-green-500/30 rounded text-xs text-green-300">
                  <div className="border-b border-green-900 pb-2 mb-2 text-green-600 font-bold">EXTRACTED_EXIF_DATA</div>
                  <p className="text-gray-400">File: <span className="text-green-400">secret_image.jpg</span></p>
                  <p className="text-gray-400">Size: <span className="text-green-400">1.2 MB</span></p>
                  <p className="text-gray-400">Dimensions: <span className="text-green-400">1920x1080</span></p>
                  <p className="text-gray-400">Camera: <span className="text-green-400">CyberCam 2077</span></p>
                  <div className="mt-4 p-2 bg-yellow-900/20 border-l-2 border-yellow-500 text-yellow-400">
                    <span className="font-bold">Comment:</span> Hidden_Pass: R0hPU1Q=
                  </div>
              </div>

              <div className="bg-black/80 p-4 border border-blue-500/30 rounded text-xs flex flex-col">
                <div className="border-b border-blue-900 pb-2 mb-2 text-blue-400 font-bold flex items-center gap-2">
                  <TerminalSquare className="w-4 h-4"/> B64_DECODER_M0DULE
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <input 
                    type="text" 
                    value={b64Input}
                    onChange={(e) => setB64Input(e.target.value)}
                    placeholder="ENTER BASE64 STRING"
                    className="w-full bg-blue-950/20 border border-blue-900/50 p-2 text-blue-300 focus:outline-none focus:border-blue-500"
                  />
                  <button 
                    onClick={decodeB64}
                    className="bg-blue-900/40 hover:bg-blue-800/60 border border-blue-800 text-blue-400 py-1 font-bold"
                  >
                    DECODE
                  </button>
                  <div className="flex-1 bg-black border border-blue-900/30 p-2 text-green-400 font-bold custom-scrollbar overflow-hidden min-h-[3rem] flex items-center">
                    {decodedOutput ? `> ${decodedOutput}` : <span className="text-gray-600 italic">Output will appear here...</span>}
                  </div>
                </div>
              </div>
            </div>
        )}
      </div>
    </PuzzleContainer>
  );
};
