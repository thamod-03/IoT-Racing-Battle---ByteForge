import React from "react";

const getFinalWinner = (match) => {
  return match.final_winner || match.finalwinner || "Pending";
};

const getPenaltyMessage = (match) => {
  const p1Penalty = Number(match.player1_penalty || 0);
  const p2Penalty = Number(match.player2_penalty || 0);

  if (p1Penalty >= 100) {
    return `${
      match.player1FullName || match.player1
    } reached 100 penalty points`;
  }

  if (p2Penalty >= 100) {
    return `${
      match.player2FullName || match.player2
    } reached 100 penalty points`;
  }

  return "Winner decided by penalty cause";
};

const MatchCard = ({ match, displayNumber, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="rounded-lg bg-blue-50 px-3 py-1 text-sm font-bold text-blue-600">
          #{displayNumber}
        </span>

        <span className="truncate rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
          ID: {match.id}
        </span>
      </div>

      <div className="mb-5 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div>
          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-purple-50 text-xl">
            👤
          </div>
          <p className="text-xs font-medium text-slate-500">Player 1</p>
          <p className="font-bold text-slate-900">
            {match.player1FullName || match.player1 || "-"}
          </p>

          <p className="text-xs font-semibold text-slate-400">
            @{match.player1}
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-500">
          VS
        </div>

        <div className="text-right">
          <div className="ml-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-green-50 text-xl">
            👤
          </div>
          <p className="text-xs font-medium text-slate-500">Player 2</p>
          <p className="font-bold text-slate-900">
            {match.player2FullName || match.player2 || "-"}
          </p>

          <p className="text-xs font-semibold text-slate-400">
            @{match.player2}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 border-t border-slate-200 pt-4 text-center">
        <div>
          <p className="text-xs font-medium text-slate-500">Laps</p>
          <p className="font-bold text-slate-900">{match.lap_count || 0}</p>
        </div>

        {match.isPenalty ? (
          <div className="border-x border-slate-200">
            <p className="text-xs font-medium text-slate-500">Result</p>
            <p className="font-bold text-red-600">Penalty</p>
          </div>
        ) : (
          <div className="border-x border-slate-200">
            <p className="text-xs font-medium text-slate-500">Winner</p>
            <p className="font-bold text-green-600">
              {match.finalWinnerFullName || getFinalWinner(match)}
            </p>
          </div>
        )}

        <div>
          <p className="text-xs font-medium text-slate-500">Path</p>
          <p className="font-bold text-slate-900">Path {match.path || "-"}</p>
        </div>
      </div>

      {match.isPenalty && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-600">
          {getPenaltyMessage(match)}
        </p>
      )}
    </button>
  );
};

export default MatchCard;
