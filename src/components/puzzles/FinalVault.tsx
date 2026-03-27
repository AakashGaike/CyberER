import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Activity, Lock } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export const FinalVault = () => {
  const puzzle = PUZZLES[4]; // Room 5 is index 4
  const [isSniffing, setIsSniffing] = useState(false);
  const [sniffedLines, setSniffedLines] = useState<number>(0);
  const [isDecoded, setIsDecoded] = useState(false);

  const startSniffer = () => {
    setIsSniffing(true);
    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setSniffedLines(count);
      if (count >= 5) {
        clearInterval(interval);
      }
    }, 600);
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-6 border-2 border-green-500 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.2)] text-center relative overflow-hidden">
        <Activity className={`w-16 h-16 mx-auto mb-4 text-green-500 ${isSniffing ? 'animate-spin' : 'animate-pulse'}`} />
        <h2 className="text-2xl font-black text-green-400 mb-6 tracking-widest glitch-text" data-text="NETWORK MONITOR">
            NETWORK MONITOR
        </h2>
        
        {!isSniffing && sniffedLines === 0 ? (
          <div className="py-8">
            <button 
              onClick={startSniffer}
              className="px-6 py-3 bg-green-900/40 border border-green-500 text-green-400 font-bold tracking-widest hover:bg-green-600 hover:text-black transition-all shadow-[0_0_20px_rgba(34,197,94,0.4)]"
            >
              INITIALIZE PACKET CAPTURE
            </button>
            <p className="text-xs text-green-700 mt-4">WARNING: REQUIRES ACTIVE PROXIES</p>
          </div>
        ) : (
          <div className="bg-green-900/10 p-4 border border-green-500/30 rounded font-mono text-left max-w-sm mx-auto shadow-inner min-h-[16rem]">
            <div className="flex justify-between items-center border-b border-green-900 pb-2 mb-4">
              <span className="text-green-500 font-bold text-sm">LIVE TRAFFIC STREAM</span>
              <span className="text-xs text-green-700">PORT: 8080/443</span>
            </div>
            
            <ul className="text-sm md:text-md space-y-3">
              {sniffedLines >= 1 && (
                <motion.li initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} className="text-gray-400">
                  <span className="text-blue-400 w-12 inline-block">GET</span> /login <span className="float-right text-xs bg-gray-900 px-1">200 OK</span>
                </motion.li>
              )}
              {sniffedLines >= 2 && (
                <motion.li initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} className="text-gray-400">
                  <span className="text-yellow-400 w-12 inline-block">POST</span> /api/data <span className="float-right text-xs bg-gray-900 px-1">201 CREATED</span>
                </motion.li>
              )}
              {sniffedLines >= 3 && (
                <motion.li initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} className={`font-bold px-1 relative ${isDecoded ? 'text-red-400 bg-red-900/20 border-l-2 border-red-500' : 'text-green-600 bg-green-900/20 cursor-pointer hover:bg-green-900/40 blur-[1px]'}`} onClick={() => !isDecoded && setIsDecoded(true)}>
                  {!isDecoded ? (
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2"><Lock className="w-4 h-4"/> [ENCRYPTED PAYLOAD]</span>
                      <span className="text-xs">CLICK TO DECODE</span>
                    </div>
                  ) : (
                    <>
                      <span className="text-blue-400 w-12 inline-block">GET</span> /admin <span className="float-right text-xs bg-red-900/50 text-red-200 px-1 animate-pulse">403 FORBIDDEN</span>
                      <div className="text-[10px] text-red-500 mt-1 pl-12">suspicious_origin: 192.168.1.105</div>
                    </>
                  )}
                </motion.li>
              )}
              {sniffedLines >= 4 && (
                <motion.li initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} className="text-gray-400">
                  <span className="text-blue-400 w-12 inline-block">GET</span> /dashboard <span className="float-right text-xs bg-gray-900 px-1">200 OK</span>
                </motion.li>
              )}
              {sniffedLines >= 5 && (
                <motion.li initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} className="text-gray-400">
                  <span className="text-yellow-400 w-12 inline-block">POST</span> /upload <span className="float-right text-xs bg-gray-900 px-1">200 OK</span>
                </motion.li>
              )}
            </ul>
            {sniffedLines < 5 && (
              <div className="text-green-600 font-mono text-xs mt-4 animate-pulse text-center">
                CAPTURING PACKETS...
              </div>
            )}
          </div>
        )}
      </div>
    </PuzzleContainer>
  );
};
