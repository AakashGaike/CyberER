import { db } from "../firebaseConfig";
import { collection, addDoc, updateDoc, deleteDoc, doc, getDocs, getDoc, query, orderBy, onSnapshot } from "firebase/firestore";
import { isFirebaseConfigured } from "../firebaseConfig";

export interface Player {
  id?: string;
  name: string;
  status: "playing" | "finished";
  currentRoom: number;
  score: number;
  penalty: number;
  startTime: number;
  finishTime: number | null;
  completionTime: number | null;
}

const PLAYERS_COLLECTION = "players";

export const createPlayer = async (name: string): Promise<Player> => {
  if (!isFirebaseConfigured) throw new Error("FIREBASE CONFIG MISSING");
  try {
    const startTime = Date.now();
    const playerData: Player = {
      name,
      status: "playing",
      currentRoom: 1,
      score: 0,
      penalty: 0,
      startTime,
      finishTime: null,
      completionTime: null,
    };
    const docRef = await addDoc(collection(db, PLAYERS_COLLECTION), playerData);
    return { ...playerData, id: docRef.id };
  } catch (e) {
    console.error("Error adding document: ", e);
    throw e;
  }
};

export const getPlayer = async (playerId: string): Promise<Player | null> => {
  if (!isFirebaseConfigured) return null;
  try {
    const playerRef = doc(db, PLAYERS_COLLECTION, playerId);
    const snapshot = await getDoc(playerRef);
    if (snapshot.exists()) {
      return { ...snapshot.data() as Player, id: snapshot.id };
    }
    return null;
  } catch (error) {
    console.error("Error fetching player:", error);
    return null;
  }
};

export const updatePlayerProgress = async (playerId: string, room: number, score: number, penalty: number) => {
  const playerRef = doc(db, PLAYERS_COLLECTION, playerId);
  await updateDoc(playerRef, {
    currentRoom: room,
    score: score,
    penalty: penalty,
    status: "playing",
  });
};

export const finishGame = async (playerId: string, score: number, penalty: number, startTime: number) => {
  const playerRef = doc(db, PLAYERS_COLLECTION, playerId);
  const finishTime = Date.now();
  const completionTime = finishTime - startTime;
  await updateDoc(playerRef, {
    currentRoom: 21,
    status: "finished",
    score: score,
    penalty: penalty,
    finishTime: finishTime,
    completionTime: completionTime
  });
};

export const subscribeToLeaderboard = (callback: (players: Player[]) => void) => {
  if (!isFirebaseConfigured) return () => {};
  try {
      const q = query(
        collection(db, PLAYERS_COLLECTION)
      );
      return onSnapshot(q, (snapshot) => {
        const players: Player[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data() as Player;
          players.push({ ...data, id: doc.id });
        });
        
        // Client-side sorting to bypass composite index requirements
        players.sort((a, b) => {
            if (b.score !== a.score) {
                return b.score - a.score; // Highest score first
            }
            const timeA = a.status === "finished" && a.completionTime ? a.completionTime : Infinity;
            const timeB = b.status === "finished" && b.completionTime ? b.completionTime : Infinity;
            return timeA - timeB; // Fastest time first
        });

        callback(players.slice(0, 50));
      }, (error) => {
          console.error("Leaderboard snapshot error:", error);
      });
  } catch (error) {
      console.error("Error creating leaderboard query:", error);
      return () => {};
  }
};

export const subscribeToPlayer = (playerId: string, callback: (player: Player | null) => void) => {
  if (!isFirebaseConfigured) return () => {};
  const playerRef = doc(db, PLAYERS_COLLECTION, playerId);
  return onSnapshot(playerRef, (snapshot) => {
    if (!snapshot.exists()) {
      callback(null);
      return;
    }
    const data = snapshot.data() as Player;
    callback({ ...data, id: snapshot.id });
  }, (error) => {
    console.error("Player snapshot error:", error);
  });
};

export const subscribeToAllPlayers = (callback: (players: Player[]) => void) => {
    if (!isFirebaseConfigured) return () => {};
    const q = query(collection(db, PLAYERS_COLLECTION), orderBy("startTime", "desc"));
    return onSnapshot(q, (snapshot) => {
        const players: Player[] = [];
        snapshot.forEach((doc) => {
            const data = doc.data() as Player;
            players.push({ ...data, id: doc.id });
        });
        callback(players);
    });
};

export const getAllPlayers = async (): Promise<Player[]> => {
    if (!isFirebaseConfigured) throw new Error("FIREBASE CONFIG MISSING");
    const q = query(collection(db, PLAYERS_COLLECTION), orderBy("startTime", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ ...doc.data() as Player, id: doc.id }));
};

export const resetGameData = async () => {
    try {
        const q = query(collection(db, PLAYERS_COLLECTION));
        const snapshot = await getDocs(q);
        const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
        await Promise.all(deletePromises);
        console.log("Game data reset successfully");
    } catch (error) {
        console.error("Error resetting game data:", error);
        throw error;
    }
};

export const deletePlayer = async (playerId: string) => {
    try {
        await deleteDoc(doc(db, PLAYERS_COLLECTION, playerId));
    } catch (error) {
        console.error("Error deleting player:", error);
        throw error;
    }
};
