// src/pages/LeaderboardPage.jsx
import React, { useEffect, useState } from "react";
import { fetchLeaderboard } from "../services/leaderboardService";
import LeaderboardPlayerCard from "../components/LeaderboardPlayerCard";
import LeaderboardTable from "../components/LeaderboardTable";
import { fetchFullNameByUsername } from "../services/UserService";

const LeaderboardPage = () => {
  const [path, setPath] = useState(1);
  const [laps, setLaps] = useState(1);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, [path, laps]);

  const loadLeaderboard = async () => {
    setLoading(true);

    try {
      const data = await fetchLeaderboard(path, laps);

      const dataWithNames = await Promise.all(
        data.map(async (player) => {
          const fullName = await fetchFullNameByUsername(player.username);

          return {
            ...player,
            fullName,
          };
        }),
      );

      setLeaderboard(dataWithNames);
    } catch (error) {
      console.error("Leaderboard error:", error);
      setLeaderboard([]);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-blue-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Main Container */}
        <div className="rounded-4xl border border-white/70 bg-white/80 p-5 shadow-xl backdrop-blur-xl sm:p-8">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-100 text-3xl">
              🏆
            </div>

            <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Leaderboard
            </h1>

            <p className="mt-3 text-lg font-medium text-slate-500">
              Ranked by best total time. Lowest time wins.
            </p>
          </div>

          {/* Active Tab */}
          <div className="mb-8 rounded-2xl border border-slate-200 bg-slate-50 p-2">
            <div className="rounded-xl bg-blue-100 px-5 py-4 text-center text-lg font-black text-blue-700 shadow-sm">
              🏁 Best Time Leaderboard
            </div>
          </div>

          {/* Filters */}
          <div className="mb-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <label className="mb-2 block text-sm font-black uppercase tracking-wide text-slate-400">
                Racing Path
              </label>

              <select
                value={path}
                onChange={(e) => setPath(Number(e.target.value))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-lg font-bold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
              >
                {[1, 2, 3].map((item) => (
                  <option key={item} value={item}>
                    Path {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <label className="mb-2 block text-sm font-black uppercase tracking-wide text-slate-400">
                Lap Count
              </label>

              <select
                value={laps}
                onChange={(e) => setLaps(Number(e.target.value))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-lg font-bold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
              >
                {[1, 2, 3, 4, 5].map((item) => (
                  <option key={item} value={item}>
                    {item} Lap{item > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>

            {/* <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
              <p className="text-sm font-black uppercase tracking-wide text-blue-500">
                Ranked By
              </p>

              <h3 className="mt-2 text-2xl font-black text-blue-700">
                Best Total Time
              </h3>

              <p className="mt-1 text-sm font-semibold text-blue-500">
                Sum of lap_times. Lowest is best.
              </p>
            </div> */}
          </div>

          {/* Top 3 */}
          {loading ? (
            <div className="py-16 text-center">
              <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
              <p className="font-semibold text-slate-500">
                Loading leaderboard...
              </p>
            </div>
          ) : (
            <>
              <div className="mb-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
                <div className="lg:pt-10">
                  <LeaderboardPlayerCard player={leaderboard[1]} rank={2} />
                </div>

                <div>
                  <LeaderboardPlayerCard player={leaderboard[0]} rank={1} />
                </div>

                <div className="lg:pt-10">
                  <LeaderboardPlayerCard player={leaderboard[2]} rank={3} />
                </div>
              </div>

              {/* Table */}
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">
                    All Racers
                  </h2>
                  <p className="mt-1 text-sm font-medium text-slate-500">
                    Path {path} • {laps} Lap{laps > 1 ? "s" : ""} ranking
                  </p>
                </div>

                <button
                  onClick={loadLeaderboard}
                  className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-black text-white shadow-md transition hover:bg-blue-700"
                >
                  Refresh
                </button>
              </div>

              <LeaderboardTable leaderboard={leaderboard} />

              {/* <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm font-medium text-slate-500">
                ℹ️ Best time is calculated by adding selected lap times from
                each player’s <span className="font-black">lap_times</span>{" "}
                record. The lowest total time is ranked first.
              </div> */}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
