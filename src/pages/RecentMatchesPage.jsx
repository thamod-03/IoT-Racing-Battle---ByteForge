import React, { useEffect, useMemo, useState } from "react";
import { db } from "../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import MatchCard from "../components/MatchCard";
import MatchDetailsModal from "../components/MatchDetailsModal";
import { fetchFullNameByUsername } from "../services/UserService";

const RecentMatchesPage = () => {
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const matchesPerPage = 10;

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);

        const matchesRef = collection(db, "matches");
        const snapshot = await getDocs(matchesRef);

        const matchList = snapshot.docs.map((doc, index) => ({
          id: doc.id,
          matchNumber: index + 1,
          ...doc.data(),
        }));

        const matchesWithNames = await Promise.all(
          matchList.map(async (match) => {
            const player1FullName = await fetchFullNameByUsername(
              match.player1,
            );
            const player2FullName = await fetchFullNameByUsername(
              match.player2,
            );

            const finalWinnerUsername =
              match.final_winner || match.finalwinner || "";

            const finalWinnerFullName = finalWinnerUsername
              ? await fetchFullNameByUsername(finalWinnerUsername)
              : "Pending";

            return {
              ...match,
              player1FullName,
              player2FullName,
              finalWinnerFullName,
            };
          }),
        );

        setMatches(matchesWithNames.reverse());
      } catch (error) {
        console.error("Error fetching matches:", error);
        setMatches([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const totalPages = Math.ceil(matches.length / matchesPerPage);

  const paginatedMatches = useMemo(() => {
    const startIndex = (currentPage - 1) * matchesPerPage;
    const endIndex = startIndex + matchesPerPage;
    return matches.slice(startIndex, endIndex);
  }, [matches, currentPage]);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startItem =
    matches.length === 0 ? 0 : (currentPage - 1) * matchesPerPage + 1;

  const endItem = Math.min(currentPage * matchesPerPage, matches.length);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-slate-600 font-medium">Loading matches...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Recent Matches
            </h1>
            <p className="mt-2 text-slate-500">
              View and explore saved race match records
            </p>
          </div>

          <button
            onClick={() => window.history.back()}
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium text-blue-600 shadow-sm transition hover:bg-slate-50"
          >
            ← Back
          </button>
        </div>

        {/* Main Wrapper */}
        <div className="rounded-2xl bg-white p-5 shadow-md sm:p-6">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-slate-500">
              Showing {startItem} to {endItem} of {matches.length} matches
            </p>

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-600">
              10 per page
            </div>
          </div>

          {matches.length === 0 ? (
            <div className="py-16 text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-3xl">
                🏁
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                No Matches Found
              </h2>
              <p className="mt-2 text-slate-500">
                Firestore match records will appear here after matches are saved.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {paginatedMatches.map((match, index) => (
                  <MatchCard
                    key={match.id}
                    match={match}
                    displayNumber={
                      (currentPage - 1) * matchesPerPage + index + 1
                    }
                    onClick={() => setSelectedMatch(match)}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ← Previous
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => goToPage(page)}
                        className={`h-11 w-11 rounded-xl font-bold transition ${
                          currentPage === page
                            ? "bg-blue-600 text-white shadow-md"
                            : "border border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )}

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {selectedMatch && (
        <MatchDetailsModal
          match={selectedMatch}
          onClose={() => setSelectedMatch(null)}
        />
      )}
    </div>
  );
};

export default RecentMatchesPage;
