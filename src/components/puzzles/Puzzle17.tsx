import { useState, useRef, useEffect } from "react";
import { PuzzleContainer } from "../PuzzleContainer";
import { PUZZLES } from "../../puzzleLogic";
import { Terminal, Activity } from "lucide-react";

export const Puzzle17 = () => {
  const puzzle = PUZZLES[16]; // ID 17 is index 16
  const [inputLines, setInputLines] = useState<string[]>([]);
  const [command, setCommand] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (endRef.current) {
        endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [inputLines, isScanning]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim() || isScanning) return;

    const cmd = command.trim();
    setInputLines(prev => [...prev, `root@kali:~# ${cmd}`]);
    setCommand("");

    if (cmd === `nmap -sV target.specter.net` || cmd === `nmap target.specter.net`) {
        setIsScanning(true);
        setTimeout(() => {
            setInputLines(prev => [
                ...prev,
                "Starting Nmap 7.92 ( https://nmap.org ) at 2026-03-27 12:00 EDT",
                "Nmap scan report for target.specter.net (192.168.1.105)",
                "Host is up (0.0020s latency).",
                "Not shown: 996 closed tcp ports (reset)",
                "PORT    STATE SERVICE  VERSION",
                "22/tcp  open  ssh      OpenSSH 8.2p1 (protocol 2.0)",
                "25/tcp  open  smtp     Postfix smtpd",
                "80/tcp  open  http     nginx 1.18.0",
                "443/tcp open  ssl/http nginx 1.18.0",
                "",
                "Nmap done: 1 IP address (1 host up) scanned in 1.45 seconds"
            ]);
            setIsScanning(false);
        }, 2000);
    } else {
        setInputLines(prev => [...prev, `bash: ${cmd.split(' ')[0]}: command not found`]);
    }
  };

  return (
    <PuzzleContainer
      puzzleId={puzzle.id}
      title={puzzle.title}
      description={puzzle.description}
      hints={puzzle.hints}
    >
      <div className="bg-black/90 p-4 border border-green-500/50 rounded shadow-[inset_0_0_50px_rgba(0,0,0,0.8)] flex flex-col h-[20rem]">
        
        <div className="flex items-center gap-2 text-green-500 font-bold border-b border-green-900 pb-2 mb-4">
            <Terminal className="w-4 h-4" /> KALI_OS_SHELL
        </div>

        <div className="flex-1 overflow-y-auto font-mono text-xs md:text-sm text-green-400 space-y-1 custom-scrollbar">
            <div className="text-gray-500 mb-4">
               Welcome to Kali OS.<br/>
               To begin reconnaissance on the target, run the standard network mapper command.<br/>
               Target Domain: <span className="text-yellow-500">target.specter.net</span>
            </div>
            
            {inputLines.map((line, i) => (
                <div key={i} className={line.startsWith('root@kali') ? 'text-green-500 font-bold' : (line.includes('open') ? 'text-yellow-400' : 'text-gray-400')}>
                    {line}
                </div>
            ))}
            
            {isScanning && (
                <div className="text-yellow-500 flex items-center gap-2 mt-2">
                    <Activity className="w-4 h-4 animate-spin"/> Scanning...
                </div>
            )}
            <div ref={endRef} />
        </div>
        
        <form onSubmit={handleCommand} className="mt-4 flex flex-col sm:flex-row items-center font-mono text-sm border-t border-green-900 pt-2 gap-2">
            <div className="flex items-center w-full">
                <span className="text-green-500 font-bold mr-2 whitespace-nowrap">root@kali:~#</span>
                <input
                    type="text"
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    disabled={isScanning}
                    className="flex-1 bg-transparent border-none outline-none text-green-300 w-full focus:ring-0 focus:outline-none placeholder:text-green-900"
                    placeholder="ENTER COMMAND..."
                    autoComplete="off"
                    spellCheck="false"
                />
            </div>
            {/* The default puzzle form is hidden globally if needed, or we just rely on the PuzzleContainer input for the answer */}
        </form>
      </div>
      
    </PuzzleContainer>
  );
};
