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

const MatchDetailsModal = ({ match, onClose }) => {
  const lapWinners = Array.isArray(match.lap_winners) ? match.lap_winners : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 px-4 py-8">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Match Details</h2>

            <p className="mt-1 text-sm text-slate-500">Match ID: {match.id}</p>
          </div>

          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xl font-bold text-slate-500 transition hover:bg-slate-200"
          >
            ×
          </button>
        </div>

        <div className="mb-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="rounded-2xl bg-purple-50 p-4">
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl">
              👤
            </div>
            <p className="text-xs font-medium text-slate-500">Player 1</p>
            <p className="text-lg font-bold text-slate-900">
              {match.player1FullName || match.player1 || "-"}
            </p>
            <p className="text-xs font-semibold text-slate-400">
              @{match.player1}
            </p>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-500">
            VS
          </div>

          <div className="rounded-2xl bg-green-50 p-4 text-right">
            <div className="ml-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl">
              👤
            </div>
            <p className="text-xs font-medium text-slate-500">Player 2</p>
            <p className="text-lg font-bold text-slate-900">
              {match.player2FullName || match.player2 || "-"}
            </p>
            <p className="text-xs font-semibold text-slate-400">
              @{match.player2}
            </p>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 sm:grid-cols-3">
          <InfoBox label="Total Laps" value={match.lap_count || 0} />
          <InfoBox label="Winner" value={match.finalWinnerFullName || getFinalWinner(match)} green />
          <InfoBox label="Path" value={`Path ${match.path || "-"}`} />
        </div>

        {match.isPenalty ? (
          <div className="mb-6 rounded-2xl bg-red-50 p-5 text-center">
            <p className="text-sm font-bold uppercase tracking-wide text-red-500">
              Penalty Decision
            </p>

            <p className="mt-2 text-lg font-bold text-red-700">
              Winner decided by penalty cause
            </p>

            <p className="mt-2 text-sm font-semibold text-red-500">
              {getPenaltyMessage(match)}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-xs font-medium text-slate-500">
                  {match.player1} Penalty
                </p>

                <p className="mt-1 text-2xl font-black text-slate-900">
                  {match.player1_penalty || 0}
                </p>
              </div>

              <div className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-xs font-medium text-slate-500">
                  {match.player2} Penalty
                </p>

                <p className="mt-1 text-2xl font-black text-slate-900">
                  {match.player2_penalty || 0}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-6">
            <h3 className="mb-3 text-lg font-bold text-slate-900">
              Lap Winners
            </h3>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              {lapWinners.length === 0 ? (
                <div className="p-4 text-center text-slate-500">
                  No lap winners available
                </div>
              ) : (
                lapWinners.map((winner, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between px-4 py-3 ${
                      index !== lapWinners.length - 1
                        ? "border-b border-slate-200"
                        : ""
                    }`}
                  >
                    <span className="font-medium text-slate-600">
                      Lap {index + 1} Winner
                    </span>

                    <span className="font-bold text-slate-900">
                      {winner || "Pending"}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        <div className="rounded-2xl bg-green-50 p-5 text-center">
          <p className="text-sm font-medium text-slate-500">Final Winner</p>

          <p className="mt-1 text-2xl font-bold text-green-600">
            {getFinalWinner(match)}
          </p>
        </div>
      </div>
    </div>
  );
};

const InfoBox = ({ label, value, green }) => {
  return (
    <div className="border-b border-slate-200 p-4 text-center last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
      <p className="text-xs font-medium text-slate-500">{label}</p>

      <p
        className={`mt-1 text-lg font-bold ${
          green ? "text-green-600" : "text-slate-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
};

export default MatchDetailsModal;
