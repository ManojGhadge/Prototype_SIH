import React from "react";

const badges = [
  { name: "Top Mentor", icon: "🏆", points: 120 },
  { name: "Star Donor", icon: "💎", points: 80 },
  { name: "Event Speaker", icon: "🎤", points: 60 },
];

const LeaderboardPage = () => (
  <div className="max-w-xl mx-auto bg-white rounded-lg shadow p-8">
    <h2 className="text-2xl font-bold text-blue-900 mb-4">Leaderboard</h2>
    <ul className="space-y-4">
      {badges.map(badge => (
        <li key={badge.name} className="flex items-center gap-4 border-b pb-2">
          <span className="text-3xl">{badge.icon}</span>
          <span className="font-semibold">{badge.name}</span>
          <span className="ml-auto text-green-600 font-bold">{badge.points} pts</span>
        </li>
      ))}
    </ul>
  </div>
);

export default LeaderboardPage;
