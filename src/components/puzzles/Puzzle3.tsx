import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

export const Puzzle3 = () => {
  const puzzle = PUZZLES[2];
  const [zoomedElement, setZoomedElement] = useState<string | null>(null);

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="relative aspect-video bg-black border border-green-900 overflow-hidden group rounded-lg shadow-[0_0_30px_rgba(0,255,0,0.1)]">
        <img 
          src={puzzle.imageUrl} 
          alt="Desktop Workspace" 
          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 filter sepia-[.5] hue-rotate-[50deg] contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-green-900/10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-50"></div>
        
        {/* Terminal Screen */}
        <div 
          className="absolute top-1/4 left-1/4 w-32 h-24 cursor-zoom-in group/item"
          onClick={() => setZoomedElement("terminal")}
        >
          <div className="absolute inset-0 border-2 border-transparent group-hover/item:border-green-500 transition-colors rounded"></div>
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/item:opacity-100 bg-black/80 text-green-400 text-xs px-2 py-1 rounded flex items-center gap-1 whitespace-nowrap transition-opacity">
            <Search className="w-3 h-3" /> Inspect Monitor
          </div>
        </div>

        {/* Sticky Note */}
        <div 
          className="absolute bottom-1/4 right-1/4 w-16 h-16 cursor-zoom-in group/item"
          onClick={() => setZoomedElement("sticky")}
        >
          <div className="absolute inset-0 border-2 border-transparent group-hover/item:border-yellow-400 transition-colors rounded"></div>
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/item:opacity-100 bg-black/80 text-yellow-400 text-xs px-2 py-1 rounded flex items-center gap-1 whitespace-nowrap transition-opacity">
            <Search className="w-3 h-3" /> Inspect Note
          </div>
        </div>

        {/* Calendar */}
        <div 
          className="absolute top-10 right-10 w-20 h-24 cursor-zoom-in group/item"
          onClick={() => setZoomedElement("calendar")}
        >
          <div className="absolute inset-0 border-2 border-transparent group-hover/item:border-red-400 transition-colors rounded"></div>
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/item:opacity-100 bg-black/80 text-red-400 text-xs px-2 py-1 rounded flex items-center gap-1 whitespace-nowrap transition-opacity">
            <Search className="w-3 h-3" /> Inspect Calendar
          </div>
        </div>

        {/* Calculator */}
        <div 
          className="absolute bottom-10 left-10 w-24 h-32 cursor-zoom-in group/item"
          onClick={() => setZoomedElement("calculator")}
        >
          <div className="absolute inset-0 border-2 border-transparent group-hover/item:border-blue-400 transition-colors rounded"></div>
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/item:opacity-100 bg-black/80 text-blue-400 text-xs px-2 py-1 rounded flex items-center gap-1 whitespace-nowrap transition-opacity">
            <Search className="w-3 h-3" /> Inspect Calculator
          </div>
        </div>
        
        <div className="absolute top-2 left-2 bg-black/70 px-2 py-1 text-xs text-green-500 font-mono border border-green-500/30">
          IMG_EVIDENCE_003.JPG
        </div>
      </div>
      <div className="text-xs text-green-600 text-center mt-2 animate-pulse">
        CLICK ELEMENTS TO INSPECT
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
              className="relative max-w-2xl w-full aspect-video bg-gray-900 rounded-lg overflow-hidden border border-gray-700 flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {zoomedElement === "terminal" && (
                <div className="w-full h-full bg-black p-8 font-mono text-green-500 flex flex-col">
                  <div className="text-sm opacity-50 mb-4">user@workstation:~$</div>
                  <div className="text-2xl font-bold">ping -c 4 server</div>
                  <div className="mt-4 text-lg opacity-80">
                    PING server (192.168.1.10) 56(84) bytes of data.<br/>
                    64 bytes from 192.168.1.10: icmp_seq=1 ttl=64 time=0.042 ms<br/>
                    64 bytes from 192.168.1.10: icmp_seq=2 ttl=64 time=0.038 ms<br/>
                    64 bytes from 192.168.1.10: icmp_seq=3 ttl=64 time=0.045 ms<br/>
                    64 bytes from 192.168.1.10: icmp_seq=4 ttl=64 time=0.041 ms<br/>
                    <br/>
                    --- server ping statistics ---<br/>
                    4 packets transmitted, 4 received, 0% packet loss, time 3064ms
                  </div>
                </div>
              )}
              {zoomedElement === "sticky" && (
                <div className="w-64 h-64 bg-yellow-200 shadow-xl transform rotate-3 p-6 flex items-center justify-center text-center">
                  <div className="font-handwriting text-2xl text-gray-800 leading-relaxed">
                    Multiply packets by attempts
                  </div>
                </div>
              )}
              {zoomedElement === "calendar" && (
                <div className="w-80 bg-white rounded-lg shadow-xl overflow-hidden">
                  <div className="bg-red-600 text-white text-center py-2 font-bold text-xl">OCTOBER</div>
                  <div className="p-4 grid grid-cols-7 gap-2 text-center text-gray-800 font-bold">
                    {['S','M','T','W','T','F','S'].map((d, index) => <div key={`${d}-${index}`} className="text-gray-400">{d}</div>)}
                    {[...Array(31)].map((_, i) => (
                      <div key={i} className={`p-2 relative ${i + 1 === 7 ? 'text-red-600' : ''}`}>
                        {i + 1}
                        {i + 1 === 7 && (
                          <div className="absolute inset-0 border-4 border-red-500 rounded-full transform -rotate-12 scale-110 opacity-80"></div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {zoomedElement === "calculator" && (
                <div className="w-64 bg-gray-800 rounded-xl p-4 shadow-2xl border border-gray-700">
                  <div className="bg-green-100 h-16 rounded mb-4 flex items-center justify-end px-4 font-mono text-4xl text-gray-900 shadow-inner">
                    6
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+'].map(btn => (
                      <div key={btn} className="bg-gray-700 h-12 rounded flex items-center justify-center text-white font-bold shadow hover:bg-gray-600 cursor-pointer">
                        {btn}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <button 
                className="absolute top-4 right-4 text-white hover:text-red-400 bg-black/50 rounded-full p-2"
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
