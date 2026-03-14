import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { FileText, Search } from "lucide-react";

export const Puzzle6 = () => {
  const puzzle = PUZZLES[5];
  const [searchTerm, setSearchTerm] = useState("");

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
    "[10:27:15] Backup process started",
    "[10:27:30] Login success from 10.0.0.12",
    "[10:28:00] File modified: /var/log/auth.log",
    "[10:28:15] Service restarted: nginx",
    "[10:28:45] API request from 192.168.1.40: POST /data",
    "[10:29:00] Database connection lost",
    "[10:29:10] Database connection restored"
  ];

  const filteredLogs = logs.filter(log => 
    log.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-4 border border-green-900 rounded font-mono text-sm text-green-400 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] h-96 flex flex-col">
        <div className="flex items-center gap-2 mb-4 border-b border-green-800 pb-2">
            <FileText className="w-4 h-4" />
            <span className="font-bold">SERVER_LOGS.TXT</span>
            <div className="ml-auto flex items-center gap-2">
                <Search className="w-3 h-3 text-green-600" />
                <input 
                    type="text" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="FILTER LOGS..."
                    className="bg-black border border-green-800 text-xs p-1 text-green-500 focus:outline-none focus:border-green-500 w-48"
                />
            </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-1 pr-2">
            {filteredLogs.map((log, i) => {
                const isSuspicious = log.includes("Unauthorized") || log.includes("Privilege escalation") || log.includes("Firewall block");
                return (
                  <div key={i} className={`p-1 font-mono text-xs md:text-sm border-l-2 ${isSuspicious ? "border-red-500 bg-red-900/10 text-red-300" : "border-transparent hover:bg-green-900/20 text-green-500"}`}>
                      <span className="opacity-50 mr-2 w-6 inline-block text-right">{i + 1}</span>
                      {log}
                  </div>
                );
            })}
            {filteredLogs.length === 0 && (
                <div className="text-center text-gray-600 italic mt-4">NO MATCHES FOUND</div>
            )}
        </div>
      </div>
    </PuzzleContainer>
  );
};
