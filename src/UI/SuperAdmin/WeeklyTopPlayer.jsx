function TopPlayers() {
  const weeklyTop3 = [
    { name: "Raymond Ong", matches: 20, wr: 80, rating: 4 },
    { name: "Raymond Ong", matches: 20, wr: 80, rating: 4 },
    { name: "Raymond Ong", matches: 20, wr: 80, rating: 4 },
  ];

  return (
    <div className="bg-secondary border border-border rounded-md p-6">
      <h3 className="flex items-center gap-2 font-semibold text-text-primary mb-4">
        Weekly Top 3
      </h3>

      {weeklyTop3.length === 0 ? (
        <p className="text-text-muted">No rankings yet. Play some matches!</p>
      ) : (
        weeklyTop3.map((player, idx) => (
          <div
            key={idx}
            className="flex justify-between items-center text-primary font-extrabold px-3 rounded-lg border text-white mb-3 py-5"
          >
            <span>
              {idx + 1}. {player.name}
            </span>

            <span className="font-bold bg-green-500 text-white px-5 py-2 rounded">
              {player.rating.toFixed(1)}
            </span>
          </div>
        ))
      )}
    </div>
  );
}

export default TopPlayers;
