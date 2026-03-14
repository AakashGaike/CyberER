import React, { useState } from "react";
import { useGame } from "../context/GameContext";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Shield, User, TerminalSquare } from "lucide-react";
import Typewriter from "typewriter-effect";

export const Landing = () => {
  const { joinGame, loginAdmin } = useGame();
  
  // "selection" | "player" | "admin"
  const [view, setView] = useState<"selection" | "player" | "admin">("selection");
  
  // Player state
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [playerError, setPlayerError] = useState("");

  // Admin state
  const [password, setPassword] = useState("");
  const [adminError, setAdminError] = useState("");

  const handlePlayerJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    setPlayerError("");
    try {
      await joinGame(name);
    } catch (err: any) {
      console.error(err);
      const errorMessage = err.message || "CONNECTION FAILED";
      if (errorMessage.includes("insufficient permissions")) {
          setPlayerError("ACCESS DENIED: CHECK FIREBASE SECURITY RULES");
      } else if (errorMessage.includes("index")) {
          setPlayerError("DB ERROR: MISSING INDEX (CHECK CONSOLE)");
      } else {
          setPlayerError(`ERROR: ${errorMessage}`);
      }
      setLoading(false);
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError("");
    const success = loginAdmin(password);
    if (!success) {
      setAdminError("INVALID CREDENTIALS");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center flex-1 max-w-2xl mx-auto text-center space-y-8 p-4 min-h-screen">
      
      {/* Header Animation */}
      <div className="space-y-4 relative">
        <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full animate-pulse pointer-events-none"></div>
        <Shield className="w-24 h-24 mx-auto text-green-500 animate-pulse relative z-10" />
        <h1 className="text-4xl md:text-6xl font-bold text-green-400 glitch-text relative z-10" data-text="CYBER GUARD">
          CYBER GUARD
        </h1>
        <div className="text-lg md:text-xl text-red-500 font-mono font-bold animate-pulse">
          <Typewriter
            options={{
              strings: ["SYSTEM BREACH DETECTED", "INITIATE DEFENSE PROTOCOLS", "AWAITING AUTHORIZATION"],
              autoStart: true,
              loop: true,
              delay: 50,
              deleteSpeed: 30,
            }}
          />
        </div>
      </div>

      {/* Main Content Box */}
      <div className="bg-black/80 border border-green-800 p-6 md:p-8 rounded-lg backdrop-blur-sm w-full max-w-md mx-auto shadow-[0_0_30px_rgba(0,255,0,0.1)] relative overflow-hidden">
        {/* Scanline overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none z-0"></div>
        
        <div className="relative z-10">
          
          {view === "selection" && (
            <div className="space-y-4">
              <h2 className="text-green-500 font-bold mb-6 tracking-widest text-lg">SELECT DEPLOYMENT MODE</h2>
              <Button 
                onClick={() => setView("player")}
                className="w-full bg-green-900/40 hover:bg-green-600/80 border border-green-500 text-green-300 hover:text-black font-bold py-6 group transition-all"
              >
                <User className="w-5 h-5 mr-3 group-hover:animate-pulse" />
                AGENT DEPLOYMENT (PLAYER)
              </Button>
              <Button 
                onClick={() => setView("admin")}
                variant="outline"
                className="w-full border-green-800 text-green-700 hover:bg-green-900/20 hover:text-green-500 font-bold py-6 group transition-all"
              >
                <TerminalSquare className="w-5 h-5 mr-3 group-hover:animate-pulse" />
                COMMAND CENTER (ADMIN)
              </Button>
            </div>
          )}

          {view === "player" && (
            <form onSubmit={handlePlayerJoin} className="space-y-6">
              <div className="flex justify-between items-center mb-4">
                <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={() => setView("selection")}
                    className="text-green-700 hover:text-green-500 text-xs px-0"
                >
                    &lt; BACK TO SELECTION
                </Button>
              </div>
              <div className="space-y-2 text-left">
                <label htmlFor="name" className="text-xs uppercase tracking-widest text-green-600 font-bold">
                  Enter Agent Codename
                </label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="CODENAME"
                  className="text-center text-lg md:text-xl py-6 tracking-widest uppercase bg-black/50 border-green-700 focus:border-green-400 focus:ring-green-400/50"
                  autoComplete="off"
                  maxLength={15}
                />
                {playerError && <div className="text-red-500 text-xs font-bold animate-pulse">{playerError}</div>}
              </div>
              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={!name.trim() || loading}
                  className="w-full bg-green-600 hover:bg-green-500 text-black font-bold py-4 shadow-[0_0_20px_rgba(34,197,94,0.6)] hover:shadow-[0_0_30px_rgba(34,197,94,0.8)] transition-all duration-300"
                >
                  {loading ? "CONNECTING..." : "START MISSION"}
                </Button>
              </div>
            </form>
          )}

          {view === "admin" && (
            <form onSubmit={handleAdminLogin} className="space-y-6">
              <div className="flex justify-between items-center mb-4">
                <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={() => setView("selection")}
                    className="text-green-700 hover:text-green-500 text-xs px-0"
                >
                    &lt; BACK TO SELECTION
                </Button>
              </div>
              <div className="space-y-2 text-left">
                <label htmlFor="password" className="text-xs uppercase tracking-widest text-green-600 font-bold">
                  Enter Command Override Key
                </label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  className="text-center text-lg md:text-xl py-6 tracking-widest bg-black/50 border-green-700 focus:border-green-400 focus:ring-green-400/50"
                  autoComplete="off"
                />
                {adminError && <div className="text-red-500 text-xs font-bold animate-pulse">{adminError}</div>}
              </div>
              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={!password.trim()}
                  className="w-full bg-green-800 hover:bg-green-600 text-white font-bold py-4 transition-all duration-300"
                >
                  AUTHORIZE ACCESS
                </Button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};
