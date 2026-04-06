import { useEffect, useState } from "react";

function CourtCard({
  courts,
  setCourts,
  queue,
  setQueue,
  setLeaderboard,
  setMatches,
}) {
  const [time, setTime] = useState(() => Date.now());
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  /* ---------------- TIMER ---------------- */

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  /* ---------------- MATCH ASSIGN ---------------- */

  const assignMatch = (courtId, match) => {
    // remove match from queue
    setQueue((prev) => prev.filter((m) => m.id !== match.id));

    // assign players to court
    setCourts((prev) =>
      prev.map((court) =>
        court.id === courtId
          ? {
              ...court,
              players: match.players,
              ballType: match.ballType,
              status: "occupied",
              startTime: Date.now(),
            }
          : court,
      ),
    );

    // save match history
    setMatches((prev) => [
      ...prev,
      {
        id: Date.now(),
        players: match.players,
        ballType: match.ballType,
        courtId,
        winner: [],
        createdAt: Date.now(),
      },
    ]);
  };

  /* ---------------- AUTO ASSIGN READY MATCH ---------------- */

  useEffect(() => {
    const readyMatch = queue.find((m) => m.status === "ready");
    const availableCourt = courts.find((c) => c.status === "available");

    if (!readyMatch || !availableCourt) return;

    assignMatch(availableCourt.id, readyMatch);
  }, [queue, courts]);

  /* ---------------- TIMER FORMAT ---------------- */

  const formatTimer = (start) => {
    if (!start) return "00:00";

    const diff = Math.floor((time - start) / 1000);
    const minutes = Math.floor(diff / 60);
    const seconds = diff % 60;

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  /* ---------------- MODAL ---------------- */

  const openModal = (court) => {
    setSelectedCourt(court);
    setIsModalOpen(true);
  };

  /* ---------------- MATCH RESULT ---------------- */

  const handleWinner = (teamIndex) => {
    const team1 = selectedCourt.players.slice(0, 2);
    const team2 = selectedCourt.players.slice(2, 4);

    const winners = teamIndex === 1 ? team1 : team2;
    const losers = teamIndex === 1 ? team2 : team1;

    setLeaderboard((prev) => {
      const updated = [...prev];

      const updatePlayer = (name, win) => {
        let player = updated.find((p) => p.name === name);

        if (!player) {
          player = {
            name,
            matches: 0,
            wins: 0,
            points: 0,
            history: [],
          };
          updated.push(player);
        }

        player.matches += 1;

        if (win) player.wins += 1;

        player.points += win ? 10 : 3;

        player.history.push({
          result: win ? "WIN" : "LOSS",
          court: selectedCourt.id,
          ballType: selectedCourt.ballType,
          date: Date.now(),
        });
      };

      winners.forEach((p) => updatePlayer(p, true));
      losers.forEach((p) => updatePlayer(p, false));

      return updated;
    });

    // reset court
    setCourts((prev) =>
      prev.map((court) =>
        court.id === selectedCourt.id
          ? {
              ...court,
              players: [],
              status: "available",
              startTime: null,
              ballType: null,
            }
          : court,
      ),
    );

    setIsModalOpen(false);
  };

  /* ---------------- UI ---------------- */

  return (
    <>
      <section className="grid grid-cols-2 gap-6">
        {courts.map((court) => (
          <div key={court.id} className="bg-secondary border rounded-xl p-6">
            <div className="flex justify-between mb-4">
              <h2 className="font-semibold">Court {court.id}</h2>

              <span
                className={`text-xs px-3 py-1 rounded ${
                  court.status === "available"
                    ? "bg-green-700 text-white"
                    : "bg-red-700 text-white"
                }`}
              >
                {court.status}
              </span>
            </div>

            {court.status === "available" ? (
              <div className="text-center text-gray-400">Waiting for match</div>
            ) : (
              <div className="space-y-3">
                <div className="flex justify-between bg-primary/40 p-3 rounded">
                  <div className="text-center w-1/2">
                    <p>{court.players[0]}</p>
                    <p>{court.players[1]}</p>
                  </div>

                  <span className="self-center">VS</span>

                  <div className="text-center w-1/2">
                    <p>{court.players[2]}</p>
                    <p>{court.players[3]}</p>
                  </div>
                </div>

                <div className="text-center text-xs text-gray-400">
                  {court.ballType === "new"
                    ? "New Shuttlecock"
                    : "Used Shuttlecock"}
                </div>

                <div className="text-center text-sm text-gray-400">
                  {formatTimer(court.startTime)}
                </div>

                <button
                  onClick={() => openModal(court)}
                  className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                >
                  Complete Match
                </button>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* MODAL */}
      {isModalOpen && selectedCourt && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-secondary p-6 rounded-xl w-80">
            <h3 className="text-center mb-4 font-semibold">Select Winner</h3>

            <button
              onClick={() => handleWinner(1)}
              className="w-full bg-primary text-white py-2 rounded mb-3"
            >
              Team 1
            </button>

            <button
              onClick={() => handleWinner(2)}
              className="w-full bg-primary text-white py-2 rounded"
            >
              Team 2
            </button>

            <button
              onClick={() => setIsModalOpen(false)}
              className="w-full mt-3 text-sm text-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default CourtCard;
