import React, { useState } from "react";

/**
 * SearchSection
 * Lets user search a previous challan by number or customer, then fetch it.
 * onFetch(query) should trigger the parent to load matching challan(s)
 * and show them via PreviousChallanPreview.
 */
export default function SearchSection({ onFetch, loading }) {
  const [challanNumber, setChallanNumber] = useState("");
  const [customerQuery, setCustomerQuery] = useState("");

  const handleFetch = () => {
    if (!challanNumber && !customerQuery) return;
    onFetch({ challanNumber, customerQuery });
  };

  return (
    <div className="bg-white border rounded-lg p-4 m-4">
      <h2 className="font-semibold text-gray-800 mb-3">Search Previous Challan</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] gap-3">
        <input
          type="text"
          value={challanNumber}
          onChange={(e) => setChallanNumber(e.target.value)}
          placeholder="Challan Number"
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          value={customerQuery}
          onChange={(e) => setCustomerQuery(e.target.value)}
          placeholder="Customer name or contact"
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleFetch}
          disabled={loading}
          className="bg-blue-600 text-white rounded px-4 py-2 text-sm hover:bg-blue-700 disabled:opacity-60 w-full lg:w-auto"
        >
          {loading ? "Fetching..." : "Fetch Challan"}
        </button>
      </div>
    </div>
  );
}
