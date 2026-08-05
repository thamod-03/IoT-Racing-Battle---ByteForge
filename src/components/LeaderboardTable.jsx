// src/components/LeaderboardTable.jsx
import React from "react";

const getRankBadge = (rank) => {
  if (rank === 1) return "bg-yellow-100 text-yellow-700";
  if (rank === 2) return "bg-slate-100 text-slate-600";
  if (rank === 3) return "bg-orange-100 text-orange-600";
  return "bg-slate-50 text-slate-500";
};

const LeaderboardTable = ({ leaderboard }) => {
  if (!leaderboard.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-3xl">
          🏁
        </div>
        <h3 className="text-xl font-black text-slate-900">No Results Found</h3>
        <p className="mt-2 text-slate-500">
          No completed race times found for this path and lap selection.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="hidden grid-cols-[90px_1.5fr_1fr_1fr_1fr_1.4fr] bg-slate-50 px-6 py-4 text-sm font-black uppercase tracking-wide text-slate-400 md:grid">
        <div>Rank</div>
        <div>Player</div>
        <div>Best Time</div>
        <div>Path</div>
        <div>Laps</div>
        <div>Last Achieved</div>
      </div>

      <div>
        {leaderboard.map((player, index) => {
          const rank = index + 1;

          return (
            <div
              key={`${player.username}-${rank}`}
              className="grid grid-cols-1 gap-4 border-t border-slate-100 px-6 py-5 transition hover:bg-slate-50 md:grid-cols-[90px_1.5fr_1fr_1fr_1fr_1.4fr] md:items-center"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl font-black ${getRankBadge(
                    rank,
                  )}`}
                >
                  #{rank}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-black text-blue-600">
                  {player.username?.charAt(0)?.toUpperCase() || "P"}
                </div>
                <div>
                  <p className="font-black text-slate-900">
                    {player.fullName || player.username}
                  </p>

                  <p className="text-sm font-semibold text-slate-400">
                    @{player.username}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-slate-400 md:hidden">
                  Best Time
                </p>
                <p className="text-2xl font-black text-blue-600">
                  {player.bestTime}s
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-slate-400 md:hidden">
                  Path
                </p>
                <p className="font-bold text-slate-700">Path {player.path}</p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-slate-400 md:hidden">
                  Laps
                </p>
                <p className="font-bold text-slate-700">
                  {player.laps} Lap{player.laps > 1 ? "s" : ""}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-slate-400 md:hidden">
                  Last Achieved
                </p>
                <p className="text-sm font-semibold text-slate-500">
                  {player.lastAchieved || "-"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LeaderboardTable;
