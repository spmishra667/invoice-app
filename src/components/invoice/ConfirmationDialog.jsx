import React, { useState } from "react";

/**
 * ConfirmationDialog
 * Appears after "Use This Challan" — lets user pick what to carry over.
 * onContinue receives the selected flags so the parent can populate
 * CustomerDetails / ProductTable / Notes / Attachments accordingly.
 */
export default function ConfirmationDialog({ open, onContinue, onCancel }) {
  const [options, setOptions] = useState({
    loadCustomer: true,
    loadProducts: true,
    loadNotes: true,
    loadAttachments: false,
  });

  if (!open) return null;

  const toggle = (key) => setOptions((prev) => ({ ...prev, [key]: !prev[key] }));

  const items = [
    { key: "loadCustomer", label: "Load customer details?" },
    { key: "loadProducts", label: "Load products?" },
    { key: "loadNotes", label: "Load notes?" },
    { key: "loadAttachments", label: "Load attachments? (Optional)" },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-sm p-5">
        <h2 className="font-semibold text-gray-800 mb-4">Load data from previous challan?</h2>

        <div className="flex flex-col gap-3">
          {items.map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={options[key]}
                onChange={() => toggle(key)}
                className="w-4 h-4"
              />
              {label}
            </label>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2 mt-5">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm rounded border border-gray-300 hover:bg-gray-50 w-full sm:w-auto"
          >
            Cancel
          </button>
          <button
            onClick={() => onContinue(options)}
            className="px-4 py-2 text-sm rounded bg-blue-600 text-white hover:bg-blue-700 w-full sm:w-auto"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
