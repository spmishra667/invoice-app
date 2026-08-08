import React from "react";

/**
 * Notes
 * Free-text narration field (maps to "Narration" in the challan document).
 */
export default function Notes({ notes, onChange }) {
  return (
    <div className="bg-white border rounded-lg p-4 m-4">
      <h2 className="font-semibold text-gray-800 mb-3">Notes</h2>
      <textarea
        value={notes}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        placeholder="Add any narration or notes..."
        className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
      />
    </div>
  );
}
