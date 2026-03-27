import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { ShieldAlert, AlertTriangle, CheckCircle, Database, Network, Key, Terminal } from "lucide-react";
import { useGame } from "../../context/GameContext";
import { motion, AnimatePresence } from "framer-motion";

export const Puzzle20 = () => {
  const puzzle = PUZZLES[19]; // Room 20 is index 19
  const { submitAnswer, playSound } = useGame();
  
  const [unlockPhrase, setUnlockPhrase] = useState("");
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [unlockSuccess, setUnlockSuccess] = useState(false);
  const [error, setError] = useState("");

  // Multi-tier unlocking state
  const [layersUnlocked, setLayersUnlocked] = useState(0);
  const [bypassing, setBypassing] = useState(false);

  const handleBypass = () => {
    if (bypassing) return;
    setBypassing(true);
    setTimeout(() => {
        setLayersUnlocked(prev => prev + 1);
        setBypassing(false);
    }, 1500);
  };

  const handleUnlock = async () => {
    if (!unlockPhrase.trim()) {
      setError("SYSTEM RESTORE PHRASE REQUIRED");
      return;
    }

    setIsUnlocking(true);
    setError("");
    playSound("click");

    const finalCode = unlockPhrase.trim();
    
    await new Promise((resolve) => setTimeout(resolve, 3000));

    const success = await submitAnswer(finalCode);
    
    if (success) {
      setUnlockSuccess(true);
      playSound("success");
    } else {
      setError("CRITICAL FAILURE. OVERRIDE REJECTED.");
      setIsUnlocking(false);
    }
  };

  const allUnlocked = layersUnlocked === 3;

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/95 border-2 border-red-900 rounded-xl shadow-[0_0_50px_rgba(220,38,38,0.2)] text-center relative overflow-hidden flex flex-col items-center justify-center p-6 min-h-[35rem]">
        
        <AnimatePresence>
          {unlockSuccess && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-50 bg-green-500 flex flex-col items-center justify-center text-black"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
              >
                <CheckCircle className="w-32 h-32 mb-4" />
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-black tracking-widest mb-2 px-4 text-center">SYSTEM SECURED</h1>
              <p className="font-mono font-bold text-xl md:text-2xl mt-4 bg-black text-green-500 px-6 py-2 rounded">THREAT ELIMINATED</p>
            </motion.div>
          )}
        </AnimatePresence>

        <ShieldAlert className={`w-16 h-16 mx-auto mb-4 ${isUnlocking ? 'text-red-500 animate-spin' : (allUnlocked ? 'text-green-500 animate-pulse' : 'text-red-600')}`} />
        
        <h2 className={`text-2xl md:text-3xl font-black mb-8 tracking-widest glitch-text uppercase border-b pb-2 w-full max-w-lg ${allUnlocked ? 'text-green-400 border-green-900' : 'text-red-500 border-red-900'}`} data-text="MASTER SYSTEM LOCK">
            MASTER SYSTEM LOCK
        </h2>

        {/* Phase 1: Security Bypass */}
        {!allUnlocked && (
            <div className="w-full max-w-lg space-y-4 mb-8">
                <div className="text-red-400 font-mono text-sm mb-6 animate-pulse">
                    ACCESS TO CORE ARCHIVES IS ENCRYPTED.<br/>BYPASS SECURITY LAYERS COMPROMISED BY ATTACKER.
                </div>
                
                {[
                    { id: 1, name: "ARCHIVE NODE ALPHA", icon: Database },
                    { id: 2, name: "FIREWALL REGISTRY", icon: Network },
                    { id: 3, name: "ROOT DIRECTORY", icon: Terminal }
                ].map((layer, index) => {
                    const isUnlocked = layersUnlocked > index;
                    const isCurrent = layersUnlocked === index;
                    return (
                        <div key={layer.id} className={`p-4 border font-mono flex items-center justify-between transition-colors ${
                            isUnlocked ? 'border-green-500/50 bg-green-900/20 text-green-400' :
                            (isCurrent ? 'border-yellow-500 bg-yellow-900/20 text-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.2)]' : 'border-gray-800 bg-gray-900/50 text-gray-600 opacity-50')
                        }`}>
                            <div className="flex items-center gap-3">
                                <layer.icon className="w-5 h-5"/>
                                <span className="font-bold">{layer.name}</span>
                            </div>
                            
                            {isUnlocked ? (
                                <CheckCircle className="w-5 h-5 text-green-500" />
                            ) : (
                                isCurrent && (
                                     <button 
                                        onClick={handleBypass}
                                        disabled={bypassing}
                                        className="bg-yellow-600 hover:bg-yellow-500 text-black px-3 py-1 font-bold text-xs"
                                     >
                                         {bypassing ? 'BYPASSING...' : 'BYPASS LAYER'}
                                     </button>
                                )
                            )}
                        </div>
                    );
                })}
            </div>
        )}

        {/* Phase 2: Decrypted Clues & Final Input */}
        {allUnlocked && (
            <div className="flex flex-col gap-4 mb-8 max-w-lg mx-auto bg-green-900/10 p-4 md:p-6 rounded border border-green-500/30 animate-in fade-in zoom-in duration-500 w-full">
                <h3 className="text-green-500 font-black tracking-widest border-b border-green-900/50 pb-2 mb-2 flex items-center justify-center gap-2">
                    <Key className="w-5 h-5" /> RECONSTRUCT PHRASE
                </h3>
                
                <div className="flex items-start gap-3 bg-black/60 p-3 rounded border-l-2 border-green-500">
                    <div className="text-left font-mono">
                        <div className="text-[10px] text-green-700 font-bold mb-1">DECRYPTED.LOG [NODE_ALPHA]</div>
                        <div className="text-xs md:text-sm text-green-300">"Specter fears one thing."</div>
                    </div>
                </div>
                
                <div className="flex items-start gap-3 bg-black/60 p-3 rounded border-l-2 border-green-500">
                    <div className="text-left font-mono">
                        <div className="text-[10px] text-green-700 font-bold mb-1">DECRYPTED.LOG [REGISTRY]</div>
                        <div className="text-xs md:text-sm text-green-300">"The firewall message earlier said: GUARD MODE ACTIVE."</div>
                    </div>
                </div>

                <div className="flex items-start gap-3 bg-black/60 p-3 rounded border-l-2 border-green-500">
                    <div className="text-left font-mono">
                        <div className="text-[10px] text-green-700 font-bold mb-1">DECRYPTED.LOG [ROOT]</div>
                        <div className="text-xs md:text-sm text-green-300">"The protocol protecting the system shares the same name."</div>
                    </div>
                </div>
                
                <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-700/50 text-left text-xs font-mono text-yellow-500 rounded flex gap-2">
                    <AlertTriangle className="w-5 h-5 shrink-0"/>
                    <span>Combine these clues to form the 3-word final system restore protocol.</span>
                </div>
            </div>
        )}

        <div className="mb-6 max-w-lg mx-auto w-full transition-opacity duration-500" style={{opacity: allUnlocked ? 1 : 0.3, pointerEvents: allUnlocked ? 'auto' : 'none'}}>
            <input 
              type="text" 
              value={unlockPhrase} 
              onChange={(e) => setUnlockPhrase(e.target.value.toUpperCase())}
              className="w-full bg-black border-2 border-green-700 text-green-400 text-center font-mono py-4 text-sm md:text-xl tracking-widest focus:outline-none focus:border-green-400 placeholder:text-green-900 transition-colors"
              placeholder="ENTER RESTORE PROTOCOL"
              disabled={isUnlocking || unlockSuccess || !allUnlocked}
            />
        </div>

        {error && (
          <div className="text-red-500 font-bold mb-4 font-mono animate-pulse bg-red-900/20 px-4 py-2 w-full max-w-lg">
            {error}
          </div>
        )}

        <button
          onClick={handleUnlock}
          disabled={isUnlocking || unlockSuccess || !allUnlocked || !unlockPhrase}
          className={`w-full max-w-lg py-4 font-black text-xl tracking-widest transition-all duration-300 ${
            !allUnlocked ? 'bg-gray-900 text-gray-700 border border-gray-800 cursor-not-allowed' :
            (isUnlocking 
              ? 'bg-red-800 text-white cursor-wait animate-pulse' 
              : 'bg-green-600 hover:bg-green-500 text-black hover:shadow-[0_0_30px_rgba(34,197,94,0.6)]')
          }`}
        >
          {isUnlocking ? 'EXECUTING RESTORE...' : 'VERIFY PROTOCOL'}
        </button>
      </div>
      
      {/* Hide the default form only when unlocked or overriding entirely */}
      <style>{`
        form { display: none !important; }
      `}</style>
    </PuzzleContainer>
  );
};
