import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const MESSAGES = [
  "INITIALIZING BREACH PROTOCOL...",
  "FIREWALL DETECTED. ATTEMPTING BYPASS...",
  "ENCRYPTED TRAFFIC INTERCEPTED...",
  "ANALYZING NETWORK TOPOLOGY...",
  "ACCESSING SECURE VAULT...",
  "SYSTEM RESTORED."
];

export const StoryTransition = ({ room, onComplete }: { room: number, onComplete: () => void }) => {
  const [text, setText] = useState("");
  const fullText = MESSAGES[room - 1] || "LOADING...";
  const completedRef = useRef(false);

  useEffect(() => {
    let i = 0;
    completedRef.current = false;
    const interval = setInterval(() => {
      setText(fullText.substring(0, i + 1));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
        if (!completedRef.current) {
            completedRef.current = true;
            setTimeout(onComplete, 1000); // Reduced delay to 1s
        }
      }
    }, 30); // Faster typing speed (30ms)
    return () => clearInterval(interval);
  }, [fullText, onComplete]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full space-y-8 relative">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2 }}
          className="h-1 bg-green-500 mb-8"
        />
        <h2 className="text-4xl md:text-6xl font-bold text-green-500 font-mono glitch-text" data-text={text}>
          {text}
          <span className="animate-pulse">_</span>
        </h2>
        <div className="text-green-800 font-mono text-sm mt-4">
          SECURE CONNECTION ESTABLISHED.
        </div>
      </div>
    </div>
  );
};
