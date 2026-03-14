import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Shield, AlertTriangle, Activity } from "lucide-react";

export const Puzzle10 = () => {
  const puzzle = PUZZLES[9];
  const [selectedRule, setSelectedRule] = useState<string | null>(null);

  const rules = [
    { id: "A", text: "ALLOW TCP 443" },
    { id: "B", text: "DENY TCP 80" },
    { id: "C", text: "ALLOW UDP 53" },
    { id: "D", text: "ALLOW TCP 22" },
    { id: "E", text: "DENY TCP 21" }
  ];

  const logs = [
    "[10:21] HTTP request from attacker",
    "[10:22] HTTPS connection successful",
    "[10:23] DNS query successful",
    "[10:24] FTP request blocked"
  ];

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Panel 1: Firewall Rules */}
        <div className="bg-black/90 p-6 border border-green-900/50 rounded shadow-[inset_0_0_30px_rgba(0,255,0,0.1)]">
          <div className="flex items-center gap-2 text-green-500 mb-4 border-b border-green-900 pb-2">
              <Shield className="w-5 h-5" />
              <span className="font-bold font-mono">FIREWALL RULES</span>
          </div>

          <div className="space-y-2">
              {rules.map((rule) => (
                  <div 
                      key={rule.id}
                      className={`p-3 border rounded cursor-pointer transition-colors font-mono text-sm ${
                          selectedRule === rule.id 
                              ? "bg-green-900/40 border-green-500 text-green-400" 
                              : "bg-gray-900/50 border-gray-800 text-gray-400 hover:border-green-500/50 hover:text-green-500"
                      }`}
                      onClick={() => setSelectedRule(rule.id)}
                  >
                      <div className="flex items-center gap-3">
                          <span className="font-bold text-green-600">Rule {rule.id}:</span>
                          <span>{rule.text}</span>
                      </div>
                  </div>
              ))}
          </div>
        </div>

        {/* Panel 2: Traffic Logs */}
        <div className="bg-black/90 p-6 border border-red-900/50 rounded shadow-[inset_0_0_30px_rgba(220,38,38,0.1)]">
          <div className="flex items-center gap-2 text-red-500 mb-4 border-b border-red-900 pb-2">
              <Activity className="w-5 h-5" />
              <span className="font-bold font-mono">TRAFFIC LOGS</span>
          </div>

          <div className="space-y-2 font-mono text-sm">
              {logs.map((log, index) => (
                  <div 
                      key={index}
                      className={`p-2 border-l-2 ${log.includes("blocked") || log.includes("attacker") ? "border-red-500 bg-red-900/10 text-red-400" : "border-green-500 bg-green-900/10 text-green-400"}`}
                  >
                      {log}
                  </div>
              ))}
          </div>
          
          <div className="mt-6 p-3 bg-yellow-900/20 border border-yellow-700/50 rounded flex items-start gap-2 text-yellow-500 text-xs font-mono">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <p>Determine which rule is actively blocking the attack based on the traffic logs.</p>
          </div>
        </div>
      </div>
      
      <div className="mt-4 text-xs text-green-600 font-mono text-center animate-pulse">
          ENTER THE RULE LETTER (A-E) THAT BLOCKS THE ATTACK.
      </div>
    </PuzzleContainer>
  );
};
