import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { rtdb } from "../firebaseConfig";
import { ref, update } from "firebase/database";

const LapSelectionPage = ({ users }) => {
  const navigate = useNavigate();
  const [laps, setLaps] = useState(1);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!users || users.length !== 2) {
      navigate("/login");
    }
  }, [users, navigate]);

  if (!users || users.length !== 2) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="font-medium text-gray-600">Redirecting to login...</p>
      </div>
    );
  }

  const startRace = async () => {
    if (!laps || laps < 1 || laps > 5) {
      setMessage("Please select a valid number of laps.");
      return;
    }

    const randomPath = Math.floor(Math.random() * 3) + 1;

    const lapTimes = {
      [users[0].username]: Array(laps).fill(0),
      [users[1].username]: Array(laps).fill(0),
    };

    await update(ref(rtdb, "/"), {
      player1: users[0].username,
      player2: users[1].username,

      path_selection: randomPath,
      lap_selection: laps,

      lap1winner: "",
      lap2winner: "",
      lap3winner: "",
      lap4winner: "",
      lap5winner: "",

      lap_times: lapTimes,
      lap_winners: Array(laps).fill(""),

      player1_penalty: 0,
      player2_penalty: 0,

      finalwinner: "",
      match_saved: false,

      race_status: "countdown",
      countdown_value: 3,
      race_block_reason: "",
    });

    navigate("/race");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-3xl text-purple-600">
            🏁
          </div>

          <h2 className="text-2xl font-bold text-gray-900">Select Laps</h2>

          <p className="mt-1 text-gray-500">
            Prepare for the race and select the number of laps
          </p>
        </div>

        <div className="mb-5 rounded-xl bg-slate-50 p-4 text-center">
          <p className="font-medium text-slate-700">
            Player 1:{" "}
            <span className="font-black text-slate-900">
              {users[0].username}
            </span>
          </p>

          <p className="mt-2 font-medium text-slate-700">
            Player 2:{" "}
            <span className="font-black text-slate-900">
              {users[1].username}
            </span>
          </p>
        </div>

        <label className="mb-2 block font-medium text-gray-700">
          Number of Laps
        </label>

        <select
          value={laps}
          onChange={(e) => setLaps(Number(e.target.value))}
          className="mb-5 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
        >
          {[1, 2, 3, 4, 5].map((lap) => (
            <option key={lap} value={lap}>
              {lap} Lap{lap > 1 ? "s" : ""}
            </option>
          ))}
        </select>

        {message && <p className="mb-4 text-center text-red-500">{message}</p>}

        <div className="mb-5 rounded-xl bg-blue-50 p-4 text-center text-sm text-blue-700">
          Path will be automatically selected from Path 1, Path 2, or Path 3.
        </div>

        <button
          onClick={startRace}
          className="w-full rounded-xl bg-purple-600 p-4 font-semibold text-white transition hover:bg-purple-700"
        >
          Start Race
        </button>
      </div>
    </div>
  );
};

export default LapSelectionPage;
