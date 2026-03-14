import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Terminal, FileText, Info } from "lucide-react";

export const Puzzle1 = () => {
  const puzzle = PUZZLES[0];
  const [activeTab, setActiveTab] = useState<"logs" | "notes" | "info">("logs");

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-4 border border-green-900 rounded font-mono text-sm text-green-400 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] h-64 flex flex-col">
        <div className="flex flex-wrap gap-2 mb-4 border-b border-green-800 pb-2">
          <button 
            onClick={() => setActiveTab("logs")}
            className={`flex items-center gap-2 px-3 py-1 rounded transition-colors text-xs md:text-sm ${activeTab === "logs" ? "bg-green-900/50 text-green-300" : "hover:bg-green-900/20 text-green-600"}`}
          >
            <Terminal className="w-4 h-4" /> SERVER.LOG
          </button>
          <button 
            onClick={() => setActiveTab("notes")}
            className={`flex items-center gap-2 px-3 py-1 rounded transition-colors text-xs md:text-sm ${activeTab === "notes" ? "bg-green-900/50 text-green-300" : "hover:bg-green-900/20 text-green-600"}`}
          >
            <FileText className="w-4 h-4" /> ADMIN_NOTES.TXT
          </button>
          <button 
            onClick={() => setActiveTab("info")}
            className={`flex items-center gap-2 px-3 py-1 rounded transition-colors text-xs md:text-sm ${activeTab === "info" ? "bg-green-900/50 text-green-300" : "hover:bg-green-900/20 text-green-600"}`}
          >
            <Info className="w-4 h-4" /> SYS_INFO
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar text-xs md:text-sm leading-relaxed">
          {activeTab === "logs" && (
            <div className="space-y-1">
              <p className="text-gray-500">[08:00:01] SYSTEM BOOT SEQUENCE INITIATED</p>
              <p className="text-gray-500">[08:00:05] LOADING KERNEL MODULES... OK</p>
              <p className="text-green-500">[08:01:12] USER 'admin' AUTHENTICATED</p>
              <p className="text-yellow-500">[08:05:33] WARNING: UNAUTHORIZED PET DETECTED IN SERVER ROOM</p>
              <p className="text-green-500">[08:05:45] ADMIN ACTION: FED PET 'Fluffy'</p>
              <p className="text-gray-500">[08:10:00] SCHEDULED BACKUP COMPLETED</p>
              <p className="text-red-500">[08:15:22] ERROR: INVALID SYNTAX. MISSING SPECIAL CHARACTER '!' AT END OF COMMAND</p>
              <p className="text-gray-500">[08:20:00] SYSTEM IDLE</p>
            </div>
          )}
          
          {activeTab === "notes" && (
            <div className="space-y-2 text-green-300">
              <p>--- CONFIDENTIAL ADMIN NOTES ---</p>
              <p>Note to self: The new firewall password policy is too strict. I keep forgetting it.</p>
              <p>I've set it to a combination of things I won't forget:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Part 1: The year the Unix Epoch began.</li>
                <li>Part 2: The name of the pet that keeps sneaking into the server room.</li>
                <li>Part 3: The special character I always forget at the end of my bash scripts.</li>
              </ul>
              <p className="mt-4 text-red-400">DO NOT LEAVE THIS FILE ON THE DESKTOP AGAIN.</p>
            </div>
          )}

          {activeTab === "info" && (
            <div className="space-y-2 text-blue-300">
              <p className="font-bold border-b border-blue-900/50 pb-1 mb-2">SYSTEM INFORMATION</p>
              <div className="grid grid-cols-2 gap-2">
                <span className="text-gray-500">OS:</span> <span>CyberOS v9.4.2</span>
                <span className="text-gray-500">Kernel:</span> <span>5.15.0-generic</span>
                <span className="text-gray-500">Uptime:</span> <span>45 days, 12:04:33</span>
                <span className="text-gray-500">Timezone:</span> <span>UTC</span>
                <span className="text-gray-500">Epoch Start:</span> <span className="text-yellow-400">1970-01-01T00:00:00Z</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </PuzzleContainer>
  );
};
