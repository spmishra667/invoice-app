import React from "react";

/**
 * PreviousChallanPreview
 * Shows the fetched challan's summary in a card. "View Details" opens the
 * full ChallanDocument in a modal (handled by parent via onViewDetails).
 * Selecting this card is what should trigger the Confirmation Dialog
 * ("Load customer details? Load products? ...") in the parent.
 */
export default function PreviousChallanPreview({ challan, onViewDetails, onSelect }) {
  if (!challan) return null;

  return (
    <div className="bg-white border rounded-lg p-4 m-4">
      <h2 className="font-semibold text-gray-800 mb-3">Previous Challan Found</h2>
      <div className="border rounded p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm">
        <div>
          <span className="text-gray-500 block text-xs">Challan Number</span>
          <span className="font-medium">{challan.challanNo}</span>
        </div>
        <div>
          <span className="text-gray-500 block text-xs">Customer</span>
          <span className="font-medium">{challan.customer?.name}</span>
        </div>
        <div>
          <span className="text-gray-500 block text-xs">Challan Date</span>
          <span className="font-medium">{challan.date}</span>
        </div>
        <div>
          <span className="text-gray-500 block text-xs">Challan Type</span>
          <span className="font-medium">{challan.challanType}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 mt-3">
        <button
          onClick={() => onViewDetails(challan)}
          className="px-4 py-2 text-sm rounded border border-gray-300 hover:bg-gray-50 w-full sm:w-auto"
        >
          View Details
        </button>
        <button
          onClick={() => onSelect(challan)}
          className="px-4 py-2 text-sm rounded bg-blue-600 text-white hover:bg-blue-700 w-full sm:w-auto"
        >
          Use This Challan
        </button>
      </div>
    </div>
  );
}
