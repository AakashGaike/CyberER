import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Monitor, Server, Router, Shield, ArrowRight, Network } from "lucide-react";
import { Reorder } from "framer-motion";

const initialComponents = [
  { id: "C", name: "CLIENT", icon: Monitor },
  { id: "S", name: "SWITCH", icon: Network },
  { id: "R", name: "ROUTER", icon: Router },
  { id: "F", name: "FIREWALL", icon: Shield },
  { id: "D", name: "DATABASE SERVER", icon: Server },
];

export const Puzzle4 = () => {
  const puzzle = PUZZLES[3];
  
  // Shuffle initially so it's not solved
  const [items, setItems] = useState(() => {
    const shuffled = [...initialComponents];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  });

  const currentSequence = items.map(item => item.id).join("");

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="space-y-6">
        <div className="bg-black/40 border border-green-900 p-4 rounded-lg">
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
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>
        
        <div className="bg-green-900/10 p-4 rounded border border-green-900/50 text-center relative">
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
