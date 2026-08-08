import React from "react";

/**
 * Summary
 * Read-only totals derived from ProductTable + editable deposit field.
 */
export default function Summary({ totalQuantity, deposit, onChange }) {
  return (
    <div className="bg-white border rounded-lg p-4 m-4">
      <h2 className="font-semibold text-gray-800 mb-3">Summary</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md">
        <div className="flex justify-between sm:block">
          <span className="text-gray-500 text-sm">Total Quantity</span>
          <span className="font-medium sm:block sm:mt-1">{totalQuantity}</span>
        </div>
        <div>
          <label className="text-gray-500 text-sm block mb-1">Deposit</label>
          <input
            type="number"
            value={deposit}
            onChange={(e) => onChange(e.target.value)}
            className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
}
