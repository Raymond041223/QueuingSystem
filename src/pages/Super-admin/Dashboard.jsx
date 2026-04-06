import { useState } from "react";

import CourtCard from "../../UI/SuperAdmin/CourtCard";
import QuickActions from "../../UI/SuperAdmin/sidebar/QuickActions";
import Leaderboard from "../../UI/SuperAdmin/sidebar/Leaderboard";
import QueueCard from "../../UI/SuperAdmin/sidebar/QueueCard";
import TodaysActive from "../../UI/SuperAdmin/TodaysActive";
import TopPlayers from "../../UI/SuperAdmin/WeeklyTopPlayer";

function SuperDashboard() {
  const [queue, setQueue] = useState([]);

  const [players] = useState([
    "Oreo",
    "Raymond",
    "walis",
    "walibayola",
    "bayot",
    "kalbo",
    "lasenggo",
    "sako",
  ]);

  const [courts, setCourts] = useState([
    {
      id: 1,
      players: [],
      status: "available",
      ballType: null,
      startTime: null,
    },
    {
      id: 2,
      players: [],
      status: "available",
      ballType: null,
      startTime: null,
    },
    {
      id: 3,
      players: [],
      status: "available",
      ballType: null,
      startTime: null,
    },
    {
      id: 4,
      players: [],
      status: "available",
      ballType: null,
      startTime: null,
    },
  ]);

  const [matches, setMatches] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  const playingPlayers = courts.flatMap((c) => c.players);

  return (
    <div className="mt-8 flex gap-8">
      <div className="flex flex-col grow m-5 gap-6">
        <CourtCard
          courts={courts}
          setCourts={setCourts}
          queue={queue}
          setQueue={setQueue}
          setLeaderboard={setLeaderboard}
          setMatches={setMatches}
        />

        <TopPlayers leaderboard={leaderboard} />

        <TodaysActive players={players} matches={matches} courts={courts} />
      </div>

      <aside className="flex flex-col gap-6 w-80 m-5">
        <QuickActions
          activePlayers={players.filter((p) => !playingPlayers.includes(p))}
          queue={queue}
          setQueue={setQueue}
          playingPlayers={playingPlayers}
        />

        <QueueCard queue={queue} setQueue={setQueue} />

        <Leaderboard leaderboard={leaderboard} />
      </aside>
    </div>
  );
}

export default SuperDashboard;
