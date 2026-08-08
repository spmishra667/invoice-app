import React from "react";

/**
 * InvoiceFooter
 * Mirrors the header actions at the bottom, sticky on mobile so the user
 * doesn't have to scroll back up after filling a long form.
 */
export default function InvoiceFooter({ onSave, onSaveDraft, onCancel, saving }) {
  return (
    <div className="sticky bottom-0 bg-white border-t p-4 flex flex-col sm:flex-row sm:justify-end gap-2">
      <button
        onClick={onCancel}
        className="px-4 py-2 text-sm rounded border border-gray-300 text-gray-700 hover:bg-gray-50 w-full sm:w-auto"
      >
        Cancel
      </button>
      <button
        onClick={onSaveDraft}
        className="px-4 py-2 text-sm rounded border border-blue-300 text-blue-700 hover:bg-blue-50 w-full sm:w-auto"
      >
        Save Draft
      </button>
      <button
        onClick={onSave}
        disabled={saving}
        className="px-4 py-2 text-sm rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 w-full sm:w-auto"
      >
        {saving ? "Saving..." : "Save"}
      </button>
    </div>
  );
}
