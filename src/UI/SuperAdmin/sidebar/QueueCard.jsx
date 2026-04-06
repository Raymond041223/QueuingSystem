import { useState } from "react";

function QueueCard({ queue, setQueue }) {
  const nextMatch = queue[0];
  const [ballType, setBallType] = useState("used");

  const confirmMatch = () => {
    if (!nextMatch || nextMatch.players.length < 4) return;

    setQueue((prev) => {
      const updated = [...prev];

      updated[0] = {
        ...updated[0],
        ballType,
        status: "ready",
      };

      return updated;
    });
  };

  return (
    <div className="bg-secondary border rounded-xl p-6">
      <h3 className="mb-4">Next Match</h3>

      {!nextMatch ? (
        <p>No matches in queue</p>
      ) : nextMatch.players.length < 4 ? (
        <p>Waiting for 4 players</p>
      ) : (
        <>
          <div className="flex justify-between bg-primary/30 p-3 rounded mb-3">
            <div className="text-center w-1/2">
              <p>{nextMatch.players[0]}</p>
              <p>{nextMatch.players[1]}</p>
            </div>

            <span>VS</span>

            <div className="text-center w-1/2">
              <p>{nextMatch.players[2]}</p>
              <p>{nextMatch.players[3]}</p>
            </div>
          </div>

          <div className="flex gap-2 mb-3">
            <button
              onClick={() => setBallType("used")}
              className={`flex-1 py-1 rounded ${
                ballType === "used" ? "bg-yellow-500 text-black" : "bg-gray-700"
              }`}
            >
              Used Ball
            </button>

            <button
              onClick={() => setBallType("new")}
              className={`flex-1 py-1 rounded ${
                ballType === "new" ? "bg-green-500 text-black" : "bg-gray-700"
              }`}
            >
              New Ball
            </button>
          </div>

          <button
            onClick={confirmMatch}
            className="w-full bg-primary text-white py-2 rounded"
          >
            Confirm Match Setup
          </button>
        </>
      )}
    </div>
  );
}

export default QueueCard;
