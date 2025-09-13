import React from "react";

const mockProfile = {
  name: "Jane Doe",
  education: "B.Tech, Computer Science",
  skills: ["React", "Node.js", "UI/UX"],
  company: "TechCorp",
  location: "San Francisco, CA",
};

const ProfilePage = () => (
  <div className="max-w-xl mx-auto bg-white rounded-lg shadow p-8">
    <h2 className="text-2xl font-bold text-blue-900 mb-4">Alumni Profile</h2>
    <div className="mb-2 text-lg font-semibold">{mockProfile.name}</div>
    <div className="mb-2 text-gray-700">{mockProfile.education}</div>
    <div className="mb-2 text-gray-700">Skills: {mockProfile.skills.join(", ")}</div>
    <div className="mb-2 text-gray-700">Company: {mockProfile.company}</div>
    <div className="mb-2 text-gray-700">Location: {mockProfile.location}</div>
    <button className="mt-6 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Connect</button>
  </div>
);

export default ProfilePage;
