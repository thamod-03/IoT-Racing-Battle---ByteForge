import React, { useEffect, useRef, useState } from "react";
import { rtdb } from "../firebaseConfig";
import { ref, onValue, update } from "firebase/database";
import { saveFinishedRace } from "../services/raceResultService";

const RacePage = () => {
  const [race, setRace] = useState(null);
  const [countdown, setCountdown] = useState(0);
  const countdownIntervalRef = useRef(null);

  useEffect(() => {
    const raceRef = ref(rtdb, "/");

    const unsubscribe = onValue(raceRef, async (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setRace(null);
        return;
      }

      setRace(data);

      const player1Penalty = Number(data.player1_penalty || 0);
      const player2Penalty = Number(data.player2_penalty || 0);

      if (!data.finalwinner) {
        if (player1Penalty >= 100) {
          await update(ref(rtdb, "/"), {
            finalwinner: data.player2,
            race_status: "finished",
          });
          return;
        }

        if (player2Penalty >= 100) {
          await update(ref(rtdb, "/"), {
            finalwinner: data.player1,
            race_status: "finished",
          });
          return;
        }
      }

      const lapCount = Number(data.lap_selection || 0);
      const finalLapWinner = data[`lap${lapCount}winner`];

      if (finalLapWinner && !data.finalwinner) {
        await update(ref(rtdb, "/"), {
          finalwinner: finalLapWinner,
          race_status: "finished",
        });
        return;
      }

      if (
        data.race_status === "countdown" &&
        Number(data.countdown_value || 0) > 0 &&
        !countdownIntervalRef.current
      ) {
        setCountdown(Number(data.countdown_value));

        countdownIntervalRef.current = setInterval(async () => {
          setCountdown((prev) => {
            const next = prev - 1;

            if (next <= 0) {
              update(ref(rtdb, "/"), {
                race_status: "started",
                countdown_value: 0,
              });

              clearInterval(countdownIntervalRef.current);
              countdownIntervalRef.current = null;

              return 0;
            }

            update(ref(rtdb, "/"), {
              countdown_value: next,
            });

            return next;
          });
        }, 1000);
      }

      if (data.race_status !== "countdown" && countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }

      if (data.finalwinner && data.match_saved !== true) {
        await saveFinishedRace(data);
      }
    });

    return () => {
      unsubscribe();

      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  if (!race) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="font-medium text-gray-600">Loading race...</p>
      </div>
    );
  }

  const lapCount = Number(race.lap_selection || 0);

  const lapWinners = [];
  for (let i = 1; i <= lapCount; i++) {
    lapWinners.push({
      lap: i,
      winner: race[`lap${i}winner`] || "Pending",
    });
  }

  const player1Times = race.lap_times?.[race.player1] || [];
  const player2Times = race.lap_times?.[race.player2] || [];

  const player1Penalty = Number(race.player1_penalty || 0);
  const player2Penalty = Number(race.player2_penalty || 0);

  const isPenaltyRace = player1Penalty >= 100 || player2Penalty >= 100;

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto max-w-6xl rounded-2xl bg-white p-6 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-black text-slate-900">Current Race</h1>
          <p className="mt-2 font-medium text-slate-500">
            Live race status and telemetry
          </p>
        </div>

        {race.race_status === "countdown" && (
          <div className="mb-6 rounded-3xl bg-purple-50 p-8 text-center">
            <p className="text-sm font-black uppercase tracking-wide text-purple-500">
              Race Starting In
            </p>
            <p className="mt-3 text-7xl font-black text-purple-700">
              {countdown}
            </p>
            <p className="mt-3 font-semibold text-purple-500">
              Throttle locked until countdown finishes
            </p>
          </div>
        )}

        {race.race_status === "started" && (
          <div className="mb-6 rounded-2xl bg-green-50 p-5 text-center">
            <p className="text-2xl font-black text-green-600">Race Started!</p>
          </div>
        )}

        {race.race_status === "finished" && (
          <div className="mb-6 rounded-2xl bg-slate-50 p-5 text-center">
            <p className="text-2xl font-black text-slate-800">Race Finished</p>
          </div>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <PlayerCard
            player={race.player1}
            label="Player 1"
            color="purple"
            lapTimes={player1Times}
            penalty={player1Penalty}
          />

          <div className="rounded-xl bg-gray-50 p-4 text-center text-gray-800">
            <p className="text-sm font-medium">Racing Path</p>
            <p className="mt-2 text-2xl font-black">
              Path {race.path_selection}
            </p>
            <p className="mt-2 text-sm font-medium text-slate-500">
              {race.lap_selection} Lap{race.lap_selection > 1 ? "s" : ""}
            </p>
          </div>

          <PlayerCard
            player={race.player2}
            label="Player 2"
            color="green"
            lapTimes={player2Times}
            penalty={player2Penalty}
          />
        </div>

        <div className="mb-6">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Lap Winners</h2>

          {isPenaltyRace ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center">
              <p className="font-black text-red-600">
                Winner decided by penalty cause
              </p>
              <p className="mt-2 text-sm font-semibold text-red-500">
                {player1Penalty >= 100
                  ? `${race.player1} reached 100 penalty points`
                  : `${race.player2} reached 100 penalty points`}
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-gray-200">
              {lapWinners.map((lap, idx) => (
                <div
                  key={lap.lap}
                  className={`flex items-center justify-between px-4 py-3 ${
                    idx !== lapWinners.length - 1
                      ? "border-b border-gray-200"
                      : ""
                  }`}
                >
                  <span className="font-medium text-gray-600">
                    Lap {lap.lap} Winner
                  </span>

                  <span
                    className={`font-bold ${
                      lap.winner === "Pending"
                        ? "text-gray-400"
                        : "text-gray-900"
                    }`}
                  >
                    {lap.winner}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {race.finalwinner && (
          <div className="rounded-xl bg-green-50 p-5 text-center">
            <p className="text-sm font-medium text-gray-500">Final Winner</p>

            <p className="mt-2 text-3xl font-black text-green-600">
              {race.finalwinner}
            </p>

            {race.match_saved && (
              <p className="mt-2 text-sm font-medium text-green-700">
                Match saved and player profiles updated
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const PlayerCard = ({ player, label, color, lapTimes = [], penalty = 0 }) => {
  const colors = {
    purple: "bg-purple-50 text-purple-800",
    green: "bg-green-50 text-green-800",
  };

  return (
    <div className={`rounded-xl p-4 text-center ${colors[color]}`}>
      <p className="text-sm font-medium">{label}</p>
      <p className="mt-2 text-2xl font-black">{player}</p>

      <div className="mt-4 rounded-xl bg-white/70 p-3">
        <p className="text-xs font-black uppercase tracking-wide text-slate-500">
          Penalty
        </p>
        <p
          className={`mt-1 text-xl font-black ${
            penalty >= 100 ? "text-red-600" : "text-slate-900"
          }`}
        >
          {penalty}
        </p>
      </div>

      {lapTimes.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-gray-600">Lap Times (sec)</p>

          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {lapTimes.map((time, idx) => (
              <span
                key={idx}
                className="rounded bg-white px-2 py-1 text-sm font-bold text-gray-900 shadow-sm"
              >
                {Number(time) > 0 ? `${time}s` : "-"}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RacePage;
