import React, { useState } from "react";

const DonationPage = () => {
  const [amount, setAmount] = useState("");
  const [history, setHistory] = useState([]);
  const [progress, setProgress] = useState(45); // percent

  const handleDonate = (e) => {
    e.preventDefault();
    if (amount) {
      setHistory([...history, { date: new Date().toLocaleDateString(), amount }]);
      setAmount("");
      setProgress(Math.min(progress + 5, 100));
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-lg shadow p-8">
      <h2 className="text-2xl font-bold text-blue-900 mb-4">Donate</h2>
      <form className="mb-6" onSubmit={handleDonate}>
        <input type="number" min="1" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} className="border px-3 py-2 rounded w-40 mr-2" />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Donate</button>
      </form>
      <div className="mb-4">
        <div className="font-semibold mb-1">Donation Progress</div>
        <div className="w-full bg-gray-200 rounded h-4">
          <div className="bg-green-500 h-4 rounded" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="text-sm text-gray-500 mt-1">{progress}% of goal reached</div>
      </div>
      <div>
        <div className="font-semibold mb-1">Donation History</div>
        <ul className="text-gray-700">
          {history.length === 0 ? <li>No donations yet.</li> : history.map((h, i) => <li key={i}>{h.date}: ${h.amount}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default DonationPage;
