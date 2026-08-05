// src/components/LeaderboardPlayerCard.jsx
import React from "react";

const rankStyles = {
  1: {
    wrapper: "border-yellow-300 bg-gradient-to-br from-yellow-50 to-white",
    badge: "bg-yellow-400 text-white",
    avatar: "bg-yellow-100 text-yellow-600",
    time: "text-yellow-600",
    label: "Champion",
  },
  2: {
    wrapper: "border-blue-200 bg-gradient-to-br from-blue-50 to-white",
    badge: "bg-slate-400 text-white",
    avatar: "bg-blue-100 text-blue-600",
    time: "text-blue-600",
    label: "Runner Up",
  },
  3: {
    wrapper: "border-orange-200 bg-gradient-to-br from-orange-50 to-white",
    badge: "bg-orange-400 text-white",
    avatar: "bg-orange-100 text-orange-600",
    time: "text-orange-500",
    label: "Third Place",
  },
};

const LeaderboardPlayerCard = ({ player, rank }) => {
  const style = rankStyles[rank];

  if (!player) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-2xl">
          —
        </div>
        <p className="font-semibold text-slate-400">No Player</p>
        <p className="mt-2 text-sm text-slate-400">No time recorded</p>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-3xl border p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${style.wrapper}`}
    >
      <div
        className={`absolute -top-4 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full text-lg font-black shadow-md ${style.badge}`}
      >
        {rank}
      </div>

      <div
        className={`mx-auto mt-3 flex h-20 w-20 items-center justify-center rounded-full text-3xl font-black ${style.avatar}`}
      >
        {player.username?.charAt(0)?.toUpperCase() || "P"}
      </div>

      <p className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-400">
        {style.label}
      </p>

      <h3 className="mt-1 text-2xl font-black text-slate-900">
        {player.fullName || player.username}
      </h3>

      <p className="mt-1 text-sm font-bold text-slate-400">
        @{player.username}
      </p>

      <p className={`mt-3 text-4xl font-black ${style.time}`}>
        {player.bestTime}s
      </p>

      <p className="mt-2 text-sm font-semibold text-slate-500">
        Path {player.path} • {player.laps} Lap{player.laps > 1 ? "s" : ""}
      </p>
    </div>
  );
};

export default LeaderboardPlayerCard;
