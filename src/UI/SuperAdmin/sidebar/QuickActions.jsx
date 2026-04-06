import { useState } from "react";

function QuickActions({ activePlayers, queue, setQueue, playingPlayers }) {
  const [selected, setSelected] = useState("");

  const availablePlayers = activePlayers.filter(
    (p) => !playingPlayers.includes(p),
  );

  const addPlayer = () => {
    if (!selected) return;

    setQueue((prev) => {
      const updated = [...prev];
      const last = updated[updated.length - 1];

      // ✅ FIX: ensure last match exists and is valid
      if (!last || last.players.length >= 4) {
        return [
          ...prev,
          {
            id: Date.now(),
            players: [selected],
            ballType: "used",
            status: "waiting",
          },
        ];
      }

      // add safely (immutable fix)
      updated[updated.length - 1] = {
        ...last,
        players: [...last.players, selected],
      };

      return updated;
    });

    setSelected("");
  };

  const queueAll = () => {
    setQueue(() => {
      const players = [...availablePlayers];
      const matches = [];

      while (players.length >= 4) {
        matches.push({
          id: Date.now() + Math.random(),
          players: players.splice(0, 4),
          ballType: "used",
          status: "waiting",
        });
      }

      return matches;
    });
  };

  return (
    <div className="bg-secondary border border-border rounded-xl p-6">
      <h3 className="mb-4">Quick Actions</h3>

      <div className="flex gap-2 mb-4">
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="flex-grow"
        >
          <option value="">Select player...</option>

          {availablePlayers.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>

        <button onClick={addPlayer} className="bg-border px-3 py-2">
          +
        </button>
      </div>

      <button
        onClick={queueAll}
        className="w-full bg-primary text-white font-semibold py-2 rounded"
      >
        Queue All Active
      </button>

      <p className="text-sm text-text-muted text-center mt-2">
        Queue: {queue.length} matches
      </p>
    </div>
  );
}

export default QuickActions;
