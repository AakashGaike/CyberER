import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Shield, AlertTriangle, Activity, CheckCircle, XCircle } from "lucide-react";

export const Puzzle10 = () => {
  const puzzle = PUZZLES[9];
  const [selectedRule, setSelectedRule] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<"idle" | "testing" | "success" | "fail">("idle");

  const rules = [
    { id: "A", text: "ALLOW TCP 443" },
    { id: "B", text: "DENY TCP 80" },
    { id: "C", text: "ALLOW UDP 53" },
    { id: "D", text: "ALLOW TCP 22" },
    { id: "E", text: "DENY TCP 21" }
  ];

  const logs = [
    { text: "[10:21] HTTP request from attacker", match: "B" }, // HTTP uses port 80
    { text: "[10:22] HTTPS connection successful", match: "A" },
    { text: "[10:23] DNS query successful", match: "C" },
    { text: "[10:24] FTP request blocked", match: "E" }
  ];

  const testRule = () => {
    if (!selectedRule) return;
    setTestResult("testing");
    setTimeout(() => {
      if (selectedRule === "B") {
        setTestResult("success");
      } else {
        setTestResult("fail");
        setTimeout(() => setTestResult("idle"), 2000);
      }
    }, 1500);
  };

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
                              ? "bg-green-900/60 border-green-400 text-green-300 shadow-[0_0_15px_rgba(34,197,94,0.3)]" 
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
          <button 
            disabled={!selectedRule || testResult === "testing"}
            onClick={testRule}
            className={`mt-4 w-full py-2 font-bold tracking-widest transition-all ${
              !selectedRule ? 'bg-gray-900 text-gray-700 cursor-not-allowed border outline-none border-gray-800' : 'bg-green-900/40 border border-green-500 text-green-400 hover:bg-green-600 hover:text-black'
            }`}
          >
            {testResult === "testing" ? "TESTING SIMULATION..." : "TEST SELECTED RULE"}
          </button>
        </div>

        {/* Panel 2: Traffic Logs */}
        <div className="bg-black/90 p-6 border border-red-900/50 rounded shadow-[inset_0_0_30px_rgba(220,38,38,0.1)] relative">
          
          {testResult === "success" && (
            <div className="absolute inset-0 bg-black/80 z-10 flex flex-col items-center justify-center border-2 border-green-500 rounded p-4 text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mb-2 animate-bounce" />
              <div className="text-xl font-bold text-green-400 mb-2">RULE B CONFIRMED</div>
              <div className="text-sm text-green-300">Rule B (DENY TCP 80) successfully blocked the HTTP attack vector.</div>
            </div>
          )}

          {testResult === "fail" && (
            <div className="absolute inset-0 bg-red-900/30 z-10 flex flex-col items-center justify-center border-2 border-red-500 rounded p-4 text-center backdrop-blur-[2px]">
              <XCircle className="w-16 h-16 text-red-500 mb-2 animate-pulse" />
              <div className="text-xl font-bold text-red-400">TEST FAILED</div>
              <div className="text-sm text-red-300">Rule did not mitigate the primary attack vector.</div>
            </div>
          )}

          <div className="flex items-center gap-2 text-red-500 mb-4 border-b border-red-900 pb-2">
              <Activity className="w-5 h-5" />
              <span className="font-bold font-mono">TRAFFIC LOGS</span>
          </div>

          <div className="space-y-2 font-mono text-sm">
              {logs.map((log, index) => (
                  <div 
                      key={index}
                      className={`p-2 border-l-2 ${log.text.includes("attacker") ? "border-red-500 bg-red-900/20 text-red-400" : log.text.includes("blocked") ? "border-yellow-500 bg-yellow-900/10 text-yellow-500" : "border-gray-700 bg-gray-900/30 text-gray-500"}`}
                  >
                      {log.text}
                  </div>
              ))}
          </div>
          
          <div className="mt-6 p-3 bg-yellow-900/20 border border-yellow-700/50 rounded flex items-start gap-2 text-yellow-500 text-xs font-mono">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <p>Select a rule and run the simulator to find which rule applies to the attacker's vector.</p>
          </div>
        </div>
      </div>
      
      <div className={`mt-4 text-xs font-mono text-center ${testResult === "success" ? "text-green-500 animate-pulse font-bold" : "text-green-700"}`}>
          ENTER THE CORRECT RULE LETTER (A-E) BELOW.
      </div>
    </PuzzleContainer>
  );
};
