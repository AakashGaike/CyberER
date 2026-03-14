import { useState } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Folder, FileText, ArrowLeft } from "lucide-react";

export const Puzzle9 = () => {
  const puzzle = PUZZLES[8];
  const [currentPath, setCurrentPath] = useState("/var/www/html");
  
  const fileSystem: Record<string, { type: string; contents: string[] }> = {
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
        contents: ["passwd", "shadow", "nginx"]
    },
    "/etc/nginx": {
        type: "dir",
        contents: ["nginx.conf", "sites-enabled"]
    },
    "/home": {
        type: "dir",
        contents: ["admin", "guest"]
    },
    "/home/admin": {
        type: "dir",
        contents: [".bashrc", "notes.txt"]
    },
    "/var": {
        type: "dir",
        contents: ["log", "www"]
    },
    "/var/log": {
        type: "dir",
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
        contents: ["config.json"]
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
    if (fileSystem[newPath]) {
        setCurrentPath(newPath);
    }
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-4 border border-green-900 rounded font-mono text-sm text-green-400 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] h-64">
        <div className="mb-4 border-b border-green-800 pb-2 flex items-center gap-2">
            <span className="text-yellow-500">root@server:</span>
            <span className="text-blue-400">{currentPath}$</span>
        </div>
        
        <div className="grid grid-cols-1 gap-2">
            {currentPath !== "/var/www/html" && (
                <div 
                    onClick={() => navigate("..")}
                    className="flex items-center gap-2 cursor-pointer hover:bg-green-900/20 p-1 rounded text-blue-300"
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
                        }
                    }}
                    className={`flex items-center gap-2 p-1 rounded ${!item.includes(".") ? "cursor-pointer hover:bg-green-900/20 text-blue-300" : "text-gray-400"}`}
                >
                    {item.includes(".") ? <FileText className="w-4 h-4" /> : <Folder className="w-4 h-4" />}
                    {item}
                    {item === "config.json" && (
                        <span className="ml-auto text-xs text-green-600">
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
