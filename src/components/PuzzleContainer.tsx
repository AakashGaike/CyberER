import React, { useState, useEffect, useRef } from "react";
import { useGame } from "../context/GameContext";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, HelpCircle } from "lucide-react";
import Typewriter from "typewriter-effect";

interface PuzzleContainerProps {
  puzzleId: number;
  title: string;
  description: string;
  hints?: string[];
  children?: React.ReactNode;
}

export const PuzzleContainer = ({
  puzzleId,
  title,
  description,
  hints,
  children,
}: PuzzleContainerProps) => {
  const { submitAnswer, score, penalty, useHint, playSound } = useGame();
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showHintConfirm, setShowHintConfirm] = useState(false);
  const [revealedHints, setRevealedHints] = useState<number[]>([]);
  const [tensionMessage, setTensionMessage] = useState("");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const tensionInterval = setInterval(() => {
      // 30% chance to show a message every 10 seconds if not successful
      if (Math.random() > 0.7 && status !== "success") {
        const messages = [
            "INTRUSION DETECTED...",
            "FIREWALL INTEGRITY DROPPING...",
            "TRACE IN PROGRESS...",
            "ENCRYPTION ROTATING...",
            "SECURITY PROTOCOLS ESCALATING...",
            "DETECTING ABNORMAL ACTIVITY...",
            "SYSTEM COMPROMISED..."
        ];
        setTensionMessage(messages[Math.floor(Math.random() * messages.length)]);
        setTimeout(() => setTensionMessage(""), 2500);
      }
    }, 10000);
    return () => clearInterval(tensionInterval);
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim() || isSubmitting || status === "error") return;

    setIsSubmitting(true);
    const success = await submitAnswer(answer);
    setIsSubmitting(false);

    if (success) {
      setStatus("success");
      setMessage("ACCESS GRANTED. DECRYPTING NEXT LAYER...");
    } else {
      setStatus("error");
      setMessage("ACCESS DENIED. SYSTEM LOCKOUT INITIATED.");
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setStatus("idle");
        setMessage("");
        setAnswer("");
      }, 5000);
    }
  };

  const handleRevealHint = () => {
    if (revealedHints.length >= (hints?.length || 0)) return;
    useHint();
    setRevealedHints([...revealedHints, revealedHints.length]);
    setShowHintConfirm(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 border border-green-800 bg-black/80 rounded-lg shadow-[0_0_20px_rgba(0,255,0,0.1)] relative overflow-hidden">
      {/* Glitch overlay on error */}
      <AnimatePresence>
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-red-900/20 z-0 pointer-events-none flex items-center justify-center"
          >
            <div className="text-red-500 font-bold text-9xl opacity-20 rotate-12">DENIED</div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 space-y-6">
        <div className="flex justify-between items-start border-b border-green-900 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-green-400 mb-1">
              LAYER {puzzleId}: {title}
            </h2>
            <div className="text-xs text-green-700 font-mono">
              SECURITY LEVEL: {puzzleId === 5 ? "MAXIMUM" : "HIGH"}
            </div>
            <AnimatePresence>
                {tensionMessage && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-500 text-xs mt-2 animate-pulse tracking-widest border border-red-500/30 bg-red-900/10 px-2 py-1 inline-block"
                  >
                    WARNING: {tensionMessage}
                  </motion.div>
                )}
            </AnimatePresence>
          </div>
          <div className="text-right flex gap-4">
            <div>
              <div className="text-xs text-green-600">SCORE</div>
              <div className="text-xl font-mono text-green-400">{score}</div>
            </div>
            <div>
              <div className="text-xs text-red-600">PENALTY</div>
              <div className="text-xl font-mono text-red-400">{penalty}</div>
            </div>
          </div>
        </div>

        <div className="text-green-300 font-mono leading-relaxed text-lg min-h-[80px]">
          <Typewriter
            onInit={(typewriter) => {
              typewriter.typeString(description).start();
            }}
            options={{
              delay: 30,
              cursor: "█",
            }}
          />
        </div>

        {children}

        {/* Hint System */}
        <div className="flex flex-col gap-2">
            {hints && hints.map((hint, index) => (
                revealedHints.includes(index) ? (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="bg-yellow-900/20 border-l-4 border-yellow-600 p-3 text-sm text-yellow-400 italic"
                    >
                        <span className="font-bold not-italic mr-2">HINT {index + 1}:</span>
                        {hint}
                    </motion.div>
                ) : null
            ))}
            
            {hints && revealedHints.length < hints.length && (
                <div className="flex justify-end">
                    {!showHintConfirm ? (
                        <Button 
                            type="button" 
                            variant="ghost" 
                            onClick={() => setShowHintConfirm(true)}
                            className="text-xs text-yellow-600 hover:text-yellow-400"
                        >
                            <HelpCircle className="w-4 h-4 mr-1" /> NEED A HINT? (+20s PENALTY)
                        </Button>
                    ) : (
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-red-400">CONFIRM PENALTY?</span>
                            <Button 
                                type="button" 
                                variant="outline" 
                                onClick={handleRevealHint}
                                className="text-xs border-red-500 text-red-500 hover:bg-red-900/20 h-6 px-2"
                            >
                                YES, REVEAL
                            </Button>
                            <Button 
                                type="button" 
                                variant="ghost" 
                                onClick={() => setShowHintConfirm(false)}
                                className="text-xs text-green-600 h-6 px-2"
                            >
                                CANCEL
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-green-900">
          <div className="flex gap-4">
            <Input
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                playSound("click");
              }}
              placeholder="ENTER DECRYPTION KEY"
              className="flex-1 text-lg py-6 font-mono tracking-widest"
              autoComplete="off"
              disabled={status === "success"}
            />
            <Button
              type="submit"
              disabled={status === "success" || isSubmitting || status === "error"}
              className={`min-w-[120px] font-bold text-lg ${
                status === "error" ? "bg-red-600 hover:bg-red-700 border-red-500 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? (
                <span className="animate-pulse">...</span>
              ) : status === "success" ? (
                <CheckCircle className="w-6 h-6" />
              ) : status === "error" ? (
                <XCircle className="w-6 h-6" />
              ) : (
                "DECRYPT"
              )}
            </Button>
          </div>
          
          <AnimatePresence>
            {message && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className={`text-center font-bold tracking-widest ${
                  status === "success" ? "text-green-400" : "text-red-500"
                }`}
              >
                {message}
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
};
