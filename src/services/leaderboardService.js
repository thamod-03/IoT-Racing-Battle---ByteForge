import { db } from "../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

const formatCreatedAt = (createdAt) => {
  if (!createdAt) return "-";

  if (createdAt?.toDate) {
    return createdAt.toDate().toLocaleString();
  }

  return "-";
};

const calculateTotalTime = (times, lapCount) => {
  if (!Array.isArray(times)) return null;

  const selectedTimes = times.slice(0, lapCount);

  if (selectedTimes.length !== lapCount) return null;

  const hasInvalidTime = selectedTimes.some((time) => {
    const numberTime = Number(time);
    return Number.isNaN(numberTime) || numberTime <= 0;
  });

  if (hasInvalidTime) return null;

  return selectedTimes.reduce((total, time) => total + Number(time), 0);
};

export const fetchLeaderboard = async (pathNumber, lapCount) => {
  const snapshot = await getDocs(collection(db, "matches"));

  const matches = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  const bestTimesByPlayer = {};

  matches.forEach((match) => {
    // Ignore penalty matches
    if (match.isPenalty === true) return;

    const matchPath = Number(match.path);
    const matchLapCount = Number(match.lap_count);

    // Must match selected path exactly
    if (matchPath !== Number(pathNumber)) return;

    // Must match selected lap count exactly
    if (matchLapCount !== Number(lapCount)) return;

    const lapTimes = match.lap_times || {};
    const players = [match.player1, match.player2].filter(Boolean);

    players.forEach((username) => {
      const playerLapTimes = lapTimes[username];

      const totalTime = calculateTotalTime(playerLapTimes, Number(lapCount));

      if (totalTime === null) return;

      if (
        !bestTimesByPlayer[username] ||
        totalTime < bestTimesByPlayer[username].bestTime
      ) {
        bestTimesByPlayer[username] = {
          username,
          bestTime: totalTime,
          path: matchPath,
          laps: matchLapCount,
          matchId: match.id,
          finalWinner: match.final_winner || match.finalwinner || "",
          lastAchieved: formatCreatedAt(match.created_at),
        };
      }
    });
  });

  return Object.values(bestTimesByPlayer).sort(
    (a, b) => a.bestTime - b.bestTime,
  );
};
