import React from "react";

const alumniPins = [
  { name: "Jane Doe", location: "San Francisco, CA" },
  { name: "John Smith", location: "London, UK" },
];

const GeoMapPage = () => (
  <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-8">
    <h2 className="text-2xl font-bold text-blue-900 mb-4">Alumni GeoMap</h2>
    <div className="mb-4">Interactive map mockup:</div>
    <div className="bg-blue-100 rounded h-64 flex items-center justify-center mb-6">
      <span className="text-blue-900 font-bold">[Map with alumni pins]</span>
    </div>
    <ul className="space-y-2">
      {alumniPins.map(pin => (
        <li key={pin.name} className="flex justify-between items-center">
          <span>{pin.name}</span>
          <span className="text-gray-500 text-sm">{pin.location}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default GeoMapPage;
