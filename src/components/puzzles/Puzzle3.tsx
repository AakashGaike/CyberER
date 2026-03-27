import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Unlock, ShieldAlert } from "lucide-react";

export const Puzzle3 = () => {
  const puzzle = PUZZLES[2];
  const [zoomedElement, setZoomedElement] = useState<string | null>(null);
  const [isArchiveUnlocked, setIsArchiveUnlocked] = useState(false);
  const [unlockProgress, setUnlockProgress] = useState(0);

  const handleUnlockArchive = () => {
    setUnlockProgress(10);
    const int = setInterval(() => {
      setUnlockProgress(prev => {
        if (prev >= 100) {
          clearInterval(int);
          setIsArchiveUnlocked(true);
          return 100;
        }
        return prev + 20;
      });
    }, 400);
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="relative aspect-video bg-black border border-green-900 overflow-hidden group rounded-lg shadow-[0_0_30px_rgba(0,255,0,0.1)] flex items-center justify-center">
        
        {!isArchiveUnlocked ? (
          <div className="flex flex-col items-center justify-center bg-black/80 z-20 absolute inset-0">
            <ShieldAlert className="w-16 h-16 text-red-500 mb-4 animate-pulse"/>
            <div className="text-red-400 font-bold tracking-widest mb-4">EVIDENCE_ARCHIVE LOCKED</div>
            <div className="text-green-600 text-xs max-w-xs text-center mb-6">
              The forensics image is encrypted. Initiating brute-force decryption will consume processing power.
            </div>
            
            {unlockProgress > 0 ? (
              <div className="w-64">
                <div className="text-xs text-green-500 mb-2 font-mono text-center">DECRYPTING... {unlockProgress}%</div>
                <div className="w-full bg-green-900/30 h-2 rounded overflow-hidden">
                  <div className="bg-green-500 h-full transition-all duration-300" style={{ width: `${unlockProgress}%` }}></div>
                </div>
              </div>
            ) : (
              <button 
                onClick={handleUnlockArchive}
                className="px-6 py-2 bg-red-900/30 border border-red-500 text-red-400 hover:bg-red-900 hover:text-white transition-all text-xs flex items-center gap-2 font-bold tracking-wider"
              >
                <Unlock className="w-4 h-4"/> RUN BRUTE-FORCE ALGORITHM
              </button>
            )}
          </div>
        ) : null}

        <img 
          src={puzzle.imageUrl} 
          alt="Desktop Workspace" 
          className={`w-full h-full object-cover transition-all duration-1000 ${isArchiveUnlocked ? 'opacity-60 filter sepia-[.5] hue-rotate-[50deg] contrast-125' : 'opacity-10 blur-xl'}`}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-green-900/10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-50"></div>
        
        {isArchiveUnlocked && (
          <>
            {/* Terminal Screen */}
            <div 
              className="absolute top-1/4 left-1/4 w-32 h-24 cursor-zoom-in group/item z-10"
              onClick={() => setZoomedElement("terminal")}
            >
              <div className="absolute inset-0 border-2 border-transparent group-hover/item:border-green-500 transition-colors rounded"></div>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/item:opacity-100 bg-black/80 text-green-400 text-xs px-2 py-1 rounded flex items-center gap-1 whitespace-nowrap transition-opacity">
                <Search className="w-3 h-3" /> Inspect Monitor
              </div>
            </div>

            {/* Sticky Note */}
            <div 
              className="absolute bottom-1/4 right-1/4 w-16 h-16 cursor-zoom-in group/item z-10"
              onClick={() => setZoomedElement("sticky")}
            >
              <div className="absolute inset-0 border-2 border-transparent group-hover/item:border-yellow-400 transition-colors rounded"></div>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/item:opacity-100 bg-black/80 text-yellow-400 text-xs px-2 py-1 rounded flex items-center gap-1 whitespace-nowrap transition-opacity">
                <Search className="w-3 h-3" /> Inspect Note
              </div>
            </div>

            {/* Calendar */}
            <div 
              className="absolute top-10 right-10 w-20 h-24 cursor-zoom-in group/item z-10"
              onClick={() => setZoomedElement("calendar")}
            >
              <div className="absolute inset-0 border-2 border-transparent group-hover/item:border-red-400 transition-colors rounded"></div>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/item:opacity-100 bg-black/80 text-red-400 text-xs px-2 py-1 rounded flex items-center gap-1 whitespace-nowrap transition-opacity">
                <Search className="w-3 h-3" /> Inspect Calendar
              </div>
            </div>

            {/* Calculator */}
            <div 
              className="absolute bottom-10 left-10 w-24 h-32 cursor-zoom-in group/item z-10"
              onClick={() => setZoomedElement("calculator")}
            >
              <div className="absolute inset-0 border-2 border-transparent group-hover/item:border-blue-400 transition-colors rounded"></div>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/item:opacity-100 bg-black/80 text-blue-400 text-xs px-2 py-1 rounded flex items-center gap-1 whitespace-nowrap transition-opacity">
                <Search className="w-3 h-3" /> Inspect Calculator
              </div>
            </div>
            
            <div className="absolute top-2 left-2 bg-black/70 px-2 py-1 text-xs text-green-500 font-mono border border-green-500/30 z-10">
              IMG_EVIDENCE_003.JPG
            </div>
            <div className="absolute bottom-2 left-0 right-0 text-xs text-green-500/50 text-center animate-pulse z-10">
              CLICK ELEMENTS TO INSPECT
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {zoomedElement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 cursor-zoom-out"
            onClick={() => setZoomedElement(null)}
          >
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-2xl w-full aspect-video bg-gray-900 rounded-lg overflow-hidden border border-gray-700 flex items-center justify-center p-4 cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {zoomedElement === "terminal" && (
                <div className="w-full h-full bg-black p-4 md:p-8 font-mono text-green-500 flex flex-col pt-12 overflow-y-auto custom-scrollbar">
                  <div className="text-sm opacity-50 mb-2 flex justify-between">
                    <span>user@workstation:~$</span>
                    <span className="text-gray-600">tty1</span>
                  </div>
                  <div className="text-xl md:text-2xl font-bold border-l-2 border-green-500 pl-2">ping -c 4 server</div>
                  <div className="mt-4 text-sm md:text-lg opacity-80 leading-relaxed">
                    PING server (192.168.1.10) 56(84) bytes of data.<br/>
                    64 bytes from 192.168.1.10: icmp_seq=1 ttl=64 time=0.042 ms<br/>
                    64 bytes from 192.168.1.10: icmp_seq=2 ttl=64 time=0.038 ms<br/>
                    64 bytes from 192.168.1.10: icmp_seq=3 ttl=64 time=0.045 ms<br/>
                    64 bytes from 192.168.1.10: icmp_seq=4 ttl=64 time=0.041 ms<br/>
                    <br/>
                    --- server ping statistics ---<br/>
                    <span className="text-yellow-400 font-bold">4 packets transmitted</span>, 4 received, 0% packet loss, time 3064ms
                  </div>
                  <div className="mt-4 text-xs text-red-500/50">Connection dropped. Root access required for trace.</div>
                </div>
              )}
              {zoomedElement === "sticky" && (
                <div className="w-64 h-64 bg-yellow-200 shadow-xl transform rotate-3 p-6 flex items-center justify-center text-center relative border border-yellow-300">
                  <div className="absolute top-2 left-4 w-4 h-4 bg-red-500 rounded-full shadow-md"></div>
                  <div className="font-handwriting text-2xl text-gray-800 leading-relaxed border-b border-yellow-400/30 pb-2">
                    Multiply packets by attempts
                  </div>
                  <div className="absolute bottom-2 text-xs text-gray-400 font-sans transform -rotate-3 text-left w-full pl-6">
                    - Boss
                  </div>
                </div>
              )}
              {zoomedElement === "calendar" && (
                <div className="w-80 bg-white rounded-lg shadow-2xl overflow-hidden border border-gray-300">
                  <div className="bg-red-700 text-white text-center py-2 font-bold text-xl tracking-widest border-b-4 border-red-900">OCTOBER</div>
                  <div className="p-4 grid grid-cols-7 gap-2 text-center text-gray-800 font-bold bg-[#fafafa]">
                    {['S','M','T','W','T','F','S'].map((d, index) => <div key={`${d}-${index}`} className="text-gray-400 text-sm">{d}</div>)}
                    {[...Array(31)].map((_, i) => (
                      <div key={i} className={`p-2 relative ${i + 1 === 7 ? 'text-red-600' : ''} hover:bg-gray-200 transition-colors cursor-default rounded`}>
                        {i + 1}
                        {i + 1 === 7 && (
                          <div className="absolute inset-0 border-4 border-red-500 rounded-full transform -rotate-12 scale-110 opacity-80 shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
                        )}
                        {i + 1 === 12 && <div className="absolute bottom-1 right-1 w-1 h-1 bg-blue-500 rounded-full"></div>}
                        {i + 1 === 28 && <div className="absolute bottom-1 right-1 w-1 h-1 bg-green-500 rounded-full"></div>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {zoomedElement === "calculator" && (
                <div className="w-64 bg-gray-800 rounded-xl p-4 shadow-2xl border-4 border-gray-600 relative">
                  <div className="absolute top-1 left-2 w-1 h-1 bg-red-500 rounded-full animate-pulse"></div>
                  <div className="bg-green-100 h-16 rounded mb-4 flex flex-col justify-end px-4 font-mono text-4xl text-gray-900 shadow-inner overflow-hidden border-2 border-gray-900">
                    <span className="text-xs text-gray-500 text-right w-full block h-4">M1</span>
                    <span className="font-bold tracking-wider">6</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+'].map(btn => (
                      <div key={btn} className="bg-gray-700 h-12 rounded flex items-center justify-center text-white font-bold shadow hover:bg-gray-600 cursor-pointer border-b-4 border-gray-900 active:border-b-0 active:translate-y-1 transition-all">
                        {btn}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <button 
                className="absolute top-4 right-4 text-white hover:text-red-400 bg-black/50 hover:bg-black/80 rounded-full px-4 py-1 text-sm font-bold border border-white/20 transition-all z-10"
                onClick={() => setZoomedElement(null)}
              >
                CLOSE
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PuzzleContainer>
  );
};
