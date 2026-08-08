import React from "react";

/**
 * Attachments (Optional)
 * Simple multi-file picker with a responsive preview grid.
 */
export default function Attachments({ files, onChange }) {
  const handleFiles = (e) => {
    const newFiles = Array.from(e.target.files || []);
    onChange([...files, ...newFiles]);
  };

  const removeFile = (index) => {
    onChange(files.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white border rounded-lg p-4 m-4">
      <h2 className="font-semibold text-gray-800 mb-3">Attachments <span className="text-gray-400 text-sm">(Optional)</span></h2>

      <label className="inline-block px-4 py-2 text-sm border border-dashed border-gray-400 rounded cursor-pointer hover:bg-gray-50 w-full sm:w-auto text-center">
        + Add Files
        <input type="file" multiple onChange={handleFiles} className="hidden" />
      </label>

      {files.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-4">
          {files.map((file, i) => (
            <div key={i} className="border rounded p-2 text-xs flex flex-col gap-1">
              <span className="truncate">{file.name}</span>
              <button onClick={() => removeFile(i)} className="text-red-600 self-start">Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
