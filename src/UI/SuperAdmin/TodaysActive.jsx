import { useState } from "react";

function TodaysActive({ players, matches, courts }) {
  const [selected, setSelected] = useState(null);

  const getStats = (name) => {
    const playerMatches = matches.filter((m) => m.players.includes(name));

    const finishedMatches = playerMatches.filter(
      (m) => m.winner && m.winner.length > 0,
    );

    const wins = finishedMatches.filter((m) => m.winner.includes(name)).length;

    const court = courts.find((c) => c.players.includes(name));

    return {
      total: finishedMatches.length,
      winrate: finishedMatches.length
        ? ((wins / finishedMatches.length) * 100).toFixed(1)
        : 0,
      court: court ? `Court ${court.id}` : "Idle",
      status: court ? "PLAYING" : "ACTIVE",
      history: finishedMatches,
    };
  };

  return (
    <div className="bg-secondary p-5 rounded-xl">
      <h3 className="text-lg font-semibold mb-4">Today's Active</h3>

      {/* PLAYER LIST */}
      <div className="space-y-2">
        {players.map((p) => {
          const stats = getStats(p);

          return (
            <div
              key={p}
              onClick={() => setSelected(p)}
              className="flex justify-between items-center bg-primary/30 px-3 py-2 rounded cursor-pointer hover:bg-primary/50"
            >
              {/* LEFT SIDE */}
              <span className="font-medium">{p}</span>

              {/* RIGHT SIDE */}
              <span
                className={`text-xs px-2 py-1 rounded ${
                  stats.status === "PLAYING" ? "bg-green-600" : "bg-gray-600"
                }`}
              >
                {stats.status}
              </span>
            </div>
          );
        })}
      </div>

      {/* PLAYER MODAL */}
      {selected && (
        <PlayerModal
          player={selected}
          stats={getStats(selected)}
          close={() => setSelected(null)}
        />
      )}
    </div>
  );
}

function PlayerModal({ player, stats, close }) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-secondary text-white p-6 rounded-xl w-96">
        <h2 className="text-xl font-bold mb-3">{player}</h2>

        <div className="space-y-1 text-sm">
          <p>
            <strong>Status:</strong> {stats.status}
          </p>

          <p>
            <strong>Court:</strong> {stats.court}
          </p>

          <p>
            <strong>Total Matches:</strong> {stats.total}
          </p>

          <p>
            <strong>Winrate:</strong> {stats.winrate}%
          </p>
        </div>

        {/* MATCH HISTORY */}
        <h3 className="mt-4 font-semibold">Match History</h3>

        <div className="mt-2 space-y-1 max-h-40 overflow-y-auto text-sm">
          {stats.history.length === 0 && (
            <p className="text-white">No matches yet</p>
          )}

          {stats.history.map((m, i) => (
            <div
              key={i}
              className="flex justify-between bg-gray-100 px-2 py-1 rounded"
            >
              <span>{m.winner.includes(player) ? "WIN" : "LOSS"}</span>

              <span>Court {m.courtId}</span>

              <span>{m.ballType}</span>
            </div>
          ))}
        </div>

        <button
          onClick={close}
          className="mt-4 w-full bg-gray-800 text-white py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default TodaysActive;
