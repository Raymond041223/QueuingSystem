import React from "react";

function LandingPage() {
  return (
    <div className="bg-gradient-to-br from-gray-100 to-blue-100 min-h-screen py-10 px-4">
      {/* HERO */}
      <section className="max-w-4xl mx-auto text-center bg-white/80 backdrop-blur rounded-2xl shadow-lg p-10 mb-12">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">
          Welcome to Solace
        </h1>
        <div className="w-20 h-1 bg-blue-500 mx-auto mb-4 rounded-full"></div>

        <p className="text-gray-600 text-lg leading-relaxed">
          A smart queuing system that matches players fairly and rewards top
          performers every week.
        </p>

        <button className="mt-6 bg-blue-500/90 text-white px-6 py-2 rounded-xl hover:bg-blue-600 transition shadow-md">
          Join Queue
        </button>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-4xl mx-auto mb-12">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          How It Works
        </h2>
        <div className="w-16 h-1 bg-blue-500 mx-auto mb-6 rounded-full"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            {
              title: "Join Queue",
              desc: "Enter the queue and get matched with players of mixed skill levels.",
            },
            {
              title: "Play Matches",
              desc: "Win games to earn points and climb the rankings.",
            },
            {
              title: "Earn Rewards",
              desc: "Top 3 players each week receive exclusive promos.",
            },
          ].map((step, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition"
            >
              <h4 className="font-semibold text-gray-700 mb-2">{step.title}</h4>
              <p className="text-gray-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LEADERBOARD */}
      <section className="max-w-5xl mx-auto mb-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Weekly Leaderboard
        </h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto mb-4 rounded-full"></div>

        <p className="text-center text-gray-600 mb-10">
          Compete, earn points, and win rewards every week.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              rank: "🥇 Top 1",
              reward: "Free 1 Day Play",
              color: "bg-yellow-100 border-yellow-400",
            },
            {
              rank: "🥈 Top 2",
              reward: "50% Discount",
              color: "bg-gray-100 border-gray-400",
            },
            {
              rank: "🥉 Top 3",
              reward: "Free Game (New Shuttlecock)",
              color: "bg-orange-100 border-orange-400",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl border-2 ${item.color} shadow-md hover:shadow-xl hover:scale-105 transition`}
            >
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {item.rank}
              </h3>
              <p className="text-gray-600 font-medium">{item.reward}</p>
            </div>
          ))}
        </div>
      </section>

      {/* POINT SYSTEM */}
      <section className="max-w-5xl mx-auto mb-12">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Point System
        </h2>
        <div className="w-16 h-1 bg-blue-500 mx-auto mb-6 rounded-full"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            {
              title: "Win Match",
              value: "+10 Points",
              color: "text-green-500",
            },
            {
              title: "Participation",
              value: "+3 Points",
              color: "text-blue-500",
            },
            {
              title: "Win Streak",
              value: "+5 Bonus",
              color: "text-purple-500",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition"
            >
              <h4 className="text-lg font-semibold text-gray-700 mb-2">
                {item.title}
              </h4>
              <p className={`text-xl font-bold ${item.color}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEES */}
      <section className="max-w-5xl mx-auto mb-12">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Fees
        </h2>
        <div className="w-16 h-1 bg-blue-500 mx-auto mb-6 rounded-full"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { title: "Court Fee", value: "₱80", color: "text-blue-500" },
            {
              title: "Shuttle Fee",
              value: "New: ₱25 | Used: ₱15",
              color: "text-gray-600",
            },
            {
              title: "Cancellation",
              value: "₱100",
              color: "text-red-500",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition"
            >
              <h4 className="text-lg font-semibold text-gray-700 mb-2">
                {item.title}
              </h4>
              <p className={`text-xl font-bold ${item.color}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SCHEDULE */}
      <section className="max-w-5xl mx-auto mb-12">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Schedule
        </h2>
        <div className="w-16 h-1 bg-blue-500 mx-auto mb-6 rounded-full"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {["Tuesday", "Thursday", "Saturday"].map((day, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition"
            >
              <h4 className="text-lg font-semibold text-gray-700 mb-2">
                {day}
              </h4>
              <p className="text-gray-600">4:00 PM – 8:00 PM</p>
            </div>
          ))}
        </div>
      </section>

      {/* LESSONS */}
      <section className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-10 mb-12 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Badminton Lessons
        </h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto mb-4 rounded-full"></div>

        <p className="text-gray-600 mb-6 max-w-3xl mx-auto">
          Learn proper techniques, footwork, and strategies to improve your
          game.
        </p>

        <p className="font-semibold text-gray-700 mb-6">
          Instructor:
          <span className="text-blue-500 ml-2">Mang Boy Ginbilog</span>
        </p>

        <button className="bg-green-500 text-white px-6 py-2 rounded-xl hover:bg-green-600 transition shadow-md">
          Inquire Now
        </button>
      </section>
    </div>
  );
}

export default LandingPage;
