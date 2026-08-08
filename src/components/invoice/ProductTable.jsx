import React from "react";

/**
 * ProductTable
 * Editable line items. On mobile (< md) renders as stacked cards;
 * on desktop (>= md) renders as a proper table. Same data, two layouts.
 */
export default function ProductTable({ items, onChange }) {
  const updateItem = (index, field, value) => {
    const next = [...items];
    next[index] = { ...next[index], [field]: value };
    onChange(next);
  };

  const addRow = () => {
    onChange([...items, { cylinderName: "", type: "", capacity: "", qty: 1, unit: "Nos" }]);
  };

  const removeRow = (index) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const totalQty = items.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);

  return (
    <div className="bg-white border rounded-lg p-4 m-4">
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-gray-800">Product Table</h2>
        <button
          onClick={addRow}
          className="text-sm px-3 py-1.5 rounded bg-blue-600 text-white hover:bg-blue-700"
        >
          + Add Item
        </button>
      </div>

      {/* Mobile: card layout */}
      <div className="md:hidden flex flex-col gap-3">
        {items.map((it, i) => (
          <div key={i} className="border rounded p-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-500">Item {i + 1}</span>
              <button onClick={() => removeRow(i)} className="text-red-600 text-xs">Remove</button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                value={it.cylinderName}
                onChange={(e) => updateItem(i, "cylinderName", e.target.value)}
                placeholder="Cylinder Name"
                className="border rounded px-2 py-1.5 text-sm col-span-2"
              />
              <input
                value={it.type}
                onChange={(e) => updateItem(i, "type", e.target.value)}
                placeholder="Type"
                className="border rounded px-2 py-1.5 text-sm"
              />
              <input
                value={it.capacity}
                onChange={(e) => updateItem(i, "capacity", e.target.value)}
                placeholder="Capacity"
                className="border rounded px-2 py-1.5 text-sm"
              />
              <input
                type="number"
                value={it.qty}
                onChange={(e) => updateItem(i, "qty", e.target.value)}
                placeholder="Qty"
                className="border rounded px-2 py-1.5 text-sm"
              />
              <input
                value={it.unit}
                onChange={(e) => updateItem(i, "unit", e.target.value)}
                placeholder="Unit"
                className="border rounded px-2 py-1.5 text-sm"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: table layout */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-gray-600">
              <th className="p-2">#</th>
              <th className="p-2">Cylinder Name</th>
              <th className="p-2">Type</th>
              <th className="p-2">Capacity</th>
              <th className="p-2 text-right">Qty</th>
              <th className="p-2">Unit</th>
              <th className="p-2"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={i} className="border-b">
                <td className="p-2">{i + 1}</td>
                <td className="p-2">
                  <input
                    value={it.cylinderName}
                    onChange={(e) => updateItem(i, "cylinderName", e.target.value)}
                    className="border rounded px-2 py-1 w-full"
                  />
                </td>
                <td className="p-2">
                  <input
                    value={it.type}
                    onChange={(e) => updateItem(i, "type", e.target.value)}
                    className="border rounded px-2 py-1 w-full"
                  />
                </td>
                <td className="p-2">
                  <input
                    value={it.capacity}
                    onChange={(e) => updateItem(i, "capacity", e.target.value)}
                    className="border rounded px-2 py-1 w-full"
                  />
                </td>
                <td className="p-2">
                  <input
                    type="number"
                    value={it.qty}
                    onChange={(e) => updateItem(i, "qty", e.target.value)}
                    className="border rounded px-2 py-1 w-full text-right"
                  />
                </td>
                <td className="p-2">
                  <input
                    value={it.unit}
                    onChange={(e) => updateItem(i, "unit", e.target.value)}
                    className="border rounded px-2 py-1 w-full"
                  />
                </td>
                <td className="p-2 text-right">
                  <button onClick={() => removeRow(i)} className="text-red-600 text-xs">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={4} className="p-2 text-right font-semibold">Total Quantity</td>
              <td className="p-2 text-right font-semibold">{totalQty}</td>
              <td colSpan={2}></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
