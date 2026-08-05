import { db, rtdb } from "../firebaseConfig";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  updateDoc,
  increment,
  serverTimestamp,
} from "firebase/firestore";
import { ref, update } from "firebase/database";

const getUserDocByUsername = async (username) => {
  const usersRef = collection(db, "users");
  const q = query(usersRef, where("username", "==", username));
  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  return snapshot.docs[0];
};

const buildLapWinners = (race, lapCount) => {
  if (Array.isArray(race.lap_winners)) {
    const arrayWinners = race.lap_winners.slice(0, lapCount);
    const hasAnyWinner = arrayWinners.some((winner) => winner);

    if (hasAnyWinner) return arrayWinners;
  }

  const winners = [];

  for (let i = 1; i <= lapCount; i++) {
    winners.push(race[`lap${i}winner`] || "");
  }

  return winners;
};

export const saveFinishedRace = async (race) => {
  if (!race || !race.finalwinner || race.match_saved === true) return;

  const player1 = race.player1;
  const player2 = race.player2;
  const winner = race.finalwinner;

  const lapCount = Number(race.lap_selection || 0);
  const pathNumber = Number(race.path_selection || 0);

  const player1Penalty = Number(race.player1_penalty || 0);
  const player2Penalty = Number(race.player2_penalty || 0);

  const isPenaltyMatch = player1Penalty >= 100 || player2Penalty >= 100;

  try {
    await addDoc(collection(db, "matches"), {
      player1,
      player2,

      final_winner: winner,

      lap_count: lapCount,
      path: pathNumber,

      lap_times: race.lap_times || {},

      lap_winners: isPenaltyMatch ? [] : buildLapWinners(race, lapCount),

      isPenalty: isPenaltyMatch,

      player1_penalty: player1Penalty,
      player2_penalty: player2Penalty,

      created_at: serverTimestamp(),
    });

    const player1Doc = await getUserDocByUsername(player1);
    const player2Doc = await getUserDocByUsername(player2);

    if (!player1Doc || !player2Doc) {
      console.error("One or both players not found in users collection");
      return;
    }

    const player1Updates = {
      matchPlayed: increment(1),
      [`paths.path${pathNumber}Matches`]: increment(1),
    };

    if (player1 === winner) {
      player1Updates.totalWin = increment(1);
      player1Updates[`paths.path${pathNumber}Wins`] = increment(1);
    }

    const player2Updates = {
      matchPlayed: increment(1),
      [`paths.path${pathNumber}Matches`]: increment(1),
    };

    if (player2 === winner) {
      player2Updates.totalWin = increment(1);
      player2Updates[`paths.path${pathNumber}Wins`] = increment(1);
    }

    await updateDoc(player1Doc.ref, player1Updates);
    await updateDoc(player2Doc.ref, player2Updates);

    await update(ref(rtdb, "/"), {
      match_saved: true,
    });

    console.log("Match saved. isPenalty:", isPenaltyMatch);
  } catch (error) {
    console.error("Error saving finished race:", error);
  }
};
