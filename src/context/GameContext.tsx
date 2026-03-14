import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Player, createPlayer, getPlayer, updatePlayerProgress, finishGame, subscribeToLeaderboard, subscribeToPlayer, deletePlayer, resetGameData } from "../services/firebaseService";
import { isFirebaseConfigured } from "../firebaseConfig";
import { checkAnswer } from "../puzzleLogic";

interface GameContextType {
  player: Player | null;
  currentRoom: number;
  timer: number;
  leaderboard: Player[];
  score: number;
  penalty: number;
  isAdmin: boolean;
  loading: boolean;
  setPlayer: (player: Player | null) => void;
  joinGame: (name: string) => Promise<void>;
  submitAnswer: (answer: string) => Promise<boolean>;
  useHint: () => void;
  logout: () => void;
  loginAdmin: (password: string) => boolean;
  removePlayer: (playerId: string) => Promise<void>;
  playSound: (type: "click" | "error" | "success" | "typing") => void;
  resetSystem: () => Promise<void>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
};

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [player, setPlayer] = useState<Player | null>(null);
  const [currentRoom, setCurrentRoom] = useState(1);
  const [timer, setTimer] = useState(0);
  const [leaderboard, setLeaderboard] = useState<Player[]>([]);
  const [score, setScore] = useState(0);
  const [penalty, setPenalty] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeLeaderboard: () => void = () => {};

    try {
      unsubscribeLeaderboard = subscribeToLeaderboard((players) => {
        setLeaderboard(players);
      });
    } catch (error) {
      console.error("Leaderboard subscription failed:", error);
    }

    // Load state from localStorage (for fast start) and sync with Firestore.
    const initializePlayer = async () => {
      const savedPlayer = localStorage.getItem("player");
      if (!savedPlayer) {
        setLoading(false);
        return;
      }

      try {
        const parsedPlayer: Player = JSON.parse(savedPlayer);
        if (parsedPlayer?.id) {
          const remotePlayer = await getPlayer(parsedPlayer.id);
          if (remotePlayer) {
            setPlayer(remotePlayer);
            setCurrentRoom(remotePlayer.currentRoom);
            setScore(remotePlayer.score);
            setPenalty(remotePlayer.penalty);

            localStorage.setItem("player", JSON.stringify(remotePlayer));
            localStorage.setItem("currentRoom", remotePlayer.currentRoom.toString());
            localStorage.setItem("score", remotePlayer.score.toString());
            localStorage.setItem("penalty", remotePlayer.penalty.toString());
          } else {
            // Player record removed or reset
            setPlayer(null);
            setCurrentRoom(1);
            setScore(0);
            setPenalty(0);
            localStorage.clear();
          }
        } else {
          setPlayer(parsedPlayer);
          const savedRoom = localStorage.getItem("currentRoom");
          const savedScore = localStorage.getItem("score");
          const savedPenalty = localStorage.getItem("penalty");
          if (savedRoom) setCurrentRoom(parseInt(savedRoom));
          if (savedScore) setScore(parseInt(savedScore));
          if (savedPenalty) setPenalty(parseInt(savedPenalty));
        }
      } catch (e) {
        console.error("Failed to parse saved player", e);
      } finally {
        setLoading(false);
      }
    };

    initializePlayer();

    return () => {
      unsubscribeLeaderboard();
    };
  }, []);

  useEffect(() => {
    if (!player?.id) return;

    const unsubscribePlayer = subscribeToPlayer(player.id, (remotePlayer) => {
      if (!remotePlayer) {
        // Player removed by admin or reset
        setPlayer(null);
        setCurrentRoom(1);
        setScore(0);
        setPenalty(0);
        localStorage.clear();
        return;
      }

      setPlayer(remotePlayer);
      setCurrentRoom(remotePlayer.currentRoom);
      setScore(remotePlayer.score);
      setPenalty(remotePlayer.penalty);

      localStorage.setItem("player", JSON.stringify(remotePlayer));
      localStorage.setItem("currentRoom", remotePlayer.currentRoom.toString());
      localStorage.setItem("score", remotePlayer.score.toString());
      localStorage.setItem("penalty", remotePlayer.penalty.toString());
    });

    return () => unsubscribePlayer();
  }, [player?.id]);

  // Global Timer Logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (player && player.status !== "finished" && currentRoom <= 20) {
      interval = setInterval(() => {
        const now = Date.now();
        const start = player.startTime;
        if (start) {
            // Calculate elapsed time in seconds
            const diffInSeconds = Math.floor((now - start) / 1000);
            setTimer(diffInSeconds);
        }
      }, 250);
    } else if (player?.status === "finished" || currentRoom === 21) {
        // Stop timer
        if (player && player.completionTime) {
            setTimer(Math.floor(player.completionTime / 1000));
        }
    } else if (!player) {
        setTimer(0);
    }

    return () => clearInterval(interval);
  }, [player, currentRoom]);

  const joinGame = async (name: string) => {
    if (!isFirebaseConfigured) {
      throw new Error("FIREBASE CONFIG MISSING (Check .env file)");
    }
    try {
      const newPlayer = await createPlayer(name);
      setPlayer(newPlayer);
      setCurrentRoom(1);
      setScore(0);
      setPenalty(0);
      
      localStorage.setItem("player", JSON.stringify(newPlayer));
      localStorage.setItem("currentRoom", "1");
      localStorage.setItem("score", "0");
      localStorage.setItem("penalty", "0");
      
      setLoading(false);
    } catch (error) {
      console.error("Failed to join game:", error);
      throw error;
    }
  };

  const playSound = (type: "click" | "error" | "success" | "typing") => {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    const now = ctx.currentTime;
    
    if (type === "click") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.1);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === "error") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.linearRampToValueAtTime(100, now + 0.3);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === "success") {
      osc.type = "square";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554, now + 0.1);
      osc.frequency.setValueAtTime(659, now + 0.2);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === "typing") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    }
  };

  const submitAnswer = async (answer: string): Promise<boolean> => {
    if (currentRoom === 21) return false;

    const isCorrect = checkAnswer(currentRoom, answer);

    if (isCorrect) {
      playSound("success");
      
      const newScore = score + 100;

      if (currentRoom < 20) {
        const nextRoom = currentRoom + 1;
        if (player?.id) {
          await updatePlayerProgress(player.id, nextRoom, newScore, penalty);
        }
        
        setTimeout(() => {
          setScore(newScore);
          localStorage.setItem("score", newScore.toString());
          setCurrentRoom(nextRoom);
          localStorage.setItem("currentRoom", nextRoom.toString());
          if (player) {
            const updatedPlayer = { ...player, currentRoom: nextRoom, score: newScore, status: "playing" as const };
            setPlayer(updatedPlayer);
            localStorage.setItem("player", JSON.stringify(updatedPlayer));
          }
        }, 2000);
      } else {
        if (player?.id) {
          await finishGame(player.id, newScore, penalty, player.startTime);
        }
        
        setTimeout(() => {
          setScore(newScore);
          localStorage.setItem("score", newScore.toString());
          setCurrentRoom(21);
          localStorage.setItem("currentRoom", "21");
          if (player) {
            const finishedPlayer = { ...player, status: "finished" as const, score: newScore, currentRoom: 21 };
            setPlayer(finishedPlayer);
            localStorage.setItem("player", JSON.stringify(finishedPlayer));
          }
        }, 2000);
      }
      return true;
    } else {
      playSound("error");
      return false;
    }
  };

  const useHint = async () => {
    const penaltyAmount = 10;
    const newPenalty = penalty + penaltyAmount;
    setPenalty(newPenalty);
    localStorage.setItem("penalty", newPenalty.toString());
    
    if (player?.id) {
        await updatePlayerProgress(player.id, currentRoom, score, newPenalty);
    }
  };

  const logout = () => {
    setPlayer(null);
    setCurrentRoom(1);
    setTimer(0);
    setScore(0);
    setPenalty(0);
    localStorage.clear();
  };

  const resetSystem = async () => {
      await resetGameData();
      logout();
  };

  const loginAdmin = (password: string) => {
    if (password === "admin123") {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const removePlayer = async (playerId: string) => {
      await deletePlayer(playerId);
  };

  return (
    <GameContext.Provider
      value={{
        player,
        currentRoom,
        timer,
        leaderboard,
        score,
        penalty,
        isAdmin,
        loading,
        setPlayer,
        joinGame,
        submitAnswer,
        useHint,
        logout,
        loginAdmin,
        removePlayer,
        playSound,
        resetSystem
      }}
    >
      {children}
    </GameContext.Provider>
  );
};
