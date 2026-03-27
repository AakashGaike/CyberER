import { useState, useEffect } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { RadioTower, CheckCircle2 } from "lucide-react";

export const Puzzle12 = () => {
  const puzzle = PUZZLES[11]; // Room 12 is index 11
  
  const [posX, setPosX] = useState(20);
  const [posY, setPosY] = useState(80);
  const [aligned, setAligned] = useState(false);

  useEffect(() => {
    if (Math.abs(posX - 50) < 5 && Math.abs(posY - 50) < 5) {
      setAligned(true);
    } else {
      setAligned(false);
    }
  }, [posX, posY]);

  const signalStrength = Math.max(0, 100 - (Math.abs(posX - 50) + Math.abs(posY - 50)));

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden flex flex-col items-center min-h-[24rem]">
        
        {!aligned ? (
          <div className="w-full flex flex-col items-center flex-1">
            <RadioTower className={`w-12 h-12 mb-4 transition-colors duration-300 ${signalStrength > 80 ? 'text-green-400' : 'text-yellow-600'}`} style={{ opacity: Math.max(0.2, signalStrength / 100) }} />
            <h2 className="text-xl font-bold text-green-500 mb-2">ALIGN ANTENNA TO INTERCEPT</h2>
            <div className="text-xs text-green-700 mb-6">SIGNAL STRENGTH: {signalStrength}%</div>
            
            <div className="w-full max-w-xs space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-green-500">
                  <span>AZIMUTH (X)</span>
                  <span>{posX}°</span>
                </div>
                <input 
                  type="range" min="0" max="100" value={posX} onChange={(e) => setPosX(parseInt(e.target.value))}
                  className="w-full accent-green-500"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-green-500">
                  <span>ELEVATION (Y)</span>
                  <span>{posY}°</span>
                </div>
                <input 
                  type="range" min="0" max="100" value={posY} onChange={(e) => setPosY(parseInt(e.target.value))}
                  className="w-full accent-green-500"
                />
              </div>
            </div>
            
            <div className="mt-8 text-[10px] text-yellow-500 bg-yellow-900/20 p-2 border border-yellow-500/30">
              TARGET LOCK AT [50, 50] REQUIRED FOR DECRYPTION
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center animate-in fade-in zoom-in duration-500">
            <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-green-500 animate-pulse" />
            <h2 className="text-2xl font-black text-green-400 mb-6 tracking-widest glitch-text" data-text="INTERCEPTED SIGNAL">
                SIGNAL LOCKED
            </h2>
            <div className="bg-green-900/20 p-6 rounded border border-green-500/50 mb-6 font-mono text-xl md:text-3xl tracking-widest text-green-300 break-words w-full shadow-[inset_0_0_15px_rgba(34,197,94,0.3)]">
              ZHOFRPH WR WKH V\VWHP
            </div>
            <div className="text-[10px] text-green-600 mt-2 font-mono uppercase w-full flex justify-between px-4">
              <span>SOURCE: UNKNOWN IP</span>
              <span>CIPHER TYPE: CAESAR (+3)</span>
            </div>
          </div>
        )}
      </div>
    </PuzzleContainer>
  );
};
