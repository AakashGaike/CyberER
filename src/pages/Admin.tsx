import React, { useState, useEffect } from "react";
import { useGame } from "../context/GameContext";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { subscribeToAllPlayers } from "../services/firebaseService";
import { Trash2, UserX, Clock, AlertTriangle, Download, Table } from "lucide-react";

export const Admin = () => {
  const { isAdmin, loginAdmin, removePlayer, resetSystem } = useGame();
  const [password, setPassword] = useState("");
  const [players, setPlayers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    let unsubscribe: () => void;
    if (isAdmin) {
      setLoading(true);
      unsubscribe = subscribeToAllPlayers((data) => {
        setPlayers(data);
        setLoading(false);
      });
    }
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [isAdmin]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginAdmin(password)) {
      alert("ACCESS DENIED");
    }
  };

  const handleReset = async () => {
    if (window.confirm("WARNING: This will delete ALL player data and reset the game state. Are you sure?")) {
      await resetSystem();
      alert("SYSTEM RESET COMPLETE");
    }
  };

  const handleRemovePlayer = async (playerId: string) => {
      if (window.confirm("Kick this player?")) {
          await removePlayer(playerId);
      }
  };

  const exportResults = () => {
      const headers = ["Rank,Player Name,Score,Completion Time (s),Status,Current Room,Penalty"];
      const sortedPlayers = [...players].sort((a, b) => {
          if (a.status === 'finished' && b.status !== 'finished') return -1;
          if (a.status !== 'finished' && b.status === 'finished') return 1;
          if (a.status === 'finished' && b.status === 'finished') {
              if (b.score !== a.score) return b.score - a.score;
              return a.completionTime - b.completionTime;
          }
          return b.currentRoom - a.currentRoom;
      });

      const rows = sortedPlayers.map((p, index) => {
          return `${index + 1},${p.name},${p.score || 0},${Math.floor((p.completionTime || 0) / 1000)},${p.status},${p.currentRoom},${p.penalty}`;
      });

      const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "mission_results.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 max-w-md mx-auto w-full space-y-6">
        <h1 className="text-3xl font-bold text-red-500 glitch-text" data-text="ADMIN ACCESS">ADMIN ACCESS</h1>
        <form onSubmit={handleLogin} className="w-full space-y-4">
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="ENTER PASSCODE"
            className="text-center text-lg tracking-widest border-red-500 text-red-500 placeholder:text-red-800 focus:ring-red-500"
          />
          <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold shadow-[0_0_15px_rgba(239,68,68,0.5)]">
            AUTHENTICATE
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto w-full py-8 space-y-8 px-4">
      
      {/* Control Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Game Status Card */}
        <div className="bg-black/80 border border-green-500/50 p-6 rounded-lg shadow-[0_0_20px_rgba(34,197,94,0.2)]">
            <h2 className="text-xl mb-4 flex items-center gap-2 text-green-400 font-bold">
                <Clock className="w-5 h-5" /> SYSTEM STATUS
            </h2>
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-gray-400">STATE:</span>
                    <span className="font-mono font-bold text-green-500 animate-pulse">
                        ONLINE
                    </span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-400">AGENTS:</span>
                    <span className="font-mono font-bold text-white">{players.length}</span>
                </div>
            </div>
        </div>

        {/* Actions Card */}
        <div className="bg-black/80 border border-green-500/50 p-6 rounded-lg shadow-[0_0_20px_rgba(34,197,94,0.2)] md:col-span-2">
            <h2 className="text-xl mb-4 flex items-center gap-2 text-green-400 font-bold">
                <AlertTriangle className="w-5 h-5" /> COMMAND CENTER
            </h2>
            <div className="flex flex-wrap gap-4">
                <Button 
                    onClick={handleReset} 
                    variant="outline" 
                    className="border-red-600 text-red-500 hover:bg-red-900/20 py-6 px-8 flex-1"
                >
                    <Trash2 className="w-6 h-6 mr-2" /> SYSTEM RESET
                </Button>

                <Button 
                    onClick={() => setShowResults(!showResults)} 
                    variant="outline" 
                    className="border-blue-600 text-blue-500 hover:bg-blue-900/20 py-6 px-8 flex-1"
                >
                    <Table className="w-6 h-6 mr-2" /> {showResults ? "HIDE RESULTS" : "VIEW RESULTS"}
                </Button>
            </div>
        </div>
      </div>

      {/* Results Panel */}
      {showResults && (
          <div className="bg-black/80 border border-blue-500/50 p-6 rounded-lg shadow-[0_0_20px_rgba(59,130,246,0.2)] animate-in fade-in slide-in-from-top-4">
              <div className="flex justify-between items-center mb-4 border-b border-blue-500/30 pb-2">
                  <h2 className="text-xl flex items-center gap-2 text-blue-400 font-bold">
                      <Table className="w-5 h-5" /> MISSION RESULTS
                  </h2>
                  <Button onClick={exportResults} className="bg-blue-600 hover:bg-blue-500 text-white">
                      <Download className="w-4 h-4 mr-2" /> EXPORT CSV
                  </Button>
              </div>
              
              <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-blue-300">
                      <thead className="bg-blue-900/20 text-blue-100 uppercase font-mono text-xs">
                          <tr>
                              <th className="p-3">Rank</th>
                              <th className="p-3">Agent</th>
                              <th className="p-3">Score</th>
                              <th className="p-3">Time</th>
                              <th className="p-3">Status</th>
                              <th className="p-3">Room</th>
                              <th className="p-3">Penalty</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-blue-900/30 font-mono">
                          {[...players].sort((a, b) => {
                              if (a.status === 'finished' && b.status !== 'finished') return -1;
                              if (a.status !== 'finished' && b.status === 'finished') return 1;
                              if (a.status === 'finished' && b.status === 'finished') {
                                  if (b.score !== a.score) return b.score - a.score;
                                  return a.completionTime - b.completionTime;
                              }
                              return b.currentRoom - a.currentRoom;
                          }).map((player, index) => (
                              <tr key={player.id} className="hover:bg-blue-900/10">
                                  <td className="p-3 font-bold text-white">#{index + 1}</td>
                                  <td className="p-3">{player.name}</td>
                                  <td className="p-3">{player.score || 0}</td>
                                  <td className="p-3">{player.status === 'finished' ? formatTime(player.completionTime) : '--:--'}</td>
                                  <td className="p-3">
                                      <span className={`px-2 py-1 rounded text-xs ${
                                          player.status === 'finished' ? 'bg-green-900/50 text-green-400' : 
                                          'bg-blue-900/50 text-blue-400'
                                      }`}>
                                          {player.status.toUpperCase()}
                                      </span>
                                  </td>
                                  <td className="p-3">ROOM {player.currentRoom}</td>
                                  <td className="p-3 text-red-400">{player.penalty}</td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </div>
      )}

      {/* Player List */}
      <div className="bg-black/50 border border-green-900 rounded-lg overflow-hidden">
        <div className="grid grid-cols-12 gap-2 md:gap-4 p-4 bg-green-900/20 border-b border-green-800 font-bold text-green-300 text-xs uppercase tracking-wider">
          <div className="col-span-3 md:col-span-3">Agent Name</div>
          <div className="col-span-2 md:col-span-2">Room</div>
          <div className="col-span-2 md:col-span-2">Score</div>
          <div className="col-span-2 md:col-span-2">Status</div>
          <div className="col-span-2 md:col-span-2">Time</div>
          <div className="col-span-1 md:col-span-1 text-right">Action</div>
        </div>

        <div className="divide-y divide-green-900/50 max-h-[600px] overflow-y-auto custom-scrollbar">
          {loading ? (
            <div className="p-8 text-center text-green-600 animate-pulse">SCANNING NETWORK...</div>
          ) : players.length === 0 ? (
            <div className="p-8 text-center text-green-600">NO ACTIVE SIGNALS DETECTED</div>
          ) : (
            players.map((player) => (
              <div key={player.id} className="grid grid-cols-12 gap-2 md:gap-4 p-4 items-center text-sm font-mono text-green-400 hover:bg-green-900/10 transition-colors">
                <div className="col-span-3 md:col-span-3 font-bold truncate flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${player.status === 'playing' ? 'bg-green-500 animate-pulse' : 'bg-blue-500'}`}></div>
                    {player.name}
                </div>
                <div className="col-span-2 md:col-span-2">
                  <span className="bg-green-900/40 px-2 py-1 rounded text-xs border border-green-500/30">
                    ROOM {player.currentRoom}
                  </span>
                </div>
                <div className="col-span-2 md:col-span-2">
                    {player.score || 0}
                </div>
                <div className="col-span-2 md:col-span-2">
                    <span className={`text-xs font-bold ${
                        player.status === 'finished' ? 'text-blue-400' : 'text-green-400'
                    }`}>
                        {player.status?.toUpperCase() || "UNKNOWN"}
                    </span>
                </div>
                <div className="col-span-2 md:col-span-2 opacity-70">
                    {player.status === 'finished' ? (
                        formatTime(player.completionTime)
                    ) : (
                        "--:--"
                    )}
                </div>
                <div className="col-span-1 md:col-span-1 text-right">
                    <Button 
                        onClick={() => handleRemovePlayer(player.id)} 
                        variant="ghost" 
                        className="text-red-500 hover:text-red-400 hover:bg-red-900/20 h-8 w-8 p-0"
                        title="Terminate Connection"
                    >
                        <UserX className="w-4 h-4" />
                    </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
