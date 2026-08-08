import React from "react";

/**
 * InvoiceHeader
 * Mobile: title on top, action buttons stack full-width below.
 * Desktop: title left, buttons inline right.
 */
export default function InvoiceHeader({ title = "New Challan", onSave, onSaveDraft, onCancel, saving }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-white border-b sticky top-0 z-20">
      <h1 className="text-lg sm:text-xl font-semibold text-gray-800">{title}</h1>
      <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
        <button
          onClick={onCancel}
          className="order-3 sm:order-1 px-4 py-2 text-sm rounded border border-gray-300 text-gray-700 hover:bg-gray-50 w-full sm:w-auto"
        >
          Cancel
        </button>
        <button
          onClick={onSaveDraft}
          className="order-2 px-4 py-2 text-sm rounded border border-blue-300 text-blue-700 hover:bg-blue-50 w-full sm:w-auto"
        >
          Save Draft
        </button>
        <button
          onClick={onSave}
          disabled={saving}
          className="order-1 sm:order-3 px-4 py-2 text-sm rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 w-full sm:w-auto"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
}
