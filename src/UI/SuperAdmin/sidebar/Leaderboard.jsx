import { useState } from "react";

function Leaderboard({ leaderboard }) {
  const [selected, setSelected] = useState(null);

  const sorted = [...leaderboard].sort(
    (a, b) => (b.points || 0) - (a.points || 0),
  );

  return (
    <div className="bg-secondary p-5 rounded-xl">
      <h3>Leaderboard</h3>

      {sorted.map((p) => (
        <div
          key={p.name}
          onClick={() => setSelected(p)}
          className="p-2 cursor-pointer hover:bg-gray-800"
        >
          {p.name} • {p.rank} • ⭐ {p.stars}
        </div>
      ))}

      {selected && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <div className="bg-white text-black p-6 rounded w-96">
            <h2>{selected.name}</h2>

            <p>Rank: {selected.rank}</p>
            <p>Stars: {"⭐".repeat(selected.stars)}</p>

            <p>Matches: {selected.matches}</p>
            <p>Wins: {selected.wins}</p>
            <p>Points: {selected.points}</p>

            <h3 className="mt-3">History</h3>

            {selected.history.map((h, i) => (
              <div key={i}>
                {h.result} • Court {h.court} • {h.ballType}
              </div>
            ))}

            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Leaderboard;
