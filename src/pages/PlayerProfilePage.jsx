import React, { useState } from "react";
import { db } from "../firebaseConfig";
import {
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";

const PlayerProfilePage = () => {
  const [searchUsername, setSearchUsername] = useState("");
  const [player, setPlayer] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const searchPlayer = async (e) => {
    e.preventDefault();

    if (!searchUsername.trim()) {
      setMessage("Please enter a username");
      return;
    }

    setLoading(true);
    setMessage("");
    setPlayer(null);

    try {
      const usersRef = collection(db, "users");
      const q = query(
        usersRef,
        where("username", "==", searchUsername.trim().toLowerCase())
      );

      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        setMessage("Player not found");
        setLoading(false);
        return;
      }

      let playerData = null;

      snapshot.forEach((doc) => {
        playerData = {
          id: doc.id,
          ...doc.data(),
        };
      });

      setPlayer(playerData);
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong while searching");
    }

    setLoading(false);
  };

  const getWinRate = (wins, matches) => {
    if (!matches || matches === 0) return 0;
    return ((wins / matches) * 100).toFixed(1);
  };

  const getDominatedPath = (paths) => {
    if (!paths) return "No Data";

    const pathWins = [
      {
        name: "Path 1",
        wins: paths.path1Wins || 0,
      },
      {
        name: "Path 2",
        wins: paths.path2Wins || 0,
      },
      {
        name: "Path 3",
        wins: paths.path3Wins || 0,
      },
    ];

    const bestPath = pathWins.reduce((max, path) =>
      path.wins > max.wins ? path : max
    );

    if (bestPath.wins === 0) return "No Wins";

    return bestPath.name;
  };

  const getPathData = () => {
    if (!player?.paths) return [];

    return [
      {
        name: "Path 1",
        matches: player.paths.path1Matches || 0,
        wins: player.paths.path1Wins || 0,
        color: "bg-blue-600",
        softColor: "bg-blue-50",
        textColor: "text-blue-600",
      },
      {
        name: "Path 2",
        matches: player.paths.path2Matches || 0,
        wins: player.paths.path2Wins || 0,
        color: "bg-green-600",
        softColor: "bg-green-50",
        textColor: "text-green-600",
      },
      {
        name: "Path 3",
        matches: player.paths.path3Matches || 0,
        wins: player.paths.path3Wins || 0,
        color: "bg-orange-500",
        softColor: "bg-orange-50",
        textColor: "text-orange-500",
      },
    ];
  };

  const totalMatches = player?.matchPlayed || 0;
  const totalWins = player?.totalWin || 0;
  const winRate = getWinRate(totalWins, totalMatches);
  const dominatedPath = getDominatedPath(player?.paths);
  const pathData = getPathData();

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Player Profile
            </h1>
            <p className="mt-2 text-slate-500">
              Search and view player racing statistics
            </p>
          </div>

          <button
            onClick={() => window.history.back()}
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium text-blue-600 shadow-sm transition hover:bg-slate-50"
          >
            ← Back
          </button>
        </div>

        {/* Search Box */}
        <form
          onSubmit={searchPlayer}
          className="mb-8 rounded-2xl bg-white p-5 shadow-md"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={searchUsername}
              onChange={(e) => setSearchUsername(e.target.value)}
              placeholder="Search by username"
              className="flex-1 rounded-xl border border-slate-300 px-5 py-4 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>

          {message && (
            <p className="mt-4 text-center text-sm font-medium text-red-500">
              {message}
            </p>
          )}
        </form>

        {/* Empty State */}
        {!player && !loading && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-md">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-3xl">
              🏁
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Search a Player
            </h2>
            <p className="mt-2 text-slate-500">
              Enter a username to view player profile and performance.
            </p>
          </div>
        )}

        {player && (
          <>
            {/* Profile Card */}
            <div className="mb-8 rounded-2xl bg-white p-6 shadow-md sm:p-8">
              <div className="flex flex-col items-center gap-6 sm:flex-row sm:text-left">
                <div className="flex h-32 w-32 items-center justify-center rounded-full bg-blue-600 text-6xl font-bold text-white shadow-lg">
                  {player.firstName?.charAt(0)?.toUpperCase() || "P"}
                </div>

                <div className="text-center sm:text-left">
                  <h2 className="text-3xl font-bold text-slate-900">
                    {player.firstName} {player.lastName}
                  </h2>
                  <p className="mt-2 text-lg text-slate-500">
                    @{player.username}
                  </p>
                  <p className="mt-3 text-slate-500">
                    Player statistics overview
                  </p>
                </div>
              </div>
            </div>

            {/* Main Stats */}
            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                icon="🏁"
                title="Total Matches"
                value={totalMatches}
              />

              <StatCard
                icon="🏆"
                title="Total Wins"
                value={totalWins}
              />

              <StatCard
                icon="🛣️"
                title="Dominated Path"
                value={dominatedPath}
              />

              <StatCard
                icon="📈"
                title="Win Rate %"
                value={`${winRate}%`}
              />
            </div>

            {/* Path Performance */}
            <div className="rounded-2xl bg-white p-6 shadow-md sm:p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900">
                  Path Performance
                </h2>
                <p className="mt-1 text-slate-500">
                  Performance statistics for each racing path
                </p>
              </div>

              <div className="space-y-6">
                {pathData.map((path) => {
                  const pathRate = getWinRate(path.wins, path.matches);

                  return (
                    <div
                      key={path.name}
                      className="border-b border-slate-200 pb-6 last:border-b-0 last:pb-0"
                    >
                      <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[120px_1fr_100px_80px_80px]">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-full ${path.softColor} ${path.textColor}`}
                          >
                            🏎️
                          </div>
                          <span className="font-bold text-slate-900">
                            {path.name}
                          </span>
                        </div>

                        <div className="h-3 rounded-full bg-slate-200">
                          <div
                            className={`h-3 rounded-full ${path.color}`}
                            style={{ width: `${pathRate}%` }}
                          ></div>
                        </div>

                        <p className="text-sm font-medium text-slate-500">
                          {path.matches} Matches
                        </p>

                        <p className="text-sm font-medium text-slate-500">
                          {path.wins} Wins
                        </p>

                        <div
                          className={`rounded-lg px-3 py-2 text-center font-bold ${path.softColor} ${path.textColor}`}
                        >
                          {pathRate}%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value }) => {
  return (
    <div className="rounded-2xl bg-white p-6 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-3xl">
        {icon}
      </div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="mt-3 text-3xl font-bold text-slate-900">{value}</h3>
    </div>
  );
};

export default PlayerProfilePage;
