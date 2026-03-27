import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Terminal, FileText, Info, Lock, Key } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Puzzle1 = () => {
  const puzzle = PUZZLES[0];
  const [activeTab, setActiveTab] = useState<"logs" | "notes" | "info">("info");
  const [phase, setPhase] = useState<"locked" | "logs_access" | "notes_access">("locked");
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === "8492") {
      setPhase("notes_access");
      setActiveTab("notes");
      setPinError(false);
    } else {
      setPinError(true);
      setPinInput("");
      setTimeout(() => setPinError(false), 2000);
    }
  };

  const handleMountDrive = () => {
    setPhase("logs_access");
    setActiveTab("logs");
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-4 border border-green-900 rounded font-mono text-sm text-green-400 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] min-h-[16rem] flex flex-col relative overflow-hidden">
        <div className="flex flex-wrap gap-2 mb-4 border-b border-green-800 pb-2 z-10">
          <button 
            onClick={() => setActiveTab("info")}
            className={`flex items-center gap-2 px-3 py-1 rounded transition-colors text-xs md:text-sm ${activeTab === "info" ? "bg-green-900/50 text-green-300" : "hover:bg-green-900/20 text-green-600"}`}
          >
            <Info className="w-4 h-4" /> SYS_INFO
          </button>
          
          <button 
            disabled={phase === "locked"}
            onClick={() => setActiveTab("logs")}
            className={`flex items-center gap-2 px-3 py-1 rounded transition-colors text-xs md:text-sm ${activeTab === "logs" ? "bg-green-900/50 text-green-300" : "hover:bg-green-900/20 text-green-600"} ${phase === "locked" ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {phase === "locked" ? <Lock className="w-4 h-4" /> : <Terminal className="w-4 h-4" />} SERVER.LOG
          </button>

          <button 
            disabled={phase !== "notes_access"}
            onClick={() => setActiveTab("notes")}
            className={`flex items-center gap-2 px-3 py-1 rounded transition-colors text-xs md:text-sm ${activeTab === "notes" ? "bg-green-900/50 text-green-300" : "hover:bg-green-900/20 text-green-600"} ${phase !== "notes_access" ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {phase !== "notes_access" ? <Lock className="w-4 h-4" /> : <FileText className="w-4 h-4" />} ADMIN_NOTES.TXT
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar text-xs md:text-sm leading-relaxed z-10">
          <AnimatePresence mode="wait">
            {activeTab === "info" && (
              <motion.div key="info" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-4 text-blue-300">
                <p className="font-bold border-b border-blue-900/50 pb-1 mb-2">SYSTEM INFORMATION</p>
                <div className="grid grid-cols-2 gap-2 text-xs md:text-sm">
                  <span className="text-gray-500">OS:</span> <span>CyberOS v9.4.2</span>
                  <span className="text-gray-500">Kernel:</span> <span>5.15.0-generic</span>
                  <span className="text-gray-500">Uptime:</span> <span>45 days, 12:04:33</span>
                  <span className="text-gray-500">Timezone:</span> <span>UTC</span>
                  <span className="text-gray-500">Epoch Start:</span> <span className="text-yellow-400">1970-01-01T00:00:00Z</span>
                </div>
                {phase === "locked" && (
                  <div className="mt-8 border border-green-500/30 p-4 rounded bg-green-900/10 text-center">
                    <p className="text-green-500 mb-2">DRIVE D:/ IS UNMOUNTED</p>
                    <button onClick={handleMountDrive} className="px-4 py-2 bg-green-900/30 border border-green-500 text-green-400 hover:bg-green-800/50 transition-colors rounded text-xs mt-2">
                      INITIALIZE MOUNT SEQUENCE
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "logs" && phase !== "locked" && (
              <motion.div key="logs" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-1">
                <p className="text-gray-500">[08:00:01] SYSTEM BOOT SEQUENCE INITIATED</p>
                <p className="text-gray-500">[08:00:05] LOADING KERNEL MODULES... OK</p>
                <p className="text-gray-500">[08:00:10] NETWORK INTERFACE eth0 CONNECTED</p>
                <p className="text-green-500">[08:01:12] USER 'admin' AUTHENTICATED FROM 192.168.1.5</p>
                <p className="text-blue-400">[08:02:15] ADMIN_SESSION_PIN GENERATED: 8492</p>
                <p className="text-yellow-500">[08:05:33] WARNING: UNAUTHORIZED PET DETECTED IN SERVER ROOM</p>
                <p className="text-green-500 bg-green-900/20 p-1">[08:05:45] ADMIN ACTION: FED PET 'Fluffy'</p>
                <p className="text-gray-500">[08:10:00] SCHEDULED BACKUP COMPLETED: 14502 FILES ARCHIVED</p>
                <p className="text-red-500 font-bold">[08:15:22] ERROR: INVALID SYNTAX. MISSING SPECIAL CHARACTER '!' AT END OF COMMAND</p>
                <p className="text-gray-500">[08:20:00] SYSTEM IDLE - AWAITING INPUT</p>
                
                {phase === "logs_access" && (
                  <div className="mt-6 border-t border-green-900 pt-4 flex flex-col items-center">
                    <p className="text-yellow-500 text-xs mb-2">ACCESS TO ADMIN_NOTES.TXT REQUIRES PIN</p>
                    <form onSubmit={handlePinSubmit} className="flex gap-2 w-full max-w-xs">
                      <input 
                        type="text" 
                        value={pinInput} 
                        onChange={e => setPinInput(e.target.value)} 
                        placeholder="ENTER 4-DIGIT PIN"
                        className={`bg-black border ${pinError ? 'border-red-500 text-red-500' : 'border-green-500 text-green-500'} px-2 py-1 w-full text-center tracking-widest outline-none`}
                        maxLength={4}
                      />
                      <button type="submit" className="bg-green-900/40 px-3 py-1 border border-green-800 hover:bg-green-800 transition">
                        <Key className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                )}
              </motion.div>
            )}
            
            {activeTab === "notes" && phase === "notes_access" && (
              <motion.div key="notes" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-2 text-green-300">
                <p className="font-bold">--- CONFIDENTIAL ADMIN NOTES ---</p>
                <p>Note to self: The new firewall password policy is too strict. I keep forgetting it.</p>
                <p>I've set it to a combination of things I won't forget:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Part 1: The year the Unix Epoch began.</li>
                  <li>Part 2: The name of the pet that keeps sneaking into the server room.</li>
                  <li>Part 3: The special character I always forget at the end of my bash scripts.</li>
                </ul>
                <div className="mt-4 p-2 bg-red-900/10 border border-red-900 text-red-400 text-xs">
                  CRITICAL REMINDER: DO NOT LEAVE THIS FILE ON THE DESKTOP AGAIN. 
                  LAST LOGIN FROM 192.168.1.5 WAS NOT VIRTUAL.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PuzzleContainer>
  );
};
