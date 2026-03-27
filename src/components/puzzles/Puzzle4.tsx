import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Monitor, Server, Router, Shield, ArrowRight, Network, Power } from "lucide-react";
import { Reorder, motion } from "framer-motion";

const initialComponents = [
  { id: "C", name: "CLIENT", icon: Monitor },
  { id: "S", name: "SWITCH", icon: Network },
  { id: "R", name: "ROUTER", icon: Router },
  { id: "F", name: "FIREWALL", icon: Shield },
  { id: "D", name: "DATABASE SERVER", icon: Server },
];

export const Puzzle4 = () => {
  const puzzle = PUZZLES[3];
  
  const [items, setItems] = useState(() => {
    const shuffled = [...initialComponents];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  });

  const [poweredNodes, setPoweredNodes] = useState<string[]>([]);
  const isPoweredOn = poweredNodes.length === initialComponents.length;

  const handlePowerToggle = (id: string) => {
    if (poweredNodes.includes(id)) {
      setPoweredNodes(poweredNodes.filter(n => n !== id));
    } else {
      setPoweredNodes([...poweredNodes, id]);
    }
  };

  const currentSequence = items.map(item => item.id).join("");

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="space-y-6">
        
        {!isPoweredOn && (
          <div className="bg-red-900/10 border border-red-900/50 p-4 rounded text-center">
            <h3 className="text-red-500 font-bold mb-2 flex items-center justify-center gap-2">
              <Power className="w-5 h-5" /> SYSTEM NODES OFFLINE
            </h3>
            <p className="text-red-400 text-xs mb-4">Initialize all hardware nodes before configuring the topology.</p>
            <div className="flex justify-center gap-2 flex-wrap">
              {initialComponents.map(comp => (
                <button
                  key={comp.id}
                  onClick={() => handlePowerToggle(comp.id)}
                  className={`flex flex-col items-center justify-center p-3 border rounded w-24 transition-all duration-300 ${
                    poweredNodes.includes(comp.id) 
                    ? "bg-green-900/40 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)] text-green-400" 
                    : "bg-gray-900/50 border-gray-700 text-gray-500 hover:bg-gray-800"
                  }`}
                >
                  <comp.icon className={`w-6 h-6 mb-2 ${poweredNodes.includes(comp.id) ? "animate-pulse" : ""}`} />
                  <span className="text-[10px] text-center font-bold tracking-tighter">{comp.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <motion.div 
           initial={{ opacity: 0.5, filter: "grayscale(100%)" }}
           animate={{ 
             opacity: isPoweredOn ? 1 : 0.5, 
             filter: isPoweredOn ? "grayscale(0%)" : "grayscale(100%)",
             pointerEvents: isPoweredOn ? "auto" : "none"
           }}
           className="bg-black/40 border border-green-900 p-4 rounded-lg transition-all duration-1000 relative"
        >
          {!isPoweredOn && <div className="absolute inset-0 z-10"></div>}
          <h3 className="text-green-500 font-bold mb-4 text-center">DRAG AND DROP TO REORDER COMPONENTS</h3>
          
          <Reorder.Group 
            axis="y" 
            values={items} 
            onReorder={setItems} 
            className="space-y-2"
          >
            {items.map((item, index) => (
              <Reorder.Item 
                key={item.id} 
                value={item}
                className="flex items-center gap-4 bg-green-900/20 border border-green-700 p-4 rounded cursor-grab active:cursor-grabbing hover:bg-green-900/40 transition-colors"
              >
                <div className="text-green-500 font-mono font-bold w-6">{index + 1}.</div>
                <item.icon className="w-8 h-8 text-green-400" />
                <div className="flex-1">
                  <div className="font-bold text-green-300">[{item.id}] {item.name}</div>
                  <div className="text-xs text-green-700">NODE STATUS: ONLINE</div>
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </motion.div>
        
        <div className={`bg-green-900/10 p-4 rounded border border-green-900/50 text-center relative transition-opacity duration-1000 ${isPoweredOn ? 'opacity-100' : 'opacity-30'}`}>
            <div className="text-xs text-green-500 mb-2">CURRENT NETWORK FLOW</div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-green-400 font-mono text-sm md:text-base font-bold">
                {items.map((item, index) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <span>{item.name}</span>
                    {index < items.length - 1 && <ArrowRight className="w-4 h-4 text-green-700" />}
                  </div>
                ))}
            </div>
            <div className="mt-4 text-green-400 font-bold animate-pulse">
                CURRENT SEQUENCE: {currentSequence}
            </div>
        </div>
      </div>
    </PuzzleContainer>
  );
};
