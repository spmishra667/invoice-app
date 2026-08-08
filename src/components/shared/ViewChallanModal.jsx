import React from "react";
import ChallanDocument from "./ChallanDocument";

/**
 * ViewChallanModal
 * Opens when user clicks "View Details" on Previous Challan Preview,
 * or after fetching a challan they want to double-check before editing.
 *
 * Usage:
 *  const [viewingChallan, setViewingChallan] = useState(null);
 *  <button onClick={() => setViewingChallan(challanData)}>View Details</button>
 *  <ViewChallanModal data={viewingChallan} onClose={() => setViewingChallan(null)} />
 */
export default function ViewChallanModal({ data, onClose, onGeneratePdf }) {
  if (!data) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start sm:items-center justify-center p-2 sm:p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg w-full max-w-3xl my-4 sm:my-0">
        <div className="flex justify-between items-center p-3 border-b">
          <h2 className="font-semibold">Challan Preview</h2>
          <div className="flex gap-2">
            {onGeneratePdf && (
              <button
                onClick={() => onGeneratePdf(data)}
                className="px-3 py-1.5 text-xs sm:text-sm bg-blue-600 text-white rounded"
              >
                Download PDF
              </button>
            )}
            <button onClick={onClose} className="px-3 py-1.5 text-xs sm:text-sm bg-gray-200 rounded">
              Close
            </button>
          </div>
        </div>

        <div className="p-3 sm:p-4 overflow-x-auto">
          <ChallanDocument id="challan-print-area" data={data} />
        </div>
      </div>
    </div>
  );
}
