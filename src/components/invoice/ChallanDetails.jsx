import React from "react";

/**
 * ChallanDetails
 * Challan-level metadata: number, date, type, site location etc.
 */
export default function ChallanDetails({ challan, onChange }) {
  const set = (field) => (e) => onChange({ ...challan, [field]: e.target.value });

  return (
    <div className="bg-white border rounded-lg p-4 m-4">
      <h2 className="font-semibold text-gray-800 mb-3">Challan Details</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          value={challan.challanNo || ""}
          onChange={set("challanNo")}
          placeholder="Challan No"
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="date"
          value={challan.date || ""}
          onChange={set("date")}
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={challan.challanType || "DELIVERED"}
          onChange={set("challanType")}
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="DELIVERED">DELIVERED</option>
          <option value="RETURNED">RETURNED</option>
          <option value="EXCHANGED">EXCHANGED</option>
        </select>
        <input
          value={challan.siteLocation || ""}
          onChange={set("siteLocation")}
          placeholder="Site Location"
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
