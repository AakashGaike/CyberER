import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Folder, FileText, ArrowLeft, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Puzzle9 = () => {
  const puzzle = PUZZLES[8];
  const [currentPath, setCurrentPath] = useState("/var/www/html");
  const [denied, setDenied] = useState<string | null>(null);
  
  const fileSystem: Record<string, { type: string; contents: string[]; locked?: boolean }> = {
    "/": {
        type: "dir",
        contents: ["bin", "etc", "home", "var"]
    },
    "/bin": {
        type: "dir",
        contents: ["bash", "ls", "cat"]
    },
    "/etc": {
        type: "dir",
        locked: true,
        contents: ["passwd", "shadow", "nginx"]
    },
    "/home": {
        type: "dir",
        contents: ["admin", "guest"]
    },
    "/home/admin": {
        type: "dir",
        locked: true,
        contents: [".bashrc", "notes.txt"]
    },
    "/home/guest": {
        type: "dir",
        contents: ["readme.txt"]
    },
    "/var": {
        type: "dir",
        contents: ["log", "www"]
    },
    "/var/log": {
        type: "dir",
        locked: true,
        contents: ["syslog", "auth.log"]
    },
    "/var/www": {
        type: "dir",
        contents: ["html", "backups"]
    },
    "/var/www/html": {
        type: "dir",
        contents: ["index.html", "style.css", "images", "api"]
    },
    "/var/www/html/images": {
        type: "dir",
        contents: ["logo.png", "bg.jpg"]
    },
    "/var/www/html/api": {
        type: "dir",
        contents: ["v1", "v2"]
    },
    "/var/www/html/api/v1": {
        type: "dir",
        contents: ["users.php", "auth.php"]
    },
    "/var/www/html/api/v2": {
        type: "dir",
        contents: ["graphql.js", "secret"]
    },
    "/var/www/html/api/v2/secret": {
        type: "dir",
        contents: ["config.json", "dummy.key"]
    }
  };

  const navigate = (item: string) => {
    if (item === "..") {
        const parts = currentPath.split("/");
        parts.pop();
        setCurrentPath(parts.join("/") || "/");
        return;
    }
    
    const newPath = currentPath === "/" ? `/${item}` : `${currentPath}/${item}`;
    
    if (fileSystem[newPath]?.locked) {
        setDenied(newPath);
        setTimeout(() => setDenied(null), 2000);
        return;
    }

    if (fileSystem[newPath]) {
        setCurrentPath(newPath);
    } else if (item.includes("dummy.key")) {
        setDenied("File is encrypted. Unreadable.");
        setTimeout(() => setDenied(null), 2000);
    }
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-4 border border-green-900 rounded font-mono text-sm text-green-400 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] h-72 relative overflow-hidden">
        
        <AnimatePresence>
            {denied && (
                <motion.div 
                    initial={{ opacity: 0, y: -20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0 }}
                    className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-900/90 border border-red-500 text-red-200 px-4 py-2 flex items-center gap-2 z-20 shadow-[0_0_20px_rgba(239,68,68,0.5)] whitespace-nowrap text-xs"
                >
                    <ShieldAlert className="w-4 h-4" /> PERMISSION DENIED: {denied}
                </motion.div>
            )}
        </AnimatePresence>

        <div className="mb-4 border-b border-green-800 pb-2 flex items-center gap-2">
            <span className="text-yellow-500">guest@server:</span>
            <span className="text-blue-400 truncate">{currentPath}$</span>
        </div>
        
        <div className="grid grid-cols-1 gap-2 overflow-y-auto max-h-48 custom-scrollbar">
            {currentPath !== "/" && (
                <div 
                    onClick={() => navigate("..")}
                    className="flex items-center gap-2 cursor-pointer hover:bg-green-900/20 p-1 rounded text-blue-300 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" /> ..
                </div>
            )}
            
            {fileSystem[currentPath]?.contents.map((item) => (
                <div 
                    key={item}
                    onClick={() => {
                        if (!item.includes(".")) {
                            navigate(item);
                        } else if (item === "dummy.key") {
                            navigate(item);
                        }
                    }}
                    className={`flex items-center gap-2 p-1 rounded transition-colors ${!item.includes(".") ? "cursor-pointer hover:bg-green-900/20 text-blue-300" : "text-gray-400 group"}`}
                >
                    {item.includes(".") ? <FileText className="w-4 h-4" /> : <Folder className="w-4 h-4" />}
                    {item}
                    {item === "config.json" && (
                        <span className="ml-auto text-xs text-green-500 bg-green-900/20 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                            {"{ \"root_password\": \"ROOT_ACCESS\" }"}
                        </span>
                    )}
                </div>
            ))}
        </div>
      </div>
    </PuzzleContainer>
  );
};
