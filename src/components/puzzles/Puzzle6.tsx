import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { FileText, Search, Fingerprint } from "lucide-react";

export const Puzzle6 = () => {
  const puzzle = PUZZLES[5];
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLogs, setSelectedLogs] = useState<number[]>([]);
  const [correlated, setCorrelated] = useState(false);

  const logs = [
    "[10:21:44] Login success from 192.168.1.22",
    "[10:21:50] Session established for user: admin",
    "[10:22:11] File upload from 192.168.1.40: report.pdf",
    "[10:22:30] Database query executed by 192.168.1.22",
    "[10:23:02] Failed login attempt from 10.0.0.5",
    "[10:23:05] Failed login attempt from 10.0.0.5",
    "[10:23:10] Failed login attempt from 10.0.0.5",
    "[10:23:15] Account locked: user_test",
    "[10:24:00] System health check: OK",
    "[10:24:11] Unauthorized login from 192.168.1.105",
    "[10:24:15] Session established for user: unknown",
    "[10:24:20] Directory scanning detected from 192.168.1.105",
    "[10:24:45] File download: /etc/config from 192.168.1.22",
    "[10:25:10] API request from 192.168.1.40: GET /users",
    "[10:25:19] Access denied from 10.0.0.5",
    "[10:25:30] Password reset requested for user: admin",
    "[10:26:00] Privilege escalation attempt from 192.168.1.105",
    "[10:26:05] Sudo command executed: root access requested",
    "[10:26:10] Process spawned: /bin/bash",
    "[10:26:20] Network scan initiated from 192.168.1.22",
    "[10:26:45] Firewall block triggered from 192.168.1.105",
    "[10:26:50] Connection dropped: 192.168.1.105",
    "[10:27:00] System alert: High CPU usage",
    "[10:27:15] Backup process started"
  ];

  const suspiciousIndices = [9, 16, 20]; // The 3 logs with 192.168.1.105 doing bad things

  const toggleLog = (index: number) => {
    if (correlated) return;
    if (selectedLogs.includes(index)) {
      setSelectedLogs(selectedLogs.filter(i => i !== index));
    } else {
      if (selectedLogs.length < 3) {
        setSelectedLogs([...selectedLogs, index]);
      }
    }
  };

  const handleCorrelate = () => {
    const isCorrect = selectedLogs.length === 3 && selectedLogs.every(i => suspiciousIndices.includes(i));
    if (isCorrect) {
      setCorrelated(true);
    } else {
      setSelectedLogs([]);
      // could show an error state if we want
    }
  };

  const filteredLogs = logs.map((log, index) => ({ log, index })).filter(item => 
    item.log.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-4 border border-green-900 rounded font-mono text-sm text-green-400 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] h-96 flex flex-col relative">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-4 border-b border-green-800 pb-2">
            <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span className="font-bold">SERVER_LOGS.TXT</span>
            </div>
            
            <div className="flex-1 flex justify-center items-center gap-2">
                <div className="text-xs text-yellow-500 bg-yellow-900/20 px-2 py-1 border border-yellow-500/30">
                  EVIDENCE SELECTED: {selectedLogs.length}/3
                </div>
                {selectedLogs.length === 3 && !correlated && (
                  <button onClick={handleCorrelate} className="text-xs bg-green-900/50 border border-green-500 px-3 py-1 hover:bg-green-600 hover:text-black font-bold">
                    CORRELATE
                  </button>
                )}
            </div>

            <div className="flex items-center gap-2">
                <Search className="w-3 h-3 text-green-600" />
                <input 
                    type="text" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="FILTER LOGS..."
                    className="bg-black border border-green-800 text-xs p-1 text-green-500 focus:outline-none focus:border-green-500 w-32 md:w-48"
                />
            </div>
        </div>
        
        <div className={`flex-1 overflow-y-auto custom-scrollbar space-y-1 pr-2 ${correlated ? 'opacity-50 blur-sm pointer-events-none' : ''}`}>
            {filteredLogs.map(({ log, index }) => {
                const isSelected = selectedLogs.includes(index);
                return (
                  <div 
                    key={index} 
                    onClick={() => toggleLog(index)}
                    className={`p-1 font-mono text-xs md:text-sm border-l-2 cursor-pointer transition-colors ${
                      isSelected 
                        ? "border-yellow-500 bg-yellow-900/30 text-yellow-300" 
                        : "border-transparent hover:bg-green-900/20 text-green-500"
                    }`}
                  >
                      <span className="opacity-50 mr-2 w-6 inline-block text-right">{index + 1}</span>
                      {log}
                  </div>
                );
            })}
            {filteredLogs.length === 0 && (
                <div className="text-center text-gray-600 italic mt-4">NO MATCHES FOUND</div>
            )}
        </div>

        {correlated && (
          <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
            <div className="bg-black/95 border border-green-500 p-6 shadow-[0_0_30px_rgba(34,197,94,0.3)] text-center max-w-sm w-full">
              <Fingerprint className="w-12 h-12 text-green-500 mx-auto mb-4 animate-pulse" />
              <h3 className="text-lg font-bold text-green-400 mb-2 border-b border-green-900 pb-2">THREAT ACTOR IDENTIFIED</h3>
              <p className="text-xs text-green-300 mb-4">Correlation confirmed. The attacker performed unauthorized login, attempted privilege escalation, and eventually triggered a firewall block.</p>
              <div className="bg-green-900/30 border border-green-500/50 p-3 font-mono text-center">
                <span className="text-gray-400">TARGET_IP: </span>
                <span className="text-green-400 font-bold tracking-widest bg-black px-2 py-1">192.168.1.105</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </PuzzleContainer>
  );
};
