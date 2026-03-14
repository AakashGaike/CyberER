import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Eye } from "lucide-react";

export const Puzzle8 = () => {
  const puzzle = PUZZLES[7];
  const [showMetadata, setShowMetadata] = useState(false);

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="space-y-4">
        <div className="bg-black/50 p-2 border border-green-900 rounded flex justify-center">
            <img 
                src={puzzle.imageUrl} 
                alt="Steganography Puzzle" 
                className="max-w-full h-48 object-cover rounded opacity-80"
                referrerPolicy="no-referrer"
            />
        </div>
        
        <button 
            onClick={() => setShowMetadata(!showMetadata)}
            className="w-full py-2 bg-green-900/20 border border-green-500/50 text-green-400 text-xs hover:bg-green-900/40 flex items-center justify-center gap-2"
        >
            <Eye className="w-4 h-4" /> {showMetadata ? "HIDE METADATA" : "ANALYZE METADATA"}
        </button>

        {showMetadata && (
            <div className="bg-black/80 p-4 border border-green-500/30 rounded font-mono text-xs text-green-300 animate-in fade-in slide-in-from-top-2">
                <p>File: secret_image.jpg</p>
                <p>Size: 1.2 MB</p>
                <p>Dimensions: 1920x1080</p>
                <p>Camera: CyberCam 2077</p>
                <p className="text-green-500 font-bold mt-2">Comment: Hidden_Pass: R0hPU1Q=</p>
            </div>
        )}
      </div>
    </PuzzleContainer>
  );
};
